const { injectable, singleton } = __tsm__.require('@eclipse-daanse/tsm');
export * from 'storage-model';

var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let StorageAdapterRegistry = class {
  adapters = /* @__PURE__ */ new Map();
  observers = /* @__PURE__ */ new Set();
  /**
   * Register an adapter for a given type
   */
  register(adapter) {
    if (this.adapters.has(adapter.type)) {
      console.warn(`Adapter for type '${adapter.type}' already registered, replacing...`);
    }
    this.adapters.set(adapter.type, adapter);
    this.notifyRegistered(adapter.type, adapter);
  }
  /**
   * Unregister an adapter by type
   */
  unregister(type) {
    const result = this.adapters.delete(type);
    if (result) {
      this.notifyUnregistered(type);
    }
    return result;
  }
  /**
   * Get adapter by type identifier
   */
  getAdapter(type) {
    return this.adapters.get(type);
  }
  /**
   * Get adapter that can handle the given repository
   */
  getAdapterFor(repository) {
    for (const adapter of this.adapters.values()) {
      if (adapter.canHandle(repository)) {
        return adapter;
      }
    }
    return void 0;
  }
  /**
   * Get all registered adapter types
   */
  getRegisteredTypes() {
    return Array.from(this.adapters.keys());
  }
  /**
   * Get all registered adapters
   */
  getAllAdapters() {
    return Array.from(this.adapters.values());
  }
  /**
   * Check if an adapter is registered for a type
   */
  hasAdapter(type) {
    return this.adapters.has(type);
  }
  /**
   * Add an observer for registry changes
   */
  addObserver(observer) {
    this.observers.add(observer);
  }
  /**
   * Remove an observer
   */
  removeObserver(observer) {
    this.observers.delete(observer);
  }
  notifyRegistered(type, adapter) {
    for (const observer of this.observers) {
      observer.onAdapterRegistered(type, adapter);
    }
  }
  notifyUnregistered(type) {
    for (const observer of this.observers) {
      observer.onAdapterUnregistered(type);
    }
  }
};
StorageAdapterRegistry = __decorateClass([
  injectable(),
  singleton()
], StorageAdapterRegistry);

class BaseStorageAdapter {
  /**
   * Default sync implementation (no-op for non-Git adapters)
   */
  async sync(repository) {
    return {
      success: true,
      created: [],
      updated: [],
      deleted: [],
      errors: []
    };
  }
}

async function activate(context) {
  context.log.info("Activating Storage Core...");
  context.services.bindClass("storage.registry", StorageAdapterRegistry);
  context.log.info("StorageAdapterRegistry registered via bindClass");
}
async function deactivate(context) {
  context.log.info("Deactivating Storage Core...");
  context.services.unregister("storage.registry");
}

export { BaseStorageAdapter, StorageAdapterRegistry, activate, deactivate };
//# sourceMappingURL=index.js.map
