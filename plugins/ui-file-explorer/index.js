const { shallowRef, ref, reactive, computed, watch, inject, onMounted, onUnmounted, nextTick, markRaw } = __tsm__.require('vue');
const { defineComponent, openBlock, createElementBlock, createCommentVNode, unref, createBlock, withCtx, createTextVNode, Fragment, createElementVNode, createVNode, toDisplayString, isRef, normalizeClass, withModifiers, withKeys, renderList, resolveDynamicComponent } = __tsm__.require('vue');
const { Message, Button, Tree, Menu, TieredMenu, Dialog, InputText, Card } = __tsm__.require('primevue');
import { useFileViewerRegistry } from 'ui-xmi-viewer';
const { serviceId } = __tsm__.require('@eclipse-daanse/tsm');

const fileCommandsEcore = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ecore:EPackage xmi:version=\"2.0\" xmlns:xmi=\"http://www.omg.org/XMI\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:ecore=\"http://www.eclipse.org/emf/2002/Ecore\" name=\"filecommands\" nsURI=\"http://gene/commands/file-explorer/1.0.0\"\n    nsPrefix=\"filecommands\">\n\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"FileCommands\"\n      eSuperTypes=\"command-model.ecore#//CommandInterface\">\n\n    <eOperations name=\"openFile\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"file-explorer.openFile\"/>\n        <details key=\"label\" value=\"Open File\"/>\n        <details key=\"category\" value=\"FILE\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-file\"/>\n      </eAnnotations>\n      <eParameters name=\"path\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" lowerBound=\"1\"/>\n    </eOperations>\n\n    <eOperations name=\"saveFile\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"file-explorer.saveFile\"/>\n        <details key=\"label\" value=\"Save File\"/>\n        <details key=\"category\" value=\"FILE\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"keybinding\" value=\"Ctrl+S\"/>\n        <details key=\"icon\" value=\"pi pi-save\"/>\n        <details key=\"when\" value=\"hasWorkspace\"/>\n      </eAnnotations>\n    </eOperations>\n\n    <eOperations name=\"saveAllFiles\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"file-explorer.saveAllFiles\"/>\n        <details key=\"label\" value=\"Save All Files\"/>\n        <details key=\"category\" value=\"FILE\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"keybinding\" value=\"Ctrl+Shift+S\"/>\n        <details key=\"icon\" value=\"pi pi-save\"/>\n        <details key=\"when\" value=\"hasWorkspace\"/>\n      </eAnnotations>\n    </eOperations>\n\n  </eClassifiers>\n</ecore:EPackage>\n";

const WORKSPACE_EXTENSIONS = [".wsp", ".cws", ".workspace"];
const WORKSPACE_KINDS = [
  { kind: "cwm", label: "CWM", extension: ".cws", description: "Öffnet Dateien in den CWM-Ansichten." },
  { kind: "emf", label: "EMF", extension: ".wsp", description: "Öffnet Dateien in den EMF-Ansichten." }
];
function workspaceKindOf(path) {
  return path.toLowerCase().endsWith(".cws") ? "cwm" : "emf";
}
function workspaceBaseName(name) {
  return name.replace(/\.(wsp|cws|workspace)$/i, "");
}
function workspaceFileName(name, kind) {
  const extension = WORKSPACE_KINDS.find((k) => k.kind === kind).extension;
  return `${workspaceBaseName(name.trim()).replace(/\.xmi$/i, "")}${extension}`;
}
function isWorkspaceFile(entry) {
  if (entry.isDirectory) return false;
  const ext = entry.extension?.toLowerCase() ?? "";
  return WORKSPACE_EXTENSIONS.includes(ext);
}
const FILE_ICONS = {
  // Sources
  "source-local": "pi pi-folder",
  "source-git": "pi pi-github",
  "source-indexeddb": "pi pi-database",
  // Special files
  "workspace": "pi pi-box",
  // Directories
  "folder": "pi pi-folder",
  "folder-open": "pi pi-folder-open",
  // Files by extension
  ".json": "pi pi-file",
  ".xml": "pi pi-code",
  ".xmi": "pi pi-box",
  ".ecore": "pi pi-sitemap",
  ".wsp": "pi pi-box",
  ".cws": "pi pi-box",
  ".workspace": "pi pi-box",
  ".md": "pi pi-file",
  ".txt": "pi pi-file",
  ".ts": "pi pi-file",
  ".js": "pi pi-file",
  ".vue": "pi pi-file",
  // Default
  "default": "pi pi-file",
  "unknown": "pi pi-question"
};
function getFileIcon(entry, isOpen = false) {
  if (entry.isDirectory) {
    return isOpen ? FILE_ICONS["folder-open"] : FILE_ICONS["folder"];
  }
  if (isWorkspaceFile(entry)) {
    return FILE_ICONS["workspace"];
  }
  const ext = entry.extension?.toLowerCase() ?? "";
  return FILE_ICONS[ext] ?? FILE_ICONS["default"];
}
function getSourceIcon(type) {
  return FILE_ICONS[`source-${type}`] ?? FILE_ICONS["unknown"];
}

function createContributionRegistry(keyOf) {
  const items = shallowRef([]);
  const unregister = (key) => {
    items.value = items.value.filter((i) => keyOf(i) !== key);
  };
  return {
    items,
    register(item) {
      const key = keyOf(item);
      items.value = [...items.value.filter((i) => keyOf(i) !== key), item];
      return () => {
        if (items.value.includes(item)) unregister(key);
      };
    },
    unregister
  };
}

const fileSourceProviders = createContributionRegistry((p) => p.type);
function sourceProviderFor(type) {
  return fileSourceProviders.items.value.find((p) => p.type === type);
}

const sourceProviders = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  fileSourceProviders,
  sourceProviderFor
}, Symbol.toStringTag, { value: 'Module' }));

function isFileSystemAccessSupported() {
  return "showDirectoryPicker" in window;
}
const IDB_NAME = "gene-fs-handles";
const IDB_STORE = "handles";
const IDB_VERSION = 1;
function openHandleDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(IDB_NAME, IDB_VERSION);
    req.onupgradeneeded = () => req.result.createObjectStore(IDB_STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function persistHandle(key, handle, name) {
  const db = await openHandleDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, "readwrite");
    tx.objectStore(IDB_STORE).put({ handle, name }, key);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}
async function loadPersistedHandles() {
  try {
    const db = await openHandleDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const store = tx.objectStore(IDB_STORE);
      const req = store.getAllKeys();
      req.onsuccess = () => {
        const keys = req.result;
        const results = [];
        let pending = keys.length;
        if (pending === 0) {
          db.close();
          resolve([]);
          return;
        }
        for (const key of keys) {
          const getReq = store.get(key);
          getReq.onsuccess = () => {
            if (getReq.result?.handle) {
              results.push({ key, handle: getReq.result.handle, name: getReq.result.name || "" });
            }
            if (--pending === 0) {
              db.close();
              resolve(results);
            }
          };
          getReq.onerror = () => {
            if (--pending === 0) {
              db.close();
              resolve(results);
            }
          };
        }
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  } catch {
    return [];
  }
}
async function removePersistedHandle(key) {
  try {
    const db = await openHandleDB();
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).delete(key);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    });
  } catch {
  }
}
function useFileSystem() {
  const sources = ref([]);
  const filesBySource = reactive(/* @__PURE__ */ new Map());
  const loadingBySource = reactive(/* @__PURE__ */ new Map());
  const loading = ref(false);
  const error = ref(null);
  const filter = ref({
    extensions: void 0,
    // Show all files
    showHidden: false,
    showDirectories: true
  });
  async function addLocalSource(name) {
    if (!isFileSystemAccessSupported()) {
      error.value = "File System Access API is not supported in this browser";
      return null;
    }
    try {
      const handle = await window.showDirectoryPicker({ mode: "readwrite" });
      const dirName = name || handle.name;
      const existing = sources.value.find((s) => s.type === "local" && s.name === dirName);
      if (existing) {
        existing.data = { handle };
        existing.connected = true;
        await refreshSource(existing.id);
        persistHandle(existing.id, handle, dirName).catch(() => {
        });
        return existing;
      }
      const sourceId = `local-${Date.now()}`;
      const source = {
        id: sourceId,
        name: dirName,
        type: "local",
        icon: getSourceIcon("local"),
        connected: true,
        data: { handle }
      };
      sources.value.push(source);
      await refreshSource(source.id);
      persistHandle(sourceId, handle, source.name).catch(() => {
      });
      return source;
    } catch (e) {
      if (e.name === "AbortError") {
        return null;
      }
      error.value = `Failed to open directory: ${e.message}`;
      return null;
    }
  }
  function addIndexedDBSource(name, databaseName) {
    const source = {
      id: `indexeddb-${Date.now()}`,
      name,
      type: "indexeddb",
      icon: getSourceIcon("indexeddb"),
      connected: true,
      data: { databaseName }
    };
    sources.value.push(source);
    filesBySource.set(source.id, []);
    return source;
  }
  function addGitSource(name, repoUrl, token) {
    const source = {
      id: `git-${Date.now()}`,
      name,
      type: "git",
      icon: getSourceIcon("git"),
      connected: false,
      // Need to connect first
      data: { repoUrl, token }
    };
    sources.value.push(source);
    filesBySource.set(source.id, []);
    return source;
  }
  function addProviderSource(type, name, data) {
    const provider = sourceProviderFor(type);
    if (!provider) return null;
    const source = {
      id: `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      type,
      icon: provider.icon,
      connected: false,
      // Need to connect first
      data
    };
    sources.value.push(source);
    filesBySource.set(source.id, []);
    return source;
  }
  function removeSource(sourceId) {
    const idx = sources.value.findIndex((s) => s.id === sourceId);
    if (idx >= 0) {
      sources.value.splice(idx, 1);
      filesBySource.delete(sourceId);
      loadingBySource.delete(sourceId);
      removePersistedHandle(sourceId).catch(() => {
      });
      return true;
    }
    return false;
  }
  function getSource(sourceId) {
    return sources.value.find((s) => s.id === sourceId);
  }
  async function refreshSource(sourceId) {
    const source = getSource(sourceId);
    if (!source) return;
    loadingBySource.set(sourceId, true);
    error.value = null;
    try {
      let files2 = [];
      switch (source.type) {
        case "local":
          files2 = await scanLocalDirectory(source.data.handle, "", sourceId);
          break;
        case "indexeddb":
          files2 = await scanIndexedDB(source.data.databaseName, sourceId);
          break;
        case "git":
          files2 = await scanGitRepo(source.data, sourceId);
          break;
        default: {
          const provider = sourceProviderFor(source.type);
          if (!provider) throw new Error(`No provider for source type '${source.type}'`);
          files2 = await provider.scan(source.data, sourceId);
        }
      }
      filesBySource.set(sourceId, files2);
      source.connected = true;
      source.error = void 0;
    } catch (e) {
      source.connected = false;
      source.error = e.message;
      error.value = `Failed to load ${source.name}: ${e.message}`;
    } finally {
      loadingBySource.set(sourceId, false);
    }
  }
  async function refreshAll() {
    loading.value = true;
    await Promise.all(sources.value.map((s) => refreshSource(s.id)));
    loading.value = false;
  }
  async function scanLocalDirectory(dirHandle, parentPath, sourceId) {
    const entries = [];
    for await (const [name, handle] of dirHandle.entries()) {
      if (!filter.value.showHidden && name.startsWith(".")) {
        continue;
      }
      const entryPath = parentPath ? `${parentPath}/${name}` : name;
      const ext = name.includes(".") ? `.${name.split(".").pop()}` : "";
      if (handle.kind === "directory") {
        if (filter.value.showDirectories) {
          const children = await scanLocalDirectory(
            handle,
            entryPath,
            sourceId
          );
          entries.push({
            name,
            path: entryPath,
            isDirectory: true,
            sourceId,
            handle,
            children
          });
        }
      } else {
        const entry = {
          name,
          path: entryPath,
          isDirectory: false,
          sourceId,
          handle,
          extension: ext
        };
        entry.isWorkspace = isWorkspaceFile(entry);
        entries.push(entry);
      }
    }
    return entries.sort((a, b) => {
      if (a.isDirectory && !b.isDirectory) return -1;
      if (!a.isDirectory && b.isDirectory) return 1;
      return a.name.localeCompare(b.name);
    });
  }
  async function scanIndexedDB(databaseName, sourceId) {
    return [];
  }
  async function scanGitRepo(data, sourceId) {
    return [];
  }
  async function readTextFile(entry) {
    if (entry.isDirectory) {
      throw new Error("Cannot read directory as text");
    }
    const source = getSource(entry.sourceId);
    if (!source) throw new Error("Source not found");
    switch (source.type) {
      case "local": {
        const fileHandle = entry.handle;
        const file = await fileHandle.getFile();
        return await file.text();
      }
      case "indexeddb":
        throw new Error("IndexedDB read not implemented");
      case "git":
        throw new Error("Git read not implemented");
      default: {
        const provider = sourceProviderFor(source.type);
        if (!provider) throw new Error("Unknown source type");
        return provider.read(entry);
      }
    }
  }
  async function writeTextFile(entry, content) {
    if (entry.isDirectory) {
      throw new Error("Cannot write to directory");
    }
    const source = getSource(entry.sourceId);
    if (!source) throw new Error("Source not found");
    switch (source.type) {
      case "local": {
        const fileHandle = entry.handle;
        const writable = await fileHandle.createWritable();
        await writable.write(content);
        await writable.close();
        break;
      }
      case "indexeddb":
        throw new Error("IndexedDB write not implemented");
      case "git":
        throw new Error("Git write not implemented");
      default: {
        const provider = sourceProviderFor(source.type);
        if (!provider?.write) throw new Error(`Cannot write to a ${source.type} source`);
        await provider.write(entry, content);
      }
    }
  }
  async function createFolder(sourceId, parentPath, folderName) {
    const source = getSource(sourceId);
    if (!source) throw new Error("Source not found");
    switch (source.type) {
      case "local": {
        const rootHandle2 = source.data.handle;
        const dirHandle = await getDirectoryHandle(rootHandle2, parentPath);
        await dirHandle.getDirectoryHandle(folderName, { create: true });
        await refreshSource(sourceId);
        break;
      }
      case "indexeddb":
        throw new Error("IndexedDB folder creation not implemented");
      case "git":
        throw new Error("Cannot create folders in Git repositories (read-only)");
      default:
        throw new Error("Unknown source type");
    }
  }
  async function createFile(sourceId, parentPath, fileName) {
    const source = getSource(sourceId);
    if (!source) throw new Error("Source not found");
    switch (source.type) {
      case "local": {
        const rootHandle2 = source.data.handle;
        const dirHandle = await getDirectoryHandle(rootHandle2, parentPath);
        const fileHandle = await dirHandle.getFileHandle(fileName, { create: true });
        const writable = await fileHandle.createWritable();
        await writable.write("");
        await writable.close();
        await refreshSource(sourceId);
        break;
      }
      case "indexeddb":
        throw new Error("IndexedDB file creation not implemented");
      case "git":
        throw new Error("Cannot create files in Git repositories (read-only)");
      default:
        throw new Error("Unknown source type");
    }
  }
  async function deleteFile(entry) {
    if (entry.isDirectory) throw new Error("Cannot delete a directory here");
    const source = getSource(entry.sourceId);
    if (!source) throw new Error("Source not found");
    switch (source.type) {
      case "local": {
        const rootHandle2 = source.data.handle;
        const slash = entry.path.lastIndexOf("/");
        const parentPath = slash >= 0 ? entry.path.slice(0, slash) : "";
        let dirHandle;
        try {
          dirHandle = await getDirectoryHandle(rootHandle2, parentPath);
        } catch (e) {
          const prefix = `${source.name}/`;
          if (!parentPath.startsWith(prefix) && parentPath !== source.name) throw e;
          dirHandle = await getDirectoryHandle(rootHandle2, parentPath === source.name ? "" : parentPath.slice(prefix.length));
        }
        await dirHandle.removeEntry(entry.name);
        await refreshSource(entry.sourceId);
        break;
      }
      default:
        throw new Error(`Deleting files is not supported for ${source.type} sources`);
    }
  }
  async function writeNewTextFile(sourceId, parentPath, fileName, content) {
    const source = getSource(sourceId);
    if (!source) throw new Error("Source not found");
    if (source.type !== "local") throw new Error(`Cannot write files to a ${source.type} source`);
    const rootHandle2 = source.data.handle;
    const dirHandle = await getDirectoryHandle(rootHandle2, parentPath);
    const fileHandle = await dirHandle.getFileHandle(fileName, { create: true });
    const writable = await fileHandle.createWritable();
    await writable.write(content);
    await writable.close();
    await refreshSource(sourceId);
    return getFileByPath(sourceId, parentPath ? `${parentPath}/${fileName}` : fileName);
  }
  async function getDirectoryHandle(rootHandle2, path) {
    if (!path) return rootHandle2;
    const parts = path.split("/").filter((p) => p.length > 0);
    let currentHandle = rootHandle2;
    for (const part of parts) {
      currentHandle = await currentHandle.getDirectoryHandle(part);
    }
    return currentHandle;
  }
  async function createWorkspace(sourceId, parentPath, fileName, workspaceName) {
    const source = getSource(sourceId);
    if (!source) throw new Error("Source not found");
    const xmiContent = generateWorkspaceXMI(workspaceName, fileName);
    switch (source.type) {
      case "local": {
        const rootHandle2 = source.data.handle;
        const dirHandle = await getDirectoryHandle(rootHandle2, parentPath);
        const fileHandle = await dirHandle.getFileHandle(fileName, { create: true });
        const writable = await fileHandle.createWritable();
        await writable.write(xmiContent);
        await writable.close();
        await refreshSource(sourceId);
        break;
      }
      case "indexeddb":
        throw new Error("IndexedDB workspace creation not implemented");
      case "git":
        throw new Error("Cannot create workspaces in Git repositories (read-only)");
      default:
        throw new Error("Unknown source type");
    }
  }
  function generateWorkspaceXMI(name, fileName = "") {
    const root = /\.cws$/i.test(fileName) ? "fennecui:CwmWorkspaceConfig" : "fennecui:EditorConfig";
    return `<?xml version="1.0" encoding="UTF-8"?>
<${root}
    xmlns:xmi="http://www.omg.org/XMI"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:fennecui="https://eclipse.org/fennec/ts/generic/ui"
    xmi:version="2.0"
    name="${escapeXml(name)}"
    enabled="true">
</${root}>
`;
  }
  function escapeXml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
  }
  const treeNodes = computed(() => {
    return sources.value.map((source) => {
      const files2 = filesBySource.get(source.id) ?? [];
      const isLoading = loadingBySource.get(source.id) ?? false;
      return {
        key: `source:${source.id}`,
        label: source.name,
        icon: source.icon,
        data: source,
        type: "source",
        leaf: false,
        loading: isLoading,
        children: files2.map((entry) => convertToTreeNode(entry))
      };
    });
  });
  function convertToTreeNode(entry) {
    const nodeType = entry.isDirectory ? "directory" : entry.isWorkspace ? "workspace" : "file";
    return {
      key: `${entry.sourceId}:${entry.path}`,
      label: entry.name,
      icon: getFileIcon(entry),
      data: entry,
      type: nodeType,
      children: entry.children?.map(convertToTreeNode),
      leaf: !entry.isDirectory
    };
  }
  function getFileByPath(sourceId, path) {
    const files2 = filesBySource.get(sourceId);
    if (!files2) return void 0;
    function findInEntries(entries, targetPath) {
      for (const entry of entries) {
        if (entry.path === targetPath) return entry;
        if (entry.children) {
          const found = findInEntries(entry.children, targetPath);
          if (found) return found;
        }
      }
      return void 0;
    }
    return findInEntries(files2, path);
  }
  const selectedFile = ref(null);
  const rootHandle = computed(() => {
    const localSource = sources.value.find((s) => s.type === "local");
    return localSource?.data?.handle ?? null;
  });
  const rootPath = computed(() => {
    const localSource = sources.value.find((s) => s.type === "local");
    return localSource?.name ?? "";
  });
  const files = computed(() => {
    const allFiles = [];
    for (const [, entries] of filesBySource) {
      allFiles.push(...entries);
    }
    return allFiles;
  });
  async function restoreLocalSources(only) {
    if (!isFileSystemAccessSupported()) return 0;
    const persisted = await loadPersistedHandles();
    let restored = 0;
    const seen = /* @__PURE__ */ new Map();
    for (const entry of persisted) {
      const existing = seen.get(entry.name);
      if (existing) {
        removePersistedHandle(existing.key).catch(() => {
        });
      }
      seen.set(entry.name, entry);
    }
    const deduped = Array.from(seen.values());
    for (const { key, handle, name } of deduped) {
      try {
        if (only && key !== only.id && name !== only.name) continue;
        if (sources.value.some((s) => s.id === key || s.name === name)) continue;
        const perm = await handle.requestPermission({ mode: "readwrite" });
        if (perm !== "granted") {
          console.warn(`[FileSystem] Permission denied for "${name}", removing persisted handle`);
          removePersistedHandle(key).catch(() => {
          });
          continue;
        }
        const source = {
          id: key,
          name: name || handle.name,
          type: "local",
          icon: getSourceIcon("local"),
          connected: true,
          data: { handle }
        };
        sources.value.push(source);
        await refreshSource(source.id);
        restored++;
        console.log(`[FileSystem] Restored local source: ${source.name}`);
      } catch (e) {
        console.warn(`[FileSystem] Failed to restore "${name}":`, e);
        removePersistedHandle(key).catch(() => {
        });
      }
    }
    return restored;
  }
  async function openDirectory() {
    const source = await addLocalSource();
    return source !== null;
  }
  async function refresh() {
    await refreshAll();
  }
  return {
    // Source management
    sources,
    addLocalSource,
    addIndexedDBSource,
    addGitSource,
    addProviderSource,
    removeSource,
    getSource,
    // File operations
    refreshSource,
    refreshAll,
    readTextFile,
    writeTextFile,
    createFolder,
    createFile,
    deleteFile,
    writeNewTextFile,
    createWorkspace,
    getFileByPath,
    // State
    filesBySource,
    loadingBySource,
    loading,
    error,
    filter,
    treeNodes,
    // Selected file
    selectedFile,
    // Restore persisted local directories
    restoreLocalSources,
    // Legacy compatibility
    rootHandle,
    rootPath,
    files,
    openDirectory,
    refresh,
    // Utils
    isSupported: isFileSystemAccessSupported
  };
}
let sharedInstance = null;
function useSharedFileSystem() {
  if (!sharedInstance) {
    sharedInstance = useFileSystem();
  }
  return sharedInstance;
}

const actions = ref([]);
const fileActionRegistry = {
  /** Reactive list — the explorer renders the matching subset. */
  actions,
  register(action) {
    actions.value = [...actions.value.filter((a) => a.id !== action.id), action];
  },
  unregister(id) {
    actions.value = actions.value.filter((a) => a.id !== id);
  },
  /** Actions applicable to the given file, in display order. */
  matching(entry) {
    if (!entry) return [];
    return actions.value.filter((action) => {
      try {
        return action.matches(entry);
      } catch {
        return false;
      }
    }).sort((a, b) => (a.order ?? 100) - (b.order ?? 100));
  }
};

const fileActions = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  fileActionRegistry
}, Symbol.toStringTag, { value: 'Module' }));

const STORAGE_KEY = "gene-recent-workspaces";
const MAX_RECENT = 10;
const recentWorkspaces = ref(loadFromStorage());
function loadFromStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}
function saveToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recentWorkspaces.value));
  } catch {
  }
}
function addRecentWorkspace(entry) {
  recentWorkspaces.value = recentWorkspaces.value.filter(
    (w) => !(w.filePath === entry.filePath && w.sourceId === entry.sourceId)
  );
  recentWorkspaces.value.unshift({
    ...entry,
    lastOpened: Date.now()
  });
  if (recentWorkspaces.value.length > MAX_RECENT) {
    recentWorkspaces.value = recentWorkspaces.value.slice(0, MAX_RECENT);
  }
  saveToStorage();
}
function removeRecentWorkspace(filePath, sourceId) {
  recentWorkspaces.value = recentWorkspaces.value.filter(
    (w) => !(w.filePath === filePath && w.sourceId === sourceId)
  );
  saveToStorage();
}
function clearRecentWorkspaces() {
  recentWorkspaces.value = [];
  saveToStorage();
}
function useRecentWorkspaces() {
  return {
    recentWorkspaces,
    addRecentWorkspace,
    removeRecentWorkspace,
    clearRecentWorkspaces
  };
}

function visibleKeys(nodes, expandedKeys) {
  const keys = [];
  const walk = (list) => {
    for (const node of list) {
      keys.push(node.key);
      if (node.children?.length && expandedKeys[node.key]) walk(node.children);
    }
  };
  walk(nodes);
  return keys;
}
function rangeKeys(order, from, to) {
  const a = order.indexOf(from);
  const b = order.indexOf(to);
  if (a < 0 || b < 0) return { [to]: true };
  const [start, end] = a <= b ? [a, b] : [b, a];
  return Object.fromEntries(order.slice(start, end + 1).map((key) => [key, true]));
}
function isEcoreEntry(entry) {
  return !!entry && !entry.isDirectory && entry.extension?.toLowerCase() === ".ecore";
}
function isFileNode(node) {
  return node.type === "file" || node.type === "workspace";
}
function selectedEcoreFiles(nodes, keys) {
  const found = [];
  const walk = (list) => {
    for (const node of list) {
      if (keys[node.key] && isFileNode(node) && isEcoreEntry(node.data)) {
        found.push(node.data);
      }
      if (node.children) walk(node.children);
    }
  };
  walk(nodes);
  return found;
}
function ecoreFilesBelow(node) {
  const found = [];
  const walk = (list) => {
    for (const child of list ?? []) {
      if (isFileNode(child) && isEcoreEntry(child.data)) found.push(child.data);
      walk(child.children);
    }
  };
  walk(node.children);
  return found;
}

const workspaceOpen = ref(false);
function isWorkspaceNode(node) {
  if (node.type === "workspace") return true;
  return node.type === "file" && isWorkspaceFile(node.data);
}
function withInstanceIcon(nodes, icon) {
  return nodes.map((node) => {
    if (node.children) return { ...node, children: withInstanceIcon(node.children, icon) };
    const name = node.data.name ?? "";
    return node.type === "file" && name.toLowerCase().endsWith(".xmi") ? { ...node, icon } : node;
  });
}
function workspacesOnly(nodes) {
  const keep = (node) => {
    if (isWorkspaceNode(node)) return node;
    if (node.type !== "directory" && node.type !== "source") return null;
    const children = (node.children ?? []).map(keep).filter((c) => c !== null);
    if (node.type === "directory" && children.length === 0) return null;
    return { ...node, children };
  };
  return nodes.map(keep).filter((n) => n !== null);
}

const _hoisted_1$1 = { class: "file-explorer" };
const _hoisted_2$1 = { class: "empty-state" };
const _hoisted_3$1 = { class: "tree-container" };
const _hoisted_4$1 = { class: "node-label" };
const _hoisted_5$1 = {
  key: 0,
  class: "pi pi-spin pi-spinner loading-spinner"
};
const _hoisted_6$1 = ["title"];
const _hoisted_7$1 = ["onClick"];
const _hoisted_8$1 = { class: "dialog-content" };
const _hoisted_9$1 = { class: "field" };
const _hoisted_10$1 = { class: "dialog-content" };
const _hoisted_11$1 = { class: "field" };
const _hoisted_12$1 = { class: "dialog-content" };
const _hoisted_13$1 = { class: "field" };
const _hoisted_14$1 = { class: "dialog-content" };
const _hoisted_15$1 = { class: "field" };
const _hoisted_16$1 = { class: "hint" };
const _hoisted_17$1 = { class: "dialog-content" };
const _hoisted_18$1 = { class: "field" };
const _hoisted_19$1 = { class: "field" };
const _hoisted_20$1 = {
  class: "workspace-kinds",
  role: "radiogroup",
  "data-testid": "gene.NewWorkspace.Kind"
};
const _hoisted_21$1 = ["aria-checked", "data-testid", "onClick"];
const _hoisted_22$1 = { class: "workspace-kind-label" };
const _hoisted_23$1 = { class: "workspace-kind-hint" };
const _hoisted_24$1 = { class: "hint" };
const _hoisted_25$1 = { class: "dialog-content" };
const _hoisted_26$1 = { class: "field" };
const _hoisted_27$1 = { class: "field" };
const _hoisted_28$1 = { class: "dialog-content" };
const _hoisted_29$1 = { class: "field" };
const _hoisted_30$1 = { class: "field" };
const _hoisted_31$1 = { class: "field" };
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "FileExplorer",
  props: {
    workspaceOpen: { type: Boolean },
    workspaceKind: {}
  },
  setup(__props) {
    const fileSystem = useSharedFileSystem();
    const props = __props;
    watch(() => props.workspaceOpen, (open) => {
      workspaceOpen.value = !!open;
    }, { immediate: true });
    const shownNodes = computed(() => {
      if (props.workspaceOpen === false) return workspacesOnly(fileSystem.treeNodes.value);
      if (props.workspaceKind === "cwm") return withInstanceIcon(fileSystem.treeNodes.value, cwmInstanceIcon());
      return fileSystem.treeNodes.value;
    });
    function cwmInstanceIcon() {
      return tsm?.getService?.("gene.icons.registry")?.resolveIconClass?.("cwm-icons", "objectmodel/core/Model") || "pi pi-map";
    }
    const tsm = inject("tsm");
    function getActions() {
      return tsm?.getService("gene.workspace.actions");
    }
    const selectedKey = ref({});
    const expandedKeys = ref({});
    const clickModifiers = { add: false, range: false };
    let selectionAnchor = null;
    function rememberModifiers(event) {
      clickModifiers.add = event.ctrlKey || event.metaKey;
      clickModifiers.range = event.shiftKey;
    }
    watch(() => fileSystem.selectedFile.value, (entry) => {
      if (!entry?.path || !entry.sourceId) return;
      const key = `${entry.sourceId}:${entry.path}`;
      if (selectedKey.value[key]) return;
      selectedKey.value = { [key]: true };
      expandedKeys.value[`source:${entry.sourceId}`] = true;
      const parts = String(entry.path).split("/");
      for (let i = 1; i < parts.length; i++) {
        expandedKeys.value[`${entry.sourceId}:${parts.slice(0, i).join("/")}`] = true;
      }
    });
    const addMenu = ref(null);
    const addMenuItems = [
      {
        label: "Local Folder",
        icon: "pi pi-folder",
        command: () => handleAddLocalSource()
      },
      {
        label: "IndexedDB Storage",
        icon: "pi pi-database",
        command: () => showAddIndexedDBDialog.value = true
      },
      {
        label: "Git Repository",
        icon: "pi pi-github",
        command: () => showAddGitDialog.value = true
      }
    ];
    function atlasUploadAvailable() {
      return !!tsm?.getService?.("gene.atlas.upload") && !!tsm?.getService?.("gene.atlas.openUpload");
    }
    function atlasBrowserAvailable() {
      return !!tsm?.getService?.("gene.atlas.browser");
    }
    const showAddIndexedDBDialog = ref(false);
    const showAddGitDialog = ref(false);
    const newSourceName = ref("");
    const newDbName = ref("");
    const newGitUrl = ref("");
    const newGitToken = ref("");
    const contextMenu = ref(null);
    const contextMenuSource = ref(null);
    const contextMenuNode = ref(null);
    function isEcoreFile(entry) {
      return entry.extension?.toLowerCase() === ".ecore";
    }
    function isXmiFile(entry) {
      const ext = entry.extension?.toLowerCase();
      return ext === ".xmi";
    }
    function isWspFile(entry) {
      const ext = entry.extension?.toLowerCase();
      return ext === ".wsp" || ext === ".cws" || ext === ".workspace";
    }
    function isCoclFile(entry) {
      return entry.extension?.toLowerCase() === ".c-ocl";
    }
    function isDatagenFile(entry) {
      return entry.extension?.toLowerCase() === ".datagen";
    }
    function kandidatenFuer(datei) {
      const ctxSvc = tsm?.getService?.("gene.editor.context");
      if (!ctxSvc?.kandidatenFuer) return [];
      return ctxSvc.kandidatenFuer(datei.path, inhaltDerAuswahl.value ?? void 0) ?? [];
    }
    async function oeffneMit(art, datei) {
      const inhalt = inhaltDerAuswahl.value ?? await fileSystem.readTextFile(datei);
      if (inhalt == null) return;
      const ctxSvc = tsm?.getService?.("gene.editor.context");
      const nsURI = ctxSvc?.wurzelNsUri?.(inhalt) ?? null;
      getActions()?.merkeEditorWahl?.({
        nsURI: nsURI ?? void 0,
        pattern: nsURI ? void 0 : datei.path,
        editorId: art.id
      });
      await art.open?.(datei, inhalt);
    }
    const contextMenuItems = computed(() => {
      const items = [];
      if (contextMenuNode.value?.type === "file" || contextMenuNode.value?.type === "workspace") {
        const entry = contextMenuNode.value.data;
        const workspaceOpen = !!getActions()?.isWorkspaceOpen?.value;
        if (isWorkspaceFile(entry) && !workspaceOpen) {
          items.push({
            label: "Workspace öffnen",
            icon: "pi pi-box",
            command: () => openWorkspaceFile(entry)
          });
        }
        const ansichten = kandidatenFuer(entry);
        const eigene = ansichten.filter((art) => !!art.workspaceKind);
        const allgemeine = ansichten.filter((art) => !art.workspaceKind);
        const asItem = (art) => ({ label: art.name, icon: art.icon || "pi pi-file", command: () => oeffneMit(art, entry) });
        if (eigene.length > 0) {
          items.push(asItem(eigene[0]));
          if (eigene.length > 1) {
            items.push({
              label: `Weitere ${String(eigene[0].workspaceKind).toUpperCase()}-Ansichten`,
              icon: "pi pi-clone",
              items: eigene.slice(1).map(asItem)
            });
          }
        }
        if (allgemeine.length > 0) {
          items.push({
            label: "Öffnen mit",
            icon: "pi pi-external-link",
            items: allgemeine.map(asItem)
          });
        }
        if (ansichten.length > 0) items.push({ separator: true });
        if (isEcoreFile(entry)) {
          const models = modelsForMenu();
          items.push({
            label: models.length > 1 ? `Add ${models.length} Models to Workspace` : "Add Model to Workspace",
            icon: "pi pi-plus-circle",
            disabled: !workspaceOpen,
            command: () => addModelsToWorkspace(models)
          });
        }
        if (isXmiFile(entry) && !isWspFile(entry)) {
          items.push({
            label: "Add Instances to Workspace",
            icon: "pi pi-database",
            disabled: !workspaceOpen,
            command: () => handleAddInstancesToWorkspace()
          });
        }
        if (isCoclFile(entry)) {
          items.push({
            label: "Add C-OCL Constraints to Workspace",
            icon: "pi pi-check-square",
            disabled: !workspaceOpen,
            command: () => handleAddCoclToWorkspace()
          });
        }
        if (items.length > 0 && !items[items.length - 1].separator) items.push({ separator: true });
        if ((isEcoreFile(entry) || isXmiFile(entry) && !isWspFile(entry)) && atlasUploadAvailable()) {
          items.push({
            label: "Publish to Atlas...",
            icon: "pi pi-cloud-upload",
            command: () => handlePublishToAtlas()
          });
          items.push({ separator: true });
        }
        if (isCoclFile(entry) && atlasBrowserAvailable()) {
          items.push({
            label: "Send to Server",
            icon: "pi pi-cloud-upload",
            command: () => handleCoclSendToServer()
          });
          items.push({ separator: true });
        }
        if (isDatagenFile(entry)) {
          items.push({
            label: "Send to Server",
            icon: "pi pi-cloud-upload",
            command: () => handleDatagenSendToServer()
          });
          items.push({
            label: "Generate on Server",
            icon: "pi pi-cloud",
            command: () => handleDatagenGenerateOnServer()
          });
          items.push({ separator: true });
        }
        const actions = fileActionRegistry.matching(entry);
        for (const action of actions) {
          items.push({
            label: action.label,
            icon: action.icon || "pi pi-external-link",
            command: () => runFileAction(action, entry)
          });
        }
        if (actions.length > 0) items.push({ separator: true });
        if (items.length > 0 && items[items.length - 1].separator) items.pop();
      }
      if (contextMenuNode.value?.type === "source" || contextMenuNode.value?.type === "directory") {
        const models = ecoreFilesBelow(contextMenuNode.value);
        if (models.length > 0) {
          items.push(
            {
              label: `Add all Models in Folder (${models.length})`,
              icon: "pi pi-plus-circle",
              disabled: !getActions()?.isWorkspaceOpen?.value,
              command: () => addModelsToWorkspace(models)
            },
            { separator: true }
          );
        }
        const templates = getActions()?.instanceTemplates?.() ?? [];
        for (const template of templates) {
          items.push({
            label: `${template.label} …`,
            icon: template.icon,
            command: () => startTemplate(template)
          });
        }
        if (templates.length > 0) items.push({ separator: true });
        items.push(
          {
            label: "New Workspace",
            icon: "pi pi-box",
            command: () => showNewWorkspaceDialog.value = true
          },
          {
            label: "New Folder",
            icon: "pi pi-folder-plus",
            command: () => showNewFolderDialog.value = true
          },
          {
            label: "New File",
            icon: "pi pi-file-plus",
            command: () => showNewFileDialog.value = true
          },
          {
            label: "New Constraint File (.c-ocl)",
            icon: "pi pi-check-square",
            command: () => showNewCoclDialog.value = true
          }
        );
      }
      if (contextMenuNode.value?.type === "source") {
        items.push(
          { separator: true },
          {
            label: "Refresh",
            icon: "pi pi-refresh",
            command: () => {
              if (contextMenuSource.value) {
                fileSystem.refreshSource(contextMenuSource.value.id);
              }
            }
          },
          {
            label: "Remove",
            icon: "pi pi-trash",
            command: () => {
              if (contextMenuSource.value) {
                fileSystem.removeSource(contextMenuSource.value.id);
              }
            }
          }
        );
      }
      return items;
    });
    const showNewFolderDialog = ref(false);
    const showNewFileDialog = ref(false);
    const templateDialog = ref(null);
    const templateName = ref("");
    const templateError = ref(null);
    const templateBusy = ref(false);
    function startTemplate(template) {
      const node = contextMenuNode.value;
      const folder = node?.type === "directory" ? node.data.path : "";
      templateDialog.value = { ...template, folder, sourceId: contextMenuSource.value?.id ?? "" };
      templateName.value = "";
      templateError.value = null;
    }
    async function createFromTemplate() {
      const dialog = templateDialog.value;
      const name = templateName.value.trim();
      if (!dialog || !name || templateBusy.value) return;
      templateBusy.value = true;
      try {
        const problem = await getActions()?.createInstanceFromTemplate?.(dialog.id, name, dialog.folder, dialog.sourceId);
        if (problem) templateError.value = problem;
        else templateDialog.value = null;
      } finally {
        templateBusy.value = false;
      }
    }
    const showNewWorkspaceDialog = ref(false);
    const showNewCoclDialog = ref(false);
    const newItemName = ref("");
    const newWorkspaceKind = ref("cwm");
    const newCoclName = ref("");
    const hasSources = computed(() => fileSystem.sources.value.length > 0);
    function handleNodeSelect(node) {
      console.log("handleNodeSelect called with:", node);
      const treeNode = node.node ?? node;
      if (treeNode.type === "source") {
        expandedKeys.value[treeNode.key] = true;
        return;
      }
      const anchor = selectionAnchor;
      if (clickModifiers.range && anchor) {
        const order = visibleKeys(shownNodes.value, expandedKeys.value);
        void nextTick(() => {
          selectedKey.value = rangeKeys(order, anchor, treeNode.key);
        });
        return;
      }
      selectionAnchor = treeNode.key;
      if (clickModifiers.add) return;
      const entry = treeNode.data;
      console.log("File selected:", entry);
      fileSystem.selectedFile.value = entry;
      getActions()?.selectFile(entry);
      if (entry.isDirectory) {
        expandedKeys.value[treeNode.key] = true;
        return;
      }
      if (!isWorkspaceFile(entry)) void openWithDefault(entry);
    }
    async function openWithDefault(entry) {
      const ctxSvc = tsm?.getService?.("gene.editor.context");
      if (!ctxSvc?.editorFuer) return;
      let content = null;
      try {
        content = await fileSystem.readTextFile(entry);
      } catch (e) {
        console.warn("[FileExplorer] Datei nicht lesbar:", entry.path, e);
        return;
      }
      if (content == null) return;
      const art = ctxSvc.editorFuer(entry.path, content);
      if (art?.open) await art.open(entry, content);
    }
    async function handleNodeDoubleClick(node) {
      const treeNode = node.node ?? node;
      if (treeNode.type === "source") return;
      const entry = treeNode.data;
      if (entry.isDirectory) return;
      if (isWorkspaceFile(entry) && !props.workspaceOpen) await openWorkspaceFile(entry);
    }
    async function openWorkspaceFile(entry) {
      try {
        const content = await fileSystem.readTextFile(entry);
        if (content) {
          getActions()?.openWorkspace(entry, content);
          const source = fileSystem.getSource(entry.sourceId);
          addRecentWorkspace({
            name: entry.name,
            filePath: entry.path,
            sourceId: entry.sourceId,
            sourceName: source?.name || ""
          });
        }
      } catch (e) {
        console.error("[FileExplorer] Failed to read workspace file:", e);
      }
    }
    const inhaltDerAuswahl = ref(null);
    function hasMenu(node) {
      if (node.type === "source" || node.type === "directory") return true;
      if (node.type === "file" || node.type === "workspace") {
        const entry = node.data;
        return isWorkspaceFile(entry) || isEcoreFile(entry) || isXmiFile(entry) && !isWspFile(entry) || isCoclFile(entry) || isDatagenFile(entry) || kandidatenFuer(entry).length > 0 || fileActionRegistry.matching(entry).length > 0;
      }
      return false;
    }
    function showMenu(event, node) {
      contextMenuNode.value = node;
      inhaltDerAuswahl.value = null;
      if (node.type === "file" || node.type === "workspace") {
        const datei = node.data;
        fileSystem.readTextFile(datei).then((inhalt) => {
          if (contextMenuNode.value === node) inhaltDerAuswahl.value = inhalt ?? null;
        }).catch(() => {
        });
      }
      if (node.type === "source") {
        contextMenuSource.value = node.data;
      } else {
        const sourceId = node.key.split(":")[0];
        contextMenuSource.value = fileSystem.getSource(sourceId) ?? null;
      }
      if (hasMenu(node)) contextMenu.value?.show(event);
    }
    async function handleAddLocalSource() {
      await fileSystem.addLocalSource();
    }
    function handleAddIndexedDB() {
      if (!newSourceName.value || !newDbName.value) return;
      fileSystem.addIndexedDBSource(newSourceName.value, newDbName.value);
      showAddIndexedDBDialog.value = false;
      newSourceName.value = "";
      newDbName.value = "";
    }
    function handleAddGit() {
      if (!newSourceName.value || !newGitUrl.value) return;
      fileSystem.addGitSource(newSourceName.value, newGitUrl.value, newGitToken.value || void 0);
      showAddGitDialog.value = false;
      newSourceName.value = "";
      newGitUrl.value = "";
      newGitToken.value = "";
    }
    async function handleRefreshAll() {
      await fileSystem.refreshAll();
    }
    async function handleCreateFolder() {
      if (!newItemName.value || !contextMenuSource.value) return;
      let parentPath = "";
      if (contextMenuNode.value?.type === "directory") {
        const entry = contextMenuNode.value.data;
        parentPath = entry.path;
      }
      try {
        await fileSystem.createFolder(contextMenuSource.value.id, parentPath, newItemName.value);
        showNewFolderDialog.value = false;
        newItemName.value = "";
        if (contextMenuNode.value) {
          expandedKeys.value[contextMenuNode.value.key] = true;
        }
      } catch (e) {
        console.error("Failed to create folder:", e);
      }
    }
    async function handleCreateFile() {
      if (!newItemName.value || !contextMenuSource.value) return;
      let parentPath = "";
      if (contextMenuNode.value?.type === "directory") {
        const entry = contextMenuNode.value.data;
        parentPath = entry.path;
      }
      try {
        await fileSystem.createFile(contextMenuSource.value.id, parentPath, newItemName.value);
        showNewFileDialog.value = false;
        newItemName.value = "";
        if (contextMenuNode.value) {
          expandedKeys.value[contextMenuNode.value.key] = true;
        }
      } catch (e) {
        console.error("Failed to create file:", e);
      }
    }
    async function handleCreateCoclFile() {
      if (!newCoclName.value || !contextMenuSource.value) return;
      let parentPath = "";
      if (contextMenuNode.value?.type === "directory") {
        const entry = contextMenuNode.value.data;
        parentPath = entry.path;
      }
      let fileName = newCoclName.value;
      if (!fileName.endsWith(".c-ocl")) {
        fileName += ".c-ocl";
      }
      const setName = newCoclName.value.replace(/\.c-ocl$/, "");
      const template = `<?xml version="1.0" encoding="UTF-8"?>
<cocl:OclConstraintSet xmi:version="2.0" xmlns:xmi="http://www.omg.org/XMI"
    xmlns:cocl="http://www.gme.org/cocl/1.0"
    name="${setName}"
    version="1.0"
    description="">

</cocl:OclConstraintSet>
`;
      try {
        await fileSystem.createFile(contextMenuSource.value.id, parentPath, fileName);
        await fileSystem.refreshSource(contextMenuSource.value.id);
        const filePath = parentPath ? `${parentPath}/${fileName}` : fileName;
        const fileEntry = fileSystem.getFileByPath(contextMenuSource.value.id, filePath);
        if (fileEntry) {
          await fileSystem.writeTextFile(fileEntry, template);
        }
        showNewCoclDialog.value = false;
        newCoclName.value = "";
        if (contextMenuNode.value) {
          expandedKeys.value[contextMenuNode.value.key] = true;
        }
      } catch (e) {
        console.error("Failed to create C-OCL file:", e);
      }
    }
    async function handleCreateWorkspace() {
      if (!newItemName.value || !contextMenuSource.value) return;
      let parentPath = "";
      if (contextMenuNode.value?.type === "directory") {
        const entry = contextMenuNode.value.data;
        parentPath = entry.path;
      }
      const fileName = workspaceFileName(newItemName.value, newWorkspaceKind.value);
      try {
        await fileSystem.createWorkspace(contextMenuSource.value.id, parentPath, fileName, workspaceBaseName(fileName));
        showNewWorkspaceDialog.value = false;
        newItemName.value = "";
        if (contextMenuNode.value) {
          expandedKeys.value[contextMenuNode.value.key] = true;
        }
      } catch (e) {
        console.error("Failed to create workspace:", e);
      }
    }
    function modelsForMenu() {
      const node = contextMenuNode.value;
      if (!node) return [];
      const entry = node.data;
      if (!selectedKey.value[node.key]) return isEcoreFile(entry) ? [entry] : [];
      const selected = selectedEcoreFiles(fileSystem.treeNodes.value, selectedKey.value);
      return selected.length > 0 ? selected : [entry];
    }
    async function addModelsToWorkspace(entries) {
      const actions = getActions();
      if (!actions || entries.length === 0) return;
      const items = [];
      const unreadable = [];
      for (const entry of entries) {
        try {
          const content = await fileSystem.readTextFile(entry);
          if (content) items.push({ entry, content });
          else unreadable.push(entry.path);
        } catch (e) {
          console.error("[FileExplorer] Failed to read .ecore file:", entry.path, e);
          unreadable.push(entry.path);
        }
      }
      if (actions.loadModels) await actions.loadModels(items, unreadable);
      else for (const { entry, content } of items) await actions.loadModel(entry, content);
    }
    async function runFileAction(action, entry) {
      try {
        const content = await fileSystem.readTextFile(entry);
        await action.run({ entry, content: content ?? "" });
      } catch (e) {
        console.error("[FileExplorer] File action failed:", action.id, e);
      }
    }
    async function handlePublishToAtlas() {
      if (!contextMenuNode.value || contextMenuNode.value.type !== "file") return;
      const entry = contextMenuNode.value.data;
      if (!isEcoreFile(entry) && !isXmiFile(entry)) return;
      try {
        const content = await fileSystem.readTextFile(entry);
        if (content) {
          getActions()?.publishToAtlas(entry, content);
        }
      } catch (e) {
        console.error("[FileExplorer] Failed to read file for Atlas publish:", e);
      }
    }
    async function handleAddInstancesToWorkspace() {
      if (!contextMenuNode.value || contextMenuNode.value.type !== "file" && contextMenuNode.value.type !== "workspace") return;
      const entry = contextMenuNode.value.data;
      if (!isXmiFile(entry) || isWspFile(entry)) return;
      try {
        const content = await fileSystem.readTextFile(entry);
        if (content) {
          console.log("[FileExplorer] Adding instances to workspace:", entry.name, "content length:", content.length);
          getActions()?.loadInstances(entry, content);
          console.log("[FileExplorer] instance-add event emitted");
        } else {
          console.warn("[FileExplorer] No content read from file:", entry.name);
        }
      } catch (e) {
        console.error("[FileExplorer] Failed to read .xmi file:", e);
      }
    }
    async function handleAddCoclToWorkspace() {
      if (!contextMenuNode.value || contextMenuNode.value.type !== "file") return;
      const entry = contextMenuNode.value.data;
      if (!isCoclFile(entry)) return;
      try {
        const content = await fileSystem.readTextFile(entry);
        if (content) {
          console.log("[FileExplorer] Adding C-OCL constraints to workspace:", entry.name, "content length:", content.length);
          getActions()?.loadCoclFile(entry, content);
          console.log("[FileExplorer] cocl-add event emitted");
        } else {
          console.warn("[FileExplorer] No content read from file:", entry.name);
        }
      } catch (e) {
        console.error("[FileExplorer] Failed to read .c-ocl file:", e);
      }
    }
    async function handleCoclSendToServer() {
      if (!contextMenuNode.value || contextMenuNode.value.type !== "file") return;
      const entry = contextMenuNode.value.data;
      if (!isCoclFile(entry)) return;
      try {
        const content = await fileSystem.readTextFile(entry);
        if (!content) return;
        const nameMatch = content.match(/name="([^"]+)"/);
        const versionMatch = content.match(/version="([^"]+)"/);
        const name = nameMatch?.[1] || entry.name.replace(".c-ocl", "");
        const version = versionMatch?.[1] || "1.0";
        const browser = tsm?.getService("gene.atlas.browser");
        if (!browser) {
          console.warn("[FileExplorer] No Atlas browser");
          return;
        }
        const conn = browser.connections?.value?.find((c) => c.status === "connected");
        if (!conn) {
          console.warn("[FileExplorer] No Atlas connection");
          return;
        }
        const client = browser.getClient(conn.id);
        if (!client) return;
        const id = name.toLowerCase().replace(/\s+/g, "-");
        await client.uploadObject(conn.scopeName, "cocl", "draft", id, content, { name, version, override: true });
        console.log(`[FileExplorer] C-OCL uploaded: ${name} v${version}`);
      } catch (e) {
        console.error("[FileExplorer] Failed to send C-OCL to server:", e);
      }
    }
    async function handleDatagenSendToServer() {
      if (!contextMenuNode.value || contextMenuNode.value.type !== "file") return;
      const entry = contextMenuNode.value.data;
      if (!isDatagenFile(entry)) return;
      try {
        const content = await fileSystem.readTextFile(entry);
        if (!content) return;
        const nameMatch = content.match(/name="([^"]+)"/);
        const versionMatch = content.match(/version="([^"]+)"/);
        const name = nameMatch?.[1] || entry.name.replace(".datagen", "");
        const version = versionMatch?.[1] || "1.0";
        const baseUrl = `${window.location.origin}/rest`;
        const id = name.toLowerCase().replace(/\s+/g, "-");
        const params = new URLSearchParams({ name, version, override: "true" });
        const res = await fetch(`${baseUrl}/jena/registries/DataGen/stages/draft/${encodeURIComponent(id)}?${params}`, {
          method: "POST",
          headers: { "Content-Type": "application/xmi", "Accept": "application/json" },
          body: content
        });
        if (res.ok) {
          console.log(`[FileExplorer] DataGen config uploaded: ${name} v${version}`);
        } else {
          console.error(`[FileExplorer] Upload failed: ${res.status}`);
        }
      } catch (e) {
        console.error("[FileExplorer] Failed to send datagen to server:", e);
      }
    }
    async function handleDatagenGenerateOnServer() {
      if (!contextMenuNode.value || contextMenuNode.value.type !== "file") return;
      const entry = contextMenuNode.value.data;
      if (!isDatagenFile(entry)) return;
      try {
        const content = await fileSystem.readTextFile(entry);
        if (!content) return;
        const baseUrl = `${window.location.origin}/rest`;
        const res = await fetch(`${baseUrl}/datagen`, {
          method: "POST",
          headers: { "Content-Type": "application/xmi", "Accept": "application/xmi" },
          body: content
        });
        if (res.ok) {
          const resultXmi = await res.text();
          console.log(`[FileExplorer] Server generation result: ${resultXmi.length} chars`);
          if ("showSaveFilePicker" in window) {
            const handle = await window.showSaveFilePicker({
              suggestedName: entry.name.replace(".datagen", ".xmi")
            });
            const writable = await handle.createWritable();
            await writable.write(resultXmi);
            await writable.close();
          }
        } else {
          console.error(`[FileExplorer] Server generation failed: ${res.status}`);
        }
      } catch (e) {
        if (e.name !== "AbortError") {
          console.error("[FileExplorer] Failed to generate on server:", e);
        }
      }
    }
    function toggleAddMenu(event) {
      if (event?.currentTarget) {
        addMenu.value?.toggle(event);
        return;
      }
      const anchor = document.querySelector(".sidebar-header-actions .sidebar-action-btn") || document.querySelector(".activity-bar") || document.body;
      addMenu.value?.toggle({ currentTarget: anchor });
    }
    onMounted(() => {
      const eb = tsm?.getService("gene.eventbus");
      eb?.on?.("explorer:add-source", toggleAddMenu);
      eb?.on?.("explorer:refresh-all", handleRefreshAll);
    });
    onUnmounted(() => {
      const eb = tsm?.getService("gene.eventbus");
      eb?.off?.("explorer:add-source", toggleAddMenu);
      eb?.off?.("explorer:refresh-all", handleRefreshAll);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createCommentVNode(" API not supported message "),
        !unref(fileSystem).isSupported() ? (openBlock(), createBlock(unref(Message), {
          key: 0,
          severity: "warn",
          closable: false,
          class: "api-warning"
        }, {
          default: withCtx(() => [..._cache[33] || (_cache[33] = [
            createTextVNode(
              " File System Access API is not supported in this browser. Please use Chrome, Edge, or Opera. ",
              -1
              /* CACHED */
            )
          ])]),
          _: 1
          /* STABLE */
        })) : unref(fileSystem).loading.value ? (openBlock(), createElementBlock(
          Fragment,
          { key: 1 },
          [
            createCommentVNode(" Loading indicator "),
            _cache[34] || (_cache[34] = createElementVNode(
              "div",
              { class: "loading-state" },
              [
                createElementVNode("i", { class: "pi pi-spin pi-spinner" }),
                createElementVNode("span", null, "Loading files...")
              ],
              -1
              /* CACHED */
            ))
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : unref(fileSystem).error.value ? (openBlock(), createElementBlock(
          Fragment,
          { key: 2 },
          [
            createCommentVNode(" Error message "),
            createVNode(unref(Message), {
              severity: "error",
              closable: false,
              class: "error-message"
            }, {
              default: withCtx(() => [
                createTextVNode(
                  toDisplayString(unref(fileSystem).error.value),
                  1
                  /* TEXT */
                )
              ]),
              _: 1
              /* STABLE */
            })
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : !unref(hasSources) ? (openBlock(), createElementBlock(
          Fragment,
          { key: 3 },
          [
            createCommentVNode(" Empty state - no sources "),
            createElementVNode("div", _hoisted_2$1, [
              _cache[35] || (_cache[35] = createElementVNode(
                "i",
                { class: "pi pi-inbox" },
                null,
                -1
                /* CACHED */
              )),
              _cache[36] || (_cache[36] = createElementVNode(
                "p",
                null,
                "No sources added",
                -1
                /* CACHED */
              )),
              _cache[37] || (_cache[37] = createElementVNode(
                "p",
                { class: "hint" },
                "Add a folder, IndexedDB storage, or Git repository",
                -1
                /* CACHED */
              )),
              createVNode(unref(Button), {
                label: "Add Source",
                icon: "pi pi-plus",
                size: "small",
                onClick: toggleAddMenu
              })
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : (openBlock(), createElementBlock(
          Fragment,
          { key: 4 },
          [
            createCommentVNode(" File tree with sources "),
            createElementVNode("div", _hoisted_3$1, [
              createVNode(unref(Tree), {
                value: unref(shownNodes),
                selectionKeys: unref(selectedKey),
                "onUpdate:selectionKeys": _cache[3] || (_cache[3] = ($event) => isRef(selectedKey) ? selectedKey.value = $event : null),
                expandedKeys: unref(expandedKeys),
                "onUpdate:expandedKeys": _cache[4] || (_cache[4] = ($event) => isRef(expandedKeys) ? expandedKeys.value = $event : null),
                selectionMode: "multiple",
                metaKeySelection: true,
                onClickCapture: rememberModifiers,
                onKeydownCapture: rememberModifiers,
                onNodeSelect: handleNodeSelect,
                onNodeDblclick: handleNodeDoubleClick,
                class: "file-tree"
              }, {
                default: withCtx(({ node }) => [
                  createElementVNode(
                    "div",
                    {
                      class: normalizeClass(["tree-node", {
                        "is-source": node.type === "source",
                        "is-workspace": node.type === "workspace",
                        "is-directory": node.type === "directory",
                        "is-loading": node.loading
                      }])
                    },
                    [
                      createElementVNode(
                        "span",
                        _hoisted_4$1,
                        toDisplayString(node.label),
                        1
                        /* TEXT */
                      ),
                      node.loading ? (openBlock(), createElementBlock("i", _hoisted_5$1)) : createCommentVNode("v-if", true),
                      node.type === "workspace" ? (openBlock(), createElementBlock("span", {
                        key: 1,
                        class: normalizeClass(["workspace-badge", `workspace-badge--${unref(workspaceKindOf)(node.data.path)}`]),
                        title: unref(workspaceKindOf)(node.data.path) === "cwm" ? "CWM-Workspace" : "EMF-Workspace"
                      }, toDisplayString(unref(workspaceKindOf)(node.data.path) === "cwm" ? "CWM" : "EMF"), 11, _hoisted_6$1)) : createCommentVNode("v-if", true),
                      createCommentVNode(" Shown on hover; the click stays here and does not select the row "),
                      createElementVNode(
                        "span",
                        {
                          class: "node-actions",
                          onClick: _cache[0] || (_cache[0] = withModifiers(() => {
                          }, ["stop"])),
                          onDblclick: _cache[1] || (_cache[1] = withModifiers(() => {
                          }, ["stop"])),
                          onMousedown: _cache[2] || (_cache[2] = withModifiers(() => {
                          }, ["stop"]))
                        },
                        [
                          hasMenu(node) ? (openBlock(), createElementBlock("button", {
                            key: 0,
                            class: "node-action",
                            title: "Mehr",
                            onClick: ($event) => showMenu($event, node)
                          }, [..._cache[38] || (_cache[38] = [
                            createElementVNode(
                              "i",
                              { class: "pi pi-ellipsis-h" },
                              null,
                              -1
                              /* CACHED */
                            )
                          ])], 8, _hoisted_7$1)) : createCommentVNode("v-if", true)
                        ],
                        32
                        /* NEED_HYDRATION */
                      )
                    ],
                    2
                    /* CLASS */
                  )
                ]),
                _: 1
                /* STABLE */
              }, 8, ["value", "selectionKeys", "expandedKeys"])
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )),
        createCommentVNode(" Add Source Menu "),
        createVNode(
          unref(Menu),
          {
            ref_key: "addMenu",
            ref: addMenu,
            model: addMenuItems,
            popup: true
          },
          null,
          512
          /* NEED_PATCH */
        ),
        createCommentVNode(" Context Menu (for sources and folders) "),
        createVNode(unref(TieredMenu), {
          ref_key: "contextMenu",
          ref: contextMenu,
          model: unref(contextMenuItems),
          popup: true,
          "data-testid": "gene.Explorer.Menu"
        }, null, 8, ["model"]),
        createCommentVNode(" New Folder Dialog "),
        createVNode(unref(Dialog), {
          visible: unref(showNewFolderDialog),
          "onUpdate:visible": _cache[7] || (_cache[7] = ($event) => isRef(showNewFolderDialog) ? showNewFolderDialog.value = $event : null),
          header: "New Folder",
          modal: true,
          style: { width: "350px" },
          onHide: _cache[8] || (_cache[8] = ($event) => newItemName.value = "")
        }, {
          footer: withCtx(() => [
            createVNode(unref(Button), {
              label: "Cancel",
              severity: "secondary",
              onClick: _cache[6] || (_cache[6] = ($event) => showNewFolderDialog.value = false)
            }),
            createVNode(unref(Button), {
              label: "Create",
              onClick: handleCreateFolder,
              disabled: !unref(newItemName)
            }, null, 8, ["disabled"])
          ]),
          default: withCtx(() => [
            createElementVNode("div", _hoisted_8$1, [
              createElementVNode("div", _hoisted_9$1, [
                _cache[39] || (_cache[39] = createElementVNode(
                  "label",
                  { for: "folder-name" },
                  "Folder Name",
                  -1
                  /* CACHED */
                )),
                createVNode(unref(InputText), {
                  id: "folder-name",
                  modelValue: unref(newItemName),
                  "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => isRef(newItemName) ? newItemName.value = $event : null),
                  placeholder: "New Folder",
                  class: "w-full",
                  onKeyup: withKeys(handleCreateFolder, ["enter"])
                }, null, 8, ["modelValue"])
              ])
            ])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["visible"]),
        createCommentVNode(" New File Dialog "),
        createVNode(unref(Dialog), {
          visible: unref(showNewFileDialog),
          "onUpdate:visible": _cache[11] || (_cache[11] = ($event) => isRef(showNewFileDialog) ? showNewFileDialog.value = $event : null),
          header: "New File",
          modal: true,
          style: { width: "350px" },
          onHide: _cache[12] || (_cache[12] = ($event) => newItemName.value = "")
        }, {
          footer: withCtx(() => [
            createVNode(unref(Button), {
              label: "Cancel",
              severity: "secondary",
              onClick: _cache[10] || (_cache[10] = ($event) => showNewFileDialog.value = false)
            }),
            createVNode(unref(Button), {
              label: "Create",
              onClick: handleCreateFile,
              disabled: !unref(newItemName)
            }, null, 8, ["disabled"])
          ]),
          default: withCtx(() => [
            createElementVNode("div", _hoisted_10$1, [
              createElementVNode("div", _hoisted_11$1, [
                _cache[40] || (_cache[40] = createElementVNode(
                  "label",
                  { for: "file-name" },
                  "File Name",
                  -1
                  /* CACHED */
                )),
                createVNode(unref(InputText), {
                  id: "file-name",
                  modelValue: unref(newItemName),
                  "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => isRef(newItemName) ? newItemName.value = $event : null),
                  placeholder: "newfile.txt",
                  class: "w-full",
                  onKeyup: withKeys(handleCreateFile, ["enter"])
                }, null, 8, ["modelValue"])
              ])
            ])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["visible"]),
        createCommentVNode(" New C-OCL Constraint File Dialog "),
        createVNode(unref(Dialog), {
          visible: unref(showNewCoclDialog),
          "onUpdate:visible": _cache[15] || (_cache[15] = ($event) => isRef(showNewCoclDialog) ? showNewCoclDialog.value = $event : null),
          header: "New Constraint File",
          modal: true,
          style: { width: "350px" },
          onHide: _cache[16] || (_cache[16] = ($event) => newCoclName.value = "")
        }, {
          footer: withCtx(() => [
            createVNode(unref(Button), {
              label: "Cancel",
              severity: "secondary",
              onClick: _cache[14] || (_cache[14] = ($event) => showNewCoclDialog.value = false)
            }),
            createVNode(unref(Button), {
              label: "Create",
              onClick: handleCreateCoclFile,
              disabled: !unref(newCoclName)
            }, null, 8, ["disabled"])
          ]),
          default: withCtx(() => [
            createElementVNode("div", _hoisted_12$1, [
              createElementVNode("div", _hoisted_13$1, [
                _cache[41] || (_cache[41] = createElementVNode(
                  "label",
                  { for: "cocl-name" },
                  "Constraint Set Name",
                  -1
                  /* CACHED */
                )),
                createVNode(unref(InputText), {
                  id: "cocl-name",
                  modelValue: unref(newCoclName),
                  "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => isRef(newCoclName) ? newCoclName.value = $event : null),
                  placeholder: "MyConstraints",
                  class: "w-full",
                  onKeyup: withKeys(handleCreateCoclFile, ["enter"])
                }, null, 8, ["modelValue"])
              ])
            ])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["visible"]),
        createCommentVNode(" New instance file from a template of the open workspace "),
        createVNode(unref(Dialog), {
          visible: !!unref(templateDialog),
          header: unref(templateDialog)?.label,
          modal: true,
          style: { width: "380px" },
          "data-testid": "gene.Explorer.NewFromTemplate",
          "onUpdate:visible": _cache[19] || (_cache[19] = (v) => {
            if (!v) templateDialog.value = null;
          })
        }, {
          footer: withCtx(() => [
            createVNode(unref(Button), {
              label: "Abbrechen",
              severity: "secondary",
              onClick: _cache[18] || (_cache[18] = ($event) => templateDialog.value = null)
            }),
            createVNode(unref(Button), {
              label: "Anlegen",
              loading: unref(templateBusy),
              disabled: !unref(templateName).trim(),
              onClick: createFromTemplate
            }, null, 8, ["loading", "disabled"])
          ]),
          default: withCtx(() => [
            createElementVNode("div", _hoisted_14$1, [
              createElementVNode("div", _hoisted_15$1, [
                _cache[42] || (_cache[42] = createElementVNode(
                  "label",
                  { for: "template-name" },
                  "Name",
                  -1
                  /* CACHED */
                )),
                createVNode(unref(InputText), {
                  id: "template-name",
                  modelValue: unref(templateName),
                  "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => isRef(templateName) ? templateName.value = $event : null),
                  placeholder: "Schulwesen",
                  class: "w-full",
                  autofocus: "",
                  onKeyup: withKeys(createFromTemplate, ["enter"])
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("p", _hoisted_16$1, [
                _cache[43] || (_cache[43] = createTextVNode(
                  "Wird in ",
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "code",
                  null,
                  toDisplayString(unref(templateDialog)?.folder || "/"),
                  1
                  /* TEXT */
                ),
                _cache[44] || (_cache[44] = createTextVNode(
                  " angelegt, in den Workspace eingetragen und geöffnet.",
                  -1
                  /* CACHED */
                ))
              ]),
              unref(templateError) ? (openBlock(), createBlock(unref(Message), {
                key: 0,
                severity: "warn",
                closable: false
              }, {
                default: withCtx(() => [
                  createTextVNode(
                    toDisplayString(unref(templateError)),
                    1
                    /* TEXT */
                  )
                ]),
                _: 1
                /* STABLE */
              })) : createCommentVNode("v-if", true)
            ])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["visible", "header"]),
        createCommentVNode(" New Workspace Dialog "),
        createVNode(unref(Dialog), {
          visible: unref(showNewWorkspaceDialog),
          "onUpdate:visible": _cache[22] || (_cache[22] = ($event) => isRef(showNewWorkspaceDialog) ? showNewWorkspaceDialog.value = $event : null),
          header: "New Workspace",
          modal: true,
          style: { width: "350px" },
          onHide: _cache[23] || (_cache[23] = ($event) => newItemName.value = "")
        }, {
          footer: withCtx(() => [
            createVNode(unref(Button), {
              label: "Cancel",
              severity: "secondary",
              onClick: _cache[21] || (_cache[21] = ($event) => showNewWorkspaceDialog.value = false)
            }),
            createVNode(unref(Button), {
              label: "Create",
              onClick: handleCreateWorkspace,
              disabled: !unref(newItemName)
            }, null, 8, ["disabled"])
          ]),
          default: withCtx(() => [
            createElementVNode("div", _hoisted_17$1, [
              createElementVNode("div", _hoisted_18$1, [
                _cache[45] || (_cache[45] = createElementVNode(
                  "label",
                  { for: "workspace-name" },
                  "Workspace Name",
                  -1
                  /* CACHED */
                )),
                createVNode(unref(InputText), {
                  id: "workspace-name",
                  modelValue: unref(newItemName),
                  "onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => isRef(newItemName) ? newItemName.value = $event : null),
                  placeholder: "My Workspace",
                  class: "w-full",
                  onKeyup: withKeys(handleCreateWorkspace, ["enter"])
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_19$1, [
                _cache[46] || (_cache[46] = createElementVNode(
                  "label",
                  null,
                  "Art",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_20$1, [
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(unref(WORKSPACE_KINDS), (k) => {
                      return openBlock(), createElementBlock("button", {
                        key: k.kind,
                        type: "button",
                        role: "radio",
                        class: normalizeClass(["workspace-kind", { "is-selected": unref(newWorkspaceKind) === k.kind }]),
                        "aria-checked": unref(newWorkspaceKind) === k.kind,
                        "data-testid": `gene.NewWorkspace.Kind.${k.kind}`,
                        onClick: ($event) => newWorkspaceKind.value = k.kind
                      }, [
                        createElementVNode(
                          "span",
                          _hoisted_22$1,
                          toDisplayString(k.label),
                          1
                          /* TEXT */
                        ),
                        createElementVNode(
                          "span",
                          _hoisted_23$1,
                          toDisplayString(k.description),
                          1
                          /* TEXT */
                        )
                      ], 10, _hoisted_21$1);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ])
              ]),
              createElementVNode("p", _hoisted_24$1, [
                _cache[47] || (_cache[47] = createTextVNode(
                  " Legt ",
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "code",
                  null,
                  toDisplayString(unref(newItemName) ? unref(workspaceFileName)(unref(newItemName), unref(newWorkspaceKind)) : `…${unref(newWorkspaceKind) === "cwm" ? ".cws" : ".wsp"}`),
                  1
                  /* TEXT */
                ),
                _cache[48] || (_cache[48] = createTextVNode(
                  " mit einer leeren Workspace-Definition an. Die Art lässt sich später nicht mehr ändern. ",
                  -1
                  /* CACHED */
                ))
              ])
            ])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["visible"]),
        createCommentVNode(" Add IndexedDB Dialog "),
        createVNode(unref(Dialog), {
          visible: unref(showAddIndexedDBDialog),
          "onUpdate:visible": _cache[27] || (_cache[27] = ($event) => isRef(showAddIndexedDBDialog) ? showAddIndexedDBDialog.value = $event : null),
          header: "Add IndexedDB Storage",
          modal: true,
          style: { width: "400px" }
        }, {
          footer: withCtx(() => [
            createVNode(unref(Button), {
              label: "Cancel",
              severity: "secondary",
              onClick: _cache[26] || (_cache[26] = ($event) => showAddIndexedDBDialog.value = false)
            }),
            createVNode(unref(Button), {
              label: "Add",
              onClick: handleAddIndexedDB,
              disabled: !unref(newSourceName) || !unref(newDbName)
            }, null, 8, ["disabled"])
          ]),
          default: withCtx(() => [
            createElementVNode("div", _hoisted_25$1, [
              createElementVNode("div", _hoisted_26$1, [
                _cache[49] || (_cache[49] = createElementVNode(
                  "label",
                  { for: "idb-name" },
                  "Display Name",
                  -1
                  /* CACHED */
                )),
                createVNode(unref(InputText), {
                  id: "idb-name",
                  modelValue: unref(newSourceName),
                  "onUpdate:modelValue": _cache[24] || (_cache[24] = ($event) => isRef(newSourceName) ? newSourceName.value = $event : null),
                  placeholder: "My Storage",
                  class: "w-full"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_27$1, [
                _cache[50] || (_cache[50] = createElementVNode(
                  "label",
                  { for: "idb-db" },
                  "Database Name",
                  -1
                  /* CACHED */
                )),
                createVNode(unref(InputText), {
                  id: "idb-db",
                  modelValue: unref(newDbName),
                  "onUpdate:modelValue": _cache[25] || (_cache[25] = ($event) => isRef(newDbName) ? newDbName.value = $event : null),
                  placeholder: "gene-storage",
                  class: "w-full"
                }, null, 8, ["modelValue"])
              ])
            ])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["visible"]),
        createCommentVNode(" Add Git Dialog "),
        createVNode(unref(Dialog), {
          visible: unref(showAddGitDialog),
          "onUpdate:visible": _cache[32] || (_cache[32] = ($event) => isRef(showAddGitDialog) ? showAddGitDialog.value = $event : null),
          header: "Add Git Repository",
          modal: true,
          style: { width: "400px" }
        }, {
          footer: withCtx(() => [
            createVNode(unref(Button), {
              label: "Cancel",
              severity: "secondary",
              onClick: _cache[31] || (_cache[31] = ($event) => showAddGitDialog.value = false)
            }),
            createVNode(unref(Button), {
              label: "Add",
              onClick: handleAddGit,
              disabled: !unref(newSourceName) || !unref(newGitUrl)
            }, null, 8, ["disabled"])
          ]),
          default: withCtx(() => [
            createElementVNode("div", _hoisted_28$1, [
              createElementVNode("div", _hoisted_29$1, [
                _cache[51] || (_cache[51] = createElementVNode(
                  "label",
                  { for: "git-name" },
                  "Display Name",
                  -1
                  /* CACHED */
                )),
                createVNode(unref(InputText), {
                  id: "git-name",
                  modelValue: unref(newSourceName),
                  "onUpdate:modelValue": _cache[28] || (_cache[28] = ($event) => isRef(newSourceName) ? newSourceName.value = $event : null),
                  placeholder: "My Repo",
                  class: "w-full"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_30$1, [
                _cache[52] || (_cache[52] = createElementVNode(
                  "label",
                  { for: "git-url" },
                  "Repository URL",
                  -1
                  /* CACHED */
                )),
                createVNode(unref(InputText), {
                  id: "git-url",
                  modelValue: unref(newGitUrl),
                  "onUpdate:modelValue": _cache[29] || (_cache[29] = ($event) => isRef(newGitUrl) ? newGitUrl.value = $event : null),
                  placeholder: "https://github.com/user/repo",
                  class: "w-full"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_31$1, [
                _cache[53] || (_cache[53] = createElementVNode(
                  "label",
                  { for: "git-token" },
                  "Access Token (optional)",
                  -1
                  /* CACHED */
                )),
                createVNode(unref(InputText), {
                  id: "git-token",
                  modelValue: unref(newGitToken),
                  "onUpdate:modelValue": _cache[30] || (_cache[30] = ($event) => isRef(newGitToken) ? newGitToken.value = $event : null),
                  type: "password",
                  placeholder: "ghp_...",
                  class: "w-full"
                }, null, 8, ["modelValue"])
              ])
            ])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["visible"])
      ]);
    };
  }
});

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const FileExplorer = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-f4e9f979"]]);

const _hoisted_1 = { class: "workspace-preview" };
const _hoisted_2 = {
  key: 0,
  class: "recent-panel"
};
const _hoisted_3 = { class: "recent-section" };
const _hoisted_4 = { class: "recent-header" };
const _hoisted_5 = {
  key: 0,
  class: "recent-kinds",
  role: "radiogroup",
  "data-testid": "gene.RecentWorkspaces.Kind"
};
const _hoisted_6 = ["aria-checked", "onClick"];
const _hoisted_7 = ["onClick"];
const _hoisted_8 = { class: "recent-item-info" };
const _hoisted_9 = { class: "recent-item-name" };
const _hoisted_10 = { class: "recent-item-path" };
const _hoisted_11 = ["onClick"];
const _hoisted_12 = {
  key: 1,
  class: "recent-empty"
};
const _hoisted_13 = { key: 0 };
const _hoisted_14 = { key: 1 };
const _hoisted_15 = { class: "empty-state" };
const _hoisted_16 = { class: "preview-content" };
const _hoisted_17 = { class: "preview-header" };
const _hoisted_18 = { class: "preview-details" };
const _hoisted_19 = { class: "detail-row" };
const _hoisted_20 = { class: "detail-value" };
const _hoisted_21 = {
  key: 0,
  class: "detail-row"
};
const _hoisted_22 = { class: "detail-value" };
const _hoisted_23 = { class: "detail-row" };
const _hoisted_24 = { class: "detail-value" };
const _hoisted_25 = {
  key: 1,
  class: "detail-row"
};
const _hoisted_26 = { class: "detail-value path" };
const _hoisted_27 = { class: "detail-row" };
const _hoisted_28 = { class: "detail-value path" };
const _hoisted_29 = { class: "xmi-preview" };
const _hoisted_30 = { class: "xmi-content" };
const _hoisted_31 = { class: "plugin-preview" };
const _hoisted_32 = { class: "empty-state" };
const _hoisted_33 = { class: "xmi-file-preview" };
const _hoisted_34 = {
  key: 1,
  class: "xmi-fallback-preview"
};
const _hoisted_35 = { class: "preview-label" };
const _hoisted_36 = { class: "xmi-content" };
const _hoisted_37 = { class: "preview-content" };
const _hoisted_38 = { class: "preview-header" };
const _hoisted_39 = { class: "preview-details" };
const _hoisted_40 = { class: "detail-row" };
const _hoisted_41 = { class: "detail-value" };
const _hoisted_42 = { class: "detail-row" };
const _hoisted_43 = { class: "detail-value" };
const _hoisted_44 = { class: "detail-row" };
const _hoisted_45 = { class: "detail-value path" };
const _hoisted_46 = { class: "xmi-preview" };
const _hoisted_47 = { class: "xmi-content" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "WorkspacePreview",
  props: {
    selectedFile: {}
  },
  setup(__props) {
    const fileSystem = useSharedFileSystem();
    const fileViewerRegistry = useFileViewerRegistry();
    const { recentWorkspaces, clearRecentWorkspaces } = useRecentWorkspaces();
    const tsm = inject("tsm");
    const XmiViewer = ref(null);
    function getActions() {
      return tsm?.getService("gene.workspace.actions");
    }
    const props = __props;
    const selectedFile = computed(() => props.selectedFile !== void 0 ? props.selectedFile : fileSystem.selectedFile.value);
    watch(selectedFile, () => {
      if (!XmiViewer.value) {
        XmiViewer.value = tsm?.getService("ui.xmi-viewer.component") ?? null;
      }
    }, { immediate: true });
    const loading = ref(false);
    const error = ref(null);
    const fileContent = ref(null);
    const previewInfo = ref(null);
    const XMI_LIKE_EXTENSIONS = [".xmi", ".ecore", ".xml"];
    const kindFilter = ref("all");
    const KIND_FILTERS = [
      { value: "all", label: "Alle" },
      { value: "cwm", label: "CWM" },
      { value: "emf", label: "EMF" }
    ];
    const shownRecentWorkspaces = computed(() => kindFilter.value === "all" ? recentWorkspaces.value : recentWorkspaces.value.filter((ws) => workspaceKindOf(ws.filePath) === kindFilter.value));
    const COCL_EXTENSIONS = [".c-ocl"];
    const isWorkspaceExtension = computed(() => {
      if (!selectedFile.value) return false;
      const ext = selectedFile.value.extension?.toLowerCase();
      return WORKSPACE_EXTENSIONS.includes(ext ?? "");
    });
    const isXmiFile = computed(() => {
      if (!selectedFile.value) return false;
      const ext = selectedFile.value.extension?.toLowerCase();
      return XMI_LIKE_EXTENSIONS.includes(ext ?? "");
    });
    computed(() => {
      if (!selectedFile.value) return false;
      const ext = selectedFile.value.extension?.toLowerCase();
      return ext === ".ecore";
    });
    const registeredViewer = computed(() => {
      if (!selectedFile.value) return null;
      const ext = selectedFile.value.extension?.toLowerCase();
      if (!ext) return null;
      if (WORKSPACE_EXTENSIONS.includes(ext) || XMI_LIKE_EXTENSIONS.includes(ext) || COCL_EXTENSIONS.includes(ext)) return null;
      return fileViewerRegistry.getViewerForExtension(ext, fileContent.value ?? void 0) ?? null;
    });
    const isCoclFile = computed(() => {
      if (!selectedFile.value) return false;
      const ext = selectedFile.value.extension?.toLowerCase();
      return COCL_EXTENSIONS.includes(ext ?? "");
    });
    const coclPreviewInfo = ref(null);
    const isXmiWorkspace = ref(false);
    const isWorkspaceFile = computed(() => {
      if (isWorkspaceExtension.value) return true;
      if (isXmiFile.value && isXmiWorkspace.value) return true;
      return false;
    });
    watch(selectedFile, async (file) => {
      fileContent.value = null;
      previewInfo.value = null;
      coclPreviewInfo.value = null;
      isXmiWorkspace.value = false;
      if (!file || file.isDirectory) {
        return;
      }
      const ext = file.extension?.toLowerCase();
      const hasRegisteredViewer = ext ? fileViewerRegistry.isExtensionSupported(ext) : false;
      if (!WORKSPACE_EXTENSIONS.includes(ext ?? "") && !XMI_LIKE_EXTENSIONS.includes(ext ?? "") && !COCL_EXTENSIONS.includes(ext ?? "") && !hasRegisteredViewer) {
        return;
      }
      try {
        loading.value = true;
        error.value = null;
        const content = await fileSystem.readTextFile(file);
        fileContent.value = content;
        if (COCL_EXTENSIONS.includes(ext ?? "")) {
          coclPreviewInfo.value = parseCoclInfo(content, file.name);
        } else {
          previewInfo.value = parseXmiInfo(content, file.name);
          if (XMI_LIKE_EXTENSIONS.includes(ext ?? "")) {
            isXmiWorkspace.value = isEditorConfigXmi(content);
          } else {
            isXmiWorkspace.value = true;
          }
        }
      } catch (e) {
        error.value = `Failed to load file: ${e.message}`;
        fileContent.value = null;
        previewInfo.value = null;
        coclPreviewInfo.value = null;
      } finally {
        loading.value = false;
      }
    }, { immediate: true });
    function isEditorConfigXmi(content) {
      if (content.includes("<EditorConfig") || content.includes(":EditorConfig")) {
        return true;
      }
      if (content.includes("fennec/ts/generic/ui") || content.includes("fennecui")) {
        return true;
      }
      return false;
    }
    function parseXmiInfo(content, fileName) {
      const rootMatch = content.match(/<([a-zA-Z]+:)?([a-zA-Z]+)[\s>]/);
      const rootElement = rootMatch ? rootMatch[2] : "Unknown";
      const elementMatches = content.match(/<[a-zA-Z]/g);
      const elementCount = elementMatches ? elementMatches.length : 0;
      const nameMatch = content.match(/name="([^"]+)"/);
      const name = nameMatch ? nameMatch[1] : fileName.replace(/\.[^.]+$/, "");
      return { name, rootElement, elementCount };
    }
    function parseCoclInfo(content, fileName) {
      const nameMatch = content.match(/name="([^"]+)"/);
      const name = nameMatch ? nameMatch[1] : fileName.replace(/\.[^.]+$/, "");
      const versionMatch = content.match(/version="([^"]+)"/);
      const version = versionMatch ? versionMatch[1] : "1.0";
      const descMatch = content.match(/description="([^"]+)"/);
      const description = descMatch ? descMatch[1] : "";
      const constraintMatches = content.match(/<constraints\s/g);
      const constraintCount = constraintMatches ? constraintMatches.length : 0;
      const targetNsURIs = [];
      const nsUriRegex = /<targetModelNsURIs>([^<]+)<\/targetModelNsURIs>/g;
      let match;
      while ((match = nsUriRegex.exec(content)) !== null) {
        targetNsURIs.push(match[1]);
      }
      return { name, version, description, constraintCount, targetNsURIs };
    }
    function handleOpenWorkspace() {
      if (selectedFile.value && fileContent.value) {
        getActions()?.openWorkspace(selectedFile.value, fileContent.value);
        const source = fileSystem.getSource(selectedFile.value.sourceId);
        addRecentWorkspace({
          name: selectedFile.value.name,
          filePath: selectedFile.value.path,
          sourceId: selectedFile.value.sourceId,
          sourceName: source?.name || ""
        });
      }
    }
    function handleLoadCocl() {
      if (selectedFile.value && fileContent.value) {
        getActions()?.loadCoclFile(selectedFile.value, fileContent.value);
      }
    }
    async function handleOpenRecentWorkspace(ws) {
      let source = fileSystem.getSource(ws.sourceId);
      if (!source) {
        await fileSystem.restoreLocalSources({ id: ws.sourceId, name: ws.sourceName });
        source = fileSystem.getSource(ws.sourceId) ?? fileSystem.sources.value.find((s) => s.name === ws.sourceName);
        if (!source) {
          const newSource = await fileSystem.addLocalSource(ws.sourceName);
          if (!newSource) return;
          source = newSource;
        }
      }
      const entry = fileSystem.getFileByPath(source.id, ws.filePath);
      if (!entry) {
        console.warn("[WorkspacePreview] Workspace file not found:", ws.filePath);
        return;
      }
      try {
        const content = await fileSystem.readTextFile(entry);
        if (content) getActions()?.openWorkspace(entry, content);
      } catch (e) {
        console.error("[WorkspacePreview] Failed to open recent workspace:", e);
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createCommentVNode(" No selection — show recent workspaces "),
        !unref(selectedFile) ? (openBlock(), createElementBlock("div", _hoisted_2, [
          createElementVNode("div", _hoisted_3, [
            createElementVNode("div", _hoisted_4, [
              _cache[2] || (_cache[2] = createElementVNode(
                "i",
                { class: "pi pi-history recent-header-icon" },
                null,
                -1
                /* CACHED */
              )),
              _cache[3] || (_cache[3] = createElementVNode(
                "span",
                { class: "recent-title" },
                "Letzte Workspaces",
                -1
                /* CACHED */
              )),
              unref(recentWorkspaces).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_5, [
                (openBlock(), createElementBlock(
                  Fragment,
                  null,
                  renderList(KIND_FILTERS, (f) => {
                    return createElementVNode("button", {
                      key: f.value,
                      type: "button",
                      role: "radio",
                      class: normalizeClass(["recent-kind", { "is-selected": unref(kindFilter) === f.value }]),
                      "aria-checked": unref(kindFilter) === f.value,
                      onClick: ($event) => kindFilter.value = f.value
                    }, toDisplayString(f.label), 11, _hoisted_6);
                  }),
                  64
                  /* STABLE_FRAGMENT */
                ))
              ])) : createCommentVNode("v-if", true),
              unref(recentWorkspaces).length > 0 ? (openBlock(), createElementBlock("button", {
                key: 1,
                class: "recent-clear",
                onClick: _cache[0] || (_cache[0] = //@ts-ignore
                (...args) => unref(clearRecentWorkspaces) && unref(clearRecentWorkspaces)(...args)),
                title: "Liste leeren"
              }, [..._cache[1] || (_cache[1] = [
                createElementVNode(
                  "i",
                  { class: "pi pi-trash" },
                  null,
                  -1
                  /* CACHED */
                )
              ])])) : createCommentVNode("v-if", true)
            ]),
            unref(shownRecentWorkspaces).length > 0 ? (openBlock(true), createElementBlock(
              Fragment,
              { key: 0 },
              renderList(unref(shownRecentWorkspaces), (ws) => {
                return openBlock(), createElementBlock("div", {
                  key: ws.filePath + ws.sourceId,
                  class: "recent-item",
                  onClick: ($event) => handleOpenRecentWorkspace(ws)
                }, [
                  _cache[6] || (_cache[6] = createElementVNode(
                    "div",
                    { class: "recent-item-badge" },
                    [
                      createElementVNode("i", { class: "pi pi-cog" })
                    ],
                    -1
                    /* CACHED */
                  )),
                  createElementVNode("div", _hoisted_8, [
                    createElementVNode("span", _hoisted_9, [
                      createTextVNode(
                        toDisplayString(unref(workspaceBaseName)(ws.name)) + " ",
                        1
                        /* TEXT */
                      ),
                      createElementVNode(
                        "span",
                        {
                          class: normalizeClass(["recent-item-kind", `recent-item-kind--${unref(workspaceKindOf)(ws.filePath)}`])
                        },
                        toDisplayString(unref(workspaceKindOf)(ws.filePath) === "cwm" ? "CWM" : "EMF"),
                        3
                        /* TEXT, CLASS */
                      )
                    ]),
                    createElementVNode("span", _hoisted_10, [
                      _cache[4] || (_cache[4] = createElementVNode(
                        "i",
                        { class: "pi pi-folder" },
                        null,
                        -1
                        /* CACHED */
                      )),
                      createTextVNode(
                        " " + toDisplayString(ws.sourceName),
                        1
                        /* TEXT */
                      )
                    ])
                  ]),
                  createElementVNode("button", {
                    class: "recent-item-remove",
                    onClick: withModifiers(($event) => unref(removeRecentWorkspace)(ws.filePath, ws.sourceId), ["stop"]),
                    title: "Entfernen"
                  }, [..._cache[5] || (_cache[5] = [
                    createElementVNode(
                      "i",
                      { class: "pi pi-times" },
                      null,
                      -1
                      /* CACHED */
                    )
                  ])], 8, _hoisted_11)
                ], 8, _hoisted_7);
              }),
              128
              /* KEYED_FRAGMENT */
            )) : (openBlock(), createElementBlock("div", _hoisted_12, [
              _cache[7] || (_cache[7] = createElementVNode(
                "div",
                { class: "recent-empty-icon" },
                [
                  createElementVNode("i", { class: "pi pi-folder-open" })
                ],
                -1
                /* CACHED */
              )),
              unref(recentWorkspaces).length > 0 ? (openBlock(), createElementBlock(
                "p",
                _hoisted_13,
                "Keine " + toDisplayString(unref(kindFilter) === "cwm" ? "CWM" : "EMF") + "-Workspaces unter den letzten",
                1
                /* TEXT */
              )) : (openBlock(), createElementBlock("p", _hoisted_14, "Noch keine Workspaces geoeffnet")),
              _cache[8] || (_cache[8] = createElementVNode(
                "p",
                { class: "hint" },
                "Oeffne einen Ordner und doppelklicke eine .wsp Datei",
                -1
                /* CACHED */
              ))
            ]))
          ])
        ])) : unref(selectedFile).isDirectory ? (openBlock(), createElementBlock(
          Fragment,
          { key: 1 },
          [
            createCommentVNode(" Directory selected "),
            createElementVNode("div", _hoisted_15, [
              _cache[9] || (_cache[9] = createElementVNode(
                "i",
                { class: "pi pi-folder" },
                null,
                -1
                /* CACHED */
              )),
              createElementVNode(
                "p",
                null,
                toDisplayString(unref(selectedFile).name),
                1
                /* TEXT */
              ),
              _cache[10] || (_cache[10] = createElementVNode(
                "p",
                { class: "hint" },
                "Folder selected",
                -1
                /* CACHED */
              ))
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : unref(loading) ? (openBlock(), createElementBlock(
          Fragment,
          { key: 2 },
          [
            createCommentVNode(" Loading "),
            _cache[11] || (_cache[11] = createElementVNode(
              "div",
              { class: "loading-state" },
              [
                createElementVNode("i", { class: "pi pi-spin pi-spinner" }),
                createElementVNode("span", null, "Loading preview...")
              ],
              -1
              /* CACHED */
            ))
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : unref(error) ? (openBlock(), createElementBlock(
          Fragment,
          { key: 3 },
          [
            createCommentVNode(" Error "),
            createVNode(unref(Message), {
              severity: "error",
              closable: false
            }, {
              default: withCtx(() => [
                createTextVNode(
                  toDisplayString(unref(error)),
                  1
                  /* TEXT */
                )
              ]),
              _: 1
              /* STABLE */
            })
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : unref(isCoclFile) && unref(coclPreviewInfo) ? (openBlock(), createElementBlock(
          Fragment,
          { key: 4 },
          [
            createCommentVNode(" C-OCL Constraint File Preview "),
            createElementVNode("div", _hoisted_16, [
              createVNode(unref(Card), null, {
                title: withCtx(() => [
                  createElementVNode("div", _hoisted_17, [
                    _cache[12] || (_cache[12] = createElementVNode(
                      "i",
                      { class: "pi pi-check-square" },
                      null,
                      -1
                      /* CACHED */
                    )),
                    createElementVNode(
                      "span",
                      null,
                      toDisplayString(unref(coclPreviewInfo).name),
                      1
                      /* TEXT */
                    )
                  ])
                ]),
                subtitle: withCtx(() => [
                  createTextVNode(
                    toDisplayString(unref(selectedFile).name),
                    1
                    /* TEXT */
                  )
                ]),
                content: withCtx(() => [
                  createElementVNode("div", _hoisted_18, [
                    createElementVNode("div", _hoisted_19, [
                      _cache[13] || (_cache[13] = createElementVNode(
                        "span",
                        { class: "detail-label" },
                        "Version:",
                        -1
                        /* CACHED */
                      )),
                      createElementVNode(
                        "span",
                        _hoisted_20,
                        toDisplayString(unref(coclPreviewInfo).version),
                        1
                        /* TEXT */
                      )
                    ]),
                    unref(coclPreviewInfo).description ? (openBlock(), createElementBlock("div", _hoisted_21, [
                      _cache[14] || (_cache[14] = createElementVNode(
                        "span",
                        { class: "detail-label" },
                        "Description:",
                        -1
                        /* CACHED */
                      )),
                      createElementVNode(
                        "span",
                        _hoisted_22,
                        toDisplayString(unref(coclPreviewInfo).description),
                        1
                        /* TEXT */
                      )
                    ])) : createCommentVNode("v-if", true),
                    createElementVNode("div", _hoisted_23, [
                      _cache[15] || (_cache[15] = createElementVNode(
                        "span",
                        { class: "detail-label" },
                        "Constraints:",
                        -1
                        /* CACHED */
                      )),
                      createElementVNode(
                        "span",
                        _hoisted_24,
                        toDisplayString(unref(coclPreviewInfo).constraintCount),
                        1
                        /* TEXT */
                      )
                    ]),
                    unref(coclPreviewInfo).targetNsURIs.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_25, [
                      _cache[16] || (_cache[16] = createElementVNode(
                        "span",
                        { class: "detail-label" },
                        "Target Models:",
                        -1
                        /* CACHED */
                      )),
                      createElementVNode(
                        "span",
                        _hoisted_26,
                        toDisplayString(unref(coclPreviewInfo).targetNsURIs.join(", ")),
                        1
                        /* TEXT */
                      )
                    ])) : createCommentVNode("v-if", true),
                    createElementVNode("div", _hoisted_27, [
                      _cache[17] || (_cache[17] = createElementVNode(
                        "span",
                        { class: "detail-label" },
                        "Path:",
                        -1
                        /* CACHED */
                      )),
                      createElementVNode(
                        "span",
                        _hoisted_28,
                        toDisplayString(unref(selectedFile).path),
                        1
                        /* TEXT */
                      )
                    ])
                  ])
                ]),
                footer: withCtx(() => [
                  createVNode(unref(Button), {
                    label: "Load in Editor",
                    icon: "pi pi-check-square",
                    onClick: handleLoadCocl
                  })
                ]),
                _: 1
                /* STABLE */
              }),
              createCommentVNode(" XMI Preview "),
              createElementVNode("div", _hoisted_29, [
                _cache[18] || (_cache[18] = createElementVNode(
                  "div",
                  { class: "preview-label" },
                  "Preview",
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "pre",
                  _hoisted_30,
                  toDisplayString(unref(fileContent)?.substring(0, 1e3)) + toDisplayString(unref(fileContent) && unref(fileContent).length > 1e3 ? "..." : ""),
                  1
                  /* TEXT */
                )
              ])
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : unref(registeredViewer) && unref(fileContent) ? (openBlock(), createElementBlock(
          Fragment,
          { key: 5 },
          [
            createCommentVNode(" Registered file viewer (e.g. DataGen preview from plugin) "),
            createElementVNode("div", _hoisted_31, [
              (openBlock(), createBlock(resolveDynamicComponent(unref(registeredViewer).component), {
                content: unref(fileContent),
                "file-name": unref(selectedFile).name
              }, null, 8, ["content", "file-name"]))
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : !unref(isWorkspaceFile) && !unref(isXmiFile) && !unref(isCoclFile) ? (openBlock(), createElementBlock(
          Fragment,
          { key: 6 },
          [
            createCommentVNode(" Non-workspace file (checked after loading to allow content inspection) "),
            createElementVNode("div", _hoisted_32, [
              _cache[19] || (_cache[19] = createElementVNode(
                "i",
                { class: "pi pi-file" },
                null,
                -1
                /* CACHED */
              )),
              createElementVNode(
                "p",
                null,
                toDisplayString(unref(selectedFile).name),
                1
                /* TEXT */
              ),
              _cache[20] || (_cache[20] = createElementVNode(
                "p",
                { class: "hint" },
                "Not a workspace file",
                -1
                /* CACHED */
              ))
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : unref(isXmiFile) && !unref(isWorkspaceFile) && unref(fileContent) ? (openBlock(), createElementBlock(
          Fragment,
          { key: 7 },
          [
            createCommentVNode(" XMI Instance Data Preview (uses XmiViewer component) "),
            createElementVNode("div", _hoisted_33, [
              unref(XmiViewer) ? (openBlock(), createBlock(resolveDynamicComponent(unref(XmiViewer)), {
                key: 0,
                content: unref(fileContent),
                "file-name": unref(selectedFile).name
              }, null, 8, ["content", "file-name"])) : (openBlock(), createElementBlock("div", _hoisted_34, [
                createElementVNode(
                  "div",
                  _hoisted_35,
                  toDisplayString(unref(selectedFile).name),
                  1
                  /* TEXT */
                ),
                createElementVNode(
                  "pre",
                  _hoisted_36,
                  toDisplayString(unref(fileContent).substring(0, 2e3)) + toDisplayString(unref(fileContent).length > 2e3 ? "\n..." : ""),
                  1
                  /* TEXT */
                )
              ]))
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : unref(previewInfo) ? (openBlock(), createElementBlock(
          Fragment,
          { key: 8 },
          [
            createCommentVNode(" Workspace preview "),
            createElementVNode("div", _hoisted_37, [
              createVNode(unref(Card), null, {
                title: withCtx(() => [
                  createElementVNode("div", _hoisted_38, [
                    _cache[21] || (_cache[21] = createElementVNode(
                      "i",
                      { class: "pi pi-box" },
                      null,
                      -1
                      /* CACHED */
                    )),
                    createElementVNode(
                      "span",
                      null,
                      toDisplayString(unref(previewInfo).name),
                      1
                      /* TEXT */
                    )
                  ])
                ]),
                subtitle: withCtx(() => [
                  createTextVNode(
                    toDisplayString(unref(selectedFile).name),
                    1
                    /* TEXT */
                  )
                ]),
                content: withCtx(() => [
                  createElementVNode("div", _hoisted_39, [
                    createElementVNode("div", _hoisted_40, [
                      _cache[22] || (_cache[22] = createElementVNode(
                        "span",
                        { class: "detail-label" },
                        "Root Element:",
                        -1
                        /* CACHED */
                      )),
                      createElementVNode(
                        "span",
                        _hoisted_41,
                        toDisplayString(unref(previewInfo).rootElement),
                        1
                        /* TEXT */
                      )
                    ]),
                    createElementVNode("div", _hoisted_42, [
                      _cache[23] || (_cache[23] = createElementVNode(
                        "span",
                        { class: "detail-label" },
                        "Elements:",
                        -1
                        /* CACHED */
                      )),
                      createElementVNode(
                        "span",
                        _hoisted_43,
                        "~" + toDisplayString(unref(previewInfo).elementCount),
                        1
                        /* TEXT */
                      )
                    ]),
                    createElementVNode("div", _hoisted_44, [
                      _cache[24] || (_cache[24] = createElementVNode(
                        "span",
                        { class: "detail-label" },
                        "Path:",
                        -1
                        /* CACHED */
                      )),
                      createElementVNode(
                        "span",
                        _hoisted_45,
                        toDisplayString(unref(selectedFile).path),
                        1
                        /* TEXT */
                      )
                    ])
                  ])
                ]),
                footer: withCtx(() => [
                  createVNode(unref(Button), {
                    label: "Open Workspace",
                    icon: "pi pi-external-link",
                    onClick: handleOpenWorkspace
                  })
                ]),
                _: 1
                /* STABLE */
              }),
              createCommentVNode(" XMI Preview "),
              createElementVNode("div", _hoisted_46, [
                _cache[25] || (_cache[25] = createElementVNode(
                  "div",
                  { class: "preview-label" },
                  "Preview",
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "pre",
                  _hoisted_47,
                  toDisplayString(unref(fileContent)?.substring(0, 1e3)) + toDisplayString(unref(fileContent) && unref(fileContent).length > 1e3 ? "..." : ""),
                  1
                  /* TEXT */
                )
              ])
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : createCommentVNode("v-if", true)
      ]);
    };
  }
});

const WorkspacePreview = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-52610103"]]);

const components = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  FileExplorer,
  WorkspacePreview
}, Symbol.toStringTag, { value: 'Module' }));

async function activate(context) {
  context.log.info("Activating File Explorer module...");
  context.services.register("ui.file-explorer.components", components);
  const sharedFS = useSharedFileSystem();
  context.services.register("gene.filesystem", sharedFS);
  const { fileActionRegistry } = await Promise.resolve().then(() => fileActions);
  context.services.register("gene.file.actions", fileActionRegistry);
  const { fileSourceProviders } = await Promise.resolve().then(() => sourceProviders);
  const { FILE_SOURCE_PROVIDERS } = await Promise.resolve().then(() => index);
  context.services.register(FILE_SOURCE_PROVIDERS, fileSourceProviders);
  context.services.register("ui.file-explorer.composables", {
    useFileSystem: useFileSystem,
    useSharedFileSystem: useSharedFileSystem
  });
  const perspectiveManager = context.services.get("ui.registry.perspectives");
  if (perspectiveManager) {
    perspectiveManager.registry.register({
      id: "explorer",
      name: "Explorer",
      icon: "pi pi-folder",
      requiresWorkspace: false,
      order: 0,
      defaultLayout: {
        left: ["file-explorer"],
        center: ["workspace-preview"],
        right: [],
        bottom: []
      },
      defaultVisibility: { left: true, right: false, bottom: false }
    });
    context.log.info("Explorer perspective registered");
  }
  const panelRegistry = context.services.get("ui.registry.panels");
  if (panelRegistry) {
    const eventBus = context.services.get("gene.eventbus");
    panelRegistry.register({
      id: "file-explorer",
      title: "Explorer",
      icon: "pi pi-folder",
      component: markRaw(FileExplorer),
      perspectives: ["explorer"],
      defaultLocation: "left",
      defaultOrder: 0,
      headerActions: [
        {
          icon: "pi pi-plus",
          tooltip: "Add Source",
          // Adding a storage location belongs to the start view, without a workspace
          visible: () => !workspaceOpen.value,
          onClick: (e) => eventBus?.emit("explorer:add-source", e)
        },
        { icon: "pi pi-refresh", tooltip: "Refresh All", onClick: () => eventBus?.emit("explorer:refresh-all") }
      ]
    });
    context.log.info("File Explorer panel registered");
    panelRegistry.register({
      id: "workspace-preview",
      title: "Workspace",
      icon: "pi pi-box",
      component: markRaw(WorkspacePreview),
      perspectives: ["explorer"],
      defaultLocation: "center",
      defaultOrder: 0,
      closable: false
    });
    context.log.info("Workspace preview panel registered");
  }
  const activityRegistry = context.services.get("ui.registry.activities");
  if (activityRegistry) {
    activityRegistry.register({
      id: "file-explorer",
      icon: "pi pi-folder",
      label: "Explorer",
      tooltip: "File Explorer",
      panelId: "file-explorer",
      perspectiveId: "explorer",
      order: 0,
      perspectives: ["explorer"]
    });
    context.log.info("File Explorer activity registered");
  }
  const commandRegistry = context.services.get("gene.command.registry");
  const keybindingService = context.services.get("gene.keybindings");
  if (commandRegistry) {
    const cmds = commandRegistry.registerCommandsFromEcore(fileCommandsEcore, "ui-file-explorer");
    if (keybindingService) keybindingService.registerFromCommands(cmds);
    context.log.info("File commands registered");
  }
  context.log.info("File Explorer module activated");
}
async function deactivate(context) {
  context.log.info("Deactivating File Explorer module...");
  const panelRegistry = context.services.get("ui.registry.panels");
  if (panelRegistry) {
    panelRegistry.unregister("file-explorer");
  }
  const activityRegistry = context.services.get("ui.registry.activities");
  if (activityRegistry) {
    activityRegistry.unregister("file-explorer");
  }
  context.services.unregister("gene.filesystem");
  context.services.unregister("gene.file.actions");
  context.services.unregister("gene.filesystem.providers");
  context.services.unregister("ui.file-explorer.components");
  context.services.unregister("ui.file-explorer.composables");
  context.log.info("File Explorer module deactivated");
}

serviceId("gene.editor.art");

serviceId("gene.metamodel.sources");
serviceId("gene.workspace.sections");
serviceId("gene.resolver.kinds");
const FILE_SOURCE_PROVIDERS = serviceId("gene.filesystem.providers");
serviceId("gene.workspace.instanceTemplates");
serviceId("gene.workspace.panels");
serviceId("gene.workspace.fileTags");
serviceId("gene.workspace.newResource");

serviceId("gene.workspace.metamodels");

const index = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  FILE_SOURCE_PROVIDERS
}, Symbol.toStringTag, { value: 'Module' }));

export { FILE_ICONS, FileExplorer, WORKSPACE_EXTENSIONS, WORKSPACE_KINDS, WorkspacePreview, activate, deactivate, getFileIcon, getSourceIcon, isWorkspaceFile, useFileSystem, useSharedFileSystem, workspaceBaseName, workspaceFileName, workspaceKindOf };
//# sourceMappingURL=index.js.map
