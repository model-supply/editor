const { shallowReactive, computed, reactive, markRaw, ref, onMounted, watch, inject, shallowRef, onUnmounted, onBeforeUnmount, nextTick, useSlots } = __tsm__.require('vue');
const { injectable, singleton } = __tsm__.require('@eclipse-daanse/tsm');
const { defineComponent, resolveDirective, openBlock, createBlock, Teleport, createElementBlock, withModifiers, createElementVNode, createCommentVNode, Fragment, renderList, unref, normalizeClass, toDisplayString, withDirectives, createVNode, withCtx, createTextVNode, resolveDynamicComponent, vModelText, isRef, normalizeStyle, vShow, mergeProps, createStaticVNode, renderSlot } = __tsm__.require('vue');
const { Button, Dropdown, InputNumber, DataTable, Column, Dialog, Menu, InputText } = __tsm__.require('primevue');

var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let EventBusService = class {
  listeners = /* @__PURE__ */ new Map();
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, /* @__PURE__ */ new Set());
    }
    this.listeners.get(event).add(callback);
  }
  off(event, callback) {
    this.listeners.get(event)?.delete(callback);
  }
  emit(event, ...args) {
    const eventListeners = this.listeners.get(event);
    if (eventListeners) {
      for (const callback of eventListeners) {
        callback(...args);
      }
    }
  }
};
EventBusService = __decorateClass([
  injectable(),
  singleton()
], EventBusService);
let _eventBusInstance = null;
function setEventBusInstance(bus) {
  _eventBusInstance = bus;
}
function useEventBus() {
  if (!_eventBusInstance) {
    throw new Error("[EventBus] Not initialized. Ensure ui-layout module is activated.");
  }
  return _eventBusInstance;
}

const DEFAULT_DIMENSIONS = {
  activityBarWidth: 48,
  statusBarHeight: 24,
  primarySidebarWidth: 260,
  primarySidebarMinWidth: 170,
  primarySidebarMaxWidth: 500,
  primaryBottomHeight: 320,
  primaryBottomMinHeight: 80,
  secondarySidebarWidth: 300,
  secondarySidebarMinWidth: 170,
  secondarySidebarMaxWidth: 500,
  panelAreaHeight: 200,
  panelAreaMinHeight: 100,
  panelAreaMaxHeight: 600
};
const DEFAULT_VISIBILITY = {
  primarySidebar: true,
  secondarySidebar: false,
  panelArea: false,
  statusBar: true,
  activityBar: true
};

const STORAGE_KEY$1 = "gene-layout-state";
let _editorConfig = null;
function setEditorConfig(config) {
  _editorConfig = config;
}
function getEditorConfig() {
  return _editorConfig;
}
function syncToEditorConfig(state) {
  const editorConfig = getEditorConfig();
  if (editorConfig?.updateLayoutConfig) {
    const panelPositions = Array.from(state.panelPositionOverrides.values());
    editorConfig.updateLayoutConfig(
      {
        primarySidebarWidth: state.dimensions.primarySidebarWidth,
        secondarySidebarWidth: state.dimensions.secondarySidebarWidth,
        panelAreaHeight: state.dimensions.panelAreaHeight
      },
      {
        primarySidebar: state.visibility.primarySidebar,
        secondarySidebar: state.visibility.secondarySidebar,
        panelArea: state.visibility.panelArea,
        activityBar: state.visibility.activityBar,
        statusBar: state.visibility.statusBar
      },
      state.activeActivityId,
      panelPositions
    );
  }
}
function createInitialState() {
  return {
    activities: [],
    activeActivityId: null,
    panels: [],
    activePrimaryPanelId: null,
    activeSecondaryPanelId: null,
    docks: { "primary-bottom": null, secondary: null },
    panelPositionOverrides: /* @__PURE__ */ new Map(),
    editorTabs: [],
    activeEditorTabId: null,
    panelTabs: [],
    activePanelTabId: null,
    statusBarItems: [],
    dimensions: { ...DEFAULT_DIMENSIONS },
    visibility: { ...DEFAULT_VISIBILITY }
  };
}
function loadPersistedState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY$1);
    if (stored) {
      const parsed = JSON.parse(stored);
      const overrides = /* @__PURE__ */ new Map();
      if (parsed.panelPositionOverrides && Array.isArray(parsed.panelPositionOverrides)) {
        for (const override of parsed.panelPositionOverrides) {
          overrides.set(override.panelId, override);
        }
      }
      return {
        dimensions: parsed.dimensions || DEFAULT_DIMENSIONS,
        visibility: parsed.visibility || DEFAULT_VISIBILITY,
        activeActivityId: parsed.activeActivityId || null,
        panelPositionOverrides: overrides
      };
    }
  } catch (e) {
    console.warn("Failed to load layout state:", e);
  }
  return {};
}
function persistState(state) {
  try {
    const overridesArray = Array.from(state.panelPositionOverrides.values());
    localStorage.setItem(STORAGE_KEY$1, JSON.stringify({
      dimensions: state.dimensions,
      visibility: state.visibility,
      activeActivityId: state.activeActivityId,
      panelPositionOverrides: overridesArray
    }));
  } catch (e) {
    console.warn("Failed to persist layout state:", e);
  }
  syncToEditorConfig(state);
}
const hotData = {};
let _sharedState = hotData.sharedState ?? null;
function getSharedState() {
  if (_sharedState) {
    return _sharedState;
  }
  const initial = createInitialState();
  const persisted = loadPersistedState();
  _sharedState = reactive({
    ...initial,
    ...persisted,
    dimensions: { ...initial.dimensions, ...persisted.dimensions },
    visibility: { ...initial.visibility, ...persisted.visibility },
    panelPositionOverrides: persisted.panelPositionOverrides || /* @__PURE__ */ new Map()
  });
  hotData.sharedState = _sharedState;
  return _sharedState;
}
function getEffectivePanelLocation(panel, overrides) {
  const override = overrides.get(panel.id);
  return override ? override.location : panel.location;
}
function getEffectivePanelOrder(panel, overrides) {
  const override = overrides.get(panel.id);
  return override ? override.order : panel.order || 0;
}
const dockHosts = hotData.dockHosts ?? shallowReactive({ "primary-bottom": null, secondary: null });
hotData.dockHosts = dockHosts;
function useLayoutState() {
  const state = getSharedState();
  const activeActivity = computed(
    () => state.activities.find((a) => a.id === state.activeActivityId)
  );
  const activePrimaryPanel = computed(
    () => state.panels.find(
      (p) => p.id === state.activePrimaryPanelId && getEffectivePanelLocation(p, state.panelPositionOverrides) === "primary"
    )
  );
  const activeSecondaryPanel = computed(
    () => state.panels.find(
      (p) => p.id === state.activeSecondaryPanelId && getEffectivePanelLocation(p, state.panelPositionOverrides) === "secondary"
    )
  );
  const activeEditorTab = computed(
    () => state.editorTabs.find((t) => t.id === state.activeEditorTabId)
  );
  const activePanelTab = computed(
    () => state.panelTabs.find((t) => t.id === state.activePanelTabId)
  );
  const primaryPanels = computed(
    () => state.panels.filter((p) => getEffectivePanelLocation(p, state.panelPositionOverrides) === "primary").sort((a, b) => getEffectivePanelOrder(a, state.panelPositionOverrides) - getEffectivePanelOrder(b, state.panelPositionOverrides))
  );
  const secondaryPanels = computed(
    () => state.panels.filter((p) => getEffectivePanelLocation(p, state.panelPositionOverrides) === "secondary").sort((a, b) => getEffectivePanelOrder(a, state.panelPositionOverrides) - getEffectivePanelOrder(b, state.panelPositionOverrides))
  );
  const bottomPanels = computed(
    () => state.panels.filter((p) => getEffectivePanelLocation(p, state.panelPositionOverrides) === "bottom").sort((a, b) => getEffectivePanelOrder(a, state.panelPositionOverrides) - getEffectivePanelOrder(b, state.panelPositionOverrides))
  );
  function registerActivity(activity) {
    const existing = state.activities.findIndex((a) => a.id === activity.id);
    if (existing >= 0) {
      state.activities[existing] = activity;
    } else {
      state.activities.push(activity);
    }
    if (!state.activeActivityId && state.activities.length > 0) {
      state.activeActivityId = state.activities[0]?.id ?? null;
    }
  }
  function unregisterActivity(activityId) {
    const index = state.activities.findIndex((a) => a.id === activityId);
    if (index >= 0) {
      state.activities.splice(index, 1);
      if (state.activeActivityId === activityId) {
        state.activeActivityId = state.activities[0]?.id || null;
      }
    }
  }
  function selectActivity(activityId) {
    const activity = state.activities.find((a) => a.id === activityId);
    if (activity) {
      state.activeActivityId = activityId;
      if (activity.panel) {
        state.activePrimaryPanelId = activity.panel;
        state.visibility.primarySidebar = true;
      }
      persistState(state);
    }
  }
  function registerPanel(panel) {
    const rawPanel = {
      ...panel,
      component: markRaw(panel.component)
    };
    const existing = state.panels.findIndex((p) => p.id === panel.id);
    if (existing >= 0) {
      state.panels[existing] = rawPanel;
    } else {
      state.panels.push(rawPanel);
    }
    if (panel.location === "primary" && !state.activePrimaryPanelId) {
      state.activePrimaryPanelId = panel.id;
    }
  }
  function unregisterPanel(panelId) {
    const index = state.panels.findIndex((p) => p.id === panelId);
    if (index >= 0) {
      const panel = state.panels[index];
      state.panels.splice(index, 1);
      if (panel.location === "primary" && state.activePrimaryPanelId === panelId) {
        state.activePrimaryPanelId = primaryPanels.value[0]?.id ?? null;
      } else if (panel.location === "secondary" && state.activeSecondaryPanelId === panelId) {
        state.activeSecondaryPanelId = secondaryPanels.value[0]?.id ?? null;
      }
    }
  }
  function selectPanel(panelId, location) {
    if (location === "primary") {
      state.activePrimaryPanelId = panelId;
    } else if (location === "secondary") {
      state.activeSecondaryPanelId = panelId;
    }
  }
  function setPrimaryBottomHeight(hoehe) {
    const min = state.dimensions.primaryBottomMinHeight;
    state.dimensions.primaryBottomHeight = Math.max(min, hoehe);
  }
  function dock(zone, info) {
    state.docks[zone] = info;
    if (zone === "secondary") state.visibility.secondarySidebar = true;
  }
  function undock(zone) {
    state.docks[zone] = null;
    if (zone === "secondary" && secondaryPanels.value.length === 0) state.visibility.secondarySidebar = false;
  }
  function setDockHost(zone, el) {
    dockHosts[zone] = el;
  }
  function dockHost(zone) {
    return dockHosts[zone];
  }
  function openEditor(tab) {
    const existing = state.editorTabs.findIndex((t) => t.id === tab.id);
    const rawTab = {
      ...tab,
      component: markRaw(tab.component),
      closable: tab.closable ?? true
    };
    if (existing >= 0) {
      state.editorTabs[existing] = rawTab;
    } else {
      state.editorTabs.push(rawTab);
    }
    state.activeEditorTabId = tab.id;
  }
  const beimSchliessen = /* @__PURE__ */ new Set();
  function onEditorClosed(handler) {
    beimSchliessen.add(handler);
    return () => beimSchliessen.delete(handler);
  }
  function closeEditor(tabId) {
    const index = state.editorTabs.findIndex((t) => t.id === tabId);
    if (index >= 0) {
      const tab = state.editorTabs[index];
      if (tab.closable === false) return;
      state.editorTabs.splice(index, 1);
      if (state.activeEditorTabId === tabId) {
        const newIndex = Math.min(index, state.editorTabs.length - 1);
        state.activeEditorTabId = state.editorTabs[newIndex]?.id ?? null;
      }
      for (const handler of beimSchliessen) handler(tabId);
    }
  }
  function selectEditor(tabId) {
    if (state.editorTabs.find((t) => t.id === tabId)) {
      state.activeEditorTabId = tabId;
    }
  }
  function moveEditorTab(tabId, toIndex) {
    const from = state.editorTabs.findIndex((t) => t.id === tabId);
    if (from < 0) return;
    const [tab] = state.editorTabs.splice(from, 1);
    const to = Math.max(0, Math.min(toIndex, state.editorTabs.length));
    state.editorTabs.splice(to, 0, tab);
  }
  function setEditorDirty(tabId, dirty) {
    const tab = state.editorTabs.find((t) => t.id === tabId);
    if (tab) {
      tab.dirty = dirty;
    }
  }
  function registerPanelTab(tab) {
    const rawTab = {
      ...tab,
      component: markRaw(tab.component)
    };
    const existing = state.panelTabs.findIndex((t) => t.id === tab.id);
    if (existing >= 0) {
      state.panelTabs[existing] = rawTab;
    } else {
      state.panelTabs.push(rawTab);
    }
    if (!state.activePanelTabId && state.panelTabs.length > 0) {
      state.activePanelTabId = state.panelTabs[0]?.id ?? null;
    }
  }
  function selectPanelTab(tabId) {
    if (state.panelTabs.find((t) => t.id === tabId)) {
      state.activePanelTabId = tabId;
      state.visibility.panelArea = true;
      persistState(state);
    }
  }
  function updatePanelTabBadge(tabId, badge) {
    const tab = state.panelTabs.find((t) => t.id === tabId);
    if (tab) {
      tab.badge = badge;
    }
  }
  function updateBadge(contentId, badge) {
    const panelTab = state.panelTabs.find((t) => t.id === contentId);
    if (panelTab) {
      panelTab.badge = badge;
      return;
    }
    const editorTab = state.editorTabs.find((t) => t.id === contentId);
    if (editorTab) {
      editorTab.badge = badge;
      return;
    }
    const panel = state.panels.find((p) => p.id === contentId);
    if (panel) {
      panel.badge = badge;
      return;
    }
  }
  function registerStatusBarItem(item) {
    const existing = state.statusBarItems.findIndex((i) => i.id === item.id);
    if (existing >= 0) {
      state.statusBarItems[existing] = item;
    } else {
      state.statusBarItems.push(item);
    }
  }
  function unregisterStatusBarItem(itemId) {
    const index = state.statusBarItems.findIndex((i) => i.id === itemId);
    if (index >= 0) {
      state.statusBarItems.splice(index, 1);
    }
  }
  function togglePrimarySidebar() {
    const newVisible = !state.visibility.primarySidebar;
    state.visibility.primarySidebar = newVisible;
    if (newVisible && !state.activePrimaryPanelId && primaryPanels.value.length > 0) {
      state.activePrimaryPanelId = primaryPanels.value[0]?.id ?? null;
    }
    persistState(state);
  }
  function toggleSecondarySidebar() {
    const newVisible = !state.visibility.secondarySidebar;
    state.visibility.secondarySidebar = newVisible;
    if (newVisible && !state.activeSecondaryPanelId && secondaryPanels.value.length > 0) {
      state.activeSecondaryPanelId = secondaryPanels.value[0]?.id ?? null;
    }
    persistState(state);
  }
  function togglePanelArea() {
    const newVisible = !state.visibility.panelArea;
    state.visibility.panelArea = newVisible;
    if (newVisible && !state.activePanelTabId && state.panelTabs.length > 0) {
      state.activePanelTabId = state.panelTabs[0]?.id ?? null;
    }
    persistState(state);
  }
  function setPrimarySidebarVisible(visible) {
    state.visibility.primarySidebar = visible;
    if (visible && !state.activePrimaryPanelId && primaryPanels.value.length > 0) {
      state.activePrimaryPanelId = primaryPanels.value[0]?.id ?? null;
    }
    persistState(state);
  }
  function setSecondarySidebarVisible(visible) {
    state.visibility.secondarySidebar = visible;
    if (visible && !state.activeSecondaryPanelId && secondaryPanels.value.length > 0) {
      state.activeSecondaryPanelId = secondaryPanels.value[0]?.id ?? null;
    }
    persistState(state);
  }
  function setPanelAreaVisible(visible) {
    state.visibility.panelArea = visible;
    if (visible && !state.activePanelTabId && state.panelTabs.length > 0) {
      state.activePanelTabId = state.panelTabs[0]?.id ?? null;
    }
    persistState(state);
  }
  function clearPanels() {
    state.panels = [];
    state.activePrimaryPanelId = null;
    state.activeSecondaryPanelId = null;
  }
  function clearActivities() {
    state.activities = [];
    state.activeActivityId = null;
  }
  function clearEditorTabs() {
    state.editorTabs = [];
    state.activeEditorTabId = null;
  }
  function clearPanelTabs() {
    state.panelTabs = [];
    state.activePanelTabId = null;
  }
  function clearAll() {
    clearPanels();
    clearActivities();
    clearEditorTabs();
    clearPanelTabs();
    state.panelPositionOverrides.clear();
  }
  function setPrimarySidebarWidth(width) {
    state.dimensions.primarySidebarWidth = Math.max(
      state.dimensions.primarySidebarMinWidth,
      Math.min(state.dimensions.primarySidebarMaxWidth, width)
    );
    persistState(state);
  }
  function setSecondarySidebarWidth(width) {
    state.dimensions.secondarySidebarWidth = Math.max(
      state.dimensions.secondarySidebarMinWidth,
      Math.min(state.dimensions.secondarySidebarMaxWidth, width)
    );
    persistState(state);
  }
  function setPanelAreaHeight(height) {
    state.dimensions.panelAreaHeight = Math.max(
      state.dimensions.panelAreaMinHeight,
      Math.min(state.dimensions.panelAreaMaxHeight, height)
    );
    persistState(state);
  }
  function findContentById(contentId) {
    const panel = state.panels.find((p) => p.id === contentId);
    if (panel) {
      const effectiveLocation = getEffectivePanelLocation(panel, state.panelPositionOverrides);
      return { sourceLocation: effectiveLocation, panel };
    }
    const editorTab = state.editorTabs.find((t) => t.id === contentId);
    if (editorTab) {
      return { sourceLocation: "editor", editorTab };
    }
    const panelTab = state.panelTabs.find((t) => t.id === contentId);
    if (panelTab) {
      return { sourceLocation: "bottom", panelTab };
    }
    return { sourceLocation: null };
  }
  function movePanel(contentId, targetLocation, order) {
    const found = findContentById(contentId);
    if (!found.sourceLocation) {
      console.warn(`[LayoutState] Content not found: ${contentId}`);
      return;
    }
    if (found.sourceLocation === targetLocation) {
      console.log(`[LayoutState] Content ${contentId} is already at ${targetLocation}`);
      return;
    }
    const commonProps = found.panel ? {
      id: found.panel.id,
      title: found.panel.title,
      icon: found.panel.icon,
      component: found.panel.component,
      closable: found.panel.closable,
      badge: found.panel.badge
    } : found.editorTab ? {
      id: found.editorTab.id,
      title: found.editorTab.title,
      icon: found.editorTab.icon,
      component: found.editorTab.component,
      closable: found.editorTab.closable,
      badge: found.editorTab.badge
    } : found.panelTab ? {
      id: found.panelTab.id,
      title: found.panelTab.title,
      icon: found.panelTab.icon,
      component: found.panelTab.component,
      closable: true,
      badge: found.panelTab.badge
    } : null;
    if (!commonProps) {
      console.warn(`[LayoutState] Could not extract properties for: ${contentId}`);
      return;
    }
    if (found.panel) ; else if (found.editorTab) {
      const idx = state.editorTabs.findIndex((t) => t.id === contentId);
      if (idx >= 0) {
        state.editorTabs.splice(idx, 1);
        if (state.activeEditorTabId === contentId) {
          state.activeEditorTabId = state.editorTabs[0]?.id || null;
        }
      }
    } else if (found.panelTab) {
      const idx = state.panelTabs.findIndex((t) => t.id === contentId);
      if (idx >= 0) {
        state.panelTabs.splice(idx, 1);
        if (state.activePanelTabId === contentId) {
          state.activePanelTabId = state.panelTabs[0]?.id || null;
        }
      }
    }
    if (targetLocation === "editor") {
      const newTab = {
        id: commonProps.id,
        title: commonProps.title,
        icon: commonProps.icon,
        component: commonProps.component,
        closable: commonProps.closable ?? true,
        badge: commonProps.badge
      };
      state.panelPositionOverrides.delete(contentId);
      const panelIdx = state.panels.findIndex((p) => p.id === contentId);
      if (panelIdx >= 0) {
        state.panels.splice(panelIdx, 1);
      }
      const panelTabIdx = state.panelTabs.findIndex((t) => t.id === contentId);
      if (panelTabIdx >= 0) {
        state.panelTabs.splice(panelTabIdx, 1);
      }
      const existingEditorIdx = state.editorTabs.findIndex((t) => t.id === contentId);
      if (existingEditorIdx >= 0) {
        state.editorTabs[existingEditorIdx] = newTab;
      } else {
        state.editorTabs.push(newTab);
      }
      state.activeEditorTabId = contentId;
    } else if (targetLocation === "bottom") {
      const newTab = {
        id: commonProps.id,
        title: commonProps.title,
        icon: commonProps.icon,
        component: commonProps.component,
        badge: commonProps.badge
      };
      state.panelPositionOverrides.delete(contentId);
      const panelIdx = state.panels.findIndex((p) => p.id === contentId);
      if (panelIdx >= 0) {
        state.panels.splice(panelIdx, 1);
      }
      const editorTabIdx = state.editorTabs.findIndex((t) => t.id === contentId);
      if (editorTabIdx >= 0) {
        state.editorTabs.splice(editorTabIdx, 1);
      }
      const existingPanelTabIdx = state.panelTabs.findIndex((t) => t.id === contentId);
      if (existingPanelTabIdx >= 0) {
        state.panelTabs[existingPanelTabIdx] = newTab;
      } else {
        state.panelTabs.push(newTab);
      }
      state.activePanelTabId = contentId;
      state.visibility.panelArea = true;
    } else {
      const editorTabIdx = state.editorTabs.findIndex((t) => t.id === contentId);
      if (editorTabIdx >= 0) {
        state.editorTabs.splice(editorTabIdx, 1);
        if (state.activeEditorTabId === contentId) {
          state.activeEditorTabId = state.editorTabs[0]?.id ?? null;
        }
      }
      const panelTabIdx = state.panelTabs.findIndex((t) => t.id === contentId);
      if (panelTabIdx >= 0) {
        state.panelTabs.splice(panelTabIdx, 1);
        if (state.activePanelTabId === contentId) {
          state.activePanelTabId = state.panelTabs[0]?.id ?? null;
        }
      }
      const existingPanelIdx = state.panels.findIndex((p) => p.id === contentId);
      if (existingPanelIdx >= 0) {
        const existingPanel = state.panels[existingPanelIdx];
        existingPanel.location = targetLocation;
      } else {
        const newPanel = {
          id: commonProps.id,
          title: commonProps.title,
          icon: commonProps.icon,
          component: commonProps.component,
          location: targetLocation,
          closable: commonProps.closable,
          order: order ?? 0,
          badge: commonProps.badge
        };
        state.panels.push(newPanel);
      }
      const panelsInLocation = state.panels.filter(
        (p) => getEffectivePanelLocation(p, state.panelPositionOverrides) === targetLocation && p.id !== contentId
      );
      const newOrder = order ?? panelsInLocation.length;
      state.panelPositionOverrides.set(contentId, {
        panelId: contentId,
        location: targetLocation,
        order: newOrder
      });
      if (targetLocation === "primary") {
        state.activePrimaryPanelId = contentId;
        state.visibility.primarySidebar = true;
      } else if (targetLocation === "secondary") {
        state.activeSecondaryPanelId = contentId;
        state.visibility.secondarySidebar = true;
      }
    }
    persistState(state);
    console.log(`[LayoutState] Moved ${contentId} from ${found.sourceLocation} to ${targetLocation}`);
  }
  function swapLocations(location1, location2) {
    const panels1 = state.panels.filter(
      (p) => getEffectivePanelLocation(p, state.panelPositionOverrides) === location1
    );
    const panels2 = state.panels.filter(
      (p) => getEffectivePanelLocation(p, state.panelPositionOverrides) === location2
    );
    for (const panel of panels1) {
      const currentOrder = getEffectivePanelOrder(panel, state.panelPositionOverrides);
      state.panelPositionOverrides.set(panel.id, {
        panelId: panel.id,
        location: location2,
        order: currentOrder
      });
    }
    for (const panel of panels2) {
      const currentOrder = getEffectivePanelOrder(panel, state.panelPositionOverrides);
      state.panelPositionOverrides.set(panel.id, {
        panelId: panel.id,
        location: location1,
        order: currentOrder
      });
    }
    if (location1 === "primary" && location2 === "secondary" || location1 === "secondary" && location2 === "primary") {
      const tempActive = state.activePrimaryPanelId;
      state.activePrimaryPanelId = state.activeSecondaryPanelId;
      state.activeSecondaryPanelId = tempActive;
    }
    persistState(state);
    console.log(`[LayoutState] Swapped panels between ${location1} and ${location2}`);
  }
  function resetPanelPosition(panelId) {
    state.panelPositionOverrides.delete(panelId);
    persistState(state);
    console.log(`[LayoutState] Reset panel position: ${panelId}`);
  }
  function resetAllPanelPositions() {
    state.panelPositionOverrides.clear();
    persistState(state);
    console.log("[LayoutState] Reset all panel positions");
  }
  function getPanelPositionOverrides() {
    return Array.from(state.panelPositionOverrides.values());
  }
  function setPanelPositionOverrides(overrides) {
    state.panelPositionOverrides.clear();
    for (const override of overrides) {
      state.panelPositionOverrides.set(override.panelId, override);
    }
  }
  function applyLayoutValues(dimensions, visibility, activeActivityId, panelPositions) {
    if (dimensions) {
      if (dimensions.primarySidebarWidth !== void 0) {
        state.dimensions.primarySidebarWidth = Math.max(
          state.dimensions.primarySidebarMinWidth,
          Math.min(state.dimensions.primarySidebarMaxWidth, dimensions.primarySidebarWidth)
        );
      }
      if (dimensions.secondarySidebarWidth !== void 0) {
        state.dimensions.secondarySidebarWidth = Math.max(
          state.dimensions.secondarySidebarMinWidth,
          Math.min(state.dimensions.secondarySidebarMaxWidth, dimensions.secondarySidebarWidth)
        );
      }
      if (dimensions.panelAreaHeight !== void 0) {
        state.dimensions.panelAreaHeight = Math.max(
          state.dimensions.panelAreaMinHeight,
          Math.min(state.dimensions.panelAreaMaxHeight, dimensions.panelAreaHeight)
        );
      }
    }
    if (visibility) {
      if (visibility.primarySidebar !== void 0) {
        state.visibility.primarySidebar = visibility.primarySidebar;
      }
      if (visibility.secondarySidebar !== void 0) {
        state.visibility.secondarySidebar = visibility.secondarySidebar;
      }
      if (visibility.panelArea !== void 0) {
        state.visibility.panelArea = visibility.panelArea;
      }
      if (visibility.activityBar !== void 0) {
        state.visibility.activityBar = visibility.activityBar;
      }
      if (visibility.statusBar !== void 0) {
        state.visibility.statusBar = visibility.statusBar;
      }
    }
    if (activeActivityId !== void 0) {
      state.activeActivityId = activeActivityId;
    }
    if (panelPositions !== void 0) {
      state.panelPositionOverrides.clear();
      for (const pos of panelPositions) {
        state.panelPositionOverrides.set(pos.panelId, pos);
      }
    }
    console.log("[LayoutState] Applied external layout values");
  }
  function exportLayoutValues() {
    return {
      dimensions: {
        primarySidebarWidth: state.dimensions.primarySidebarWidth,
        secondarySidebarWidth: state.dimensions.secondarySidebarWidth,
        panelAreaHeight: state.dimensions.panelAreaHeight
      },
      visibility: {
        primarySidebar: state.visibility.primarySidebar,
        secondarySidebar: state.visibility.secondarySidebar,
        panelArea: state.visibility.panelArea,
        activityBar: state.visibility.activityBar,
        statusBar: state.visibility.statusBar
      },
      activeActivityId: state.activeActivityId
    };
  }
  return {
    // State
    state,
    // Computed
    activeActivity,
    activePrimaryPanel,
    activeSecondaryPanel,
    activeEditorTab,
    activePanelTab,
    primaryPanels,
    secondaryPanels,
    bottomPanels,
    // Activity methods
    registerActivity,
    unregisterActivity,
    selectActivity,
    // Panel methods
    registerPanel,
    unregisterPanel,
    selectPanel,
    // Editor methods
    openEditor,
    closeEditor,
    selectEditor,
    moveEditorTab,
    setEditorDirty,
    // Panel area methods
    registerPanelTab,
    selectPanelTab,
    updatePanelTabBadge,
    updateBadge,
    // Status bar methods
    registerStatusBarItem,
    unregisterStatusBarItem,
    // Visibility methods
    togglePrimarySidebar,
    toggleSecondarySidebar,
    togglePanelArea,
    setPrimarySidebarVisible,
    setSecondarySidebarVisible,
    setPanelAreaVisible,
    // Dimension methods
    setPrimarySidebarWidth,
    setSecondarySidebarWidth,
    setPanelAreaHeight,
    // Panel position methods
    movePanel,
    findContentById,
    swapLocations,
    resetPanelPosition,
    resetAllPanelPositions,
    getPanelPositionOverrides,
    setPanelPositionOverrides,
    // Perspective support methods
    clearPanels,
    clearActivities,
    clearEditorTabs,
    onEditorClosed,
    setPrimaryBottomHeight,
    // Docking
    dock,
    undock,
    setDockHost,
    dockHost,
    clearPanelTabs,
    clearAll,
    // External sync methods (for workspace persistence)
    applyLayoutValues,
    exportLayoutValues
  };
}
function useSharedLayoutState() {
  return useLayoutState();
}

const draggedPanelId = ref(null);
const draggedFromLocation = ref(null);
const dropTargetLocation = ref(null);
function usePanelDragDrop() {
  const layout = useLayoutState();
  function startDrag(event, panelId, fromLocation) {
    draggedPanelId.value = panelId;
    draggedFromLocation.value = fromLocation;
    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", panelId);
      event.dataTransfer.setData("application/x-panel-id", panelId);
      event.dataTransfer.setData("application/x-panel-location", fromLocation);
    }
    console.log(`[DragDrop] Started dragging panel: ${panelId} from ${fromLocation}`);
  }
  function handleDragOver(event, targetLocation) {
    if (draggedPanelId.value && draggedFromLocation.value !== targetLocation) {
      event.preventDefault();
      dropTargetLocation.value = targetLocation;
      if (event.dataTransfer) {
        event.dataTransfer.dropEffect = "move";
      }
    }
  }
  function handleDragEnter(event, targetLocation) {
    if (draggedPanelId.value && draggedFromLocation.value !== targetLocation) {
      event.preventDefault();
      dropTargetLocation.value = targetLocation;
    }
  }
  function handleDragLeave(event, targetLocation) {
    const relatedTarget = event.relatedTarget;
    const currentTarget = event.currentTarget;
    if (!currentTarget.contains(relatedTarget)) {
      if (dropTargetLocation.value === targetLocation) {
        dropTargetLocation.value = null;
      }
    }
  }
  function handleDrop(event, targetLocation) {
    event.preventDefault();
    const panelId = draggedPanelId.value || event.dataTransfer?.getData("application/x-panel-id");
    if (panelId && draggedFromLocation.value !== targetLocation) {
      console.log(`[DragDrop] Dropping panel ${panelId} to ${targetLocation}`);
      layout.movePanel(panelId, targetLocation);
    }
    endDrag();
  }
  function endDrag() {
    draggedPanelId.value = null;
    draggedFromLocation.value = null;
    dropTargetLocation.value = null;
  }
  function isDragging() {
    return draggedPanelId.value !== null;
  }
  function isDropTarget(location) {
    return dropTargetLocation.value === location;
  }
  function canDropOn(location) {
    return draggedPanelId.value !== null && draggedFromLocation.value !== location;
  }
  return {
    // State
    draggedPanelId,
    draggedFromLocation,
    dropTargetLocation,
    // Methods
    startDrag,
    handleDragOver,
    handleDragEnter,
    handleDragLeave,
    handleDrop,
    endDrag,
    isDragging,
    isDropTarget,
    canDropOn
  };
}
function usePanelKeyboardShortcuts() {
  const layout = useLayoutState();
  function moveActivePanelLeft() {
    const activeSecondary = layout.activeSecondaryPanel.value;
    if (activeSecondary) {
      layout.movePanel(activeSecondary.id, "primary");
      console.log(`[Keyboard] Moved ${activeSecondary.id} to primary`);
      return;
    }
    const activeEditor = layout.activeEditorTab.value;
    if (activeEditor) {
      layout.movePanel(activeEditor.id, "primary");
      console.log(`[Keyboard] Moved ${activeEditor.id} to primary`);
      return;
    }
    const activeBottom = layout.activePanelTab.value;
    if (activeBottom) {
      layout.movePanel(activeBottom.id, "primary");
      console.log(`[Keyboard] Moved ${activeBottom.id} to primary`);
    }
  }
  function moveActivePanelRight() {
    const activePrimary = layout.activePrimaryPanel.value;
    if (activePrimary) {
      layout.movePanel(activePrimary.id, "secondary");
      layout.setSecondarySidebarVisible(true);
      console.log(`[Keyboard] Moved ${activePrimary.id} to secondary`);
      return;
    }
    const activeEditor = layout.activeEditorTab.value;
    if (activeEditor) {
      layout.movePanel(activeEditor.id, "secondary");
      layout.setSecondarySidebarVisible(true);
      console.log(`[Keyboard] Moved ${activeEditor.id} to secondary`);
      return;
    }
    const activeBottom = layout.activePanelTab.value;
    if (activeBottom) {
      layout.movePanel(activeBottom.id, "secondary");
      layout.setSecondarySidebarVisible(true);
      console.log(`[Keyboard] Moved ${activeBottom.id} to secondary`);
    }
  }
  function moveActivePanelUp() {
    const activeBottom = layout.activePanelTab.value;
    if (activeBottom) {
      layout.movePanel(activeBottom.id, "editor");
      console.log(`[Keyboard] Moved ${activeBottom.id} to editor`);
      return;
    }
    const activePrimary = layout.activePrimaryPanel.value;
    if (activePrimary) {
      layout.movePanel(activePrimary.id, "editor");
      console.log(`[Keyboard] Moved ${activePrimary.id} to editor`);
      return;
    }
    const activeSecondary = layout.activeSecondaryPanel.value;
    if (activeSecondary) {
      layout.movePanel(activeSecondary.id, "editor");
      console.log(`[Keyboard] Moved ${activeSecondary.id} to editor`);
    }
  }
  function moveActivePanelDown() {
    const activeEditor = layout.activeEditorTab.value;
    if (activeEditor) {
      layout.movePanel(activeEditor.id, "bottom");
      layout.setPanelAreaVisible(true);
      console.log(`[Keyboard] Moved ${activeEditor.id} to bottom`);
      return;
    }
    const activePrimary = layout.activePrimaryPanel.value;
    if (activePrimary) {
      layout.movePanel(activePrimary.id, "bottom");
      layout.setPanelAreaVisible(true);
      console.log(`[Keyboard] Moved ${activePrimary.id} to bottom`);
      return;
    }
    const activeSecondary = layout.activeSecondaryPanel.value;
    if (activeSecondary) {
      layout.movePanel(activeSecondary.id, "bottom");
      layout.setPanelAreaVisible(true);
      console.log(`[Keyboard] Moved ${activeSecondary.id} to bottom`);
    }
  }
  function swapSidebars() {
    layout.swapLocations("primary", "secondary");
    console.log("[Keyboard] Swapped sidebars");
  }
  function handleKeyDown(event) {
    if (event.altKey && event.shiftKey) {
      switch (event.key) {
        case "ArrowLeft":
          event.preventDefault();
          moveActivePanelLeft();
          return true;
        case "ArrowRight":
          event.preventDefault();
          moveActivePanelRight();
          return true;
        case "ArrowUp":
          event.preventDefault();
          moveActivePanelUp();
          return true;
        case "ArrowDown":
          event.preventDefault();
          moveActivePanelDown();
          return true;
      }
    }
    if (event.altKey && event.shiftKey && event.key.toLowerCase() === "s") {
      event.preventDefault();
      swapSidebars();
      return true;
    }
    return false;
  }
  function installKeyboardHandler() {
    const handler = (event) => handleKeyDown(event);
    window.addEventListener("keydown", handler);
    return () => {
      window.removeEventListener("keydown", handler);
    };
  }
  return {
    moveActivePanelLeft,
    moveActivePanelRight,
    moveActivePanelUp,
    moveActivePanelDown,
    swapSidebars,
    handleKeyDown,
    installKeyboardHandler
  };
}

const STORAGE_KEY = "gene-global-settings";
const COLOR_PRESETS = {
  blue: { color: "#3B82F6", hover: "#2563EB", text: "#ffffff" },
  green: { color: "#10B981", hover: "#059669", text: "#ffffff" },
  purple: { color: "#8B5CF6", hover: "#7C3AED", text: "#ffffff" },
  orange: { color: "#F97316", hover: "#EA580C", text: "#ffffff" },
  pink: { color: "#EC4899", hover: "#DB2777", text: "#ffffff" },
  teal: { color: "#14B8A6", hover: "#0D9488", text: "#ffffff" },
  red: { color: "#EF4444", hover: "#DC2626", text: "#ffffff" },
  indigo: { color: "#6366F1", hover: "#4F46E5", text: "#ffffff" }
};
const DEFAULT_SETTINGS = {
  theme: "auto",
  language: "de",
  primaryColor: "blue"
};
let sharedSettings = null;
let initialized = false;
function loadSettings() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const loaded = { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
      if (!loaded.themeChosen) loaded.theme = "auto";
      return loaded;
    }
  } catch (e) {
    console.warn("Failed to load settings:", e);
  }
  return { ...DEFAULT_SETTINGS };
}
function saveSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch (e) {
    console.warn("Failed to save settings:", e);
  }
}
function getSystemTheme() {
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function applyTheme(theme) {
  const effective = theme === "auto" ? getSystemTheme() : theme;
  document.documentElement.classList.toggle("dark-theme", effective === "dark");
  document.documentElement.classList.toggle("light-theme", effective === "light");
}
function applyColor(colorKey) {
  const preset = COLOR_PRESETS[colorKey] || COLOR_PRESETS.blue;
  const root = document.documentElement;
  root.style.setProperty("--primary-color", preset.color);
  root.style.setProperty("--primary-color-hover", preset.hover);
  root.style.setProperty("--primary-color-text", preset.text);
  root.style.setProperty("--p-primary-color", preset.color);
  root.style.setProperty("--p-primary-hover-color", preset.hover);
  root.style.setProperty("--p-primary-active-color", preset.hover);
  root.style.setProperty("--p-primary-text-color", preset.text);
  root.style.setProperty("--p-button-primary-background", preset.color);
  root.style.setProperty("--p-button-primary-hover-background", preset.hover);
  root.style.setProperty("--p-button-primary-active-background", preset.hover);
  root.style.setProperty("--p-button-primary-border-color", preset.color);
  root.style.setProperty("--p-button-primary-hover-border-color", preset.hover);
  root.style.setProperty("--p-button-primary-color", preset.text);
}
function applyLanguage(lang) {
  document.documentElement.lang = lang;
}
function getSharedSettings() {
  if (!sharedSettings) {
    sharedSettings = reactive(loadSettings());
  }
  return sharedSettings;
}
function initializeTheme() {
  if (initialized) return;
  initialized = true;
  const settings = loadSettings();
  applyTheme(settings.theme);
  applyColor(settings.primaryColor);
  applyLanguage(settings.language);
  window.matchMedia?.("(prefers-color-scheme: dark)").addEventListener("change", () => {
    const theme = sharedSettings?.theme ?? loadSettings().theme;
    if (theme === "auto") applyTheme("auto");
  });
}
if (typeof document !== "undefined") {
  initializeTheme();
}
function useGlobalSettings() {
  const settings = getSharedSettings();
  onMounted(() => {
    applyTheme(settings.theme);
    applyColor(settings.primaryColor);
    applyLanguage(settings.language);
  });
  watch(() => ({ ...settings }), (s) => {
    saveSettings(s);
    applyTheme(s.theme);
    applyColor(s.primaryColor);
    applyLanguage(s.language);
  }, { deep: true });
  return {
    settings,
    setTheme: (t) => {
      settings.theme = t;
      settings.themeChosen = t !== "auto";
    },
    setLanguage: (l) => {
      settings.language = l;
    },
    setPrimaryColor: (c) => {
      settings.primaryColor = c;
    },
    COLOR_PRESETS
  };
}

const DEFAULT_CONFIG_NAME = "Workspace Configuration";
function fileBaseName(path) {
  const file = path.split("/").pop() ?? path;
  return file.replace(/\.(wsp|workspace)$/i, "");
}
function hueOf(name) {
  let hash = 0;
  for (const char of name.toLowerCase()) hash = hash * 31 + char.codePointAt(0) >>> 0;
  return hash % 360;
}
function workspaceBadge(path, configName) {
  if (!path) return null;
  const given = configName?.trim();
  const name = given && given !== DEFAULT_CONFIG_NAME ? given : fileBaseName(path);
  const initial = ([...name.trim()][0] ?? "?").toUpperCase();
  return { name, initial, color: `hsl(${hueOf(name)} 55% 42%)`, path };
}

const _hoisted_1$d = { class: "settings-dialog" };
const _hoisted_2$d = { class: "settings-header" };
const _hoisted_3$d = { class: "settings-body" };
const _hoisted_4$d = { class: "settings-master" };
const _hoisted_5$a = ["data-testid", "onClick"];
const _hoisted_6$a = { class: "settings-detail" };
const _hoisted_7$a = {
  key: 0,
  class: "category-loading"
};
const _hoisted_8$8 = { class: "detail-content" };
const _hoisted_9$7 = {
  key: 0,
  class: "status-message info"
};
const _hoisted_10$6 = {
  key: 1,
  class: "status-message warning"
};
const _hoisted_11$5 = { class: "add-mapping-form" };
const _hoisted_12$5 = { class: "form-row" };
const _hoisted_13$3 = { class: "field" };
const _hoisted_14$2 = { class: "field field-icon" };
const _hoisted_15$1 = { class: "form-row" };
const _hoisted_16$1 = { class: "field" };
const _hoisted_17$1 = { class: "field field-prio" };
const _hoisted_18$1 = { class: "field-action" };
const _hoisted_19$1 = {
  key: 2,
  class: "mappings-table"
};
const _hoisted_20 = ["src"];
const _hoisted_21 = ["title"];
const _hoisted_22 = {
  key: 3,
  class: "empty-hint"
};
const _hoisted_23 = { class: "detail-content views-detail" };
const _hoisted_24 = {
  key: 0,
  class: "views-panel-container"
};
const _hoisted_25 = { class: "detail-content" };
const _hoisted_26 = { class: "detail-content" };
const _hoisted_27 = { class: "detail-content" };
const _hoisted_28 = { class: "detail-content" };
const _hoisted_29 = { class: "strategy-options" };
const _hoisted_30 = ["onClick"];
const _hoisted_31 = { class: "strategy-info" };
const _hoisted_32 = { class: "strategy-label" };
const _hoisted_33 = { class: "strategy-desc" };
const _hoisted_34 = { class: "detail-content" };
const _hoisted_35 = {
  key: 0,
  class: "status-message warning"
};
const _hoisted_36 = { class: "add-mapping-form" };
const _hoisted_37 = { class: "form-row" };
const _hoisted_38 = { class: "field" };
const _hoisted_39 = { class: "field" };
const _hoisted_40 = { class: "form-row" };
const _hoisted_41 = { class: "field" };
const _hoisted_42 = { class: "form-row" };
const _hoisted_43 = { class: "field" };
const _hoisted_44 = { class: "field" };
const _hoisted_45 = { class: "form-row" };
const _hoisted_46 = { class: "field" };
const _hoisted_47 = { class: "form-row" };
const _hoisted_48 = { class: "field-action" };
const _hoisted_49 = {
  key: 1,
  class: "chain-settings"
};
const _hoisted_50 = { class: "chain-info" };
const _hoisted_51 = { class: "chain-value" };
const _hoisted_52 = {
  key: 2,
  class: "resolvers-list"
};
const _hoisted_53 = { class: "resolver-header" };
const _hoisted_54 = { class: "resolver-left" };
const _hoisted_55 = { class: "resolver-order" };
const _hoisted_56 = { class: "resolver-name" };
const _hoisted_57 = { class: "resolver-kind-badge" };
const _hoisted_58 = { class: "resolver-actions" };
const _hoisted_59 = {
  key: 0,
  class: "resolver-details"
};
const _hoisted_60 = { class: "resolver-url" };
const _hoisted_61 = { class: "resolver-scope" };
const _hoisted_62 = { class: "resolver-stage" };
const _hoisted_63 = {
  key: 3,
  class: "empty-hint"
};
const _hoisted_64 = { class: "detail-content" };
const _hoisted_65 = { class: "about-version" };
const _hoisted_66 = { class: "about-version-num" };
const _hoisted_67 = { class: "about-plugins-title" };
const _hoisted_68 = { class: "about-plugins" };
const _hoisted_69 = { class: "about-plugin-id" };
const _hoisted_70 = { class: "about-plugin-deps" };
const _hoisted_71 = { class: "settings-footer" };
const _hoisted_72 = { class: "footer-left" };
const _hoisted_73 = {
  key: 0,
  class: "dirty-indicator"
};
const _hoisted_74 = { class: "footer-right" };
const _sfc_main$d = /* @__PURE__ */ defineComponent({
  __name: "WorkspaceSettingsDialog",
  props: {
    visible: { type: Boolean },
    initialSection: {},
    initialTargetType: {}
  },
  emits: ["close"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const tsm = inject("tsm");
    const perspective = tsm?.getService("ui.perspectives")?.useSharedPerspective();
    const workspaceSettings = computed(() => perspective?.state?.workspaceSettings);
    const allCategories = [
      { id: "icons", label: "Icon Mappings", icon: "pi pi-palette" },
      { id: "views", label: "Views", icon: "pi pi-eye" },
      // nur sichtbar, wenn das ui-uimodel-forms-Plugin aktiv ist (Service-Lookup)
      { id: "widgets", label: "Property Widgets", icon: "pi pi-sliders-h" },
      { id: "actions", label: "Actions", icon: "pi pi-play" },
      { id: "events", label: "Event Mappings", icon: "pi pi-bolt" },
      { id: "storage", label: "Storage", icon: "pi pi-database" },
      { id: "resolvers", label: "Package Resolvers", icon: "pi pi-link" },
      { id: "about", label: "About", icon: "pi pi-info-circle" }
    ];
    const categories = computed(
      () => allCategories.filter((c) => c.id !== "widgets" || OverlaySettingsPanel.value)
    );
    const geneVersion = typeof __GENE_VERSION__ !== "undefined" ? __GENE_VERSION__ : "dev";
    const loadedManifests = computed(() => {
      const system = tsm?.getService?.("tsm.system");
      const manifests = system?.getManifests?.() || [];
      return [...manifests].sort((a, b) => (a?.id || "").localeCompare(b?.id || ""));
    });
    const selectedCategory = ref(
      props.initialSection || "icons"
    );
    const contentVisible = ref(false);
    watch(selectedCategory, () => {
      contentVisible.value = false;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTimeout(() => {
            contentVisible.value = true;
          }, 0);
        });
      });
    }, { immediate: true });
    const editorConfig = tsm?.getService("gene.editor.config");
    const iconRegistryService = computed(() => tsm?.getService("ui.instance-tree.iconRegistry") || null);
    const iconProviderRegistry = computed(() => tsm?.getService("gene.icons.registry") || null);
    const getAllMappings = computed(() => iconRegistryService.value?.getAllMappings);
    const MappingScope = computed(() => iconRegistryService.value?.MappingScope ?? { TYPE_ONLY: "TYPE_ONLY", TYPE_AND_SUBTYPES: "TYPE_AND_SUBTYPES" });
    const IconLibrary = computed(() => iconRegistryService.value?.IconLibrary ?? { PRIME_ICONS: "PRIME_ICONS", MATERIAL_SYMBOLS: "MATERIAL_SYMBOLS", FONT_AWESOME: "FONT_AWESOME", CUSTOM: "CUSTOM" });
    const ViewsEditorPanel = computed(() => tsm?.getService("ui.instance-tree.components")?.ViewsEditorPanel || null);
    const OverlaySettingsPanel = computed(() => tsm?.getService("ui.uimodel.forms")?.OverlaySettings || null);
    const IconPickerComponent = computed(() => tsm?.getService("ui.instance-tree.components")?.IconPicker || null);
    const actionComponents = computed(() => tsm?.getService("gene.action.components") || null);
    const EventMappingEditor = computed(() => actionComponents.value?.EventMappingEditor || null);
    const ActionEditor = computed(() => actionComponents.value?.ActionEditor || null);
    const storageStrategies = [
      {
        value: "single-file",
        label: "Single File",
        description: "All entities are stored in one file",
        icon: "pi pi-file"
      },
      {
        value: "file-per-entity",
        label: "File per Entity",
        description: "Each entity is stored in a separate file",
        icon: "pi pi-copy"
      }
    ];
    function setStorageStrategy(strategy) {
      perspective?.updateWorkspaceSettings?.({ storageStrategy: strategy });
    }
    const saving = ref(false);
    const overlayPanelRef = ref(null);
    function getFileSystem() {
      return tsm?.getService("gene.filesystem");
    }
    async function handleSave() {
      saving.value = true;
      try {
        await overlayPanelRef.value?.save?.();
        if (!editorConfig?.workspaceFileEntry?.value) {
          console.warn("[WorkspaceSettings] No workspace file entry, cannot save editor config");
          return;
        }
        const fileSystem = getFileSystem();
        console.log("[WorkspaceSettings] fileSystem:", !!fileSystem, "writeTextFile:", !!fileSystem?.writeTextFile);
        if (fileSystem?.writeTextFile) {
          await editorConfig.saveToFileSystem(fileSystem.writeTextFile);
          console.log("[WorkspaceSettings] Saved successfully");
        }
      } catch (e) {
        console.error("[WorkspaceSettings] Failed to save:", e);
      } finally {
        saving.value = false;
      }
    }
    function getFeatureValue(obj, featureName) {
      if (obj[featureName] !== void 0) return obj[featureName];
      if (typeof obj.eGet === "function") {
        const eClass = obj.eClass();
        const feature = eClass?.getEStructuralFeature(featureName);
        if (feature) return obj.eGet(feature);
      }
      return void 0;
    }
    const mappings = computed(() => {
      editorConfig?.editorConfig?.value;
      if (editorConfig?.iconMappings?.value) {
        return editorConfig.iconMappings.value.map((m) => {
          const targetTypeUri = getFeatureValue(m, "targetTypeUri") || "";
          const scope = getFeatureValue(m, "scope");
          const priority = getFeatureValue(m, "priority") || 0;
          const iconObj = getFeatureValue(m, "icon");
          let iconLibrary = IconLibrary.value.PRIME_ICONS;
          let iconName = "";
          if (iconObj) {
            const libValue = getFeatureValue(iconObj, "library");
            iconLibrary = mapFennecLibrary(libValue?.toString());
            iconName = getFeatureValue(iconObj, "name") || "";
          }
          return {
            targetType: targetTypeUri,
            scope: scope || MappingScope.value.TYPE_ONLY,
            priority,
            icon: { library: iconLibrary, name: iconName },
            _original: m
          };
        });
      }
      return getAllMappings.value?.() || [];
    });
    function mapFennecLibrary(fennecLib) {
      if (!fennecLib) return IconLibrary.value.PRIME_ICONS;
      if (fennecLib === "MATERIAL_SYMBOLS") return IconLibrary.value.MATERIAL_SYMBOLS;
      if (fennecLib === "FONT_AWESOME") return IconLibrary.value.FONT_AWESOME;
      if (fennecLib === "CUSTOM") return IconLibrary.value.CUSTOM;
      return IconLibrary.value.PRIME_ICONS;
    }
    function mapToFennecLibrary(lib) {
      switch (lib) {
        case IconLibrary.value.MATERIAL_SYMBOLS:
          return "MATERIAL_SYMBOLS";
        case IconLibrary.value.FONT_AWESOME:
          return "FONT_AWESOME";
        case IconLibrary.value.CUSTOM:
          return "CUSTOM";
        default:
          return "CUSTOM";
      }
    }
    const ClassPickerDialog = computed(() => tsm?.getService("ui.model-browser.components")?.ClassPickerDialog || null);
    const classPickerVisible = ref(false);
    function handleClassSelect(selection) {
      const nsUri = selection?.packageNsURI || "";
      const className = selection?.className || "";
      newMapping.value.targetType = `${nsUri}#${className}`;
      classPickerVisible.value = false;
    }
    const newMapping = ref({
      targetType: props.initialTargetType || "",
      icon: "",
      iconCssClass: "",
      scope: "TYPE_ONLY",
      priority: 20,
      library: "PRIME_ICONS"
    });
    const iconPickerVisible = ref(false);
    const iconPickerValue = ref(null);
    function openIconPicker() {
      iconPickerVisible.value = true;
    }
    function handleIconSelect(selected) {
      newMapping.value.icon = selected.iconName;
      newMapping.value.iconCssClass = selected.cssClass;
      newMapping.value.library = selected.providerId === "primeicons" ? "PRIME_ICONS" : "CUSTOM";
      iconPickerVisible.value = false;
    }
    const scopeOptions = computed(() => [
      { label: "Nur dieser Typ", value: MappingScope.value.TYPE_ONLY },
      { label: "Typ und Subtypen", value: MappingScope.value.TYPE_AND_SUBTYPES }
    ]);
    function addMapping() {
      if (!newMapping.value.targetType || !newMapping.value.icon) return;
      if (editorConfig) {
        const iconName = newMapping.value.iconCssClass || (newMapping.value.library === IconLibrary.value.PRIME_ICONS ? `pi pi-${newMapping.value.icon}` : newMapping.value.icon);
        editorConfig.addIconMapping(
          newMapping.value.targetType,
          iconName,
          {
            scope: newMapping.value.scope,
            priority: newMapping.value.priority,
            library: mapToFennecLibrary(newMapping.value.library)
          }
        );
      }
      newMapping.value = {
        targetType: "",
        icon: "",
        iconCssClass: "",
        scope: "TYPE_ONLY",
        priority: 20,
        library: "PRIME_ICONS"
      };
    }
    function removeMapping(mapping) {
      if (editorConfig && mapping._original) {
        editorConfig.removeIconMapping(mapping._original);
      }
    }
    function formatScope(scope) {
      return scope === MappingScope.value.TYPE_AND_SUBTYPES || scope === "TYPE_AND_SUBTYPES" ? "Typ + Sub" : "Nur Typ";
    }
    function formatTargetType(targetType) {
      if (!targetType) return "";
      const hashIndex = targetType.lastIndexOf("#");
      return hashIndex !== -1 ? targetType.substring(hashIndex + 1) : targetType;
    }
    function getIconClass(mapping) {
      const icon = mapping.icon;
      const iconName = icon?.name || "";
      if (iconName.startsWith("pi ") || iconName.startsWith("fa-")) return iconName;
      const lib = icon?.library?.toString() || "";
      switch (lib) {
        case "PRIME_ICONS":
          return `pi pi-${iconName}`;
        case "MATERIAL_SYMBOLS":
          return `material-symbols-${icon?.variant || "outlined"}`;
        case "FONT_AWESOME":
          return `fa-${icon?.variant || "solid"} fa-${iconName}`;
        case "CUSTOM":
          return iconName.startsWith("pi pi-") ? iconName : iconName;
        default:
          return iconName;
      }
    }
    function getIconDataUrl(mapping) {
      const cssClass = getIconClass(mapping);
      if (!cssClass || !cssClass.startsWith("custom-icon custom-icon--")) return void 0;
      const id = cssClass.replace("custom-icon custom-icon--", "");
      const registry = iconProviderRegistry.value;
      const provider = registry?.get?.("custom-icons");
      return provider?.getDataUrl?.(id);
    }
    const hasEditorConfig = computed(() => !!editorConfig?.initialized?.value);
    const isDirty = computed(() => !!editorConfig?.dirty?.value);
    const canSave = computed(() => !!editorConfig?.workspaceFileEntry?.value);
    const resolverKindOptions = [
      { label: "Local Registry", value: "LOCAL" },
      { label: "Model Atlas", value: "MODEL_ATLAS" }
    ];
    const newResolver = ref({
      name: "",
      kind: "MODEL_ATLAS",
      baseUrl: "",
      scopeName: "",
      stage: "release",
      token: ""
    });
    const resolversList = computed(() => {
      const ec = editorConfig;
      if (!ec) return [];
      const chain = ec.packageResolverChain?.value;
      if (!chain) return [];
      const rawChain = chain.__v_raw || chain;
      let resolvers = rawChain.resolvers;
      if (resolvers === void 0 && typeof rawChain.eGet === "function") {
        const eClass = rawChain.eClass();
        const feature = eClass?.getEStructuralFeature("resolvers");
        if (feature) resolvers = rawChain.eGet(feature);
      }
      if (!resolvers) return [];
      const arr = typeof resolvers.toArray === "function" ? resolvers.toArray() : resolvers;
      return Array.from(arr).map((r, index) => ({
        index,
        name: getFeatureValue(r, "name") || "",
        kind: getFeatureValue(r, "kind") || "LOCAL",
        enabled: getFeatureValue(r, "enabled") ?? true,
        baseUrl: getFeatureValue(r, "baseUrl") || "",
        scopeName: getFeatureValue(r, "scopeName") || "",
        stage: getFeatureValue(r, "stage") || "release",
        token: getFeatureValue(r, "token") || "",
        _original: r
      }));
    });
    const autoResolveReferences = computed(() => {
      const ec = editorConfig;
      if (!ec) return true;
      const chain = ec.packageResolverChain?.value;
      if (!chain) return true;
      const rawChain = chain.__v_raw || chain;
      return getFeatureValue(rawChain, "autoResolveReferences") ?? true;
    });
    const maxResolutionDepth = computed(() => {
      const ec = editorConfig;
      if (!ec) return -1;
      const chain = ec.packageResolverChain?.value;
      if (!chain) return -1;
      const rawChain = chain.__v_raw || chain;
      return getFeatureValue(rawChain, "maxResolutionDepth") ?? -1;
    });
    function addResolver() {
      const ec = editorConfig;
      if (!ec?.addPackageResolver) return;
      ec.addPackageResolver({
        name: newResolver.value.name || (newResolver.value.kind === "MODEL_ATLAS" ? "Atlas Server" : "Local"),
        kind: newResolver.value.kind,
        enabled: true,
        baseUrl: newResolver.value.baseUrl || void 0,
        scopeName: newResolver.value.scopeName || void 0,
        stage: newResolver.value.stage || "release",
        token: newResolver.value.token || void 0
      });
      newResolver.value = { name: "", kind: "MODEL_ATLAS", baseUrl: "", scopeName: "", stage: "release", token: "" };
    }
    function removeResolver(index) {
      const ec = editorConfig;
      if (!ec?.removePackageResolver) return;
      ec.removePackageResolver(index);
    }
    function toggleResolver(resolver) {
      const raw = resolver._original;
      if (!raw) return;
      const current = getFeatureValue(raw, "enabled") ?? true;
      if (typeof raw.eSet === "function") {
        const eClass = raw.eClass();
        const feature = eClass?.getEStructuralFeature("enabled");
        if (feature) raw.eSet(feature, !current);
      } else {
        raw.enabled = !current;
      }
      const ec = editorConfig;
      if (ec?.markDirty) ec.markDirty();
    }
    function formatKind(kind) {
      return kind === "MODEL_ATLAS" ? "Model Atlas" : "Local";
    }
    return (_ctx, _cache) => {
      const _directive_tid = resolveDirective("tid");
      const _directive_tooltip = resolveDirective("tooltip");
      return openBlock(), createBlock(Teleport, { to: "body" }, [
        __props.visible ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "settings-overlay",
          onClick: _cache[17] || (_cache[17] = withModifiers(($event) => emit("close"), ["self"]))
        }, [
          createElementVNode("div", _hoisted_1$d, [
            createCommentVNode(" Header "),
            createElementVNode("div", _hoisted_2$d, [
              _cache[19] || (_cache[19] = createElementVNode(
                "span",
                { class: "settings-title" },
                "Workspace Settings",
                -1
                /* CACHED */
              )),
              createElementVNode("button", {
                class: "close-btn",
                onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
              }, [..._cache[18] || (_cache[18] = [
                createElementVNode(
                  "i",
                  { class: "pi pi-times" },
                  null,
                  -1
                  /* CACHED */
                )
              ])])
            ]),
            createElementVNode("div", _hoisted_3$d, [
              createCommentVNode(" Master: Category List "),
              createElementVNode("div", _hoisted_4$d, [
                (openBlock(true), createElementBlock(
                  Fragment,
                  null,
                  renderList(unref(categories), (cat) => {
                    return openBlock(), createElementBlock("button", {
                      key: cat.id,
                      "data-testid": `ui-layout.WorkspaceSettingsDialog.category-${cat.id}`,
                      class: normalizeClass(["category-item", { active: unref(selectedCategory) === cat.id }]),
                      onClick: ($event) => selectedCategory.value = cat.id
                    }, [
                      createElementVNode(
                        "i",
                        {
                          class: normalizeClass(cat.icon)
                        },
                        null,
                        2
                        /* CLASS */
                      ),
                      createElementVNode(
                        "span",
                        null,
                        toDisplayString(cat.label),
                        1
                        /* TEXT */
                      )
                    ], 10, _hoisted_5$a);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ]),
              createCommentVNode(" Detail: Settings Content "),
              createElementVNode("div", _hoisted_6$a, [
                createCommentVNode(" Loading indicator between category switches "),
                !unref(contentVisible) ? (openBlock(), createElementBlock("div", _hoisted_7$a, [..._cache[20] || (_cache[20] = [
                  createElementVNode(
                    "div",
                    { class: "loading-spinner" },
                    null,
                    -1
                    /* CACHED */
                  )
                ])])) : unref(selectedCategory) === "icons" ? (openBlock(), createElementBlock(
                  Fragment,
                  { key: 1 },
                  [
                    createCommentVNode(" Icon Mappings "),
                    createElementVNode("div", _hoisted_8$8, [
                      _cache[27] || (_cache[27] = createElementVNode(
                        "h3",
                        { class: "detail-title" },
                        "Icon Mappings",
                        -1
                        /* CACHED */
                      )),
                      _cache[28] || (_cache[28] = createElementVNode(
                        "p",
                        { class: "detail-description" },
                        "Configure custom icons for EClasses in the instance tree.",
                        -1
                        /* CACHED */
                      )),
                      createCommentVNode(" Status messages "),
                      !unref(canSave) && unref(hasEditorConfig) ? (openBlock(), createElementBlock("div", _hoisted_9$7, [..._cache[21] || (_cache[21] = [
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
                          "Open a workspace file (.wsp) to save changes.",
                          -1
                          /* CACHED */
                        )
                      ])])) : !unref(hasEditorConfig) ? (openBlock(), createElementBlock("div", _hoisted_10$6, [..._cache[22] || (_cache[22] = [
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
                          "EditorConfig not available.",
                          -1
                          /* CACHED */
                        )
                      ])])) : createCommentVNode("v-if", true),
                      createCommentVNode(" Add new mapping "),
                      createElementVNode("div", _hoisted_11$5, [
                        createElementVNode("div", _hoisted_12$5, [
                          createElementVNode("div", _hoisted_13$3, [
                            _cache[23] || (_cache[23] = createElementVNode(
                              "label",
                              null,
                              "Class",
                              -1
                              /* CACHED */
                            )),
                            withDirectives(createVNode(unref(Button), {
                              label: unref(newMapping).targetType ? formatTargetType(unref(newMapping).targetType) : "Select class...",
                              icon: "pi pi-sitemap",
                              severity: "secondary",
                              outlined: "",
                              size: "small",
                              class: "class-picker-trigger",
                              onClick: _cache[1] || (_cache[1] = ($event) => classPickerVisible.value = true)
                            }, null, 8, ["label"]), [
                              [_directive_tid, "class-picker-btn"]
                            ])
                          ]),
                          createElementVNode("div", _hoisted_14$2, [
                            _cache[24] || (_cache[24] = createElementVNode(
                              "label",
                              null,
                              "Icon",
                              -1
                              /* CACHED */
                            )),
                            withDirectives(createVNode(unref(Button), {
                              label: unref(newMapping).icon || "Icon wählen...",
                              icon: unref(newMapping).iconCssClass || (unref(newMapping).icon ? `pi pi-${unref(newMapping).icon}` : "pi pi-th-large"),
                              severity: "secondary",
                              outlined: "",
                              size: "small",
                              class: "icon-picker-trigger",
                              onClick: openIconPicker
                            }, null, 8, ["label", "icon"]), [
                              [_directive_tid, "icon-picker-btn"]
                            ])
                          ])
                        ]),
                        createElementVNode("div", _hoisted_15$1, [
                          createElementVNode("div", _hoisted_16$1, [
                            _cache[25] || (_cache[25] = createElementVNode(
                              "label",
                              null,
                              "Scope",
                              -1
                              /* CACHED */
                            )),
                            createVNode(unref(Dropdown), {
                              modelValue: unref(newMapping).scope,
                              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(newMapping).scope = $event),
                              options: unref(scopeOptions),
                              optionLabel: "label",
                              optionValue: "value"
                            }, null, 8, ["modelValue", "options"])
                          ]),
                          createElementVNode("div", _hoisted_17$1, [
                            _cache[26] || (_cache[26] = createElementVNode(
                              "label",
                              null,
                              "Priority",
                              -1
                              /* CACHED */
                            )),
                            createVNode(unref(InputNumber), {
                              modelValue: unref(newMapping).priority,
                              "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(newMapping).priority = $event),
                              min: 0,
                              max: 100
                            }, null, 8, ["modelValue"])
                          ]),
                          createElementVNode("div", _hoisted_18$1, [
                            withDirectives(createVNode(unref(Button), {
                              icon: "pi pi-plus",
                              label: "Add",
                              onClick: addMapping,
                              disabled: !unref(newMapping).targetType || !unref(newMapping).icon
                            }, null, 8, ["disabled"]), [
                              [_directive_tid, "add-icon-mapping"]
                            ])
                          ])
                        ])
                      ]),
                      createCommentVNode(" Existing mappings "),
                      unref(mappings).length > 0 ? withDirectives((openBlock(), createElementBlock("div", _hoisted_19$1, [
                        createVNode(unref(DataTable), {
                          value: unref(mappings),
                          size: "small",
                          scrollable: "",
                          scrollHeight: "250px"
                        }, {
                          default: withCtx(() => [
                            createVNode(unref(Column), {
                              header: "",
                              style: { "width": "40px" }
                            }, {
                              body: withCtx(({ data }) => [
                                getIconDataUrl(data) ? (openBlock(), createElementBlock("img", {
                                  key: 0,
                                  src: getIconDataUrl(data),
                                  class: "custom-icon-preview",
                                  alt: ""
                                }, null, 8, _hoisted_20)) : (openBlock(), createElementBlock(
                                  "i",
                                  {
                                    key: 1,
                                    class: normalizeClass(getIconClass(data)),
                                    style: { "font-size": "1.1rem" }
                                  },
                                  null,
                                  2
                                  /* CLASS */
                                ))
                              ]),
                              _: 1
                              /* STABLE */
                            }),
                            createVNode(unref(Column), { header: "Class" }, {
                              body: withCtx(({ data }) => [
                                createElementVNode("span", {
                                  title: data.targetType
                                }, toDisplayString(formatTargetType(data.targetType)), 9, _hoisted_21)
                              ]),
                              _: 1
                              /* STABLE */
                            }),
                            createVNode(unref(Column), {
                              header: "Scope",
                              style: { "width": "90px" }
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
                              style: { "width": "50px" }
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
                      ])), [
                        [_directive_tid, "mappings-table"]
                      ]) : (openBlock(), createElementBlock("div", _hoisted_22, " No icon mappings configured yet. "))
                    ])
                  ],
                  2112
                  /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                )) : unref(selectedCategory) === "views" ? (openBlock(), createElementBlock(
                  Fragment,
                  { key: 2 },
                  [
                    createCommentVNode(" Views "),
                    createElementVNode("div", _hoisted_23, [
                      _cache[29] || (_cache[29] = createElementVNode(
                        "h3",
                        { class: "detail-title" },
                        "Views",
                        -1
                        /* CACHED */
                      )),
                      _cache[30] || (_cache[30] = createElementVNode(
                        "p",
                        { class: "detail-description" },
                        "Configure tree views to show/hide specific types in the instance tree.",
                        -1
                        /* CACHED */
                      )),
                      unref(ViewsEditorPanel) ? (openBlock(), createElementBlock("div", _hoisted_24, [
                        (openBlock(), createBlock(resolveDynamicComponent(unref(ViewsEditorPanel)), { packages: [] }))
                      ])) : createCommentVNode("v-if", true)
                    ])
                  ],
                  2112
                  /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                )) : unref(selectedCategory) === "widgets" ? (openBlock(), createElementBlock(
                  Fragment,
                  { key: 3 },
                  [
                    createCommentVNode(" Property Widgets (workspace-weite Widget-Overrides, ui-uimodel-forms) "),
                    createElementVNode("div", _hoisted_25, [
                      _cache[31] || (_cache[31] = createElementVNode(
                        "h3",
                        { class: "detail-title" },
                        "Property Widgets",
                        -1
                        /* CACHED */
                      )),
                      _cache[32] || (_cache[32] = createElementVNode(
                        "p",
                        { class: "detail-description" },
                        "Workspace-wide widget overrides for the generic property layout (e.g. render a feature as multiline editor).",
                        -1
                        /* CACHED */
                      )),
                      unref(OverlaySettingsPanel) ? (openBlock(), createBlock(
                        resolveDynamicComponent(unref(OverlaySettingsPanel)),
                        {
                          key: 0,
                          ref_key: "overlayPanelRef",
                          ref: overlayPanelRef,
                          onDirty: _cache[4] || (_cache[4] = ($event) => unref(editorConfig)?.markDirty?.())
                        },
                        null,
                        544
                        /* NEED_HYDRATION, NEED_PATCH */
                      )) : createCommentVNode("v-if", true)
                    ])
                  ],
                  2112
                  /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                )) : unref(selectedCategory) === "actions" ? (openBlock(), createElementBlock(
                  Fragment,
                  { key: 4 },
                  [
                    createCommentVNode(" Actions "),
                    createElementVNode("div", _hoisted_26, [
                      _cache[33] || (_cache[33] = createElementVNode(
                        "h3",
                        { class: "detail-title" },
                        "Actions",
                        -1
                        /* CACHED */
                      )),
                      _cache[34] || (_cache[34] = createElementVNode(
                        "p",
                        { class: "detail-description" },
                        "Configure actions that appear in context menus. Map handlers to object types.",
                        -1
                        /* CACHED */
                      )),
                      unref(ActionEditor) ? (openBlock(), createBlock(
                        resolveDynamicComponent(unref(ActionEditor)),
                        {
                          key: 0,
                          onDirty: _cache[5] || (_cache[5] = ($event) => unref(editorConfig)?.markDirty?.())
                        },
                        null,
                        32
                        /* NEED_HYDRATION */
                      )) : createCommentVNode("v-if", true)
                    ])
                  ],
                  2112
                  /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                )) : unref(selectedCategory) === "events" ? (openBlock(), createElementBlock(
                  Fragment,
                  { key: 5 },
                  [
                    createCommentVNode(" Event-Action Mappings "),
                    createElementVNode("div", _hoisted_27, [
                      _cache[35] || (_cache[35] = createElementVNode(
                        "h3",
                        { class: "detail-title" },
                        "Event-Action Mappings",
                        -1
                        /* CACHED */
                      )),
                      _cache[36] || (_cache[36] = createElementVNode(
                        "p",
                        { class: "detail-description" },
                        "Configure automated actions triggered by events (model changes, lifecycle, plugins).",
                        -1
                        /* CACHED */
                      )),
                      unref(EventMappingEditor) ? (openBlock(), createBlock(
                        resolveDynamicComponent(unref(EventMappingEditor)),
                        {
                          key: 0,
                          onDirty: _cache[6] || (_cache[6] = ($event) => unref(editorConfig)?.markDirty?.())
                        },
                        null,
                        32
                        /* NEED_HYDRATION */
                      )) : createCommentVNode("v-if", true)
                    ])
                  ],
                  2112
                  /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                )) : unref(selectedCategory) === "storage" ? (openBlock(), createElementBlock(
                  Fragment,
                  { key: 6 },
                  [
                    createCommentVNode(" Storage Strategy "),
                    createElementVNode("div", _hoisted_28, [
                      _cache[37] || (_cache[37] = createElementVNode(
                        "h3",
                        { class: "detail-title" },
                        "Storage Strategy",
                        -1
                        /* CACHED */
                      )),
                      _cache[38] || (_cache[38] = createElementVNode(
                        "p",
                        { class: "detail-description" },
                        "Choose how model data is stored in the workspace.",
                        -1
                        /* CACHED */
                      )),
                      createElementVNode("div", _hoisted_29, [
                        (openBlock(), createElementBlock(
                          Fragment,
                          null,
                          renderList(storageStrategies, (strategy) => {
                            return createElementVNode("button", {
                              key: strategy.value,
                              class: normalizeClass(["strategy-btn", { active: unref(workspaceSettings).storageStrategy === strategy.value }]),
                              onClick: ($event) => setStorageStrategy(strategy.value)
                            }, [
                              createElementVNode(
                                "i",
                                {
                                  class: normalizeClass(strategy.icon)
                                },
                                null,
                                2
                                /* CLASS */
                              ),
                              createElementVNode("div", _hoisted_31, [
                                createElementVNode(
                                  "span",
                                  _hoisted_32,
                                  toDisplayString(strategy.label),
                                  1
                                  /* TEXT */
                                ),
                                createElementVNode(
                                  "span",
                                  _hoisted_33,
                                  toDisplayString(strategy.description),
                                  1
                                  /* TEXT */
                                )
                              ])
                            ], 10, _hoisted_30);
                          }),
                          64
                          /* STABLE_FRAGMENT */
                        ))
                      ])
                    ])
                  ],
                  2112
                  /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                )) : unref(selectedCategory) === "resolvers" ? (openBlock(), createElementBlock(
                  Fragment,
                  { key: 7 },
                  [
                    createCommentVNode(" Package Resolvers "),
                    createElementVNode("div", _hoisted_34, [
                      _cache[50] || (_cache[50] = createElementVNode(
                        "h3",
                        { class: "detail-title" },
                        "Package Resolvers",
                        -1
                        /* CACHED */
                      )),
                      _cache[51] || (_cache[51] = createElementVNode(
                        "p",
                        { class: "detail-description" },
                        "Configure where imported EPackages are resolved from. Resolvers are tried in order.",
                        -1
                        /* CACHED */
                      )),
                      createCommentVNode(" Status "),
                      !unref(hasEditorConfig) ? (openBlock(), createElementBlock("div", _hoisted_35, [..._cache[39] || (_cache[39] = [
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
                          "EditorConfig not available.",
                          -1
                          /* CACHED */
                        )
                      ])])) : createCommentVNode("v-if", true),
                      createCommentVNode(" Add new resolver form "),
                      createElementVNode("div", _hoisted_36, [
                        createElementVNode("div", _hoisted_37, [
                          createElementVNode("div", _hoisted_38, [
                            _cache[40] || (_cache[40] = createElementVNode(
                              "label",
                              null,
                              "Kind",
                              -1
                              /* CACHED */
                            )),
                            createVNode(unref(Dropdown), {
                              modelValue: unref(newResolver).kind,
                              "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => unref(newResolver).kind = $event),
                              options: resolverKindOptions,
                              optionLabel: "label",
                              optionValue: "value"
                            }, null, 8, ["modelValue"])
                          ]),
                          createElementVNode("div", _hoisted_39, [
                            _cache[41] || (_cache[41] = createElementVNode(
                              "label",
                              null,
                              "Name",
                              -1
                              /* CACHED */
                            )),
                            withDirectives(createElementVNode(
                              "input",
                              {
                                "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => unref(newResolver).name = $event),
                                class: "resolver-input",
                                placeholder: "e.g. Company Atlas"
                              },
                              null,
                              512
                              /* NEED_PATCH */
                            ), [
                              [vModelText, unref(newResolver).name]
                            ])
                          ])
                        ]),
                        unref(newResolver).kind === "MODEL_ATLAS" ? (openBlock(), createElementBlock(
                          Fragment,
                          { key: 0 },
                          [
                            createElementVNode("div", _hoisted_40, [
                              createElementVNode("div", _hoisted_41, [
                                _cache[42] || (_cache[42] = createElementVNode(
                                  "label",
                                  null,
                                  "Server URL",
                                  -1
                                  /* CACHED */
                                )),
                                withDirectives(createElementVNode(
                                  "input",
                                  {
                                    "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => unref(newResolver).baseUrl = $event),
                                    class: "resolver-input",
                                    placeholder: "http://localhost:8185/rest"
                                  },
                                  null,
                                  512
                                  /* NEED_PATCH */
                                ), [
                                  [vModelText, unref(newResolver).baseUrl]
                                ])
                              ])
                            ]),
                            createElementVNode("div", _hoisted_42, [
                              createElementVNode("div", _hoisted_43, [
                                _cache[43] || (_cache[43] = createElementVNode(
                                  "label",
                                  null,
                                  "Scope",
                                  -1
                                  /* CACHED */
                                )),
                                withDirectives(createElementVNode(
                                  "input",
                                  {
                                    "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => unref(newResolver).scopeName = $event),
                                    class: "resolver-input",
                                    placeholder: "main"
                                  },
                                  null,
                                  512
                                  /* NEED_PATCH */
                                ), [
                                  [vModelText, unref(newResolver).scopeName]
                                ])
                              ]),
                              createElementVNode("div", _hoisted_44, [
                                _cache[44] || (_cache[44] = createElementVNode(
                                  "label",
                                  null,
                                  "Stage",
                                  -1
                                  /* CACHED */
                                )),
                                withDirectives(createElementVNode(
                                  "input",
                                  {
                                    "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => unref(newResolver).stage = $event),
                                    class: "resolver-input",
                                    placeholder: "release"
                                  },
                                  null,
                                  512
                                  /* NEED_PATCH */
                                ), [
                                  [vModelText, unref(newResolver).stage]
                                ])
                              ])
                            ]),
                            createElementVNode("div", _hoisted_45, [
                              createElementVNode("div", _hoisted_46, [
                                _cache[45] || (_cache[45] = createElementVNode(
                                  "label",
                                  null,
                                  "Token (optional)",
                                  -1
                                  /* CACHED */
                                )),
                                withDirectives(createElementVNode(
                                  "input",
                                  {
                                    "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => unref(newResolver).token = $event),
                                    class: "resolver-input",
                                    type: "password",
                                    placeholder: "Bearer token"
                                  },
                                  null,
                                  512
                                  /* NEED_PATCH */
                                ), [
                                  [vModelText, unref(newResolver).token]
                                ])
                              ])
                            ])
                          ],
                          64
                          /* STABLE_FRAGMENT */
                        )) : createCommentVNode("v-if", true),
                        createElementVNode("div", _hoisted_47, [
                          createElementVNode("div", _hoisted_48, [
                            createVNode(unref(Button), {
                              icon: "pi pi-plus",
                              label: "Add Resolver",
                              onClick: addResolver,
                              disabled: unref(newResolver).kind === "MODEL_ATLAS" && (!unref(newResolver).baseUrl || !unref(newResolver).scopeName)
                            }, null, 8, ["disabled"])
                          ])
                        ])
                      ]),
                      createCommentVNode(" Chain settings "),
                      unref(resolversList).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_49, [
                        createElementVNode("div", _hoisted_50, [
                          _cache[46] || (_cache[46] = createElementVNode(
                            "span",
                            { class: "chain-label" },
                            "Auto-Resolve:",
                            -1
                            /* CACHED */
                          )),
                          createElementVNode(
                            "span",
                            {
                              class: normalizeClass(unref(autoResolveReferences) ? "badge-on" : "badge-off")
                            },
                            toDisplayString(unref(autoResolveReferences) ? "On" : "Off"),
                            3
                            /* TEXT, CLASS */
                          ),
                          _cache[47] || (_cache[47] = createElementVNode(
                            "span",
                            {
                              class: "chain-label",
                              style: { "margin-left": "16px" }
                            },
                            "Max Depth:",
                            -1
                            /* CACHED */
                          )),
                          createElementVNode(
                            "span",
                            _hoisted_51,
                            toDisplayString(unref(maxResolutionDepth) === -1 ? "Unlimited" : unref(maxResolutionDepth)),
                            1
                            /* TEXT */
                          )
                        ])
                      ])) : createCommentVNode("v-if", true),
                      createCommentVNode(" Existing resolvers "),
                      unref(resolversList).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_52, [
                        (openBlock(true), createElementBlock(
                          Fragment,
                          null,
                          renderList(unref(resolversList), (resolver, idx) => {
                            return openBlock(), createElementBlock(
                              "div",
                              {
                                key: idx,
                                class: normalizeClass(["resolver-item", { disabled: !resolver.enabled }])
                              },
                              [
                                createElementVNode("div", _hoisted_53, [
                                  createElementVNode("div", _hoisted_54, [
                                    createElementVNode(
                                      "span",
                                      _hoisted_55,
                                      toDisplayString(idx + 1),
                                      1
                                      /* TEXT */
                                    ),
                                    createElementVNode(
                                      "i",
                                      {
                                        class: normalizeClass(resolver.kind === "MODEL_ATLAS" ? "pi pi-globe" : "pi pi-folder")
                                      },
                                      null,
                                      2
                                      /* CLASS */
                                    ),
                                    createElementVNode(
                                      "span",
                                      _hoisted_56,
                                      toDisplayString(resolver.name || formatKind(resolver.kind)),
                                      1
                                      /* TEXT */
                                    ),
                                    createElementVNode(
                                      "span",
                                      _hoisted_57,
                                      toDisplayString(formatKind(resolver.kind)),
                                      1
                                      /* TEXT */
                                    )
                                  ]),
                                  createElementVNode("div", _hoisted_58, [
                                    withDirectives(createVNode(unref(Button), {
                                      icon: resolver.enabled ? "pi pi-eye" : "pi pi-eye-slash",
                                      text: "",
                                      rounded: "",
                                      size: "small",
                                      severity: resolver.enabled ? "secondary" : "warning",
                                      onClick: ($event) => toggleResolver(resolver)
                                    }, null, 8, ["icon", "severity", "onClick"]), [
                                      [
                                        _directive_tooltip,
                                        resolver.enabled ? "Disable" : "Enable",
                                        void 0,
                                        { top: true }
                                      ]
                                    ]),
                                    createVNode(unref(Button), {
                                      icon: "pi pi-trash",
                                      text: "",
                                      rounded: "",
                                      severity: "danger",
                                      size: "small",
                                      onClick: ($event) => removeResolver(idx)
                                    }, null, 8, ["onClick"])
                                  ])
                                ]),
                                resolver.kind === "MODEL_ATLAS" ? (openBlock(), createElementBlock("div", _hoisted_59, [
                                  createElementVNode(
                                    "span",
                                    _hoisted_60,
                                    toDisplayString(resolver.baseUrl),
                                    1
                                    /* TEXT */
                                  ),
                                  _cache[48] || (_cache[48] = createElementVNode(
                                    "span",
                                    { class: "resolver-sep" },
                                    "/",
                                    -1
                                    /* CACHED */
                                  )),
                                  createElementVNode(
                                    "span",
                                    _hoisted_61,
                                    toDisplayString(resolver.scopeName),
                                    1
                                    /* TEXT */
                                  ),
                                  _cache[49] || (_cache[49] = createElementVNode(
                                    "span",
                                    { class: "resolver-sep" },
                                    "@",
                                    -1
                                    /* CACHED */
                                  )),
                                  createElementVNode(
                                    "span",
                                    _hoisted_62,
                                    toDisplayString(resolver.stage),
                                    1
                                    /* TEXT */
                                  )
                                ])) : createCommentVNode("v-if", true)
                              ],
                              2
                              /* CLASS */
                            );
                          }),
                          128
                          /* KEYED_FRAGMENT */
                        ))
                      ])) : (openBlock(), createElementBlock("div", _hoisted_63, " No package resolvers configured. Local registry is always used as default. "))
                    ])
                  ],
                  2112
                  /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                )) : unref(selectedCategory) === "about" ? (openBlock(), createElementBlock(
                  Fragment,
                  { key: 8 },
                  [
                    createCommentVNode(" About "),
                    createElementVNode("div", _hoisted_64, [
                      _cache[54] || (_cache[54] = createElementVNode(
                        "h3",
                        { class: "detail-title" },
                        "About",
                        -1
                        /* CACHED */
                      )),
                      _cache[55] || (_cache[55] = createElementVNode(
                        "p",
                        { class: "detail-description" },
                        "GenE version and the manifests of the loaded plugins.",
                        -1
                        /* CACHED */
                      )),
                      createElementVNode("div", _hoisted_65, [
                        _cache[52] || (_cache[52] = createElementVNode(
                          "i",
                          { class: "pi pi-box" },
                          null,
                          -1
                          /* CACHED */
                        )),
                        _cache[53] || (_cache[53] = createElementVNode(
                          "span",
                          { class: "about-version-name" },
                          "GenE",
                          -1
                          /* CACHED */
                        )),
                        createElementVNode(
                          "span",
                          _hoisted_66,
                          "v" + toDisplayString(unref(geneVersion)),
                          1
                          /* TEXT */
                        )
                      ]),
                      createElementVNode(
                        "h4",
                        _hoisted_67,
                        "Loaded plugins (" + toDisplayString(unref(loadedManifests).length) + ")",
                        1
                        /* TEXT */
                      ),
                      createElementVNode("div", _hoisted_68, [
                        createVNode(unref(DataTable), {
                          value: unref(loadedManifests),
                          size: "small",
                          scrollable: "",
                          scrollHeight: "360px"
                        }, {
                          default: withCtx(() => [
                            createVNode(unref(Column), { header: "ID" }, {
                              body: withCtx(({ data }) => [
                                createElementVNode(
                                  "span",
                                  _hoisted_69,
                                  toDisplayString(data.id),
                                  1
                                  /* TEXT */
                                )
                              ]),
                              _: 1
                              /* STABLE */
                            }),
                            createVNode(unref(Column), { header: "Name" }, {
                              body: withCtx(({ data }) => [
                                createTextVNode(
                                  toDisplayString(data.name || "—"),
                                  1
                                  /* TEXT */
                                )
                              ]),
                              _: 1
                              /* STABLE */
                            }),
                            createVNode(unref(Column), {
                              header: "Version",
                              style: { "width": "110px" }
                            }, {
                              body: withCtx(({ data }) => [
                                createTextVNode(
                                  toDisplayString(data.version || "—"),
                                  1
                                  /* TEXT */
                                )
                              ]),
                              _: 1
                              /* STABLE */
                            }),
                            createVNode(unref(Column), { header: "Dependencies" }, {
                              body: withCtx(({ data }) => [
                                createElementVNode(
                                  "span",
                                  _hoisted_70,
                                  toDisplayString(data.dependencies && data.dependencies.length ? data.dependencies.join(", ") : "—"),
                                  1
                                  /* TEXT */
                                )
                              ]),
                              _: 1
                              /* STABLE */
                            })
                          ]),
                          _: 1
                          /* STABLE */
                        }, 8, ["value"])
                      ])
                    ])
                  ],
                  2112
                  /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                )) : createCommentVNode("v-if", true)
              ])
            ]),
            createCommentVNode(" Icon Picker Dialog (outside v-else-if chain) "),
            createVNode(unref(Dialog), {
              visible: unref(iconPickerVisible),
              "onUpdate:visible": _cache[14] || (_cache[14] = ($event) => isRef(iconPickerVisible) ? iconPickerVisible.value = $event : null),
              header: "Icon auswählen",
              modal: true,
              style: { width: "520px" }
            }, {
              default: withCtx(() => [
                unref(IconPickerComponent) ? (openBlock(), createBlock(resolveDynamicComponent(unref(IconPickerComponent)), {
                  key: 0,
                  modelValue: unref(iconPickerValue),
                  "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => isRef(iconPickerValue) ? iconPickerValue.value = $event : null),
                  "add-custom-icon": unref(editorConfig)?.addCustomIcon,
                  onSelect: handleIconSelect
                }, null, 40, ["modelValue", "add-custom-icon"])) : createCommentVNode("v-if", true)
              ]),
              _: 1
              /* STABLE */
            }, 8, ["visible"]),
            createCommentVNode(" Class Picker Dialog (shared component via TSM service) "),
            unref(ClassPickerDialog) ? (openBlock(), createBlock(resolveDynamicComponent(unref(ClassPickerDialog)), {
              key: 0,
              visible: unref(classPickerVisible),
              "onUpdate:visible": _cache[15] || (_cache[15] = ($event) => isRef(classPickerVisible) ? classPickerVisible.value = $event : null),
              header: "Select Class",
              onSelect: handleClassSelect
            }, null, 40, ["visible"])) : createCommentVNode("v-if", true),
            createCommentVNode(" Footer with Save button "),
            createElementVNode("div", _hoisted_71, [
              createElementVNode("div", _hoisted_72, [
                unref(isDirty) ? (openBlock(), createElementBlock("span", _hoisted_73, [..._cache[56] || (_cache[56] = [
                  createElementVNode(
                    "i",
                    { class: "pi pi-circle-fill" },
                    null,
                    -1
                    /* CACHED */
                  ),
                  createTextVNode(
                    " Unsaved changes ",
                    -1
                    /* CACHED */
                  )
                ])])) : createCommentVNode("v-if", true)
              ]),
              createElementVNode("div", _hoisted_74, [
                createVNode(unref(Button), {
                  label: "Cancel",
                  text: "",
                  size: "small",
                  onClick: _cache[16] || (_cache[16] = ($event) => emit("close"))
                }),
                createVNode(unref(Button), {
                  label: unref(saving) ? "Saving..." : "Save",
                  icon: "pi pi-save",
                  size: "small",
                  disabled: unref(saving) || !unref(isDirty),
                  loading: unref(saving),
                  onClick: handleSave
                }, null, 8, ["label", "disabled", "loading"])
              ])
            ])
          ])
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

const WorkspaceSettingsDialog = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["__scopeId", "data-v-ff7773dc"]]);

const _hoisted_1$c = { class: "activity-bar" };
const _hoisted_2$c = { class: "activity-bar-perspectives" };
const _hoisted_3$c = ["title", "data-perspective", "onClick"];
const _hoisted_4$c = ["src"];
const _hoisted_5$9 = {
  key: 0,
  class: "activity-bar-views"
};
const _hoisted_6$9 = ["title", "data-perspective", "onClick"];
const _hoisted_7$9 = ["src"];
const _hoisted_8$7 = {
  key: 1,
  class: "activity-bar-bottom"
};
const _sfc_main$c = /* @__PURE__ */ defineComponent({
  __name: "ActivityBar",
  emits: ["settings", "perspective-change"],
  setup(__props, { emit: __emit }) {
    const tsm = inject("tsm");
    function getIconDataUrl(iconClass) {
      if (!iconClass || !iconClass.startsWith("custom-icon custom-icon--")) return void 0;
      const id = iconClass.replace("custom-icon custom-icon--", "");
      const registry = tsm?.getService("gene.icons.registry");
      const provider = registry?.get?.("custom-icons");
      return provider?.getDataUrl?.(id);
    }
    const perspectiveService = shallowRef(null);
    const perspectiveManager = shallowRef(null);
    const currentPerspective = ref("explorer");
    const showSettings = ref(false);
    const settingsSection = ref(void 0);
    const settingsTargetType = ref(void 0);
    function openSettings(section, targetType) {
      settingsSection.value = section;
      settingsTargetType.value = targetType;
      showSettings.value = true;
    }
    function closeSettings() {
      showSettings.value = false;
      settingsSection.value = void 0;
      settingsTargetType.value = void 0;
    }
    onMounted(() => {
      const eventBus = tsm?.getService("gene.eventbus");
      eventBus?.on?.("show-workspace-settings", (payload) => {
        openSettings(payload?.section, payload?.targetType);
      });
    });
    const allPerspectives = computed(() => {
      const registered = perspectiveManager.value?.registry.getAll() ?? [];
      return registered.map((p) => ({
        id: p.id,
        icon: p.icon,
        label: p.name,
        tooltip: p.name,
        requiresWorkspace: p.requiresWorkspace ?? false,
        isView: p.id.startsWith("view-"),
        editorId: p.editorId
      }));
    });
    const hasWorkspace = computed(() => {
      if (perspectiveManager.value) return !!perspectiveManager.value.state.workspace;
      return !!perspectiveService.value?.useSharedPerspective()?.state?.openWorkspace;
    });
    const frontEditorId = ref(null);
    tsm?.whenService?.("ui.layout.state", (svc) => {
      const layout = svc.useLayoutState();
      watch(() => layout.state.activeEditorTabId, (tabId) => {
        const front = tsm?.getService("gene.editor.front");
        frontEditorId.value = tabId ? front?.editorIdOf?.(tabId) ?? null : null;
      }, { immediate: true });
    });
    const editorKontext = shallowRef(null);
    tsm?.whenService?.("gene.editor.context", (dienst) => {
      editorKontext.value = dienst;
    });
    const abgeloest = computed(() => editorKontext.value?.abgeloestePerspektiven?.() ?? []);
    const bereit = computed(() => editorKontext.value !== null);
    const corePerspectives = computed(() => {
      if (!bereit.value) return [];
      return allPerspectives.value.filter(
        (p) => (!p.requiresWorkspace || hasWorkspace.value) && !p.isView && !abgeloest.value.includes(p.id)
      );
    });
    const viewPerspectives = computed(() => {
      if (!bereit.value) return [];
      return allPerspectives.value.filter(
        (p) => (!p.requiresWorkspace || hasWorkspace.value) && p.isView && !abgeloest.value.includes(p.id) && (!p.editorId || p.editorId === frontEditorId.value)
      );
    });
    tsm?.whenService?.("ui.registry.perspectives", (pm) => {
      perspectiveManager.value = pm;
    });
    tsm?.whenService?.("ui.perspectives", (service) => {
      perspectiveService.value = service;
    });
    const managerPerspectiveId = computed(() => {
      if (perspectiveManager.value) return perspectiveManager.value.state.currentPerspectiveId ?? null;
      return perspectiveService.value?.useSharedPerspective()?.state?.currentPerspective ?? null;
    });
    watch([managerPerspectiveId, corePerspectives, viewPerspectives], ([id]) => {
      const inDerLeiste = (pid) => corePerspectives.value.some((p) => p.id === pid) || viewPerspectives.value.some((p) => p.id === pid);
      if (id && id !== currentPerspective.value && inDerLeiste(id)) {
        currentPerspective.value = id;
      }
    }, { immediate: true });
    const emit = __emit;
    async function handlePerspectiveClick(perspectiveId) {
      console.log("[ActivityBar] handlePerspectiveClick:", perspectiveId);
      currentPerspective.value = perspectiveId;
      const isViewPerspective = perspectiveId.startsWith("view-");
      console.log("[ActivityBar] isViewPerspective:", isViewPerspective);
      if (isViewPerspective && perspectiveManager.value) {
        const perspective = perspectiveManager.value.registry.get(perspectiveId);
        console.log("[ActivityBar] Got perspective from registry:", perspective?.id, "has onActivate:", !!perspective?.onActivate);
        if (perspective?.onActivate) {
          try {
            console.log("[ActivityBar] Calling onActivate...");
            await perspective.onActivate({
              workspace: perspectiveManager.value.state.workspace,
              layout: null,
              panelRegistry: null,
              activityRegistry: null
            });
            console.log("[ActivityBar] onActivate completed");
          } catch (e) {
            console.error("[ActivityBar] Error activating view perspective:", e);
          }
        } else {
          console.warn("[ActivityBar] No onActivate callback found for perspective");
        }
        perspectiveManager.value.setCurrentPerspectiveId(perspectiveId);
      } else {
        if (perspectiveManager.value) {
          perspectiveManager.value.setCurrentPerspectiveId(perspectiveId);
        }
        try {
          const viewsService = tsm?.getService("gene.views");
          if (viewsService?.suspendViewFiltering) {
            console.log("[ActivityBar] Suspending view filtering for non-view perspective");
            viewsService.suspendViewFiltering();
          }
        } catch (e) {
          console.warn("[ActivityBar] Could not suspend view filtering:", e);
        }
        if (perspectiveService.value) {
          const persp = perspectiveService.value.useSharedPerspective();
          persp.switchTo(perspectiveId);
        }
        emit("perspective-change", perspectiveId);
      }
    }
    return (_ctx, _cache) => {
      const _directive_tid = resolveDirective("tid");
      return openBlock(), createElementBlock("div", _hoisted_1$c, [
        createCommentVNode(" Core Perspectives "),
        createElementVNode("div", _hoisted_2$c, [
          (openBlock(true), createElementBlock(
            Fragment,
            null,
            renderList(unref(corePerspectives), (persp) => {
              return openBlock(), createElementBlock("button", {
                key: persp.id,
                class: normalizeClass(["activity-item", { active: unref(currentPerspective) === persp.id }]),
                title: persp.tooltip,
                "data-perspective": persp.id,
                onClick: ($event) => handlePerspectiveClick(persp.id)
              }, [
                getIconDataUrl(persp.icon) ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  src: getIconDataUrl(persp.icon),
                  class: "activity-icon activity-icon--img",
                  alt: ""
                }, null, 8, _hoisted_4$c)) : (openBlock(), createElementBlock(
                  "i",
                  {
                    key: 1,
                    class: normalizeClass(persp.icon)
                  },
                  null,
                  2
                  /* CLASS */
                ))
              ], 10, _hoisted_3$c);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ]),
        createCommentVNode(" View Perspectives (from workspace treeViews) "),
        unref(viewPerspectives).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_5$9, [
          _cache[1] || (_cache[1] = createElementVNode(
            "div",
            { class: "activity-divider" },
            null,
            -1
            /* CACHED */
          )),
          (openBlock(true), createElementBlock(
            Fragment,
            null,
            renderList(unref(viewPerspectives), (persp) => {
              return openBlock(), createElementBlock("button", {
                key: persp.id,
                class: normalizeClass(["activity-item", { active: unref(currentPerspective) === persp.id }]),
                title: persp.tooltip,
                "data-perspective": persp.id,
                onClick: ($event) => handlePerspectiveClick(persp.id)
              }, [
                getIconDataUrl(persp.icon) ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  src: getIconDataUrl(persp.icon),
                  class: "activity-icon activity-icon--img",
                  alt: ""
                }, null, 8, _hoisted_7$9)) : (openBlock(), createElementBlock(
                  "i",
                  {
                    key: 1,
                    class: normalizeClass(persp.icon)
                  },
                  null,
                  2
                  /* CLASS */
                ))
              ], 10, _hoisted_6$9);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])) : createCommentVNode("v-if", true),
        unref(hasWorkspace) ? (openBlock(), createElementBlock("div", _hoisted_8$7, [
          withDirectives((openBlock(), createElementBlock("button", {
            class: "activity-item",
            title: "Workspace Settings",
            onClick: _cache[0] || (_cache[0] = ($event) => openSettings())
          }, [..._cache[2] || (_cache[2] = [
            createElementVNode(
              "i",
              { class: "pi pi-cog" },
              null,
              -1
              /* CACHED */
            )
          ])])), [
            [_directive_tid, "open-workspace-settings"]
          ])
        ])) : createCommentVNode("v-if", true),
        unref(showSettings) ? (openBlock(), createBlock(WorkspaceSettingsDialog, {
          key: 2,
          visible: unref(showSettings),
          "initial-section": unref(settingsSection),
          "initial-target-type": unref(settingsTargetType),
          onClose: closeSettings
        }, null, 8, ["visible", "initial-section", "initial-target-type"])) : createCommentVNode("v-if", true)
      ]);
    };
  }
});

const ActivityBar = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["__scopeId", "data-v-e6db0948"]]);

const _hoisted_1$b = { class: "menu-toolbar" };
const _hoisted_2$b = {
  key: 0,
  class: "menu-divider"
};
const _hoisted_3$b = ["disabled", "data-popover", "onClick"];
const _hoisted_4$b = {
  key: 0,
  class: "pi pi-spin pi-spinner"
};
const _sfc_main$b = /* @__PURE__ */ defineComponent({
  __name: "MenuBar",
  setup(__props) {
    const tsm = inject("tsm");
    const workspaceLoaded = ref(false);
    const items = ref([]);
    const executingId = ref(null);
    const activePopoverId = ref(null);
    const activePopoverComponent = ref(null);
    const popoverAnchor = ref(null);
    function closePopover() {
      activePopoverId.value = null;
      activePopoverComponent.value = null;
      popoverAnchor.value = null;
    }
    function handleOutsideClick(e) {
      const target = e.target;
      if (!target.closest(".menu-popover-dropdown") && !target.closest(".menu-btn[data-popover]")) {
        closePopover();
      }
    }
    onMounted(() => document.addEventListener("mousedown", handleOutsideClick));
    onUnmounted(() => document.removeEventListener("mousedown", handleOutsideClick));
    function loadMenu() {
      const menuRegistry = tsm?.getService("gene.menu.registry");
      const pm = tsm?.getService("ui.registry.perspectives");
      const ausTab = tsm?.getService("gene.editor.front")?.frontArt?.()?.replacesPerspective;
      let perspId = ausTab || pm?.state?.currentPerspectiveId || "";
      if (perspId.startsWith("view-")) perspId = "model-editor";
      workspaceLoaded.value = pm?.state?.workspace != null;
      if (!menuRegistry) return;
      items.value = menuRegistry.getMenu(perspId) || [];
      menuVersion.value++;
    }
    computed(() => items.value.length > 0);
    const menuVersion = ref(0);
    const reported = /* @__PURE__ */ new Set();
    function stateOf(item, which, fallback) {
      const value = item[which];
      if (typeof value !== "function") return !!value;
      try {
        return !!value();
      } catch (e) {
        const key = `${item.id}:${which}:${String(e)}`;
        if (!reported.has(key)) {
          reported.add(key);
          console.warn(`[MenuBar] ${which}() of "${item.id}" failed:`, e);
        }
        return fallback;
      }
    }
    function isDisabled(item) {
      void menuVersion.value;
      return stateOf(item, "disabled", true);
    }
    function isHidden(item) {
      void menuVersion.value;
      return stateOf(item, "hidden", false);
    }
    const shownItems = computed(() => {
      const visible = items.value.filter((item) => !isHidden(item));
      return visible.filter((item, i) => !item.separator || i > 0 && i < visible.length - 1 && !visible[i - 1].separator);
    });
    function isActive(item) {
      void menuVersion.value;
      return stateOf(item, "active", false);
    }
    function isLoading(item) {
      if (executingId.value === item.id) return true;
      return stateOf(item, "loading", false);
    }
    async function executeItem(item, event) {
      if (isDisabled(item) || isLoading(item)) return;
      if (item.popover) {
        if (activePopoverId.value === item.id) {
          closePopover();
        } else {
          const btn = event?.currentTarget;
          const rect = btn?.getBoundingClientRect();
          activePopoverId.value = item.id;
          activePopoverComponent.value = item.popover;
          popoverAnchor.value = rect ? { top: rect.bottom + 4, left: rect.left } : null;
        }
        return;
      }
      executingId.value = item.id;
      try {
        await item.action(event);
      } catch (e) {
        console.error("[MenuBar] Action failed:", item.id, e);
      } finally {
        executingId.value = null;
      }
    }
    onMounted(() => {
      const eb = tsm?.getService("gene.eventbus");
      if (eb?.on) {
        eb.on("gene:menu-changed", () => loadMenu());
      }
      const pm = tsm?.getService("ui.registry.perspectives");
      if (pm?.state) {
        watch(() => pm.state.currentPerspectiveId, () => {
          loadMenu();
          setTimeout(() => loadMenu(), 300);
        });
      }
      const layoutState = tsm?.getService("ui.layout.state")?.useLayoutState?.();
      if (layoutState?.state) {
        watch(() => layoutState.state.activeEditorTabId, () => loadMenu());
      }
      loadMenu();
    });
    return (_ctx, _cache) => {
      const _directive_tooltip = resolveDirective("tooltip");
      return openBlock(), createElementBlock(
        Fragment,
        null,
        [
          createElementVNode("div", _hoisted_1$b, [
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(unref(shownItems), (item, i) => {
                return openBlock(), createElementBlock(
                  Fragment,
                  {
                    key: item.id || i
                  },
                  [
                    item.separator ? (openBlock(), createElementBlock("div", _hoisted_2$b)) : withDirectives((openBlock(), createElementBlock("button", {
                      key: 1,
                      class: normalizeClass(["menu-btn", { active: isActive(item) || unref(activePopoverId) === item.id, loading: isLoading(item) }]),
                      disabled: isDisabled(item) || isLoading(item),
                      "data-popover": item.popover ? item.id : void 0,
                      onClick: ($event) => executeItem(item, $event)
                    }, [
                      isLoading(item) ? (openBlock(), createElementBlock("i", _hoisted_4$b)) : (openBlock(), createElementBlock(
                        "i",
                        {
                          key: 1,
                          class: normalizeClass(item.icon)
                        },
                        null,
                        2
                        /* CLASS */
                      ))
                    ], 10, _hoisted_3$b)), [
                      [
                        _directive_tooltip,
                        item.label,
                        void 0,
                        { bottom: true }
                      ]
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                );
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]),
          createCommentVNode(" Popover-Dropdown (außerhalb des Toolbars, fixed positioniert) "),
          (openBlock(), createBlock(Teleport, { to: "body" }, [
            unref(activePopoverComponent) && unref(popoverAnchor) ? (openBlock(), createElementBlock(
              "div",
              {
                key: 0,
                class: "menu-popover-dropdown",
                style: normalizeStyle({ top: unref(popoverAnchor).top + "px", left: unref(popoverAnchor).left + "px" })
              },
              [
                (openBlock(), createBlock(resolveDynamicComponent(unref(activePopoverComponent))))
              ],
              4
              /* STYLE */
            )) : createCommentVNode("v-if", true)
          ]))
        ],
        64
        /* STABLE_FRAGMENT */
      );
    };
  }
});

const MenuBar = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["__scopeId", "data-v-108ba2af"]]);

const _hoisted_1$a = ["title", "onClick"];
const _hoisted_2$a = {
  key: 1,
  class: "tab-letter"
};
const _hoisted_3$a = {
  key: 2,
  class: "badge"
};
const _hoisted_4$a = { class: "sidebar-title" };
const _hoisted_5$8 = {
  key: 0,
  class: "sidebar-header-actions"
};
const _hoisted_6$8 = ["disabled", "onClick"];
const _hoisted_7$8 = { class: "sidebar-content" };
const _hoisted_8$6 = {
  key: 0,
  class: "empty-sidebar"
};
const _hoisted_9$6 = { class: "sidebar-header bottom-header" };
const _hoisted_10$5 = { class: "sidebar-title" };
const _hoisted_11$4 = {
  key: 2,
  class: "drop-indicator"
};
const _hoisted_12$4 = {
  key: 0,
  class: "drop-indicator-small"
};
const _sfc_main$a = /* @__PURE__ */ defineComponent({
  __name: "PrimarySidebar",
  setup(__props) {
    const layout = useLayoutState();
    const tsm = inject("tsm");
    const panelHeaderActions = computed(() => {
      const panelId = activePanel.value?.id;
      if (!panelId) return null;
      const panelRegistry = tsm?.getService("ui.registry.panels");
      const regPanel = panelRegistry?.get?.(panelId);
      return regPanel?.headerActions || null;
    });
    const dragDrop = usePanelDragDrop();
    const visible = computed(() => layout.state.visibility.primarySidebar);
    const width = computed(() => layout.state.dimensions.primarySidebarWidth);
    const activePanel = computed(() => layout.activePrimaryPanel.value);
    const panels = computed(() => layout.primaryPanels.value);
    const shownIds = ref([]);
    watch(activePanel, (panel) => {
      if (panel && !shownIds.value.includes(panel.id)) shownIds.value.push(panel.id);
    }, { immediate: true });
    const shownPanels = computed(
      () => shownIds.value.map((id) => layout.state.panels.find((p) => p.id === id)).filter((p) => !!p)
    );
    const dock = computed(() => layout.state.docks?.["primary-bottom"] ?? null);
    const dockHostEl = ref(null);
    watch(dockHostEl, (el) => layout.setDockHost?.("primary-bottom", el));
    onBeforeUnmount(() => layout.setDockHost?.("primary-bottom", null));
    const untenHoehe = computed(() => layout.state.dimensions.primaryBottomHeight);
    let ziehtTrenner = false;
    let startY = 0;
    let startHoehe = 0;
    function trennerGedrueckt(event) {
      ziehtTrenner = true;
      startY = event.clientY;
      startHoehe = untenHoehe.value;
      window.addEventListener("mousemove", trennerBewegt);
      window.addEventListener("mouseup", trennerLosgelassen);
      event.preventDefault();
    }
    function trennerBewegt(event) {
      if (!ziehtTrenner) return;
      layout.setPrimaryBottomHeight?.(startHoehe + (startY - event.clientY));
    }
    function trennerLosgelassen() {
      ziehtTrenner = false;
      window.removeEventListener("mousemove", trennerBewegt);
      window.removeEventListener("mouseup", trennerLosgelassen);
    }
    const showMinimized = computed(() => !visible.value && panels.value.length > 0);
    const showEmptyDropZone = computed(() => panels.value.length === 0 && visible.value);
    const isDropTarget = computed(() => dragDrop.isDropTarget("primary"));
    const canDrop = computed(() => dragDrop.canDropOn("primary"));
    function handleMinimize() {
      layout.setPrimarySidebarVisible(false);
    }
    function handleExpand(panelId) {
      if (panelId) {
        layout.selectPanel(panelId, "primary");
      }
      layout.setPrimarySidebarVisible(true);
    }
    function onDragStart(event, panelId) {
      dragDrop.startDrag(event, panelId, "primary");
    }
    function onDragEnd() {
      dragDrop.endDrag();
    }
    function onDragOver(event) {
      dragDrop.handleDragOver(event, "primary");
    }
    function onDragEnter(event) {
      dragDrop.handleDragEnter(event, "primary");
    }
    function onDragLeave(event) {
      dragDrop.handleDragLeave(event, "primary");
    }
    function onDrop(event) {
      dragDrop.handleDrop(event, "primary");
    }
    return (_ctx, _cache) => {
      const _directive_tooltip = resolveDirective("tooltip");
      return openBlock(), createElementBlock(
        Fragment,
        null,
        [
          createCommentVNode(" Minimized sidebar (collapsed tab bar) "),
          unref(showMinimized) ? (openBlock(), createElementBlock(
            "div",
            {
              key: 0,
              class: normalizeClass(["primary-sidebar-minimized", { "drop-target": unref(isDropTarget), "can-drop": unref(canDrop) }]),
              onDragover: onDragOver,
              onDragenter: onDragEnter,
              onDragleave: onDragLeave,
              onDrop
            },
            [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(unref(panels), (panel) => {
                  return openBlock(), createElementBlock("button", {
                    key: panel.id,
                    class: normalizeClass(["minimized-tab", { active: unref(activePanel)?.id === panel.id }]),
                    title: panel.title,
                    onClick: ($event) => handleExpand(panel.id)
                  }, [
                    panel.icon ? (openBlock(), createElementBlock(
                      "i",
                      {
                        key: 0,
                        class: normalizeClass(panel.icon)
                      },
                      null,
                      2
                      /* CLASS */
                    )) : (openBlock(), createElementBlock(
                      "span",
                      _hoisted_2$a,
                      toDisplayString(panel.title.charAt(0)),
                      1
                      /* TEXT */
                    )),
                    panel.badge ? (openBlock(), createElementBlock(
                      "span",
                      _hoisted_3$a,
                      toDisplayString(panel.badge),
                      1
                      /* TEXT */
                    )) : createCommentVNode("v-if", true)
                  ], 10, _hoisted_1$a);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ],
            34
            /* CLASS, NEED_HYDRATION */
          )) : unref(visible) ? (openBlock(), createElementBlock(
            Fragment,
            { key: 1 },
            [
              createCommentVNode(" Expanded sidebar "),
              createElementVNode(
                "div",
                {
                  class: normalizeClass(["primary-sidebar", { "drop-target": unref(isDropTarget), "can-drop": unref(canDrop) }]),
                  style: normalizeStyle({ width: `${unref(width)}px` }),
                  onDragover: onDragOver,
                  onDragenter: onDragEnter,
                  onDragleave: onDragLeave,
                  onDrop
                },
                [
                  createCommentVNode("\n      The header names the navigator in front. No tab strip here: which\n      navigator is shown is the activity bar's choice, and a second row of the\n      same choices only said it twice. The others stay mounted below, hidden.\n    "),
                  unref(activePanel) ? (openBlock(), createElementBlock(
                    "div",
                    {
                      key: 0,
                      class: "sidebar-header",
                      draggable: "true",
                      onDragstart: _cache[0] || (_cache[0] = ($event) => onDragStart($event, unref(activePanel).id)),
                      onDragend: onDragEnd
                    },
                    [
                      _cache[3] || (_cache[3] = createElementVNode(
                        "i",
                        {
                          class: "pi pi-arrows-alt drag-handle",
                          title: "Drag to move panel"
                        },
                        null,
                        -1
                        /* CACHED */
                      )),
                      createElementVNode(
                        "span",
                        _hoisted_4$a,
                        toDisplayString(unref(activePanel).title),
                        1
                        /* TEXT */
                      ),
                      unref(panelHeaderActions) ? (openBlock(), createElementBlock("div", _hoisted_5$8, [
                        (openBlock(true), createElementBlock(
                          Fragment,
                          null,
                          renderList(unref(panelHeaderActions), (action) => {
                            return withDirectives((openBlock(), createElementBlock("button", {
                              key: action.icon,
                              class: "sidebar-action-btn",
                              disabled: action.disabled,
                              onClick: withModifiers(action.onClick, ["stop"])
                            }, [
                              createElementVNode(
                                "i",
                                {
                                  class: normalizeClass(action.icon)
                                },
                                null,
                                2
                                /* CLASS */
                              )
                            ], 8, _hoisted_6$8)), [
                              [
                                _directive_tooltip,
                                action.tooltip,
                                void 0,
                                { bottom: true }
                              ]
                            ]);
                          }),
                          128
                          /* KEYED_FRAGMENT */
                        ))
                      ])) : createCommentVNode("v-if", true),
                      createElementVNode("button", {
                        class: "minimize-btn",
                        title: "Minimize",
                        onClick: withModifiers(handleMinimize, ["stop"])
                      }, [..._cache[2] || (_cache[2] = [
                        createElementVNode(
                          "i",
                          { class: "pi pi-chevron-left" },
                          null,
                          -1
                          /* CACHED */
                        )
                      ])])
                    ],
                    32
                    /* NEED_HYDRATION */
                  )) : createCommentVNode("v-if", true),
                  createCommentVNode(" Panel content: every panel shown so far stays mounted, see shownPanels "),
                  createElementVNode("div", _hoisted_7$8, [
                    (openBlock(true), createElementBlock(
                      Fragment,
                      null,
                      renderList(unref(shownPanels), (panel) => {
                        return withDirectives((openBlock(), createElementBlock("div", {
                          key: panel.id,
                          class: "panel-host"
                        }, [
                          (openBlock(), createBlock(resolveDynamicComponent(panel.component)))
                        ])), [
                          [vShow, unref(activePanel)?.id === panel.id]
                        ]);
                      }),
                      128
                      /* KEYED_FRAGMENT */
                    )),
                    !unref(activePanel) ? (openBlock(), createElementBlock("div", _hoisted_8$6, [..._cache[4] || (_cache[4] = [
                      createElementVNode(
                        "span",
                        null,
                        "No panels",
                        -1
                        /* CACHED */
                      )
                    ])])) : createCommentVNode("v-if", true)
                  ]),
                  createCommentVNode(" Lower half: the dock zone - the tab in front renders its pane into the host "),
                  unref(dock) ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 1 },
                    [
                      createElementVNode(
                        "div",
                        {
                          class: "sidebar-splitter",
                          title: "Höhe ziehen",
                          onMousedown: trennerGedrueckt
                        },
                        null,
                        32
                        /* NEED_HYDRATION */
                      ),
                      createElementVNode(
                        "div",
                        {
                          class: "sidebar-bottom",
                          style: normalizeStyle({ height: `${unref(untenHoehe)}px` })
                        },
                        [
                          createElementVNode("div", _hoisted_9$6, [
                            unref(dock).icon ? (openBlock(), createElementBlock(
                              "i",
                              {
                                key: 0,
                                class: normalizeClass(unref(dock).icon)
                              },
                              null,
                              2
                              /* CLASS */
                            )) : createCommentVNode("v-if", true),
                            createElementVNode(
                              "span",
                              _hoisted_10$5,
                              toDisplayString(unref(dock).title),
                              1
                              /* TEXT */
                            ),
                            createElementVNode("button", {
                              class: "minimize-btn",
                              title: "Zurück in den Tab",
                              onClick: _cache[1] || (_cache[1] = withModifiers(($event) => unref(dock).undock(), ["stop"]))
                            }, [..._cache[5] || (_cache[5] = [
                              createElementVNode(
                                "i",
                                { class: "pi pi-external-link" },
                                null,
                                -1
                                /* CACHED */
                              )
                            ])])
                          ]),
                          createElementVNode(
                            "div",
                            {
                              ref_key: "dockHostEl",
                              ref: dockHostEl,
                              class: "sidebar-content dock-host"
                            },
                            null,
                            512
                            /* NEED_PATCH */
                          )
                        ],
                        4
                        /* STYLE */
                      )
                    ],
                    64
                    /* STABLE_FRAGMENT */
                  )) : createCommentVNode("v-if", true),
                  createCommentVNode(" Drop indicator "),
                  unref(isDropTarget) ? (openBlock(), createElementBlock("div", _hoisted_11$4, [..._cache[6] || (_cache[6] = [
                    createElementVNode(
                      "i",
                      { class: "pi pi-arrow-down" },
                      null,
                      -1
                      /* CACHED */
                    ),
                    createElementVNode(
                      "span",
                      null,
                      "Drop here",
                      -1
                      /* CACHED */
                    )
                  ])])) : createCommentVNode("v-if", true)
                ],
                38
                /* CLASS, STYLE, NEED_HYDRATION */
              )
            ],
            2112
            /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
          )) : unref(showEmptyDropZone) ? (openBlock(), createElementBlock(
            Fragment,
            { key: 2 },
            [
              createCommentVNode(" Empty drop zone (when no panels) "),
              createElementVNode(
                "div",
                {
                  class: normalizeClass(["primary-sidebar-empty", { "drop-target": unref(isDropTarget), "can-drop": unref(canDrop) }]),
                  onDragover: onDragOver,
                  onDragenter: onDragEnter,
                  onDragleave: onDragLeave,
                  onDrop
                },
                [
                  unref(isDropTarget) ? (openBlock(), createElementBlock("div", _hoisted_12$4, [..._cache[7] || (_cache[7] = [
                    createElementVNode(
                      "i",
                      { class: "pi pi-plus" },
                      null,
                      -1
                      /* CACHED */
                    )
                  ])])) : createCommentVNode("v-if", true)
                ],
                34
                /* CLASS, NEED_HYDRATION */
              )
            ],
            2112
            /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
          )) : createCommentVNode("v-if", true)
        ],
        2112
        /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
      );
    };
  }
});

const PrimarySidebar = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["__scopeId", "data-v-de3c65ed"]]);

const _hoisted_1$9 = { class: "editor-content" };
const _hoisted_2$9 = { class: "welcome-content" };
const _hoisted_3$9 = { class: "welcome-actions" };
const _hoisted_4$9 = {
  key: 0,
  class: "drop-indicator"
};
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "EditorArea",
  setup(__props) {
    const layout = useLayoutState();
    const dragDrop = usePanelDragDrop();
    const activeTab = computed(() => layout.activeEditorTab.value);
    computed(() => layout.state.editorTabs.length > 0);
    const isDropTarget = computed(() => dragDrop.isDropTarget("editor"));
    const canDrop = computed(() => dragDrop.canDropOn("editor"));
    function onDragOver(event) {
      dragDrop.handleDragOver(event, "editor");
    }
    function onDragEnter(event) {
      dragDrop.handleDragEnter(event, "editor");
    }
    function onDragLeave(event) {
      dragDrop.handleDragLeave(event, "editor");
    }
    function onDrop(event) {
      dragDrop.handleDrop(event, "editor");
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(
        "div",
        {
          class: normalizeClass(["editor-area", { "drop-target": unref(isDropTarget), "can-drop": unref(canDrop) }]),
          onDragover: onDragOver,
          onDragenter: onDragEnter,
          onDragleave: onDragLeave,
          onDrop
        },
        [
          createCommentVNode(" Editor content "),
          createElementVNode("div", _hoisted_1$9, [
            unref(activeTab) ? (openBlock(), createBlock(
              resolveDynamicComponent(unref(activeTab).component),
              mergeProps({ key: 0 }, unref(activeTab).props, {
                key: unref(activeTab).id
              }),
              null,
              16
              /* FULL_PROPS */
            )) : (openBlock(), createElementBlock(
              Fragment,
              { key: 1 },
              [
                createCommentVNode(" Welcome/empty state "),
                createElementVNode("div", _hoisted_2$9, [
                  _cache[1] || (_cache[1] = createStaticVNode('<div class="welcome-logo" data-v-2cf5246b><svg viewBox="360 250 280 460" class="gene-logo" data-v-2cf5246b><path fill="currentColor" stroke="none" d="M428.408325,363.101135 C474.020844,363.032562 519.182800,362.909119 564.344543,362.977051 C568.401855,362.983124 570.798218,361.718903 572.617371,358.135864 C575.148376,353.150604 578.193848,348.424561 580.108826,343.155212 C577.782410,341.728546 575.741211,342.270477 573.811279,342.268707 C521.483154,342.220306 469.154999,342.210480 416.826874,342.203705 C413.581757,342.203278 410.575867,342.356567 409.578796,337.990723 C407.768799,330.065552 408.531982,328.912689 416.608002,328.912048 C470.934296,328.907593 525.260742,328.820190 579.586487,328.984802 C584.565002,328.999908 586.689331,327.352936 587.789246,322.635986 C591.259155,307.755402 590.841858,310.076294 578.343933,309.970428 C551.560120,309.743561 524.773743,309.835693 497.988678,309.741699 C478.995300,309.675079 460.002380,309.459961 441.009064,309.427002 C432.528076,309.412262 424.046722,309.769379 415.565369,309.776947 C412.481720,309.779724 408.266235,311.105408 407.931702,305.896881 C407.495239,299.101807 410.133270,295.866180 415.806763,295.865448 C457.134247,295.860077 498.461761,295.899261 539.789246,295.892975 C555.286926,295.890625 570.785950,295.676178 586.281494,295.835968 C590.885193,295.883453 592.009155,294.093079 591.595337,289.839081 C590.512573,278.708221 587.950439,268.174042 580.768860,259.230286 C580.240112,258.571777 579.878723,257.820953 580.205566,256.920837 C581.293030,255.666626 582.323242,256.480927 583.271545,257.089783 C593.859558,263.887909 601.963867,273.056396 608.552490,283.663635 C609.769714,285.623291 609.797363,287.717651 609.446777,289.932037 C605.204102,316.730011 594.646790,340.610046 576.659607,361.067993 C573.359131,364.821838 569.806030,368.382263 566.801697,372.358490 C564.527954,375.367798 561.914734,376.316559 558.272705,376.311737 C518.109802,376.258545 477.946655,376.316223 437.783661,376.386353 C429.151520,376.401428 425.437744,373.414795 423.349945,364.446381 C424.585327,362.987274 426.313416,363.183746 428.408325,363.101135z" data-v-2cf5246b></path><path fill="currentColor" stroke="none" d="M605.587280,663.506287 C597.236328,675.721252 587.943970,686.465881 575.496338,694.452087 C573.971802,691.700012 575.518188,690.727417 576.349731,689.645996 C598.632446,660.667114 600.447571,629.711792 585.268982,597.148254 C573.172302,571.196472 553.959656,551.011902 532.578125,532.642456 C527.276672,528.087830 521.693298,523.860535 516.224548,519.501526 C512.005310,516.138550 511.975922,515.050476 516.463928,512.322815 C527.280579,505.748840 538.207336,499.354126 548.964417,492.685211 C552.412170,490.547729 555.221069,490.468994 558.475769,493.014038 C583.616760,512.673157 605.189636,535.444397 617.912415,565.114990 C629.162903,591.352234 627.093018,617.757080 615.859497,643.693054 C612.940186,650.433289 609.701538,656.986877 605.587280,663.506287z" data-v-2cf5246b></path><path fill="currentColor" stroke="none" d="M516.000000,570.831055 C526.331360,570.829346 536.162903,570.857971 545.994080,570.813782 C555.135925,570.772705 558.856384,573.289001 562.837830,582.521057 C561.015381,584.845276 558.337280,584.049072 556.010498,584.052307 C516.851990,584.107605 477.692261,584.252014 438.536072,583.947754 C432.019409,583.897156 427.840790,585.548279 425.393066,591.709900 C423.879181,595.520813 421.666656,599.054199 419.605927,603.023926 C422.489349,604.432983 425.011383,603.975220 427.395844,603.975098 C476.217957,603.972595 525.040100,603.909973 573.862183,603.874512 C581.997681,603.868591 582.215576,604.164001 584.653870,611.860657 C585.817749,615.534241 584.948608,617.231445 580.925964,617.189636 C574.928650,617.127258 568.929382,617.282043 562.930969,617.281189 C515.607483,617.274536 468.283508,617.346741 420.961121,617.108459 C415.487854,617.080933 413.042542,618.791260 411.517578,624.005188 C407.740417,636.919189 407.501587,636.697021 420.754700,637.053406 C465.898010,638.267273 511.047668,637.329834 556.193542,637.560669 C565.674744,637.609131 575.157837,637.263977 584.640320,637.114746 C588.096008,637.060364 591.429199,636.845642 591.263672,642.065247 C591.042297,649.045166 590.231689,650.363647 584.489990,650.365479 C536.678040,650.380371 488.866028,650.342834 441.054138,650.395813 C431.406525,650.406555 421.759277,650.856262 412.111847,650.856628 C408.154266,650.856812 406.937775,652.492615 406.953949,656.282104 C407.006927,668.694763 410.311646,679.918274 418.302643,689.586121 C418.937256,690.353821 419.681854,691.069397 419.396362,692.317200 C417.713928,694.011292 416.360291,692.409485 415.110199,691.623596 C404.577942,685.001648 396.745453,675.833069 390.463898,665.226929 C389.227814,663.139893 388.865295,660.995483 389.267975,658.532104 C394.803009,624.671387 411.088654,596.681702 435.618713,573.130493 C437.956146,570.886292 440.674194,570.934326 443.515839,570.931091 C467.510559,570.903992 491.505280,570.865051 516.000000,570.831055z" data-v-2cf5246b></path><path fill="currentColor" stroke="none" d="M407.781982,350.220154 C417.209442,377.216614 434.933472,397.748993 455.369720,416.334106 C461.911041,422.282898 468.810913,427.778198 475.879669,433.082489 C479.827637,436.045044 479.699188,437.374939 475.346863,439.876556 C464.080292,446.352356 452.695526,452.626221 441.516937,459.249054 C438.250336,461.184296 435.759552,461.013824 432.946930,458.728088 C411.852631,441.585205 394.886475,421.287659 382.717987,396.739685 C361.548706,354.034119 378.978760,300.054810 405.880249,272.606537 C410.421570,267.972961 415.340546,263.704681 420.166504,259.358093 C421.474152,258.180328 422.808044,256.716919 425.170074,257.231171 C426.245911,259.814850 423.975922,261.106750 422.772644,262.605957 C409.901245,278.643433 403.567047,297.194489 402.532471,317.456726 C401.970428,328.464294 404.048004,339.352173 407.781982,350.220154z" data-v-2cf5246b></path><path fill="currentColor" stroke="none" d="M479.000122,395.716431 C499.323792,395.716827 519.147461,395.716827 538.971069,395.716827 C539.199646,396.191620 539.428223,396.666382 539.656799,397.141174 C533.777039,401.378204 529.728943,408.718719 521.444397,408.944336 C504.663574,409.401306 487.862000,409.081146 471.069061,409.125549 C468.962830,409.131104 467.087860,408.698975 465.652924,407.109131 C462.598114,403.724518 458.372955,401.466034 455.021912,396.355316 C463.518646,395.280579 471.037872,395.911316 479.000122,395.716431z" data-v-2cf5246b></path><path fill="currentColor" stroke="none" d="M500.995117,538.761353 C503.824554,538.751404 506.196045,539.024536 508.479126,538.691528 C518.438782,537.238892 522.924744,544.990540 529.064880,549.973999 C528.963501,550.423096 528.862061,550.872253 528.760620,551.321411 C506.483154,551.321411 484.205688,551.321411 461.928192,551.321411 C461.693176,550.841553 461.458160,550.361694 461.223145,549.881836 C467.480377,546.150024 471.657959,539.144958 480.021545,538.784546 C486.834137,538.491028 493.670563,538.750977 500.995117,538.761353z" data-v-2cf5246b></path></svg></div><h1 class="welcome-title" data-v-2cf5246b>GenE</h1><p class="welcome-subtitle" data-v-2cf5246b>Generic EMF Editor</p>', 3)),
                  createElementVNode("div", _hoisted_3$9, [
                    renderSlot(_ctx.$slots, "welcome-actions", {}, () => [
                      _cache[0] || (_cache[0] = createElementVNode(
                        "p",
                        { class: "welcome-hint" },
                        " Select a file from the explorer to begin editing. ",
                        -1
                        /* CACHED */
                      ))
                    ], true)
                  ])
                ])
              ],
              2112
              /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
            ))
          ]),
          createCommentVNode(" Drop indicator "),
          unref(isDropTarget) ? (openBlock(), createElementBlock("div", _hoisted_4$9, [..._cache[2] || (_cache[2] = [
            createElementVNode(
              "i",
              { class: "pi pi-arrow-down" },
              null,
              -1
              /* CACHED */
            ),
            createElementVNode(
              "span",
              null,
              "Drop here",
              -1
              /* CACHED */
            )
          ])])) : createCommentVNode("v-if", true)
        ],
        34
        /* CLASS, NEED_HYDRATION */
      );
    };
  }
});

const EditorArea = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["__scopeId", "data-v-2cf5246b"]]);

const _hoisted_1$8 = {
  key: 0,
  class: "editor-tabs"
};
const _hoisted_2$8 = ["onClick", "onMousedown", "onDragstart", "onDragover"];
const _hoisted_3$8 = { class: "tab-title" };
const _hoisted_4$8 = {
  key: 1,
  class: "badge"
};
const _hoisted_5$7 = {
  key: 2,
  class: "dirty-indicator"
};
const _hoisted_6$7 = ["onClick"];
const _hoisted_7$7 = {
  key: 2,
  class: "editor-header"
};
const _hoisted_8$5 = { class: "editor-title" };
const _hoisted_9$5 = {
  key: 1,
  class: "badge"
};
const _hoisted_10$4 = {
  key: 2,
  class: "dirty-indicator"
};
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "EditorTabs",
  setup(__props) {
    const layout = useLayoutState();
    const tabs = computed(() => layout.state.editorTabs);
    const activeId = computed(() => layout.state.activeEditorTabId);
    const strip = ref(null);
    const overflowing = ref(false);
    const allTabsMenu = ref(null);
    let observer = null;
    function measureOverflow() {
      const el = strip.value;
      overflowing.value = !!el && el.scrollWidth > el.clientWidth + 1;
    }
    function revealActive() {
      strip.value?.querySelector(".editor-tab.active")?.scrollIntoView({ inline: "nearest", block: "nearest" });
    }
    watch([activeId, () => tabs.value.length], () => {
      void nextTick(() => {
        measureOverflow();
        revealActive();
      });
    }, { immediate: true });
    onMounted(() => {
      if (typeof ResizeObserver !== "undefined") {
        observer = new ResizeObserver(() => measureOverflow());
        if (strip.value) observer.observe(strip.value);
      }
      measureOverflow();
    });
    watch(strip, (el, old) => {
      if (old) observer?.unobserve(old);
      if (el) observer?.observe(el);
      measureOverflow();
    });
    onBeforeUnmount(() => observer?.disconnect());
    const allTabsItems = computed(() => tabs.value.map((tab) => ({
      label: tab.title,
      icon: tab.icon,
      class: tab.id === activeId.value ? "is-active" : void 0,
      command: () => layout.selectEditor(tab.id)
    })));
    function toggleAllTabs(event) {
      allTabsMenu.value?.toggle(event);
    }
    function handleTabClick(tab) {
      layout.selectEditor(tab.id);
    }
    function handleClose(event, tab) {
      event.stopPropagation();
      layout.closeEditor(tab.id);
    }
    function handleMiddleClick(event, tab) {
      if (event.button === 1) {
        event.preventDefault();
        layout.closeEditor(tab.id);
      }
    }
    const draggedId = ref(null);
    const dropAt = ref(null);
    function onDragStart(event, tabId) {
      draggedId.value = tabId;
      if (event.dataTransfer) {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("application/x-editor-tab", tabId);
      }
    }
    function onDragOver(event, index) {
      if (!draggedId.value) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
      const rect = event.currentTarget.getBoundingClientRect();
      dropAt.value = { index, after: event.clientX > rect.left + rect.width / 2 };
    }
    function onDrop(event) {
      event.preventDefault();
      const id = draggedId.value;
      const at = dropAt.value;
      if (id && at) {
        const from = tabs.value.findIndex((t) => t.id === id);
        let to = at.after ? at.index + 1 : at.index;
        if (from < to) to -= 1;
        if (to !== from) layout.moveEditorTab(id, to);
      }
      onDragEnd();
    }
    function onDragEnd() {
      draggedId.value = null;
      dropAt.value = null;
    }
    function dropClass(index) {
      const at = dropAt.value;
      const hit = !!at && at.index === index && draggedId.value !== tabs.value[index]?.id;
      return { "drop-before": hit && !at.after, "drop-after": hit && at.after };
    }
    function scrollSideways(event) {
      const strip2 = event.currentTarget;
      if (!strip2 || event.shiftKey || !event.deltaY) return;
      strip2.scrollLeft += event.deltaY;
    }
    return (_ctx, _cache) => {
      return unref(tabs).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_1$8, [
        createCommentVNode(" Multiple tabs: show tab bar "),
        unref(tabs).length > 1 ? (openBlock(), createElementBlock(
          "div",
          {
            key: 0,
            ref_key: "strip",
            ref: strip,
            class: "tabs-container",
            onWheelPassive: scrollSideways,
            onDragover: _cache[0] || (_cache[0] = withModifiers(() => {
            }, ["prevent"])),
            onDrop,
            onDragleave: _cache[1] || (_cache[1] = withModifiers(($event) => dropAt.value = null, ["self"]))
          },
          [
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(unref(tabs), (tab, index) => {
                return openBlock(), createElementBlock("div", {
                  key: tab.id,
                  class: normalizeClass(["editor-tab", {
                    active: unref(activeId) === tab.id,
                    dirty: tab.dirty,
                    pinned: tab.pinned,
                    dragging: unref(draggedId) === tab.id,
                    ...dropClass(index)
                  }]),
                  draggable: "true",
                  onClick: ($event) => handleTabClick(tab),
                  onMousedown: ($event) => handleMiddleClick($event, tab),
                  onDragstart: ($event) => onDragStart($event, tab.id),
                  onDragover: ($event) => onDragOver($event, index),
                  onDragend: onDragEnd
                }, [
                  tab.icon ? (openBlock(), createElementBlock(
                    "i",
                    {
                      key: 0,
                      class: normalizeClass([tab.icon, "tab-icon"])
                    },
                    null,
                    2
                    /* CLASS */
                  )) : createCommentVNode("v-if", true),
                  createElementVNode(
                    "span",
                    _hoisted_3$8,
                    toDisplayString(tab.title),
                    1
                    /* TEXT */
                  ),
                  tab.badge ? (openBlock(), createElementBlock(
                    "span",
                    _hoisted_4$8,
                    toDisplayString(tab.badge),
                    1
                    /* TEXT */
                  )) : createCommentVNode("v-if", true),
                  tab.dirty ? (openBlock(), createElementBlock("span", _hoisted_5$7, "●")) : createCommentVNode("v-if", true),
                  tab.closable !== false && !tab.pinned ? (openBlock(), createElementBlock("button", {
                    key: 3,
                    class: "close-btn",
                    title: "Close",
                    onClick: ($event) => handleClose($event, tab)
                  }, [..._cache[3] || (_cache[3] = [
                    createElementVNode(
                      "i",
                      { class: "pi pi-times" },
                      null,
                      -1
                      /* CACHED */
                    )
                  ])], 8, _hoisted_6$7)) : createCommentVNode("v-if", true)
                ], 42, _hoisted_2$8);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ],
          544
          /* NEED_HYDRATION, NEED_PATCH */
        )) : createCommentVNode("v-if", true),
        createCommentVNode(" Every open tab, while the strip overflows "),
        unref(tabs).length > 1 && unref(overflowing) ? (openBlock(), createElementBlock("button", {
          key: 1,
          class: "tabs-overflow",
          title: "Alle Tabs",
          onClick: toggleAllTabs
        }, [..._cache[4] || (_cache[4] = [
          createElementVNode(
            "i",
            { class: "pi pi-chevron-down" },
            null,
            -1
            /* CACHED */
          )
        ])])) : createCommentVNode("v-if", true),
        createVNode(unref(Menu), {
          ref_key: "allTabsMenu",
          ref: allTabsMenu,
          model: unref(allTabsItems),
          popup: true
        }, null, 8, ["model"]),
        createCommentVNode(" Single tab: show header style - nothing to reorder, so not draggable "),
        unref(tabs).length === 1 ? (openBlock(), createElementBlock("div", _hoisted_7$7, [
          unref(tabs)[0].icon ? (openBlock(), createElementBlock(
            "i",
            {
              key: 0,
              class: normalizeClass([unref(tabs)[0].icon, "header-icon"])
            },
            null,
            2
            /* CLASS */
          )) : createCommentVNode("v-if", true),
          createElementVNode(
            "span",
            _hoisted_8$5,
            toDisplayString(unref(tabs)[0].title),
            1
            /* TEXT */
          ),
          unref(tabs)[0].badge ? (openBlock(), createElementBlock(
            "span",
            _hoisted_9$5,
            toDisplayString(unref(tabs)[0].badge),
            1
            /* TEXT */
          )) : createCommentVNode("v-if", true),
          unref(tabs)[0].dirty ? (openBlock(), createElementBlock("span", _hoisted_10$4, "●")) : createCommentVNode("v-if", true),
          unref(tabs)[0].closable !== false ? (openBlock(), createElementBlock("button", {
            key: 3,
            class: "close-btn visible",
            title: "Close",
            onClick: _cache[2] || (_cache[2] = ($event) => handleClose($event, unref(tabs)[0]))
          }, [..._cache[5] || (_cache[5] = [
            createElementVNode(
              "i",
              { class: "pi pi-times" },
              null,
              -1
              /* CACHED */
            )
          ])])) : createCommentVNode("v-if", true)
        ])) : createCommentVNode("v-if", true)
      ])) : createCommentVNode("v-if", true);
    };
  }
});

const EditorTabs = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-bfc6d68d"]]);

const _hoisted_1$7 = ["title"];
const _hoisted_2$7 = {
  key: 1,
  class: "tab-letter"
};
const _hoisted_3$7 = ["title", "onClick"];
const _hoisted_4$7 = {
  key: 1,
  class: "tab-letter"
};
const _hoisted_5$6 = {
  key: 2,
  class: "badge"
};
const _hoisted_6$6 = { class: "sidebar-header" };
const _hoisted_7$6 = { class: "sidebar-title-container" };
const _hoisted_8$4 = { class: "sidebar-title" };
const _hoisted_9$4 = {
  key: 1,
  class: "sidebar-header"
};
const _hoisted_10$3 = {
  key: 0,
  class: "sidebar-tabs"
};
const _hoisted_11$3 = ["onClick", "onDragstart"];
const _hoisted_12$3 = {
  key: 1,
  class: "badge"
};
const _hoisted_13$2 = { class: "sidebar-title" };
const _hoisted_14$1 = {
  key: 2,
  class: "sidebar-header-actions"
};
const _hoisted_15 = ["disabled", "onClick"];
const _hoisted_16 = {
  key: 2,
  class: "sidebar-content"
};
const _hoisted_17 = {
  key: 1,
  class: "empty-sidebar"
};
const _hoisted_18 = {
  key: 3,
  class: "drop-indicator"
};
const _hoisted_19 = {
  key: 0,
  class: "drop-indicator-small"
};
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "SecondarySidebar",
  setup(__props) {
    const layout = useLayoutState();
    const tsm = inject("tsm");
    const panelHeaderActions = computed(() => {
      const panelId = activePanel.value?.id;
      if (!panelId) return null;
      const panelRegistry = tsm?.getService("ui.registry.panels");
      const regPanel = panelRegistry?.get?.(panelId);
      return regPanel?.headerActions || null;
    });
    const dragDrop = usePanelDragDrop();
    const visible = computed(() => layout.state.visibility.secondarySidebar);
    const width = computed(() => layout.state.dimensions.secondarySidebarWidth);
    const activePanel = computed(() => layout.activeSecondaryPanel.value);
    const panels = computed(() => layout.secondaryPanels.value);
    const showMinimized = computed(() => !visible.value && (!!activePanel.value || !!dock.value));
    const dock = computed(() => layout.state.docks?.secondary ?? null);
    const dockHostEl = ref(null);
    watch(dockHostEl, (el) => layout.setDockHost?.("secondary", el));
    onBeforeUnmount(() => layout.setDockHost?.("secondary", null));
    const showEmptyDropZone = computed(() => panels.value.length === 0);
    const isDropTarget = computed(() => dragDrop.isDropTarget("secondary"));
    const canDrop = computed(() => dragDrop.canDropOn("secondary"));
    function handleTabClick(panelId) {
      layout.selectPanel(panelId, "secondary");
    }
    function handleMinimize() {
      layout.setSecondarySidebarVisible(false);
    }
    function handleExpand(panelId) {
      if (panelId) {
        layout.selectPanel(panelId, "secondary");
      }
      layout.setSecondarySidebarVisible(true);
    }
    function onDragStart(event, panelId) {
      dragDrop.startDrag(event, panelId, "secondary");
    }
    function onDragEnd() {
      dragDrop.endDrag();
    }
    function onDragOver(event) {
      dragDrop.handleDragOver(event, "secondary");
    }
    function onDragEnter(event) {
      dragDrop.handleDragEnter(event, "secondary");
    }
    function onDragLeave(event) {
      dragDrop.handleDragLeave(event, "secondary");
    }
    function onDrop(event) {
      dragDrop.handleDrop(event, "secondary");
    }
    return (_ctx, _cache) => {
      const _directive_tooltip = resolveDirective("tooltip");
      return openBlock(), createElementBlock(
        Fragment,
        null,
        [
          createCommentVNode(" Minimized sidebar (collapsed tab bar) "),
          unref(showMinimized) ? (openBlock(), createElementBlock(
            "div",
            {
              key: 0,
              class: normalizeClass(["secondary-sidebar-minimized", { "drop-target": unref(isDropTarget), "can-drop": unref(canDrop) }]),
              onDragover: onDragOver,
              onDragenter: onDragEnter,
              onDragleave: onDragLeave,
              onDrop
            },
            [
              unref(dock) ? (openBlock(), createElementBlock("button", {
                key: 0,
                class: "minimized-tab active",
                title: unref(dock).title,
                onClick: _cache[0] || (_cache[0] = ($event) => handleExpand())
              }, [
                unref(dock).icon ? (openBlock(), createElementBlock(
                  "i",
                  {
                    key: 0,
                    class: normalizeClass(unref(dock).icon)
                  },
                  null,
                  2
                  /* CLASS */
                )) : (openBlock(), createElementBlock(
                  "span",
                  _hoisted_2$7,
                  toDisplayString(unref(dock).title.charAt(0)),
                  1
                  /* TEXT */
                ))
              ], 8, _hoisted_1$7)) : createCommentVNode("v-if", true),
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(unref(panels), (panel) => {
                  return openBlock(), createElementBlock("button", {
                    key: panel.id,
                    class: normalizeClass(["minimized-tab", { active: unref(activePanel)?.id === panel.id }]),
                    title: panel.title,
                    onClick: ($event) => handleExpand(panel.id)
                  }, [
                    panel.icon ? (openBlock(), createElementBlock(
                      "i",
                      {
                        key: 0,
                        class: normalizeClass(panel.icon)
                      },
                      null,
                      2
                      /* CLASS */
                    )) : (openBlock(), createElementBlock(
                      "span",
                      _hoisted_4$7,
                      toDisplayString(panel.title.charAt(0)),
                      1
                      /* TEXT */
                    )),
                    panel.badge ? (openBlock(), createElementBlock(
                      "span",
                      _hoisted_5$6,
                      toDisplayString(panel.badge),
                      1
                      /* TEXT */
                    )) : createCommentVNode("v-if", true)
                  ], 10, _hoisted_3$7);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ],
            34
            /* CLASS, NEED_HYDRATION */
          )) : unref(visible) ? (openBlock(), createElementBlock(
            Fragment,
            { key: 1 },
            [
              createCommentVNode(" Expanded sidebar "),
              createElementVNode(
                "div",
                {
                  class: normalizeClass(["secondary-sidebar", { "drop-target": unref(isDropTarget), "can-drop": unref(canDrop) }]),
                  style: normalizeStyle({ width: `${unref(width)}px` }),
                  onDragover: onDragOver,
                  onDragenter: onDragEnter,
                  onDragleave: onDragLeave,
                  onDrop
                },
                [
                  createCommentVNode(" Docked pane of the tab in front "),
                  unref(dock) ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 0 },
                    [
                      createElementVNode("div", _hoisted_6$6, [
                        createElementVNode("div", _hoisted_7$6, [
                          unref(dock).icon ? (openBlock(), createElementBlock(
                            "i",
                            {
                              key: 0,
                              class: normalizeClass(unref(dock).icon)
                            },
                            null,
                            2
                            /* CLASS */
                          )) : createCommentVNode("v-if", true),
                          createElementVNode(
                            "span",
                            _hoisted_8$4,
                            toDisplayString(unref(dock).title),
                            1
                            /* TEXT */
                          )
                        ]),
                        createElementVNode("button", {
                          class: "minimize-btn",
                          title: "Zurück in den Tab",
                          onClick: _cache[1] || (_cache[1] = withModifiers(($event) => unref(dock).undock(), ["stop"]))
                        }, [..._cache[3] || (_cache[3] = [
                          createElementVNode(
                            "i",
                            { class: "pi pi-external-link" },
                            null,
                            -1
                            /* CACHED */
                          )
                        ])]),
                        createElementVNode("button", {
                          class: "minimize-btn",
                          title: "Minimize",
                          onClick: handleMinimize
                        }, [..._cache[4] || (_cache[4] = [
                          createElementVNode(
                            "i",
                            { class: "pi pi-chevron-right" },
                            null,
                            -1
                            /* CACHED */
                          )
                        ])])
                      ]),
                      createElementVNode(
                        "div",
                        {
                          ref_key: "dockHostEl",
                          ref: dockHostEl,
                          class: "sidebar-content dock-host"
                        },
                        null,
                        512
                        /* NEED_PATCH */
                      )
                    ],
                    64
                    /* STABLE_FRAGMENT */
                  )) : createCommentVNode("v-if", true),
                  createCommentVNode(" Header with tabs "),
                  !unref(dock) ? (openBlock(), createElementBlock("div", _hoisted_9$4, [
                    unref(panels).length > 1 ? (openBlock(), createElementBlock("div", _hoisted_10$3, [
                      (openBlock(true), createElementBlock(
                        Fragment,
                        null,
                        renderList(unref(panels), (panel) => {
                          return openBlock(), createElementBlock("button", {
                            key: panel.id,
                            class: normalizeClass(["sidebar-tab", { active: unref(activePanel)?.id === panel.id }]),
                            draggable: "true",
                            onClick: ($event) => handleTabClick(panel.id),
                            onDragstart: ($event) => onDragStart($event, panel.id),
                            onDragend: onDragEnd
                          }, [
                            panel.icon ? (openBlock(), createElementBlock(
                              "i",
                              {
                                key: 0,
                                class: normalizeClass(panel.icon)
                              },
                              null,
                              2
                              /* CLASS */
                            )) : createCommentVNode("v-if", true),
                            createElementVNode(
                              "span",
                              null,
                              toDisplayString(panel.title),
                              1
                              /* TEXT */
                            ),
                            panel.badge ? (openBlock(), createElementBlock(
                              "span",
                              _hoisted_12$3,
                              toDisplayString(panel.badge),
                              1
                              /* TEXT */
                            )) : createCommentVNode("v-if", true)
                          ], 42, _hoisted_11$3);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ])) : unref(activePanel) ? (openBlock(), createElementBlock(
                      "div",
                      {
                        key: 1,
                        class: "sidebar-title-container",
                        draggable: "true",
                        onDragstart: _cache[2] || (_cache[2] = ($event) => onDragStart($event, unref(activePanel).id)),
                        onDragend: onDragEnd
                      },
                      [
                        _cache[5] || (_cache[5] = createElementVNode(
                          "i",
                          {
                            class: "pi pi-arrows-alt drag-handle",
                            title: "Drag to move panel"
                          },
                          null,
                          -1
                          /* CACHED */
                        )),
                        createElementVNode(
                          "span",
                          _hoisted_13$2,
                          toDisplayString(unref(activePanel).title),
                          1
                          /* TEXT */
                        )
                      ],
                      32
                      /* NEED_HYDRATION */
                    )) : createCommentVNode("v-if", true),
                    unref(panelHeaderActions) ? (openBlock(), createElementBlock("div", _hoisted_14$1, [
                      (openBlock(true), createElementBlock(
                        Fragment,
                        null,
                        renderList(unref(panelHeaderActions), (action) => {
                          return withDirectives((openBlock(), createElementBlock("button", {
                            key: action.icon,
                            class: "sidebar-action-btn",
                            disabled: action.disabled,
                            onClick: withModifiers(action.onClick, ["stop"])
                          }, [
                            createElementVNode(
                              "i",
                              {
                                class: normalizeClass(action.icon)
                              },
                              null,
                              2
                              /* CLASS */
                            )
                          ], 8, _hoisted_15)), [
                            [
                              _directive_tooltip,
                              action.tooltip,
                              void 0,
                              { bottom: true }
                            ]
                          ]);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ])) : createCommentVNode("v-if", true),
                    createElementVNode("button", {
                      class: "minimize-btn",
                      title: "Minimize",
                      onClick: handleMinimize
                    }, [..._cache[6] || (_cache[6] = [
                      createElementVNode(
                        "i",
                        { class: "pi pi-chevron-right" },
                        null,
                        -1
                        /* CACHED */
                      )
                    ])])
                  ])) : createCommentVNode("v-if", true),
                  createCommentVNode(" Panel content "),
                  !unref(dock) ? (openBlock(), createElementBlock("div", _hoisted_16, [
                    unref(activePanel) ? (openBlock(), createBlock(resolveDynamicComponent(unref(activePanel).component), {
                      key: unref(activePanel).id
                    })) : (openBlock(), createElementBlock("div", _hoisted_17, [..._cache[7] || (_cache[7] = [
                      createElementVNode(
                        "span",
                        null,
                        "No panels",
                        -1
                        /* CACHED */
                      )
                    ])]))
                  ])) : createCommentVNode("v-if", true),
                  createCommentVNode(" Drop indicator "),
                  unref(isDropTarget) ? (openBlock(), createElementBlock("div", _hoisted_18, [..._cache[8] || (_cache[8] = [
                    createElementVNode(
                      "i",
                      { class: "pi pi-arrow-down" },
                      null,
                      -1
                      /* CACHED */
                    ),
                    createElementVNode(
                      "span",
                      null,
                      "Drop here",
                      -1
                      /* CACHED */
                    )
                  ])])) : createCommentVNode("v-if", true)
                ],
                38
                /* CLASS, STYLE, NEED_HYDRATION */
              )
            ],
            2112
            /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
          )) : unref(showEmptyDropZone) ? (openBlock(), createElementBlock(
            Fragment,
            { key: 2 },
            [
              createCommentVNode(" Empty drop zone (when no panels) "),
              createElementVNode(
                "div",
                {
                  class: normalizeClass(["secondary-sidebar-empty", { "drop-target": unref(isDropTarget), "can-drop": unref(canDrop) }]),
                  onDragover: onDragOver,
                  onDragenter: onDragEnter,
                  onDragleave: onDragLeave,
                  onDrop
                },
                [
                  unref(isDropTarget) ? (openBlock(), createElementBlock("div", _hoisted_19, [..._cache[9] || (_cache[9] = [
                    createElementVNode(
                      "i",
                      { class: "pi pi-plus" },
                      null,
                      -1
                      /* CACHED */
                    )
                  ])])) : createCommentVNode("v-if", true)
                ],
                34
                /* CLASS, NEED_HYDRATION */
              )
            ],
            2112
            /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
          )) : createCommentVNode("v-if", true)
        ],
        2112
        /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
      );
    };
  }
});

const SecondarySidebar = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-a553c936"]]);

const _hoisted_1$6 = { class: "panel-header" };
const _hoisted_2$6 = { class: "panel-tabs" };
const _hoisted_3$6 = ["onClick", "onDragstart"];
const _hoisted_4$6 = {
  key: 1,
  class: "badge"
};
const _hoisted_5$5 = { class: "panel-content" };
const _hoisted_6$5 = {
  key: 0,
  class: "drop-indicator"
};
const _hoisted_7$5 = {
  key: 0,
  class: "drop-indicator-inline"
};
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "PanelArea",
  setup(__props) {
    const layout = useLayoutState();
    const dragDrop = usePanelDragDrop();
    const visible = computed(() => layout.state.visibility.panelArea);
    const height = computed(() => layout.state.dimensions.panelAreaHeight);
    const tabs = computed(() => layout.state.panelTabs);
    const activeTab = computed(() => layout.activePanelTab.value);
    const isDropTarget = computed(() => dragDrop.isDropTarget("bottom"));
    const canDrop = computed(() => dragDrop.canDropOn("bottom"));
    const showEmptyDropZone = computed(() => !visible.value || tabs.value.length === 0);
    function handleTabClick(tab) {
      layout.selectPanelTab(tab.id);
    }
    function handleClose() {
      layout.setPanelAreaVisible(false);
    }
    function handleMaximize() {
      const maxHeight = layout.state.dimensions.panelAreaMaxHeight;
      const currentHeight = layout.state.dimensions.panelAreaHeight;
      if (currentHeight >= maxHeight - 10) {
        layout.setPanelAreaHeight(200);
      } else {
        layout.setPanelAreaHeight(maxHeight);
      }
    }
    function onDragStart(event, tabId) {
      dragDrop.startDrag(event, tabId, "bottom");
    }
    function onDragEnd() {
      dragDrop.endDrag();
    }
    function onDragOver(event) {
      dragDrop.handleDragOver(event, "bottom");
    }
    function onDragEnter(event) {
      dragDrop.handleDragEnter(event, "bottom");
    }
    function onDragLeave(event) {
      dragDrop.handleDragLeave(event, "bottom");
    }
    function onDrop(event) {
      dragDrop.handleDrop(event, "bottom");
    }
    return (_ctx, _cache) => {
      return unref(visible) && unref(tabs).length > 0 ? (openBlock(), createElementBlock(
        "div",
        {
          key: 0,
          class: normalizeClass(["panel-area", { "drop-target": unref(isDropTarget), "can-drop": unref(canDrop) }]),
          style: normalizeStyle({ height: `${unref(height)}px` }),
          onDragover: onDragOver,
          onDragenter: onDragEnter,
          onDragleave: onDragLeave,
          onDrop
        },
        [
          createCommentVNode(" Header with tabs "),
          createElementVNode("div", _hoisted_1$6, [
            createElementVNode("div", _hoisted_2$6, [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(unref(tabs), (tab) => {
                  return openBlock(), createElementBlock("button", {
                    key: tab.id,
                    class: normalizeClass(["panel-tab", { active: unref(activeTab)?.id === tab.id }]),
                    draggable: "true",
                    onClick: ($event) => handleTabClick(tab),
                    onDragstart: ($event) => onDragStart($event, tab.id),
                    onDragend: onDragEnd
                  }, [
                    tab.icon ? (openBlock(), createElementBlock(
                      "i",
                      {
                        key: 0,
                        class: normalizeClass(tab.icon)
                      },
                      null,
                      2
                      /* CLASS */
                    )) : createCommentVNode("v-if", true),
                    createElementVNode(
                      "span",
                      null,
                      toDisplayString(tab.title),
                      1
                      /* TEXT */
                    ),
                    tab.badge ? (openBlock(), createElementBlock(
                      "span",
                      _hoisted_4$6,
                      toDisplayString(tab.badge),
                      1
                      /* TEXT */
                    )) : createCommentVNode("v-if", true)
                  ], 42, _hoisted_3$6);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ]),
            createElementVNode("div", { class: "panel-actions" }, [
              createElementVNode("button", {
                class: "action-btn",
                title: "Maximize",
                onClick: handleMaximize
              }, [..._cache[0] || (_cache[0] = [
                createElementVNode(
                  "i",
                  { class: "pi pi-window-maximize" },
                  null,
                  -1
                  /* CACHED */
                )
              ])]),
              createElementVNode("button", {
                class: "action-btn",
                title: "Close",
                onClick: handleClose
              }, [..._cache[1] || (_cache[1] = [
                createElementVNode(
                  "i",
                  { class: "pi pi-times" },
                  null,
                  -1
                  /* CACHED */
                )
              ])])
            ])
          ]),
          createCommentVNode(" Panel content "),
          createElementVNode("div", _hoisted_5$5, [
            unref(activeTab) ? (openBlock(), createBlock(
              resolveDynamicComponent(unref(activeTab).component),
              mergeProps({ key: 0 }, unref(activeTab).props, {
                key: unref(activeTab).id
              }),
              null,
              16
              /* FULL_PROPS */
            )) : createCommentVNode("v-if", true)
          ]),
          createCommentVNode(" Drop indicator "),
          unref(isDropTarget) ? (openBlock(), createElementBlock("div", _hoisted_6$5, [..._cache[2] || (_cache[2] = [
            createElementVNode(
              "i",
              { class: "pi pi-arrow-down" },
              null,
              -1
              /* CACHED */
            ),
            createElementVNode(
              "span",
              null,
              "Drop here",
              -1
              /* CACHED */
            )
          ])])) : createCommentVNode("v-if", true)
        ],
        38
        /* CLASS, STYLE, NEED_HYDRATION */
      )) : unref(showEmptyDropZone) ? (openBlock(), createElementBlock(
        Fragment,
        { key: 1 },
        [
          createCommentVNode(" Empty/minimized drop zone "),
          createElementVNode(
            "div",
            {
              class: normalizeClass(["panel-area-empty", { "drop-target": unref(isDropTarget), "can-drop": unref(canDrop) }]),
              onDragover: onDragOver,
              onDragenter: onDragEnter,
              onDragleave: onDragLeave,
              onDrop
            },
            [
              _cache[4] || (_cache[4] = createElementVNode(
                "span",
                { class: "empty-label" },
                "Panel",
                -1
                /* CACHED */
              )),
              unref(isDropTarget) ? (openBlock(), createElementBlock("div", _hoisted_7$5, [..._cache[3] || (_cache[3] = [
                createElementVNode(
                  "i",
                  { class: "pi pi-plus" },
                  null,
                  -1
                  /* CACHED */
                ),
                createElementVNode(
                  "span",
                  null,
                  "Drop here",
                  -1
                  /* CACHED */
                )
              ])])) : createCommentVNode("v-if", true)
            ],
            34
            /* CLASS, NEED_HYDRATION */
          )
        ],
        2112
        /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
      )) : createCommentVNode("v-if", true);
    };
  }
});

const PanelArea = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-c2210649"]]);

const _hoisted_1$5 = { class: "status-bar" };
const _hoisted_2$5 = { class: "status-bar-left" };
const _hoisted_3$5 = ["title", "onClick"];
const _hoisted_4$5 = { key: 1 };
const _hoisted_5$4 = { class: "status-bar-right" };
const _hoisted_6$4 = ["title", "onClick"];
const _hoisted_7$4 = { key: 1 };
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "StatusBar",
  setup(__props) {
    const layout = useLayoutState();
    const leftItems = computed(
      () => layout.state.statusBarItems.filter((item) => item.alignment === "left").sort((a, b) => (a.priority || 0) - (b.priority || 0))
    );
    const rightItems = computed(
      () => layout.state.statusBarItems.filter((item) => item.alignment === "right").sort((a, b) => (b.priority || 0) - (a.priority || 0))
    );
    function isComponent(content) {
      return typeof content !== "string";
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$5, [
        createElementVNode("div", _hoisted_2$5, [
          (openBlock(true), createElementBlock(
            Fragment,
            null,
            renderList(unref(leftItems), (item) => {
              return openBlock(), createElementBlock("div", {
                key: item.id,
                class: normalizeClass(["status-item", { clickable: !!item.onClick }]),
                title: item.tooltip,
                onClick: ($event) => item.onClick?.()
              }, [
                isComponent(item.content) ? (openBlock(), createBlock(resolveDynamicComponent(item.content), { key: 0 })) : (openBlock(), createElementBlock(
                  "span",
                  _hoisted_4$5,
                  toDisplayString(item.content),
                  1
                  /* TEXT */
                ))
              ], 10, _hoisted_3$5);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ]),
        createElementVNode("div", _hoisted_5$4, [
          (openBlock(true), createElementBlock(
            Fragment,
            null,
            renderList(unref(rightItems), (item) => {
              return openBlock(), createElementBlock("div", {
                key: item.id,
                class: normalizeClass(["status-item", { clickable: !!item.onClick }]),
                title: item.tooltip,
                onClick: ($event) => item.onClick?.()
              }, [
                isComponent(item.content) ? (openBlock(), createBlock(resolveDynamicComponent(item.content), { key: 0 })) : (openBlock(), createElementBlock(
                  "span",
                  _hoisted_7$4,
                  toDisplayString(item.content),
                  1
                  /* TEXT */
                ))
              ], 10, _hoisted_6$4);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ]);
    };
  }
});

const StatusBar = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-d43f7aa7"]]);

const _hoisted_1$4 = ["title"];
const _hoisted_2$4 = { class: "workspace-name" };
const _hoisted_3$4 = ["disabled", "title", "aria-label"];
const _hoisted_4$4 = {
  key: 1,
  class: "workspace-name"
};
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "WorkspaceTitle",
  props: {
    badge: {},
    fallbackName: {},
    dirty: { type: Boolean },
    saving: { type: Boolean }
  },
  emits: ["save", "open"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    return (_ctx, _cache) => {
      return __props.badge ? (openBlock(), createElementBlock(
        Fragment,
        { key: 0 },
        [
          createElementVNode("button", {
            type: "button",
            class: "workspace-open",
            title: `${__props.badge.path} – Workspace anzeigen`,
            "data-testid": "gene.WorkspaceTitle.Open",
            onClick: _cache[0] || (_cache[0] = ($event) => emit("open"))
          }, [
            createElementVNode(
              "span",
              {
                class: "workspace-initial",
                style: normalizeStyle({ background: __props.badge.color }),
                "aria-hidden": "true"
              },
              toDisplayString(__props.badge.initial),
              5
              /* TEXT, STYLE */
            ),
            createElementVNode(
              "span",
              _hoisted_2$4,
              toDisplayString(__props.badge.name),
              1
              /* TEXT */
            )
          ], 8, _hoisted_1$4),
          __props.dirty || __props.saving ? (openBlock(), createElementBlock("button", {
            key: 0,
            type: "button",
            class: normalizeClass(["workspace-dirty", { "workspace-dirty--saving": __props.saving }]),
            disabled: __props.saving,
            title: __props.saving ? "Workspace wird gespeichert …" : "Ungespeicherte Änderungen – klicken zum Speichern",
            "aria-label": __props.saving ? "Workspace wird gespeichert" : "Workspace speichern",
            "data-testid": "gene.WorkspaceTitle.Dirty",
            onClick: _cache[1] || (_cache[1] = ($event) => emit("save"))
          }, "●", 10, _hoisted_3$4)) : createCommentVNode("v-if", true)
        ],
        64
        /* STABLE_FRAGMENT */
      )) : (openBlock(), createElementBlock(
        "span",
        _hoisted_4$4,
        toDisplayString(__props.fallbackName),
        1
        /* TEXT */
      ));
    };
  }
});

const WorkspaceTitle = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-a1c4b3cd"]]);

const _hoisted_1$3 = { class: "settings-dialog" };
const _hoisted_2$3 = { class: "settings-header" };
const _hoisted_3$3 = { class: "settings-content" };
const _hoisted_4$3 = { class: "settings-section" };
const _hoisted_5$3 = { class: "theme-options" };
const _hoisted_6$3 = ["onClick"];
const _hoisted_7$3 = { class: "settings-section" };
const _hoisted_8$3 = { class: "language-options" };
const _hoisted_9$3 = ["onClick"];
const _hoisted_10$2 = { class: "settings-section" };
const _hoisted_11$2 = { class: "color-options" };
const _hoisted_12$2 = ["title", "onClick"];
const _hoisted_13$1 = {
  key: 0,
  class: "pi pi-check"
};
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "SettingsDialog",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const { settings, setTheme, setLanguage, setPrimaryColor } = useGlobalSettings();
    const themes = [
      { value: "auto", label: "System" },
      { value: "light", label: "Light" },
      { value: "dark", label: "Dark" }
    ];
    const languages = [
      { value: "de", label: "Deutsch" },
      { value: "en", label: "English" }
    ];
    const colors = Object.entries(COLOR_PRESETS).map(([key, value]) => ({
      key,
      color: value.color
    }));
    return (_ctx, _cache) => {
      return openBlock(), createBlock(Teleport, { to: "body" }, [
        __props.visible ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "settings-overlay",
          onClick: _cache[1] || (_cache[1] = withModifiers(($event) => emit("close"), ["self"]))
        }, [
          createElementVNode("div", _hoisted_1$3, [
            createElementVNode("div", _hoisted_2$3, [
              _cache[3] || (_cache[3] = createElementVNode(
                "span",
                { class: "settings-title" },
                "Settings",
                -1
                /* CACHED */
              )),
              createElementVNode("button", {
                class: "close-btn",
                onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
              }, [..._cache[2] || (_cache[2] = [
                createElementVNode(
                  "i",
                  { class: "pi pi-times" },
                  null,
                  -1
                  /* CACHED */
                )
              ])])
            ]),
            createElementVNode("div", _hoisted_3$3, [
              createCommentVNode(" Theme "),
              createElementVNode("div", _hoisted_4$3, [
                _cache[4] || (_cache[4] = createElementVNode(
                  "label",
                  { class: "section-label" },
                  "Theme",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_5$3, [
                  (openBlock(), createElementBlock(
                    Fragment,
                    null,
                    renderList(themes, (theme) => {
                      return createElementVNode("button", {
                        key: theme.value,
                        class: normalizeClass(["theme-btn", { active: unref(settings).theme === theme.value }]),
                        onClick: ($event) => unref(setTheme)(theme.value)
                      }, [
                        createElementVNode(
                          "i",
                          {
                            class: normalizeClass({
                              "pi pi-moon": theme.value === "dark",
                              "pi pi-sun": theme.value === "light",
                              "pi pi-desktop": theme.value === "auto"
                            })
                          },
                          null,
                          2
                          /* CLASS */
                        ),
                        createElementVNode(
                          "span",
                          null,
                          toDisplayString(theme.label),
                          1
                          /* TEXT */
                        )
                      ], 10, _hoisted_6$3);
                    }),
                    64
                    /* STABLE_FRAGMENT */
                  ))
                ])
              ]),
              createCommentVNode(" Language "),
              createElementVNode("div", _hoisted_7$3, [
                _cache[5] || (_cache[5] = createElementVNode(
                  "label",
                  { class: "section-label" },
                  "Language",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_8$3, [
                  (openBlock(), createElementBlock(
                    Fragment,
                    null,
                    renderList(languages, (lang) => {
                      return createElementVNode("button", {
                        key: lang.value,
                        class: normalizeClass(["lang-btn", { active: unref(settings).language === lang.value }]),
                        onClick: ($event) => unref(setLanguage)(lang.value)
                      }, toDisplayString(lang.label), 11, _hoisted_9$3);
                    }),
                    64
                    /* STABLE_FRAGMENT */
                  ))
                ])
              ]),
              createCommentVNode(" Primary Color "),
              createElementVNode("div", _hoisted_10$2, [
                _cache[6] || (_cache[6] = createElementVNode(
                  "label",
                  { class: "section-label" },
                  "Primary Color",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_11$2, [
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(unref(colors), (c) => {
                      return openBlock(), createElementBlock("button", {
                        key: c.key,
                        class: normalizeClass(["color-btn", { active: unref(settings).primaryColor === c.key }]),
                        style: normalizeStyle({ backgroundColor: c.color }),
                        title: c.key,
                        onClick: ($event) => unref(setPrimaryColor)(c.key)
                      }, [
                        unref(settings).primaryColor === c.key ? (openBlock(), createElementBlock("i", _hoisted_13$1)) : createCommentVNode("v-if", true)
                      ], 14, _hoisted_12$2);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ])
              ])
            ])
          ])
        ])) : createCommentVNode("v-if", true)
      ]);
    };
  }
});

const SettingsDialog = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-4717f764"]]);

const _hoisted_1$2 = { class: "dialog-container" };
const _hoisted_2$2 = { class: "dialog-header" };
const _hoisted_3$2 = { class: "dialog-body" };
const _hoisted_4$2 = {
  key: 0,
  class: "empty-message"
};
const _hoisted_5$2 = { class: "file-per-entity-section" };
const _hoisted_6$2 = { class: "instances-table" };
const _hoisted_7$2 = {
  key: 0,
  class: "source-path",
  title: "Unsaved changes"
};
const _hoisted_8$2 = { class: "location-section" };
const _hoisted_9$2 = { class: "field" };
const _hoisted_10$1 = { style: { "display": "flex", "align-items": "center", "gap": "6px" } };
const _hoisted_11$1 = { class: "save-path-preview" };
const _hoisted_12$1 = { class: "location-path" };
const _hoisted_13 = {
  key: 0,
  class: "warning-message"
};
const _hoisted_14 = { class: "dialog-footer" };
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "SaveInstancesDialog",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close", "saved"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const tsm = inject("tsm");
    tsm?.getService("ui.file-explorer.composables")?.useSharedFileSystem?.();
    const _injectedEditorConfig = inject("gene.editor.config", null);
    const editorConfigService = computed(() => _injectedEditorConfig || tsm?.getService("gene.editor.config"));
    const saving = ref(false);
    const subfolder = ref("instances");
    function getInstanceTreeService() {
      const state = tsm?.getService("gene.instance.tree.state");
      return state?.instance || null;
    }
    const resourceRows = ref([]);
    watch(() => props.visible, (isVisible) => {
      if (isVisible) {
        loadResources();
      }
    }, { immediate: true });
    function loadResources() {
      const service = getInstanceTreeService();
      if (!service) {
        console.warn("[SaveInstancesDialog] Instance tree service not available");
        resourceRows.value = [];
        return;
      }
      const editorConfig = editorConfigService.value;
      const existingSources = editorConfig?.instanceSources?.value || [];
      if (existingSources.length > 0) {
        const loc = existingSources[0].location || existingSources[0].path || "";
        if (loc.includes("/")) subfolder.value = loc.substring(0, loc.lastIndexOf("/"));
      }
      const resources = service.resources?.value || (service.listResources ? service.listResources() : []);
      resourceRows.value = (resources || []).map((r) => {
        const uri = r.getURI?.()?.toString?.() || "";
        return {
          resource: r,
          filename: uri.split("/").pop() || "instances.xmi",
          dirty: !!r.isModified?.()
        };
      });
    }
    const workspaceInfo = computed(() => {
      const editorConfig = editorConfigService.value;
      if (!editorConfig) return null;
      const entry = editorConfig.workspaceFileEntry?.value;
      const path = editorConfig.workspaceFilePath?.value;
      if (!entry || !path) return null;
      const lastSlash = path.lastIndexOf("/");
      const parentPath = lastSlash > 0 ? path.substring(0, lastSlash) : "";
      return {
        entry,
        path,
        parentPath,
        sourceId: entry.sourceId
      };
    });
    const folderOptions = computed(() => {
      const options = [];
      options.push({ label: "/ (workspace root)", value: "", icon: "pi pi-home" });
      if (!options.some((o) => o.value === "instances")) {
        options.push({ label: "instances", value: "instances", icon: "pi pi-folder" });
      }
      const geneFS = tsm?.getService("gene.filesystem");
      if (geneFS && workspaceInfo.value) {
        const sourceId = workspaceInfo.value.sourceId;
        const parentPath = workspaceInfo.value.parentPath;
        const source = geneFS.sources?.value?.find((s) => s.id === sourceId);
        if (source?.data?.entries) {
          collectFolders(source.data.entries, parentPath, "", options);
        }
      }
      if (subfolder.value && !options.some((o) => o.value === subfolder.value)) {
        options.push({ label: `${subfolder.value} (new)`, value: subfolder.value, icon: "pi pi-folder-plus" });
      }
      return options;
    });
    function collectFolders(entries, basePath, prefix, options) {
      if (!entries) return;
      for (const entry of entries) {
        if (!entry.isDirectory) continue;
        const entryPath = entry.path || "";
        if (basePath && !entryPath.startsWith(basePath)) continue;
        const relativePath = basePath ? entryPath.substring(basePath.length + 1) : entryPath;
        if (!relativePath || relativePath.startsWith(".")) continue;
        const indent = prefix ? `${prefix}/${entry.name}` : entry.name;
        if (!options.some((o) => o.value === relativePath)) {
          options.push({
            label: indent,
            value: relativePath,
            icon: "pi pi-folder"
          });
        }
        if (entry.children) {
          collectFolders(entry.children, basePath, indent, options);
        }
      }
    }
    const savePathDisplay = computed(() => {
      if (!workspaceInfo.value) return "Workspace not loaded";
      const parent = workspaceInfo.value.parentPath;
      return parent ? `${parent}/${subfolder.value}/` : `${subfolder.value}/`;
    });
    const canSaveToWorkspace = computed(() => !!workspaceInfo.value);
    async function handleSave() {
      const service = getInstanceTreeService();
      if (!service || !workspaceInfo.value) return;
      saving.value = true;
      try {
        const { sourceId, parentPath } = workspaceInfo.value;
        const geneFS = tsm?.getService("gene.filesystem");
        if (!geneFS) {
          console.error("[SaveInstancesDialog] Gene file system not available");
          return;
        }
        const useSubfolder = subfolder.value.trim().length > 0;
        let targetFolderPath;
        if (useSubfolder) {
          targetFolderPath = parentPath ? `${parentPath}/${subfolder.value}` : subfolder.value;
          await ensureFolder(geneFS, sourceId, targetFolderPath, parentPath);
        } else {
          targetFolderPath = parentPath || "";
        }
        const sources = [];
        for (const row of resourceRows.value) {
          const filename = (row.filename || "instances.xmi").trim() || "instances.xmi";
          const content = await service.serializeResource(row.resource);
          await createAndWriteFile(geneFS, sourceId, targetFolderPath, filename, content);
          try {
            row.resource.setModified?.(false);
            row.dirty = false;
          } catch {
          }
          const relativePath = useSubfolder ? `${subfolder.value}/${filename}` : filename;
          sources.push({ path: relativePath, name: filename.replace(/\.[^.]+$/, "") || filename });
        }
        await updateEditorConfig(sources);
        await geneFS.refreshSource(sourceId);
        service.triggerUpdate?.();
        emit("saved");
        emit("close");
      } catch (e) {
        console.error("[SaveInstancesDialog] Failed to save:", e);
      } finally {
        saving.value = false;
      }
    }
    async function ensureFolder(geneFS, sourceId, folderPath, parentPath) {
      console.log("[SaveInstancesDialog] ensureFolder called:", { sourceId, folderPath, parentPath, subfolder: subfolder.value });
      try {
        const existing = geneFS.getFileByPath(sourceId, folderPath);
        if (existing) {
          console.log("[SaveInstancesDialog] Folder already exists:", folderPath);
          return;
        }
        console.log("[SaveInstancesDialog] Creating folder with:", { sourceId, parentPath, subfolderName: subfolder.value });
        await geneFS.createFolder(sourceId, parentPath, subfolder.value);
        console.log("[SaveInstancesDialog] Created folder:", folderPath);
        await geneFS.refreshSource(sourceId);
        const created = geneFS.getFileByPath(sourceId, folderPath);
        console.log("[SaveInstancesDialog] Folder verification after create:", created ? "SUCCESS" : "FAILED");
      } catch (e) {
        console.error("[SaveInstancesDialog] Failed to create folder:", e);
        throw e;
      }
    }
    async function createAndWriteFile(geneFS, sourceId, folderPath, filename, content) {
      const filePath = folderPath ? `${folderPath}/${filename}` : filename;
      console.log("[SaveInstancesDialog] createAndWriteFile:", { sourceId, folderPath, filename, filePath });
      let fileEntry = geneFS.getFileByPath(sourceId, filePath);
      console.log("[SaveInstancesDialog] Existing file entry:", fileEntry);
      if (!fileEntry) {
        console.log("[SaveInstancesDialog] Creating file with:", { sourceId, folderPath: folderPath || "(root)", filename });
        await geneFS.createFile(sourceId, folderPath, filename);
        console.log("[SaveInstancesDialog] Created file:", filePath);
        await geneFS.refreshSource(sourceId);
        fileEntry = geneFS.getFileByPath(sourceId, filePath);
        console.log("[SaveInstancesDialog] File entry after refresh:", fileEntry);
      }
      if (!fileEntry) {
        throw new Error(`Could not find or create file: ${filePath}`);
      }
      await geneFS.writeTextFile(fileEntry, content);
      console.log("[SaveInstancesDialog] Wrote file:", filePath, "- content length:", content.length);
    }
    async function updateEditorConfig(sources) {
      const editorConfig = editorConfigService.value;
      if (!editorConfig) {
        console.warn("[SaveInstancesDialog] EditorConfig not available");
        return;
      }
      if (editorConfig.clearInstanceSources) {
        editorConfig.clearInstanceSources();
      }
      for (const source of sources) {
        if (editorConfig.addInstanceSource) {
          editorConfig.addInstanceSource(source.path, source.name, {
            enabled: true
          });
          console.log("[SaveInstancesDialog] Added instance source:", source.path);
        }
      }
      try {
        const geneFS = tsm?.getService("gene.filesystem");
        if (geneFS && editorConfig.workspaceFileEntry?.value) {
          await editorConfig.saveToFileSystem(async (entry, content) => {
            await geneFS.writeTextFile(entry, content);
          });
          console.log("[SaveInstancesDialog] Workspace saved successfully");
        } else {
          console.warn("[SaveInstancesDialog] Cannot save workspace - file system or entry not available");
        }
      } catch (e) {
        console.error("[SaveInstancesDialog] Failed to save workspace:", e);
      }
    }
    const hasInstances = computed(() => resourceRows.value.length > 0);
    const canSave = computed(() => hasInstances.value && canSaveToWorkspace.value);
    return (_ctx, _cache) => {
      return openBlock(), createBlock(Teleport, { to: "body" }, [
        __props.visible ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "dialog-overlay",
          onClick: _cache[3] || (_cache[3] = withModifiers(($event) => emit("close"), ["self"]))
        }, [
          createElementVNode("div", _hoisted_1$2, [
            createCommentVNode(" Header "),
            createElementVNode("div", _hoisted_2$2, [
              _cache[5] || (_cache[5] = createElementVNode(
                "span",
                { class: "dialog-title" },
                "Save Instances",
                -1
                /* CACHED */
              )),
              createElementVNode("button", {
                class: "close-btn",
                onClick: _cache[0] || (_cache[0] = ($event) => emit("close"))
              }, [..._cache[4] || (_cache[4] = [
                createElementVNode(
                  "i",
                  { class: "pi pi-times" },
                  null,
                  -1
                  /* CACHED */
                )
              ])])
            ]),
            createElementVNode("div", _hoisted_3$2, [
              createCommentVNode(" No instances message "),
              !unref(hasInstances) ? (openBlock(), createElementBlock("div", _hoisted_4$2, [..._cache[6] || (_cache[6] = [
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
                  "No instances to save. Create some instances first.",
                  -1
                  /* CACHED */
                )
              ])])) : (openBlock(), createElementBlock(
                Fragment,
                { key: 1 },
                [
                  createCommentVNode(" Managed resources: one file per resource "),
                  createElementVNode("div", _hoisted_5$2, [
                    _cache[7] || (_cache[7] = createElementVNode(
                      "p",
                      { class: "section-label" },
                      "Each resource is saved to its own file:",
                      -1
                      /* CACHED */
                    )),
                    createElementVNode("div", _hoisted_6$2, [
                      createVNode(unref(DataTable), {
                        value: unref(resourceRows),
                        size: "small",
                        scrollable: "",
                        scrollHeight: "280px"
                      }, {
                        default: withCtx(() => [
                          createVNode(unref(Column), {
                            header: "",
                            style: { "width": "28px" }
                          }, {
                            body: withCtx(({ data }) => [
                              data.dirty ? (openBlock(), createElementBlock("span", _hoisted_7$2, "●")) : createCommentVNode("v-if", true)
                            ]),
                            _: 1
                            /* STABLE */
                          }),
                          createVNode(unref(Column), { header: "Filename" }, {
                            body: withCtx(({ data }) => [
                              createVNode(unref(InputText), {
                                modelValue: data.filename,
                                "onUpdate:modelValue": ($event) => data.filename = $event,
                                size: "small",
                                class: "target-file-input"
                              }, null, 8, ["modelValue", "onUpdate:modelValue"])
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
                  createCommentVNode(" Save Location "),
                  createElementVNode("div", _hoisted_8$2, [
                    createElementVNode("div", _hoisted_9$2, [
                      _cache[8] || (_cache[8] = createElementVNode(
                        "label",
                        null,
                        "Folder (relative to workspace)",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(Dropdown), {
                        modelValue: unref(subfolder),
                        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(subfolder) ? subfolder.value = $event : null),
                        options: unref(folderOptions),
                        optionLabel: "label",
                        optionValue: "value",
                        placeholder: "Select folder...",
                        editable: "",
                        class: "folder-dropdown"
                      }, {
                        option: withCtx(({ option }) => [
                          createElementVNode("div", _hoisted_10$1, [
                            createElementVNode(
                              "i",
                              {
                                class: normalizeClass(option.icon),
                                style: { "font-size": "0.85rem" }
                              },
                              null,
                              2
                              /* CLASS */
                            ),
                            createElementVNode(
                              "span",
                              null,
                              toDisplayString(option.label),
                              1
                              /* TEXT */
                            )
                          ])
                        ]),
                        _: 1
                        /* STABLE */
                      }, 8, ["modelValue", "options"])
                    ]),
                    createElementVNode("div", _hoisted_11$1, [
                      _cache[9] || (_cache[9] = createElementVNode(
                        "i",
                        { class: "pi pi-folder" },
                        null,
                        -1
                        /* CACHED */
                      )),
                      createElementVNode(
                        "span",
                        _hoisted_12$1,
                        toDisplayString(unref(savePathDisplay)),
                        1
                        /* TEXT */
                      )
                    ])
                  ]),
                  !unref(canSaveToWorkspace) ? (openBlock(), createElementBlock("div", _hoisted_13, [..._cache[10] || (_cache[10] = [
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
                      "No workspace loaded. Open a workspace first.",
                      -1
                      /* CACHED */
                    )
                  ])])) : createCommentVNode("v-if", true)
                ],
                64
                /* STABLE_FRAGMENT */
              ))
            ]),
            createCommentVNode(" Footer "),
            createElementVNode("div", _hoisted_14, [
              createVNode(unref(Button), {
                label: "Cancel",
                text: "",
                size: "small",
                onClick: _cache[2] || (_cache[2] = ($event) => emit("close"))
              }),
              createVNode(unref(Button), {
                label: unref(saving) ? "Saving..." : "Save",
                icon: "pi pi-save",
                size: "small",
                disabled: !unref(canSave) || unref(saving),
                loading: unref(saving),
                onClick: handleSave
              }, null, 8, ["label", "disabled", "loading"])
            ])
          ])
        ])) : createCommentVNode("v-if", true)
      ]);
    };
  }
});

const SaveInstancesDialog = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-ec6e1c0b"]]);

const _hoisted_1$1 = { class: "gene-layout" };
const _hoisted_2$1 = { class: "title-bar" };
const _hoisted_3$1 = { class: "title-bar-left" };
const _hoisted_4$1 = {
  key: 0,
  class: "open-file-title"
};
const _hoisted_5$1 = { class: "title-bar-right" };
const _hoisted_6$1 = { class: "horizontal-layout" };
const _hoisted_7$1 = { class: "content-panels" };
const _hoisted_8$1 = { class: "center-area" };
const _hoisted_9$1 = { class: "editor-container" };
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "GeneLayout",
  emits: ["perspective-change"],
  setup(__props, { emit: __emit }) {
    const tsm = inject("tsm");
    const layout = useLayoutState();
    const panelShortcuts = usePanelKeyboardShortcuts();
    const workspaceState = tsm?.getService("ui.workspace.composables")?.useSharedWorkspace();
    const fileSystem = tsm?.getService("ui.file-explorer.composables")?.useSharedFileSystem();
    const perspectiveRef = shallowRef(tsm?.getService("ui.perspectives")?.useSharedPerspective?.() ?? null);
    tsm?.whenService?.("ui.perspectives", (svc) => {
      perspectiveRef.value = svc?.useSharedPerspective?.() ?? null;
    });
    const editorConfigService = shallowRef(tsm?.getService("gene.editor.config") ?? null);
    tsm?.whenService?.("gene.editor.config", (svc) => {
      editorConfigService.value = svc;
    });
    const perspective = {
      get state() {
        return perspectiveRef.value?.state;
      }
    };
    const workspaceDirty = computed(() => !!editorConfigService.value?.dirty?.value);
    const savingWorkspace = ref(false);
    async function saveWorkspace() {
      const config = editorConfigService.value;
      const fileSystem2 = tsm?.getService("gene.filesystem");
      if (!config?.saveToFileSystem || !fileSystem2?.writeTextFile || savingWorkspace.value) return;
      savingWorkspace.value = true;
      try {
        await config.saveToFileSystem((file, text) => fileSystem2.writeTextFile(file, text));
      } catch (e) {
        console.error("[GeneLayout] Saving the workspace failed:", e);
      } finally {
        savingWorkspace.value = false;
      }
    }
    const loadedWorkspace = computed(
      () => workspaceBadge(
        perspectiveRef.value?.state?.workspacePath,
        editorConfigService.value?.editorConfig?.value?.name
      )
    );
    const openFileTitle = computed(() => tsm?.getService("gene.layout.openFile")?.value ?? null);
    const eventBus = useEventBus();
    useGlobalSettings();
    const showWorkspaceSettings = ref(false);
    const showSaveInstances = ref(false);
    computed(() => !!perspective?.state?.workspacePath);
    const workspaceName = computed(() => {
      if (perspective?.state?.workspacePath) {
        const fileName = perspective.state.workspacePath.split("/").pop();
        if (fileName) {
          return fileName;
        }
      }
      const activeRepo = workspaceState?.activeRepository?.value;
      if (activeRepo?.name) {
        return activeRepo.name;
      }
      const wsName = workspaceState?.workspace?.value?.name;
      if (wsName && wsName !== "Default Workspace") {
        return wsName;
      }
      if (fileSystem?.rootPath?.value) {
        return fileSystem.rootPath.value;
      }
      return "Gene Workspace";
    });
    const isResizingPrimary = ref(false);
    const isResizingSecondary = ref(false);
    const isResizingPanel = ref(false);
    const mainAreaRef = ref(null);
    const primarySidebarStyle = computed(() => {
      const hasPanels = layout.primaryPanels.value.length > 0;
      if (!hasPanels) return { width: "0px", display: "none" };
      if (!layout.state.visibility.primarySidebar) return { width: "48px", display: "flex" };
      return { width: `${layout.state.dimensions.primarySidebarWidth}px`, display: "flex" };
    });
    const secondarySidebarStyle = computed(() => {
      const hasPanels = layout.secondaryPanels.value.length > 0 || !!layout.state.docks?.secondary;
      if (!hasPanels) return { width: "0px", display: "none" };
      if (!layout.state.visibility.secondarySidebar) return { width: "48px", display: "flex" };
      return { width: `${layout.state.dimensions.secondarySidebarWidth}px`, display: "flex" };
    });
    const panelAreaStyle = computed(() => {
      const hasTabs = layout.state.panelTabs.length > 0;
      if (!hasTabs) return { height: "0px", display: "none" };
      if (!layout.state.visibility.panelArea) return { height: "0px", display: "none" };
      return { flex: `0 1 ${layout.state.dimensions.panelAreaHeight}px`, maxHeight: "70%", display: "flex" };
    });
    function startResizePrimary(e) {
      isResizingPrimary.value = true;
      document.addEventListener("mousemove", handleResizePrimary);
      document.addEventListener("mouseup", stopResize);
      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
    }
    function startResizeSecondary(e) {
      isResizingSecondary.value = true;
      document.addEventListener("mousemove", handleResizeSecondary);
      document.addEventListener("mouseup", stopResize);
      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
    }
    function startResizePanel(e) {
      isResizingPanel.value = true;
      document.addEventListener("mousemove", handleResizePanel);
      document.addEventListener("mouseup", stopResize);
      document.body.style.cursor = "row-resize";
      document.body.style.userSelect = "none";
    }
    function handleResizePrimary(e) {
      if (!isResizingPrimary.value) return;
      const activityBarWidth = layout.state.dimensions.activityBarWidth;
      const newWidth = e.clientX - activityBarWidth;
      layout.setPrimarySidebarWidth(newWidth);
    }
    function handleResizeSecondary(e) {
      if (!isResizingSecondary.value) return;
      const newWidth = window.innerWidth - e.clientX;
      layout.setSecondarySidebarWidth(newWidth);
    }
    function handleResizePanel(e) {
      if (!isResizingPanel.value || !mainAreaRef.value) return;
      const rect = mainAreaRef.value.getBoundingClientRect();
      const newHeight = rect.bottom - e.clientY;
      layout.setPanelAreaHeight(newHeight);
    }
    function stopResize() {
      isResizingPrimary.value = false;
      isResizingSecondary.value = false;
      isResizingPanel.value = false;
      document.removeEventListener("mousemove", handleResizePrimary);
      document.removeEventListener("mousemove", handleResizeSecondary);
      document.removeEventListener("mousemove", handleResizePanel);
      document.removeEventListener("mouseup", stopResize);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    }
    function handleKeydown(e) {
      if (panelShortcuts.handleKeyDown(e)) {
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "b") {
        e.preventDefault();
        layout.togglePrimarySidebar();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "j") {
        e.preventDefault();
        layout.togglePanelArea();
      }
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "B") {
        e.preventDefault();
        layout.toggleSecondarySidebar();
      }
    }
    const emit = __emit;
    function handlePerspectiveChange(perspectiveId) {
      emit("perspective-change", perspectiveId);
    }
    function handleSaveInstancesRequest() {
      showSaveInstances.value = true;
    }
    onMounted(() => {
      document.addEventListener("keydown", handleKeydown);
      eventBus.on("save-instances-request", handleSaveInstancesRequest);
    });
    onUnmounted(() => {
      document.removeEventListener("keydown", handleKeydown);
      eventBus.off("save-instances-request", handleSaveInstancesRequest);
      stopResize();
    });
    return (_ctx, _cache) => {
      const _directive_tooltip = resolveDirective("tooltip");
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createCommentVNode(" Title Bar "),
        createElementVNode("div", _hoisted_2$1, [
          createElementVNode("div", _hoisted_3$1, [
            createVNode(WorkspaceTitle, {
              badge: unref(loadedWorkspace),
              "fallback-name": unref(workspaceName),
              dirty: unref(workspaceDirty),
              saving: unref(savingWorkspace),
              onSave: saveWorkspace,
              onOpen: _cache[0] || (_cache[0] = ($event) => unref(eventBus).emit("show-workspace-editor"))
            }, null, 8, ["badge", "fallback-name", "dirty", "saving"]),
            unref(openFileTitle) ? (openBlock(), createElementBlock(
              "span",
              _hoisted_4$1,
              " — " + toDisplayString(unref(openFileTitle)),
              1
              /* TEXT */
            )) : createCommentVNode("v-if", true)
          ]),
          createCommentVNode(" Appearance belongs to the application, not to the file in front "),
          createElementVNode("div", _hoisted_5$1, [
            withDirectives((openBlock(), createElementBlock("button", {
              type: "button",
              class: "title-bar-btn",
              "aria-label": "Appearance",
              "data-testid": "gene.TitleBar.Appearance",
              onClick: _cache[1] || (_cache[1] = ($event) => showWorkspaceSettings.value = true)
            }, [..._cache[5] || (_cache[5] = [
              createElementVNode(
                "i",
                { class: "pi pi-palette" },
                null,
                -1
                /* CACHED */
              )
            ])])), [
              [
                _directive_tooltip,
                "Appearance",
                void 0,
                { bottom: true }
              ]
            ])
          ])
        ]),
        createCommentVNode(" Main area (everything except status bar) "),
        createElementVNode(
          "div",
          {
            class: "main-area",
            ref_key: "mainAreaRef",
            ref: mainAreaRef
          },
          [
            createCommentVNode(" Horizontal layout: Activity Bar + Sidebars + Editor "),
            createElementVNode("div", _hoisted_6$1, [
              createCommentVNode(" Activity Bar "),
              createVNode(ActivityBar, { onPerspectiveChange: handlePerspectiveChange }),
              createCommentVNode(" Panels. Tab-Leiste und Menue leben in der Mitte, nicht darueber "),
              createElementVNode("div", _hoisted_7$1, [
                createCommentVNode(" Primary Sidebar with resize handle "),
                createElementVNode(
                  "div",
                  {
                    class: "primary-sidebar-container",
                    style: normalizeStyle(unref(primarySidebarStyle))
                  },
                  [
                    createVNode(PrimarySidebar),
                    unref(layout).state.visibility.primarySidebar ? (openBlock(), createElementBlock(
                      "div",
                      {
                        key: 0,
                        class: "resize-handle vertical",
                        onMousedown: startResizePrimary
                      },
                      null,
                      32
                      /* NEED_HYDRATION */
                    )) : createCommentVNode("v-if", true)
                  ],
                  4
                  /* STYLE */
                ),
                createCommentVNode(" Center area: Tabs + Menue + Editor + Panel "),
                createElementVNode("div", _hoisted_8$1, [
                  createCommentVNode("\n            Die Tab-Leiste steht oben in der Mitte, auf gleicher Hoehe wie der\n            Kopf des Baumes und rechts von ihm. Darunter das Menue: Es gehoert\n            der offenen Datei, nicht der Anwendung, und steht deshalb unter\n            ihrem Tab statt ueber allem.\n          "),
                  createVNode(EditorTabs),
                  createVNode(MenuBar),
                  createCommentVNode(" Editor Area "),
                  createElementVNode("div", _hoisted_9$1, [
                    createVNode(EditorArea, null, {
                      "welcome-actions": withCtx(() => [
                        renderSlot(_ctx.$slots, "welcome-actions", {}, void 0, true)
                      ]),
                      _: 3
                      /* FORWARDED */
                    })
                  ]),
                  createCommentVNode(" Panel Area with resize handle "),
                  createElementVNode(
                    "div",
                    {
                      class: "panel-area-container",
                      style: normalizeStyle(unref(panelAreaStyle))
                    },
                    [
                      unref(layout).state.visibility.panelArea && unref(layout).state.panelTabs.length > 0 ? (openBlock(), createElementBlock(
                        "div",
                        {
                          key: 0,
                          class: "resize-handle horizontal",
                          onMousedown: startResizePanel
                        },
                        null,
                        32
                        /* NEED_HYDRATION */
                      )) : createCommentVNode("v-if", true),
                      createVNode(PanelArea)
                    ],
                    4
                    /* STYLE */
                  )
                ]),
                createCommentVNode(" Secondary Sidebar with resize handle "),
                createElementVNode(
                  "div",
                  {
                    class: "secondary-sidebar-container",
                    style: normalizeStyle(unref(secondarySidebarStyle))
                  },
                  [
                    unref(layout).state.visibility.secondarySidebar ? (openBlock(), createElementBlock(
                      "div",
                      {
                        key: 0,
                        class: "resize-handle vertical",
                        onMousedown: startResizeSecondary
                      },
                      null,
                      32
                      /* NEED_HYDRATION */
                    )) : createCommentVNode("v-if", true),
                    createVNode(SecondarySidebar)
                  ],
                  4
                  /* STYLE */
                )
              ]),
              createCommentVNode(" /content-panels ")
            ])
          ],
          512
          /* NEED_PATCH */
        ),
        createCommentVNode(" Status Bar "),
        unref(layout).state.visibility.statusBar ? (openBlock(), createBlock(StatusBar, { key: 0 })) : createCommentVNode("v-if", true),
        createCommentVNode(" Workspace Settings Dialog "),
        createVNode(SettingsDialog, {
          visible: unref(showWorkspaceSettings),
          onClose: _cache[2] || (_cache[2] = ($event) => showWorkspaceSettings.value = false)
        }, null, 8, ["visible"]),
        createCommentVNode(" Save Instances Dialog "),
        createVNode(SaveInstancesDialog, {
          visible: unref(showSaveInstances),
          onClose: _cache[3] || (_cache[3] = ($event) => showSaveInstances.value = false),
          onSaved: _cache[4] || (_cache[4] = ($event) => showSaveInstances.value = false)
        }, null, 8, ["visible"])
      ]);
    };
  }
});

const GeneLayout = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-7200a48f"]]);

const _hoisted_1 = { class: "pane-header" };
const _hoisted_2 = {
  key: 0,
  class: "pane-title"
};
const _hoisted_3 = ["title"];
const _hoisted_4 = {
  key: 0,
  class: "pane-body"
};
const _hoisted_5 = {
  key: 1,
  class: "pane-title-vertical"
};
const _hoisted_6 = { class: "pane pane-center" };
const _hoisted_7 = { class: "pane-body" };
const _hoisted_8 = { class: "pane-header" };
const _hoisted_9 = ["title"];
const _hoisted_10 = {
  key: 2,
  class: "pane-title"
};
const _hoisted_11 = {
  key: 0,
  class: "pane-body"
};
const _hoisted_12 = {
  key: 1,
  class: "pane-title-vertical"
};
const STORAGE_PREFIX = "gene.editorTabLayout.";
const MIN_PANE = 160;
const sizesByView = reactive({});
function loadSizes(viewId, defaults) {
  if (!sizesByView[viewId]) {
    let stored = {};
    try {
      const raw = localStorage.getItem(STORAGE_PREFIX + viewId);
      if (raw) stored = JSON.parse(raw);
    } catch {
    }
    sizesByView[viewId] = { ...defaults, ...stored };
  }
  return sizesByView[viewId];
}
function persistSizes(viewId) {
  try {
    localStorage.setItem(STORAGE_PREFIX + viewId, JSON.stringify(sizesByView[viewId]));
  } catch {
  }
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "EditorTabLayout",
  props: {
    viewId: {},
    leftTitle: { default: "" },
    leftIcon: { default: "" },
    rightTitle: { default: "" },
    rightIcon: { default: "" },
    defaultLeft: { default: 280 },
    defaultRight: { default: 300 },
    leftDock: { default: void 0 },
    rightDock: { default: void 0 }
  },
  setup(__props) {
    const props = __props;
    const slots = useSlots();
    const hasLeft = computed(() => !!slots.left);
    const hasRight = computed(() => !!slots.right);
    const layout = useLayoutState();
    const sizes = loadSizes(props.viewId, {
      left: props.defaultLeft,
      right: props.defaultRight,
      leftOpen: true,
      rightOpen: true,
      // Docked by default where a zone is offered - the familiar picture
      leftDocked: !!props.leftDock,
      rightDocked: !!props.rightDock
    });
    function toggleLeft() {
      sizes.leftOpen = !sizes.leftOpen;
      persistSizes(props.viewId);
    }
    function toggleRight() {
      sizes.rightOpen = !sizes.rightOpen;
      persistSizes(props.viewId);
    }
    const leftDocked = computed(() => hasLeft.value && !!props.leftDock && sizes.leftDocked);
    const rightDocked = computed(() => hasRight.value && !!props.rightDock && sizes.rightDocked);
    const leftTarget = computed(() => props.leftDock ? layout.dockHost(props.leftDock) : null);
    const rightTarget = computed(() => props.rightDock ? layout.dockHost(props.rightDock) : null);
    const leftTeleported = computed(() => leftDocked.value && !!leftTarget.value);
    const rightTeleported = computed(() => rightDocked.value && !!rightTarget.value);
    const leftInTab = computed(() => hasLeft.value && !leftTeleported.value);
    const rightInTab = computed(() => hasRight.value && !rightTeleported.value);
    function dockLeft(docked) {
      sizes.leftDocked = docked;
      persistSizes(props.viewId);
    }
    function dockRight(docked) {
      sizes.rightDocked = docked;
      persistSizes(props.viewId);
    }
    watch(leftDocked, (docked) => {
      if (!props.leftDock) return;
      if (docked) layout.dock(props.leftDock, { title: props.leftTitle, icon: props.leftIcon || void 0, undock: () => dockLeft(false) });
      else layout.undock(props.leftDock);
    }, { immediate: true });
    watch(rightDocked, (docked) => {
      if (!props.rightDock) return;
      if (docked) layout.dock(props.rightDock, { title: props.rightTitle, icon: props.rightIcon || void 0, undock: () => dockRight(false) });
      else layout.undock(props.rightDock);
    }, { immediate: true });
    onBeforeUnmount(() => {
      if (props.leftDock && leftDocked.value) layout.undock(props.leftDock);
      if (props.rightDock && rightDocked.value) layout.undock(props.rightDock);
    });
    const dragging = ref(false);
    let dragSide = "left";
    let dragStartX = 0;
    let dragStartSize = 0;
    function startDrag(side, event) {
      dragging.value = true;
      dragSide = side;
      dragStartX = event.clientX;
      dragStartSize = side === "left" ? sizes.left : sizes.right;
      window.addEventListener("mousemove", onDrag);
      window.addEventListener("mouseup", endDrag);
      event.preventDefault();
    }
    function onDrag(event) {
      if (!dragging.value) return;
      const dx = event.clientX - dragStartX;
      const next = dragSide === "left" ? dragStartSize + dx : dragStartSize - dx;
      const clamped = Math.max(MIN_PANE, next);
      if (dragSide === "left") sizes.left = clamped;
      else sizes.right = clamped;
    }
    function endDrag() {
      if (!dragging.value) return;
      dragging.value = false;
      window.removeEventListener("mousemove", onDrag);
      window.removeEventListener("mouseup", endDrag);
      persistSizes(props.viewId);
    }
    onBeforeUnmount(endDrag);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(
        "div",
        {
          class: normalizeClass(["editor-tab-layout", { dragging: unref(dragging) }])
        },
        [
          createCommentVNode(" Left pane, docked: rendered into the frame's zone, still this tab's "),
          unref(leftTeleported) ? (openBlock(), createBlock(Teleport, {
            key: 0,
            to: unref(leftTarget)
          }, [
            renderSlot(_ctx.$slots, "left", {}, void 0, true)
          ], 8, ["to"])) : createCommentVNode("v-if", true),
          unref(leftInTab) ? (openBlock(), createElementBlock(
            "aside",
            {
              key: 1,
              class: normalizeClass(["pane pane-left", { collapsed: !unref(sizes).leftOpen }]),
              style: normalizeStyle(unref(sizes).leftOpen ? { width: unref(sizes).left + "px" } : void 0)
            },
            [
              createElementVNode("header", _hoisted_1, [
                unref(sizes).leftOpen ? (openBlock(), createElementBlock(
                  "span",
                  _hoisted_2,
                  toDisplayString(__props.leftTitle),
                  1
                  /* TEXT */
                )) : createCommentVNode("v-if", true),
                unref(sizes).leftOpen && __props.leftDock && !unref(leftDocked) ? (openBlock(), createElementBlock("button", {
                  key: 1,
                  class: "pane-toggle",
                  title: "Links unten andocken",
                  onClick: _cache[0] || (_cache[0] = ($event) => dockLeft(true))
                }, [..._cache[6] || (_cache[6] = [
                  createElementVNode(
                    "i",
                    { class: "pi pi-arrow-down-left" },
                    null,
                    -1
                    /* CACHED */
                  )
                ])])) : createCommentVNode("v-if", true),
                unref(sizes).leftOpen && unref(leftDocked) ? (openBlock(), createElementBlock("button", {
                  key: 2,
                  class: "pane-toggle",
                  title: "Im Tab behalten",
                  onClick: _cache[1] || (_cache[1] = ($event) => dockLeft(false))
                }, [..._cache[7] || (_cache[7] = [
                  createElementVNode(
                    "i",
                    { class: "pi pi-thumbtack" },
                    null,
                    -1
                    /* CACHED */
                  )
                ])])) : createCommentVNode("v-if", true),
                createElementVNode("button", {
                  class: "pane-toggle",
                  title: unref(sizes).leftOpen ? "Einklappen" : __props.leftTitle || "Ausklappen",
                  onClick: toggleLeft
                }, [
                  createElementVNode(
                    "i",
                    {
                      class: normalizeClass(unref(sizes).leftOpen ? "pi pi-angle-left" : "pi pi-angle-right")
                    },
                    null,
                    2
                    /* CLASS */
                  )
                ], 8, _hoisted_3)
              ]),
              unref(sizes).leftOpen ? (openBlock(), createElementBlock("div", _hoisted_4, [
                renderSlot(_ctx.$slots, "left", {}, void 0, true)
              ])) : (openBlock(), createElementBlock(
                "span",
                _hoisted_5,
                toDisplayString(__props.leftTitle),
                1
                /* TEXT */
              ))
            ],
            6
            /* CLASS, STYLE */
          )) : createCommentVNode("v-if", true),
          unref(leftInTab) && unref(sizes).leftOpen ? (openBlock(), createElementBlock(
            "div",
            {
              key: 2,
              class: "splitter",
              onMousedown: _cache[2] || (_cache[2] = ($event) => startDrag("left", $event))
            },
            null,
            32
            /* NEED_HYDRATION */
          )) : createCommentVNode("v-if", true),
          createElementVNode("section", _hoisted_6, [
            createElementVNode("div", _hoisted_7, [
              renderSlot(_ctx.$slots, "center", {}, void 0, true)
            ])
          ]),
          unref(rightInTab) && unref(sizes).rightOpen ? (openBlock(), createElementBlock(
            "div",
            {
              key: 3,
              class: "splitter",
              onMousedown: _cache[3] || (_cache[3] = ($event) => startDrag("right", $event))
            },
            null,
            32
            /* NEED_HYDRATION */
          )) : createCommentVNode("v-if", true),
          unref(rightInTab) ? (openBlock(), createElementBlock(
            "aside",
            {
              key: 4,
              class: normalizeClass(["pane pane-right", { collapsed: !unref(sizes).rightOpen }]),
              style: normalizeStyle(unref(sizes).rightOpen ? { width: unref(sizes).right + "px" } : void 0)
            },
            [
              createElementVNode("header", _hoisted_8, [
                createElementVNode("button", {
                  class: "pane-toggle",
                  title: unref(sizes).rightOpen ? "Einklappen" : __props.rightTitle || "Ausklappen",
                  onClick: toggleRight
                }, [
                  createElementVNode(
                    "i",
                    {
                      class: normalizeClass(unref(sizes).rightOpen ? "pi pi-angle-right" : "pi pi-angle-left")
                    },
                    null,
                    2
                    /* CLASS */
                  )
                ], 8, _hoisted_9),
                unref(sizes).rightOpen && __props.rightDock && !unref(rightDocked) ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  class: "pane-toggle",
                  title: "Rechts andocken",
                  onClick: _cache[4] || (_cache[4] = ($event) => dockRight(true))
                }, [..._cache[8] || (_cache[8] = [
                  createElementVNode(
                    "i",
                    { class: "pi pi-arrow-up-right" },
                    null,
                    -1
                    /* CACHED */
                  )
                ])])) : createCommentVNode("v-if", true),
                unref(sizes).rightOpen && unref(rightDocked) ? (openBlock(), createElementBlock("button", {
                  key: 1,
                  class: "pane-toggle",
                  title: "Im Tab behalten",
                  onClick: _cache[5] || (_cache[5] = ($event) => dockRight(false))
                }, [..._cache[9] || (_cache[9] = [
                  createElementVNode(
                    "i",
                    { class: "pi pi-thumbtack" },
                    null,
                    -1
                    /* CACHED */
                  )
                ])])) : createCommentVNode("v-if", true),
                unref(sizes).rightOpen ? (openBlock(), createElementBlock(
                  "span",
                  _hoisted_10,
                  toDisplayString(__props.rightTitle),
                  1
                  /* TEXT */
                )) : createCommentVNode("v-if", true)
              ]),
              unref(sizes).rightOpen ? (openBlock(), createElementBlock("div", _hoisted_11, [
                renderSlot(_ctx.$slots, "right", {}, void 0, true)
              ])) : (openBlock(), createElementBlock(
                "span",
                _hoisted_12,
                toDisplayString(__props.rightTitle),
                1
                /* TEXT */
              ))
            ],
            6
            /* CLASS, STYLE */
          )) : createCommentVNode("v-if", true),
          createCommentVNode(" Right pane, docked "),
          unref(rightTeleported) ? (openBlock(), createBlock(Teleport, {
            key: 5,
            to: unref(rightTarget)
          }, [
            renderSlot(_ctx.$slots, "right", {}, void 0, true)
          ], 8, ["to"])) : createCommentVNode("v-if", true)
        ],
        2
        /* CLASS */
      );
    };
  }
});

const EditorTabLayout = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-9b8e8327"]]);

const components = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  ActivityBar,
  EditorArea,
  EditorTabLayout,
  EditorTabs,
  GeneLayout,
  PanelArea,
  PrimarySidebar,
  SecondarySidebar,
  SettingsDialog,
  StatusBar
}, Symbol.toStringTag, { value: 'Module' }));

const composables = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  useEventBus,
  useGlobalSettings,
  useLayoutState,
  useSharedLayoutState
}, Symbol.toStringTag, { value: 'Module' }));

const openFileTitle = ref(null);
async function activate(context) {
  context.log.info("Activating UI Layout module...");
  context.services.bindClass("gene.eventbus", EventBusService);
  const eventBus = context.services.getRequired("gene.eventbus");
  setEventBusInstance(eventBus);
  const layoutState = useLayoutState();
  context.services.register("gene.layout.state", layoutState);
  context.services.register("ui.layout.components", components);
  context.services.register("ui.layout.composables", composables);
  context.services.register("ui.layout.state", composables);
  const menusByPerspective = /* @__PURE__ */ new Map();
  context.services.register("gene.layout.openFile", openFileTitle);
  context.services.register("gene.menu.registry", {
    registerMenu(perspectiveId, items) {
      menusByPerspective.set(perspectiveId, items);
      eventBus.emit("gene:menu-changed");
    },
    appendMenu(perspectiveId, items) {
      const existing = menusByPerspective.get(perspectiveId) || [];
      menusByPerspective.set(perspectiveId, [...existing, ...items]);
      eventBus.emit("gene:menu-changed");
    },
    getMenu(perspectiveId) {
      return menusByPerspective.get(perspectiveId) || [];
    },
    unregisterMenu(perspectiveId) {
      menusByPerspective.delete(perspectiveId);
      eventBus.emit("gene:menu-changed");
    }
  });
  context.log.info("UI Layout module activated");
}
async function deactivate(context) {
  context.log.info("Deactivating UI Layout module...");
  context.services.unregister("gene.eventbus");
  context.services.unregister("gene.layout.state");
  context.services.unregister("ui.layout.components");
  context.services.unregister("ui.layout.composables");
  context.services.unregister("ui.layout.state");
  context.log.info("UI Layout module deactivated");
}

export { ActivityBar, COLOR_PRESETS, DEFAULT_DIMENSIONS, DEFAULT_VISIBILITY, EditorArea, EditorTabLayout, EditorTabs, EventBusService, GeneLayout, PanelArea, PrimarySidebar, SecondarySidebar, SettingsDialog, StatusBar, activate, deactivate, openFileTitle, setEditorConfig, useEventBus, useGlobalSettings, useLayoutState, usePanelDragDrop, usePanelKeyboardShortcuts, useSharedLayoutState };
//# sourceMappingURL=index.js.map
