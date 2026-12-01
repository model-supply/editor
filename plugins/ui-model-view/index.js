const { ref, shallowRef, computed, toRaw, triggerRef } = __tsm__.require('vue');
const { getEcorePackage, EContentAdapter } = __tsm__.require('@emfts/core');
const { defineComponent, openBlock, createElementBlock, createCommentVNode, createElementVNode, createVNode, unref, isRef, toDisplayString } = __tsm__.require('vue');
const { InputNumber } = __tsm__.require('primevue');

const DEFAULT_PERSPECTIVES = [
  {
    id: "metamodeler",
    name: "Metamodeler",
    icon: "pi pi-sitemap",
    view: {
      id: "metamodeler-view",
      name: "Metamodeler View",
      focusUri: "*.ecore",
      depth: 1,
      filters: {
        "http://www.eclipse.org/emf/2002/Ecore": {
          hiddenClasses: ["EAnnotation", "EGenericType", "ETypeParameter", "EStringToStringMapEntry"]
        }
      }
    }
  },
  {
    id: "instance-editor",
    name: "Instance Editor",
    icon: "pi pi-database",
    view: {
      id: "instance-view",
      name: "Instance View",
      focusUri: "*.xmi",
      depth: 1,
      filters: {}
    }
  },
  {
    id: "full-stack",
    name: "Full Stack",
    icon: "pi pi-eye",
    view: {
      id: "full-view",
      name: "Full Stack View",
      focusUri: "*.xmi",
      depth: 99,
      filters: {}
    }
  },
  {
    id: "data-entry",
    name: "Data Entry",
    icon: "pi pi-pencil",
    view: {
      id: "data-view",
      name: "Data Entry View",
      focusUri: "*.xmi",
      depth: 0,
      filters: {}
    }
  }
];

class ViewContentAdapter extends EContentAdapter {
  onChanged;
  constructor(onChanged) {
    super();
    this.onChanged = onChanged;
  }
  notifyChanged(notification) {
    super.notifyChanged(notification);
    console.log("[ViewContentAdapter] Model changed:", notification.toString?.() || notification);
    this.onChanged();
  }
}
let objectIdCounter = 0;
const objectIdMap = /* @__PURE__ */ new WeakMap();
function getObjectId(obj) {
  const rawObj = toRaw(obj);
  let id = objectIdMap.get(rawObj);
  if (!id) {
    id = `mv_${++objectIdCounter}`;
    objectIdMap.set(rawObj, id);
  }
  return id;
}
function getObjectLabel(obj) {
  const rawObj = toRaw(obj);
  const eClass = rawObj.eClass();
  const className = eClass.getName();
  const nameFeature = eClass.getEStructuralFeature("name");
  if (nameFeature) {
    const name = rawObj.eGet(nameFeature);
    if (name) {
      if (className === "EEnum") {
        return `${String(name)} <<enum>>`;
      }
      return String(name);
    }
  }
  return `(${className})`;
}
function getObjectIcon(obj) {
  const rawObj = toRaw(obj);
  const eClass = rawObj.eClass();
  const className = eClass.getName();
  switch (className) {
    case "EPackage":
      return "pi pi-box";
    case "EClass":
      if (rawObj.isInterface?.()) return "pi pi-share-alt";
      if (rawObj.isAbstract?.()) return "pi pi-file-edit";
      return "pi pi-file";
    case "EAttribute":
      return "pi pi-minus";
    case "EReference":
      if (rawObj.isContainment?.()) return "pi pi-inbox";
      return "pi pi-arrow-right";
    case "EDataType":
    case "EEnum":
      return "pi pi-hashtag";
    case "EOperation":
      return "pi pi-bolt";
    case "EAnnotation":
      return "pi pi-tag";
    case "EEnumLiteral":
      return "pi pi-circle";
    default:
      return "pi pi-file";
  }
}
function useModelView() {
  const currentView = ref(null);
  const currentPerspective = ref(null);
  const resourceChain = shallowRef([]);
  const focusResource = shallowRef(null);
  const selectedObject = shallowRef(null);
  const expandedKeys = ref({});
  const selectedKeys = ref({});
  const version = ref(0);
  const adapters = /* @__PURE__ */ new Map();
  const perspectives = ref([...DEFAULT_PERSPECTIVES]);
  const savedViews = ref([]);
  const focusIndex = computed(() => {
    if (!focusResource.value || resourceChain.value.length === 0) return -1;
    return resourceChain.value.findIndex((r) => r === focusResource.value);
  });
  const visibleLevels = computed(() => {
    version.value;
    if (!currentView.value || focusIndex.value < 0) return [];
    const depth = currentView.value.depth;
    const chain = resourceChain.value;
    const fIdx = focusIndex.value;
    const startIndex = Math.max(0, fIdx - depth);
    const levels = [];
    for (let i = startIndex; i <= fIdx; i++) {
      const resource = chain[i];
      levels.push({
        resource,
        uri: resource.getURI()?.toString() || `level-${i}`,
        level: i,
        isFocus: i === fIdx,
        isReadonly: i < fIdx,
        // Levels above focus are readonly context
        metamodel: i > 0 ? chain[i - 1] : null
      });
    }
    return levels;
  });
  const treeNodes = computed(() => {
    version.value;
    if (visibleLevels.value.length === 0) return [];
    const nodes = [];
    for (const level of visibleLevels.value) {
      const resource = toRaw(level.resource);
      const contents = resource.getContents();
      const filter = currentView.value?.filters[level.uri];
      for (const obj of contents) {
        const node = buildTreeNode(toRaw(obj), level, filter);
        if (node && !node.filtered) {
          nodes.push(node);
        }
      }
    }
    return nodes;
  });
  function triggerUpdate() {
    version.value++;
    triggerRef(resourceChain);
    triggerRef(focusResource);
  }
  function setupAdapter(resource) {
    if (adapters.has(resource)) return;
    const adapter = new ViewContentAdapter(triggerUpdate);
    adapters.set(resource, adapter);
    try {
      const resAdapters = resource.eAdapters?.();
      if (resAdapters) {
        resAdapters.push(adapter);
        adapter.setTarget(resource);
        console.log("[ModelView] Adapter attached to resource:", resource.getURI()?.toString());
      }
    } catch (e) {
      console.warn("[ModelView] Failed to attach adapter:", e);
    }
  }
  function removeAdapter(resource) {
    const adapter = adapters.get(resource);
    if (!adapter) return;
    try {
      const resAdapters = resource.eAdapters?.();
      if (resAdapters) {
        const idx = resAdapters.indexOf(adapter);
        if (idx >= 0) resAdapters.splice(idx, 1);
      }
      adapter.unsetTarget(resource);
    } catch (e) {
      console.warn("[ModelView] Failed to remove adapter:", e);
    }
    adapters.delete(resource);
  }
  function buildTreeNode(obj, level, filter, parent) {
    const eClass = obj.eClass();
    const className = eClass.getName();
    const isFiltered = isClassFiltered(className, filter);
    const node = {
      key: getObjectId(obj),
      label: getObjectLabel(obj),
      icon: getObjectIcon(obj),
      data: obj,
      eClass,
      level,
      filtered: isFiltered,
      leaf: true,
      selectable: !level.isReadonly
    };
    const children = [];
    const containmentRefs = getContainmentReferences(eClass);
    for (const ref2 of containmentRefs) {
      const value = toRaw(obj.eGet(ref2));
      if (!value) continue;
      const items = Array.isArray(value) || value[Symbol.iterator] ? Array.from(value) : [value];
      for (const child of items) {
        if (child && typeof child.eClass === "function") {
          const childNode = buildTreeNode(toRaw(child), level, filter);
          if (childNode && !childNode.filtered) {
            children.push(childNode);
          }
        }
      }
    }
    if (children.length > 0) {
      node.children = children;
      node.leaf = false;
    }
    return node;
  }
  function isClassFiltered(className, filter) {
    if (!filter) return false;
    if (filter.visibleClasses && filter.visibleClasses.length > 0) {
      return !filter.visibleClasses.includes(className);
    }
    if (filter.hiddenClasses && filter.hiddenClasses.length > 0) {
      return filter.hiddenClasses.includes(className);
    }
    return false;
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
  function setResourceChain(resources) {
    for (const res of resourceChain.value) {
      removeAdapter(res);
    }
    resourceChain.value = resources;
    for (const res of resources) {
      setupAdapter(res);
    }
    triggerUpdate();
  }
  function setFocus(resource) {
    focusResource.value = resource;
    if (!resourceChain.value.includes(resource)) {
      resourceChain.value = [...resourceChain.value, resource];
      setupAdapter(resource);
    }
    triggerUpdate();
  }
  function setDepth(depth) {
    if (!currentView.value) {
      currentView.value = {
        id: "custom",
        name: "Custom View",
        focusUri: focusResource.value?.getURI()?.toString() || "",
        depth,
        filters: {}
      };
    } else {
      currentView.value = { ...currentView.value, depth };
    }
    triggerUpdate();
  }
  function setFilter(resourceUri, filter) {
    if (!currentView.value) return;
    currentView.value = {
      ...currentView.value,
      filters: {
        ...currentView.value.filters,
        [resourceUri]: filter
      }
    };
    triggerUpdate();
  }
  function toggleClassFilter(resourceUri, className, visible) {
    const currentFilter = currentView.value?.filters[resourceUri] || {};
    const hiddenClasses = new Set(currentFilter.hiddenClasses || []);
    if (visible) {
      hiddenClasses.delete(className);
    } else {
      hiddenClasses.add(className);
    }
    setFilter(resourceUri, {
      ...currentFilter,
      hiddenClasses: Array.from(hiddenClasses)
    });
  }
  function loadView(view) {
    currentView.value = { ...view };
    triggerUpdate();
  }
  function loadPerspective(perspective) {
    currentPerspective.value = perspective;
    loadView(perspective.view);
  }
  function saveViewAs(name) {
    if (!currentView.value) {
      throw new Error("No current view to save");
    }
    const newView = {
      ...currentView.value,
      id: `custom-${Date.now()}`,
      name
    };
    savedViews.value = [...savedViews.value, newView];
    return newView;
  }
  function savePerspectiveAs(name, icon = "pi pi-bookmark") {
    const view = saveViewAs(name);
    const perspective = {
      id: `perspective-${Date.now()}`,
      name,
      icon,
      view
    };
    perspectives.value = [...perspectives.value, perspective];
    return perspective;
  }
  function selectNode(node) {
    if (node) {
      selectedKeys.value = { [node.key]: true };
      selectedObject.value = node.data;
    } else {
      selectedKeys.value = {};
      selectedObject.value = null;
    }
  }
  function selectObject(obj) {
    selectedObject.value = obj ? toRaw(obj) : null;
    if (obj) {
      const id = getObjectId(toRaw(obj));
      selectedKeys.value = { [id]: true };
    } else {
      selectedKeys.value = {};
    }
  }
  function getAvailableClasses(level) {
    const classes = /* @__PURE__ */ new Set();
    function collectClasses(obj) {
      classes.add(obj.eClass().getName());
      for (const ref2 of getContainmentReferences(obj.eClass())) {
        const value = obj.eGet(ref2);
        if (value) {
          const items = Array.isArray(value) || value[Symbol.iterator] ? Array.from(value) : [value];
          for (const child of items) {
            if (child && typeof child.eClass === "function") {
              collectClasses(toRaw(child));
            }
          }
        }
      }
    }
    const contents = level.resource.getContents();
    for (const obj of contents) {
      collectClasses(toRaw(obj));
    }
    return Array.from(classes).sort();
  }
  function getEcore() {
    return getEcorePackage();
  }
  function cleanup() {
    for (const res of resourceChain.value) {
      removeAdapter(res);
    }
    resourceChain.value = [];
    focusResource.value = null;
    selectedObject.value = null;
  }
  return {
    // State
    currentView,
    currentPerspective,
    resourceChain,
    focusResource,
    focusIndex,
    selectedObject,
    selectedKeys,
    expandedKeys,
    visibleLevels,
    treeNodes,
    perspectives,
    savedViews,
    // Methods
    setResourceChain,
    setFocus,
    setDepth,
    setFilter,
    toggleClassFilter,
    loadView,
    loadPerspective,
    saveViewAs,
    savePerspectiveAs,
    selectNode,
    selectObject,
    getAvailableClasses,
    getEcore,
    triggerUpdate,
    cleanup
  };
}
let _sharedState = null;
function getOrCreateSharedState() {
  if (_sharedState) {
    console.log("[ModelView] Using existing shared state");
    return _sharedState;
  }
  console.log("[ModelView] Creating new shared state");
  _sharedState = {
    instance: useModelView()
  };
  return _sharedState;
}
function useSharedModelView() {
  return getOrCreateSharedState().instance;
}

const _hoisted_1 = { class: "depth-toolbar" };
const _hoisted_2 = { class: "toolbar-section" };
const _hoisted_3 = { class: "toolbar-section" };
const _hoisted_4 = { class: "focus-name" };
const _hoisted_5 = {
  key: 0,
  class: "toolbar-section level-info"
};
const _hoisted_6 = { class: "level-chain" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ModelEditorPerspective",
  setup(__props) {
    const modelView = useSharedModelView();
    const depth = computed({
      get: () => modelView.currentView.value?.depth ?? 1,
      set: (value) => modelView.setDepth(value)
    });
    const focusName = computed(() => {
      const uri = modelView.focusResource.value?.getURI()?.toString();
      if (!uri) return "No focus";
      const parts = uri.split("/");
      return parts[parts.length - 1] || uri;
    });
    const levelInfo = computed(() => {
      const levels = modelView.visibleLevels.value;
      if (levels.length === 0) return "";
      return levels.map((l) => l.uri.split("/").pop()).join(" → ");
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createCommentVNode(" Depth Control "),
        createElementVNode("div", _hoisted_2, [
          _cache[1] || (_cache[1] = createElementVNode(
            "label",
            { class: "toolbar-label" },
            "Depth",
            -1
            /* CACHED */
          )),
          createVNode(unref(InputNumber), {
            modelValue: unref(depth),
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(depth) ? depth.value = $event : null),
            min: 0,
            max: 10,
            showButtons: "",
            buttonLayout: "horizontal",
            step: 1,
            class: "depth-input",
            decrementButtonClass: "p-button-text",
            incrementButtonClass: "p-button-text",
            incrementButtonIcon: "pi pi-plus",
            decrementButtonIcon: "pi pi-minus"
          }, null, 8, ["modelValue"])
        ]),
        createCommentVNode(" Focus Display "),
        createElementVNode("div", _hoisted_3, [
          _cache[2] || (_cache[2] = createElementVNode(
            "label",
            { class: "toolbar-label" },
            "Focus",
            -1
            /* CACHED */
          )),
          createElementVNode(
            "span",
            _hoisted_4,
            toDisplayString(unref(focusName)),
            1
            /* TEXT */
          )
        ]),
        createCommentVNode(" Level chain info "),
        unref(levelInfo) ? (openBlock(), createElementBlock("div", _hoisted_5, [
          createElementVNode(
            "span",
            _hoisted_6,
            toDisplayString(unref(levelInfo)),
            1
            /* TEXT */
          )
        ])) : createCommentVNode("v-if", true)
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

const ModelEditorPerspective = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-e10e3714"]]);

const components = {
  ModelEditorPerspective,
  // Alias for clarity
  DepthToolbar: ModelEditorPerspective
};
async function activate(context) {
  context.log.info("Activating Model View module...");
  context.services.register("ui.model-view.components", components);
  context.services.register("ui.model-view.composables", {
    useModelView: useModelView,
    useSharedModelView: useSharedModelView
  });
  context.log.info("Model View module activated");
}
async function deactivate(context) {
  context.log.info("Deactivating Model View module...");
  context.services.unregister("ui.model-view.components");
  context.services.unregister("ui.model-view.composables");
  context.log.info("Model View module deactivated");
}

export { DEFAULT_PERSPECTIVES, ModelEditorPerspective, activate, deactivate, useModelView, useSharedModelView };
//# sourceMappingURL=index.js.map
