import { BaseStorageAdapter, RepositoryState, StorageFactory, getFileState } from 'storage-core';

const instanceOfAny = (object, constructors) => constructors.some((c) => object instanceof c);

let idbProxyableTypes;
let cursorAdvanceMethods;
// This is a function to prevent it throwing up in node environments.
function getIdbProxyableTypes() {
    return (idbProxyableTypes ||
        (idbProxyableTypes = [
            IDBDatabase,
            IDBObjectStore,
            IDBIndex,
            IDBCursor,
            IDBTransaction,
        ]));
}
// This is a function to prevent it throwing up in node environments.
function getCursorAdvanceMethods() {
    return (cursorAdvanceMethods ||
        (cursorAdvanceMethods = [
            IDBCursor.prototype.advance,
            IDBCursor.prototype.continue,
            IDBCursor.prototype.continuePrimaryKey,
        ]));
}
const transactionDoneMap = new WeakMap();
const transformCache = new WeakMap();
const reverseTransformCache = new WeakMap();
function promisifyRequest(request) {
    const promise = new Promise((resolve, reject) => {
        const unlisten = () => {
            request.removeEventListener('success', success);
            request.removeEventListener('error', error);
        };
        const success = () => {
            resolve(wrap(request.result));
            unlisten();
        };
        const error = () => {
            reject(request.error);
            unlisten();
        };
        request.addEventListener('success', success);
        request.addEventListener('error', error);
    });
    // This mapping exists in reverseTransformCache but doesn't exist in transformCache. This
    // is because we create many promises from a single IDBRequest.
    reverseTransformCache.set(promise, request);
    return promise;
}
function cacheDonePromiseForTransaction(tx) {
    // Early bail if we've already created a done promise for this transaction.
    if (transactionDoneMap.has(tx))
        return;
    const done = new Promise((resolve, reject) => {
        const unlisten = () => {
            tx.removeEventListener('complete', complete);
            tx.removeEventListener('error', error);
            tx.removeEventListener('abort', error);
        };
        const complete = () => {
            resolve();
            unlisten();
        };
        const error = () => {
            reject(tx.error || new DOMException('AbortError', 'AbortError'));
            unlisten();
        };
        tx.addEventListener('complete', complete);
        tx.addEventListener('error', error);
        tx.addEventListener('abort', error);
    });
    // Cache it for later retrieval.
    transactionDoneMap.set(tx, done);
}
let idbProxyTraps = {
    get(target, prop, receiver) {
        if (target instanceof IDBTransaction) {
            // Special handling for transaction.done.
            if (prop === 'done')
                return transactionDoneMap.get(target);
            // Make tx.store return the only store in the transaction, or undefined if there are many.
            if (prop === 'store') {
                return receiver.objectStoreNames[1]
                    ? undefined
                    : receiver.objectStore(receiver.objectStoreNames[0]);
            }
        }
        // Else transform whatever we get back.
        return wrap(target[prop]);
    },
    set(target, prop, value) {
        target[prop] = value;
        return true;
    },
    has(target, prop) {
        if (target instanceof IDBTransaction &&
            (prop === 'done' || prop === 'store')) {
            return true;
        }
        return prop in target;
    },
};
function replaceTraps(callback) {
    idbProxyTraps = callback(idbProxyTraps);
}
function wrapFunction(func) {
    // Due to expected object equality (which is enforced by the caching in `wrap`), we
    // only create one new func per func.
    // Cursor methods are special, as the behaviour is a little more different to standard IDB. In
    // IDB, you advance the cursor and wait for a new 'success' on the IDBRequest that gave you the
    // cursor. It's kinda like a promise that can resolve with many values. That doesn't make sense
    // with real promises, so each advance methods returns a new promise for the cursor object, or
    // undefined if the end of the cursor has been reached.
    if (getCursorAdvanceMethods().includes(func)) {
        return function (...args) {
            // Calling the original function with the proxy as 'this' causes ILLEGAL INVOCATION, so we use
            // the original object.
            func.apply(unwrap(this), args);
            return wrap(this.request);
        };
    }
    return function (...args) {
        // Calling the original function with the proxy as 'this' causes ILLEGAL INVOCATION, so we use
        // the original object.
        return wrap(func.apply(unwrap(this), args));
    };
}
function transformCachableValue(value) {
    if (typeof value === 'function')
        return wrapFunction(value);
    // This doesn't return, it just creates a 'done' promise for the transaction,
    // which is later returned for transaction.done (see idbObjectHandler).
    if (value instanceof IDBTransaction)
        cacheDonePromiseForTransaction(value);
    if (instanceOfAny(value, getIdbProxyableTypes()))
        return new Proxy(value, idbProxyTraps);
    // Return the same value back if we're not going to transform it.
    return value;
}
function wrap(value) {
    // We sometimes generate multiple promises from a single IDBRequest (eg when cursoring), because
    // IDB is weird and a single IDBRequest can yield many responses, so these can't be cached.
    if (value instanceof IDBRequest)
        return promisifyRequest(value);
    // If we've already transformed this value before, reuse the transformed value.
    // This is faster, but it also provides object equality.
    if (transformCache.has(value))
        return transformCache.get(value);
    const newValue = transformCachableValue(value);
    // Not all types are transformed.
    // These may be primitive types, so they can't be WeakMap keys.
    if (newValue !== value) {
        transformCache.set(value, newValue);
        reverseTransformCache.set(newValue, value);
    }
    return newValue;
}
const unwrap = (value) => reverseTransformCache.get(value);

/**
 * Open a database.
 *
 * @param name Name of the database.
 * @param version Schema version.
 * @param callbacks Additional callbacks.
 */
function openDB(name, version, { blocked, upgrade, blocking, terminated } = {}) {
    const request = indexedDB.open(name, version);
    const openPromise = wrap(request);
    if (upgrade) {
        request.addEventListener('upgradeneeded', (event) => {
            upgrade(wrap(request.result), event.oldVersion, event.newVersion, wrap(request.transaction), event);
        });
    }
    if (blocked) {
        request.addEventListener('blocked', (event) => blocked(
        // Casting due to https://github.com/microsoft/TypeScript-DOM-lib-generator/pull/1405
        event.oldVersion, event.newVersion, event));
    }
    openPromise
        .then((db) => {
        if (terminated)
            db.addEventListener('close', () => terminated());
        if (blocking) {
            db.addEventListener('versionchange', (event) => blocking(event.oldVersion, event.newVersion, event));
        }
    })
        .catch(() => { });
    return openPromise;
}

const readMethods = ['get', 'getKey', 'getAll', 'getAllKeys', 'count'];
const writeMethods = ['put', 'add', 'delete', 'clear'];
const cachedMethods = new Map();
function getMethod(target, prop) {
    if (!(target instanceof IDBDatabase &&
        !(prop in target) &&
        typeof prop === 'string')) {
        return;
    }
    if (cachedMethods.get(prop))
        return cachedMethods.get(prop);
    const targetFuncName = prop.replace(/FromIndex$/, '');
    const useIndex = prop !== targetFuncName;
    const isWrite = writeMethods.includes(targetFuncName);
    if (
    // Bail if the target doesn't exist on the target. Eg, getAll isn't in Edge.
    !(targetFuncName in (useIndex ? IDBIndex : IDBObjectStore).prototype) ||
        !(isWrite || readMethods.includes(targetFuncName))) {
        return;
    }
    const method = async function (storeName, ...args) {
        // isWrite ? 'readwrite' : undefined gzipps better, but fails in Edge :(
        const tx = this.transaction(storeName, isWrite ? 'readwrite' : 'readonly');
        let target = tx.store;
        if (useIndex)
            target = target.index(args.shift());
        // Must reject if op rejects.
        // If it's a write operation, must reject if tx.done rejects.
        // Must reject with op rejection first.
        // Must resolve with op value.
        // Must handle both promises (no unhandled rejections)
        return (await Promise.all([
            target[targetFuncName](...args),
            isWrite && tx.done,
        ]))[0];
    };
    cachedMethods.set(prop, method);
    return method;
}
replaceTraps((oldTraps) => ({
    ...oldTraps,
    get: (target, prop, receiver) => getMethod(target, prop) || oldTraps.get(target, prop, receiver),
    has: (target, prop) => !!getMethod(target, prop) || oldTraps.has(target, prop),
}));

const advanceMethodProps = ['continue', 'continuePrimaryKey', 'advance'];
const methodMap = {};
const advanceResults = new WeakMap();
const ittrProxiedCursorToOriginalProxy = new WeakMap();
const cursorIteratorTraps = {
    get(target, prop) {
        if (!advanceMethodProps.includes(prop))
            return target[prop];
        let cachedFunc = methodMap[prop];
        if (!cachedFunc) {
            cachedFunc = methodMap[prop] = function (...args) {
                advanceResults.set(this, ittrProxiedCursorToOriginalProxy.get(this)[prop](...args));
            };
        }
        return cachedFunc;
    },
};
async function* iterate(...args) {
    // tslint:disable-next-line:no-this-assignment
    let cursor = this;
    if (!(cursor instanceof IDBCursor)) {
        cursor = await cursor.openCursor(...args);
    }
    if (!cursor)
        return;
    cursor = cursor;
    const proxiedCursor = new Proxy(cursor, cursorIteratorTraps);
    ittrProxiedCursorToOriginalProxy.set(proxiedCursor, cursor);
    // Map this double-proxy back to the original, so other cursor methods work.
    reverseTransformCache.set(proxiedCursor, unwrap(cursor));
    while (cursor) {
        yield proxiedCursor;
        // If one of the advancing methods was not called, call continue().
        cursor = await (advanceResults.get(proxiedCursor) || cursor.continue());
        advanceResults.delete(proxiedCursor);
    }
}
function isIteratorProp(target, prop) {
    return ((prop === Symbol.asyncIterator &&
        instanceOfAny(target, [IDBIndex, IDBObjectStore, IDBCursor])) ||
        (prop === 'iterate' && instanceOfAny(target, [IDBIndex, IDBObjectStore])));
}
replaceTraps((oldTraps) => ({
    ...oldTraps,
    get(target, prop, receiver) {
        if (isIteratorProp(target, prop))
            return iterate;
        return oldTraps.get(target, prop, receiver);
    },
    has(target, prop) {
        return isIteratorProp(target, prop) || oldTraps.has(target, prop);
    },
}));

class IndexedDBAdapter extends BaseStorageAdapter {
  type = "indexeddb";
  displayName = "Browser Local Storage";
  databases = /* @__PURE__ */ new Map();
  /**
   * Check if this adapter can handle the repository
   */
  canHandle(repository) {
    return "databaseName" in repository;
  }
  /**
   * Connect to IndexedDB
   */
  async connect(repository, options) {
    const localRepo = repository;
    const dbName = localRepo.databaseName || "gene-workspace";
    try {
      repository.state = RepositoryState.CONNECTING;
      const db = await openDB(dbName, 1, {
        upgrade(db2) {
          const fileStore = db2.createObjectStore("files", { keyPath: "path" });
          fileStore.createIndex("by-parent", "parentPath");
          db2.createObjectStore("metadata", { keyPath: "key" });
        }
      });
      this.databases.set(repository.uri, db);
      await this.ensureRootFolder(repository);
      await this.list(repository, repository.root);
      repository.state = RepositoryState.CONNECTED;
      repository.errorMessage = "";
    } catch (error) {
      repository.state = RepositoryState.ERROR;
      repository.errorMessage = error instanceof Error ? error.message : "Unknown error";
      throw error;
    }
  }
  /**
   * Disconnect from IndexedDB
   */
  async disconnect(repository) {
    const db = this.databases.get(repository.uri);
    if (db) {
      db.close();
      this.databases.delete(repository.uri);
    }
    repository.state = RepositoryState.DISCONNECTED;
  }
  /**
   * Ensure root folder exists
   */
  async ensureRootFolder(repository) {
    const db = this.getDB(repository);
    const rootPath = "/";
    const existing = await db.get("files", rootPath);
    if (!existing) {
      await db.put("files", {
        path: rootPath,
        name: "",
        content: "",
        hash: "",
        parentPath: "",
        isFolder: true,
        size: 0,
        updatedAt: Date.now()
      });
    }
    if (!repository.root) {
      const factory = StorageFactory.eINSTANCE;
      const root = factory.createFolder();
      root.name = "";
      root.path = "/";
      repository.root = root;
    }
  }
  /**
   * List files and folders in a directory (recursively)
   */
  async list(repository, folder) {
    const db = this.getDB(repository);
    const factory = StorageFactory.eINSTANCE;
    const entries = await db.getAllFromIndex("files", "by-parent", folder.path);
    folder.children.length = 0;
    for (const entry of entries) {
      if (entry.isFolder) {
        const childFolder = factory.createFolder();
        childFolder.name = entry.name;
        childFolder.path = entry.path;
        childFolder.parent = folder;
        folder.children.push(childFolder);
        await this.list(repository, childFolder);
      } else {
        const file = factory.createFile();
        file.name = entry.name;
        file.path = entry.path;
        file.hash = entry.hash;
        file.mimeType = entry.mimeType || "";
        file.size = entry.size;
        file.state = getFileState("LOADED");
        file.parent = folder;
        folder.children.push(file);
      }
    }
  }
  /**
   * Read file content
   */
  async read(repository, file) {
    const db = this.getDB(repository);
    const entry = await db.get("files", file.path);
    if (!entry) {
      throw new Error(`File not found: ${file.path}`);
    }
    if (entry.isFolder) {
      throw new Error(`Cannot read folder as file: ${file.path}`);
    }
    file.content = entry.content;
    file.state = getFileState("LOADED");
    return entry.content;
  }
  /**
   * Write file content
   */
  async write(repository, file, content) {
    const db = this.getDB(repository);
    const hash = await this.hashContent(content);
    await db.put("files", {
      path: file.path,
      name: file.name,
      content,
      hash,
      mimeType: file.mimeType || this.guessMimeType(file.name),
      size: new Blob([content]).size,
      parentPath: this.getParentPath(file.path),
      isFolder: false,
      updatedAt: Date.now()
    });
    file.content = content;
    file.hash = hash;
    file.state = getFileState("LOADED");
  }
  /**
   * Delete a file or folder
   */
  async delete(repository, entry) {
    const db = this.getDB(repository);
    if ("children" in entry) {
      await this.deleteRecursive(db, entry.path);
    } else {
      await db.delete("files", entry.path);
    }
    const parent = entry.parent;
    if (parent) {
      const index = parent.children.indexOf(entry);
      if (index >= 0) {
        parent.children.splice(index, 1);
      }
    }
  }
  /**
   * Recursively delete folder contents
   */
  async deleteRecursive(db, path) {
    const children = await db.getAllFromIndex("files", "by-parent", path);
    for (const child of children) {
      if (child.isFolder) {
        await this.deleteRecursive(db, child.path);
      }
      await db.delete("files", child.path);
    }
    await db.delete("files", path);
  }
  /**
   * Create a new folder
   */
  async createFolder(repository, parent, name) {
    const db = this.getDB(repository);
    const factory = StorageFactory.eINSTANCE;
    const path = this.joinPath(parent.path, name);
    const existing = await db.get("files", path);
    if (existing) {
      throw new Error(`Folder already exists: ${path}`);
    }
    await db.put("files", {
      path,
      name,
      content: "",
      hash: "",
      parentPath: parent.path,
      isFolder: true,
      size: 0,
      updatedAt: Date.now()
    });
    const folder = factory.createFolder();
    folder.name = name;
    folder.path = path;
    folder.parent = parent;
    parent.children.push(folder);
    return folder;
  }
  /**
   * Create a new file
   */
  async createFile(repository, parent, name, content = "") {
    const db = this.getDB(repository);
    const factory = StorageFactory.eINSTANCE;
    const path = this.joinPath(parent.path, name);
    const hash = await this.hashContent(content);
    const existing = await db.get("files", path);
    if (existing) {
      throw new Error(`File already exists: ${path}`);
    }
    await db.put("files", {
      path,
      name,
      content,
      hash,
      mimeType: this.guessMimeType(name),
      size: new Blob([content]).size,
      parentPath: parent.path,
      isFolder: false,
      updatedAt: Date.now()
    });
    const file = factory.createFile();
    file.name = name;
    file.path = path;
    file.content = content;
    file.hash = hash;
    file.mimeType = this.guessMimeType(name);
    file.size = new Blob([content]).size;
    file.state = getFileState("LOADED");
    file.parent = parent;
    parent.children.push(file);
    return file;
  }
  /**
   * Check if repository exists
   */
  async exists(repository) {
    try {
      const localRepo = repository;
      const dbName = localRepo.databaseName || "gene-workspace";
      const databases = await indexedDB.databases();
      return databases.some((db) => db.name === dbName);
    } catch {
      return false;
    }
  }
  /**
   * Get database for repository
   */
  getDB(repository) {
    const db = this.databases.get(repository.uri);
    if (!db) {
      throw new Error(`Not connected to repository: ${repository.uri}`);
    }
    return db;
  }
  /**
   * Get parent path from a full path
   */
  getParentPath(path) {
    if (path === "/") return "";
    const parts = path.split("/").filter(Boolean);
    parts.pop();
    return parts.length === 0 ? "/" : "/" + parts.join("/");
  }
  /**
   * Join path segments
   */
  joinPath(base, name) {
    if (base === "/") return "/" + name;
    return base + "/" + name;
  }
  /**
   * Hash content using SHA-256
   */
  async hashContent(content) {
    const encoder = new TextEncoder();
    const data = encoder.encode(content);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  /**
   * Guess MIME type from filename
   */
  guessMimeType(filename) {
    const ext = filename.split(".").pop()?.toLowerCase();
    const mimeTypes = {
      "ecore": "application/xml",
      "xmi": "application/xml",
      "xml": "application/xml",
      "json": "application/json",
      "ts": "text/typescript",
      "js": "text/javascript",
      "md": "text/markdown",
      "txt": "text/plain"
    };
    return mimeTypes[ext || ""] || "application/octet-stream";
  }
}

let adapter = null;
async function activate(context) {
  context.log.info("Activating IndexedDB Storage adapter...");
  const registry = context.services.getRequired("storage.registry");
  adapter = new IndexedDBAdapter();
  registry.register(adapter);
  context.services.register("storage.adapter.indexeddb", adapter);
  context.log.info("IndexedDB adapter registered");
}
async function deactivate(context) {
  context.log.info("Deactivating IndexedDB Storage adapter...");
  if (adapter) {
    const registry = context.services.get("storage.registry");
    if (registry) {
      registry.unregister(adapter.type);
    }
    context.services.unregister("storage.adapter.indexeddb");
    adapter = null;
  }
}

export { IndexedDBAdapter, activate, deactivate };
//# sourceMappingURL=index.js.map
