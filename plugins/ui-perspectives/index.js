const { injectable, singleton, inject } = __tsm__.require('@eclipse-daanse/tsm');
const { reactive, computed, readonly } = __tsm__.require('vue');
const { URI, XMIResource, BasicResourceSet, EPackageRegistry } = __tsm__.require('@emfts/core');
import { StoragePackage } from 'storage-model';

const perspectiveCommandsEcore = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ecore:EPackage xmi:version=\"2.0\" xmlns:xmi=\"http://www.omg.org/XMI\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:ecore=\"http://www.eclipse.org/emf/2002/Ecore\" name=\"perspectivecommands\" nsURI=\"http://gene/commands/perspectives/1.0.0\"\n    nsPrefix=\"perspectivecommands\">\n\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"PerspectiveCommands\"\n      eSuperTypes=\"command-model.ecore#//CommandInterface\">\n\n    <eOperations name=\"switchPerspective\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"perspectives.switchPerspective\"/>\n        <details key=\"label\" value=\"Switch Perspective\"/>\n        <details key=\"category\" value=\"VIEW\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-th-large\"/>\n      </eAnnotations>\n      <eParameters name=\"id\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    </eOperations>\n\n    <eOperations name=\"toggleLeftSidebar\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"perspectives.toggleLeftSidebar\"/>\n        <details key=\"label\" value=\"Toggle Left Sidebar\"/>\n        <details key=\"category\" value=\"VIEW\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"keybinding\" value=\"Ctrl+B\"/>\n        <details key=\"icon\" value=\"pi pi-arrow-left\"/>\n      </eAnnotations>\n    </eOperations>\n\n    <eOperations name=\"toggleRightSidebar\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"perspectives.toggleRightSidebar\"/>\n        <details key=\"label\" value=\"Toggle Right Sidebar\"/>\n        <details key=\"category\" value=\"VIEW\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-arrow-right\"/>\n      </eAnnotations>\n    </eOperations>\n\n    <eOperations name=\"toggleBottomPanel\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"perspectives.toggleBottomPanel\"/>\n        <details key=\"label\" value=\"Toggle Bottom Panel\"/>\n        <details key=\"category\" value=\"VIEW\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"keybinding\" value=\"Ctrl+J\"/>\n        <details key=\"icon\" value=\"pi pi-arrow-down\"/>\n      </eAnnotations>\n    </eOperations>\n\n  </eClassifiers>\n</ecore:EPackage>\n";

const DEFAULT_WORKSPACE_SETTINGS = {
  storageStrategy: "single-file"
};
const DEFAULT_PERSPECTIVES$1 = {
  "explorer": {
    id: "explorer",
    name: "Explorer",
    icon: "pi pi-folder",
    panels: [
      { id: "file-explorer", location: "primary", title: "Explorer", icon: "pi pi-folder" },
      { id: "welcome", location: "editor", title: "Workspace" }
    ],
    activities: ["file-explorer"]
  },
  "model-editor": {
    id: "model-editor",
    name: "Model Editor",
    icon: "pi pi-box",
    panels: [
      { id: "instance-tree", location: "primary", title: "Instances", icon: "pi pi-sitemap" },
      { id: "properties", location: "editor", title: "Properties", icon: "pi pi-sliders-h" },
      { id: "model-browser", location: "secondary", title: "Models", icon: "pi pi-box" }
    ],
    activities: ["instance-tree", "model-browser"]
  },
  "metamodeler": {
    id: "metamodeler",
    name: "Metamodeler",
    icon: "pi pi-sitemap",
    panels: [
      { id: "metamodeler", location: "editor", title: "Metamodeler", icon: "pi pi-sitemap" }
    ],
    activities: ["metamodeler"]
  }
};

var __getOwnPropDesc$2 = Object.getOwnPropertyDescriptor;
var __decorateClass$2 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$2(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let PanelRegistryImpl = class {
  panels = reactive(/* @__PURE__ */ new Map());
  register(panel) {
    console.log(`[PanelRegistry] Registering panel: ${panel.id}`);
    this.panels.set(panel.id, panel);
  }
  unregister(id) {
    console.log(`[PanelRegistry] Unregistering panel: ${id}`);
    this.panels.delete(id);
  }
  get(id) {
    return this.panels.get(id);
  }
  getAll() {
    return Array.from(this.panels.values());
  }
  getForPerspective(perspectiveId) {
    return Array.from(this.panels.values()).filter((panel) => {
      if (panel.perspectives === "*") return true;
      return panel.perspectives.includes(perspectiveId);
    });
  }
  getForLocation(perspectiveId, location) {
    return this.getForPerspective(perspectiveId).filter((panel) => panel.defaultLocation === location).sort((a, b) => (a.defaultOrder ?? 0) - (b.defaultOrder ?? 0));
  }
};
PanelRegistryImpl = __decorateClass$2([
  injectable(),
  singleton()
], PanelRegistryImpl);

var __getOwnPropDesc$1 = Object.getOwnPropertyDescriptor;
var __decorateClass$1 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$1(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let ActivityRegistryImpl = class {
  activities = reactive(/* @__PURE__ */ new Map());
  register(activity) {
    console.log(`[ActivityRegistry] Registering activity: ${activity.id}`);
    this.activities.set(activity.id, activity);
  }
  unregister(id) {
    console.log(`[ActivityRegistry] Unregistering activity: ${id}`);
    this.activities.delete(id);
  }
  get(id) {
    return this.activities.get(id);
  }
  getAll() {
    return Array.from(this.activities.values()).sort((a, b) => (a.order ?? 100) - (b.order ?? 100));
  }
  getForPerspective(perspectiveId) {
    return Array.from(this.activities.values()).filter((activity) => {
      if (activity.perspectives === "*") return true;
      return activity.perspectives.includes(perspectiveId);
    }).sort((a, b) => (a.order ?? 100) - (b.order ?? 100));
  }
};
ActivityRegistryImpl = __decorateClass$1([
  injectable(),
  singleton()
], ActivityRegistryImpl);

var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
var __decorateParam = (index, decorator) => (target, key) => decorator(target, key, index);
let PerspectiveManagerImpl = class {
  perspectives = reactive(/* @__PURE__ */ new Map());
  _state = reactive({
    currentPerspectiveId: null,
    workspace: null,
    workspacePath: null,
    loading: false,
    error: null
  });
  _currentPerspective = computed(() => {
    if (!this._state.currentPerspectiveId) return void 0;
    return this.perspectives.get(this._state.currentPerspectiveId);
  });
  panelRegistry;
  activityRegistry;
  eventBus = null;
  layoutState = null;
  constructor(panelRegistry, activityRegistry, eventBus) {
    this.panelRegistry = panelRegistry;
    this.activityRegistry = activityRegistry;
    this.eventBus = eventBus;
  }
  setLayoutState(layoutState) {
    this.layoutState = layoutState;
  }
  get registry() {
    const self = this;
    return {
      register(perspective) {
        console.log(`[PerspectiveRegistry] Registering perspective: ${perspective.id}`);
        self.perspectives.set(perspective.id, perspective);
        if (self._state.currentPerspectiveId === null && !perspective.requiresWorkspace) {
          self._state.currentPerspectiveId = perspective.id;
        }
      },
      unregister(id) {
        console.log(`[PerspectiveRegistry] Unregistering perspective: ${id}`);
        self.perspectives.delete(id);
        if (self._state.currentPerspectiveId === id) {
          const available = this.getAvailableWithoutWorkspace();
          if (available.length > 0) {
            self._state.currentPerspectiveId = available[0].id;
          } else {
            self._state.currentPerspectiveId = null;
          }
        }
      },
      get(id) {
        return self.perspectives.get(id);
      },
      getAll() {
        return Array.from(self.perspectives.values()).sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity));
      },
      getAvailableWithoutWorkspace() {
        return Array.from(self.perspectives.values()).filter((p) => !p.requiresWorkspace).sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity));
      }
    };
  }
  get state() {
    return readonly(this._state);
  }
  get currentPerspective() {
    return this._currentPerspective.value;
  }
  canActivate(perspectiveId) {
    const perspective = this.perspectives.get(perspectiveId);
    if (!perspective) return false;
    if (perspective.requiresWorkspace && !this._state.workspace) return false;
    return true;
  }
  setCurrentPerspectiveId(perspectiveId) {
    const perspective = this.perspectives.get(perspectiveId);
    if (!perspective) {
      console.warn(`[PerspectiveManager] Perspective not found: ${perspectiveId}`);
      return;
    }
    this._state.currentPerspectiveId = perspectiveId;
    console.log(`[PerspectiveManager] Set perspective ID to: ${perspectiveId}`);
    this.eventBus?.emit?.("gene:menu-changed");
  }
  async switchTo(perspectiveId) {
    const perspective = this.perspectives.get(perspectiveId);
    if (!perspective) {
      console.warn(`[PerspectiveManager] Perspective not found: ${perspectiveId}`);
      return;
    }
    if (!this.canActivate(perspectiveId)) {
      console.warn(`[PerspectiveManager] Cannot activate ${perspectiveId} - requires workspace`);
      return;
    }
    const previousPerspective = this._currentPerspective.value;
    if (previousPerspective?.onDeactivate) {
      try {
        await previousPerspective.onDeactivate(this.createContext());
      } catch (e) {
        console.error(`[PerspectiveManager] Error deactivating ${previousPerspective.id}:`, e);
      }
    }
    this._state.currentPerspectiveId = perspectiveId;
    this.setupPerspectiveLayout(perspective);
    if (perspective.onActivate) {
      try {
        await perspective.onActivate(this.createContext());
      } catch (e) {
        console.error(`[PerspectiveManager] Error activating ${perspectiveId}:`, e);
      }
    }
    this.eventBus?.emit?.("gene:menu-changed");
    console.log(`[PerspectiveManager] Switched to perspective: ${perspectiveId}`);
  }
  setWorkspace(workspace, path) {
    this._state.workspace = workspace;
    this._state.workspacePath = path;
    this._state.error = null;
    console.log(`[PerspectiveManager] Set workspace: ${path}`);
  }
  openWorkspace(workspace, path, perspectiveId) {
    this.setWorkspace(workspace, path);
    if (perspectiveId) {
      this.switchTo(perspectiveId);
    } else {
      const workspacePerspectives = Array.from(this.perspectives.values()).filter((p) => p.requiresWorkspace);
      if (workspacePerspectives.length > 0) {
        this.switchTo(workspacePerspectives[0].id);
      }
    }
  }
  closeWorkspace() {
    this._state.workspace = null;
    this._state.workspacePath = null;
    this._state.error = null;
    console.log("[PerspectiveManager] Closed workspace");
    const available = this.registry.getAvailableWithoutWorkspace();
    if (available.length > 0) {
      this.switchTo(available[0].id);
    }
  }
  createContext() {
    return {
      workspace: this._state.workspace,
      layout: this.layoutState,
      panelRegistry: this.panelRegistry,
      activityRegistry: this.activityRegistry
    };
  }
  setupPerspectiveLayout(perspective) {
    if (!this.layoutState) {
      console.warn("[PerspectiveManager] No layout state available");
      return;
    }
    const availablePanels = this.panelRegistry.getForPerspective(perspective.id);
    const stehtSchon = (panelId) => (this.layoutState?.state?.panels ?? []).some((p) => p.id === panelId);
    const { defaultLayout, defaultVisibility } = perspective;
    if (defaultLayout.left) {
      for (const panelId of defaultLayout.left) {
        if (stehtSchon(panelId)) continue;
        const panel = availablePanels.find((p) => p.id === panelId);
        if (panel) {
          this.layoutState.registerPanel({
            id: panel.id,
            title: panel.title,
            icon: panel.icon,
            component: panel.component,
            location: "primary",
            ...panel.headerActions ? { headerActions: panel.headerActions } : {}
          });
        }
      }
    }
    if (defaultLayout.right) {
      for (const panelId of defaultLayout.right) {
        if (stehtSchon(panelId)) continue;
        const panel = availablePanels.find((p) => p.id === panelId);
        if (panel) {
          this.layoutState.registerPanel({
            id: panel.id,
            title: panel.title,
            icon: panel.icon,
            component: panel.component,
            location: "secondary",
            ...panel.headerActions ? { headerActions: panel.headerActions } : {}
          });
        }
      }
    }
    if (defaultLayout.bottom) {
      for (const panelId of defaultLayout.bottom) {
        const panel = availablePanels.find((p) => p.id === panelId);
        if (panel) {
          this.layoutState.registerPanelTab({
            id: panel.id,
            title: panel.title,
            icon: panel.icon,
            component: panel.component
          });
        }
      }
    }
    if (defaultLayout.center) {
      for (const panelId of defaultLayout.center) {
        const panel = availablePanels.find((p) => p.id === panelId);
        if (panel) {
          this.layoutState.openEditor({
            id: panel.id,
            title: panel.title,
            icon: panel.icon,
            component: panel.component,
            /*
             * A tab can be closed unless the panel says otherwise. The old
             * default was `false`, from the time a perspective's center was
             * the whole editor area - now it is one tab among files, and a
             * wizard that cannot be closed is just in the way.
             */
            closable: panel.closable ?? true
          });
        }
      }
    }
    const activities = this.activityRegistry.getForPerspective(perspective.id);
    for (const activity of activities) {
      this.layoutState.registerActivity({
        id: activity.id,
        icon: activity.icon,
        label: activity.label,
        tooltip: activity.tooltip,
        panel: activity.panelId
      });
    }
    if (defaultVisibility) {
      this.layoutState.setPrimarySidebarVisible(defaultVisibility.left ?? true);
      this.layoutState.setSecondarySidebarVisible(defaultVisibility.right ?? false);
      this.layoutState.setPanelAreaVisible(defaultVisibility.bottom ?? false);
    }
  }
};
PerspectiveManagerImpl = __decorateClass([
  injectable(),
  singleton(),
  __decorateParam(0, inject("gene.registry.panels")),
  __decorateParam(1, inject("gene.registry.activities")),
  __decorateParam(2, inject("gene.eventbus"))
], PerspectiveManagerImpl);

const explorerPerspective = {
  id: "explorer",
  name: "Explorer",
  icon: "pi pi-folder",
  requiresWorkspace: false,
  order: 10,
  defaultLayout: {
    left: ["file-explorer"],
    center: ["welcome"],
    right: [],
    bottom: []
  },
  defaultVisibility: {
    left: true,
    right: false,
    bottom: false
  }
};
const modelEditorPerspective = {
  id: "model-editor",
  name: "Model Editor",
  icon: "pi pi-box",
  requiresWorkspace: true,
  order: 20,
  defaultLayout: {
    left: ["instance-tree"],
    center: ["properties"],
    right: ["model-browser"],
    bottom: ["problems"]
  },
  defaultVisibility: {
    left: true,
    right: true,
    bottom: false
  }
};
const DEFAULT_PERSPECTIVES = [
  explorerPerspective,
  modelEditorPerspective
];

let perspectiveState = null;
let perspectives = null;
function initState() {
  if (!perspectiveState) {
    perspectiveState = reactive({
      currentPerspective: "explorer",
      openWorkspace: null,
      workspacePath: null,
      loading: false,
      error: null,
      workspaceSettings: { ...DEFAULT_WORKSPACE_SETTINGS }
    });
    perspectives = /* @__PURE__ */ new Map();
    for (const [id, perspective] of Object.entries(DEFAULT_PERSPECTIVES$1)) {
      perspectives.set(id, perspective);
    }
  }
  return perspectiveState;
}
function usePerspective() {
  const state = initState();
  function switchTo(perspectiveId) {
    if (!perspectives?.has(perspectiveId)) {
      console.warn(`Perspective not found: ${perspectiveId}`);
      return;
    }
    state.currentPerspective = perspectiveId;
    console.log(`Switched to perspective: ${perspectiveId}`);
  }
  function openWorkspace(resource, path) {
    state.openWorkspace = resource;
    state.workspacePath = path;
    state.error = null;
    switchTo("model-editor");
    console.log(`Opened workspace: ${path}`);
  }
  function closeWorkspace() {
    state.openWorkspace = null;
    state.workspacePath = null;
    state.error = null;
    Object.assign(state.workspaceSettings, DEFAULT_WORKSPACE_SETTINGS);
    switchTo("explorer");
    console.log("Closed workspace");
  }
  function getCurrentPerspective() {
    return perspectives?.get(state.currentPerspective);
  }
  function registerPerspective(perspective) {
    perspectives?.set(perspective.id, perspective);
  }
  function updateWorkspaceSettings(settings) {
    Object.assign(state.workspaceSettings, settings);
    console.log("Updated workspace settings:", state.workspaceSettings);
  }
  return {
    state: readonly(state),
    switchTo,
    openWorkspace,
    closeWorkspace,
    getCurrentPerspective,
    registerPerspective,
    updateWorkspaceSettings
  };
}
function useSharedPerspective() {
  return usePerspective();
}

let resourceSet = null;
let _canonicalRegistry = null;
function setCanonicalPackageRegistry(registry) {
  _canonicalRegistry = registry;
}
function getResourceSet() {
  if (!resourceSet) {
    resourceSet = _canonicalRegistry ? new BasicResourceSet(_canonicalRegistry) : new BasicResourceSet();
    const registry = resourceSet.getPackageRegistry();
    registry.set(StoragePackage.eNS_URI, StoragePackage.eINSTANCE);
    EPackageRegistry.INSTANCE.set(StoragePackage.eNS_URI, StoragePackage.eINSTANCE);
    if (_canonicalRegistry && _canonicalRegistry !== EPackageRegistry.INSTANCE) {
      _canonicalRegistry.set(StoragePackage.eNS_URI, StoragePackage.eINSTANCE);
    }
    console.log("ResourceSet initialized with StoragePackage:", StoragePackage.eNS_URI);
  }
  return resourceSet;
}
async function loadXMI(xmiContent, filePath) {
  const rs = getResourceSet();
  const uri = URI.createURI(filePath);
  let resource = rs.getResource(uri, false);
  if (!resource) {
    resource = new XMIResource(uri);
    rs.getResources().push(resource);
    resource.setResourceSet(rs);
  }
  await resource.loadFromString(xmiContent);
  console.log("Loaded XMI resource:", filePath);
  console.log("Contents:", resource.getContents().length, "root objects");
  return resource;
}
function getRootObjects(resource) {
  const contents = resource.getContents();
  return typeof contents.toArray === "function" ? contents.toArray() : Array.from(contents);
}
function createResource(filePath) {
  const rs = getResourceSet();
  const uri = URI.createURI(filePath);
  const resource = new XMIResource(uri);
  rs.getResources().push(resource);
  resource.setResourceSet(rs);
  return resource;
}
async function saveToXMI(resource) {
  return resource.saveToString();
}
function useXMILoader() {
  return {
    loadXMI,
    getRootObjects,
    createResource,
    saveToXMI,
    getResourceSet
  };
}

async function activate(context) {
  context.log.info("Activating Perspectives module...");
  const canonicalRegistry = context.services.get("gene.package.registry");
  if (canonicalRegistry) {
    setCanonicalPackageRegistry(canonicalRegistry);
  }
  context.services.bindClass("gene.registry.panels", PanelRegistryImpl);
  context.services.bindClass("gene.registry.activities", ActivityRegistryImpl);
  context.services.bindClass("gene.registry.perspectives", PerspectiveManagerImpl);
  context.services.register("ui.registry.panels", context.services.get("gene.registry.panels"));
  context.services.register("ui.registry.activities", context.services.get("gene.registry.activities"));
  context.services.register("ui.registry.perspectives", context.services.get("gene.registry.perspectives"));
  const manager = context.services.getRequired("gene.registry.perspectives");
  const layoutState = context.services.get("gene.layout.state");
  if (layoutState) {
    manager.setLayoutState(layoutState);
    context.log.info("LayoutState set on PerspectiveManager");
  } else {
    context.log.warn("LayoutState not available yet — PerspectiveManager will not manage layout");
  }
  for (const perspective of DEFAULT_PERSPECTIVES) {
    manager.registry.register(perspective);
    context.log.info(`Registered perspective: ${perspective.id}`);
  }
  context.services.register("ui.perspectives", {
    usePerspective: usePerspective,
    useSharedPerspective: useSharedPerspective,
    useXMILoader: useXMILoader,
    loadXMI: loadXMI,
    saveToXMI: saveToXMI
  });
  context.services.register("ui.registries", {
    panels: context.services.get("gene.registry.panels"),
    activities: context.services.get("gene.registry.activities"),
    perspectives: manager
  });
  function registerPerspectiveCommands() {
    const cr = context.services.get("gene.command.registry");
    const kb = context.services.get("gene.keybindings");
    if (!cr) return false;
    const cmds = cr.registerCommandsFromEcore(perspectiveCommandsEcore, "ui-perspectives");
    if (kb) kb.registerFromCommands(cmds);
    cr.registerHandler("perspectives.switchPerspective", async (args) => {
      const id = args?.id;
      if (id && manager) manager.switchTo(id);
    });
    cr.registerHandler("perspectives.toggleLeftSidebar", async () => {
      const ls = context.services.get("gene.layout.state");
      if (ls?.togglePrimarySidebar) ls.togglePrimarySidebar();
    });
    cr.registerHandler("perspectives.toggleRightSidebar", async () => {
      const ls = context.services.get("gene.layout.state");
      if (ls?.toggleSecondarySidebar) ls.toggleSecondarySidebar();
    });
    cr.registerHandler("perspectives.toggleBottomPanel", async () => {
      const ls = context.services.get("gene.layout.state");
      if (ls?.togglePanelArea) ls.togglePanelArea();
    });
    context.log.info("Perspective commands registered");
    return true;
  }
  if (!registerPerspectiveCommands()) {
    setTimeout(() => registerPerspectiveCommands(), 500);
  }
  context.log.info("Perspectives module activated with DI registries");
}
async function deactivate(context) {
  context.log.info("Deactivating Perspectives module...");
  context.services.unregister("ui.perspectives");
  context.services.unregister("ui.registry.panels");
  context.services.unregister("ui.registry.activities");
  context.services.unregister("ui.registry.perspectives");
  context.services.unregister("ui.registries");
  context.services.unregister("gene.registry.panels");
  context.services.unregister("gene.registry.activities");
  context.services.unregister("gene.registry.perspectives");
  context.log.info("Perspectives module deactivated");
}

export { ActivityRegistryImpl, DEFAULT_PERSPECTIVES$1 as DEFAULT_PERSPECTIVES, DEFAULT_WORKSPACE_SETTINGS, PanelRegistryImpl, PerspectiveManagerImpl, DEFAULT_PERSPECTIVES as REGISTRY_DEFAULT_PERSPECTIVES, activate, deactivate, explorerPerspective, loadXMI, modelEditorPerspective, saveToXMI, usePerspective, useSharedPerspective, useXMILoader };
//# sourceMappingURL=index.js.map
