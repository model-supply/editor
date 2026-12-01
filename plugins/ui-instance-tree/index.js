const { ref, computed, toRaw, shallowRef, provide, inject, triggerRef, watch, onMounted, onBeforeUnmount, nextTick, markRaw } = __tsm__.require('vue');
const { serviceId, injectAll, activate: activate$1, deactivate: deactivate$1, component } = __tsm__.require('@eclipse-daanse/tsm');
const { URI, XMIResource, BasicResourceSet, Resource, XMIResourceFactory, EContentAdapter } = __tsm__.require('@emfts/core');
const { defineComponent, openBlock, createBlock, unref, withCtx, createElementVNode, createTextVNode, toDisplayString, createVNode, isRef, createElementBlock, Fragment, renderList, normalizeClass, createCommentVNode, withDirectives, vModelText, resolveDirective, withModifiers, withKeys, Transition, mergeProps, resolveDynamicComponent, createSlots } = __tsm__.require('vue');
const { Dialog, InputText, Button, Checkbox, Tree, ContextMenu, Menu, Dropdown, InputNumber, DataTable, Column } = __tsm__.require('primevue');

let sharedInstance = null;
const DEFAULT_VIEW_SCOPE = "instance";
const scopedInstances = /* @__PURE__ */ new Map();
let perspectiveManagerRef = null;
let _editorConfig = null;
function setEditorConfigForViews(config) {
  _editorConfig = config;
  console.log("[useViews] EditorConfig set:", !!config);
}
function setPerspectiveManager(manager) {
  perspectiveManagerRef = manager;
  console.log("[useViews] PerspectiveManager set:", !!manager);
}
function getPerspectiveManager() {
  return perspectiveManagerRef;
}
function getTypeUri(eClass) {
  const pkg = eClass.getEPackage();
  const nsURI = pkg?.getNsURI() || "unknown";
  const name = eClass.getName() || "Unknown";
  return `${nsURI}#//${name}`;
}
function getElementUri(obj) {
  const eClass = obj.eClass();
  const container = obj.eContainer();
  if (!container) {
    const name = obj.name || obj.id || "";
    return `root:${getTypeUri(eClass)}:${name}`;
  }
  const containingFeature = obj.eContainingFeature();
  const featureName = containingFeature?.getName() || "unknown";
  let index = 0;
  if (containingFeature?.isMany()) {
    const list = container.eGet(containingFeature);
    if (Array.isArray(list) || list?.[Symbol.iterator]) {
      const arr = Array.from(list);
      index = arr.indexOf(obj);
    }
  }
  return `${getElementUri(container)}/${featureName}[${index}]`;
}
function typeMatchesFilter(eClass, targetTypeUri, scope) {
  const typeUri = getTypeUri(eClass);
  if (typeUri === targetTypeUri) {
    return true;
  }
  if (scope === "TYPE_AND_SUBTYPES") {
    const superTypes = eClass.getEAllSuperTypes?.() || [];
    for (const superType of superTypes) {
      if (getTypeUri(superType) === targetTypeUri) {
        return true;
      }
    }
  }
  return false;
}
function markEditorConfigDirty() {
  try {
    if (_editorConfig?.markDirty) {
      _editorConfig.markDirty();
    }
  } catch (e) {
  }
}
function useViews(shared) {
  const views = shared?.views ?? ref([]);
  const activeViewId = ref(null);
  const defaultViewId = ref(null);
  const version = shared?.version ?? ref(0);
  const activeView = computed(() => {
    if (!activeViewId.value) return null;
    return views.value.find((v) => v.id === activeViewId.value) || null;
  });
  const hiddenTypeUris = computed(() => {
    void version.value;
    const result = /* @__PURE__ */ new Map();
    const view = activeView.value;
    if (!view || !view.enabled) return result;
    for (const filter of view.filters) {
      if (filter.filterType === "ECLASS_TYPE" && filter.hidden && filter.targetTypeUri) {
        result.set(filter.targetTypeUri, filter.scope || "TYPE_ONLY");
      }
    }
    return result;
  });
  const hiddenElementUris = computed(() => {
    void version.value;
    const result = /* @__PURE__ */ new Set();
    const view = activeView.value;
    if (!view || !view.enabled) return result;
    for (const filter of view.filters) {
      if (filter.filterType === "ELEMENT" && filter.hidden && filter.elementUri) {
        result.add(filter.elementUri);
      }
    }
    return result;
  });
  function isNodeVisible(data) {
    if (!data) return true;
    if (!activeView.value || !activeView.value.enabled) return true;
    const eClass = typeof data.eClass === "function" ? data.eClass() : null;
    if (!eClass) return true;
    for (const [typeUri, scope] of hiddenTypeUris.value) {
      if (typeMatchesFilter(eClass, typeUri, scope)) {
        return false;
      }
    }
    const elementUri = getElementUri(data);
    if (hiddenElementUris.value.has(elementUri)) {
      return false;
    }
    return true;
  }
  function isTypeHidden(eClass) {
    if (!activeView.value || !activeView.value.enabled) return false;
    for (const [typeUri, scope] of hiddenTypeUris.value) {
      if (typeMatchesFilter(eClass, typeUri, scope)) {
        return true;
      }
    }
    return false;
  }
  function createView(name) {
    const id = `view-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const view = {
      id,
      name,
      enabled: true,
      filters: []
    };
    views.value.push(view);
    version.value++;
    markEditorConfigDirty();
    return view;
  }
  function deleteView(id) {
    const index = views.value.findIndex((v) => v.id === id);
    if (index === -1) return false;
    views.value.splice(index, 1);
    if (activeViewId.value === id) {
      activeViewId.value = null;
    }
    version.value++;
    markEditorConfigDirty();
    return true;
  }
  function setActiveView(id) {
    const view = id ? views.value.find((v) => v.id === id) : null;
    console.log("[useViews] setActiveView:", id, "view:", view?.name, "filters:", view?.filters?.length ?? 0);
    activeViewId.value = id;
    defaultViewId.value = id;
    version.value++;
    if (!shared) markEditorConfigDirty();
  }
  function setActiveViewForPerspective(id) {
    const view = views.value.find((v) => v.id === id);
    if (!view) {
      console.warn("[useViews] setActiveViewForPerspective: view not found:", id);
      return;
    }
    console.log("[useViews] setActiveViewForPerspective:", id, "view:", view.name, "filters:", view.filters?.length ?? 0);
    activeViewId.value = id;
    version.value++;
  }
  function restoreDefaultView() {
    const view = defaultViewId.value ? views.value.find((v) => v.id === defaultViewId.value) : null;
    console.log("[useViews] restoreDefaultView:", defaultViewId.value, "view:", view?.name, "filters:", view?.filters?.length ?? 0);
    activeViewId.value = defaultViewId.value;
    version.value++;
  }
  function suspendViewFiltering() {
    restoreDefaultView();
  }
  function resumeViewFiltering(viewId) {
    const view = views.value.find((v) => v.id === viewId);
    if (view) {
      activeViewId.value = viewId;
      version.value++;
      console.log("[useViews] View filtering resumed:", view.name);
    }
  }
  function updateView(id, updates) {
    const view = views.value.find((v) => v.id === id);
    if (!view) return;
    if (updates.name !== void 0) view.name = updates.name;
    if (updates.description !== void 0) view.description = updates.description;
    if (updates.enabled !== void 0) view.enabled = updates.enabled;
    version.value++;
    markEditorConfigDirty();
  }
  function hideType(typeUri, scope = "TYPE_ONLY") {
    const view = activeView.value;
    if (!view) {
      console.warn("[useViews] No active view to add filter to");
      return;
    }
    const existing = view.filters.find(
      (f) => f.filterType === "ECLASS_TYPE" && f.targetTypeUri === typeUri
    );
    if (existing) {
      existing.hidden = true;
      existing.scope = scope;
    } else {
      view.filters.push({
        filterType: "ECLASS_TYPE",
        targetTypeUri: typeUri,
        scope,
        hidden: true
      });
    }
    version.value++;
    markEditorConfigDirty();
  }
  function hideElement(elementUri) {
    const view = activeView.value;
    if (!view) {
      console.warn("[useViews] No active view to add filter to");
      return;
    }
    const existing = view.filters.find(
      (f) => f.filterType === "ELEMENT" && f.elementUri === elementUri
    );
    if (existing) {
      existing.hidden = true;
    } else {
      view.filters.push({
        filterType: "ELEMENT",
        elementUri,
        hidden: true
      });
    }
    version.value++;
    markEditorConfigDirty();
  }
  function showType(typeUri) {
    const view = activeView.value;
    if (!view) return;
    const filter = view.filters.find(
      (f) => f.filterType === "ECLASS_TYPE" && f.targetTypeUri === typeUri
    );
    if (filter) {
      filter.hidden = false;
      version.value++;
      markEditorConfigDirty();
    }
  }
  function showElement(elementUri) {
    const view = activeView.value;
    if (!view) return;
    const filter = view.filters.find(
      (f) => f.filterType === "ELEMENT" && f.elementUri === elementUri
    );
    if (filter) {
      filter.hidden = false;
      version.value++;
      markEditorConfigDirty();
    }
  }
  function removeFilter(index) {
    const view = activeView.value;
    if (!view || index < 0 || index >= view.filters.length) return;
    view.filters.splice(index, 1);
    version.value++;
    markEditorConfigDirty();
  }
  function toggleFilter(index) {
    const view = activeView.value;
    if (!view || index < 0 || index >= view.filters.length) return;
    view.filters[index].hidden = !view.filters[index].hidden;
    version.value++;
    markEditorConfigDirty();
  }
  function hideTypeByClass(eClass, scope = "TYPE_ONLY") {
    hideType(getTypeUri(eClass), scope);
  }
  function hideElementByObject(obj) {
    hideElement(getElementUri(obj));
  }
  function ensureActiveView() {
    if (activeView.value) return activeView.value;
    const view = createView("Default View");
    setActiveView(view.id);
    return view;
  }
  function toJSON() {
    return {
      views: views.value,
      activeViewId: activeViewId.value,
      defaultViewId: defaultViewId.value
    };
  }
  function fromJSON(data) {
    if (data.views) {
      views.value = data.views;
    }
    if (data.activeViewId !== void 0) {
      activeViewId.value = data.activeViewId;
    }
    if (data.defaultViewId !== void 0) {
      defaultViewId.value = data.defaultViewId;
    } else if (data.activeViewId !== void 0) {
      defaultViewId.value = data.activeViewId;
    }
    version.value++;
    setTimeout(() => {
      registerAllPerspectives();
    }, 100);
  }
  function clear() {
    views.value = [];
    activeViewId.value = null;
    defaultViewId.value = null;
    version.value++;
    markEditorConfigDirty();
  }
  function registerViewPerspective(view) {
    const manager = getPerspectiveManager();
    if (!manager?.registry) {
      console.warn("[useViews] PerspectiveManager not available, cannot register perspective");
      return;
    }
    const viewId = view.id;
    const perspectiveId = `view-${viewId}`;
    if (manager.registry.get(perspectiveId)) {
      console.log("[useViews] Perspective already registered:", perspectiveId);
      return;
    }
    const perspectiveDef = {
      id: perspectiveId,
      name: view.name,
      icon: view.perspectiveIcon || "pi pi-filter",
      requiresWorkspace: true,
      // A view filter is the instance editor's: it shows only while an instance tab is in front
      editorId: "instance",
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
      },
      onActivate: async () => {
        const currentView = views.value.find((v) => v.id === viewId);
        if (!currentView) {
          console.warn("[useViews] View not found for perspective:", viewId);
          return;
        }
        console.log("[useViews] onActivate called for view:", currentView.id, currentView.name);
        console.log("[useViews] View has", currentView.filters.length, "filters");
        console.log("[useViews] Current version before:", version.value);
        setActiveViewForPerspective(viewId);
        if (!currentView.enabled) {
          currentView.enabled = true;
          version.value++;
          console.log("[useViews] View was disabled, now enabled");
        }
        console.log("[useViews] Perspective activated, view set to:", currentView.name);
        console.log("[useViews] Active view ID:", activeViewId.value);
        console.log("[useViews] Version after:", version.value);
      }
    };
    manager.registry.register(perspectiveDef);
    console.log("[useViews] Registered perspective:", perspectiveId, "with icon:", perspectiveDef.icon);
  }
  function unregisterViewPerspective(viewId) {
    const manager = getPerspectiveManager();
    if (!manager?.registry) {
      return;
    }
    const perspectiveId = `view-${viewId}`;
    manager.registry.unregister(perspectiveId);
    console.log("[useViews] Unregistered perspective:", perspectiveId);
  }
  function enableAsPerspective(viewId, icon, order) {
    const view = views.value.find((v) => v.id === viewId);
    if (!view) {
      console.warn("[useViews] View not found:", viewId);
      return;
    }
    view.showInActivityBar = true;
    view.perspectiveIcon = icon;
    view.perspectiveOrder = order ?? 100;
    registerViewPerspective(view);
    version.value++;
    markEditorConfigDirty();
    console.log("[useViews] Enabled view as perspective:", view.name);
  }
  function disableAsPerspective(viewId) {
    const view = views.value.find((v) => v.id === viewId);
    if (!view) return;
    view.showInActivityBar = false;
    unregisterViewPerspective(viewId);
    version.value++;
    markEditorConfigDirty();
    console.log("[useViews] Disabled view as perspective:", view.name);
  }
  function updatePerspectiveIcon(viewId, icon) {
    const view = views.value.find((v) => v.id === viewId);
    if (!view || !view.showInActivityBar) return;
    view.perspectiveIcon = icon;
    unregisterViewPerspective(viewId);
    registerViewPerspective(view);
    version.value++;
    markEditorConfigDirty();
  }
  function registerAllPerspectives() {
    for (const view of views.value) {
      if (view.showInActivityBar) {
        registerViewPerspective(view);
      }
    }
  }
  return {
    // State
    views,
    activeViewId,
    defaultViewId,
    activeView,
    version,
    // Computed filter sets
    hiddenTypeUris,
    hiddenElementUris,
    // Visibility checks
    isNodeVisible,
    isTypeHidden,
    // View management
    createView,
    deleteView,
    setActiveView,
    setActiveViewForPerspective,
    restoreDefaultView,
    updateView,
    ensureActiveView,
    suspendViewFiltering,
    resumeViewFiltering,
    // Filter management
    hideType,
    hideElement,
    showType,
    showElement,
    hideTypeByClass,
    hideElementByObject,
    removeFilter,
    toggleFilter,
    // Serialization
    toJSON,
    fromJSON,
    clear,
    // Perspective management
    enableAsPerspective,
    disableAsPerspective,
    updatePerspectiveIcon,
    registerAllPerspectives
  };
}
function useSharedViews(scope = DEFAULT_VIEW_SCOPE) {
  if (!sharedInstance) {
    console.log("[useSharedViews] Creating new shared instance");
    sharedInstance = useViews();
  }
  if (scope === DEFAULT_VIEW_SCOPE) return sharedInstance;
  let scoped = scopedInstances.get(scope);
  if (!scoped) {
    scoped = useViews({ views: sharedInstance.views, version: sharedInstance.version });
    scopedInstances.set(scope, scoped);
  }
  return scoped;
}
function getSharedViews() {
  return useSharedViews();
}

const instanceCommandsEcore = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ecore:EPackage xmi:version=\"2.0\" xmlns:xmi=\"http://www.omg.org/XMI\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:ecore=\"http://www.eclipse.org/emf/2002/Ecore\" name=\"instancecommands\" nsURI=\"http://gene/commands/instance-tree/1.0.0\"\n    nsPrefix=\"instancecommands\">\n\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"InstanceCommands\"\n      eSuperTypes=\"command-model.ecore#//CommandInterface\">\n\n    <eOperations name=\"loadInstance\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"instance.loadInstance\"/>\n        <details key=\"label\" value=\"Load Instance\"/>\n        <details key=\"category\" value=\"MODEL\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-download\"/>\n        <details key=\"when\" value=\"hasWorkspace\"/>\n      </eAnnotations>\n      <eParameters name=\"path\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" lowerBound=\"1\"/>\n    </eOperations>\n\n    <eOperations name=\"saveInstance\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"instance.saveInstance\"/>\n        <details key=\"label\" value=\"Save Instance\"/>\n        <details key=\"category\" value=\"MODEL\"/>\n        <details key=\"scope\" value=\"EDITOR\"/>\n        <details key=\"keybinding\" value=\"Ctrl+S\"/>\n        <details key=\"icon\" value=\"pi pi-save\"/>\n        <details key=\"when\" value=\"perspectiveId == 'model-editor' &amp;&amp; hasWorkspace\"/>\n      </eAnnotations>\n    </eOperations>\n\n    <eOperations name=\"createInstance\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"instance.createInstance\"/>\n        <details key=\"label\" value=\"Create Instance\"/>\n        <details key=\"category\" value=\"MODEL\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-plus\"/>\n      </eAnnotations>\n      <eParameters name=\"className\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    </eOperations>\n\n    <eOperations name=\"setIcon\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"instance.setIcon\"/>\n        <details key=\"label\" value=\"Set Icon...\"/>\n        <details key=\"category\" value=\"MODEL\"/>\n        <details key=\"scope\" value=\"OBJECT\"/>\n        <details key=\"icon\" value=\"pi pi-palette\"/>\n        <details key=\"when\" value=\"hasSelection\"/>\n      </eAnnotations>\n      <eParameters name=\"targetType\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    </eOperations>\n\n    <eOperations name=\"deleteSelected\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"instance.deleteSelected\"/>\n        <details key=\"label\" value=\"Delete Selected\"/>\n        <details key=\"category\" value=\"EDIT\"/>\n        <details key=\"scope\" value=\"OBJECT\"/>\n        <details key=\"keybinding\" value=\"Delete\"/>\n        <details key=\"icon\" value=\"pi pi-trash\"/>\n        <details key=\"when\" value=\"hasSelection\"/>\n      </eAnnotations>\n    </eOperations>\n\n    <eOperations name=\"importXmi\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"instance.importXmi\"/>\n        <details key=\"label\" value=\"Import XMI\"/>\n        <details key=\"category\" value=\"MODEL\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-file-import\"/>\n      </eAnnotations>\n      <eParameters name=\"xmiContent\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" lowerBound=\"1\"/>\n      <eParameters name=\"mode\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n      <eParameters name=\"targetResourceUri\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    </eOperations>\n\n    <eOperations name=\"duplicateSelected\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"instance.duplicateSelected\"/>\n        <details key=\"label\" value=\"Duplicate Selected\"/>\n        <details key=\"category\" value=\"EDIT\"/>\n        <details key=\"scope\" value=\"OBJECT\"/>\n        <details key=\"keybinding\" value=\"Ctrl+D\"/>\n        <details key=\"icon\" value=\"pi pi-copy\"/>\n        <details key=\"when\" value=\"hasSelection\"/>\n      </eAnnotations>\n    </eOperations>\n\n  </eClassifiers>\n</ecore:EPackage>\n";

var MappingScope = /* @__PURE__ */ ((MappingScope2) => {
  MappingScope2["TYPE_ONLY"] = "TYPE_ONLY";
  MappingScope2["TYPE_AND_SUBTYPES"] = "TYPE_AND_SUBTYPES";
  return MappingScope2;
})(MappingScope || {});
var IconLibrary = /* @__PURE__ */ ((IconLibrary2) => {
  IconLibrary2["PRIME_ICONS"] = "PRIME_ICONS";
  IconLibrary2["MATERIAL_SYMBOLS"] = "MATERIAL_SYMBOLS";
  IconLibrary2["FONT_AWESOME"] = "FONT_AWESOME";
  IconLibrary2["CUSTOM"] = "CUSTOM";
  return IconLibrary2;
})(IconLibrary || {});
function resolveIconClass(icon) {
  switch (icon.library) {
    case "PRIME_ICONS" /* PRIME_ICONS */:
      return `pi pi-${icon.name}`;
    case "MATERIAL_SYMBOLS" /* MATERIAL_SYMBOLS */:
      return `material-symbols-${icon.variant || "outlined"} ${icon.name}`;
    case "FONT_AWESOME" /* FONT_AWESOME */:
      return `fa-${icon.variant || "solid"} fa-${icon.name}`;
    case "CUSTOM" /* CUSTOM */:
      return icon.name;
    default:
      return `pi pi-${icon.name}`;
  }
}
function getFeatureValue(obj, featureName) {
  if (obj[featureName] !== void 0) {
    return obj[featureName];
  }
  if (typeof obj.eGet === "function") {
    const eClass = obj.eClass();
    const feature = eClass?.getEStructuralFeature(featureName);
    if (feature) {
      return obj.eGet(feature);
    }
  }
  return void 0;
}
function convertFennecMapping(fennec) {
  try {
    const targetTypeUri = getFeatureValue(fennec, "targetTypeUri");
    const scope = getFeatureValue(fennec, "scope");
    const priority = getFeatureValue(fennec, "priority");
    const iconObj = getFeatureValue(fennec, "icon");
    console.log("[IconRegistry] convertFennecMapping:", { targetTypeUri, scope, priority, iconObj });
    if (!targetTypeUri) {
      console.warn("[IconRegistry] Missing targetTypeUri");
      return null;
    }
    let icon = { library: "PRIME_ICONS" /* PRIME_ICONS */, name: "circle" };
    if (iconObj) {
      const libValue = getFeatureValue(iconObj, "library");
      const nameValue = getFeatureValue(iconObj, "name");
      const variantValue = getFeatureValue(iconObj, "variant");
      const characterValue = getFeatureValue(iconObj, "character");
      console.log("[IconRegistry] Icon properties:", { libValue, nameValue, variantValue, characterValue });
      if (nameValue) {
        const libName = libValue?.toString() || "PRIME_ICONS";
        let library = "PRIME_ICONS" /* PRIME_ICONS */;
        if (libName.includes("MATERIAL")) library = "MATERIAL_SYMBOLS" /* MATERIAL_SYMBOLS */;
        else if (libName.includes("FONT_AWESOME")) library = "FONT_AWESOME" /* FONT_AWESOME */;
        else if (libName.includes("CUSTOM")) library = "CUSTOM" /* CUSTOM */;
        icon = {
          library,
          name: nameValue || "circle",
          variant: variantValue
        };
      } else if (characterValue) {
        icon = {
          library: "CUSTOM" /* CUSTOM */,
          name: characterValue || "●"
        };
      }
    } else {
      console.warn("[IconRegistry] Missing icon object");
    }
    return {
      targetType: targetTypeUri,
      scope: scope?.toString().includes("SUBTYPES") ? "TYPE_AND_SUBTYPES" /* TYPE_AND_SUBTYPES */ : "TYPE_ONLY" /* TYPE_ONLY */,
      priority: priority || 0,
      icon
    };
  } catch (e) {
    console.warn("[IconRegistry] Failed to convert mapping:", e);
    return null;
  }
}
const DEFAULT_MAPPINGS = [
  // Generic default
  { targetType: "EObject", scope: "TYPE_AND_SUBTYPES" /* TYPE_AND_SUBTYPES */, priority: 0, icon: { library: "PRIME_ICONS" /* PRIME_ICONS */, name: "circle" } }
];
const customMappings = ref([]);
const editorConfigMappings = ref([]);
const iconVersion = ref(0);
const iconChangeListeners = [];
const resolvers = ref([]);
function registerClassIconResolver(resolver) {
  resolvers.value = [...resolvers.value.filter((r) => r.id !== resolver.id), resolver];
  notifyIconChange();
}
function unregisterClassIconResolver(id) {
  resolvers.value = resolvers.value.filter((r) => r.id !== id);
  notifyIconChange();
}
const allMappings = computed(() => [...DEFAULT_MAPPINGS, ...editorConfigMappings.value, ...customMappings.value]);
function loadFromEditorConfig(config) {
  console.log("[IconRegistry] loadFromEditorConfig called, config:", config);
  let iconMappings = config.iconMappings;
  if (iconMappings === void 0 && typeof config.eGet === "function") {
    const eClass = config.eClass();
    const iconMappingsFeature = eClass.getEStructuralFeature("iconMappings");
    if (iconMappingsFeature) {
      iconMappings = config.eGet(iconMappingsFeature);
    }
  }
  console.log("[IconRegistry] iconMappings from config:", iconMappings, "length:", iconMappings?.length ?? iconMappings?.data?.length);
  if (iconMappings && (Array.isArray(iconMappings) || typeof iconMappings[Symbol.iterator] === "function")) {
    const mappingsArray = Array.isArray(iconMappings) ? iconMappings : Array.from(iconMappings);
    console.log("[IconRegistry] mappingsArray:", mappingsArray);
    const converted = mappingsArray.map(convertFennecMapping).filter((m) => m !== null);
    editorConfigMappings.value = converted;
    console.log("[IconRegistry] Loaded", converted.length, "icon mappings from EditorConfig");
    console.log("[IconRegistry] Converted mappings:", converted);
    notifyIconChange();
  } else {
    console.log("[IconRegistry] No iconMappings found or not iterable");
  }
}
function clearEditorConfigMappings() {
  editorConfigMappings.value = [];
}
function matchesType(eClass, targetType, scope) {
  if (eClass.getName() === targetType) {
    return true;
  }
  const pkg = typeof eClass.getEPackage === "function" ? eClass.getEPackage() : null;
  if (pkg) {
    const classUri = `${pkg.getNsURI()}#${eClass.getName()}`;
    if (classUri === targetType) {
      return true;
    }
  }
  if (scope === "TYPE_AND_SUBTYPES" /* TYPE_AND_SUBTYPES */) {
    try {
      const superTypes = typeof eClass.getESuperTypes === "function" ? eClass.getESuperTypes() : [];
      if (superTypes && (Array.isArray(superTypes) || superTypes[Symbol.iterator])) {
        for (const superType of superTypes) {
          if (matchesType(superType, targetType, scope)) {
            return true;
          }
        }
      }
    } catch (e) {
    }
  }
  return false;
}
function getIconForClass(eClass) {
  let bestMatch = null;
  let bestPriority = -1;
  for (const mapping of allMappings.value) {
    if (mapping.priority > bestPriority && matchesType(eClass, mapping.targetType, mapping.scope)) {
      bestMatch = mapping;
      bestPriority = mapping.priority;
    }
  }
  for (const r of [...resolvers.value].sort((a, b) => b.priority - a.priority)) {
    if (r.priority <= bestPriority) break;
    try {
      const cls = r.resolve(eClass);
      if (cls) return cls;
    } catch {
    }
  }
  if (bestMatch) {
    return resolveIconClass(bestMatch.icon);
  }
  return "pi pi-circle";
}
function registerIconMapping(mapping) {
  customMappings.value.push(mapping);
}
function registerIconMappings(mappings) {
  customMappings.value.push(...mappings);
}
function clearCustomMappings() {
  customMappings.value = [];
}
function getAllMappings() {
  return allMappings.value;
}
function createIconMapping(targetType, iconName, options) {
  return {
    targetType,
    scope: options?.scope ?? "TYPE_ONLY" /* TYPE_ONLY */,
    priority: options?.priority ?? 50,
    icon: {
      library: options?.library ?? "PRIME_ICONS" /* PRIME_ICONS */,
      name: iconName,
      variant: options?.variant
    }
  };
}
function onIconsChanged(listener) {
  iconChangeListeners.push(listener);
  return () => {
    const index = iconChangeListeners.indexOf(listener);
    if (index >= 0) {
      iconChangeListeners.splice(index, 1);
    }
  };
}
function notifyIconChange() {
  iconVersion.value++;
  console.log("[IconRegistry] Notifying", iconChangeListeners.length, "listeners of icon change, version:", iconVersion.value);
  iconChangeListeners.forEach((listener) => listener());
}
function getIconRegistryService() {
  return {
    getIconForClass,
    iconVersion,
    onIconsChanged,
    registerClassIconResolver,
    unregisterClassIconResolver
  };
}

const iconRegistry = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  IconLibrary,
  MappingScope,
  clearCustomMappings,
  clearEditorConfigMappings,
  createIconMapping,
  getAllMappings,
  getIconForClass,
  getIconRegistryService,
  loadFromEditorConfig,
  onIconsChanged,
  registerClassIconResolver,
  registerIconMapping,
  registerIconMappings,
  resolveIconClass,
  unregisterClassIconResolver
}, Symbol.toStringTag, { value: 'Module' }));

class IconProviderRegistry {
  providers = /* @__PURE__ */ new Map();
  _version = ref(0);
  /**
   * Reactive version counter - increments when providers change
   */
  get version() {
    return this._version;
  }
  /**
   * Register an icon provider
   */
  register(provider) {
    console.log("[IconProviderRegistry] Registering provider:", provider.id, provider.name);
    this.providers.set(provider.id, provider);
    this._version.value++;
  }
  /**
   * Unregister an icon provider
   */
  unregister(id) {
    const result = this.providers.delete(id);
    if (result) {
      console.log("[IconProviderRegistry] Unregistered provider:", id);
      this._version.value++;
    }
    return result;
  }
  /**
   * Get a provider by ID
   */
  get(id) {
    return this.providers.get(id);
  }
  /**
   * Get all registered providers
   */
  getAll() {
    return Array.from(this.providers.values());
  }
  /**
   * Get provider IDs
   */
  getProviderIds() {
    return Array.from(this.providers.keys());
  }
  /**
   * Check if a provider is registered
   */
  has(id) {
    return this.providers.has(id);
  }
  /**
   * Search across all providers
   */
  searchAllProviders(query) {
    const results = [];
    for (const provider of this.providers.values()) {
      const icons = provider.searchIcons(query);
      if (icons.length > 0) {
        results.push({ provider, icons });
      }
    }
    return results;
  }
  /**
   * Get all icons from all providers
   */
  getAllIcons() {
    const all = [];
    for (const provider of this.providers.values()) {
      for (const icon of provider.getIcons()) {
        all.push({ provider, icon });
      }
    }
    return all;
  }
  /**
   * Get all categories from all providers
   */
  getAllCategories() {
    const result = [];
    for (const provider of this.providers.values()) {
      result.push({
        providerId: provider.id,
        categories: provider.getCategories()
      });
    }
    return result;
  }
  /**
   * Resolve an icon to CSS class
   */
  resolveIconClass(providerId, iconName, variant) {
    const provider = this.providers.get(providerId);
    if (!provider) return null;
    return provider.resolveIconClass(iconName, variant);
  }
  /**
   * Ensure provider styles are loaded
   */
  async ensureStylesLoaded(providerId) {
    const provider = this.providers.get(providerId);
    if (provider && !provider.isLoaded() && provider.loadStyles) {
      await provider.loadStyles();
    }
  }
}
const iconProviderRegistry = new IconProviderRegistry();
function getIconProviderRegistry() {
  return iconProviderRegistry;
}
function resolveCustomIconDataUrl(iconCssClass) {
  if (!iconCssClass || !iconCssClass.startsWith("custom-icon custom-icon--")) return void 0;
  const id = iconCssClass.replace("custom-icon custom-icon--", "");
  const provider = iconProviderRegistry.get("custom-icons");
  return provider?.getDataUrl?.(id);
}

function getObjectIcon(obj) {
  const eClass = obj.eClass();
  return getIconForClass(eClass);
}
function getObjectIconInfo(obj) {
  const cssClass = getObjectIcon(obj);
  const dataUrl = resolveCustomIconDataUrl(cssClass);
  if (dataUrl) {
    return { icon: "", iconDataUrl: dataUrl };
  }
  return { icon: "", iconClass: cssClass };
}
function getClassName(eClass) {
  if (typeof eClass.getName === "function") {
    const name = eClass.getName();
    if (name) return name;
  }
  try {
    const metaClass = eClass.eClass?.();
    if (metaClass) {
      const nameFeature = metaClass.getEStructuralFeature?.("name");
      if (nameFeature) {
        const name = eClass.eGet?.(nameFeature);
        if (name) return String(name);
      }
    }
  } catch {
  }
  try {
    if (eClass.eSettings instanceof Map) {
      const name = eClass.eSettings.get("name");
      if (name) return String(name);
    }
  } catch {
  }
  return "Object";
}
function getObjectLabel(obj) {
  const eClass = obj.eClass();
  const className = getClassName(eClass);
  const nameAttr = eClass.getEStructuralFeature("name");
  if (nameAttr) {
    const name = obj.eGet(nameAttr);
    if (name) return `${className}: ${name}`;
  }
  if (typeof eClass.getEIDAttribute === "function") {
    const eidAttr = eClass.getEIDAttribute();
    if (eidAttr) {
      const eid = obj.eGet(eidAttr);
      if (eid) return `${className} [${eid}]`;
    }
  }
  const idAttr = eClass.getEStructuralFeature("id");
  if (idAttr) {
    const id = obj.eGet(idAttr);
    if (id) return `${className} [${id}]`;
  }
  try {
    const resource = obj.eResource?.();
    if (resource && typeof resource.getID === "function") {
      const xmiId = resource.getID(obj);
      if (xmiId) return `${className} [${xmiId}]`;
    }
  } catch {
  }
  if (typeof eClass.getEAllAttributes === "function") {
    for (const attr of eClass.getEAllAttributes()) {
      if (attr.isDerived?.() || attr.isTransient?.()) continue;
      const val = obj.eGet(attr);
      if (typeof val === "string" && val.length > 0) {
        return `${className}: ${val}`;
      }
    }
  }
  try {
    const container = obj.eContainer?.();
    const feature = obj.eContainingFeature?.();
    if (container && feature && feature.isMany?.()) {
      const siblings = container.eGet(feature);
      if (siblings && typeof siblings.indexOf === "function") {
        const idx = siblings.indexOf(obj);
        if (idx >= 0) return `${className} #${idx + 1}`;
      }
    }
  } catch {
  }
  return className;
}
let objectIdCounter = 0;
const objectIdMap = /* @__PURE__ */ new WeakMap();
function getObjectId(obj) {
  const rawObj = toRaw(obj);
  let id = objectIdMap.get(rawObj);
  if (!id) {
    id = `obj_${++objectIdCounter}`;
    objectIdMap.set(rawObj, id);
  }
  return id;
}

function createMetamodelContext(metamodeler) {
  const allPackages = computed(() => {
    return metamodeler.allImportedPackages.value.map((pkg) => ({
      nsURI: pkg.nsURI,
      name: pkg.name,
      nsPrefix: pkg.nsPrefix,
      ePackage: pkg.ePackage,
      sourceFile: pkg.sourceFile,
      isBuiltIn: pkg.isBuiltIn
    }));
  });
  function getConcreteClasses(pkg) {
    const classifiers = pkg.ePackage.getEClassifiers?.() || [];
    const result = [];
    for (const classifier of classifiers) {
      if ("isAbstract" in classifier && "isInterface" in classifier) {
        const eClass = classifier;
        if (!eClass.isAbstract() && !eClass.isInterface()) {
          result.push({
            qualifiedName: `${pkg.nsPrefix}:${eClass.getName()}`,
            name: eClass.getName(),
            eClass,
            packageInfo: pkg,
            isAbstract: false,
            isInterface: false
          });
        }
      }
    }
    return result;
  }
  function getContainmentReferences(eClass) {
    const refs = [];
    const allFeatures = eClass.getEAllStructuralFeatures?.() || [];
    for (const feature of allFeatures) {
      if ("isContainment" in feature && feature.isContainment()) {
        refs.push(feature);
      }
    }
    return refs;
  }
  const selectedNode = ref(null);
  const selectedKeys = ref({});
  return {
    mode: "metamodel",
    // Tree state - metamodeler uses selectedElement, adapt to selectedObject
    treeNodes: metamodeler.treeNodes,
    selectedObject: metamodeler.selectedElement,
    selectedNode,
    selectedKeys,
    expandedKeys: metamodeler.expandedKeys,
    // Selection
    selectObject: (obj) => metamodeler.selectElement(obj),
    selectNode: (node) => {
      selectedNode.value = node;
      if (node?.key) {
        selectedKeys.value = { [node.key]: true };
      }
      if (node?.data) {
        metamodeler.selectElement(node.data);
      }
    },
    // Tree operations - context-aware
    createChildInSelected: (eClass, ref2) => {
      const parent = metamodeler.selectedElement.value;
      if (!parent) return null;
      return metamodeler.createChild(parent, ref2, eClass);
    },
    deleteSelected: () => {
      const obj = metamodeler.selectedElement.value;
      if (!obj) return false;
      metamodeler.deleteElement(obj);
      return true;
    },
    // Tree operations - explicit parent
    createChild: (parent, ref2, eClass) => metamodeler.createChild(parent, ref2, eClass),
    deleteObject: (obj) => metamodeler.deleteElement(obj),
    // Get available operations for selected object
    getAvailableContainmentRefs: () => metamodeler.getAvailableContainmentRefs(),
    getValidChildClasses: (ref2) => metamodeler.getValidChildClasses(ref2),
    getContainmentReferences,
    // Model Browser - shows Ecore.ecore + imported packages
    allPackages,
    getConcreteClasses,
    findClass: (qualifiedName) => {
      for (const pkg of allPackages.value) {
        const classes = getConcreteClasses(pkg);
        const found = classes.find((c) => c.qualifiedName === qualifiedName);
        if (found) return found;
      }
      return null;
    },
    // Model Browser tree nodes - from metamodeler's imported packages
    modelTreeNodes: metamodeler.modelTreeNodes || computed(() => []),
    // Package management - for metamodeler, this removes imported packages
    unregisterPackage: (nsURI) => {
      if (metamodeler.unimportPackage) {
        return metamodeler.unimportPackage(nsURI);
      }
      return false;
    },
    // Root object management
    addRootObject: (obj) => {
      if (metamodeler.addRootObject) {
        metamodeler.addRootObject(obj);
      }
    },
    // Root package (the package being edited in metamodeler)
    rootPackage: metamodeler.rootPackage,
    // Model version (bumped by the metamodeler's EMF content adapter on every
    // change) — lets the properties panel re-read containment children, etc.
    version: metamodeler.version,
    // Dirty state
    dirty: metamodeler.dirty,
    // Mark as dirty (called when properties are edited)
    markDirty: () => {
      metamodeler.dirty.value = true;
    },
    // Trigger update
    triggerUpdate: () => metamodeler.triggerUpdate()
  };
}

const ausDiensten = shallowRef([]);
const angemeldet = shallowRef([]);
const arten = computed(() => {
  const nachId = /* @__PURE__ */ new Map();
  for (const art of ausDiensten.value) nachId.set(art.id, art);
  for (const art of angemeldet.value) nachId.set(art.id, art);
  return [...nachId.values()];
});
function setEditorArtenAusDiensten(gefunden) {
  ausDiensten.value = [...gefunden];
}
function editorArtenAusDiensten() {
  return ausDiensten.value;
}
function registerEditorArt(art) {
  const ohneAlte = angemeldet.value.filter((a) => a.id !== art.id);
  angemeldet.value = [...ohneAlte, art];
}
function unregisterEditorArt(id) {
  const vorher = angemeldet.value.length;
  angemeldet.value = angemeldet.value.filter((a) => a.id !== id);
  return angemeldet.value.length < vorher;
}
function alleEditorArten() {
  return arten.value;
}
function abgeloestePerspektiven() {
  return arten.value.map((a) => a.replacesPerspective).filter((id) => !!id);
}
let zuordnungen = [];
function setEditorZuordnungen(neue) {
  zuordnungen = [...neue];
}
function endungVon(pfad) {
  const name = pfad.split("/").pop() ?? pfad;
  const punkt = name.lastIndexOf(".");
  return punkt >= 0 ? name.slice(punkt).toLowerCase() : "";
}
function wurzelNsUri(inhalt) {
  const anfang = inhalt.slice(0, 4e3);
  const ecore = /\bnsURI="([^"]+)"/.exec(anfang);
  if (ecore && /<ecore:EPackage/.test(anfang)) return ecore[1] ?? null;
  const wurzel = /<([A-Za-z_][\w.-]*):([A-Za-z_][\w.-]*)[\s>]/.exec(
    anfang.replace(/<\?xml[^>]*\?>/, "")
  );
  const praefix = wurzel?.[1];
  if (praefix) {
    const raum = new RegExp(`xmlns:${praefix}="([^"]+)"`).exec(anfang);
    if (raum) return raum[1] ?? null;
  }
  return null;
}
function passtMuster(pattern, pfad) {
  const regex = new RegExp(
    "^" + pattern.split("*").map((t) => t.split("?").map(maskieren).join(".")).join(".*") + "$"
  );
  return regex.test(pfad);
}
function maskieren(text) {
  return text.replace(/[.+^${}()|[\]\\]/g, "\\$&");
}
function kandidatenFuer(pfad, inhalt) {
  const endung = endungVon(pfad);
  const nsURI = inhalt ? wurzelNsUri(inhalt) : null;
  const passend = arten.value.filter((art) => {
    const ueberNsUri = !!nsURI && !!art.nsURIs?.includes(nsURI);
    const ueberEndung = art.extensions.some((e) => e.toLowerCase() === endung);
    return ueberNsUri || ueberEndung;
  });
  return passend.sort((a, b) => rang(b, endung, nsURI) - rang(a, endung, nsURI));
}
function rang(art, endung, nsURI) {
  const nsTreffer = nsURI && art.nsURIs?.includes(nsURI) ? 1e3 : 0;
  const endungsTreffer = art.extensions.some((e) => e.toLowerCase() === endung) ? 100 : 0;
  return nsTreffer + endungsTreffer + (art.priority ?? 0);
}
function editorFuer(pfad, inhalt) {
  const nsURI = inhalt ? wurzelNsUri(inhalt) : null;
  const ueberPfad = zuordnungen.find((z) => z.pattern && passtMuster(z.pattern, pfad));
  const ueberNsUri = nsURI ? zuordnungen.find((z) => !z.pattern && z.nsURI === nsURI) : void 0;
  const regel = ueberPfad ?? ueberNsUri;
  if (regel) {
    const gewuenscht = arten.value.find((a) => a.id === regel.editorId);
    if (gewuenscht) return gewuenscht;
  }
  return kandidatenFuer(pfad, inhalt)[0] ?? null;
}

function getEditorContextService() {
  return {
    createMetamodelContext,
    registerEditorArt,
    unregisterEditorArt,
    alleEditorArten,
    abgeloestePerspektiven,
    setEditorZuordnungen,
    kandidatenFuer,
    editorFuer,
    wurzelNsUri
  };
}
const EDITOR_CONTEXT_KEY = /* @__PURE__ */ Symbol.for("gene:editorContext");
function provideEditorContext(context) {
  provide(EDITOR_CONTEXT_KEY, context);
}
function useEditorContext() {
  return inject(EDITOR_CONTEXT_KEY, null);
}

const EDITOR_ART = serviceId("gene.editor.art");

var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp(target, key, result);
  return result;
};
let EditorArtCollector = class {
  get arts() {
    return editorArtenAusDiensten();
  }
  set arts(found) {
    setEditorArtenAusDiensten(found);
  }
  start() {
  }
  stop() {
    setEditorArtenAusDiensten([]);
  }
};
__decorateClass([
  injectAll(EDITOR_ART)
], EditorArtCollector.prototype, "arts", 1);
__decorateClass([
  activate$1()
], EditorArtCollector.prototype, "start", 1);
__decorateClass([
  deactivate$1()
], EditorArtCollector.prototype, "stop", 1);
EditorArtCollector = __decorateClass([
  component()
], EditorArtCollector);

function containmentReferences(eClass) {
  const features = eClass.getEAllStructuralFeatures();
  return [...features].filter(
    (f) => !!f && typeof f.isContainment === "function" && f.isContainment()
  );
}
function referenceAcceptsType(ref, eClass) {
  const refType = typeof ref.getEReferenceType === "function" ? ref.getEReferenceType() : ref.getEType?.();
  if (!refType || !eClass) return false;
  if (refType === eClass) return true;
  return typeof refType.isSuperTypeOf === "function" && refType.isSuperTypeOf(eClass);
}
function parentOf(obj) {
  const o = obj;
  return o.eContainer?.() ?? o.getEContainingClass?.() ?? o.getEPackage?.() ?? o.getESuperPackage?.() ?? null;
}
function isDescendant(ancestor, candidate) {
  let current = candidate;
  for (let depth = 0; current && depth < 1e3; depth++) {
    if (current === ancestor) return true;
    current = parentOf(current);
  }
  return false;
}
function containingReferenceOf(element) {
  const e = element;
  const ref = e.eContainmentFeature?.() ?? e.eContainingFeature?.() ?? null;
  if (!ref) return null;
  return typeof ref.isContainment === "function" && ref.isContainment() ? ref : null;
}
function isSameReference(a, b) {
  if (a === b) return true;
  const nameA = a.getName?.();
  return !!nameA && nameA === b.getName?.();
}
function acceptingReferences(element, target, optionen = {}) {
  const { checkCycle = true } = optionen;
  if (!element || !target || element === target) return [];
  if (checkCycle && isDescendant(element, target)) return [];
  const targetClass = target.eClass?.();
  const elementClass = element.eClass?.();
  if (!targetClass || !elementClass) return [];
  const refs = containmentReferences(targetClass).filter((ref) => {
    if (!referenceAcceptsType(ref, elementClass)) return false;
    if (typeof ref.isMany === "function" && ref.isMany()) return true;
    return countValues(valueOf(target, ref)) === 0;
  });
  return withSourceReferenceFirst(element, refs);
}
function withSourceReferenceFirst(element, refs) {
  if (refs.length < 2) return refs;
  const source = containingReferenceOf(element);
  if (!source) return refs;
  const index = refs.findIndex((ref) => isSameReference(ref, source));
  if (index <= 0) return refs;
  return [refs[index], ...refs.slice(0, index), ...refs.slice(index + 1)];
}
function countValues(value) {
  if (value === null || value === void 0) return 0;
  if (Array.isArray(value)) return value.length;
  const list = value;
  if (typeof list.size === "function") return list.size();
  return 1;
}
function checkContainment(element, target, optionen = {}) {
  const refs = acceptingReferences(element, target, optionen);
  if (refs.length === 0) {
    return { ok: false, refs, reason: "Kann hier nicht eingefügt werden (kein passender Container)." };
  }
  const source = containingReferenceOf(element);
  const origin = source ? refs.find((ref) => isSameReference(ref, source)) ?? null : null;
  return { ok: true, refs, origin };
}
function valueOf(target, ref) {
  const direct = target.eGet(ref);
  if (direct !== null && direct !== void 0) return direct;
  const name = ref.getName?.();
  if (!name) return null;
  const getter = `get${name[0].toUpperCase()}${name.slice(1)}`;
  const fn = target[getter];
  return typeof fn === "function" ? fn.call(target) : null;
}
function containsValue(value, element) {
  if (value === element) return true;
  if (Array.isArray(value)) return value.includes(element);
  const list = value;
  return typeof list?.contains === "function" ? list.contains(element) : false;
}
function addToContainment(element, target, ref) {
  try {
    const list = valueOf(target, ref);
    if (list && typeof list.add === "function") list.add(element);
    else if (list && typeof list.push === "function") list.push(element);
    else target.eSet(ref, element);
    return containsValue(valueOf(target, ref), element);
  } catch (e) {
    console.warn("[model-editing] Einfügen fehlgeschlagen:", e);
    return false;
  }
}

function isReference(f) {
  return typeof f.isContainment === "function";
}
function asArray(value) {
  if (value === null || value === void 0) return null;
  if (Array.isArray(value)) return value;
  const l = value;
  if (typeof l.size === "function" && typeof l.get === "function") {
    const out = [];
    for (let i = 0; i < l.size(); i++) out.push(l.get(i));
    return out;
  }
  return null;
}
function replaceAll(target, feature, values) {
  const list = target.eGet(feature);
  if (!list || typeof list.add !== "function") return;
  list.clear?.();
  for (const w of values) list.add(w);
}
function copyDeep(source, mapping = /* @__PURE__ */ new Map()) {
  const copy = firstPass(source, mapping);
  secondPass(mapping);
  return copy;
}
function firstPass(source, mapping) {
  const eClass = source.eClass();
  const factory = eClass?.getEPackage?.()?.getEFactoryInstance?.();
  if (!factory) throw new Error("Kein EFactory für " + (eClass?.getName?.() ?? "unbekannte Klasse"));
  const copy = factory.create(eClass);
  mapping.set(source, copy);
  for (const feature of eClass.getEAllStructuralFeatures()) {
    if (feature.isDerived?.() || feature.isTransient?.()) continue;
    if (typeof feature.isChangeable === "function" && !feature.isChangeable()) continue;
    const value = source.eGet(feature);
    if (isReference(feature) && feature.isContainment()) {
      const children = asArray(value);
      if (children) {
        replaceAll(copy, feature, children.map((k) => firstPass(k, mapping)));
      } else if (value) {
        copy.eSet(feature, firstPass(value, mapping));
      }
      continue;
    }
    if (isReference(feature)) continue;
    const values = asArray(value);
    if (values) replaceAll(copy, feature, values);
    else if (value !== null && value !== void 0) copy.eSet(feature, value);
  }
  return copy;
}
function secondPass(mapping) {
  for (const [source, copy] of mapping) {
    const eClass = source.eClass();
    for (const feature of eClass.getEAllStructuralFeatures()) {
      if (!isReference(feature) || feature.isContainment()) continue;
      if (feature.isDerived?.() || feature.isTransient?.()) continue;
      if (typeof feature.isChangeable === "function" && !feature.isChangeable()) continue;
      if (typeof feature.getEOpposite === "function" && feature.getEOpposite()) continue;
      const value = source.eGet(feature);
      const target = (o) => mapping.get(o) ?? o;
      const values = asArray(value);
      if (values) replaceAll(copy, feature, values.map(target));
      else if (value !== null && value !== void 0) copy.eSet(feature, target(value));
    }
  }
}

let resourceSet = null;
let _canonicalRegistry = null;
function setCanonicalPackageRegistry(registry) {
  _canonicalRegistry = registry;
  if (resourceSet) {
    resourceSet.setPackageRegistry(registry);
  }
}
function getSharedResourceSet() {
  return getResourceSet();
}
function getResourceSet() {
  if (!resourceSet) {
    resourceSet = _canonicalRegistry ? new BasicResourceSet(_canonicalRegistry) : new BasicResourceSet();
    const factories = resourceSet.getResourceFactoryRegistry().getExtensionToFactoryMap();
    factories.set(Resource.DEFAULT_EXTENSION, new XMIResourceFactory());
    factories.set("ecore", new XMIResourceFactory());
    factories.set("xmi", new XMIResourceFactory());
  }
  return resourceSet;
}
function setPackageURIConverter(converter) {
  const rs = getResourceSet();
  if (converter) rs.setURIConverter(converter);
}
function getElementName(element) {
  if (!element) return "unknown";
  if (typeof element.getName === "function") {
    const name = element.getName();
    if (name) return name;
  }
  try {
    const eClass = element.eClass?.();
    if (eClass) {
      const nameFeature = eClass.getEStructuralFeature?.("name");
      if (nameFeature) {
        const name = element.eGet?.(nameFeature);
        if (name) return String(name);
      }
    }
  } catch {
  }
  try {
    if (element.eSettings instanceof Map) {
      const name = element.eSettings.get("name");
      if (name) return String(name);
    }
  } catch {
  }
  return "unknown";
}
function getClassPackage(eClass) {
  if (!eClass) return null;
  if (typeof eClass.getEPackage === "function") {
    return eClass.getEPackage();
  }
  try {
    const metaClass = eClass.eClass?.();
    if (metaClass) {
      const pkgFeature = metaClass.getEStructuralFeature?.("ePackage");
      if (pkgFeature) {
        return eClass.eGet?.(pkgFeature);
      }
    }
  } catch {
  }
  if (typeof eClass.eContainer === "function") {
    return eClass.eContainer();
  }
  return null;
}
function generateUUID() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    const v = c === "x" ? r : r & 3 | 8;
    return v.toString(16);
  });
}
function getObjectSourcePath(obj) {
  const res = toRaw(obj).eResource?.();
  return res?.getURI?.()?.toString?.() || void 0;
}
function setObjectSourcePath(_obj, _path) {
}
function resourceDisplayName(res) {
  const uri = res?.getURI?.()?.toString?.() || "";
  const last = uri.split(/[\\/]/).pop() || uri || "resource";
  return last.replace(/\.[^.]+$/, "") || last || "resource";
}
class TreeContentAdapter extends EContentAdapter {
  onChanged;
  constructor(onChanged) {
    super();
    this.onChanged = onChanged;
  }
  /**
   * Called when any change occurs anywhere in the observed ResourceSet tree
   */
  notifyChanged(notification) {
    super.notifyChanged(notification);
    this.onChanged(notification);
  }
}
let resourceHeldElsewhere = () => false;
function setResourceHeldElsewhere(check) {
  resourceHeldElsewhere = check;
}
function useInstanceTree(resources, activeResource, viewScope = DEFAULT_VIEW_SCOPE) {
  const views = useSharedViews(viewScope);
  const selectedKeys = ref({});
  const selectedObject = ref(null);
  const selectedNode = ref(null);
  const expandedKeys = ref({});
  const showSuperTypes = ref(false);
  const nodeCache = /* @__PURE__ */ new Map();
  const version = ref(0);
  const dirtyVersion = ref(0);
  let contentAdapter = null;
  function triggerUpdate() {
    version.value++;
    triggerRef(resources);
  }
  function markDirty(res) {
    try {
      res?.setModified?.(true);
    } catch {
    }
    dirtyVersion.value++;
  }
  function resourceOfNotification(n) {
    try {
      const notifier = n.getNotifier?.();
      if (!notifier) return null;
      if (typeof notifier.getContents === "function") return notifier;
      return notifier.eResource?.() ?? null;
    } catch {
      return null;
    }
  }
  function ensureAdapter() {
    if (contentAdapter) return;
    contentAdapter = new TreeContentAdapter((notification) => {
      const res = resourceOfNotification(notification);
      if (res) markDirty(res);
      triggerUpdate();
    });
    try {
      ;
      contentAdapter.setTarget(getResourceSet());
    } catch (e) {
      console.warn("[InstanceTree] Failed to attach ResourceSet adapter:", e);
    }
  }
  ensureAdapter();
  const treeNodes = computed(() => {
    version.value;
    dirtyVersion.value;
    views.version.value;
    nodeCache.clear();
    const result = [];
    for (const res of resources.value) {
      const rawResource = toRaw(res);
      if (!rawResource || typeof rawResource.getContents !== "function") continue;
      const contents = toRaw(rawResource.getContents());
      const validContents = Array.from(contents).filter((obj) => {
        const rawObj = toRaw(obj);
        return rawObj && typeof rawObj.eClass === "function";
      });
      const rawNodes = validContents.map((obj) => buildTreeNode(obj));
      const children = filterTreeNodes(rawNodes, views.isNodeVisible);
      const uri = rawResource.getURI?.()?.toString?.() || "";
      result.push({
        kind: "resource",
        key: `res:${uri}`,
        label: resourceDisplayName(rawResource),
        icon: "",
        resource: rawResource,
        uri,
        dirty: !!rawResource.isModified?.(),
        children,
        leaf: children.length === 0
      });
    }
    return result;
  });
  function filterTreeNodes(nodes, isVisible) {
    return nodes.filter((node) => isVisible(node.data)).map((node) => {
      if (!node.children || node.children.length === 0) {
        return node;
      }
      const filteredChildren = filterTreeNodes(node.children, isVisible);
      return {
        ...node,
        children: filteredChildren.length > 0 ? filteredChildren : void 0,
        leaf: filteredChildren.length === 0
      };
    });
  }
  function buildTreeNode(obj, parent, containmentRef) {
    const rawObj = toRaw(obj);
    const eClass = rawObj.eClass();
    const id = getObjectId(rawObj);
    let label = getObjectLabel(rawObj);
    if (showSuperTypes.value) {
      try {
        const superTypes = typeof eClass.getESuperTypes === "function" ? eClass.getESuperTypes() : [];
        const names = [];
        if (superTypes && (Array.isArray(superTypes) || superTypes[Symbol.iterator])) {
          for (const st of superTypes) {
            const n = st.getName?.();
            if (n) names.push(n);
          }
        }
        if (names.length > 0) {
          label += `  ‹ ${names.join(", ")}`;
        }
      } catch {
      }
    }
    const { icon, iconClass, iconDataUrl } = getObjectIconInfo(rawObj);
    const node = {
      key: id,
      label,
      icon,
      iconClass,
      iconDataUrl,
      data: rawObj,
      eClass,
      leaf: true,
      containmentRef,
      parent,
      xmiId: getXmiId(rawObj)
    };
    const containmentRefs = getContainmentReferences(eClass);
    const children = [];
    for (const ref2 of containmentRefs) {
      const value = toRaw(rawObj.eGet(ref2));
      if (value) {
        if (Array.isArray(value) || value[Symbol.iterator]) {
          const items = Array.from(value);
          for (const child of items) {
            if (child && typeof child.eClass === "function") {
              children.push(buildTreeNode(child, node, ref2));
            } else {
              console.warn("[InstanceTree] Skipping non-EObject child:", child);
            }
          }
        } else if (typeof value.eClass === "function") {
          children.push(buildTreeNode(value, node, ref2));
        }
      }
    }
    if (children.length > 0) {
      node.children = children;
      node.leaf = false;
    }
    nodeCache.set(id, node);
    return node;
  }
  function getContainmentReferences(eClass) {
    const features = eClass.getEAllStructuralFeatures();
    return features.filter((f) => {
      if ("isContainment" in f) {
        return f.isContainment();
      }
      return false;
    });
  }
  function selectNode(node) {
    if (node && node.kind === "resource") {
      selectedKeys.value = { [node.key]: true };
      selectedObject.value = null;
      selectedNode.value = null;
      const res = node.resource;
      if (res) activeResource.value = res;
      return;
    }
    if (node) {
      const objNode = node;
      selectedKeys.value = { [objNode.key]: true };
      selectedObject.value = objNode.data;
      selectedNode.value = objNode;
      const res = toRaw(objNode.data)?.eResource?.();
      if (res) activeResource.value = res;
    } else {
      selectedKeys.value = {};
      selectedObject.value = null;
      selectedNode.value = null;
    }
  }
  function selectObject(obj) {
    if (!obj) {
      selectNode(null);
      return;
    }
    const rawObj = toRaw(obj);
    const id = getObjectId(rawObj);
    const node = nodeCache.get(id);
    if (node) {
      selectNode(node);
      expandToNode(node);
    } else {
      console.warn("[InstanceTree] Object not found in tree cache:", id);
    }
  }
  function expandToNode(node) {
    let current = node.parent;
    while (current) {
      expandedKeys.value[current.key] = true;
      current = current.parent;
    }
  }
  function createChild(eClass, containmentRef) {
    if (!selectedObject.value) {
      console.warn("[InstanceTree] createChild: No object selected");
      return null;
    }
    const parent = toRaw(selectedObject.value);
    const parentClass = parent.eClass();
    const refName = getElementName(containmentRef);
    const parentFeatures = parentClass.getEAllStructuralFeatures();
    const actualRef = parentFeatures.find((f) => getElementName(f) === refName);
    if (!actualRef) {
      console.error("[InstanceTree] Invalid containment reference for parent class:", refName);
      return null;
    }
    containmentRef = actualRef;
    const pkg = getClassPackage(eClass);
    if (!pkg) {
      console.error("[InstanceTree] Cannot find package for class:", getElementName(eClass));
      return null;
    }
    const factory = typeof pkg.getEFactoryInstance === "function" ? pkg.getEFactoryInstance() : pkg.eGet?.(pkg.eClass?.().getEStructuralFeature?.("eFactoryInstance"));
    if (!factory) {
      console.error("[InstanceTree] Cannot find factory for package");
      return null;
    }
    const newObj = factory.create(eClass);
    const value = toRaw(parent.eGet(containmentRef));
    if (value && typeof value.add === "function") {
      value.add(newObj);
    } else if (Array.isArray(value)) {
      value.push(newObj);
    } else {
      parent.eSet(containmentRef, newObj);
    }
    assignXmiId(newObj);
    triggerUpdate();
    if (selectedNode.value) {
      expandedKeys.value[selectedNode.value.key] = true;
    }
    setTimeout(() => selectObject(newObj), 0);
    return newObj;
  }
  function deleteSelected() {
    if (!selectedObject.value || !selectedNode.value) {
      return false;
    }
    const obj = toRaw(selectedObject.value);
    const node = selectedNode.value;
    if (!node.parent || !node.containmentRef) {
      return deleteRootObject(obj);
    }
    const parent = toRaw(node.parent.data);
    const parentClass = parent.eClass();
    const refName = getElementName(node.containmentRef);
    const parentFeatures = parentClass.getEAllStructuralFeatures();
    const ref2 = parentFeatures.find((f) => getElementName(f) === refName);
    if (!ref2) {
      console.error("[InstanceTree] Cannot resolve containment reference:", refName);
      return false;
    }
    const value = toRaw(parent.eGet(ref2));
    if (value && typeof value.remove === "function") {
      value.remove(obj);
    } else if (Array.isArray(value)) {
      const list = value;
      const idx = list.indexOf(obj);
      if (idx >= 0) {
        list.splice(idx, 1);
      }
    } else {
      parent.eSet(ref2, null);
    }
    triggerUpdate();
    selectNode(null);
    return true;
  }
  function deleteObject(obj) {
    const rawObj = toRaw(obj);
    const ownerRes = rawObj.eResource?.();
    if (ownerRes && typeof ownerRes.getContents === "function") {
      const contents = ownerRes.getContents();
      for (let i = 0; i < contents.size(); i++) {
        if (toRaw(contents.get(i)) === rawObj) {
          contents.remove(rawObj);
          markDirty(ownerRes);
          triggerUpdate();
          return true;
        }
      }
    }
    const container = rawObj.eContainer?.();
    if (container) {
      const containmentFeature = rawObj.eContainingFeature?.();
      if (containmentFeature) {
        const value = toRaw(container.eGet(containmentFeature));
        if (value && typeof value.remove === "function") {
          value.remove(rawObj);
        } else {
          container.eSet(containmentFeature, null);
        }
        triggerUpdate();
        return true;
      }
    }
    return false;
  }
  function deleteRootObject(obj) {
    const raw = toRaw(obj);
    const res = raw.eResource?.();
    if (!res || typeof res.getContents !== "function") return false;
    const contents = res.getContents();
    const removed = contents.remove(raw);
    if (removed) {
      markDirty(res);
      triggerUpdate();
      selectNode(null);
    }
    return removed;
  }
  function getAvailableContainmentRefs() {
    if (!selectedObject.value) {
      return [];
    }
    return getContainmentReferences(selectedObject.value.eClass());
  }
  function getValidChildClasses(ref2) {
    const refType = ref2.getEType();
    if (!refType) return [];
    let isAbstract = false;
    let isInterface = false;
    if (typeof refType.isAbstract === "function") {
      isAbstract = refType.isAbstract();
    } else {
      try {
        const eClass = refType.eClass?.();
        if (eClass) {
          const abstractFeature = eClass.getEStructuralFeature?.("abstract");
          if (abstractFeature) {
            isAbstract = refType.eGet?.(abstractFeature) ?? false;
          }
        }
      } catch {
      }
    }
    if (typeof refType.isInterface === "function") {
      isInterface = refType.isInterface();
    } else {
      try {
        const eClass = refType.eClass?.();
        if (eClass) {
          const interfaceFeature = eClass.getEStructuralFeature?.("interface");
          if (interfaceFeature) {
            isInterface = refType.eGet?.(interfaceFeature) ?? false;
          }
        }
      } catch {
      }
    }
    if (!isAbstract && !isInterface) {
      return [refType];
    }
    return [];
  }
  const selection = computed(() => ({
    key: Object.keys(selectedKeys.value)[0] ?? null,
    object: selectedObject.value,
    node: selectedNode.value
  }));
  function addRootObject(obj) {
    let res = activeResource.value ? toRaw(activeResource.value) : null;
    if (!res) res = toRaw(createResource("instances"));
    const contents = toRaw(res.getContents());
    if (typeof contents.add === "function") {
      contents.add(obj);
    } else {
      contents.push(obj);
    }
    assignXmiId(obj);
    markDirty(res);
    triggerUpdate();
    setTimeout(() => selectObject(obj), 0);
  }
  function listResources() {
    return resources.value.map((r) => toRaw(r));
  }
  function isResourceDirty(res) {
    dirtyVersion.value;
    return !!toRaw(res).isModified?.();
  }
  function setActiveResource(res) {
    activeResource.value = res ? toRaw(res) : null;
  }
  function rsIndexOf(rsResources, raw) {
    try {
      if (typeof rsResources.indexOf === "function") return rsResources.indexOf(raw);
    } catch {
    }
    return -1;
  }
  function rsRemove(rsResources, raw) {
    if (resourceHeldElsewhere(raw, resources)) return;
    const idx = rsIndexOf(rsResources, raw);
    try {
      if (idx >= 0 && typeof rsResources.removeAt === "function") rsResources.removeAt(idx);
      else if (typeof rsResources.remove === "function") rsResources.remove(raw);
    } catch {
    }
  }
  function addResource(res) {
    const rs = getResourceSet();
    const raw = toRaw(res);
    if (typeof raw.setResourceSet === "function") raw.setResourceSet(rs);
    const rsResources = rs.getResources();
    const uriStr = raw.getURI?.()?.toString?.() || "";
    if (uriStr) {
      const existingIdx = resources.value.findIndex(
        (r) => (toRaw(r).getURI?.()?.toString?.() || "") === uriStr
      );
      if (existingIdx >= 0) {
        rsRemove(rsResources, toRaw(resources.value[existingIdx]));
        const next = [...resources.value];
        next.splice(existingIdx, 1);
        resources.value = next;
      }
    }
    if (rsIndexOf(rsResources, raw) < 0) {
      if (typeof rsResources.add === "function") rsResources.add(raw);
      else rsResources.push(raw);
    }
    resources.value = [...resources.value, raw];
    activeResource.value = raw;
    if (uriStr) expandedKeys.value = { ...expandedKeys.value, [`res:${uriStr}`]: true };
    version.value++;
    triggerRef(resources);
    return raw;
  }
  function createResource(name, folder) {
    const rs = getResourceSet();
    const base = sanitizeFilename(name) + ".xmi";
    const cleanFolder = (folder || "").trim().replace(/^\/+|\/+$/g, "");
    const path = cleanFolder ? `${cleanFolder}/${base}` : base;
    const res = new XMIResource(URI.createURI(path));
    res.setResourceSet(rs);
    return addResource(res);
  }
  function createEmptyResourceAt(path) {
    const res = new XMIResource(URI.createURI(path));
    res.setResourceSet(getResourceSet());
    const added = addResource(res);
    activeResource.value = added;
    version.value++;
    return added;
  }
  function deleteResource(res) {
    const raw = toRaw(res);
    const rs = getResourceSet();
    rsRemove(rs.getResources(), raw);
    resources.value = resources.value.filter((r) => toRaw(r) !== raw);
    if (activeResource.value && toRaw(activeResource.value) === raw) {
      activeResource.value = resources.value.length ? toRaw(resources.value[0]) : null;
    }
    version.value++;
    triggerRef(resources);
  }
  function renameResource(res, newName) {
    const raw = toRaw(res);
    const fileName = sanitizeFilename(newName) + ".xmi";
    try {
      raw.setURI?.(URI.createURI(fileName));
    } catch {
    }
    markDirty(raw);
    version.value++;
    triggerRef(resources);
  }
  function setResources(list) {
    const rs = getResourceSet();
    const rsResources = rs.getResources();
    for (const r of resources.value) rsRemove(rsResources, toRaw(r));
    resources.value = [];
    activeResource.value = null;
    for (const r of list) addResource(r);
    version.value++;
    triggerRef(resources);
  }
  function clearResources() {
    setResources([]);
  }
  function moveToResource(obj, target) {
    const raw = toRaw(obj);
    const targetRaw = toRaw(target);
    const source = raw.eResource?.();
    if (!source || !targetRaw || source === targetRaw) return false;
    try {
      const container = raw.eContainer?.();
      if (container) {
        const feature = raw.eContainingFeature?.();
        if (feature) {
          const val = toRaw(container.eGet(feature));
          if (val && typeof val.remove === "function") val.remove(raw);
          else container.eSet(feature, null);
        }
      } else {
        const sc = toRaw(source.getContents());
        if (typeof sc.remove === "function") sc.remove(raw);
      }
      const tc = toRaw(targetRaw.getContents());
      if (typeof tc.add === "function") tc.add(raw);
      else tc.push(raw);
      assignXmiId(raw);
      markDirty(source);
      markDirty(targetRaw);
      triggerUpdate();
      return true;
    } catch (e) {
      console.warn("[InstanceTree] moveToResource failed:", e);
      return false;
    }
  }
  function detachObject(raw) {
    const container = raw.eContainer?.();
    if (container) {
      const feature = raw.eContainingFeature?.();
      if (feature) {
        const val = toRaw(container.eGet(feature));
        if (val && typeof val.remove === "function") val.remove(raw);
        else container.eSet(feature, null);
      }
    } else {
      const res = raw.eResource?.();
      if (res) {
        const c = toRaw(res.getContents());
        if (c && typeof c.remove === "function") c.remove(raw);
      }
    }
  }
  function canMoveBeside(dragged, target) {
    const raw = toRaw(dragged);
    const t = toRaw(target);
    if (!raw || !t) return { ok: false, reason: "Ungültige Auswahl." };
    if (raw === t) return { ok: false };
    let anc = t.eContainer?.();
    while (anc) {
      if (toRaw(anc) === raw) return { ok: false, reason: "Ein Objekt kann nicht in seinen eigenen Teilbaum verschoben werden." };
      anc = anc.eContainer?.();
    }
    const tContainer = t.eContainer?.();
    if (!tContainer) return { ok: true };
    const feature = t.eContainingFeature?.();
    const fname = feature?.getName?.() ?? "Referenz";
    if (!feature || typeof feature.isMany !== "function" || !feature.isMany()) {
      return { ok: false, reason: `„${fname}“ ist keine Mehrfach-Referenz – hier kann nichts eingeordnet werden.` };
    }
    const refType = typeof feature.getEReferenceType === "function" ? feature.getEReferenceType() : feature.getEType?.();
    const dc = raw.eClass?.();
    if (refType && dc && !(refType === dc || typeof refType.isSuperTypeOf === "function" && refType.isSuperTypeOf(dc))) {
      return { ok: false, reason: `${dc.getName?.() ?? "Objekt"} ist in „${fname}“ (erwartet ${refType.getName?.() ?? "?"}) nicht erlaubt.` };
    }
    return { ok: true };
  }
  function moveObjectBeside(dragged, target, after = true) {
    if (!canMoveBeside(dragged, target).ok) return false;
    const raw = toRaw(dragged);
    const t = toRaw(target);
    const tContainer = t.eContainer?.();
    let list;
    let targetRes;
    if (tContainer) {
      const feature = t.eContainingFeature?.();
      list = toRaw(tContainer.eGet(feature));
      targetRes = tContainer.eResource?.();
    } else {
      targetRes = t.eResource?.();
      if (!targetRes) return false;
      list = toRaw(targetRes.getContents());
    }
    if (!list || typeof list.indexOf !== "function") return false;
    const srcRes = raw.eResource?.();
    try {
      detachObject(raw);
      let idx = list.indexOf(t);
      if (idx < 0) idx = typeof list.size === "function" ? list.size() : 0;
      else if (after) idx = idx + 1;
      if (typeof list.addAt === "function") list.addAt(idx, raw);
      else if (typeof list.add === "function") list.add(raw);
      else return false;
      assignXmiId(raw);
      if (srcRes) markDirty(srcRes);
      if (targetRes) markDirty(targetRes);
      triggerUpdate();
      return true;
    } catch (e) {
      console.warn("[InstanceTree] moveObjectBeside failed:", e);
      return false;
    }
  }
  function refAcceptsType(ref2, eClass) {
    const refType = typeof ref2.getEReferenceType === "function" ? ref2.getEReferenceType() : ref2.getEType?.();
    if (!refType || !eClass) return false;
    return refType === eClass || typeof refType.isSuperTypeOf === "function" && refType.isSuperTypeOf(eClass);
  }
  function getDropContainments(dragged, targetParent) {
    const raw = toRaw(dragged);
    const p = toRaw(targetParent);
    if (!raw || !p || raw === p) return [];
    let anc = p;
    while (anc) {
      if (toRaw(anc) === raw) return [];
      anc = anc.eContainer?.();
    }
    const pClass = p.eClass?.();
    const dc = raw.eClass?.();
    if (!pClass || !dc) return [];
    return getContainmentReferences(pClass).filter((ref2) => {
      if (!refAcceptsType(ref2, dc)) return false;
      if (typeof ref2.isMany === "function" && ref2.isMany()) return true;
      const cur = toRaw(p.eGet(ref2));
      return cur == null || Array.isArray(cur) && cur.length === 0;
    });
  }
  function canDropInto(dragged, targetParent) {
    const refs = getDropContainments(dragged, targetParent);
    if (refs.length === 0) {
      return { ok: false, refs, reason: "Kann hier nicht als Kind eingefügt werden (kein passender Container)." };
    }
    return { ok: true, refs };
  }
  function moveInto(dragged, targetParent, ref2) {
    const raw = toRaw(dragged);
    const p = toRaw(targetParent);
    const r = toRaw(ref2);
    if (!raw || !p || !r) return false;
    if (!getDropContainments(raw, p).some((x) => toRaw(x) === r)) return false;
    const srcRes = raw.eResource?.();
    try {
      detachObject(raw);
      const list = toRaw(p.eGet(r));
      if (list && typeof list.add === "function") list.add(raw);
      else if (list && typeof list.push === "function") list.push(raw);
      else p.eSet(r, raw);
      assignXmiId(raw);
      if (srcRes) markDirty(srcRes);
      const tRes = p.eResource?.();
      if (tRes) markDirty(tRes);
      triggerUpdate();
      return true;
    } catch (e) {
      console.warn("[InstanceTree] moveInto failed:", e);
      return false;
    }
  }
  async function serializeResource(res) {
    const raw = toRaw(res);
    if (!raw || typeof raw.saveToString !== "function") return "";
    return raw.saveToString();
  }
  function getAllObjectsOfType(eClass) {
    const result = [];
    function isSameClass(a, b) {
      if (a === b) return true;
      try {
        const aName = typeof a.getName === "function" ? a.getName() : null;
        const bName = typeof b.getName === "function" ? b.getName() : null;
        if (aName && bName && aName === bName) {
          const aPkg = typeof a.getEPackage === "function" ? a.getEPackage() : null;
          const bPkg = typeof b.getEPackage === "function" ? b.getEPackage() : null;
          const aURI = aPkg && typeof aPkg.getNsURI === "function" ? aPkg.getNsURI() : null;
          const bURI = bPkg && typeof bPkg.getNsURI === "function" ? bPkg.getNsURI() : null;
          if (aURI && bURI && aURI === bURI) return true;
        }
      } catch {
      }
      return false;
    }
    function collectObjects(obj) {
      const objClass = obj.eClass();
      const same = isSameClass(objClass, eClass);
      const sub = !same && isSubtypeOf(objClass, eClass);
      if (same || sub) {
        result.push(obj);
      }
      for (const feature of objClass.getEAllContainments()) {
        const value = obj.eGet(feature);
        if (value) {
          if (feature.isMany()) {
            for (const child of value) {
              collectObjects(child);
            }
          } else {
            collectObjects(value);
          }
        }
      }
    }
    function isSubtypeOf(subClass, superClass) {
      if (isSameClass(subClass, superClass)) return true;
      try {
        const superTypes = typeof subClass.getESuperTypes === "function" ? subClass.getESuperTypes() : [];
        if (superTypes && (Array.isArray(superTypes) || superTypes[Symbol.iterator])) {
          for (const superType of superTypes) {
            if (isSubtypeOf(superType, superClass)) return true;
          }
        }
      } catch (e) {
      }
      return false;
    }
    for (const res of resources.value) {
      const raw = toRaw(res);
      for (const obj of raw.getContents()) {
        collectObjects(obj);
      }
    }
    return result;
  }
  function getRootObjects() {
    const all = [];
    for (const res of resources.value) {
      const contents = toRaw(res).getContents();
      const arr = typeof contents.toArray === "function" ? contents.toArray() : Array.from(contents);
      all.push(...arr);
    }
    return all;
  }
  async function serializeAllInstances() {
    const res = activeResource.value ? toRaw(activeResource.value) : resources.value[0] ? toRaw(resources.value[0]) : null;
    if (!res) return "";
    return res.saveToString();
  }
  async function serializeSingleInstance(obj) {
    return serializeInstances([obj]);
  }
  function copyChildIds(obj, from, to) {
    if (!from || typeof from.getID !== "function") return;
    for (const child of obj.eContents()) {
      const id = from.getID(child);
      if (id) to.setID(child, id);
      copyChildIds(child, from, to);
    }
  }
  async function serializeInstances(objects) {
    if (objects.length === 0) return "";
    const rs = getResourceSet();
    const uri = URI.createURI("temp-instance.xmi");
    const tempResource = new XMIResource(uri);
    tempResource.setResourceSet(rs);
    const rawObjects = objects.map((obj) => toRaw(obj));
    const origResource = rawObjects.length ? rawObjects[0].eResource?.() ?? null : null;
    for (const rawObj of rawObjects) {
      tempResource.getContents().push(rawObj);
      if (origResource && typeof origResource.getID === "function") {
        const id = origResource.getID(rawObj);
        if (id) {
          tempResource.setID(rawObj, id);
        }
      }
      copyChildIds(rawObj, origResource, tempResource);
    }
    const xmiString = await tempResource.saveToString();
    const tempContents = tempResource.getContents();
    for (let i = rawObjects.length - 1; i >= 0; i--) {
      if (typeof tempContents.removeAt === "function") {
        tempContents.removeAt(i);
      } else if (typeof tempContents.remove === "function") {
        tempContents.remove(rawObjects[i]);
      }
    }
    return xmiString;
  }
  function getSuggestedFilename(obj) {
    const eClass = obj.eClass();
    const nameAttr = eClass.getEStructuralFeature("name");
    if (nameAttr) {
      const name = obj.eGet(nameAttr);
      if (name && typeof name === "string") {
        return sanitizeFilename(name) + ".xmi";
      }
    }
    const idAttr = eClass.getEStructuralFeature("id");
    if (idAttr) {
      const id = obj.eGet(idAttr);
      if (id && typeof id === "string") {
        return sanitizeFilename(id) + ".xmi";
      }
    }
    return sanitizeFilename(getElementName(eClass).toLowerCase()) + ".xmi";
  }
  function sanitizeFilename(name) {
    return name.toLowerCase().replace(/[^a-z0-9äöüß_-]/gi, "-").replace(/-+/g, "-").replace(/^-|-$/g, "") || "instance";
  }
  const clipboard = shallowRef(null);
  const hasClipboardContent = computed(() => clipboard.value !== null);
  function copyToClipboard(element) {
    clipboard.value = { element: toRaw(element), cut: false };
  }
  function cutToClipboard(element) {
    clipboard.value = { element: toRaw(element), cut: true };
  }
  function clearClipboard() {
    clipboard.value = null;
  }
  function canPasteInto(target) {
    const entry = clipboard.value;
    if (!entry) return { ok: false, refs: [], reason: "Die Zwischenablage ist leer." };
    return checkContainment(entry.element, toRaw(target), { checkCycle: entry.cut });
  }
  function canPasteIntoResource(target) {
    const entry = clipboard.value;
    if (!entry) return { ok: false, reason: "Die Zwischenablage ist leer." };
    if (!target) return { ok: false, reason: "Keine Resource." };
    if (entry.cut) {
      const quelle = entry.element.eResource?.();
      if (quelle && toRaw(quelle) === toRaw(target)) {
        const container = entry.element.eContainer?.();
        if (!container) return { ok: false, reason: "Liegt dort bereits als Wurzelobjekt." };
      }
    }
    return { ok: true };
  }
  function pasteIntoResource(target) {
    const entry = clipboard.value;
    if (!entry || !canPasteIntoResource(target).ok) return false;
    const targetRaw = toRaw(target);
    try {
      let element;
      if (entry.cut) {
        element = entry.element;
        detachObject(element);
      } else {
        element = copyDeep(entry.element);
      }
      const contents = toRaw(targetRaw.getContents());
      if (typeof contents.add === "function") contents.add(element);
      else if (typeof contents.push === "function") contents.push(element);
      else return false;
      const vergebeIds = (o) => {
        assignXmiId(o);
        for (const child of o.eContents()) vergebeIds(child);
      };
      vergebeIds(element);
      markDirty(targetRaw);
      if (entry.cut) clipboard.value = null;
      triggerUpdate();
      return true;
    } catch (e) {
      console.warn("[InstanceTree] Einfügen in Resource fehlgeschlagen:", e);
      return false;
    }
  }
  function pasteInto(target, ref2) {
    const entry = clipboard.value;
    if (!entry) return false;
    const ziel = toRaw(target);
    const refs = acceptingReferences(entry.element, ziel, { checkCycle: entry.cut });
    if (refs.length === 0) return false;
    const zielRef = ref2 ? refs.find((r) => r === toRaw(ref2)) : refs[0];
    if (!zielRef) return false;
    try {
      let element;
      if (entry.cut) {
        element = entry.element;
        detachObject(element);
      } else {
        element = copyDeep(entry.element);
      }
      if (!addToContainment(element, ziel, zielRef)) return false;
      const vergebeIds = (o) => {
        assignXmiId(o);
        for (const child of o.eContents()) vergebeIds(child);
      };
      vergebeIds(element);
      const res = ziel.eResource?.();
      if (res) markDirty(res);
      if (entry.cut) clipboard.value = null;
      triggerUpdate();
      return true;
    } catch (e) {
      console.warn("[InstanceTree] Einfügen fehlgeschlagen:", e);
      return false;
    }
  }
  return {
    // The view filter of this tree's editor
    views,
    // Zwischenablage (#63)
    clipboard,
    hasClipboardContent,
    copyToClipboard,
    cutToClipboard,
    clearClipboard,
    canPasteInto,
    pasteInto,
    canPasteIntoResource,
    pasteIntoResource,
    // State
    treeNodes,
    selectedKeys,
    selectedObject,
    selectedNode,
    expandedKeys,
    showSuperTypes,
    selection,
    // Resource state
    resources,
    activeResource,
    dirtyVersion,
    /*
     * Der Zaehler, den triggerUpdate hochzieht. Nach aussen gegeben, weil
     * die Properties-Ansicht sonst kein Signal hat, dass sich das Modell
     * geaendert hat: Ein eingefuegtes Kind blieb dort unsichtbar, bis man
     * die Auswahl wechselte (#148).
     */
    version,
    // Methods
    selectNode,
    selectObject,
    expandToNode,
    createChild,
    deleteSelected,
    deleteObject,
    getAvailableContainmentRefs,
    getValidChildClasses,
    addRootObject,
    getAllObjectsOfType,
    triggerUpdate,
    // Resource management
    listResources,
    isResourceDirty,
    setActiveResource,
    createResource,
    createEmptyResourceAt,
    addResource,
    deleteResource,
    renameResource,
    setResources,
    clearResources,
    moveToResource,
    moveObjectBeside,
    canMoveBeside,
    canDropInto,
    moveInto,
    serializeResource,
    markResourceDirty: (res) => markDirty(res),
    // Serialization
    getRootObjects,
    serializeAllInstances,
    serializeSingleInstance,
    serializeInstances,
    getSuggestedFilename,
    // Source tracking
    getObjectSourcePath,
    setObjectSourcePath
  };
}
let _sharedState = null;
function getOrCreateSharedState() {
  if (_sharedState) {
    return _sharedState;
  }
  const resources = ref([]);
  const activeResource = ref(null);
  _sharedState = {
    resources,
    activeResource,
    instance: useInstanceTree(resources, activeResource),
    isLoading: ref(false),
    loadingName: ref("")
  };
  return _sharedState;
}
function useSharedInstanceTree(resource) {
  const state = getOrCreateSharedState();
  if (resource && resource.value && !state.resources.value.includes(resource.value)) {
    state.instance.setResources([resource.value]);
  }
  return state.instance;
}
function setSharedResource(resource, dokument = getOrCreateSharedState()) {
  const state = dokument;
  state.instance.setResources(resource ? [resource] : []);
}
function getSharedResource(dokument = getOrCreateSharedState()) {
  const state = dokument;
  return state.activeResource.value ?? state.resources.value[0] ?? null;
}
function getSharedResources(dokument = getOrCreateSharedState()) {
  const state = dokument;
  return state.resources.value;
}
function getInstanceLoadingState(dokument = getOrCreateSharedState()) {
  const state = dokument;
  return {
    isLoading: state.isLoading,
    loadingName: state.loadingName
  };
}
async function loadInstancesFromXMI(xmiContent, filePath, dokument = getOrCreateSharedState()) {
  const state = dokument;
  const rs = getResourceSet();
  const fileName = filePath.split("/").pop() || filePath;
  state.loadingName.value = fileName;
  state.isLoading.value = true;
  await new Promise((resolve) => setTimeout(resolve, 100));
  try {
    const uri = URI.createURI(filePath);
    const loadResource = new XMIResource(uri);
    loadResource.setResourceSet(rs);
    await loadResource.loadFromStringAsync(xmiContent);
    const resourceErrors = loadResource.getErrors?.() || [];
    const errors = resourceErrors.map((e) => ({
      message: e.message || String(e),
      line: e.line,
      column: e.column
    }));
    const loadedObjects = [...loadResource.getContents()];
    const loadedCount = loadedObjects.length;
    if (errors.length > 0 && loadedCount === 0) {
      const errorMessages = errors.map(
        (e) => e.line ? `[Line ${e.line}, Col ${e.column || 0}] ${e.message}` : e.message
      ).join("\n");
      throw new Error(errorMessages);
    }
    state.instance.addResource(loadResource);
    assignXmiIdsRecursive(loadResource);
    try {
      loadResource.setModified?.(false);
    } catch {
    }
    state.instance.triggerUpdate();
    return {
      loadedCount,
      errors,
      missingPackages: (loadResource.getMissingPackages?.() ?? []).map((m) => m.nsURI)
    };
  } finally {
    state.isLoading.value = false;
    state.loadingName.value = "";
  }
}
let _instanceFileReader = null;
function setInstanceFileReader(reader) {
  _instanceFileReader = reader;
}
function collectUnresolvedResourceUris(state) {
  const found = /* @__PURE__ */ new Set();
  const loadedUris = /* @__PURE__ */ new Set();
  for (const r of state.resources.value) {
    const u = toRaw(r).getURI?.()?.toString?.() || "";
    if (u) loadedUris.add(u);
  }
  const registry = _canonicalRegistry;
  function visit(obj) {
    const raw = toRaw(obj);
    let eClass;
    try {
      eClass = raw.eClass();
    } catch {
      return;
    }
    const features = eClass.getEAllStructuralFeatures?.() || [];
    for (const f of features) {
      if (typeof f.isContainment !== "function" || f.isContainment()) continue;
      let val;
      try {
        val = toRaw(raw.eGet(f));
      } catch {
        continue;
      }
      if (!val) continue;
      const items = Array.isArray(val) || val[Symbol.iterator] ? Array.from(val) : [val];
      for (const v of items) {
        if (v && typeof v.eIsProxy === "function" && v.eIsProxy()) {
          const puri = v.eProxyURI?.()?.toString?.() || "";
          const base = puri.split("#")[0];
          if (base && !loadedUris.has(base) && !(registry && typeof registry.has === "function" && registry.has(base))) {
            found.add(base);
          }
        }
      }
    }
    let contained;
    try {
      contained = raw.eContents?.();
    } catch {
      contained = null;
    }
    if (contained) for (const child of contained) visit(child);
  }
  for (const r of state.resources.value) {
    for (const root of toRaw(r).getContents()) visit(root);
  }
  return Array.from(found);
}
async function loadResourceStandalone(xmiContent, filePath, opts = {}, dokument = getOrCreateSharedState()) {
  const state = dokument;
  if (opts.replace) state.instance.clearResources();
  const primary = await loadInstancesFromXMI(xmiContent, filePath, state);
  const primaryRes = state.activeResource.value;
  let referencedLoaded = 0;
  if (_instanceFileReader) {
    const attempted = /* @__PURE__ */ new Set();
    for (let iter = 0; iter < 25; iter++) {
      const uris = collectUnresolvedResourceUris(state).filter((u) => !attempted.has(u));
      if (uris.length === 0) break;
      let progressed = false;
      for (const uri of uris) {
        attempted.add(uri);
        try {
          const content = await _instanceFileReader(uri);
          if (content != null) {
            await loadInstancesFromXMI(content, uri, state);
            referencedLoaded++;
            progressed = true;
          }
        } catch (e) {
          console.warn("[InstanceTree] Failed to auto-load referenced resource:", uri, e);
        }
      }
      if (!progressed) break;
    }
  }
  if (primaryRes) state.instance.setActiveResource(primaryRes);
  state.instance.triggerUpdate();
  return { ...primary, referencedLoaded };
}
function getXmiId(obj) {
  const rawObj = toRaw(obj);
  const resource = rawObj.eResource?.();
  if (!resource) return null;
  if (typeof resource.getID === "function") {
    return resource.getID(rawObj);
  }
  return null;
}
function setXmiId(obj, id) {
  const rawObj = toRaw(obj);
  const resource = rawObj.eResource?.();
  if (!resource) {
    console.warn("[XmiId] Cannot set ID - object is not in a resource");
    return false;
  }
  if (typeof resource.setID === "function") {
    resource.setID(rawObj, id);
    console.log("[XmiId] Set ID for object:", id);
    return true;
  }
  console.warn("[XmiId] Resource does not support IDs");
  return false;
}
function generateXmiId(obj) {
  const id = generateUUID();
  if (setXmiId(obj, id)) {
    return id;
  }
  return null;
}
function hasXmiId(obj) {
  return getXmiId(obj) !== null;
}
function hasIdAttribute(eClass) {
  if (!eClass) return false;
  try {
    for (const feature of eClass.getEAllStructuralFeatures()) {
      if ("isID" in feature && typeof feature.isID === "function" && feature.isID()) return true;
    }
  } catch {
  }
  return false;
}
function assignXmiId(obj) {
  const rawObj = toRaw(obj);
  const existing = getXmiId(rawObj);
  if (existing) return existing;
  if (hasIdAttribute(rawObj.eClass?.())) return null;
  return generateXmiId(rawObj);
}
function updateXmiIdFromAttribute(_obj, _newValue) {
}
function assignXmiIdsRecursive(resource) {
  function visit(obj) {
    assignXmiId(obj);
    for (const child of obj.eContents()) {
      visit(child);
    }
  }
  for (const root of resource.getContents()) {
    visit(root);
  }
}
function getObjectByXmiId(id, dokument = getOrCreateSharedState()) {
  const state = dokument;
  for (const resource of state.resources.value) {
    const raw = toRaw(resource);
    if (typeof raw.getEObject === "function") {
      const obj = raw.getEObject(id);
      if (obj) return obj;
    }
  }
  return null;
}
function generateMissingXmiIds(rootOnly = false, dokument = getOrCreateSharedState()) {
  const state = dokument;
  let count = 0;
  function processObject(obj) {
    if (!hasXmiId(obj) && !hasIdAttribute(toRaw(obj).eClass?.())) {
      if (generateXmiId(obj)) {
        count++;
      }
    }
    if (!rootOnly) {
      const eClass = obj.eClass();
      const features = eClass.getEAllContainments?.() || [];
      for (const ref2 of features) {
        const value = obj.eGet(ref2);
        if (value) {
          if (Array.isArray(value) || value[Symbol.iterator]) {
            for (const child of value) {
              processObject(child);
            }
          } else if (typeof value.eClass === "function") {
            processObject(value);
          }
        }
      }
    }
  }
  for (const resource of state.resources.value) {
    const raw = toRaw(resource);
    for (const obj of raw.getContents()) {
      processObject(obj);
    }
  }
  console.log("[XmiId] Generated", count, "missing IDs");
  state.instance.triggerUpdate();
  return count;
}

let _tsmContext = null;
const _registryVersion = ref(0);
function setTsmContext(ctx) {
  _tsmContext = ctx;
  const interval = setInterval(() => {
    if (_tsmContext?.services?.get("ui.model-browser.composables")) {
      _registryVersion.value++;
      clearInterval(interval);
    }
  }, 100);
}
function getModelRegistry() {
  return _tsmContext?.services?.get("ui.model-browser.composables")?.useSharedModelRegistry();
}
function createInstanceContext(baum) {
  const instanceTree = baum ?? useSharedInstanceTree();
  const allPackages = computed(() => {
    _registryVersion.value;
    const mr = getModelRegistry();
    if (!mr?.allPackages) return [];
    return mr.allPackages.value.map((pkg) => ({
      nsURI: pkg.nsURI,
      name: pkg.name,
      nsPrefix: pkg.nsPrefix,
      ePackage: pkg.ePackage,
      sourceFile: pkg.sourceFile || null,
      isBuiltIn: pkg.isBuiltIn
    }));
  });
  function getConcreteClasses(pkg) {
    const mr = getModelRegistry();
    if (!mr) return [];
    const modelPkg = mr.allPackages.value.find((p) => p.nsURI === pkg.nsURI);
    if (!modelPkg) return [];
    return mr.getConcreteClasses(modelPkg).map((cls) => ({
      qualifiedName: cls.qualifiedName,
      name: cls.name,
      eClass: cls.eClass,
      packageInfo: pkg,
      isAbstract: cls.isAbstract,
      isInterface: cls.isInterface
    }));
  }
  return {
    mode: "instance",
    // Tree state
    treeNodes: instanceTree.treeNodes,
    selectedObject: instanceTree.selectedObject,
    selectedNode: instanceTree.selectedNode,
    selectedKeys: instanceTree.selectedKeys,
    expandedKeys: instanceTree.expandedKeys,
    views: instanceTree.views,
    // Selection
    selectObject: (obj) => instanceTree.selectObject(obj),
    selectNode: (node) => instanceTree.selectNode(node),
    // Tree operations - context-aware
    createChildInSelected: (eClass, ref2) => instanceTree.createChild(eClass, ref2),
    deleteSelected: () => instanceTree.deleteSelected(),
    // Tree operations - explicit parent
    createChild: (parent, ref2, eClass) => instanceTree.createChild(parent, ref2, eClass),
    deleteObject: (obj) => instanceTree.deleteObject(obj),
    // Get available operations for selected object
    getAvailableContainmentRefs: () => instanceTree.getAvailableContainmentRefs(),
    getValidChildClasses: (ref2) => instanceTree.getValidChildClasses(ref2),
    getContainmentReferences: (eClass) => instanceTree.getContainmentReferences(eClass),
    // Model Browser
    allPackages,
    getConcreteClasses,
    findClass: (qualifiedName) => {
      const mr = getModelRegistry();
      if (!mr) return null;
      const classInfo = mr.findClass(qualifiedName);
      if (!classInfo) return null;
      const pkg = allPackages.value.find((p) => p.nsURI === classInfo.packageInfo.nsURI);
      if (!pkg) return null;
      return {
        qualifiedName: classInfo.qualifiedName,
        name: classInfo.name,
        eClass: classInfo.eClass,
        packageInfo: pkg,
        isAbstract: classInfo.isAbstract,
        isInterface: classInfo.isInterface
      };
    },
    // Model Browser tree nodes (lazy computed to handle late loading)
    modelTreeNodes: computed(() => getModelRegistry()?.treeNodes?.value ?? []),
    // Package management
    unregisterPackage: (nsURI) => getModelRegistry()?.unregisterPackage(nsURI),
    // Root object management
    addRootObject: (obj) => instanceTree.addRootObject(obj),
    getAllObjectsOfType: (eClass) => instanceTree.getAllObjectsOfType(eClass),
    // Dirty state — true if any managed resource has unsaved changes
    dirty: computed(() => {
      instanceTree.dirtyVersion.value;
      return instanceTree.resources.value.some((r) => !!r.isModified?.());
    }),
    // Mark the active resource as dirty (properties panel notifies edits)
    markDirty: () => {
      const r = instanceTree.activeResource.value;
      if (r) instanceTree.markResourceDirty(r);
    },
    // ── Resource management ──────────────────────────────────────────────
    resources: computed(() => {
      instanceTree.dirtyVersion.value;
      const activeRaw = instanceTree.activeResource.value ? toRaw(instanceTree.activeResource.value) : null;
      return instanceTree.resources.value.map((r) => {
        const raw = toRaw(r);
        const uri = raw.getURI?.()?.toString?.() || "";
        return {
          resource: raw,
          name: (uri.split(/[\\/]/).pop() || "resource").replace(/\.[^.]+$/, "") || "resource",
          uri,
          dirty: !!raw.isModified?.(),
          isActive: raw === activeRaw
        };
      });
    }),
    activeResource: instanceTree.activeResource,
    setActiveResource: (res) => instanceTree.setActiveResource(res),
    createResource: (name, folder) => instanceTree.createResource(name, folder),
    renameResource: (res, newName) => instanceTree.renameResource(res, newName),
    deleteResource: (res) => instanceTree.deleteResource(res),
    moveToResource: (obj, target) => instanceTree.moveToResource(obj, target),
    moveObjectBeside: (dragged, target, after) => instanceTree.moveObjectBeside(dragged, target, after),
    canMoveBeside: (dragged, target) => instanceTree.canMoveBeside(dragged, target),
    canDropInto: (dragged, targetParent) => instanceTree.canDropInto(dragged, targetParent),
    moveInto: (dragged, targetParent, ref2) => instanceTree.moveInto(dragged, targetParent, ref2),
    copyToClipboard: (element) => instanceTree.copyToClipboard(element),
    cutToClipboard: (element) => instanceTree.cutToClipboard(element),
    hasClipboardContent: instanceTree.hasClipboardContent,
    canPasteInto: (target) => instanceTree.canPasteInto(target),
    pasteInto: (target, ref2) => instanceTree.pasteInto(target, ref2),
    canPasteIntoResource: (target) => instanceTree.canPasteIntoResource(target),
    pasteIntoResource: (target) => instanceTree.pasteIntoResource(target),
    isResourceDirty: (res) => instanceTree.isResourceDirty(res),
    saveResource: async (res) => {
      const content = await instanceTree.serializeResource(res);
      const uri = toRaw(res).getURI?.()?.toString?.() || "";
      return { filename: uri.split(/[\\/]/).pop() || "instance.xmi", content };
    },
    saveAll: async () => {
      const out = [];
      for (const r of instanceTree.resources.value) {
        const raw = toRaw(r);
        const content = await instanceTree.serializeResource(raw);
        const uri = raw.getURI?.()?.toString?.() || "";
        out.push({ filename: uri.split(/[\\/]/).pop() || "instance.xmi", content });
      }
      return out;
    },
    // Modellversion — wird von triggerUpdate hochgezogen. Die
    // Properties-Ansicht liest sie, um nach einer Aenderung am Modell neu zu
    // lesen (#148); ohne sie blieb dort der alte Stand stehen.
    version: instanceTree.version,
    // Trigger update
    triggerUpdate: () => instanceTree.triggerUpdate()
  };
}

const dokumente = /* @__PURE__ */ new Map();
let watcher = null;
const followed = /* @__PURE__ */ new Map();
const holders = /* @__PURE__ */ new Map();
function hold(resource) {
  const n = holders.get(resource) ?? 0;
  holders.set(resource, n + 1);
  if (n === 0) watcher?.attach(resource);
}
function release(resource) {
  const n = holders.get(resource) ?? 0;
  if (n <= 1) {
    holders.delete(resource);
    watcher?.detach(resource);
  } else holders.set(resource, n - 1);
}
function follow(tabId, dokument) {
  if (followed.has(tabId)) return;
  const resources = /* @__PURE__ */ new Set();
  const stop = watch(
    () => [...dokument.resources.value],
    (now) => {
      const raw = now.map((r) => toRaw(r));
      for (const resource of raw) {
        if (!resources.has(resource)) {
          resources.add(resource);
          hold(resource);
        }
      }
      for (const resource of [...resources]) {
        if (!raw.includes(resource)) {
          resources.delete(resource);
          release(resource);
        }
      }
    },
    { immediate: true, flush: "sync" }
  );
  followed.set(tabId, { resources, stop });
}
function unfollow(tabId) {
  const entry = followed.get(tabId);
  if (!entry) return;
  entry.stop();
  followed.delete(tabId);
  for (const resource of entry.resources) release(resource);
}
function setDocumentResourceWatcher(next) {
  for (const tabId of [...followed.keys()]) unfollow(tabId);
  watcher = next;
  for (const [tabId, dokument] of dokumente) follow(tabId, dokument);
}
function instanzTabIdFuer(filePath) {
  return `instance:${filePath}`;
}
function viewScopeOf(tabId) {
  const colon = tabId.indexOf(":");
  return colon > 0 ? tabId.slice(0, colon) : DEFAULT_VIEW_SCOPE;
}
function instanzTabDokument(tabId) {
  let dokument = dokumente.get(tabId);
  if (!dokument) {
    const resources = ref([]);
    const activeResource = ref(null);
    dokument = {
      resources,
      activeResource,
      instance: useInstanceTree(resources, activeResource, viewScopeOf(tabId)),
      isLoading: ref(false),
      loadingName: ref("")
    };
    dokumente.set(tabId, dokument);
    follow(tabId, dokument);
  }
  return dokument;
}
function sharesModel(tabId) {
  const editor = viewScopeOf(tabId);
  return editor === "cwm" || editor.startsWith("cwm-");
}
function pathOf(tabId) {
  return tabId.slice(tabId.indexOf(":") + 1);
}
function geteiltesModellUebernehmen(tabId) {
  if (!sharesModel(tabId)) return false;
  const own = dokumente.get(tabId);
  if (own?.resources.value.length) return true;
  const path = pathOf(tabId);
  for (const [id, other] of dokumente) {
    if (id === tabId || !sharesModel(id) || pathOf(id) !== path || !other.resources.value.length) continue;
    const dokument = instanzTabDokument(tabId);
    dokument.instance.setResources(other.resources.value.map((r) => toRaw(r)));
    const active = other.activeResource.value;
    if (active) dokument.instance.setActiveResource(toRaw(active));
    dokument.instance.triggerUpdate();
    return true;
  }
  return false;
}
setResourceHeldElsewhere((resource, owner) => {
  for (const d of dokumente.values()) {
    if (d.resources !== owner && d.resources.value.some((r) => toRaw(r) === resource)) return true;
  }
  return false;
});
function instanzTabIstGeladen(tabId) {
  return (dokumente.get(tabId)?.resources.value.length ?? 0) > 0;
}
function instanzTabGeschlossen(tabId) {
  unfollow(tabId);
  dokumente.delete(tabId);
}
function offeneInstanzTabIds() {
  return [...dokumente.keys()];
}

const PRIME_ICONS = [
  // Common
  { name: "star", label: "Star", category: "common", keywords: ["favorite", "rating", "important"] },
  { name: "star-fill", label: "Star Fill", category: "common", keywords: ["favorite", "rating"] },
  { name: "heart", label: "Heart", category: "common", keywords: ["love", "like", "favorite"] },
  { name: "heart-fill", label: "Heart Fill", category: "common", keywords: ["love", "like"] },
  { name: "bookmark", label: "Bookmark", category: "common", keywords: ["save", "mark"] },
  { name: "bookmark-fill", label: "Bookmark Fill", category: "common", keywords: ["save", "mark"] },
  { name: "tag", label: "Tag", category: "common", keywords: ["label", "category"] },
  { name: "tags", label: "Tags", category: "common", keywords: ["labels", "categories"] },
  { name: "flag", label: "Flag", category: "common", keywords: ["mark", "report"] },
  { name: "flag-fill", label: "Flag Fill", category: "common", keywords: ["mark", "report"] },
  { name: "filter", label: "Filter", category: "common", keywords: ["funnel", "sort"] },
  { name: "filter-fill", label: "Filter Fill", category: "common", keywords: ["funnel", "sort"] },
  { name: "filter-slash", label: "Filter Slash", category: "common", keywords: ["clear", "remove"] },
  { name: "eye", label: "Eye", category: "common", keywords: ["view", "visible", "show"] },
  { name: "eye-slash", label: "Eye Slash", category: "common", keywords: ["hide", "invisible"] },
  { name: "verified", label: "Verified", category: "common", keywords: ["check", "approved"] },
  // Shapes
  { name: "circle", label: "Circle", category: "shapes", keywords: ["dot", "point"] },
  { name: "circle-fill", label: "Circle Fill", category: "shapes", keywords: ["dot", "point"] },
  { name: "check-circle", label: "Check Circle", category: "shapes", keywords: ["success", "done"] },
  { name: "times-circle", label: "Times Circle", category: "shapes", keywords: ["error", "close"] },
  { name: "info-circle", label: "Info Circle", category: "shapes", keywords: ["information", "help"] },
  { name: "exclamation-circle", label: "Exclamation Circle", category: "shapes", keywords: ["warning", "alert"] },
  { name: "question-circle", label: "Question Circle", category: "shapes", keywords: ["help", "faq"] },
  { name: "minus-circle", label: "Minus Circle", category: "shapes", keywords: ["remove", "subtract"] },
  { name: "plus-circle", label: "Plus Circle", category: "shapes", keywords: ["add", "new"] },
  { name: "stop-circle", label: "Stop Circle", category: "shapes", keywords: ["halt", "block"] },
  { name: "exclamation-triangle", label: "Exclamation Triangle", category: "shapes", keywords: ["warning", "caution"] },
  // Navigation
  { name: "home", label: "Home", category: "navigation", keywords: ["house", "main", "start"] },
  { name: "arrow-up", label: "Arrow Up", category: "navigation", keywords: ["up", "top"] },
  { name: "arrow-down", label: "Arrow Down", category: "navigation", keywords: ["down", "bottom"] },
  { name: "arrow-left", label: "Arrow Left", category: "navigation", keywords: ["back", "previous"] },
  { name: "arrow-right", label: "Arrow Right", category: "navigation", keywords: ["forward", "next"] },
  { name: "arrow-up-right", label: "Arrow Up Right", category: "navigation", keywords: ["diagonal"] },
  { name: "arrow-down-left", label: "Arrow Down Left", category: "navigation", keywords: ["diagonal"] },
  { name: "arrows-h", label: "Arrows H", category: "navigation", keywords: ["horizontal", "resize"] },
  { name: "arrows-v", label: "Arrows V", category: "navigation", keywords: ["vertical", "resize"] },
  { name: "arrows-alt", label: "Arrows Alt", category: "navigation", keywords: ["move", "drag"] },
  { name: "angle-up", label: "Angle Up", category: "navigation", keywords: ["chevron", "expand"] },
  { name: "angle-down", label: "Angle Down", category: "navigation", keywords: ["chevron", "collapse"] },
  { name: "angle-left", label: "Angle Left", category: "navigation", keywords: ["chevron", "back"] },
  { name: "angle-right", label: "Angle Right", category: "navigation", keywords: ["chevron", "forward"] },
  { name: "angle-double-up", label: "Angle Double Up", category: "navigation", keywords: ["expand", "top"] },
  { name: "angle-double-down", label: "Angle Double Down", category: "navigation", keywords: ["collapse", "bottom"] },
  { name: "angle-double-left", label: "Angle Double Left", category: "navigation", keywords: ["first", "start"] },
  { name: "angle-double-right", label: "Angle Double Right", category: "navigation", keywords: ["last", "end"] },
  { name: "chevron-up", label: "Chevron Up", category: "navigation", keywords: ["expand"] },
  { name: "chevron-down", label: "Chevron Down", category: "navigation", keywords: ["collapse"] },
  { name: "chevron-left", label: "Chevron Left", category: "navigation", keywords: ["back"] },
  { name: "chevron-right", label: "Chevron Right", category: "navigation", keywords: ["forward"] },
  { name: "map", label: "Map", category: "navigation", keywords: ["location", "geography"] },
  { name: "map-marker", label: "Map Marker", category: "navigation", keywords: ["location", "pin"] },
  { name: "globe", label: "Globe", category: "navigation", keywords: ["world", "earth", "web"] },
  { name: "compass", label: "Compass", category: "navigation", keywords: ["direction", "navigation"] },
  { name: "directions", label: "Directions", category: "navigation", keywords: ["route", "path"] },
  { name: "directions-alt", label: "Directions Alt", category: "navigation", keywords: ["route", "path"] },
  { name: "sort", label: "Sort", category: "navigation", keywords: ["order", "arrange"] },
  { name: "sort-alt", label: "Sort Alt", category: "navigation", keywords: ["order", "arrange"] },
  { name: "sort-alpha-down", label: "Sort Alpha Down", category: "navigation", keywords: ["alphabetical"] },
  { name: "sort-alpha-up", label: "Sort Alpha Up", category: "navigation", keywords: ["alphabetical"] },
  { name: "sort-amount-down", label: "Sort Amount Down", category: "navigation", keywords: ["numeric"] },
  { name: "sort-amount-up", label: "Sort Amount Up", category: "navigation", keywords: ["numeric"] },
  { name: "sort-numeric-down", label: "Sort Numeric Down", category: "navigation", keywords: ["numeric"] },
  { name: "sort-numeric-up", label: "Sort Numeric Up", category: "navigation", keywords: ["numeric"] },
  // People
  { name: "user", label: "User", category: "people", keywords: ["person", "account", "profile"] },
  { name: "users", label: "Users", category: "people", keywords: ["people", "group", "team"] },
  { name: "user-plus", label: "User Plus", category: "people", keywords: ["add", "new user"] },
  { name: "user-minus", label: "User Minus", category: "people", keywords: ["remove", "delete user"] },
  { name: "user-edit", label: "User Edit", category: "people", keywords: ["modify", "update"] },
  { name: "id-card", label: "ID Card", category: "people", keywords: ["identity", "profile"] },
  // Objects
  { name: "box", label: "Box", category: "objects", keywords: ["package", "product", "container"] },
  { name: "building", label: "Building", category: "objects", keywords: ["company", "office", "business"] },
  { name: "briefcase", label: "Briefcase", category: "objects", keywords: ["work", "business", "job"] },
  { name: "car", label: "Car", category: "objects", keywords: ["vehicle", "transport", "auto"] },
  { name: "truck", label: "Truck", category: "objects", keywords: ["delivery", "shipping", "transport"] },
  { name: "gift", label: "Gift", category: "objects", keywords: ["present", "reward", "bonus"] },
  { name: "wallet", label: "Wallet", category: "objects", keywords: ["money", "payment", "finance"] },
  { name: "credit-card", label: "Credit Card", category: "objects", keywords: ["payment", "money", "bank"] },
  { name: "money-bill", label: "Money Bill", category: "objects", keywords: ["cash", "payment", "finance"] },
  { name: "shopping-cart", label: "Shopping Cart", category: "objects", keywords: ["cart", "buy", "store"] },
  { name: "shopping-bag", label: "Shopping Bag", category: "objects", keywords: ["bag", "buy", "store"] },
  { name: "ticket", label: "Ticket", category: "objects", keywords: ["coupon", "voucher", "pass"] },
  { name: "receipt", label: "Receipt", category: "objects", keywords: ["invoice", "bill", "document"] },
  { name: "warehouse", label: "Warehouse", category: "objects", keywords: ["storage", "inventory", "stock"] },
  { name: "key", label: "Key", category: "objects", keywords: ["security", "access", "password"] },
  { name: "lock", label: "Lock", category: "objects", keywords: ["security", "private", "protected"] },
  { name: "lock-open", label: "Lock Open", category: "objects", keywords: ["unlock", "open", "accessible"] },
  { name: "shield", label: "Shield", category: "objects", keywords: ["security", "protection", "safe"] },
  { name: "crown", label: "Crown", category: "objects", keywords: ["king", "premium", "vip"] },
  { name: "trophy", label: "Trophy", category: "objects", keywords: ["award", "winner", "achievement"] },
  { name: "hammer", label: "Hammer", category: "objects", keywords: ["tool", "build", "construct"] },
  { name: "wrench", label: "Wrench", category: "objects", keywords: ["tool", "settings", "repair"] },
  { name: "palette", label: "Palette", category: "objects", keywords: ["color", "design", "art"] },
  { name: "eraser", label: "Eraser", category: "objects", keywords: ["delete", "remove", "clear"] },
  { name: "book", label: "Book", category: "objects", keywords: ["read", "library", "documentation"] },
  { name: "calculator", label: "Calculator", category: "objects", keywords: ["math", "compute", "numbers"] },
  { name: "bullseye", label: "Bullseye", category: "objects", keywords: ["target", "goal", "aim"] },
  { name: "lightbulb", label: "Lightbulb", category: "objects", keywords: ["idea", "tip", "hint"] },
  { name: "hourglass", label: "Hourglass", category: "objects", keywords: ["time", "wait", "loading"] },
  // Files
  { name: "file", label: "File", category: "files", keywords: ["document", "page"] },
  { name: "file-edit", label: "File Edit", category: "files", keywords: ["document", "modify"] },
  { name: "file-pdf", label: "File PDF", category: "files", keywords: ["document", "pdf"] },
  { name: "file-excel", label: "File Excel", category: "files", keywords: ["spreadsheet", "xls"] },
  { name: "file-word", label: "File Word", category: "files", keywords: ["document", "doc"] },
  { name: "file-export", label: "File Export", category: "files", keywords: ["export", "download"] },
  { name: "file-import", label: "File Import", category: "files", keywords: ["import", "upload"] },
  { name: "folder", label: "Folder", category: "files", keywords: ["directory", "container"] },
  { name: "folder-open", label: "Folder Open", category: "files", keywords: ["directory", "browse"] },
  { name: "inbox", label: "Inbox", category: "files", keywords: ["mail", "messages"] },
  { name: "paperclip", label: "Paperclip", category: "files", keywords: ["attachment", "attach"] },
  { name: "image", label: "Image", category: "files", keywords: ["picture", "photo", "gallery"] },
  { name: "images", label: "Images", category: "files", keywords: ["pictures", "photos", "gallery"] },
  { name: "video", label: "Video", category: "files", keywords: ["movie", "film", "media"] },
  { name: "camera", label: "Camera", category: "files", keywords: ["photo", "picture", "capture"] },
  // Data
  { name: "list", label: "List", category: "data", keywords: ["items", "menu", "lines"] },
  { name: "table", label: "Table", category: "data", keywords: ["grid", "spreadsheet", "data"] },
  { name: "th-large", label: "Th Large", category: "data", keywords: ["grid", "tiles", "cards"] },
  { name: "database", label: "Database", category: "data", keywords: ["storage", "data", "sql"] },
  { name: "server", label: "Server", category: "data", keywords: ["computer", "host", "machine"] },
  { name: "chart-bar", label: "Chart Bar", category: "data", keywords: ["graph", "statistics", "analytics"] },
  { name: "chart-line", label: "Chart Line", category: "data", keywords: ["graph", "trend", "analytics"] },
  { name: "chart-pie", label: "Chart Pie", category: "data", keywords: ["graph", "percentage", "analytics"] },
  { name: "percentage", label: "Percentage", category: "data", keywords: ["percent", "ratio", "number"] },
  { name: "hashtag", label: "Hashtag", category: "data", keywords: ["number", "tag", "topic"] },
  { name: "at", label: "At", category: "data", keywords: ["email", "mention", "address"] },
  { name: "objects-column", label: "Objects Column", category: "data", keywords: ["layout", "columns"] },
  // Communication
  { name: "envelope", label: "Envelope", category: "communication", keywords: ["email", "mail", "message"] },
  { name: "send", label: "Send", category: "communication", keywords: ["email", "submit", "dispatch"] },
  { name: "phone", label: "Phone", category: "communication", keywords: ["call", "contact", "telephone"] },
  { name: "mobile", label: "Mobile", category: "communication", keywords: ["phone", "smartphone", "cell"] },
  { name: "comment", label: "Comment", category: "communication", keywords: ["message", "chat", "feedback"] },
  { name: "comments", label: "Comments", category: "communication", keywords: ["messages", "chat", "discussion"] },
  { name: "bell", label: "Bell", category: "communication", keywords: ["notification", "alert", "alarm"] },
  { name: "megaphone", label: "Megaphone", category: "communication", keywords: ["announce", "broadcast", "speaker"] },
  { name: "discord", label: "Discord", category: "communication", keywords: ["chat", "social"] },
  { name: "slack", label: "Slack", category: "communication", keywords: ["chat", "social"] },
  { name: "whatsapp", label: "WhatsApp", category: "communication", keywords: ["chat", "social"] },
  { name: "telegram", label: "Telegram", category: "communication", keywords: ["chat", "social"] },
  // Technology
  { name: "cog", label: "Cog", category: "technology", keywords: ["settings", "config", "gear"] },
  { name: "sliders-h", label: "Sliders H", category: "technology", keywords: ["settings", "adjust", "controls"] },
  { name: "sliders-v", label: "Sliders V", category: "technology", keywords: ["settings", "adjust", "controls"] },
  { name: "code", label: "Code", category: "technology", keywords: ["programming", "development", "html"] },
  { name: "desktop", label: "Desktop", category: "technology", keywords: ["computer", "monitor", "screen"] },
  { name: "tablet", label: "Tablet", category: "technology", keywords: ["device", "ipad", "screen"] },
  { name: "wifi", label: "Wifi", category: "technology", keywords: ["wireless", "internet", "network"] },
  { name: "bluetooth", label: "Bluetooth", category: "technology", keywords: ["wireless", "connect"] },
  { name: "microchip", label: "Microchip", category: "technology", keywords: ["cpu", "processor", "chip"] },
  { name: "qrcode", label: "QR Code", category: "technology", keywords: ["scan", "barcode"] },
  { name: "sitemap", label: "Sitemap", category: "technology", keywords: ["structure", "hierarchy", "tree"] },
  { name: "share-alt", label: "Share Alt", category: "technology", keywords: ["share", "connect", "network"] },
  { name: "link", label: "Link", category: "technology", keywords: ["chain", "url", "connection"] },
  { name: "external-link", label: "External Link", category: "technology", keywords: ["open", "new window"] },
  { name: "cloud", label: "Cloud", category: "technology", keywords: ["storage", "upload", "online"] },
  { name: "cloud-upload", label: "Cloud Upload", category: "technology", keywords: ["upload", "save"] },
  { name: "cloud-download", label: "Cloud Download", category: "technology", keywords: ["download", "get"] },
  { name: "github", label: "GitHub", category: "technology", keywords: ["git", "repository", "code"] },
  { name: "google", label: "Google", category: "technology", keywords: ["search", "social"] },
  { name: "microsoft", label: "Microsoft", category: "technology", keywords: ["windows", "office"] },
  { name: "apple", label: "Apple", category: "technology", keywords: ["mac", "ios"] },
  { name: "android", label: "Android", category: "technology", keywords: ["mobile", "phone"] },
  { name: "language", label: "Language", category: "technology", keywords: ["translate", "i18n", "localization"] },
  // Actions
  { name: "plus", label: "Plus", category: "actions", keywords: ["add", "new", "create"] },
  { name: "minus", label: "Minus", category: "actions", keywords: ["remove", "subtract", "delete"] },
  { name: "check", label: "Check", category: "actions", keywords: ["done", "confirm", "approve"] },
  { name: "times", label: "Times", category: "actions", keywords: ["close", "cancel", "remove"] },
  { name: "search", label: "Search", category: "actions", keywords: ["find", "lookup", "magnify"] },
  { name: "search-plus", label: "Search Plus", category: "actions", keywords: ["zoom in", "magnify"] },
  { name: "search-minus", label: "Search Minus", category: "actions", keywords: ["zoom out"] },
  { name: "pencil", label: "Pencil", category: "actions", keywords: ["edit", "write", "modify"] },
  { name: "trash", label: "Trash", category: "actions", keywords: ["delete", "remove", "bin"] },
  { name: "copy", label: "Copy", category: "actions", keywords: ["duplicate", "clone"] },
  { name: "clone", label: "Clone", category: "actions", keywords: ["duplicate", "copy"] },
  { name: "sync", label: "Sync", category: "actions", keywords: ["refresh", "update", "synchronize"] },
  { name: "refresh", label: "Refresh", category: "actions", keywords: ["reload", "update"] },
  { name: "undo", label: "Undo", category: "actions", keywords: ["revert", "back", "rollback"] },
  { name: "replay", label: "Replay", category: "actions", keywords: ["repeat", "redo", "again"] },
  { name: "download", label: "Download", category: "actions", keywords: ["save", "get", "export"] },
  { name: "upload", label: "Upload", category: "actions", keywords: ["send", "import"] },
  { name: "print", label: "Print", category: "actions", keywords: ["printer", "output"] },
  { name: "save", label: "Save", category: "actions", keywords: ["floppy", "store"] },
  { name: "expand", label: "Expand", category: "actions", keywords: ["fullscreen", "maximize"] },
  { name: "compress", label: "Compress", category: "actions", keywords: ["minimize", "shrink"] },
  { name: "eject", label: "Eject", category: "actions", keywords: ["remove", "output"] },
  { name: "ban", label: "Ban", category: "actions", keywords: ["block", "forbidden", "disable"] },
  { name: "power-off", label: "Power Off", category: "actions", keywords: ["shutdown", "turn off"] },
  { name: "sign-in", label: "Sign In", category: "actions", keywords: ["login", "enter"] },
  { name: "sign-out", label: "Sign Out", category: "actions", keywords: ["logout", "exit"] },
  // Media
  { name: "play", label: "Play", category: "media", keywords: ["start", "begin", "video"] },
  { name: "pause", label: "Pause", category: "media", keywords: ["stop", "hold"] },
  { name: "stop", label: "Stop", category: "media", keywords: ["end", "halt"] },
  { name: "forward", label: "Forward", category: "media", keywords: ["next", "skip"] },
  { name: "backward", label: "Backward", category: "media", keywords: ["previous", "rewind"] },
  { name: "step-forward", label: "Step Forward", category: "media", keywords: ["next", "skip"] },
  { name: "step-backward", label: "Step Backward", category: "media", keywords: ["previous"] },
  { name: "fast-forward", label: "Fast Forward", category: "media", keywords: ["skip", "speed"] },
  { name: "fast-backward", label: "Fast Backward", category: "media", keywords: ["rewind", "speed"] },
  { name: "volume-up", label: "Volume Up", category: "media", keywords: ["sound", "audio", "loud"] },
  { name: "volume-down", label: "Volume Down", category: "media", keywords: ["sound", "audio", "quiet"] },
  { name: "volume-off", label: "Volume Off", category: "media", keywords: ["mute", "silent"] },
  { name: "microphone", label: "Microphone", category: "media", keywords: ["audio", "record", "voice"] },
  { name: "microphone-slash", label: "Microphone Slash", category: "media", keywords: ["mute"] },
  { name: "headphones", label: "Headphones", category: "media", keywords: ["audio", "listen", "music"] },
  { name: "wave-pulse", label: "Wave Pulse", category: "media", keywords: ["audio", "sound", "waveform"] },
  // Time
  { name: "calendar", label: "Calendar", category: "time", keywords: ["date", "schedule", "event"] },
  { name: "calendar-plus", label: "Calendar Plus", category: "time", keywords: ["add event", "schedule"] },
  { name: "calendar-minus", label: "Calendar Minus", category: "time", keywords: ["remove event"] },
  { name: "calendar-times", label: "Calendar Times", category: "time", keywords: ["cancel event"] },
  { name: "clock", label: "Clock", category: "time", keywords: ["time", "watch", "schedule"] },
  { name: "history", label: "History", category: "time", keywords: ["past", "log", "activity"] },
  { name: "stopwatch", label: "Stopwatch", category: "time", keywords: ["timer", "speed", "measure"] },
  // Weather
  { name: "sun", label: "Sun", category: "weather", keywords: ["day", "bright", "light mode"] },
  { name: "moon", label: "Moon", category: "weather", keywords: ["night", "dark mode"] },
  { name: "bolt", label: "Bolt", category: "weather", keywords: ["lightning", "power", "electric"] },
  { name: "sparkles", label: "Sparkles", category: "weather", keywords: ["magic", "new", "ai"] },
  // Social
  { name: "thumbs-up", label: "Thumbs Up", category: "social", keywords: ["like", "approve", "good"] },
  { name: "thumbs-down", label: "Thumbs Down", category: "social", keywords: ["dislike", "bad"] },
  { name: "facebook", label: "Facebook", category: "social", keywords: ["social", "network"] },
  { name: "twitter", label: "Twitter", category: "social", keywords: ["social", "network"] },
  { name: "instagram", label: "Instagram", category: "social", keywords: ["social", "network", "photo"] },
  { name: "linkedin", label: "LinkedIn", category: "social", keywords: ["social", "network", "professional"] },
  { name: "youtube", label: "YouTube", category: "social", keywords: ["video", "social"] },
  { name: "vimeo", label: "Vimeo", category: "social", keywords: ["video", "social"] },
  { name: "twitch", label: "Twitch", category: "social", keywords: ["streaming", "gaming"] },
  { name: "reddit", label: "Reddit", category: "social", keywords: ["social", "forum"] },
  { name: "pinterest", label: "Pinterest", category: "social", keywords: ["social", "images"] },
  { name: "tiktok", label: "TikTok", category: "social", keywords: ["social", "video"] },
  // UI
  { name: "bars", label: "Bars", category: "ui", keywords: ["menu", "hamburger", "navigation"] },
  { name: "ellipsis-h", label: "Ellipsis H", category: "ui", keywords: ["more", "options", "menu"] },
  { name: "ellipsis-v", label: "Ellipsis V", category: "ui", keywords: ["more", "options", "menu"] },
  { name: "grip-vertical", label: "Grip Vertical", category: "ui", keywords: ["drag", "handle", "move"] },
  { name: "window-maximize", label: "Window Maximize", category: "ui", keywords: ["fullscreen", "expand"] },
  { name: "window-minimize", label: "Window Minimize", category: "ui", keywords: ["collapse", "shrink"] },
  { name: "spinner", label: "Spinner", category: "ui", keywords: ["loading", "wait"] },
  { name: "spin", label: "Spin", category: "ui", keywords: ["loading", "rotate"] }
];
function getUniqueCategories() {
  const categories = /* @__PURE__ */ new Set();
  for (const icon of PRIME_ICONS) {
    categories.add(icon.category);
  }
  return Array.from(categories).sort();
}
class PrimeIconsProvider {
  id = "primeicons";
  name = "PrimeIcons";
  version = "7.0";
  categories = getUniqueCategories();
  getIcons() {
    return PRIME_ICONS;
  }
  getCategories() {
    return this.categories;
  }
  getIconsByCategory(category) {
    return PRIME_ICONS.filter((icon) => icon.category === category);
  }
  searchIcons(query) {
    const q = query.toLowerCase().trim();
    if (!q) return PRIME_ICONS;
    return PRIME_ICONS.filter((icon) => {
      if (icon.name.toLowerCase().includes(q)) return true;
      if (icon.label.toLowerCase().includes(q)) return true;
      if (icon.keywords?.some((kw) => kw.toLowerCase().includes(q))) return true;
      if (icon.category.toLowerCase().includes(q)) return true;
      return false;
    });
  }
  resolveIconClass(iconName, _variant) {
    return `pi pi-${iconName}`;
  }
  isLoaded() {
    return true;
  }
}

const CUSTOM_ICONS_PROVIDER_ID = "custom-icons";
class CustomIconProvider {
  id = CUSTOM_ICONS_PROVIDER_ID;
  name = "Eigene Icons";
  _icons;
  _loaded = true;
  constructor(icons) {
    this._icons = icons;
  }
  getIcons() {
    return this._icons.value.map((e) => this._toDefinition(e));
  }
  getCategories() {
    const cats = new Set(this._icons.value.map((e) => e.category || "custom"));
    return Array.from(cats);
  }
  getIconsByCategory(category) {
    return this._icons.value.filter((e) => (e.category || "custom") === category).map((e) => this._toDefinition(e));
  }
  searchIcons(query) {
    const q = query.toLowerCase();
    return this._icons.value.filter((e) => {
      return e.id.toLowerCase().includes(q) || e.label.toLowerCase().includes(q) || (e.keywords || "").toLowerCase().includes(q);
    }).map((e) => this._toDefinition(e));
  }
  resolveIconClass(_iconName, _variant) {
    return `custom-icon custom-icon--${_iconName}`;
  }
  isLoaded() {
    return this._loaded;
  }
  _toDefinition(e) {
    return {
      name: e.id,
      label: e.label || e.id,
      category: e.category || "custom",
      keywords: e.keywords ? e.keywords.split(" ").filter(Boolean) : []
    };
  }
  /**
   * Get the dataUrl for a given icon id (for rendering in the picker)
   */
  getDataUrl(iconId) {
    return this._icons.value.find((e) => e.id === iconId)?.dataUrl;
  }
}

const OCL_SOURCE = "http://www.eclipse.org/emf/2002/Ecore/OCL";
const GENMODEL_SOURCE = "http://www.eclipse.org/emf/2002/GenModel";
const FOR_ALL = /^\s*self\.(\w+)->forAll\(\s*\w+\s*\|([\s\S]*)\)\s*$/;
const KIND_OF = /oclIsKindOf\(\s*(?:\w+::)*(\w+)\s*\)/g;
function detailsOf(element, source) {
  const annotation = element?.getEAnnotation?.(source);
  const details = annotation?.getDetails?.();
  if (!details) return /* @__PURE__ */ new Map();
  if (typeof details.toMap === "function") return details.toMap();
  if (details instanceof Map) return details;
  const out = /* @__PURE__ */ new Map();
  for (const entry of Array.from(details)) {
    const key = entry?.getKey?.() ?? entry?.key;
    const value = entry?.getValue?.() ?? entry?.value;
    if (key != null) out.set(String(key), String(value ?? ""));
  }
  return out;
}
function intendedChildClassNames(container, featureName) {
  if (!container) return null;
  const classes = [container, ...Array.from(container.getEAllSuperTypes?.() ?? [])];
  let names = null;
  for (const c of classes) {
    for (const body of detailsOf(c, OCL_SOURCE).values()) {
      const m = FOR_ALL.exec(body);
      if (!m || m[1] !== featureName) continue;
      names ??= /* @__PURE__ */ new Set();
      for (const k of m[2].matchAll(KIND_OF)) names.add(k[1]);
    }
  }
  return names?.size ? names : null;
}
function isOfNamedKind(eClass, names) {
  if (names.has(String(eClass.getName?.()))) return true;
  return Array.from(eClass.getEAllSuperTypes?.() ?? []).some((s) => names.has(String(s.getName?.())));
}
function captionOf(eClass) {
  return detailsOf(eClass, GENMODEL_SOURCE).get("caption.de") || null;
}
function documentationOf(eClass) {
  return detailsOf(eClass, GENMODEL_SOURCE).get("documentation") || null;
}

const _hoisted_1$7 = {
  class: "klassenauswahl",
  "data-testid": "InstanceTree.AddChild"
};
const _hoisted_2$7 = { class: "klassenauswahl__ziel" };
const _hoisted_3$6 = { class: "klassenauswahl__rumpf" };
const _hoisted_4$6 = {
  key: 0,
  class: "klassenauswahl__felder",
  "aria-label": "Feld"
};
const _hoisted_5$6 = ["data-testid", "onClick"];
const _hoisted_6$6 = { class: "klassenauswahl__anzahl" };
const _hoisted_7$5 = { class: "klassenauswahl__liste" };
const _hoisted_8$5 = ["data-testid", "title", "onClick"];
const _hoisted_9$5 = { class: "klassenauswahl__modell" };
const _hoisted_10$5 = {
  key: 0,
  class: "klassenauswahl__marke"
};
const _hoisted_11$5 = { class: "klassenauswahl__anzahl" };
const _hoisted_12$5 = ["title", "data-testid", "onClick"];
const _hoisted_13$5 = { class: "klassenauswahl__name" };
const _hoisted_14$5 = {
  key: 0,
  class: "klassenauswahl__klasse"
};
const _hoisted_15$5 = { class: "klassenauswahl__paket" };
const _hoisted_16$5 = {
  key: 0,
  class: "klassenauswahl__leer"
};
const _hoisted_17$5 = { class: "klassenauswahl__fuss" };
const _hoisted_18$5 = { class: "klassenauswahl__legende" };
const _hoisted_19$4 = { class: "klassenauswahl__zaehler" };
const INTENDED_GROUP = "@intended";
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "AddChildDialog",
  props: {
    visible: { type: Boolean },
    options: {},
    start: {},
    target: {}
  },
  emits: ["update:visible", "choose"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const field = ref(null);
    const query = ref("");
    const search = ref("");
    const openModels = ref(/* @__PURE__ */ new Set());
    let timer = null;
    watch(query, (value) => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        search.value = value.trim().toLowerCase();
      }, 120);
    });
    watch(() => [props.visible, props.options], ([visible]) => {
      if (!visible) return;
      query.value = "";
      search.value = "";
      if (props.start) chooseField(props.start);
    }, { immediate: true });
    function chooseField(r) {
      field.value = r;
      const option = props.options.find((o) => o.ref === r);
      openModels.value = option?.intended.size ? /* @__PURE__ */ new Set([INTENDED_GROUP]) : new Set((option?.classes ?? []).filter((i) => i.preferred).map((i) => i.model));
    }
    function toggleModel(model) {
      const next = new Set(openModels.value);
      if (next.has(model)) next.delete(model);
      else next.add(model);
      openModels.value = next;
    }
    function matches(info) {
      return !search.value || info.haystack.includes(search.value);
    }
    const hitsPerField = computed(() => new Map(props.options.map((o) => [o.ref, o.classes.filter(matches).length])));
    const groups = computed(() => {
      const option = props.options.find((o) => o.ref === field.value);
      if (!option) return [];
      const byTitle = (a, b) => a.title.localeCompare(b.title, "de");
      const intended = [];
      const models = /* @__PURE__ */ new Map();
      for (const info of option.classes) {
        if (!matches(info)) continue;
        if (option.intended.has(info.eClass)) {
          intended.push(info);
          continue;
        }
        const list = models.get(info.model) ?? [];
        list.push(info);
        models.set(info.model, list);
      }
      const byModel = [...models.entries()].map(([model, classes]) => ({ model, title: model, classes: classes.sort(byTitle), preferred: classes.some((i) => i.preferred), intended: false })).sort((a, b) => Number(b.preferred) - Number(a.preferred) || a.model.localeCompare(b.model, "de"));
      return intended.length ? [{ model: INTENDED_GROUP, title: "Vorgesehen", classes: intended.sort(byTitle), preferred: false, intended: true }, ...byModel] : byModel;
    });
    const total = computed(() => groups.value.reduce((n, g) => n + g.classes.length, 0));
    const hasIntended = computed(() => groups.value.some((g) => g.intended));
    function isOpen(model) {
      return !!search.value || openModels.value.has(model);
    }
    function choose(info) {
      if (field.value) emit("choose", info.eClass, field.value);
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(unref(Dialog), {
        visible: __props.visible,
        modal: "",
        header: "Element hinzufügen",
        style: { width: "48rem", maxWidth: "95vw" },
        "onUpdate:visible": _cache[1] || (_cache[1] = ($event) => emit("update:visible", $event))
      }, {
        default: withCtx(() => [
          createElementVNode("div", _hoisted_1$7, [
            createElementVNode("div", _hoisted_2$7, [
              _cache[2] || (_cache[2] = createTextVNode(
                "unter ",
                -1
                /* CACHED */
              )),
              createElementVNode(
                "b",
                null,
                toDisplayString(__props.target),
                1
                /* TEXT */
              )
            ]),
            createVNode(unref(InputText), {
              modelValue: unref(query),
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(query) ? query.value = $event : null),
              placeholder: "Klasse suchen…",
              class: "klassenauswahl__suche",
              autofocus: ""
            }, null, 8, ["modelValue"]),
            createElementVNode("div", _hoisted_3$6, [
              __props.options.length > 1 ? (openBlock(), createElementBlock("nav", _hoisted_4$6, [
                (openBlock(true), createElementBlock(
                  Fragment,
                  null,
                  renderList(__props.options, (o) => {
                    return openBlock(), createElementBlock("button", {
                      key: o.name,
                      type: "button",
                      class: normalizeClass(["klassenauswahl__feld", { aktiv: o.ref === unref(field) }]),
                      "data-testid": `InstanceTree.AddChild.Field@${o.name}`,
                      onClick: ($event) => chooseField(o.ref)
                    }, [
                      createElementVNode(
                        "span",
                        null,
                        toDisplayString(o.name),
                        1
                        /* TEXT */
                      ),
                      createElementVNode(
                        "span",
                        _hoisted_6$6,
                        toDisplayString(unref(hitsPerField).get(o.ref) ?? 0),
                        1
                        /* TEXT */
                      )
                    ], 10, _hoisted_5$6);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])) : createCommentVNode("v-if", true),
              createElementVNode("div", _hoisted_7$5, [
                (openBlock(true), createElementBlock(
                  Fragment,
                  null,
                  renderList(unref(groups), (g) => {
                    return openBlock(), createElementBlock(
                      Fragment,
                      {
                        key: g.model
                      },
                      [
                        createElementVNode("button", {
                          type: "button",
                          class: normalizeClass(["klassenauswahl__gruppe", { bevorzugt: g.preferred, vorgesehen: g.intended }]),
                          "data-testid": `InstanceTree.AddChild.Model@${g.intended ? "Intended" : g.model}`,
                          title: g.intended ? "Was das Metamodell für dieses Feld vorsieht (OCL-Regeln des Containers)" : void 0,
                          onClick: ($event) => toggleModel(g.model)
                        }, [
                          createElementVNode(
                            "i",
                            {
                              class: normalizeClass(isOpen(g.model) ? "pi pi-chevron-down" : "pi pi-chevron-right")
                            },
                            null,
                            2
                            /* CLASS */
                          ),
                          createElementVNode(
                            "span",
                            _hoisted_9$5,
                            toDisplayString(g.title),
                            1
                            /* TEXT */
                          ),
                          g.preferred ? (openBlock(), createElementBlock("span", _hoisted_10$5, "diese Ansicht")) : createCommentVNode("v-if", true),
                          createElementVNode(
                            "span",
                            _hoisted_11$5,
                            toDisplayString(g.classes.length),
                            1
                            /* TEXT */
                          )
                        ], 10, _hoisted_8$5),
                        isOpen(g.model) ? (openBlock(true), createElementBlock(
                          Fragment,
                          { key: 0 },
                          renderList(g.classes, (info) => {
                            return openBlock(), createElementBlock("button", {
                              key: `${info.path}#${info.name}`,
                              type: "button",
                              class: normalizeClass(["klassenauswahl__eintrag", { bevorzugt: g.intended || info.preferred }]),
                              title: info.doc ?? void 0,
                              "data-testid": `InstanceTree.AddChild.Class@${info.name}`,
                              onClick: ($event) => choose(info)
                            }, [
                              _cache[3] || (_cache[3] = createElementVNode(
                                "i",
                                { class: "pi pi-file" },
                                null,
                                -1
                                /* CACHED */
                              )),
                              createElementVNode(
                                "span",
                                _hoisted_13$5,
                                toDisplayString(info.title),
                                1
                                /* TEXT */
                              ),
                              info.caption ? (openBlock(), createElementBlock(
                                "span",
                                _hoisted_14$5,
                                toDisplayString(info.name),
                                1
                                /* TEXT */
                              )) : createCommentVNode("v-if", true),
                              createElementVNode(
                                "span",
                                _hoisted_15$5,
                                toDisplayString(info.path),
                                1
                                /* TEXT */
                              )
                            ], 10, _hoisted_12$5);
                          }),
                          128
                          /* KEYED_FRAGMENT */
                        )) : createCommentVNode("v-if", true)
                      ],
                      64
                      /* STABLE_FRAGMENT */
                    );
                  }),
                  128
                  /* KEYED_FRAGMENT */
                )),
                unref(groups).length === 0 ? (openBlock(), createElementBlock(
                  "div",
                  _hoisted_16$5,
                  "Keine Klasse passt zu „" + toDisplayString(unref(search)) + '"',
                  1
                  /* TEXT */
                )) : createCommentVNode("v-if", true)
              ])
            ]),
            createElementVNode("div", _hoisted_17$5, [
              createElementVNode("span", _hoisted_18$5, [
                _cache[4] || (_cache[4] = createElementVNode(
                  "b",
                  null,
                  "Fett",
                  -1
                  /* CACHED */
                )),
                createTextVNode(
                  ": " + toDisplayString(unref(hasIntended) ? "vom Metamodell für dieses Feld vorgesehen, oder " : "") + "Hauptelement dieser Ansicht ",
                  1
                  /* TEXT */
                )
              ]),
              createElementVNode(
                "span",
                _hoisted_19$4,
                toDisplayString(unref(total)) + " Klassen",
                1
                /* TEXT */
              )
            ])
          ])
        ]),
        _: 1
        /* STABLE */
      }, 8, ["visible"]);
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

const AddChildDialog = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-46f7928b"]]);

const _hoisted_1$6 = { class: "icon-picker" };
const _hoisted_2$6 = {
  key: 0,
  class: "provider-tabs"
};
const _hoisted_3$5 = ["onClick"];
const _hoisted_4$5 = { class: "search-bar" };
const _hoisted_5$5 = { class: "search-input-wrapper" };
const _hoisted_6$5 = {
  key: 1,
  class: "upload-form"
};
const _hoisted_7$4 = { class: "upload-row" };
const _hoisted_8$4 = { class: "upload-file-label" };
const _hoisted_9$4 = ["src"];
const _hoisted_10$4 = { class: "upload-row" };
const _hoisted_11$4 = ["disabled"];
const _hoisted_12$4 = { class: "category-chips" };
const _hoisted_13$4 = ["onClick"];
const _hoisted_14$4 = {
  key: 2,
  class: "category-chips category-chips--sub"
};
const _hoisted_15$4 = ["title", "onClick"];
const _hoisted_16$4 = { class: "icon-grid-container" };
const _hoisted_17$4 = { class: "icon-grid" };
const _hoisted_18$4 = ["title", "onClick"];
const _hoisted_19$3 = ["src", "alt"];
const _hoisted_20$3 = { class: "icon-name" };
const _hoisted_21$3 = {
  key: 0,
  class: "no-results"
};
const _hoisted_22$3 = {
  key: 3,
  class: "selected-info"
};
const _hoisted_23$3 = {
  key: 0,
  class: "material-symbols-outlined selected-preview"
};
const _hoisted_24$2 = ["src", "alt"];
const _hoisted_25$1 = { class: "selected-details" };
const _hoisted_26$1 = { class: "selected-name" };
const _hoisted_27$1 = { class: "selected-class" };
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "IconPicker",
  props: {
    modelValue: {},
    addCustomIcon: { type: Function }
  },
  emits: ["update:modelValue", "select"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const searchQuery = ref("");
    const activeProviderId = ref("");
    const activeGroup = ref(null);
    const activeSubCategory = ref(null);
    const showUploadForm = ref(false);
    const newCustomIcon = ref({ id: "", label: "", category: "custom", dataUrl: "", keywords: "" });
    function toggleUploadForm() {
      showUploadForm.value = !showUploadForm.value;
      if (!showUploadForm.value) {
        newCustomIcon.value = { id: "", label: "", category: "custom", dataUrl: "", keywords: "" };
      }
    }
    function handleCustomIconFile(event) {
      const input = event.target;
      const file = input.files?.[0];
      if (!file || !["image/svg+xml", "image/png"].includes(file.type)) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        newCustomIcon.value.dataUrl = e.target?.result;
        if (!newCustomIcon.value.id) {
          newCustomIcon.value.id = file.name.replace(/\.[^.]+$/, "");
        }
      };
      reader.readAsDataURL(file);
    }
    function submitCustomIcon() {
      if (!newCustomIcon.value.id || !newCustomIcon.value.dataUrl) return;
      props.addCustomIcon?.({ ...newCustomIcon.value });
      newCustomIcon.value = { id: "", label: "", category: "custom", dataUrl: "", keywords: "" };
      showUploadForm.value = false;
    }
    const registryVersion = iconProviderRegistry.version;
    const providers = computed(() => {
      void registryVersion.value;
      return iconProviderRegistry.getAll();
    });
    const activeProvider = computed(() => {
      if (!activeProviderId.value && providers.value.length > 0) {
        return providers.value[0];
      }
      return iconProviderRegistry.get(activeProviderId.value) || null;
    });
    const categories = computed(() => {
      if (!activeProvider.value) return [];
      return activeProvider.value.getCategories();
    });
    const categoryGroups = computed(
      () => [...new Set(categories.value.map((c) => c.split("/")[0]))]
    );
    const subCategories = computed(() => {
      if (!activeGroup.value) return [];
      const subs = categories.value.filter(
        (c) => c.startsWith(activeGroup.value + "/")
      );
      return subs;
    });
    const filteredIcons = computed(() => {
      if (!activeProvider.value) return [];
      let icons;
      if (activeSubCategory.value) {
        icons = activeProvider.value.getIconsByCategory(activeSubCategory.value);
      } else if (activeGroup.value) {
        const gruppe = activeGroup.value;
        icons = activeProvider.value.getIcons().filter((i) => i.category === gruppe || i.category.startsWith(gruppe + "/"));
      } else {
        icons = activeProvider.value.getIcons();
      }
      if (searchQuery.value.trim()) {
        const query = searchQuery.value.toLowerCase().trim();
        icons = icons.filter((icon) => {
          return icon.name.toLowerCase().includes(query) || icon.label.toLowerCase().includes(query) || icon.category.toLowerCase().includes(query) || icon.keywords?.some((k) => k.toLowerCase().includes(query));
        });
      }
      return icons;
    });
    const selectedIcon = computed(() => props.modelValue || null);
    const selectedIconDef = computed(() => {
      if (!selectedIcon.value || !activeProvider.value) return null;
      return activeProvider.value.getIcons().find((i) => i.name === selectedIcon.value?.iconName) || null;
    });
    const isMaterialProvider = computed(() => {
      return activeProvider.value?.id === "material-symbols";
    });
    const isCustomProvider = computed(() => {
      return activeProvider.value?.id === CUSTOM_ICONS_PROVIDER_ID;
    });
    function getCustomIconDataUrl(icon) {
      const provider = activeProvider.value;
      return provider?.getDataUrl?.(icon.name);
    }
    function getIconClass(icon) {
      if (!activeProvider.value) return "";
      return activeProvider.value.resolveIconClass(icon.name);
    }
    function getMaterialClass() {
      return "material-symbols-outlined";
    }
    function isSelected(icon) {
      if (!selectedIcon.value) return false;
      return selectedIcon.value.providerId === activeProvider.value?.id && selectedIcon.value.iconName === icon.name;
    }
    function selectIcon(icon) {
      if (!activeProvider.value) return;
      const selected = {
        providerId: activeProvider.value.id,
        iconName: icon.name,
        cssClass: activeProvider.value.resolveIconClass(icon.name)
      };
      emit("update:modelValue", selected);
      emit("select", selected);
    }
    function formatCategory(category) {
      return category.charAt(0).toUpperCase() + category.slice(1);
    }
    function formatSubCategory(category) {
      const rest = activeGroup.value && category.startsWith(activeGroup.value + "/") ? category.slice(activeGroup.value.length + 1) : category;
      return rest.charAt(0).toUpperCase() + rest.slice(1);
    }
    onMounted(() => {
      if (providers.value.length > 0 && !activeProviderId.value) {
        activeProviderId.value = providers.value[0].id;
      }
      if (props.modelValue?.providerId) {
        activeProviderId.value = props.modelValue.providerId;
      }
    });
    watch(activeProviderId, () => {
      activeGroup.value = null;
      activeSubCategory.value = null;
    });
    watch(activeGroup, () => {
      activeSubCategory.value = null;
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$6, [
        createCommentVNode(" Provider Tabs "),
        unref(providers).length > 1 ? (openBlock(), createElementBlock("div", _hoisted_2$6, [
          (openBlock(true), createElementBlock(
            Fragment,
            null,
            renderList(unref(providers), (provider) => {
              return openBlock(), createElementBlock("button", {
                key: provider.id,
                class: normalizeClass(["provider-tab", { active: provider.id === unref(activeProviderId) }]),
                onClick: ($event) => activeProviderId.value = provider.id
              }, toDisplayString(provider.name), 11, _hoisted_3$5);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])) : createCommentVNode("v-if", true),
        createCommentVNode(" Search Bar "),
        createElementVNode("div", _hoisted_4$5, [
          createElementVNode("div", _hoisted_5$5, [
            _cache[6] || (_cache[6] = createElementVNode(
              "i",
              { class: "pi pi-search search-icon" },
              null,
              -1
              /* CACHED */
            )),
            createVNode(unref(InputText), {
              modelValue: unref(searchQuery),
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(searchQuery) ? searchQuery.value = $event : null),
              placeholder: "Icon suchen...",
              class: "search-input"
            }, null, 8, ["modelValue"])
          ]),
          __props.addCustomIcon ? (openBlock(), createElementBlock(
            "button",
            {
              key: 0,
              class: normalizeClass(["add-icon-btn", { active: unref(showUploadForm) }]),
              title: "Eigenes Icon hinzufügen",
              onClick: toggleUploadForm
            },
            [
              createElementVNode(
                "i",
                {
                  class: normalizeClass(unref(showUploadForm) ? "pi pi-times" : "pi pi-plus")
                },
                null,
                2
                /* CLASS */
              )
            ],
            2
            /* CLASS */
          )) : createCommentVNode("v-if", true)
        ]),
        createCommentVNode(" Upload form for custom icons "),
        unref(showUploadForm) && __props.addCustomIcon ? (openBlock(), createElementBlock("div", _hoisted_6$5, [
          createElementVNode("div", _hoisted_7$4, [
            createElementVNode("label", _hoisted_8$4, [
              _cache[7] || (_cache[7] = createElementVNode(
                "i",
                { class: "pi pi-upload" },
                null,
                -1
                /* CACHED */
              )),
              createElementVNode(
                "span",
                null,
                toDisplayString(unref(newCustomIcon).dataUrl ? "Datei gewählt" : "SVG / PNG wählen"),
                1
                /* TEXT */
              ),
              createElementVNode(
                "input",
                {
                  type: "file",
                  accept: ".svg,.png,image/svg+xml,image/png",
                  class: "upload-file-input",
                  onChange: handleCustomIconFile
                },
                null,
                32
                /* NEED_HYDRATION */
              )
            ]),
            unref(newCustomIcon).dataUrl ? (openBlock(), createElementBlock("img", {
              key: 0,
              src: unref(newCustomIcon).dataUrl,
              class: "upload-preview",
              alt: ""
            }, null, 8, _hoisted_9$4)) : createCommentVNode("v-if", true)
          ]),
          createElementVNode("div", _hoisted_10$4, [
            withDirectives(createElementVNode(
              "input",
              {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(newCustomIcon).id = $event),
                class: "upload-input",
                placeholder: "ID *"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vModelText, unref(newCustomIcon).id]
            ]),
            withDirectives(createElementVNode(
              "input",
              {
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(newCustomIcon).label = $event),
                class: "upload-input",
                placeholder: "Bezeichnung"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vModelText, unref(newCustomIcon).label]
            ]),
            withDirectives(createElementVNode(
              "input",
              {
                "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(newCustomIcon).category = $event),
                class: "upload-input upload-input--sm",
                placeholder: "Kategorie"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vModelText, unref(newCustomIcon).category]
            ]),
            createElementVNode("button", {
              class: "upload-submit",
              disabled: !unref(newCustomIcon).id || !unref(newCustomIcon).dataUrl,
              onClick: submitCustomIcon
            }, [..._cache[8] || (_cache[8] = [
              createElementVNode(
                "i",
                { class: "pi pi-check" },
                null,
                -1
                /* CACHED */
              )
            ])], 8, _hoisted_11$4)
          ])
        ])) : createCommentVNode("v-if", true),
        createCommentVNode(" Kategorien: erst die Top-Ebene, Unterkategorien nur fuer die Auswahl.\n         Flach waeren es bei den CWM-Icons 57 Chips (835 px hoch) und das\n         Icon-Raster waere aus dem Dialog geschoben. "),
        createElementVNode("div", _hoisted_12$4, [
          createElementVNode(
            "span",
            {
              class: normalizeClass(["category-chip", { active: unref(activeGroup) === null }]),
              onClick: _cache[4] || (_cache[4] = ($event) => activeGroup.value = null)
            },
            " Alle ",
            2
            /* CLASS */
          ),
          (openBlock(true), createElementBlock(
            Fragment,
            null,
            renderList(unref(categoryGroups), (group) => {
              return openBlock(), createElementBlock("span", {
                key: group,
                class: normalizeClass(["category-chip", { active: group === unref(activeGroup) }]),
                onClick: ($event) => activeGroup.value = group
              }, toDisplayString(formatCategory(group)), 11, _hoisted_13$4);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ]),
        unref(subCategories).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_14$4, [
          createElementVNode(
            "span",
            {
              class: normalizeClass(["category-chip", { active: unref(activeSubCategory) === null }]),
              onClick: _cache[5] || (_cache[5] = ($event) => activeSubCategory.value = null)
            },
            " Alle " + toDisplayString(formatCategory(unref(activeGroup))),
            3
            /* TEXT, CLASS */
          ),
          (openBlock(true), createElementBlock(
            Fragment,
            null,
            renderList(unref(subCategories), (sub) => {
              return openBlock(), createElementBlock("span", {
                key: sub,
                class: normalizeClass(["category-chip", { active: sub === unref(activeSubCategory) }]),
                title: sub,
                onClick: ($event) => activeSubCategory.value = sub
              }, toDisplayString(formatSubCategory(sub)), 11, _hoisted_15$4);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])) : createCommentVNode("v-if", true),
        createCommentVNode(" Icon Grid "),
        createElementVNode("div", _hoisted_16$4, [
          createElementVNode("div", _hoisted_17$4, [
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(unref(filteredIcons), (icon) => {
                return openBlock(), createElementBlock("div", {
                  key: icon.name,
                  class: normalizeClass(["icon-item", { selected: isSelected(icon) }]),
                  title: icon.label,
                  onClick: ($event) => selectIcon(icon)
                }, [
                  unref(isMaterialProvider) ? (openBlock(), createElementBlock(
                    "span",
                    {
                      key: 0,
                      class: normalizeClass([getMaterialClass(), "icon-display"])
                    },
                    toDisplayString(icon.name),
                    3
                    /* TEXT, CLASS */
                  )) : unref(isCustomProvider) ? (openBlock(), createElementBlock("img", {
                    key: 1,
                    src: getCustomIconDataUrl(icon),
                    class: "icon-display icon-display--img",
                    alt: icon.label
                  }, null, 8, _hoisted_19$3)) : (openBlock(), createElementBlock(
                    "i",
                    {
                      key: 2,
                      class: normalizeClass([getIconClass(icon), "icon-display"])
                    },
                    null,
                    2
                    /* CLASS */
                  )),
                  createElementVNode(
                    "span",
                    _hoisted_20$3,
                    toDisplayString(icon.label),
                    1
                    /* TEXT */
                  )
                ], 10, _hoisted_18$4);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]),
          unref(filteredIcons).length === 0 ? (openBlock(), createElementBlock("div", _hoisted_21$3, [..._cache[9] || (_cache[9] = [
            createElementVNode(
              "i",
              { class: "pi pi-search" },
              null,
              -1
              /* CACHED */
            ),
            createElementVNode(
              "span",
              null,
              "Keine Icons gefunden",
              -1
              /* CACHED */
            )
          ])])) : createCommentVNode("v-if", true)
        ]),
        createCommentVNode(" Selected Icon Info "),
        unref(selectedIcon) ? (openBlock(), createElementBlock("div", _hoisted_22$3, [
          unref(selectedIcon).providerId === "material-symbols" ? (openBlock(), createElementBlock(
            "span",
            _hoisted_23$3,
            toDisplayString(unref(selectedIcon).iconName),
            1
            /* TEXT */
          )) : unref(selectedIcon).providerId === unref(CUSTOM_ICONS_PROVIDER_ID) ? (openBlock(), createElementBlock("img", {
            key: 1,
            src: unref(selectedIconDef) ? getCustomIconDataUrl(unref(selectedIconDef)) : "",
            class: "selected-preview selected-preview--img",
            alt: unref(selectedIcon).iconName
          }, null, 8, _hoisted_24$2)) : (openBlock(), createElementBlock(
            "i",
            {
              key: 2,
              class: normalizeClass([unref(selectedIcon).cssClass, "selected-preview"])
            },
            null,
            2
            /* CLASS */
          )),
          createElementVNode("div", _hoisted_25$1, [
            createElementVNode(
              "span",
              _hoisted_26$1,
              toDisplayString(unref(selectedIconDef)?.label || unref(selectedIcon).iconName),
              1
              /* TEXT */
            ),
            createElementVNode(
              "span",
              _hoisted_27$1,
              toDisplayString(unref(selectedIcon).cssClass),
              1
              /* TEXT */
            )
          ])
        ])) : createCommentVNode("v-if", true)
      ]);
    };
  }
});

const IconPicker = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-f3f95d31"]]);

const _hoisted_1$5 = { class: "views-editor-panel" };
const _hoisted_2$5 = { class: "panel-header" };
const _hoisted_3$4 = {
  key: 0,
  class: "views-list"
};
const _hoisted_4$4 = ["onDragstart", "onDragover", "onDrop", "onClick"];
const _hoisted_5$4 = ["src"];
const _hoisted_6$4 = {
  key: 2,
  class: "badge"
};
const _hoisted_7$3 = { class: "card-actions" };
const _hoisted_8$3 = { class: "dialog-form" };
const _hoisted_9$3 = {
  key: 0,
  class: "type-dialog-content"
};
const _hoisted_10$3 = { class: "type-settings" };
const _hoisted_11$3 = ["src"];
const _hoisted_12$3 = { key: 2 };
const _hoisted_13$3 = { class: "type-toolbar" };
const _hoisted_14$3 = { class: "type-search" };
const _hoisted_15$3 = { class: "mode-toggle" };
const _hoisted_16$3 = { class: "filter-summary" };
const _hoisted_17$3 = { class: "type-tree-container" };
const _hoisted_18$3 = { class: "type-node" };
const _hoisted_19$2 = ["title"];
const _hoisted_20$2 = {
  key: 0,
  class: "abstract-tag"
};
const _hoisted_21$2 = { class: "ns-uri-label" };
const _hoisted_22$2 = { class: "type-label pkg-label" };
const _hoisted_23$2 = { class: "ns-uri-label" };
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "ViewsEditorPanel",
  props: {
    packages: {}
  },
  setup(__props) {
    const showIconPicker = ref(false);
    const iconPickerValue = ref(null);
    function openViewIconPicker() {
      showIconPicker.value = true;
    }
    function handleViewIconSelect(selected) {
      if (!typeDialogView.value) return;
      typeDialogView.value.perspectiveIcon = selected.cssClass;
      handleIconChange(typeDialogView.value);
      showIconPicker.value = false;
    }
    function getViewIconDataUrl(iconClass) {
      if (!iconClass) return void 0;
      return resolveCustomIconDataUrl(iconClass);
    }
    const props = __props;
    const tsm = inject("tsm");
    const editorConfigService = computed(() => tsm?.getService("gene.editor.config"));
    const views = useSharedViews();
    const showNewViewDialog = ref(false);
    const newViewName = ref("");
    function handleCreateView() {
      if (!newViewName.value.trim()) return;
      const view = views.createView(newViewName.value.trim());
      views.setActiveView(view.id);
      showNewViewDialog.value = false;
      newViewName.value = "";
    }
    function handleDeleteView(id) {
      const view = views.views.value.find((v) => v.id === id);
      if (view && confirm(`Delete view "${view.name}"?`)) {
        views.deleteView(id);
      }
    }
    const dragIndex = ref(null);
    const dragOverIndex = ref(null);
    function onDragStart(index, e) {
      dragIndex.value = index;
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = "move";
      }
    }
    function onDragOver(index, e) {
      e.preventDefault();
      dragOverIndex.value = index;
    }
    function onDragLeave() {
      dragOverIndex.value = null;
    }
    function onDrop(toIndex) {
      const fromIndex = dragIndex.value;
      if (fromIndex === null || fromIndex === toIndex) {
        dragIndex.value = null;
        dragOverIndex.value = null;
        return;
      }
      const arr = views.views.value;
      const [item] = arr.splice(fromIndex, 1);
      arr.splice(toIndex, 0, item);
      views.version.value++;
      dragIndex.value = null;
      dragOverIndex.value = null;
    }
    function onDragEnd() {
      dragIndex.value = null;
      dragOverIndex.value = null;
    }
    function moveView(index, direction) {
      const arr = views.views.value;
      const newIndex = index + direction;
      if (newIndex < 0 || newIndex >= arr.length) return;
      const [item] = arr.splice(index, 1);
      arr.splice(newIndex, 0, item);
      views.version.value++;
    }
    function handlePerspectiveToggle(view) {
      if (view.showInActivityBar) {
        views.enableAsPerspective(view.id, view.perspectiveIcon || "pi pi-filter");
      } else {
        views.disableAsPerspective(view.id);
      }
    }
    function handleIconChange(view) {
      if (!view.showInActivityBar) return;
      views.updatePerspectiveIcon(view.id, view.perspectiveIcon || "pi pi-filter");
    }
    const showTypeDialog = ref(false);
    const typeDialogViewId = ref(null);
    const typeDialogView = computed(() => {
      if (!typeDialogViewId.value) return null;
      return views.views.value.find((v) => v.id === typeDialogViewId.value) || null;
    });
    function openTypeDialog(viewId) {
      typeDialogViewId.value = viewId;
      views.setActiveView(viewId);
      typeSearchQuery.value = "";
      expandToDepth(2);
      showTypeDialog.value = true;
    }
    const expandedKeys = ref({});
    const typeSearchQuery = ref("");
    const resolvedPackages = computed(() => {
      if (props.packages && props.packages.length > 0) return props.packages;
      const modelRegistry = tsm?.getService("ui.model-browser.composables")?.useSharedModelRegistry();
      return modelRegistry?.allPackages?.value || [];
    });
    const modelTreeNodes = computed(() => {
      const nodes = [];
      for (const pkgInfo of resolvedPackages.value) {
        const eSuperPackage = pkgInfo.ePackage.getESuperPackage?.();
        if (eSuperPackage) continue;
        const pkgNode = packageInfoToTreeNode(pkgInfo);
        if (pkgNode) nodes.push(pkgNode);
      }
      return nodes;
    });
    function packageInfoToTreeNode(pkgInfo) {
      const pkg = pkgInfo.ePackage;
      const nsURI = pkgInfo.nsURI;
      const name = pkgInfo.name;
      const children = [];
      const classifiers = pkg.getEClassifiers();
      if (classifiers) {
        const list = typeof classifiers.toArray === "function" ? classifiers.toArray() : Array.from(classifiers);
        for (const classifier of list) {
          if (classifier.eClass().getName() === "EClass") {
            const eClass = classifier;
            children.push({
              key: `class-${nsURI}-${eClass.getName()}`,
              label: eClass.getName(),
              icon: eClass.isAbstract() ? "pi pi-code" : "pi pi-box",
              data: { type: "class", eClass, pkgInfo },
              leaf: true
            });
          }
        }
      }
      const subPackages = pkg.getESubpackages();
      if (subPackages) {
        const subList = typeof subPackages.toArray === "function" ? subPackages.toArray() : Array.from(subPackages);
        for (const subPkg of subList) {
          const subNode = ePackageToTreeNode(subPkg);
          if (subNode) children.push(subNode);
        }
      }
      return {
        key: `pkg-${nsURI}`,
        label: name,
        icon: "pi pi-folder",
        data: { type: "package", pkgInfo },
        children: children.length > 0 ? children : void 0,
        leaf: children.length === 0
      };
    }
    function ePackageToTreeNode(pkg) {
      const nsURI = pkg.getNsURI?.() || "unknown";
      const name = pkg.getName?.() || "Unknown";
      const children = [];
      const classifiers = pkg.getEClassifiers();
      if (classifiers) {
        const list = typeof classifiers.toArray === "function" ? classifiers.toArray() : Array.from(classifiers);
        for (const classifier of list) {
          if (classifier.eClass().getName() === "EClass") {
            const eClass = classifier;
            children.push({
              key: `class-${nsURI}-${eClass.getName()}`,
              label: eClass.getName(),
              icon: eClass.isAbstract() ? "pi pi-code" : "pi pi-box",
              data: { type: "class", eClass, pkgInfo: { nsURI } },
              leaf: true
            });
          }
        }
      }
      const subPackages = pkg.getESubpackages();
      if (subPackages) {
        const subList = typeof subPackages.toArray === "function" ? subPackages.toArray() : Array.from(subPackages);
        for (const subPkg of subList) {
          const subNode = ePackageToTreeNode(subPkg);
          if (subNode) children.push(subNode);
        }
      }
      return {
        key: `pkg-${nsURI}`,
        label: name,
        icon: "pi pi-folder",
        data: { type: "package", pkg },
        children: children.length > 0 ? children : void 0,
        leaf: children.length === 0
      };
    }
    function isClassHidden(viewId, eClass) {
      const view = views.views.value.find((v) => v.id === viewId);
      if (!view || !view.enabled) return false;
      const typeUri = getTypeUri(eClass);
      return view.filters.some((f) => f.filterType === "ECLASS_TYPE" && f.hidden && f.targetTypeUri === typeUri);
    }
    function isPackageAllHidden(viewId, node) {
      const classes = getClassesFromNode(node);
      if (classes.length === 0) return false;
      return classes.every((c) => isClassHidden(viewId, c));
    }
    function getClassesFromNode(node) {
      const classes = [];
      function traverse(n) {
        if (n.data?.type === "class" && n.data.eClass) classes.push(n.data.eClass);
        if (n.children) for (const child of n.children) traverse(child);
      }
      if (node.children) for (const child of node.children) traverse(child);
      return classes;
    }
    const filterMode = ref("show");
    function setClassVisibility(viewId, eClass, visible) {
      const view = views.views.value.find((v) => v.id === viewId);
      if (!view) return;
      const typeUri = getTypeUri(eClass);
      const index = view.filters.findIndex((f) => f.filterType === "ECLASS_TYPE" && f.targetTypeUri === typeUri);
      if (visible) {
        if (index >= 0) view.filters.splice(index, 1);
      } else {
        if (index < 0) {
          view.filters.push({ filterType: "ECLASS_TYPE", targetTypeUri: typeUri, scope: "TYPE_ONLY", hidden: true });
        } else {
          view.filters[index].hidden = true;
        }
      }
    }
    function markDirty() {
      views.version.value++;
      editorConfigService.value?.markDirty?.();
    }
    function toggleClassInView(viewId, eClass) {
      const hidden = isClassHidden(viewId, eClass);
      setClassVisibility(viewId, eClass, hidden);
      markDirty();
    }
    function togglePackageInView(viewId, node) {
      const classes = getClassesFromNode(node);
      const allHidden = isPackageAllHidden(viewId, node);
      for (const eClass of classes) {
        setClassVisibility(viewId, eClass, allHidden);
      }
      markDirty();
    }
    function getAllClasses() {
      const result = [];
      function collect(nodes) {
        for (const n of nodes) {
          if (n.data?.type === "class" && n.data.eClass) result.push(n.data.eClass);
          if (n.children) collect(n.children);
        }
      }
      collect(modelTreeNodes.value);
      return result;
    }
    function makeAllVisible(viewId) {
      const view = views.views.value.find((v) => v.id === viewId);
      if (!view) return;
      view.filters = view.filters.filter((f) => f.filterType !== "ECLASS_TYPE");
      markDirty();
    }
    function makeAllHidden(viewId) {
      const view = views.views.value.find((v) => v.id === viewId);
      if (!view) return;
      view.filters = view.filters.filter((f) => f.filterType !== "ECLASS_TYPE");
      for (const eClass of getAllClasses()) {
        view.filters.push({ filterType: "ECLASS_TYPE", targetTypeUri: getTypeUri(eClass), scope: "TYPE_ONLY", hidden: true });
      }
      markDirty();
    }
    function selectAll(viewId) {
      if (filterMode.value === "show") {
        makeAllVisible(viewId);
      } else {
        makeAllHidden(viewId);
      }
    }
    function selectNone(viewId) {
      if (filterMode.value === "show") {
        makeAllHidden(viewId);
      } else {
        makeAllVisible(viewId);
      }
    }
    function expandAll() {
      const keys = {};
      function traverse(nodes) {
        for (const n of nodes) {
          if (n.key) keys[n.key] = true;
          if (n.children) traverse(n.children);
        }
      }
      traverse(modelTreeNodes.value);
      expandedKeys.value = keys;
    }
    function collapseAll() {
      expandedKeys.value = {};
    }
    function expandToDepth(maxDepth) {
      const keys = {};
      function traverse(nodes, depth) {
        if (depth >= maxDepth) return;
        for (const n of nodes) {
          if (n.children && n.children.length > 0) {
            keys[n.key] = true;
            traverse(n.children, depth + 1);
          }
        }
      }
      traverse(modelTreeNodes.value, 0);
      expandedKeys.value = keys;
    }
    const filteredTreeNodes = computed(() => {
      const q = typeSearchQuery.value.trim().toLowerCase();
      if (!q) return modelTreeNodes.value;
      return filterTree(modelTreeNodes.value, q);
    });
    function filterTree(nodes, query) {
      const result = [];
      for (const node of nodes) {
        if (node.data?.type === "class") {
          if (node.label.toLowerCase().includes(query)) {
            result.push(node);
          }
        } else if (node.children) {
          const filteredChildren = filterTree(node.children, query);
          if (filteredChildren.length > 0) {
            result.push({ ...node, children: filteredChildren });
          }
        }
      }
      return result;
    }
    watch(typeSearchQuery, (q) => {
      if (q.trim()) {
        expandAll();
      }
    });
    function hiddenCount(viewId) {
      const view = views.views.value.find((v) => v.id === viewId);
      if (!view) return 0;
      return view.filters.filter((f) => f.hidden).length;
    }
    return (_ctx, _cache) => {
      const _directive_tooltip = resolveDirective("tooltip");
      return openBlock(), createElementBlock("div", _hoisted_1$5, [
        createCommentVNode(" Header "),
        createElementVNode("div", _hoisted_2$5, [
          _cache[16] || (_cache[16] = createElementVNode(
            "span",
            { class: "panel-title" },
            "Views",
            -1
            /* CACHED */
          )),
          createVNode(unref(Button), {
            icon: "pi pi-plus",
            label: "New View",
            text: "",
            size: "small",
            onClick: _cache[0] || (_cache[0] = ($event) => showNewViewDialog.value = true)
          })
        ]),
        createCommentVNode(" View Cards "),
        unref(views).views.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_3$4, [
          (openBlock(true), createElementBlock(
            Fragment,
            null,
            renderList(unref(views).views.value, (view, index) => {
              return openBlock(), createElementBlock("div", {
                key: view.id,
                class: normalizeClass(["view-card", {
                  active: unref(views).activeViewId.value === view.id,
                  "drag-over": unref(dragOverIndex) === index,
                  dragging: unref(dragIndex) === index
                }]),
                draggable: "true",
                onDragstart: ($event) => onDragStart(index, $event),
                onDragover: ($event) => onDragOver(index, $event),
                onDragleave: onDragLeave,
                onDrop: ($event) => onDrop(index),
                onDragend: onDragEnd,
                onClick: ($event) => unref(views).setActiveView(view.id)
              }, [
                _cache[17] || (_cache[17] = createElementVNode(
                  "i",
                  { class: "pi pi-bars drag-handle" },
                  null,
                  -1
                  /* CACHED */
                )),
                getViewIconDataUrl(view.perspectiveIcon) ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  src: getViewIconDataUrl(view.perspectiveIcon),
                  class: "view-icon view-icon--img",
                  alt: ""
                }, null, 8, _hoisted_5$4)) : view.perspectiveIcon ? (openBlock(), createElementBlock(
                  "i",
                  {
                    key: 1,
                    class: normalizeClass([view.perspectiveIcon, "view-icon"])
                  },
                  null,
                  2
                  /* CLASS */
                )) : createCommentVNode("v-if", true),
                createElementVNode(
                  "span",
                  {
                    class: normalizeClass(["view-name", { disabled: !view.enabled }])
                  },
                  toDisplayString(view.name),
                  3
                  /* TEXT, CLASS */
                ),
                hiddenCount(view.id) > 0 ? (openBlock(), createElementBlock(
                  "span",
                  _hoisted_6$4,
                  toDisplayString(hiddenCount(view.id)),
                  1
                  /* TEXT */
                )) : createCommentVNode("v-if", true),
                createElementVNode("div", _hoisted_7$3, [
                  createVNode(unref(Button), {
                    icon: "pi pi-arrow-up",
                    text: "",
                    rounded: "",
                    size: "small",
                    disabled: index === 0,
                    onClick: withModifiers(($event) => moveView(index, -1), ["stop"])
                  }, null, 8, ["disabled", "onClick"]),
                  createVNode(unref(Button), {
                    icon: "pi pi-arrow-down",
                    text: "",
                    rounded: "",
                    size: "small",
                    disabled: index === unref(views).views.value.length - 1,
                    onClick: withModifiers(($event) => moveView(index, 1), ["stop"])
                  }, null, 8, ["disabled", "onClick"]),
                  withDirectives(createVNode(unref(Button), {
                    icon: "pi pi-sliders-h",
                    text: "",
                    rounded: "",
                    size: "small",
                    onClick: withModifiers(($event) => openTypeDialog(view.id), ["stop"])
                  }, null, 8, ["onClick"]), [
                    [
                      _directive_tooltip,
                      "Type filters",
                      void 0,
                      { left: true }
                    ]
                  ]),
                  createVNode(unref(Button), {
                    icon: "pi pi-trash",
                    text: "",
                    rounded: "",
                    size: "small",
                    severity: "danger",
                    onClick: withModifiers(($event) => handleDeleteView(view.id), ["stop"])
                  }, null, 8, ["onClick"])
                ])
              ], 42, _hoisted_4$4);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])) : (openBlock(), createElementBlock(
          Fragment,
          { key: 1 },
          [
            createCommentVNode(" Empty state "),
            _cache[18] || (_cache[18] = createElementVNode(
              "div",
              { class: "empty-state" },
              [
                createElementVNode("p", { class: "hint" }, "No views yet. Create one to hide parts of your model.")
              ],
              -1
              /* CACHED */
            ))
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )),
        createCommentVNode(" New View Dialog "),
        createVNode(unref(Dialog), {
          visible: unref(showNewViewDialog),
          "onUpdate:visible": _cache[3] || (_cache[3] = ($event) => isRef(showNewViewDialog) ? showNewViewDialog.value = $event : null),
          header: "Create New View",
          modal: true,
          style: { width: "350px" }
        }, {
          footer: withCtx(() => [
            createVNode(unref(Button), {
              label: "Cancel",
              severity: "secondary",
              onClick: _cache[2] || (_cache[2] = ($event) => showNewViewDialog.value = false)
            }),
            createVNode(unref(Button), {
              label: "Create",
              onClick: handleCreateView,
              disabled: !unref(newViewName).trim()
            }, null, 8, ["disabled"])
          ]),
          default: withCtx(() => [
            createElementVNode("div", _hoisted_8$3, [
              _cache[19] || (_cache[19] = createElementVNode(
                "label",
                { for: "new-view-name" },
                "View Name",
                -1
                /* CACHED */
              )),
              createVNode(unref(InputText), {
                id: "new-view-name",
                modelValue: unref(newViewName),
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(newViewName) ? newViewName.value = $event : null),
                placeholder: "My View",
                class: "w-full",
                onKeyup: withKeys(handleCreateView, ["enter"])
              }, null, 8, ["modelValue"])
            ])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["visible"]),
        createCommentVNode(" Type Assignment Dialog "),
        createVNode(unref(Dialog), {
          visible: unref(showTypeDialog),
          "onUpdate:visible": _cache[13] || (_cache[13] = ($event) => isRef(showTypeDialog) ? showTypeDialog.value = $event : null),
          header: `Type Filters: ${unref(typeDialogView)?.name || ""}`,
          modal: true,
          style: { width: "600px", height: "70vh" },
          contentStyle: { display: "flex", flexDirection: "column", overflow: "hidden" }
        }, {
          footer: withCtx(() => [
            createVNode(unref(Button), {
              label: "Close",
              onClick: _cache[12] || (_cache[12] = ($event) => showTypeDialog.value = false)
            })
          ]),
          default: withCtx(() => [
            unref(typeDialogView) ? (openBlock(), createElementBlock("div", _hoisted_9$3, [
              createCommentVNode(" View settings "),
              createElementVNode("div", _hoisted_10$3, [
                createVNode(unref(Checkbox), {
                  modelValue: unref(typeDialogView).enabled,
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(views).updateView(unref(typeDialogView).id, { enabled: $event })),
                  binary: "",
                  inputId: "td-enabled"
                }, null, 8, ["modelValue"]),
                _cache[20] || (_cache[20] = createElementVNode(
                  "label",
                  {
                    for: "td-enabled",
                    class: "meta-label"
                  },
                  "Enabled",
                  -1
                  /* CACHED */
                )),
                _cache[21] || (_cache[21] = createElementVNode(
                  "span",
                  { class: "settings-sep" },
                  null,
                  -1
                  /* CACHED */
                )),
                createVNode(unref(Checkbox), {
                  modelValue: unref(typeDialogView).showInActivityBar,
                  "onUpdate:modelValue": [
                    _cache[5] || (_cache[5] = ($event) => unref(typeDialogView).showInActivityBar = $event),
                    _cache[6] || (_cache[6] = ($event) => handlePerspectiveToggle(unref(typeDialogView)))
                  ],
                  binary: "",
                  inputId: "td-activity-bar"
                }, null, 8, ["modelValue"]),
                _cache[22] || (_cache[22] = createElementVNode(
                  "label",
                  {
                    for: "td-activity-bar",
                    class: "meta-label"
                  },
                  "Activity Bar",
                  -1
                  /* CACHED */
                )),
                unref(typeDialogView).showInActivityBar ? (openBlock(), createBlock(unref(Button), {
                  key: 0,
                  severity: "secondary",
                  outlined: "",
                  size: "small",
                  class: "icon-picker-btn",
                  onClick: openViewIconPicker
                }, {
                  default: withCtx(() => [
                    getViewIconDataUrl(unref(typeDialogView).perspectiveIcon) ? (openBlock(), createElementBlock("img", {
                      key: 0,
                      src: getViewIconDataUrl(unref(typeDialogView).perspectiveIcon),
                      class: "btn-icon-img",
                      alt: ""
                    }, null, 8, _hoisted_11$3)) : unref(typeDialogView).perspectiveIcon ? (openBlock(), createElementBlock(
                      "i",
                      {
                        key: 1,
                        class: normalizeClass(unref(typeDialogView).perspectiveIcon)
                      },
                      null,
                      2
                      /* CLASS */
                    )) : (openBlock(), createElementBlock("span", _hoisted_12$3, "Icon"))
                  ]),
                  _: 1
                  /* STABLE */
                })) : createCommentVNode("v-if", true)
              ]),
              createElementVNode("div", _hoisted_13$3, [
                createElementVNode("div", _hoisted_14$3, [
                  _cache[23] || (_cache[23] = createElementVNode(
                    "i",
                    { class: "pi pi-search type-search-icon" },
                    null,
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    modelValue: unref(typeSearchQuery),
                    "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => isRef(typeSearchQuery) ? typeSearchQuery.value = $event : null),
                    placeholder: "Klasse suchen...",
                    class: "type-search-input"
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_15$3, [
                  withDirectives(createVNode(unref(Button), {
                    icon: unref(filterMode) === "show" ? "pi pi-eye" : "pi pi-eye-slash",
                    label: unref(filterMode) === "show" ? "Sichtbar" : "Ausblenden",
                    text: "",
                    size: "small",
                    severity: unref(filterMode) === "hide" ? "danger" : "secondary",
                    onClick: _cache[8] || (_cache[8] = ($event) => filterMode.value = unref(filterMode) === "show" ? "hide" : "show")
                  }, null, 8, ["icon", "label", "severity"]), [
                    [
                      _directive_tooltip,
                      unref(filterMode) === "show" ? "Modus: Häkchen = sichtbar" : "Modus: Häkchen = ausgeblendet",
                      void 0,
                      { bottom: true }
                    ]
                  ])
                ]),
                withDirectives(createVNode(
                  unref(Button),
                  {
                    icon: "pi pi-check-square",
                    text: "",
                    rounded: "",
                    size: "small",
                    onClick: _cache[9] || (_cache[9] = ($event) => selectAll(unref(typeDialogView).id))
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [
                    _directive_tooltip,
                    "Alle wählen",
                    void 0,
                    { bottom: true }
                  ]
                ]),
                withDirectives(createVNode(
                  unref(Button),
                  {
                    icon: "pi pi-stop",
                    text: "",
                    rounded: "",
                    size: "small",
                    onClick: _cache[10] || (_cache[10] = ($event) => selectNone(unref(typeDialogView).id))
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [
                    _directive_tooltip,
                    "Keine wählen",
                    void 0,
                    { bottom: true }
                  ]
                ]),
                withDirectives(createVNode(
                  unref(Button),
                  {
                    icon: "pi pi-angle-double-down",
                    text: "",
                    rounded: "",
                    size: "small",
                    onClick: expandAll
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [
                    _directive_tooltip,
                    "Expand All",
                    void 0,
                    { bottom: true }
                  ]
                ]),
                withDirectives(createVNode(
                  unref(Button),
                  {
                    icon: "pi pi-angle-double-up",
                    text: "",
                    rounded: "",
                    size: "small",
                    onClick: collapseAll
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [
                    _directive_tooltip,
                    "Collapse All",
                    void 0,
                    { bottom: true }
                  ]
                ]),
                createElementVNode(
                  "span",
                  _hoisted_16$3,
                  toDisplayString(hiddenCount(unref(typeDialogView).id)) + " types hidden",
                  1
                  /* TEXT */
                )
              ]),
              createElementVNode("div", _hoisted_17$3, [
                createVNode(unref(Tree), {
                  value: unref(filteredTreeNodes),
                  expandedKeys: unref(expandedKeys),
                  "onUpdate:expandedKeys": _cache[11] || (_cache[11] = ($event) => isRef(expandedKeys) ? expandedKeys.value = $event : null),
                  class: "type-tree",
                  scrollHeight: "flex"
                }, {
                  default: withCtx(({ node }) => [
                    createElementVNode("div", _hoisted_18$3, [
                      node.data?.type === "class" ? (openBlock(), createElementBlock(
                        Fragment,
                        { key: 0 },
                        [
                          createVNode(unref(Checkbox), {
                            modelValue: unref(filterMode) === "show" ? !isClassHidden(unref(typeDialogView).id, node.data.eClass) : isClassHidden(unref(typeDialogView).id, node.data.eClass),
                            "onUpdate:modelValue": ($event) => toggleClassInView(unref(typeDialogView).id, node.data.eClass),
                            binary: ""
                          }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                          createElementVNode("span", {
                            class: normalizeClass(["type-label", { hidden: isClassHidden(unref(typeDialogView).id, node.data.eClass) }]),
                            title: node.key
                          }, toDisplayString(node.label), 11, _hoisted_19$2),
                          node.data.eClass?.isAbstract?.() ? (openBlock(), createElementBlock("span", _hoisted_20$2, "abstract")) : createCommentVNode("v-if", true),
                          createElementVNode(
                            "span",
                            _hoisted_21$2,
                            toDisplayString(node.data.pkgInfo?.nsURI || ""),
                            1
                            /* TEXT */
                          )
                        ],
                        64
                        /* STABLE_FRAGMENT */
                      )) : node.data?.type === "package" ? (openBlock(), createElementBlock(
                        Fragment,
                        { key: 1 },
                        [
                          createVNode(unref(Checkbox), {
                            modelValue: unref(filterMode) === "show" ? !isPackageAllHidden(unref(typeDialogView).id, node) : isPackageAllHidden(unref(typeDialogView).id, node),
                            "onUpdate:modelValue": ($event) => togglePackageInView(unref(typeDialogView).id, node),
                            binary: ""
                          }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                          createElementVNode(
                            "span",
                            _hoisted_22$2,
                            toDisplayString(node.label),
                            1
                            /* TEXT */
                          ),
                          createElementVNode(
                            "span",
                            _hoisted_23$2,
                            toDisplayString(node.data.pkgInfo?.nsURI || node.data.pkg?.getNsURI?.() || ""),
                            1
                            /* TEXT */
                          )
                        ],
                        64
                        /* STABLE_FRAGMENT */
                      )) : createCommentVNode("v-if", true)
                    ])
                  ]),
                  _: 1
                  /* STABLE */
                }, 8, ["value", "expandedKeys"])
              ])
            ])) : createCommentVNode("v-if", true)
          ]),
          _: 1
          /* STABLE */
        }, 8, ["visible", "header"]),
        createCommentVNode(" Icon Picker Dialog "),
        createVNode(unref(Dialog), {
          visible: unref(showIconPicker),
          "onUpdate:visible": _cache[15] || (_cache[15] = ($event) => isRef(showIconPicker) ? showIconPicker.value = $event : null),
          header: "Icon auswählen",
          modal: true,
          style: { width: "520px" }
        }, {
          default: withCtx(() => [
            createVNode(IconPicker, {
              modelValue: unref(iconPickerValue),
              "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => isRef(iconPickerValue) ? iconPickerValue.value = $event : null),
              "add-custom-icon": unref(editorConfigService)?.addCustomIcon,
              onSelect: handleViewIconSelect
            }, null, 8, ["modelValue", "add-custom-icon"])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["visible"])
      ]);
    };
  }
});

const ViewsEditorPanel = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-f0411e99"]]);

const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "ViewsEditorDialog",
  props: {
    visible: { type: Boolean },
    packages: {}
  },
  emits: ["update:visible"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const dialogVisible = computed({
      get: () => props.visible,
      set: (v) => emit("update:visible", v)
    });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(unref(Dialog), {
        visible: unref(dialogVisible),
        "onUpdate:visible": _cache[1] || (_cache[1] = ($event) => isRef(dialogVisible) ? dialogVisible.value = $event : null),
        header: "Edit Views",
        modal: true,
        style: { width: "700px", height: "80vh" },
        contentStyle: { display: "flex", flexDirection: "column", overflow: "hidden", padding: 0 }
      }, {
        footer: withCtx(() => [
          createVNode(unref(Button), {
            label: "Close",
            onClick: _cache[0] || (_cache[0] = ($event) => dialogVisible.value = false)
          })
        ]),
        default: withCtx(() => [
          createVNode(ViewsEditorPanel, { packages: __props.packages }, null, 8, ["packages"])
        ]),
        _: 1
        /* STABLE */
      }, 8, ["visible"]);
    };
  }
});

const _hoisted_1$4 = {
  key: 0,
  class: "empty-state"
};
const _hoisted_2$4 = { class: "empty-state" };
const _hoisted_3$3 = { class: "tree-search" };
const _hoisted_4$3 = {
  key: 0,
  class: "no-match"
};
const _hoisted_5$3 = ["data-node-key", "data-testid", "data-depth", "aria-current", "onContextmenu"];
const _hoisted_6$3 = ["title"];
const _hoisted_7$2 = {
  key: 0,
  class: "resource-dirty",
  title: "Ungespeicherte Änderungen"
};
const _hoisted_8$2 = ["src"];
const _hoisted_9$2 = ["title"];
const _hoisted_10$2 = {
  key: 0,
  class: "node-type-tag"
};
const _hoisted_11$2 = ["title"];
const _hoisted_12$2 = ["onClick"];
const _hoisted_13$2 = {
  key: 0,
  class: "drop-message"
};
const _hoisted_14$2 = {
  key: 3,
  class: "drag-overlay"
};
const _hoisted_15$2 = { class: "menue-eintrag__label" };
const _hoisted_16$2 = {
  key: 1,
  class: "menue-eintrag__paket"
};
const _hoisted_17$2 = {
  key: 2,
  class: "pi pi-angle-right menue-eintrag__pfeil"
};
const _hoisted_18$2 = { class: "field" };
const _hoisted_19$1 = { class: "class-option" };
const _hoisted_20$1 = { class: "class-name" };
const _hoisted_21$1 = { class: "class-uri" };
const _hoisted_22$1 = {
  key: 0,
  class: "class-option"
};
const _hoisted_23$1 = { class: "class-name" };
const _hoisted_24$1 = { class: "class-uri" };
const _hoisted_25 = { key: 1 };
const _hoisted_26 = { class: "into-options" };
const _hoisted_27 = ["onClick"];
const _hoisted_28 = { class: "into-ref" };
const _hoisted_29 = {
  key: 0,
  class: "into-type"
};
const _hoisted_30 = { class: "dialog-content" };
const _hoisted_31 = { class: "field" };
const _hoisted_32 = { class: "field" };
const _hoisted_33 = { class: "new-resource-preview" };
const MAX_CLASSES_IN_MENU = 25;
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "InstanceTree",
  props: {
    context: {},
    nodeTestId: { type: Function },
    currentObject: {},
    contextMenuExtras: { type: Function },
    typeAsTag: { type: Boolean },
    hideTypeTag: { type: Function },
    nodeDimmed: { type: Function },
    preferredClass: { type: Function }
  },
  emits: ["object-select", "object-create", "object-delete"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    function nameOf(node) {
      const label = String(node.label ?? "");
      const type = typeOf(node);
      return type && label.startsWith(`${type}: `) ? label.slice(type.length + 2) : label;
    }
    function typeOf(node) {
      try {
        return String(toRaw(node.data)?.eClass?.()?.getName?.() ?? "");
      } catch {
        return "";
      }
    }
    const emit = __emit;
    const tsm = inject("tsm");
    const ctx = props.context ?? inject(EDITOR_CONTEXT_KEY, null) ?? createInstanceContext();
    const eventBus = tsm?.getService("gene.eventbus");
    function onNewInstanceRequest(payload) {
      const wanted = payload?.className;
      if (wanted) {
        const match = availableClasses.value.find((cls) => cls.qualifiedName === wanted) ?? availableClasses.value.find((cls) => cls.name === wanted);
        if (match) {
          createRootOf(match);
          return;
        }
      }
      showNewInstanceDialog.value = true;
    }
    function onAddMenuRequest(e) {
      addMenu.value?.show?.(e);
    }
    eventBus?.on?.("show-new-instance-dialog", onNewInstanceRequest);
    eventBus?.on?.("show-add-menu", onAddMenuRequest);
    onBeforeUnmount(() => {
      eventBus?.off?.("show-new-instance-dialog", onNewInstanceRequest);
      eventBus?.off?.("show-add-menu", onAddMenuRequest);
    });
    function getElementName(element) {
      if (!element) return "unknown";
      if (typeof element.getName === "function") {
        const name = element.getName();
        if (name) return name;
      }
      try {
        const eClass = element.eClass?.();
        if (eClass) {
          const nameFeature = eClass.getEStructuralFeature?.("name");
          if (nameFeature) {
            const name = element.eGet?.(nameFeature);
            if (name) return String(name);
          }
        }
      } catch {
      }
      try {
        if (element.eSettings instanceof Map) {
          const name = element.eSettings.get("name");
          if (name) return String(name);
        }
      } catch {
      }
      return "unknown";
    }
    const ctxTreeNodes = computed(() => ctx.treeNodes.value);
    const ctxSelectedKeys = computed({
      get: () => ctx.selectedKeys.value,
      set: (v) => {
        ctx.selectedKeys.value = v;
      }
    });
    const ctxExpandedKeys = computed({
      get: () => ctx.expandedKeys.value,
      set: (v) => {
        ctx.expandedKeys.value = v;
      }
    });
    const ctxSelectedObject = computed(() => ctx.selectedObject.value);
    const search = ref("");
    const searchQuery = computed(() => search.value.trim().toLowerCase());
    function matchingNodes(nodes, q) {
      const out = [];
      for (const n of nodes) {
        if (String(n.label ?? "").toLowerCase().includes(q)) {
          out.push(n);
          continue;
        }
        const children = matchingNodes(n.children ?? [], q);
        if (children.length) out.push({ ...n, children });
      }
      return out;
    }
    const shownNodes = computed(() => searchQuery.value ? matchingNodes(ctxTreeNodes.value, searchQuery.value) : ctxTreeNodes.value);
    const searchExpandedKeys = computed(() => {
      const keys = {};
      const walk = (nodes) => {
        for (const n of nodes) {
          if (n.children?.length && !String(n.label ?? "").toLowerCase().includes(searchQuery.value)) {
            keys[n.key] = true;
            walk(n.children);
          }
        }
      };
      walk(shownNodes.value);
      return keys;
    });
    const treeExpandedKeys = computed({
      get: () => searchQuery.value ? searchExpandedKeys.value : ctxExpandedKeys.value,
      set: (v) => {
        if (!searchQuery.value) ctxExpandedKeys.value = v;
      }
    });
    const ctxSelectedNode = computed(() => ctx.selectedNode.value);
    const ctxAllPackages = computed(() => ctx.allPackages.value);
    function depthOf(object) {
      let depth = 0;
      for (let c = toRaw(object).eContainer?.(); c; c = c.eContainer?.()) depth++;
      return depth;
    }
    function findNode(nodes, object) {
      for (const node of nodes) {
        if (node.data === object) return node;
        const hit = node.children ? findNode(node.children, object) : null;
        if (hit) return hit;
      }
      return null;
    }
    function entryFor(object) {
      for (let o = object ? toRaw(object) : null; o; o = o.eContainer?.() ?? null) {
        const node = findNode(ctxTreeNodes.value, o);
        if (node) return node;
      }
      return null;
    }
    const currentKey = computed(() => entryFor(props.currentObject)?.key ?? null);
    watch(() => props.currentObject, async (object) => {
      const node = entryFor(object);
      if (!node) return;
      const expanded = { ...ctxExpandedKeys.value };
      let changed = false;
      for (let p = node.parent; p; p = p.parent) {
        if (!expanded[p.key]) {
          expanded[p.key] = true;
          changed = true;
        }
      }
      if (changed) ctxExpandedKeys.value = expanded;
      await nextTick();
      treeContainerRef.value?.querySelector(`[data-node-key="${CSS.escape(String(node.key))}"]`)?.scrollIntoView({ block: "nearest" });
    });
    const contextMenu = ref(null);
    const ctxMenuNode = ref(null);
    function onNodeContextMenu(node, event) {
      ctxMenuNode.value = node;
      ctx.selectNode(node);
      handleContextMenu(event);
    }
    function getDropZone(event) {
      const oe = event?.originalEvent;
      const y = oe?.clientY;
      const tgt = oe?.target;
      if (typeof y !== "number" || !tgt?.closest) return "after";
      const nodeEl = tgt.closest(".p-tree-node");
      const rowEl = nodeEl?.querySelector(":scope > .p-tree-node-content") || nodeEl;
      const rect = rowEl?.getBoundingClientRect?.();
      if (!rect || !rect.height) return "after";
      const rel = (y - rect.top) / rect.height;
      if (rel < 0.25) return "before";
      if (rel > 0.75) return "after";
      return "into";
    }
    const treeContainerRef = ref(null);
    function captureRowRects() {
      const map = /* @__PURE__ */ new Map();
      const root = treeContainerRef.value;
      if (!root) return map;
      root.querySelectorAll(".tree-node[data-node-key]").forEach((el) => {
        const key = el.getAttribute("data-node-key");
        const row = el.closest(".p-tree-node-content");
        if (!key || !row) return;
        const r = row.getBoundingClientRect();
        map.set(key, { top: r.top, left: r.left });
      });
      return map;
    }
    async function animateReorder(first) {
      if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
      await nextTick();
      const root = treeContainerRef.value;
      if (!root) return;
      const rows = [];
      root.querySelectorAll(".tree-node[data-node-key]").forEach((el) => {
        const key = el.getAttribute("data-node-key");
        const row = el.closest(".p-tree-node-content");
        if (!key || !row) return;
        const prev = first.get(key);
        if (!prev) return;
        const now = row.getBoundingClientRect();
        const dx = prev.left - now.left;
        const dy = prev.top - now.top;
        if (!dx && !dy) return;
        row.style.transition = "none";
        row.style.transform = `translate(${dx}px, ${dy}px)`;
        rows.push(row);
      });
      if (rows.length === 0) return;
      void root.offsetHeight;
      for (const row of rows) {
        row.style.transition = "transform 0.22s cubic-bezier(0.2, 0, 0, 1)";
        row.style.transform = "";
      }
      window.setTimeout(() => {
        for (const row of rows) {
          row.style.transition = "";
          row.style.transform = "";
        }
      }, 280);
    }
    const invalidDropKey = ref(null);
    const dropMessage = ref(null);
    let dropMessageTimer;
    function showDropMessage(reason) {
      dropMessage.value = reason || "Verschieben an dieser Stelle nicht möglich.";
      if (dropMessageTimer) window.clearTimeout(dropMessageTimer);
      dropMessageTimer = window.setTimeout(() => {
        dropMessage.value = null;
      }, 3e3);
    }
    function findTreeNode(key) {
      if (!key) return null;
      const stack = [...ctxTreeNodes.value || []];
      while (stack.length) {
        const n = stack.pop();
        if (!n) continue;
        if (n.key === key) return n;
        if (n.children) stack.push(...n.children);
      }
      return null;
    }
    function resolveDraggingObject() {
      const root = treeContainerRef.value;
      const src = root?.querySelector('.p-tree-node-content[data-p-dragging="true"]');
      const key = src?.querySelector("[data-node-key]")?.getAttribute("data-node-key") ?? null;
      return findTreeNode(key)?.data ?? null;
    }
    function onNodeDragEnter(e) {
      const target = e?.node;
      if (!target || target.kind === "resource" || !target.data) {
        invalidDropKey.value = null;
        return;
      }
      const dragged = resolveDraggingObject();
      if (!dragged) {
        invalidDropKey.value = null;
        return;
      }
      const beside = ctx.canMoveBeside?.(dragged, target.data)?.ok ?? true;
      const into = ctx.canDropInto?.(dragged, target.data)?.ok ?? false;
      invalidDropKey.value = beside || into ? null : target.key;
    }
    function clearDragFeedback() {
      invalidDropKey.value = null;
    }
    function performMove(fn) {
      const first = captureRowRects();
      if (fn()) animateReorder(first);
    }
    function onTreeNodeDrop(event) {
      clearDragFeedback();
      const dragNode = event?.dragNode;
      const dropNode = event?.dropNode;
      const draggedObj = dragNode?.data;
      if (!draggedObj || dragNode?.kind === "resource") return;
      if (!dropNode || dropNode === dragNode) return;
      if (dropNode.kind === "resource") {
        performMove(() => !!ctx.moveToResource?.(draggedObj, dropNode.resource));
        return;
      }
      if (!dropNode.data) return;
      const zone = getDropZone(event);
      if (zone === "into") {
        const res = ctx.canDropInto?.(draggedObj, dropNode.data) ?? { ok: false, refs: [] };
        if (!res.ok) {
          showDropMessage(res.reason);
          return;
        }
        if (res.refs.length === 1) {
          performMove(() => !!ctx.moveInto?.(draggedObj, dropNode.data, res.refs[0]));
        } else {
          openIntoDialog(draggedObj, dropNode.data, res.refs);
        }
        return;
      }
      const check = ctx.canMoveBeside?.(draggedObj, dropNode.data) ?? { ok: true };
      if (!check.ok) {
        showDropMessage(check.reason);
        return;
      }
      performMove(() => !!ctx.moveObjectBeside?.(draggedObj, dropNode.data, zone === "after"));
    }
    function focusTree(event) {
      const ziel = event.currentTarget;
      if (event.target?.closest?.('input, textarea, [contenteditable="true"]')) return;
      if (ziel && !ziel.contains(document.activeElement)) ziel.focus({ preventScroll: true });
    }
    function handleClipboardShortcut(event) {
      if (!(event.ctrlKey || event.metaKey) || event.shiftKey || event.altKey) return;
      const ziel = event.target;
      if (ziel?.closest?.('input, textarea, [contenteditable="true"]')) return;
      const taste = event.key.toLowerCase();
      const knoten = ctxSelectedNode.value;
      const objekt = knoten?.data;
      const hatAuswahl = Object.keys(ctx.selectedKeys?.value ?? {}).length > 0;
      const resource = !knoten && hatAuswahl ? ctx.activeResource?.value ?? null : null;
      if (taste === "c" || taste === "x") {
        if (!objekt) return;
        if (taste === "c") ctx.copyToClipboard?.(objekt);
        else ctx.cutToClipboard?.(objekt);
      } else if (taste === "v") {
        if (resource) {
          if (!ctx.canPasteIntoResource?.(resource)?.ok) return;
          ctx.pasteIntoResource?.(resource);
        } else {
          if (!objekt) return;
          pasteIntoObject(objekt);
        }
      } else {
        return;
      }
      event.preventDefault();
    }
    const showIntoDialog = ref(false);
    const intoDragged = ref(null);
    const intoTarget = ref(null);
    const intoRefs = ref([]);
    const intoMode = ref("move");
    function openIntoDialog(dragged, target, refs, mode = "move") {
      intoDragged.value = dragged;
      intoTarget.value = target;
      intoRefs.value = refs;
      intoMode.value = mode;
      showIntoDialog.value = true;
    }
    function closeIntoDialog() {
      showIntoDialog.value = false;
      intoDragged.value = null;
      intoTarget.value = null;
      intoRefs.value = [];
    }
    function chooseIntoRef(ref2) {
      const dragged = intoDragged.value;
      const target = intoTarget.value;
      const mode = intoMode.value;
      closeIntoDialog();
      if (!target || !ref2) return;
      if (mode === "paste") {
        ctx.pasteInto?.(target, ref2);
        return;
      }
      if (dragged) performMove(() => !!ctx.moveInto?.(dragged, target, ref2));
    }
    function pasteIntoObject(target) {
      const check = ctx.canPasteInto?.(target) ?? { ok: false, refs: [] };
      if (!check.ok) {
        showDropMessage(check.reason);
        return false;
      }
      if (check.refs.length > 1 && !check.origin) {
        openIntoDialog(null, target, check.refs, "paste");
        return true;
      }
      return !!ctx.pasteInto?.(target);
    }
    function refLabel(ref2) {
      return ref2?.getName?.() ?? "Referenz";
    }
    function refTypeLabel(ref2) {
      const t = typeof ref2?.getEReferenceType === "function" ? ref2.getEReferenceType() : ref2?.getEType?.();
      return t?.getName?.() ?? "";
    }
    const showNewResourceDialog = ref(false);
    const newResourceName = ref("new-resource");
    const newResourcePath = ref("instances");
    const newResourcePreview = computed(() => {
      const folder = newResourcePath.value.trim().replace(/^\/+|\/+$/g, "");
      const base = (newResourceName.value.trim() || "resource").toLowerCase().replace(/[^a-z0-9äöüß_-]/gi, "-").replace(/-+/g, "-").replace(/^-|-$/g, "") || "resource";
      return (folder ? `${folder}/` : "") + base + ".xmi";
    });
    function createResourcePrompt() {
      newResourceName.value = "new-resource";
      newResourcePath.value = "instances";
      showNewResourceDialog.value = true;
    }
    function confirmNewResource() {
      const name = newResourceName.value.trim();
      if (!name) return;
      ctx.createResource?.(name, newResourcePath.value.trim());
      showNewResourceDialog.value = false;
    }
    const editorConfigService = computed(() => tsm?.getService("gene.editor.config"));
    const newResourceWorkspaceInfo = computed(() => {
      const ec = editorConfigService.value;
      const entry = ec?.workspaceFileEntry?.value;
      const path = ec?.workspaceFilePath?.value;
      if (!entry || !path) return null;
      const lastSlash = path.lastIndexOf("/");
      const parentPath = lastSlash > 0 ? path.substring(0, lastSlash) : "";
      return { parentPath, sourceId: entry.sourceId };
    });
    function collectResourceFolders(entries, basePath, prefix, options) {
      if (!entries) return;
      for (const entry of entries) {
        if (!entry.isDirectory) continue;
        const entryPath = entry.path || "";
        if (basePath && !entryPath.startsWith(basePath)) continue;
        const relativePath = basePath ? entryPath.substring(basePath.length + 1) : entryPath;
        if (!relativePath || relativePath.startsWith(".")) continue;
        const indent = prefix ? `${prefix}/${entry.name}` : entry.name;
        if (!options.some((o) => o.value === relativePath)) options.push({ label: indent, value: relativePath });
        if (entry.children) collectResourceFolders(entry.children, basePath, indent, options);
      }
    }
    const folderOptions = computed(() => {
      const options = [
        { label: "/ (workspace root)", value: "" },
        { label: "instances", value: "instances" }
      ];
      const geneFS = tsm?.getService("gene.filesystem");
      const info = newResourceWorkspaceInfo.value;
      if (geneFS && info) {
        const source = geneFS.sources?.value?.find((s) => s.id === info.sourceId);
        if (source?.data?.entries) collectResourceFolders(source.data.entries, info.parentPath, "", options);
      }
      const cur = newResourcePath.value?.trim();
      if (cur && !options.some((o) => o.value === cur)) options.push({ label: `${cur} (new)`, value: cur });
      return options;
    });
    function renameResourcePrompt(res) {
      const cur = ctxMenuNode.value?.label || "";
      const name = window.prompt("Rename resource:", cur);
      if (name && name.trim()) ctx.renameResource?.(res, name.trim());
    }
    const isDragOver = ref(false);
    const showNewInstanceDialog = ref(false);
    const selectedClass = ref(null);
    const classDropdown = ref(null);
    const classDropdownOpen = ref(false);
    async function openClassDropdown() {
      await nextTick();
      classDropdown.value?.show?.();
    }
    function focusClassFilter() {
      classDropdownOpen.value = true;
      requestAnimationFrame(() => {
        classDropdown.value?.$refs?.filterInput?.$el?.focus?.();
      });
    }
    function createOnEnter(event) {
      if (classDropdownOpen.value || !selectedClass.value) return;
      event.preventDefault();
      event.stopPropagation();
      handleCreateRootInstance();
    }
    const showViewsEditor = ref(false);
    ref(null);
    computed(() => {
      const items = [
        {
          label: "Kein Filter",
          icon: views.activeView.value ? void 0 : "pi pi-check",
          command: () => views.setActiveView(null)
        },
        { separator: true }
      ];
      for (const v of views.views.value) {
        if (v.enabled) {
          items.push({
            label: v.name,
            icon: views.activeView.value?.id === v.id ? "pi pi-check" : void 0,
            command: () => views.setActiveView(v.id)
          });
        }
      }
      return items;
    });
    const addMenu = ref(null);
    const addMenuItems = computed(() => {
      const items = [
        { label: "New Instance", icon: "pi pi-plus", command: () => {
          showNewInstanceDialog.value = true;
        } }
      ];
      if (canManageResources.value) {
        items.push({ label: "New Resource…", icon: "pi pi-box", command: () => createResourcePrompt() });
      }
      return items;
    });
    const views = ctx.views ?? useSharedViews();
    const availableClasses = computed(() => {
      const classes = [];
      for (const pkg of ctxAllPackages.value) {
        const concreteClasses = ctx.getConcreteClasses(pkg);
        classes.push(...concreteClasses);
      }
      if (views.activeView.value) {
        return classes.filter((cls) => !views.isTypeHidden(cls.eClass));
      }
      return classes;
    });
    const hasModels = computed(() => ctxAllPackages.value.length > 0);
    computed(() => ctxTreeNodes.value.length > 0);
    const canManageResources = computed(() => typeof ctx.createResource === "function");
    computed(() => ctx.mode === "instance");
    const toolbarActions = ref([]);
    ref({});
    function loadToolbarActions() {
      const actionRegistry = tsm?.getService("gene.action.registry");
      if (!actionRegistry) return;
      const perspectiveManager = tsm?.getService("ui.registry.perspectives");
      const perspectiveId = perspectiveManager?.state?.currentPerspectiveId || "";
      toolbarActions.value = actionRegistry.getActionsForPerspective(perspectiveId);
    }
    function initToolbarActions() {
      const actionRegistry = tsm?.getService("gene.action.registry");
      if (actionRegistry?.onChange) {
        actionRegistry.onChange(() => loadToolbarActions());
        loadToolbarActions();
      } else {
        setTimeout(initToolbarActions, 500);
      }
    }
    initToolbarActions();
    function isSubtypeOf(subClass, superClass) {
      if (subClass === superClass) return true;
      try {
        const superTypes = typeof subClass.getESuperTypes === "function" ? subClass.getESuperTypes() : [];
        if (superTypes && (Array.isArray(superTypes) || superTypes[Symbol.iterator])) {
          for (const superType of superTypes) {
            if (isSubtypeOf(superType, superClass)) return true;
          }
        }
      } catch (e) {
      }
      return false;
    }
    function resolveReferenceType(ref2) {
      if (typeof ref2.getEReferenceType === "function") {
        try {
          const resolved = ref2.getEReferenceType();
          if (resolved && typeof resolved.getEAllStructuralFeatures === "function") {
            return resolved;
          }
        } catch {
        }
      }
      const eType = ref2.getEType();
      if (!eType) return null;
      if (typeof eType.getEAllStructuralFeatures === "function") {
        return eType;
      }
      if (typeof eType.eIsProxy === "function" && eType.eIsProxy()) {
        const proxyURI = eType.eProxyURI?.()?.toString?.() || "";
        const hashIdx = proxyURI.indexOf("#//");
        if (hashIdx >= 0) {
          const nsURI = proxyURI.substring(0, hashIdx);
          const className = proxyURI.substring(hashIdx + 3);
          for (const pkg of ctxAllPackages.value) {
            if (pkg.nsURI === nsURI) {
              const concreteClasses = ctx.getConcreteClasses(pkg);
              const found = concreteClasses.find((c) => c.name === className);
              if (found) return found.eClass;
              const classifier = pkg.ePackage.getEClassifier?.(className);
              if (classifier && typeof classifier.getEAllStructuralFeatures === "function") {
                return classifier;
              }
            }
          }
        }
      }
      return null;
    }
    function modelBrowser() {
      return tsm?.getService("ui.model-browser.composables");
    }
    function packagePathOf(eClass) {
      return modelBrowser()?.packagePathOf?.(eClass) ?? "";
    }
    function modelOf(eClass) {
      const path = packagePathOf(eClass) || String(eClass?.getEPackage?.()?.getName?.() ?? "");
      return path.split(".")[0] ?? path;
    }
    const zeigeKlassenauswahl = ref(false);
    const klassenauswahlOptionen = shallowRef([]);
    const klassenauswahlStart = shallowRef(null);
    const klassenauswahlZiel = ref("");
    function classInfo(eClass) {
      const name = String(eClass.getName?.() ?? "");
      const caption = captionOf(eClass);
      const path = packagePathOf(eClass);
      return {
        eClass,
        name,
        title: caption ?? name,
        caption,
        doc: documentationOf(eClass),
        path,
        model: modelOf(eClass),
        haystack: `${name} ${caption ?? ""} ${path}`.toLowerCase(),
        preferred: !!props.preferredClass?.(eClass)
      };
    }
    function oeffneKlassenauswahl(only) {
      const refs = ctx.getAvailableContainmentRefs();
      const container = toRaw(ctxSelectedObject.value)?.eClass?.() ?? null;
      const infos = /* @__PURE__ */ new Map();
      const infoOf = (c) => infos.get(c) ?? infos.set(c, classInfo(c)).get(c);
      const options = refs.map((ref2) => {
        const classes = getValidClassesForRef(ref2);
        const names = intendedChildClassNames(container, String(ref2.getName?.()));
        return {
          ref: ref2,
          name: getElementName(ref2),
          classes: classes.map(infoOf),
          intended: new Set(names ? classes.filter((c) => isOfNamedKind(c, names)) : [])
        };
      }).filter((o) => o.classes.length > 0);
      if (!options.length) return;
      klassenauswahlOptionen.value = options;
      klassenauswahlStart.value = (options.find((o) => o.intended.size) ?? options.find((o) => o.classes.some((i) => i.preferred)) ?? [...options].sort((a, b) => b.classes.length - a.classes.length)[0]).ref;
      klassenauswahlZiel.value = String(ctxSelectedNode.value?.label ?? "");
      zeigeKlassenauswahl.value = true;
    }
    function waehleKlasse(eClass, ref2) {
      zeigeKlassenauswahl.value = false;
      handleAddChild(eClass, ref2);
      klassenauswahlOptionen.value = [];
    }
    function getValidClassesForRef(ref2) {
      const refType = resolveReferenceType(ref2);
      if (!refType) return [];
      const result = [];
      if (typeof refType.isAbstract === "function" && !refType.isAbstract() && typeof refType.isInterface === "function" && !refType.isInterface()) {
        result.push(refType);
      }
      for (const pkg of ctxAllPackages.value) {
        const concreteClasses = ctx.getConcreteClasses(pkg);
        for (const classInfo2 of concreteClasses) {
          if (classInfo2.eClass !== refType && isSubtypeOf(classInfo2.eClass, refType)) {
            if (!result.includes(classInfo2.eClass)) {
              result.push(classInfo2.eClass);
            }
          }
        }
      }
      if (views.activeView.value) {
        return result.filter((cls) => !views.isTypeHidden(cls));
      }
      return result;
    }
    function isAtlasConnected() {
      const upload = tsm?.getService?.("gene.atlas.upload");
      if (!upload?.getConnections) return false;
      try {
        return upload.getConnections().some((c) => c.status === "connected");
      } catch {
        return false;
      }
    }
    function resourceFileName(res) {
      const uri = toRaw(res)?.getURI?.()?.toString?.() || "instances.xmi";
      const name = uri.split("/").pop() || uri;
      return name.includes(".") ? name : `${name}.xmi`;
    }
    function uploadResourceToAtlas(res) {
      const openDialog = tsm?.getService?.("gene.atlas.openUpload");
      if (!openDialog) {
        console.warn("[InstanceTree] Atlas upload dialog not available");
        return;
      }
      try {
        const content = toRaw(res).saveToString();
        openDialog(content, resourceFileName(res), "object");
      } catch (e) {
        console.error("[InstanceTree] Resource could not be serialized:", e);
      }
    }
    const contextMenuItems = computed(() => {
      const menuNode = ctxMenuNode.value;
      if (menuNode?.kind === "resource") {
        const res = menuNode.resource;
        const paste = ctx.canPasteIntoResource?.(res) ?? { ok: false, reason: "Nicht verfügbar." };
        return [
          newInstanceItem(),
          { separator: true },
          {
            label: paste.ok ? "Paste" : `Paste (${paste.reason ?? "nicht möglich"})`,
            icon: "pi pi-clipboard",
            disabled: !paste.ok,
            command: () => {
              ctx.pasteIntoResource?.(res);
            }
          },
          { separator: true },
          { label: "Save…", icon: "pi pi-save", command: () => eventBus?.emit("save-instances-request") },
          ...isAtlasConnected() ? [{
            label: "In den Model Atlas…",
            icon: "pi pi-cloud-upload",
            command: () => uploadResourceToAtlas(res)
          }] : [],
          { label: "Rename…", icon: "pi pi-pencil", command: () => renameResourcePrompt(res) },
          { label: "Delete Resource", icon: "pi pi-trash", command: () => ctx.deleteResource?.(res) }
        ];
      }
      if (!ctxSelectedNode.value) return [];
      const items = [];
      const selectedObject = ctxSelectedObject.value;
      const extras = selectedObject && props.contextMenuExtras ? props.contextMenuExtras(toRaw(selectedObject)) : [];
      if (extras.length > 0) {
        items.push(...extras);
        items.push({ separator: true });
      }
      const containmentRefs = ctx.getAvailableContainmentRefs();
      if (containmentRefs.length > 0) {
        const options = containmentRefs.map((ref2) => ({ ref: ref2, classes: getValidClassesForRef(ref2) })).filter((o) => o.classes.length);
        const only = options.length === 1 && options[0].classes.length === 1 ? options[0] : null;
        items.push({
          label: only ? `Add ${only.classes[0].getName?.()}` : "Add Child…",
          icon: "pi pi-plus",
          disabled: options.length === 0,
          command: () => only ? handleAddChild(only.classes[0], only.ref) : oeffneKlassenauswahl()
        });
      }
      items.push({ separator: true });
      items.push({
        label: "Delete",
        icon: "pi pi-trash",
        disabled: false,
        command: handleDelete
      });
      const clipObj = ctxSelectedNode.value?.data;
      if (clipObj) {
        const paste = ctx.canPasteInto?.(clipObj) ?? { ok: false, reason: "Nicht verfügbar." };
        items.push({ separator: true });
        items.push({
          label: "Copy",
          icon: "pi pi-copy",
          command: () => ctx.copyToClipboard?.(clipObj)
        });
        items.push({
          label: "Cut",
          icon: "pi pi-scissors",
          command: () => ctx.cutToClipboard?.(clipObj)
        });
        items.push({
          // Der Grund steht im Eintrag: ein ausgegrauter Menüpunkt ohne
          // Erklärung lässt den Nutzer weiter probieren.
          label: paste.ok ? "Paste" : `Paste (${paste.reason ?? "nicht möglich"})`,
          icon: "pi pi-clipboard",
          disabled: !paste.ok,
          command: () => {
            pasteIntoObject(clipObj);
          }
        });
      }
      const setIconData = ctxSelectedNode.value?.data;
      const setIconEClass = typeof setIconData?.eClass === "function" ? setIconData.eClass() : null;
      if (setIconEClass) {
        items.push({
          label: "Set Icon…",
          icon: "pi pi-palette",
          command: () => {
            const nsUri = setIconEClass.getEPackage?.()?.getNsURI?.() || "";
            const targetType = `${nsUri}#${setIconEClass.getName()}`;
            const commandRegistry = tsm?.getService("gene.command.registry");
            commandRegistry?.execute("instance.setIcon", { targetType });
          }
        });
      }
      const moveData = ctxSelectedNode.value?.data;
      const moveTargets = (ctx.resources?.value || []).filter((ri) => {
        try {
          return ri.resource !== moveData?.eResource?.();
        } catch {
          return true;
        }
      });
      if (moveData && moveTargets.length > 0) {
        items.push({
          label: "Move to Resource",
          icon: "pi pi-arrow-right",
          items: moveTargets.map((ri) => ({
            label: ri.name,
            icon: "pi pi-folder",
            command: () => ctx.moveToResource?.(moveData, ri.resource)
          }))
        });
      }
      const selectedData = ctxSelectedNode.value?.data;
      if (selectedData && tsm) {
        const actionRegistry = tsm.getService("gene.action.registry");
        const actionManager = tsm.getService("gene.action.manager");
        if (actionRegistry && actionManager) {
          const perspectiveManager = tsm.getService("ui.registry.perspectives");
          const perspectiveId = perspectiveManager?.state?.currentPerspectiveId || "";
          const availableActions = actionRegistry.getActionsForObject(selectedData, perspectiveId);
          if (availableActions.length > 0) {
            items.push({ separator: true });
            items.push({
              label: "Actions",
              icon: "pi pi-bolt",
              items: availableActions.map((ra) => ({
                label: ra.definition.label || ra.definition.actionId,
                icon: ra.definition.icon?.cssClass || "pi pi-play",
                disabled: !actionManager.canExecute(ra.definition.actionId, {
                  selectedObject: selectedData,
                  selectedObjects: [selectedData],
                  perspectiveId,
                  timestamp: /* @__PURE__ */ new Date()
                }),
                command: async () => {
                  const result = await actionManager.execute(ra.definition.actionId, {
                    selectedObject: selectedData,
                    selectedObjects: [selectedData],
                    perspectiveId,
                    timestamp: /* @__PURE__ */ new Date()
                  });
                  if (result.status === "SUCCESS") {
                    console.log(`[Action] ${ra.definition.label}: Success`, result.logs);
                  } else if (result.status === "ERROR") {
                    console.error(`[Action] ${ra.definition.label}: Error`, result.logs);
                  }
                  for (const artifact of result.artifacts || []) {
                    handleActionArtifact(artifact);
                  }
                }
              }))
            });
          }
        }
      }
      if (views.activeView.value) {
        items.push({ separator: true });
        const selectedData2 = ctxSelectedNode.value?.data;
        if (selectedData2) {
          const eClass = typeof selectedData2.eClass === "function" ? selectedData2.eClass() : null;
          if (eClass) {
            items.push({
              label: `Hide "${getElementName(eClass)}" Type`,
              icon: "pi pi-eye-slash",
              command: () => {
                views.hideTypeByClass(eClass, "TYPE_ONLY");
              }
            });
            items.push({
              label: `Hide "${getElementName(eClass)}" & Subtypes`,
              icon: "pi pi-eye-slash",
              command: () => {
                views.hideTypeByClass(eClass, "TYPE_AND_SUBTYPES");
              }
            });
          }
          items.push({
            label: "Hide This Element",
            icon: "pi pi-eye-slash",
            command: () => {
              views.hideElementByObject(selectedData2);
            }
          });
        }
      }
      return items;
    });
    function handleActionArtifact(artifact) {
      switch (artifact.type) {
        case "FILE":
          if (artifact.handling === "DOWNLOAD" && artifact.content) {
            const blob = artifact.content instanceof Blob ? artifact.content : new Blob([artifact.content]);
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = artifact.fileName || "download";
            a.click();
            URL.revokeObjectURL(url);
          }
          break;
        case "VALIDATION_MESSAGES":
          console.log("[Action] Validation result:", artifact.messages?.length, "issue(s)");
          break;
        case "MARKDOWN":
          console.log("[Action] Markdown result:", artifact.content);
          break;
        case "XMI":
          console.log("[Action] XMI result:", artifact.xmiContent?.substring(0, 200));
          break;
        default:
          console.log("[Action] Artifact:", artifact.type, artifact);
      }
    }
    function handleNodeSelect(node) {
      ctx.selectNode(node);
      emit("object-select", node?.kind === "resource" ? null : node.data);
    }
    function handleContextMenu(event) {
      contextMenu.value?.show(event);
    }
    function handleAddChild(eClass, ref2) {
      const newObj = ctx.createChildInSelected(eClass, ref2);
      if (newObj) {
        emit("object-create", newObj);
      }
    }
    function handleDelete() {
      const obj = ctxSelectedObject.value;
      if (obj && ctx.deleteSelected()) {
        emit("object-delete", obj);
        emit("object-select", null);
      }
    }
    function handleDragOver(event) {
      if (event.dataTransfer?.types.includes("application/x-eclass")) {
        event.preventDefault();
        isDragOver.value = true;
      }
    }
    function handleDragLeave() {
      isDragOver.value = false;
    }
    function handleDrop(event) {
      isDragOver.value = false;
      const qualifiedName = event.dataTransfer?.getData("application/x-eclass");
      if (!qualifiedName) return;
      const classInfo2 = ctx.findClass(qualifiedName);
      if (!classInfo2) {
        console.warn(`Class not found: ${qualifiedName}`);
        return;
      }
      if (ctxSelectedObject.value) {
        const containmentRefs = ctx.getAvailableContainmentRefs();
        for (const ref2 of containmentRefs) {
          const refType = ref2.getEType();
          if (refType && isSubtypeOf(classInfo2.eClass, refType)) {
            handleAddChild(classInfo2.eClass, ref2);
            return;
          }
        }
      }
      try {
        const factory = classInfo2.eClass.getEPackage().getEFactoryInstance();
        const newObj = factory.create(classInfo2.eClass);
        ctx.addRootObject(newObj);
        emit("object-create", newObj);
      } catch (e) {
        console.warn(`Could not create root instance for ${qualifiedName}:`, e);
      }
    }
    function createRootOf(classInfo2) {
      const eClass = classInfo2.eClass;
      const factory = eClass.getEPackage().getEFactoryInstance();
      const newObj = factory.create(eClass);
      ctx.addRootObject(newObj);
      emit("object-create", newObj);
    }
    function handleCreateRootInstance() {
      if (!selectedClass.value) return;
      createRootOf(selectedClass.value);
      showNewInstanceDialog.value = false;
      selectedClass.value = null;
    }
    function newInstanceItem() {
      const classes = availableClasses.value;
      if (classes.length > 0 && classes.length <= MAX_CLASSES_IN_MENU) {
        return {
          label: "New Instance",
          icon: "pi pi-plus",
          items: classes.map((cls) => ({
            label: cls.name,
            icon: "pi pi-circle",
            command: () => createRootOf(cls)
          }))
        };
      }
      return {
        label: "New Instance…",
        icon: "pi pi-plus",
        disabled: classes.length === 0,
        command: () => {
          showNewInstanceDialog.value = true;
        }
      };
    }
    watch(ctxSelectedObject, (obj) => {
      emit("object-select", obj);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(
        "div",
        {
          class: normalizeClass(["instance-tree", { "drag-over": unref(isDragOver) }]),
          onDragover: handleDragOver,
          onDragleave: handleDragLeave,
          onDrop: handleDrop
        },
        [
          createCommentVNode(" No models loaded "),
          !unref(hasModels) ? (openBlock(), createElementBlock("div", _hoisted_1$4, [..._cache[20] || (_cache[20] = [
            createElementVNode(
              "i",
              { class: "pi pi-box" },
              null,
              -1
              /* CACHED */
            ),
            createElementVNode(
              "p",
              null,
              "No models loaded",
              -1
              /* CACHED */
            ),
            createElementVNode(
              "p",
              { class: "hint" },
              "Add a .ecore model from the File Explorer first",
              -1
              /* CACHED */
            )
          ])])) : unref(ctxTreeNodes).length === 0 ? (openBlock(), createElementBlock(
            Fragment,
            { key: 1 },
            [
              createCommentVNode(" Empty tree (no instances) "),
              createElementVNode("div", _hoisted_2$4, [
                _cache[21] || (_cache[21] = createElementVNode(
                  "i",
                  { class: "pi pi-plus-circle" },
                  null,
                  -1
                  /* CACHED */
                )),
                _cache[22] || (_cache[22] = createElementVNode(
                  "p",
                  null,
                  "No instances",
                  -1
                  /* CACHED */
                )),
                _cache[23] || (_cache[23] = createElementVNode(
                  "p",
                  { class: "hint" },
                  "Click + to create an instance, or drag a class from the Model Browser",
                  -1
                  /* CACHED */
                )),
                createVNode(unref(Button), {
                  label: "New Instance",
                  icon: "pi pi-plus",
                  size: "small",
                  onClick: _cache[0] || (_cache[0] = ($event) => showNewInstanceDialog.value = true)
                }),
                unref(canManageResources) ? (openBlock(), createBlock(unref(Button), {
                  key: 0,
                  label: "New Resource",
                  icon: "pi pi-folder-plus",
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  onClick: createResourcePrompt
                })) : createCommentVNode("v-if", true)
              ])
            ],
            2112
            /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
          )) : (openBlock(), createElementBlock(
            Fragment,
            { key: 2 },
            [
              createCommentVNode(" Instance tree "),
              createCommentVNode(" pointerdown holt den Fokus in den Baum, sonst kommen die\n         Tastenkuerzel nach einem Klick nicht an (#63) "),
              createElementVNode(
                "div",
                {
                  class: "tree-container",
                  ref_key: "treeContainerRef",
                  ref: treeContainerRef,
                  tabindex: "-1",
                  onPointerdown: focusTree,
                  onKeydown: handleClipboardShortcut,
                  onDragendCapture: clearDragFeedback
                },
                [
                  createElementVNode("div", _hoisted_3$3, [
                    _cache[24] || (_cache[24] = createElementVNode(
                      "i",
                      { class: "pi pi-search" },
                      null,
                      -1
                      /* CACHED */
                    )),
                    withDirectives(createElementVNode(
                      "input",
                      {
                        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(search) ? search.value = $event : null),
                        type: "search",
                        placeholder: "Objekt suchen …",
                        "aria-label": "Objekte durchsuchen",
                        "data-testid": "InstanceTree.Search",
                        onKeydown: [
                          _cache[2] || (_cache[2] = withKeys(($event) => search.value = "", ["escape"])),
                          _cache[3] || (_cache[3] = withModifiers(() => {
                          }, ["stop"]))
                        ]
                      },
                      null,
                      544
                      /* NEED_HYDRATION, NEED_PATCH */
                    ), [
                      [vModelText, unref(search)]
                    ])
                  ]),
                  unref(searchQuery) && unref(shownNodes).length === 0 ? (openBlock(), createElementBlock(
                    "div",
                    _hoisted_4$3,
                    "Nichts gefunden für „" + toDisplayString(unref(search).trim()) + "“",
                    1
                    /* TEXT */
                  )) : createCommentVNode("v-if", true),
                  createVNode(unref(Tree), {
                    value: unref(shownNodes),
                    selectionKeys: unref(ctxSelectedKeys),
                    "onUpdate:selectionKeys": _cache[7] || (_cache[7] = ($event) => isRef(ctxSelectedKeys) ? ctxSelectedKeys.value = $event : null),
                    expandedKeys: unref(treeExpandedKeys),
                    "onUpdate:expandedKeys": _cache[8] || (_cache[8] = ($event) => isRef(treeExpandedKeys) ? treeExpandedKeys.value = $event : null),
                    selectionMode: "single",
                    draggableNodes: true,
                    droppableNodes: true,
                    onNodeSelect: handleNodeSelect,
                    onNodeDrop: onTreeNodeDrop,
                    onNodeDragenter: onNodeDragEnter,
                    onNodeDragleave: clearDragFeedback,
                    class: "emf-tree"
                  }, {
                    default: withCtx(({ node }) => [
                      createElementVNode("div", {
                        class: normalizeClass(["tree-node", {
                          "tree-node--resource": node.kind === "resource",
                          "tree-node--invalid-drop": node.key === unref(invalidDropKey),
                          "tree-node--current": node.key === unref(currentKey),
                          "tree-node--dimmed": node.kind !== "resource" && !!__props.nodeDimmed && __props.nodeDimmed(node.data)
                        }]),
                        "data-node-key": node.key,
                        "data-testid": node.kind !== "resource" && __props.nodeTestId ? __props.nodeTestId(node.data) : void 0,
                        "data-depth": node.kind !== "resource" && __props.nodeTestId ? depthOf(node.data) : void 0,
                        "aria-current": node.key === unref(currentKey) ? "true" : void 0,
                        onContextmenu: withModifiers(($event) => onNodeContextMenu(node, $event), ["prevent"])
                      }, [
                        node.kind === "resource" ? (openBlock(), createElementBlock(
                          Fragment,
                          { key: 0 },
                          [
                            _cache[25] || (_cache[25] = createElementVNode(
                              "i",
                              { class: "node-icon node-icon--resource pi pi-box" },
                              null,
                              -1
                              /* CACHED */
                            )),
                            createElementVNode("span", {
                              class: "node-label node-label--resource",
                              title: node.uri
                            }, toDisplayString(node.label), 9, _hoisted_6$3),
                            node.dirty ? (openBlock(), createElementBlock("span", _hoisted_7$2, "●")) : createCommentVNode("v-if", true)
                          ],
                          64
                          /* STABLE_FRAGMENT */
                        )) : (openBlock(), createElementBlock(
                          Fragment,
                          { key: 1 },
                          [
                            node.iconDataUrl ? (openBlock(), createElementBlock("img", {
                              key: 0,
                              src: node.iconDataUrl,
                              class: "node-icon node-icon--img",
                              alt: ""
                            }, null, 8, _hoisted_8$2)) : node.iconClass ? (openBlock(), createElementBlock(
                              "i",
                              {
                                key: 1,
                                class: normalizeClass([node.iconClass, "node-icon"])
                              },
                              null,
                              2
                              /* CLASS */
                            )) : createCommentVNode("v-if", true),
                            __props.typeAsTag ? (openBlock(), createElementBlock(
                              Fragment,
                              { key: 2 },
                              [
                                createElementVNode("span", {
                                  class: "node-label node-label--tagged",
                                  title: node.xmiId ? `XMI-ID: ${node.xmiId}` : void 0
                                }, toDisplayString(nameOf(node)), 9, _hoisted_9$2),
                                !__props.hideTypeTag || !__props.hideTypeTag(node.data) ? (openBlock(), createElementBlock(
                                  "span",
                                  _hoisted_10$2,
                                  toDisplayString(typeOf(node)),
                                  1
                                  /* TEXT */
                                )) : createCommentVNode("v-if", true)
                              ],
                              64
                              /* STABLE_FRAGMENT */
                            )) : (openBlock(), createElementBlock("span", {
                              key: 3,
                              class: "node-label",
                              title: node.xmiId ? `XMI-ID: ${node.xmiId}` : void 0
                            }, toDisplayString(node.label), 9, _hoisted_11$2))
                          ],
                          64
                          /* STABLE_FRAGMENT */
                        )),
                        createCommentVNode(` The row's menu: right click, or the "more" button shown on hover `),
                        createElementVNode(
                          "span",
                          {
                            class: "node-actions",
                            onClick: _cache[4] || (_cache[4] = withModifiers(() => {
                            }, ["stop"])),
                            onDblclick: _cache[5] || (_cache[5] = withModifiers(() => {
                            }, ["stop"])),
                            onMousedown: _cache[6] || (_cache[6] = withModifiers(() => {
                            }, ["stop"]))
                          },
                          [
                            createElementVNode("button", {
                              class: "node-action",
                              title: "Mehr",
                              onClick: ($event) => onNodeContextMenu(node, $event)
                            }, [..._cache[26] || (_cache[26] = [
                              createElementVNode(
                                "i",
                                { class: "pi pi-ellipsis-h" },
                                null,
                                -1
                                /* CACHED */
                              )
                            ])], 8, _hoisted_12$2)
                          ],
                          32
                          /* NEED_HYDRATION */
                        )
                      ], 42, _hoisted_5$3)
                    ]),
                    _: 1
                    /* STABLE */
                  }, 8, ["value", "selectionKeys", "expandedKeys"]),
                  createCommentVNode(" Transient feedback when a drop was rejected "),
                  createVNode(Transition, { name: "drop-msg" }, {
                    default: withCtx(() => [
                      unref(dropMessage) ? (openBlock(), createElementBlock("div", _hoisted_13$2, [
                        _cache[27] || (_cache[27] = createElementVNode(
                          "i",
                          { class: "pi pi-ban" },
                          null,
                          -1
                          /* CACHED */
                        )),
                        createElementVNode(
                          "span",
                          null,
                          toDisplayString(unref(dropMessage)),
                          1
                          /* TEXT */
                        )
                      ])) : createCommentVNode("v-if", true)
                    ]),
                    _: 1
                    /* STABLE */
                  })
                ],
                544
                /* NEED_HYDRATION, NEED_PATCH */
              )
            ],
            2112
            /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
          )),
          createCommentVNode(" Drag overlay "),
          unref(isDragOver) ? (openBlock(), createElementBlock("div", _hoisted_14$2, [..._cache[28] || (_cache[28] = [
            createElementVNode(
              "i",
              { class: "pi pi-download" },
              null,
              -1
              /* CACHED */
            ),
            createElementVNode(
              "span",
              null,
              "Drop to create instance",
              -1
              /* CACHED */
            )
          ])])) : createCommentVNode("v-if", true),
          createCommentVNode(" Context Menu "),
          createVNode(unref(ContextMenu), {
            ref_key: "contextMenu",
            ref: contextMenu,
            model: unref(contextMenuItems)
          }, {
            item: withCtx(({ item, props: props2 }) => [
              createElementVNode(
                "a",
                mergeProps(props2.action, { class: "menue-eintrag" }),
                [
                  item.icon ? (openBlock(), createElementBlock(
                    "span",
                    {
                      key: 0,
                      class: normalizeClass([item.icon, "menue-eintrag__icon"])
                    },
                    null,
                    2
                    /* CLASS */
                  )) : createCommentVNode("v-if", true),
                  createElementVNode(
                    "span",
                    _hoisted_15$2,
                    toDisplayString(item.label),
                    1
                    /* TEXT */
                  ),
                  item.paketPfad ? (openBlock(), createElementBlock(
                    "span",
                    _hoisted_16$2,
                    toDisplayString(item.paketPfad),
                    1
                    /* TEXT */
                  )) : createCommentVNode("v-if", true),
                  item.items ? (openBlock(), createElementBlock("span", _hoisted_17$2)) : createCommentVNode("v-if", true)
                ],
                16
                /* FULL_PROPS */
              )
            ]),
            _: 1
            /* STABLE */
          }, 8, ["model"]),
          createCommentVNode(' "Add Child": fields on the left, classes by model on the right (#104) '),
          createVNode(AddChildDialog, {
            visible: unref(zeigeKlassenauswahl),
            "onUpdate:visible": _cache[9] || (_cache[9] = ($event) => isRef(zeigeKlassenauswahl) ? zeigeKlassenauswahl.value = $event : null),
            options: unref(klassenauswahlOptionen),
            start: unref(klassenauswahlStart),
            target: unref(klassenauswahlZiel),
            onChoose: waehleKlasse
          }, null, 8, ["visible", "options", "start", "target"]),
          createCommentVNode(' "+" add menu (New Instance / New Resource) '),
          createVNode(unref(Menu), {
            ref_key: "addMenu",
            ref: addMenu,
            model: unref(addMenuItems),
            popup: true
          }, null, 8, ["model"]),
          createCommentVNode(" New Instance Dialog "),
          createVNode(unref(Dialog), {
            visible: unref(showNewInstanceDialog),
            "onUpdate:visible": _cache[13] || (_cache[13] = ($event) => isRef(showNewInstanceDialog) ? showNewInstanceDialog.value = $event : null),
            header: "Create New Instance",
            modal: true,
            style: { width: "400px" },
            onShow: openClassDropdown
          }, {
            footer: withCtx(() => [
              createVNode(unref(Button), {
                label: "Cancel",
                severity: "secondary",
                onClick: _cache[12] || (_cache[12] = ($event) => showNewInstanceDialog.value = false)
              }),
              createVNode(unref(Button), {
                label: "Create",
                onClick: handleCreateRootInstance,
                disabled: !unref(selectedClass)
              }, null, 8, ["disabled"])
            ]),
            default: withCtx(() => [
              createElementVNode(
                "div",
                {
                  class: "dialog-content",
                  onKeydownCapture: withKeys(createOnEnter, ["enter"])
                },
                [
                  createElementVNode("div", _hoisted_18$2, [
                    _cache[29] || (_cache[29] = createElementVNode(
                      "label",
                      null,
                      "Select Class",
                      -1
                      /* CACHED */
                    )),
                    createVNode(unref(Dropdown), {
                      ref_key: "classDropdown",
                      ref: classDropdown,
                      modelValue: unref(selectedClass),
                      "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => isRef(selectedClass) ? selectedClass.value = $event : null),
                      options: unref(availableClasses),
                      optionLabel: "name",
                      placeholder: "Select a class",
                      filter: "",
                      autoFilterFocus: "",
                      filterFields: ["name", "qualifiedName", "packageInfo.name", "packageInfo.nsURI"],
                      class: "w-full",
                      onShow: focusClassFilter,
                      onHide: _cache[11] || (_cache[11] = ($event) => classDropdownOpen.value = false)
                    }, {
                      option: withCtx(({ option }) => [
                        createElementVNode("div", _hoisted_19$1, [
                          createElementVNode(
                            "span",
                            _hoisted_20$1,
                            toDisplayString(option.name),
                            1
                            /* TEXT */
                          ),
                          createElementVNode(
                            "span",
                            _hoisted_21$1,
                            toDisplayString(option.packageInfo?.nsURI),
                            1
                            /* TEXT */
                          )
                        ])
                      ]),
                      value: withCtx(({ value }) => [
                        value ? (openBlock(), createElementBlock("div", _hoisted_22$1, [
                          createElementVNode(
                            "span",
                            _hoisted_23$1,
                            toDisplayString(value.name),
                            1
                            /* TEXT */
                          ),
                          createElementVNode(
                            "span",
                            _hoisted_24$1,
                            toDisplayString(value.packageInfo?.nsURI),
                            1
                            /* TEXT */
                          )
                        ])) : (openBlock(), createElementBlock("span", _hoisted_25, "Select a class"))
                      ]),
                      _: 1
                      /* STABLE */
                    }, 8, ["modelValue", "options"])
                  ])
                ],
                32
                /* NEED_HYDRATION */
              )
            ]),
            _: 1
            /* STABLE */
          }, 8, ["visible"]),
          createCommentVNode(" Insert-into dialog: target has several matching containment references "),
          createVNode(unref(Dialog), {
            visible: unref(showIntoDialog),
            "onUpdate:visible": _cache[14] || (_cache[14] = ($event) => isRef(showIntoDialog) ? showIntoDialog.value = $event : null),
            header: unref(intoMode) === "paste" ? "Wohin einfügen?" : "In welche Referenz einfügen?",
            modal: true,
            style: { width: "420px" },
            onHide: closeIntoDialog
          }, {
            footer: withCtx(() => [
              createVNode(unref(Button), {
                label: "Abbrechen",
                severity: "secondary",
                onClick: closeIntoDialog
              })
            ]),
            default: withCtx(() => [
              createElementVNode("div", _hoisted_26, [
                (openBlock(true), createElementBlock(
                  Fragment,
                  null,
                  renderList(unref(intoRefs), (r) => {
                    return openBlock(), createElementBlock("button", {
                      key: refLabel(r),
                      type: "button",
                      class: "into-option",
                      onClick: ($event) => chooseIntoRef(r)
                    }, [
                      _cache[30] || (_cache[30] = createElementVNode(
                        "i",
                        { class: "pi pi-sitemap" },
                        null,
                        -1
                        /* CACHED */
                      )),
                      createElementVNode(
                        "span",
                        _hoisted_28,
                        toDisplayString(refLabel(r)),
                        1
                        /* TEXT */
                      ),
                      refTypeLabel(r) ? (openBlock(), createElementBlock(
                        "span",
                        _hoisted_29,
                        toDisplayString(refTypeLabel(r)),
                        1
                        /* TEXT */
                      )) : createCommentVNode("v-if", true)
                    ], 8, _hoisted_27);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])
            ]),
            _: 1
            /* STABLE */
          }, 8, ["visible", "header"]),
          createCommentVNode(" New Resource Dialog "),
          createVNode(unref(Dialog), {
            visible: unref(showNewResourceDialog),
            "onUpdate:visible": _cache[18] || (_cache[18] = ($event) => isRef(showNewResourceDialog) ? showNewResourceDialog.value = $event : null),
            header: "New Resource",
            modal: true,
            style: { width: "440px" }
          }, {
            footer: withCtx(() => [
              createVNode(unref(Button), {
                label: "Cancel",
                severity: "secondary",
                onClick: _cache[17] || (_cache[17] = ($event) => showNewResourceDialog.value = false)
              }),
              createVNode(unref(Button), {
                label: "Create",
                icon: "pi pi-plus",
                onClick: confirmNewResource,
                disabled: !unref(newResourceName).trim()
              }, null, 8, ["disabled"])
            ]),
            default: withCtx(() => [
              createElementVNode("div", _hoisted_30, [
                createElementVNode("div", _hoisted_31, [
                  _cache[31] || (_cache[31] = createElementVNode(
                    "label",
                    null,
                    "Name",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    modelValue: unref(newResourceName),
                    "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => isRef(newResourceName) ? newResourceName.value = $event : null),
                    placeholder: "my-instances",
                    class: "w-full",
                    onKeyup: withKeys(confirmNewResource, ["enter"])
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_32, [
                  _cache[32] || (_cache[32] = createElementVNode(
                    "label",
                    null,
                    "Path (folder, relative to workspace)",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(Dropdown), {
                    modelValue: unref(newResourcePath),
                    "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => isRef(newResourcePath) ? newResourcePath.value = $event : null),
                    options: unref(folderOptions),
                    optionLabel: "label",
                    optionValue: "value",
                    placeholder: "Select or type a folder…",
                    editable: "",
                    class: "w-full"
                  }, null, 8, ["modelValue", "options"])
                ]),
                createElementVNode("p", _hoisted_33, [
                  _cache[33] || (_cache[33] = createElementVNode(
                    "i",
                    { class: "pi pi-box" },
                    null,
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "span",
                    null,
                    toDisplayString(unref(newResourcePreview)),
                    1
                    /* TEXT */
                  )
                ])
              ])
            ]),
            _: 1
            /* STABLE */
          }, 8, ["visible"]),
          createCommentVNode(" Views Editor Dialog "),
          createVNode(_sfc_main$5, {
            visible: unref(showViewsEditor),
            "onUpdate:visible": _cache[19] || (_cache[19] = ($event) => isRef(showViewsEditor) ? showViewsEditor.value = $event : null),
            packages: unref(ctxAllPackages)
          }, null, 8, ["visible", "packages"])
        ],
        34
        /* CLASS, NEED_HYDRATION */
      );
    };
  }
});

const InstanceTree = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-87de439d"]]);

const _hoisted_1$3 = {
  key: 1,
  class: "missing"
};
const _hoisted_2$3 = {
  key: 1,
  class: "missing"
};
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "InstanceEditorTab",
  props: {
    tabId: {}
  },
  setup(__props) {
    const props = __props;
    const tsm = inject("tsm");
    const tabDocument = instanzTabDokument(props.tabId);
    const ctx = createInstanceContext(tabDocument.instance);
    provide(EDITOR_CONTEXT_KEY, ctx);
    const TabLayout = tsm?.getService("ui.layout.components")?.EditorTabLayout ?? null;
    const PropertiesPanel = tsm?.getService("ui.properties-panel.components")?.PropertiesPanel ?? null;
    const ModelBrowser = tsm?.getService("ui.model-browser.components")?.ModelBrowser ?? null;
    return (_ctx, _cache) => {
      return unref(TabLayout) ? (openBlock(), createBlock(
        resolveDynamicComponent(unref(TabLayout)),
        {
          key: 0,
          "view-id": "instance",
          "left-title": "Instanzen",
          "left-icon": "pi pi-sitemap",
          "left-dock": "primary-bottom",
          "right-title": "Modelle",
          "right-icon": "pi pi-box",
          "right-dock": "secondary"
        },
        createSlots({
          left: withCtx(() => [
            createVNode(InstanceTree, { context: unref(ctx) }, null, 8, ["context"])
          ]),
          center: withCtx(() => [
            unref(PropertiesPanel) ? (openBlock(), createBlock(resolveDynamicComponent(unref(PropertiesPanel)), {
              key: 0,
              context: unref(ctx)
            }, null, 8, ["context"])) : (openBlock(), createElementBlock("div", _hoisted_1$3, "Eigenschaften nicht verfügbar"))
          ]),
          _: 2
          /* DYNAMIC */
        }, [
          unref(ModelBrowser) ? {
            name: "right",
            fn: withCtx(() => [
              (openBlock(), createBlock(resolveDynamicComponent(unref(ModelBrowser)), { context: unref(ctx) }, null, 8, ["context"]))
            ]),
            key: "0"
          } : void 0
        ]),
        1024
        /* DYNAMIC_SLOTS */
      )) : (openBlock(), createElementBlock("div", _hoisted_2$3, "Layout nicht verfügbar"));
    };
  }
});

const InstanceEditorTab = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-6c02a242"]]);

const _hoisted_1$2 = {
  key: 0,
  class: "status-message info"
};
const _hoisted_2$2 = {
  key: 1,
  class: "status-message warning"
};
const _hoisted_3$2 = { class: "add-mapping-form" };
const _hoisted_4$2 = { class: "form-row" };
const _hoisted_5$2 = { class: "field" };
const _hoisted_6$2 = { class: "class-option" };
const _hoisted_7$1 = { class: "class-name" };
const _hoisted_8$1 = { class: "package-name" };
const _hoisted_9$1 = { class: "field" };
const _hoisted_10$1 = { class: "field" };
const _hoisted_11$1 = { class: "field field-small" };
const _hoisted_12$1 = { class: "field-action" };
const _hoisted_13$1 = { class: "mappings-table" };
const _hoisted_14$1 = ["src"];
const _hoisted_15$1 = ["title"];
const _hoisted_16$1 = { class: "footer-left" };
const _hoisted_17$1 = {
  key: 0,
  class: "dirty-indicator"
};
const _hoisted_18$1 = { class: "footer-right" };
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "IconSettings",
  props: {
    visible: { type: Boolean }
  },
  emits: ["update:visible"],
  setup(__props, { emit: __emit }) {
    const tsm = inject("tsm");
    const modelRegistry = tsm?.getService("ui.model-browser.composables")?.useSharedModelRegistry?.();
    const editorConfigInjected = inject("gene.editor.config", null);
    function getEditorConfigService() {
      console.log("[IconSettings] getEditorConfigService, injected exists:", !!editorConfigInjected);
      return editorConfigInjected || null;
    }
    const editorConfig = shallowRef(null);
    const saving = ref(false);
    function tryGetEditorConfig() {
      const service = getEditorConfigService();
      console.log("[IconSettings] tryGetEditorConfig, service:", !!service);
      if (service) {
        editorConfig.value = service;
        console.log("[IconSettings] EditorConfig service found, initialized:", service.initialized?.value, "service object:", service);
        return true;
      }
      return false;
    }
    onMounted(() => {
      if (!tryGetEditorConfig()) {
        let retries = 0;
        const interval = setInterval(() => {
          retries++;
          if (tryGetEditorConfig() || retries > 10) {
            clearInterval(interval);
          }
        }, 100);
      }
    });
    function getFileSystem() {
      return tsm?.getService("gene.filesystem");
    }
    async function handleSave() {
      console.log("[IconSettings] handleSave called");
      console.log("[IconSettings] fileEntry:", editorConfig.value?.workspaceFileEntry?.value);
      console.log("[IconSettings] fileSystem:", getFileSystem());
      if (!editorConfig.value?.workspaceFileEntry?.value) {
        console.warn("[IconSettings] No file entry available for saving");
        return;
      }
      saving.value = true;
      try {
        const fileSystem = getFileSystem();
        if (fileSystem?.writeTextFile) {
          console.log("[IconSettings] Calling saveToFileSystem...");
          await editorConfig.value.saveToFileSystem(fileSystem.writeTextFile);
          console.log("[IconSettings] Saved successfully");
        } else {
          console.warn("[IconSettings] File system not available");
        }
      } catch (e) {
        console.error("[IconSettings] Failed to save:", e);
      } finally {
        saving.value = false;
      }
    }
    const props = __props;
    const emit = __emit;
    const dialogVisible = computed({
      get: () => props.visible,
      set: (value) => emit("update:visible", value)
    });
    watch(() => props.visible, (isVisible) => {
      if (isVisible) {
        console.log("[IconSettings] Dialog opened, trying to get EditorConfig");
        if (!tryGetEditorConfig()) {
          let retries = 0;
          const interval = setInterval(() => {
            retries++;
            console.log("[IconSettings] Retry", retries);
            if (tryGetEditorConfig() || retries > 20) {
              clearInterval(interval);
            }
          }, 100);
        }
      }
    }, { immediate: true });
    function getFeatureValue(obj, featureName) {
      if (obj[featureName] !== void 0) {
        return obj[featureName];
      }
      if (typeof obj.eGet === "function") {
        const eClass = obj.eClass();
        const feature = eClass?.getEStructuralFeature(featureName);
        if (feature) {
          return obj.eGet(feature);
        }
      }
      return void 0;
    }
    const mappings = computed(() => {
      if (editorConfig.value?.iconMappings?.value) {
        return editorConfig.value.iconMappings.value.map((m) => {
          const targetTypeUri = getFeatureValue(m, "targetTypeUri") || "";
          const scope = getFeatureValue(m, "scope");
          const priority = getFeatureValue(m, "priority") || 0;
          const iconObj = getFeatureValue(m, "icon");
          let iconLibrary = IconLibrary.PRIME_ICONS;
          let iconName = "";
          if (iconObj) {
            const libValue = getFeatureValue(iconObj, "library");
            iconLibrary = mapFennecLibrary(libValue?.toString());
            iconName = getFeatureValue(iconObj, "name") || "";
          }
          return {
            targetType: targetTypeUri,
            scope: scope || MappingScope.TYPE_ONLY,
            priority,
            icon: {
              library: iconLibrary,
              name: iconName
            },
            _original: m
          };
        });
      }
      return getAllMappings();
    });
    function mapFennecLibrary(fennecLib) {
      if (!fennecLib) return IconLibrary.PRIME_ICONS;
      if (fennecLib === "MATERIAL_SYMBOLS") return IconLibrary.MATERIAL_SYMBOLS;
      if (fennecLib === "FONT_AWESOME") return IconLibrary.FONT_AWESOME;
      if (fennecLib === "CUSTOM") return IconLibrary.CUSTOM;
      return IconLibrary.PRIME_ICONS;
    }
    function mapToFennecLibrary(lib) {
      switch (lib) {
        case IconLibrary.MATERIAL_SYMBOLS:
          return "MATERIAL_SYMBOLS";
        case IconLibrary.FONT_AWESOME:
          return "FONT_AWESOME";
        case IconLibrary.CUSTOM:
          return "CUSTOM";
        case IconLibrary.PRIME_ICONS:
        default:
          return "CUSTOM";
      }
    }
    const availableClasses = computed(() => {
      const classes = [];
      for (const pkg of modelRegistry.allPackages.value) {
        const pkgName = pkg.ePackage.getName();
        const nsUri = pkg.ePackage.getNsURI();
        for (const classifier of pkg.ePackage.getEClassifiers()) {
          if ("getEAllStructuralFeatures" in classifier) {
            const eClass = classifier;
            const className = eClass.getName();
            const typeUri = `${nsUri}#${className}`;
            classes.push({
              label: className,
              value: typeUri,
              package: pkgName,
              nsUri
            });
          }
        }
      }
      return classes.sort((a, b) => a.label.localeCompare(b.label));
    });
    const newMapping = ref({
      targetType: "",
      icon: "",
      scope: MappingScope.TYPE_ONLY,
      priority: 20,
      library: IconLibrary.PRIME_ICONS
    });
    const selectedIconFromPicker = ref(null);
    const iconPickerDialogVisible = ref(false);
    function handleIconSelect(icon) {
      selectedIconFromPicker.value = icon;
      const iconName = icon.iconName;
      newMapping.value.icon = iconName;
      iconPickerDialogVisible.value = false;
    }
    function openIconPicker() {
      iconPickerDialogVisible.value = true;
    }
    const scopeOptions = [
      { label: "Nur dieser Typ", value: MappingScope.TYPE_ONLY },
      { label: "Typ und Subtypen", value: MappingScope.TYPE_AND_SUBTYPES }
    ];
    [
      { label: "PrimeIcons (pi-*)", value: IconLibrary.PRIME_ICONS },
      { label: "Material Symbols", value: IconLibrary.MATERIAL_SYMBOLS },
      { label: "Font Awesome", value: IconLibrary.FONT_AWESOME },
      { label: "Custom CSS", value: IconLibrary.CUSTOM }
    ];
    async function addMapping() {
      console.log("[IconSettings] addMapping called:", newMapping.value);
      if (!newMapping.value.targetType || !newMapping.value.icon) return;
      if (editorConfig.value) {
        const iconName = newMapping.value.library === IconLibrary.PRIME_ICONS ? `pi pi-${newMapping.value.icon}` : newMapping.value.icon;
        console.log("[IconSettings] Adding icon mapping:", newMapping.value.targetType, "->", iconName);
        const result = editorConfig.value.addIconMapping(
          newMapping.value.targetType,
          iconName,
          {
            scope: newMapping.value.scope,
            priority: newMapping.value.priority,
            library: mapToFennecLibrary(newMapping.value.library)
          }
        );
        console.log("[IconSettings] addIconMapping result:", result);
        console.log("[IconSettings] Current mappings count:", editorConfig.value.iconMappings?.value?.length);
        await handleSave();
      } else {
        console.warn("[IconSettings] No editorConfig available for adding mapping");
      }
      newMapping.value = {
        targetType: "",
        icon: "",
        scope: MappingScope.TYPE_ONLY,
        priority: 20,
        library: IconLibrary.PRIME_ICONS
      };
      selectedIconFromPicker.value = null;
    }
    async function removeMapping(mapping) {
      if (editorConfig.value && mapping._original) {
        editorConfig.value.removeIconMapping(mapping._original);
        await handleSave();
      }
    }
    function formatScope(scope) {
      const scopeStr = typeof scope === "string" ? scope : scope;
      return scopeStr === MappingScope.TYPE_AND_SUBTYPES || scopeStr === "TYPE_AND_SUBTYPES" ? "Typ + Subtypen" : "Nur Typ";
    }
    function formatLibrary(library) {
      const lib = typeof library === "string" ? library : library;
      if (lib === IconLibrary.PRIME_ICONS || lib === "PRIME_ICONS") return "PrimeIcons";
      if (lib === IconLibrary.MATERIAL_SYMBOLS || lib === "MATERIAL_SYMBOLS") return "Material";
      if (lib === IconLibrary.FONT_AWESOME || lib === "FONT_AWESOME") return "FontAwesome";
      if (lib === IconLibrary.CUSTOM || lib === "CUSTOM") return "Custom";
      return String(lib);
    }
    function formatTargetType(targetType) {
      if (!targetType) return "";
      const hashIndex = targetType.lastIndexOf("#");
      if (hashIndex !== -1) {
        return targetType.substring(hashIndex + 1);
      }
      return targetType;
    }
    function getIconClass(mapping) {
      const icon = mapping.icon;
      const iconName = icon?.name || "";
      if (iconName.startsWith("pi ") || iconName.startsWith("fa-")) {
        return iconName;
      }
      switch (icon?.library) {
        case IconLibrary.PRIME_ICONS:
        case "PRIME_ICONS":
          return `pi pi-${iconName}`;
        case IconLibrary.MATERIAL_SYMBOLS:
        case "MATERIAL_SYMBOLS":
          return `material-symbols-${icon?.variant || "outlined"}`;
        case IconLibrary.FONT_AWESOME:
        case "FONT_AWESOME":
          return `fa-${icon?.variant || "solid"} fa-${iconName}`;
        case IconLibrary.CUSTOM:
        case "CUSTOM":
          if (iconName.startsWith("pi pi-")) {
            return iconName;
          }
          return iconName;
        default:
          return iconName;
      }
    }
    function getIconDataUrl(mapping) {
      const cssClass = getIconClass(mapping);
      return resolveCustomIconDataUrl(cssClass);
    }
    const hasEditorConfig = computed(() => {
      const result = !!editorConfig.value?.initialized?.value;
      console.log("[IconSettings] hasEditorConfig computed:", result, "editorConfig.value:", !!editorConfig.value, "initialized:", editorConfig.value?.initialized?.value);
      return result;
    });
    const isDirty = computed(() => !!editorConfig.value?.dirty?.value);
    const canSave = computed(() => {
      const fileEntry = editorConfig.value?.workspaceFileEntry?.value;
      console.log("[IconSettings] canSave computed, fileEntry:", fileEntry);
      return !!fileEntry;
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(
        Fragment,
        null,
        [
          createVNode(unref(Dialog), {
            visible: unref(dialogVisible),
            "onUpdate:visible": _cache[4] || (_cache[4] = ($event) => isRef(dialogVisible) ? dialogVisible.value = $event : null),
            header: "Icon Konfiguration",
            modal: true,
            style: { width: "750px" }
          }, {
            footer: withCtx(() => [
              createElementVNode("div", _hoisted_16$1, [
                unref(isDirty) ? (openBlock(), createElementBlock("span", _hoisted_17$1, [..._cache[15] || (_cache[15] = [
                  createElementVNode(
                    "i",
                    { class: "pi pi-circle-fill" },
                    null,
                    -1
                    /* CACHED */
                  ),
                  createTextVNode(
                    " Ungespeicherte Änderungen ",
                    -1
                    /* CACHED */
                  )
                ])])) : createCommentVNode("v-if", true)
              ]),
              createElementVNode("div", _hoisted_18$1, [
                unref(canSave) ? (openBlock(), createBlock(unref(Button), {
                  key: 0,
                  label: unref(saving) ? "Speichern..." : "Speichern",
                  icon: "pi pi-save",
                  disabled: !unref(isDirty) || unref(saving),
                  loading: unref(saving),
                  onClick: handleSave
                }, null, 8, ["label", "disabled", "loading"])) : createCommentVNode("v-if", true),
                createVNode(unref(Button), {
                  label: "Schließen",
                  severity: "secondary",
                  onClick: _cache[3] || (_cache[3] = ($event) => dialogVisible.value = false)
                })
              ])
            ]),
            default: withCtx(() => [
              !unref(canSave) && unref(hasEditorConfig) ? (openBlock(), createElementBlock("div", _hoisted_1$2, [..._cache[7] || (_cache[7] = [
                createElementVNode(
                  "i",
                  { class: "pi pi-info-circle" },
                  null,
                  -1
                  /* CACHED */
                ),
                createElementVNode(
                  "span",
                  null,
                  "Öffne eine Workspace-Datei (.wsp) um Änderungen zu speichern.",
                  -1
                  /* CACHED */
                )
              ])])) : createCommentVNode("v-if", true),
              !unref(hasEditorConfig) ? (openBlock(), createElementBlock("div", _hoisted_2$2, [..._cache[8] || (_cache[8] = [
                createElementVNode(
                  "i",
                  { class: "pi pi-exclamation-triangle" },
                  null,
                  -1
                  /* CACHED */
                ),
                createElementVNode(
                  "span",
                  null,
                  "EditorConfig nicht verfügbar.",
                  -1
                  /* CACHED */
                )
              ])])) : createCommentVNode("v-if", true),
              createElementVNode("div", _hoisted_3$2, [
                _cache[13] || (_cache[13] = createElementVNode(
                  "h4",
                  null,
                  "Neues Icon Mapping",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_4$2, [
                  createElementVNode("div", _hoisted_5$2, [
                    _cache[9] || (_cache[9] = createElementVNode(
                      "label",
                      null,
                      "Klasse",
                      -1
                      /* CACHED */
                    )),
                    createVNode(unref(Dropdown), {
                      modelValue: unref(newMapping).targetType,
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(newMapping).targetType = $event),
                      options: unref(availableClasses),
                      optionLabel: "label",
                      optionValue: "value",
                      placeholder: "Klasse wählen...",
                      filter: "",
                      showClear: "",
                      emptyMessage: unref(availableClasses).length === 0 ? "Kein Modell geladen" : "Keine Klasse gefunden"
                    }, {
                      option: withCtx(({ option }) => [
                        createElementVNode("div", _hoisted_6$2, [
                          createElementVNode(
                            "span",
                            _hoisted_7$1,
                            toDisplayString(option.label),
                            1
                            /* TEXT */
                          ),
                          createElementVNode(
                            "span",
                            _hoisted_8$1,
                            toDisplayString(option.package),
                            1
                            /* TEXT */
                          )
                        ])
                      ]),
                      _: 1
                      /* STABLE */
                    }, 8, ["modelValue", "options", "emptyMessage"])
                  ]),
                  createElementVNode("div", _hoisted_9$1, [
                    _cache[10] || (_cache[10] = createElementVNode(
                      "label",
                      null,
                      "Icon",
                      -1
                      /* CACHED */
                    )),
                    createVNode(unref(Button), {
                      label: unref(newMapping).icon || "Icon wählen",
                      icon: unref(newMapping).icon ? `pi pi-${unref(newMapping).icon}` : "pi pi-th-large",
                      severity: "secondary",
                      outlined: "",
                      class: "icon-picker-button",
                      onClick: openIconPicker
                    }, null, 8, ["label", "icon"])
                  ]),
                  createElementVNode("div", _hoisted_10$1, [
                    _cache[11] || (_cache[11] = createElementVNode(
                      "label",
                      null,
                      "Scope",
                      -1
                      /* CACHED */
                    )),
                    createVNode(unref(Dropdown), {
                      modelValue: unref(newMapping).scope,
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(newMapping).scope = $event),
                      options: scopeOptions,
                      optionLabel: "label",
                      optionValue: "value"
                    }, null, 8, ["modelValue"])
                  ]),
                  createElementVNode("div", _hoisted_11$1, [
                    _cache[12] || (_cache[12] = createElementVNode(
                      "label",
                      null,
                      "Priorität",
                      -1
                      /* CACHED */
                    )),
                    createVNode(unref(InputNumber), {
                      modelValue: unref(newMapping).priority,
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(newMapping).priority = $event),
                      min: 0,
                      max: 100
                    }, null, 8, ["modelValue"])
                  ]),
                  createElementVNode("div", _hoisted_12$1, [
                    createVNode(unref(Button), {
                      icon: "pi pi-plus",
                      label: "Hinzufügen",
                      onClick: addMapping,
                      disabled: !unref(newMapping).targetType || !unref(newMapping).icon
                    }, null, 8, ["disabled"])
                  ])
                ])
              ]),
              createElementVNode("div", _hoisted_13$1, [
                _cache[14] || (_cache[14] = createElementVNode(
                  "h4",
                  null,
                  "Aktuelle Mappings",
                  -1
                  /* CACHED */
                )),
                createVNode(unref(DataTable), {
                  value: unref(mappings),
                  size: "small",
                  scrollable: "",
                  scrollHeight: "300px"
                }, {
                  default: withCtx(() => [
                    createVNode(unref(Column), {
                      header: "Icon",
                      style: { "width": "60px" }
                    }, {
                      body: withCtx(({ data }) => [
                        getIconDataUrl(data) ? (openBlock(), createElementBlock("img", {
                          key: 0,
                          src: getIconDataUrl(data),
                          class: "custom-icon-preview",
                          alt: ""
                        }, null, 8, _hoisted_14$1)) : (openBlock(), createElementBlock(
                          "i",
                          {
                            key: 1,
                            class: normalizeClass(getIconClass(data)),
                            style: { "font-size": "1.2rem" }
                          },
                          null,
                          2
                          /* CLASS */
                        ))
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    createVNode(unref(Column), { header: "Klasse" }, {
                      body: withCtx(({ data }) => [
                        createElementVNode("span", {
                          title: data.targetType
                        }, toDisplayString(formatTargetType(data.targetType)), 9, _hoisted_15$1)
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    createVNode(unref(Column), {
                      header: "Scope",
                      style: { "width": "120px" }
                    }, {
                      body: withCtx(({ data }) => [
                        createTextVNode(
                          toDisplayString(formatScope(data.scope)),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    createVNode(unref(Column), {
                      field: "priority",
                      header: "Prio",
                      style: { "width": "60px" }
                    }),
                    createVNode(unref(Column), {
                      header: "Library",
                      style: { "width": "100px" }
                    }, {
                      body: withCtx(({ data }) => [
                        createTextVNode(
                          toDisplayString(formatLibrary(data.icon?.library)),
                          1
                          /* TEXT */
                        )
                      ]),
                      _: 1
                      /* STABLE */
                    }),
                    createVNode(unref(Column), {
                      header: "",
                      style: { "width": "50px" }
                    }, {
                      body: withCtx(({ data }) => [
                        data._original ? (openBlock(), createBlock(unref(Button), {
                          key: 0,
                          icon: "pi pi-trash",
                          text: "",
                          rounded: "",
                          severity: "danger",
                          size: "small",
                          onClick: ($event) => removeMapping(data)
                        }, null, 8, ["onClick"])) : createCommentVNode("v-if", true)
                      ]),
                      _: 1
                      /* STABLE */
                    })
                  ]),
                  _: 1
                  /* STABLE */
                }, 8, ["value"])
              ])
            ]),
            _: 1
            /* STABLE */
          }, 8, ["visible"]),
          createCommentVNode(" Icon Picker Dialog "),
          createVNode(unref(Dialog), {
            visible: unref(iconPickerDialogVisible),
            "onUpdate:visible": _cache[6] || (_cache[6] = ($event) => isRef(iconPickerDialogVisible) ? iconPickerDialogVisible.value = $event : null),
            header: "Icon auswählen",
            modal: true,
            style: { width: "500px" }
          }, {
            default: withCtx(() => [
              createVNode(IconPicker, {
                modelValue: unref(selectedIconFromPicker),
                "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => isRef(selectedIconFromPicker) ? selectedIconFromPicker.value = $event : null),
                onSelect: handleIconSelect
              }, null, 8, ["modelValue"])
            ]),
            _: 1
            /* STABLE */
          }, 8, ["visible"])
        ],
        64
        /* STABLE_FRAGMENT */
      );
    };
  }
});

const IconSettings = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-4b80253f"]]);

const _hoisted_1$1 = { class: "views-panel" };
const _hoisted_2$1 = { class: "panel-header" };
const _hoisted_3$1 = { class: "header-actions" };
const _hoisted_4$1 = {
  key: 0,
  class: "view-controls"
};
const _hoisted_5$1 = { class: "view-info" };
const _hoisted_6$1 = {
  for: "view-enabled",
  class: "view-name"
};
const _hoisted_7 = { class: "view-actions" };
const _hoisted_8 = {
  key: 1,
  class: "perspective-config"
};
const _hoisted_9 = { class: "perspective-toggle" };
const _hoisted_10 = {
  key: 0,
  class: "icon-selector"
};
const _hoisted_11 = {
  key: 0,
  class: "icon-option"
};
const _hoisted_12 = { key: 1 };
const _hoisted_13 = { class: "icon-option" };
const _hoisted_14 = {
  key: 2,
  class: "filters-section"
};
const _hoisted_15 = { class: "section-header" };
const _hoisted_16 = { class: "filter-count" };
const _hoisted_17 = {
  key: 0,
  class: "empty-filters"
};
const _hoisted_18 = {
  key: 1,
  class: "filter-list"
};
const _hoisted_19 = ["title"];
const _hoisted_20 = { class: "empty-state" };
const _hoisted_21 = { class: "dialog-content" };
const _hoisted_22 = { class: "field" };
const _hoisted_23 = { class: "dialog-content" };
const _hoisted_24 = { class: "field" };
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ViewsPanel",
  setup(__props) {
    const views = useSharedViews();
    const showNewViewDialog = ref(false);
    const newViewName = ref("");
    const showEditViewDialog = ref(false);
    const editViewName = ref("");
    const availableIcons = [
      { label: "Filter", value: "pi pi-filter" },
      { label: "Eye", value: "pi pi-eye" },
      { label: "Star", value: "pi pi-star" },
      { label: "Bookmark", value: "pi pi-bookmark" },
      { label: "Tag", value: "pi pi-tag" },
      { label: "Heart", value: "pi pi-heart" },
      { label: "Flag", value: "pi pi-flag" },
      { label: "Circle", value: "pi pi-circle" },
      { label: "Check", value: "pi pi-check-circle" },
      { label: "Box", value: "pi pi-box" },
      { label: "List", value: "pi pi-list" },
      { label: "Table", value: "pi pi-table" }
    ];
    const viewOptions = computed(() => {
      return [
        { id: null, name: "(No View)" },
        ...views.views.value.map((v) => ({ id: v.id, name: v.name }))
      ];
    });
    const selectedViewId = computed({
      get: () => views.activeViewId.value,
      set: (id) => views.setActiveView(id)
    });
    function handleCreateView() {
      if (!newViewName.value.trim()) return;
      const view = views.createView(newViewName.value.trim());
      views.setActiveView(view.id);
      showNewViewDialog.value = false;
      newViewName.value = "";
    }
    function handleDeleteView() {
      if (!views.activeView.value) return;
      if (confirm(`Delete view "${views.activeView.value.name}"?`)) {
        views.deleteView(views.activeView.value.id);
      }
    }
    function handleToggleEnabled() {
      if (!views.activeView.value) return;
      views.updateView(views.activeView.value.id, {
        enabled: !views.activeView.value.enabled
      });
    }
    function handleStartEditName() {
      if (!views.activeView.value) return;
      editViewName.value = views.activeView.value.name;
      showEditViewDialog.value = true;
    }
    function handleSaveEditName() {
      if (!views.activeView.value || !editViewName.value.trim()) return;
      views.updateView(views.activeView.value.id, {
        name: editViewName.value.trim()
      });
      showEditViewDialog.value = false;
    }
    function getFilterLabel(filter) {
      if (filter.filterType === "ECLASS_TYPE") {
        const uri = filter.targetTypeUri || "";
        const hashIndex = uri.lastIndexOf("#//");
        const className = hashIndex !== -1 ? uri.substring(hashIndex + 3) : uri;
        const scopeSuffix = filter.scope === "TYPE_AND_SUBTYPES" ? " (+subtypes)" : "";
        return `Type: ${className}${scopeSuffix}`;
      } else {
        const uri = filter.elementUri || "";
        if (uri.length > 40) {
          return `Element: ...${uri.substring(uri.length - 37)}`;
        }
        return `Element: ${uri}`;
      }
    }
    function getFilterIcon(filter) {
      return filter.filterType === "ECLASS_TYPE" ? "pi pi-box" : "pi pi-file";
    }
    function handlePerspectiveToggle() {
      if (!views.activeView.value) return;
      if (views.activeView.value.showInActivityBar) {
        views.enableAsPerspective(
          views.activeView.value.id,
          views.activeView.value.perspectiveIcon || "pi pi-filter"
        );
      } else {
        views.disableAsPerspective(views.activeView.value.id);
      }
    }
    function handleIconChange() {
      if (!views.activeView.value || !views.activeView.value.showInActivityBar) return;
      views.updatePerspectiveIcon(
        views.activeView.value.id,
        views.activeView.value.perspectiveIcon || "pi pi-filter"
      );
    }
    return (_ctx, _cache) => {
      const _directive_tooltip = resolveDirective("tooltip");
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createCommentVNode(" Compact header with view selector "),
        createElementVNode("div", _hoisted_2$1, [
          createVNode(unref(Dropdown), {
            modelValue: unref(selectedViewId),
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(selectedViewId) ? selectedViewId.value = $event : null),
            options: unref(viewOptions),
            optionLabel: "name",
            optionValue: "id",
            placeholder: "No View",
            class: "view-dropdown"
          }, null, 8, ["modelValue", "options"]),
          createElementVNode("div", _hoisted_3$1, [
            withDirectives(createVNode(
              unref(Button),
              {
                icon: "pi pi-plus",
                text: "",
                rounded: "",
                size: "small",
                onClick: _cache[1] || (_cache[1] = ($event) => showNewViewDialog.value = true)
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [
                _directive_tooltip,
                "New View",
                void 0,
                { bottom: true }
              ]
            ])
          ])
        ]),
        createCommentVNode(" Active view controls "),
        unref(views).activeView.value ? (openBlock(), createElementBlock("div", _hoisted_4$1, [
          createElementVNode("div", _hoisted_5$1, [
            createVNode(unref(Checkbox), {
              modelValue: unref(views).activeView.value.enabled,
              "onUpdate:modelValue": handleToggleEnabled,
              binary: "",
              inputId: "view-enabled"
            }, null, 8, ["modelValue"]),
            createElementVNode(
              "label",
              _hoisted_6$1,
              toDisplayString(unref(views).activeView.value.name),
              1
              /* TEXT */
            )
          ]),
          createElementVNode("div", _hoisted_7, [
            withDirectives(createVNode(
              unref(Button),
              {
                icon: "pi pi-pencil",
                text: "",
                rounded: "",
                size: "small",
                onClick: handleStartEditName
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [
                _directive_tooltip,
                "Rename",
                void 0,
                { bottom: true }
              ]
            ]),
            withDirectives(createVNode(
              unref(Button),
              {
                icon: "pi pi-trash",
                text: "",
                rounded: "",
                size: "small",
                severity: "danger",
                onClick: handleDeleteView
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [
                _directive_tooltip,
                "Delete View",
                void 0,
                { bottom: true }
              ]
            ])
          ])
        ])) : createCommentVNode("v-if", true),
        createCommentVNode(" Perspective configuration "),
        unref(views).activeView.value ? (openBlock(), createElementBlock("div", _hoisted_8, [
          createElementVNode("div", _hoisted_9, [
            createVNode(unref(Checkbox), {
              modelValue: unref(views).activeView.value.showInActivityBar,
              "onUpdate:modelValue": [
                _cache[2] || (_cache[2] = ($event) => unref(views).activeView.value.showInActivityBar = $event),
                handlePerspectiveToggle
              ],
              binary: "",
              inputId: "show-in-activity-bar"
            }, null, 8, ["modelValue"]),
            _cache[11] || (_cache[11] = createElementVNode(
              "label",
              { for: "show-in-activity-bar" },
              "Show in Activity Bar",
              -1
              /* CACHED */
            ))
          ]),
          unref(views).activeView.value.showInActivityBar ? (openBlock(), createElementBlock("div", _hoisted_10, [
            _cache[12] || (_cache[12] = createElementVNode(
              "label",
              null,
              "Icon:",
              -1
              /* CACHED */
            )),
            createVNode(unref(Dropdown), {
              modelValue: unref(views).activeView.value.perspectiveIcon,
              "onUpdate:modelValue": [
                _cache[3] || (_cache[3] = ($event) => unref(views).activeView.value.perspectiveIcon = $event),
                handleIconChange
              ],
              options: availableIcons,
              optionLabel: "label",
              optionValue: "value",
              placeholder: "Select icon",
              class: "icon-dropdown"
            }, {
              value: withCtx((slotProps) => [
                slotProps.value ? (openBlock(), createElementBlock("div", _hoisted_11, [
                  createElementVNode(
                    "i",
                    {
                      class: normalizeClass(slotProps.value)
                    },
                    null,
                    2
                    /* CLASS */
                  ),
                  createElementVNode(
                    "span",
                    null,
                    toDisplayString(availableIcons.find((i) => i.value === slotProps.value)?.label),
                    1
                    /* TEXT */
                  )
                ])) : (openBlock(), createElementBlock("span", _hoisted_12, "Select icon"))
              ]),
              option: withCtx((slotProps) => [
                createElementVNode("div", _hoisted_13, [
                  createElementVNode(
                    "i",
                    {
                      class: normalizeClass(slotProps.option.value)
                    },
                    null,
                    2
                    /* CLASS */
                  ),
                  createElementVNode(
                    "span",
                    null,
                    toDisplayString(slotProps.option.label),
                    1
                    /* TEXT */
                  )
                ])
              ]),
              _: 1
              /* STABLE */
            }, 8, ["modelValue"])
          ])) : createCommentVNode("v-if", true)
        ])) : createCommentVNode("v-if", true),
        createCommentVNode(" Filters list "),
        unref(views).activeView.value ? (openBlock(), createElementBlock("div", _hoisted_14, [
          createElementVNode("div", _hoisted_15, [
            _cache[13] || (_cache[13] = createElementVNode(
              "span",
              null,
              "Hidden Items",
              -1
              /* CACHED */
            )),
            createElementVNode(
              "span",
              _hoisted_16,
              toDisplayString(unref(views).activeView.value.filters.length),
              1
              /* TEXT */
            )
          ]),
          unref(views).activeView.value.filters.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_17, [..._cache[14] || (_cache[14] = [
            createElementVNode(
              "p",
              null,
              "No filters defined",
              -1
              /* CACHED */
            ),
            createElementVNode(
              "p",
              { class: "hint" },
              "Right-click on elements in the tree to hide them",
              -1
              /* CACHED */
            )
          ])])) : (openBlock(), createElementBlock("div", _hoisted_18, [
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(unref(views).activeView.value.filters, (filter, index) => {
                return openBlock(), createElementBlock(
                  "div",
                  {
                    key: index,
                    class: normalizeClass(["filter-item", { "filter-inactive": !filter.hidden }])
                  },
                  [
                    createVNode(unref(Checkbox), {
                      modelValue: filter.hidden,
                      "onUpdate:modelValue": [($event) => filter.hidden = $event, ($event) => unref(views).toggleFilter(index)],
                      binary: ""
                    }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                    createElementVNode(
                      "i",
                      {
                        class: normalizeClass([getFilterIcon(filter), "filter-icon"])
                      },
                      null,
                      2
                      /* CLASS */
                    ),
                    createElementVNode("span", {
                      class: "filter-label",
                      title: filter.targetTypeUri || filter.elementUri
                    }, toDisplayString(getFilterLabel(filter)), 9, _hoisted_19),
                    withDirectives(createVNode(unref(Button), {
                      icon: "pi pi-times",
                      text: "",
                      rounded: "",
                      size: "small",
                      class: "remove-btn",
                      onClick: ($event) => unref(views).removeFilter(index)
                    }, null, 8, ["onClick"]), [
                      [
                        _directive_tooltip,
                        "Remove filter",
                        void 0,
                        { left: true }
                      ]
                    ])
                  ],
                  2
                  /* CLASS */
                );
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]))
        ])) : (openBlock(), createElementBlock(
          Fragment,
          { key: 3 },
          [
            createCommentVNode(" Empty state "),
            createElementVNode("div", _hoisted_20, [
              _cache[15] || (_cache[15] = createElementVNode(
                "i",
                { class: "pi pi-filter" },
                null,
                -1
                /* CACHED */
              )),
              _cache[16] || (_cache[16] = createElementVNode(
                "p",
                null,
                "No view selected",
                -1
                /* CACHED */
              )),
              _cache[17] || (_cache[17] = createElementVNode(
                "p",
                { class: "hint" },
                "Views let you hide parts of your model",
                -1
                /* CACHED */
              )),
              createVNode(unref(Button), {
                label: "Create View",
                icon: "pi pi-plus",
                size: "small",
                onClick: _cache[4] || (_cache[4] = ($event) => showNewViewDialog.value = true)
              })
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )),
        createCommentVNode(" New View Dialog "),
        createVNode(unref(Dialog), {
          visible: unref(showNewViewDialog),
          "onUpdate:visible": _cache[7] || (_cache[7] = ($event) => isRef(showNewViewDialog) ? showNewViewDialog.value = $event : null),
          header: "Create New View",
          modal: true,
          style: { width: "350px" }
        }, {
          footer: withCtx(() => [
            createVNode(unref(Button), {
              label: "Cancel",
              severity: "secondary",
              onClick: _cache[6] || (_cache[6] = ($event) => showNewViewDialog.value = false)
            }),
            createVNode(unref(Button), {
              label: "Create",
              onClick: handleCreateView,
              disabled: !unref(newViewName).trim()
            }, null, 8, ["disabled"])
          ]),
          default: withCtx(() => [
            createElementVNode("div", _hoisted_21, [
              createElementVNode("div", _hoisted_22, [
                _cache[18] || (_cache[18] = createElementVNode(
                  "label",
                  { for: "new-view-name" },
                  "View Name",
                  -1
                  /* CACHED */
                )),
                createVNode(unref(InputText), {
                  id: "new-view-name",
                  modelValue: unref(newViewName),
                  "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => isRef(newViewName) ? newViewName.value = $event : null),
                  placeholder: "My View",
                  class: "w-full",
                  onKeyup: withKeys(handleCreateView, ["enter"])
                }, null, 8, ["modelValue"])
              ])
            ])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["visible"]),
        createCommentVNode(" Edit View Name Dialog "),
        createVNode(unref(Dialog), {
          visible: unref(showEditViewDialog),
          "onUpdate:visible": _cache[10] || (_cache[10] = ($event) => isRef(showEditViewDialog) ? showEditViewDialog.value = $event : null),
          header: "Rename View",
          modal: true,
          style: { width: "350px" }
        }, {
          footer: withCtx(() => [
            createVNode(unref(Button), {
              label: "Cancel",
              severity: "secondary",
              onClick: _cache[9] || (_cache[9] = ($event) => showEditViewDialog.value = false)
            }),
            createVNode(unref(Button), {
              label: "Save",
              onClick: handleSaveEditName,
              disabled: !unref(editViewName).trim()
            }, null, 8, ["disabled"])
          ]),
          default: withCtx(() => [
            createElementVNode("div", _hoisted_23, [
              createElementVNode("div", _hoisted_24, [
                _cache[19] || (_cache[19] = createElementVNode(
                  "label",
                  { for: "edit-view-name" },
                  "View Name",
                  -1
                  /* CACHED */
                )),
                createVNode(unref(InputText), {
                  id: "edit-view-name",
                  modelValue: unref(editViewName),
                  "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => isRef(editViewName) ? editViewName.value = $event : null),
                  class: "w-full",
                  onKeyup: withKeys(handleSaveEditName, ["enter"])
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

const ViewsPanel = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-0bdd9182"]]);

const _hoisted_1 = { class: "view-filter-menu" };
const _hoisted_2 = {
  key: 0,
  class: "pi pi-check vfm-check"
};
const _hoisted_3 = {
  key: 0,
  class: "vfm-empty"
};
const _hoisted_4 = ["onClick"];
const _hoisted_5 = {
  key: 0,
  class: "pi pi-check vfm-check"
};
const _hoisted_6 = { class: "vfm-label" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ViewFilterPopover",
  props: {
    scope: {}
  },
  setup(__props) {
    const props = __props;
    const views = useSharedViews(props.scope);
    function select(id) {
      views.setActiveView(id);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createElementVNode(
          "button",
          {
            class: normalizeClass(["vfm-item", { active: !unref(views).activeViewId.value }]),
            onClick: _cache[0] || (_cache[0] = ($event) => select(null))
          },
          [
            !unref(views).activeViewId.value ? (openBlock(), createElementBlock("i", _hoisted_2)) : createCommentVNode("v-if", true),
            _cache[1] || (_cache[1] = createElementVNode(
              "span",
              { class: "vfm-label" },
              "Kein Filter",
              -1
              /* CACHED */
            ))
          ],
          2
          /* CLASS */
        ),
        _cache[2] || (_cache[2] = createElementVNode(
          "div",
          { class: "vfm-separator" },
          null,
          -1
          /* CACHED */
        )),
        unref(views).views.value.filter((v) => v.enabled).length === 0 ? (openBlock(), createElementBlock("div", _hoisted_3, "Keine Views vorhanden")) : createCommentVNode("v-if", true),
        (openBlock(true), createElementBlock(
          Fragment,
          null,
          renderList(unref(views).views.value.filter((v) => v.enabled), (v) => {
            return openBlock(), createElementBlock("button", {
              key: v.id,
              class: normalizeClass(["vfm-item", { active: unref(views).activeViewId.value === v.id }]),
              onClick: ($event) => select(v.id)
            }, [
              unref(views).activeViewId.value === v.id ? (openBlock(), createElementBlock("i", _hoisted_5)) : createCommentVNode("v-if", true),
              createElementVNode(
                "span",
                _hoisted_6,
                toDisplayString(v.name),
                1
                /* TEXT */
              )
            ], 10, _hoisted_4);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ]);
    };
  }
});

const ViewFilterPopover = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-1956722d"]]);

const components = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  IconPicker,
  IconSettings,
  InstanceEditorTab,
  InstanceTree,
  ViewFilterPopover,
  ViewsEditorDialog: _sfc_main$5,
  ViewsEditorPanel,
  ViewsPanel
}, Symbol.toStringTag, { value: 'Module' }));

async function validateDocument(resources, problems, bus) {
  for (const resource of resources) {
    await problems.validateResource(resource);
  }
  if (problems.hasErrors?.value) bus?.emit("show-problems");
  return resources.length;
}

function checkDanglingReferences() {
  const resource = getSharedResource();
  if (!resource) return [];
  const results = [];
  const contents = resource.getContents();
  function checkObject(obj) {
    if (!obj?.eClass) return;
    const eClass = obj.eClass();
    const features = eClass.getEAllStructuralFeatures?.() || eClass.getEStructuralFeatures?.() || [];
    for (const feature of features) {
      if (!feature.getEType || feature.isContainment?.()) continue;
      const isRef = feature.constructor?.name?.includes("Reference") || feature.getEType?.()?.constructor?.name?.includes("Class") && !feature.isContainment?.();
      if (!isRef) continue;
      const value = obj.eGet?.(feature);
      if (!value) continue;
      const checkProxy = (v) => {
        if (v && typeof v.eIsProxy === "function" && v.eIsProxy()) {
          results.push({
            className: eClass.getName?.() || "Unknown",
            featureName: feature.getName?.() || "unknown",
            objectUri: v.eProxyURI?.()?.toString?.() || "unknown"
          });
        }
      };
      if (Array.isArray(value)) {
        value.forEach(checkProxy);
      } else if (value && typeof value[Symbol.iterator] === "function") {
        for (const v of value) checkProxy(v);
      } else {
        checkProxy(value);
      }
    }
    const containments = eClass.getEAllContainments?.() || [];
    for (const cont of containments) {
      const children = obj.eGet?.(cont);
      if (!children) continue;
      const arr = Array.isArray(children) ? children : typeof children[Symbol.iterator] === "function" ? Array.from(children) : [children];
      arr.forEach(checkObject);
    }
  }
  for (const root of contents) {
    checkObject(root);
  }
  return results;
}
let validateRequestHandler = null;
async function activate(context) {
  context.log.info("Activating Instance Tree module...");
  const canonicalRegistry = context.services.get("gene.package.registry");
  if (canonicalRegistry) {
    setCanonicalPackageRegistry(canonicalRegistry);
    context.log.info("Canonical package registry set");
  }
  const primeIconsProvider = new PrimeIconsProvider();
  iconProviderRegistry.register(primeIconsProvider);
  context.log.info("PrimeIcons provider registered");
  context.services.register("gene.icons.registry", iconProviderRegistry);
  const editorConfig = context.services.get("gene.editor.config");
  if (editorConfig) {
    setEditorConfigForViews(editorConfig);
  }
  const pm = context.services.get("ui.registry.perspectives");
  if (pm) {
    setPerspectiveManager(pm);
    context.log.info("PerspectiveManager set for views");
  } else {
    context.log.warn("PerspectiveManager not available yet, will retry...");
    setTimeout(() => {
      const pmRetry = context.services.get("ui.registry.perspectives");
      if (pmRetry) {
        setPerspectiveManager(pmRetry);
        context.log.info("PerspectiveManager set for views (retry)");
      }
    }, 500);
  }
  const sharedTree = useSharedInstanceTree();
  const frontDocument = () => {
    const tabId = context.services.get("gene.editor.front")?.frontTabId?.();
    return tabId && offeneInstanzTabIds().includes(tabId) ? instanzTabDokument(tabId) : null;
  };
  context.services.register("gene.instance.tree.state", {
    get instance() {
      return frontDocument()?.instance ?? sharedTree;
    }
  });
  void context.services.whenAvailable("gene.problems").then((problems) => {
    setDocumentResourceWatcher({
      attach: (resource) => {
        problems.attachTo(resource, { validateImmediately: true }).catch((e) => context.log.warn("Live validation could not be attached", e));
      },
      detach: (resource) => {
        problems.detachFrom(resource).catch(() => {
        });
      }
    });
  });
  validateRequestHandler = async () => {
    const problems = context.services.get("gene.problems");
    const dokument = frontDocument();
    if (!problems?.validateResource || !dokument) return;
    await validateDocument(dokument.resources.value, problems, context.services.get("gene.eventbus"));
  };
  void context.services.whenAvailable("gene.eventbus").then((bus) => {
    if (validateRequestHandler) bus.on?.("validate-ocl-request", validateRequestHandler);
  });
  context.services.register("ui.instance-tree.components", components);
  context.services.register("ui.instance-tree.composables", {
    // Icon of an object as the tree shows it (class icon, custom mappings)
    getObjectIconInfo,
    useInstanceTree: useInstanceTree,
    useSharedInstanceTree: useSharedInstanceTree,
    setSharedResource: setSharedResource,
    getSharedResource: getSharedResource,
    getSharedResources: getSharedResources,
    getInstanceLoadingState: getInstanceLoadingState,
    loadInstancesFromXMI: loadInstancesFromXMI,
    loadResourceStandalone: loadResourceStandalone,
    setInstanceFileReader: setInstanceFileReader,
    setPackageURIConverter: setPackageURIConverter,
    // Eine Instanzdatei je Editor-Tab
    instanzTabIdFuer: instanzTabIdFuer,
    instanzTabDokument: instanzTabDokument,
    instanzTabIstGeladen: instanzTabIstGeladen,
    instanzTabGeschlossen: instanzTabGeschlossen,
    offeneInstanzTabIds: offeneInstanzTabIds,
    geteiltesModellUebernehmen: geteiltesModellUebernehmen,
    createInstanceContext: createInstanceContext,
    getSharedResourceSet: getSharedResourceSet,
    getObjectSourcePath: getObjectSourcePath,
    setObjectSourcePath: setObjectSourcePath,
    // XMI ID functions
    getXmiId: getXmiId,
    setXmiId: setXmiId,
    generateXmiId: generateXmiId,
    hasXmiId: hasXmiId,
    getObjectByXmiId: getObjectByXmiId,
    generateMissingXmiIds: generateMissingXmiIds,
    assignXmiId: assignXmiId,
    updateXmiIdFromAttribute: updateXmiIdFromAttribute,
    assignXmiIdsRecursive: assignXmiIdsRecursive
  });
  context.services.register("gene.resourceset", getSharedResourceSet());
  context.services.register("gene.icons.classRegistry", getIconRegistryService());
  context.services.register("ui.instance-tree.iconRegistry", iconRegistry);
  setTsmContext(context);
  const sharedViews = useSharedViews();
  context.services.register("gene.views", sharedViews);
  context.services.register("ui.instance-tree.views", {
    useViews: useViews,
    useSharedViews: useSharedViews,
    getSharedViews: getSharedViews,
    getTypeUri: getTypeUri,
    getElementUri: getElementUri
  });
  const editorContextService = getEditorContextService();
  context.services.register("gene.editor.context", editorContextService);
  context.services.register("ui.instance-tree.context", {
    createInstanceContext: createInstanceContext,
    createMetamodelContext: createMetamodelContext,
    provideEditorContext: provideEditorContext,
    useEditorContext: useEditorContext,
    EDITOR_CONTEXT_KEY: EDITOR_CONTEXT_KEY
  });
  const perspectiveManager = context.services.get("ui.registry.perspectives");
  if (perspectiveManager) {
    perspectiveManager.registry.register({
      id: "model-editor",
      name: "Model Editor",
      icon: "pi pi-pencil",
      requiresWorkspace: true,
      order: 10,
      defaultLayout: {
        left: ["instance-tree"],
        center: ["properties"],
        right: ["model-browser"],
        bottom: ["ocl-problems", "action-jobs"]
      },
      defaultVisibility: { left: true, right: true, bottom: true }
    });
    context.log.info("Model Editor perspective registered");
  }
  const panelRegistry = context.services.get("ui.registry.panels");
  if (panelRegistry) {
    const eventBus = context.services.get("gene.eventbus");
    panelRegistry.register({
      id: "instance-tree",
      title: "Instances",
      icon: "pi pi-sitemap",
      component: markRaw(InstanceTree),
      perspectives: ["model-editor"],
      defaultLocation: "left",
      defaultOrder: 0,
      headerActions: [
        { icon: "pi pi-search", tooltip: "Search (Ctrl+Shift+F)", onClick: () => eventBus?.emit("open-search-dialog") },
        { icon: "pi pi-plus", tooltip: "New…", onClick: (e) => eventBus?.emit("show-add-menu", e) }
      ]
    });
    context.log.info("Instance Tree panel registered");
    context.log.info("ViewsPanel available as component (integrated in InstanceTree)");
  }
  const activityRegistry = context.services.get("ui.registry.activities");
  if (activityRegistry) {
    activityRegistry.register({
      id: "instance-tree",
      icon: "pi pi-sitemap",
      label: "Instances",
      tooltip: "Instance Tree",
      panelId: "instance-tree",
      order: 0,
      perspectives: ["model-editor"]
    });
    context.log.info("Instance Tree activity registered");
  }
  const commandRegistry = context.services.get("gene.command.registry");
  const keybindingSvc = context.services.get("gene.keybindings");
  if (commandRegistry) {
    const cmds = commandRegistry.registerCommandsFromEcore(instanceCommandsEcore, "ui-instance-tree");
    if (keybindingSvc) keybindingSvc.registerFromCommands(cmds);
    commandRegistry.registerHandler("instance.importXmi", async (args) => {
      const xmiContent = args?.xmiContent;
      if (!xmiContent) return;
      const mode = args?.mode;
      const targetUri = args?.targetResourceUri || "action-result://import.xmi";
      const artifactName = args?.name;
      if (!mode) {
        const eventBus2 = context.services.get("gene.eventbus");
        eventBus2?.emit("instance:showImportDialog", { xmiContent, name: artifactName });
        return;
      }
      useSharedInstanceTree();
      const eventBus = context.services.get("gene.eventbus");
      const problemsService = context.services.get("gene.problems");
      try {
        if (mode === "REPLACE") {
          setSharedResource(null);
          const result = await loadInstancesFromXMI(xmiContent, targetUri);
          context.log.info(`XMI Import (REPLACE): ${result.loadedCount} objects loaded`);
          if (result.loadedCount === 0) {
            if (problemsService?.addIssues) {
              problemsService.addIssues([{
                severity: "ERROR",
                message: "XMI Import failed: No objects could be loaded. The metamodel may not be registered.",
                className: "XMI Import"
              }]);
            }
          }
          if (result.errors.length > 0) {
            if (problemsService?.addIssues) {
              problemsService.addIssues(result.errors.map((e) => ({
                severity: "ERROR",
                message: `Import error: ${e.message}`,
                className: "XMI Import"
              })));
            }
          }
          const danglingRefs = checkDanglingReferences();
          if (danglingRefs.length > 0 && problemsService?.addIssues) {
            problemsService.addIssues(danglingRefs.map((d) => ({
              severity: "WARN",
              message: `Dangling reference: ${d.featureName} on ${d.className} → unresolved proxy`,
              className: d.className,
              featureName: d.featureName
            })));
          }
          eventBus?.emit("instance:imported", { mode, count: result.loadedCount, danglingRefs: danglingRefs.length });
        } else if (mode === "MERGE") {
          const result = await loadInstancesFromXMI(xmiContent, targetUri);
          context.log.info(`XMI Import (MERGE): ${result.loadedCount} objects merged`);
          if (result.loadedCount === 0) {
            if (problemsService?.addIssues) {
              problemsService.addIssues([{
                severity: "ERROR",
                message: "XMI Import (MERGE) failed: No objects could be parsed. The metamodel may not be registered.",
                className: "XMI Import"
              }]);
            }
          }
          if (result.errors.length > 0) {
            if (problemsService?.addIssues) {
              problemsService.addIssues(result.errors.map((e) => ({
                severity: "ERROR",
                message: `Import error: ${e.message}`,
                className: "XMI Import"
              })));
            }
          }
          const danglingRefs = checkDanglingReferences();
          if (danglingRefs.length > 0 && problemsService?.addIssues) {
            problemsService.addIssues(danglingRefs.map((d) => ({
              severity: "WARN",
              message: `Dangling reference: ${d.featureName} on ${d.className} → unresolved proxy`,
              className: d.className,
              featureName: d.featureName
            })));
          }
          eventBus?.emit("instance:imported", { mode, count: result.loadedCount, danglingRefs: danglingRefs.length });
        } else if (mode === "STANDALONE") {
          const result = await loadResourceStandalone(xmiContent, targetUri, { replace: true });
          context.log.info(`XMI Import (STANDALONE): ${result.loadedCount} objects, ${result.referencedLoaded} referenced resource(s)`);
          if (result.loadedCount === 0 && problemsService?.addIssues) {
            problemsService.addIssues([{
              severity: "ERROR",
              message: "XMI Import failed: No objects could be loaded. The metamodel may not be registered.",
              className: "XMI Import"
            }]);
          }
          if (result.errors.length > 0 && problemsService?.addIssues) {
            problemsService.addIssues(result.errors.map((e) => ({
              severity: "ERROR",
              message: `Import error: ${e.message}`,
              className: "XMI Import"
            })));
          }
          const danglingRefs = checkDanglingReferences();
          if (danglingRefs.length > 0 && problemsService?.addIssues) {
            problemsService.addIssues(danglingRefs.map((d) => ({
              severity: "WARN",
              message: `Dangling reference: ${d.featureName} on ${d.className} → unresolved proxy`,
              className: d.className,
              featureName: d.featureName
            })));
          }
          eventBus?.emit("instance:imported", { mode, count: result.loadedCount, danglingRefs: danglingRefs.length });
        }
      } catch (err) {
        context.log.error(`XMI Import failed: ${err.message}`);
        if (problemsService?.addIssues) {
          problemsService.addIssues([{
            severity: "ERROR",
            message: `XMI Import failed: ${err.message}. The required metamodel may not be loaded.`,
            className: "XMI Import"
          }]);
        }
        const ls = context.services.get("gene.layout.state");
        if (ls) {
          if (!ls.state?.visibility?.panelArea) ls.togglePanelArea?.();
          ls.selectPanelTab?.("ocl-problems");
        }
      }
    });
    commandRegistry.registerHandler("instance.createInstance", async (args) => {
      if (!frontDocument()) {
        context.log.warn("Create Instance: no instance editor in front");
        return;
      }
      const eb = context.services.get("gene.eventbus");
      eb?.emit("show-new-instance-dialog", { className: args?.className });
    });
    commandRegistry.registerHandler("instance.setIcon", async (args) => {
      const targetType = args?.targetType;
      const eb = context.services.get("gene.eventbus");
      eb?.emit("show-workspace-settings", { section: "icons", targetType });
    });
    context.log.info("Instance commands registered");
  }
  const menuRegistry = context.services.get("gene.menu.registry");
  if (menuRegistry) {
    const eventBus = context.services.get("gene.eventbus");
    const sharedViews2 = useSharedViews();
    const frontInstance = () => frontDocument()?.instance ?? null;
    const hasContent = () => (frontDocument()?.resources.value.length ?? 0) > 0;
    menuRegistry.registerMenu("model-editor", [
      {
        id: "instance.add",
        icon: "pi pi-plus",
        label: "Neu…",
        disabled: () => !frontInstance(),
        // The tree in front shows its "New Instance / New Resource" menu at the button
        action: (event) => eventBus?.emit("show-add-menu", event)
      },
      {
        id: "instance.save",
        icon: "pi pi-save",
        label: "Save Instances",
        disabled: () => !hasContent(),
        action: () => eventBus?.emit("save-instances-request")
      },
      {
        id: "instance.validateOcl",
        icon: "pi pi-check-circle",
        label: "Validate OCL (local)",
        disabled: () => !hasContent(),
        action: () => eventBus?.emit("validate-ocl-request")
      },
      { id: "sep1", separator: true, icon: "", label: "", action: () => {
      } },
      {
        id: "instance.showSupertypes",
        icon: "pi pi-sitemap",
        label: "Show Supertypes",
        active: () => !!frontInstance()?.showSuperTypes.value,
        action: () => {
          const t = frontInstance();
          if (t) t.showSuperTypes.value = !t.showSuperTypes.value;
        }
      },
      { id: "sep2", separator: true, icon: "", label: "", action: () => {
      } },
      {
        id: "instance.views",
        icon: "pi pi-filter",
        label: "Views & Filter",
        active: () => !!sharedViews2.activeViewId.value,
        popover: markRaw(ViewFilterPopover),
        action: () => {
        }
      },
      { id: "sep3", separator: true, icon: "", label: "", action: () => {
      } },
      {
        id: "instance.iconSettings",
        icon: "pi pi-cog",
        label: "Icon Settings",
        // Opens the general (workspace) icon settings on the Icon Mappings tab
        action: () => eventBus?.emit("show-workspace-settings", { section: "icons" })
      }
    ]);
    context.log.info("Model-editor menu registered");
  }
  context.log.info("Instance Tree module activated");
}
async function deactivate(context) {
  context.log.info("Deactivating Instance Tree module...");
  setDocumentResourceWatcher(null);
  if (validateRequestHandler) {
    context.services.get("gene.eventbus")?.off?.("validate-ocl-request", validateRequestHandler);
    validateRequestHandler = null;
  }
  setPerspectiveManager(null);
  context.services.unregister("gene.editor.context");
  context.services.unregister("gene.views");
  context.services.unregister("ui.instance-tree.components");
  context.services.unregister("ui.instance-tree.composables");
  context.services.unregister("ui.instance-tree.iconRegistry");
  context.services.unregister("ui.instance-tree.views");
  context.services.unregister("ui.instance-tree.context");
  context.log.info("Instance Tree module deactivated");
}

export { CUSTOM_ICONS_PROVIDER_ID, CustomIconProvider, EDITOR_CONTEXT_KEY, EditorArtCollector, IconLibrary, IconPicker, InstanceTree, MappingScope, PrimeIconsProvider, ViewsPanel, activate, assignXmiId, assignXmiIdsRecursive, clearCustomMappings, clearEditorConfigMappings, createIconMapping, createInstanceContext, createMetamodelContext, deactivate, generateMissingXmiIds, generateXmiId, getAllMappings, getClassName, getEditorContextService, getElementUri, getIconForClass, getIconProviderRegistry, getInstanceLoadingState, getObjectByXmiId, getObjectIcon, getObjectIconInfo, getObjectId, getObjectLabel, getObjectSourcePath, getPerspectiveManager, getSharedResource, getSharedResourceSet, getSharedResources, getSharedViews, getTypeUri, getXmiId, geteiltesModellUebernehmen, hasXmiId, iconProviderRegistry, instanzTabDokument, instanzTabGeschlossen, instanzTabIdFuer, instanzTabIstGeladen, loadFromEditorConfig, loadInstancesFromXMI, loadResourceStandalone, offeneInstanzTabIds, onIconsChanged, provideEditorContext, registerIconMapping, registerIconMappings, resolveCustomIconDataUrl, resolveIconClass, setCanonicalPackageRegistry, setInstanceFileReader, setObjectSourcePath, setPackageURIConverter, setPerspectiveManager, setSharedResource, setXmiId, updateXmiIdFromAttribute, useEditorContext, useInstanceTree, useSharedInstanceTree, useSharedViews, useViews };
//# sourceMappingURL=index.js.map
