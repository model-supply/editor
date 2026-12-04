const { ref, computed, toRaw, shallowRef, triggerRef, watch, onBeforeUnmount, reactive, onMounted, nextTick, provide, inject, markRaw } = __tsm__.require('vue');
const { serviceId, injectAll, activate: activate$1, deactivate: deactivate$1, component } = __tsm__.require('@eclipse-daanse/tsm');
const { BasicResourceSet, Resource, XMIResourceFactory, URI, XMIResource, EContentAdapter, EResourceSetImpl, EcoreUtil, NotificationType, getEcorePackage } = __tsm__.require('@emfts/core');
const { defineComponent, openBlock, createElementBlock, normalizeClass, createElementVNode, createCommentVNode, Fragment, renderList, unref, normalizeStyle, createStaticVNode, withModifiers, toDisplayString, createBlock, withKeys, createTextVNode, createVNode, isRef, withCtx, withDirectives, vModelText, resolveDirective, Transition, mergeProps, resolveDynamicComponent, createSlots } = __tsm__.require('vue');
const { Dialog, InputText, Button, Checkbox, Tree, ContextMenu, Menu, Dropdown, InputNumber, DataTable, Column } = __tsm__.require('primevue');

const EDITOR_ART = serviceId("gene.editor.art");

const METAMODEL_SOURCES = serviceId("gene.metamodel.sources");
serviceId("gene.workspace.sections");
serviceId("gene.resolver.kinds");
serviceId("gene.filesystem.providers");
serviceId("gene.workspace.instanceTemplates");
serviceId("gene.workspace.panels");
serviceId("gene.workspace.fileTags");
serviceId("gene.workspace.newResource");

const PROJECT_METAMODELS = serviceId("gene.workspace.metamodels");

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
function getClassIconInfo(eClass) {
  const cssClass = getIconForClass(eClass);
  const dataUrl = resolveCustomIconDataUrl(cssClass);
  return dataUrl ? { iconDataUrl: dataUrl } : { iconClass: cssClass };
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
  const origins = ref(/* @__PURE__ */ new Map());
  function setOrigin(uri, referrer) {
    const next = new Map(origins.value);
    next.set(uri, referrer);
    origins.value = next;
  }
  function setOrigins(all) {
    origins.value = new Map(all);
  }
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
        ...origins.value.has(uri) ? { loadedBecauseOf: origins.value.get(uri) } : {},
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
    origins.value = /* @__PURE__ */ new Map();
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
    origins,
    setOrigin,
    setOrigins,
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
  const found = /* @__PURE__ */ new Map();
  let referrer = "";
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
            if (!found.has(base)) found.set(base, referrer);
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
    referrer = toRaw(r).getURI?.()?.toString?.() || "";
    for (const root of toRaw(r).getContents()) visit(root);
  }
  return found;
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
      const uris = [...collectUnresolvedResourceUris(state)].filter(([u]) => !attempted.has(u));
      if (uris.length === 0) break;
      let progressed = false;
      for (const [uri, referrer] of uris) {
        attempted.add(uri);
        try {
          const content = await _instanceFileReader(uri);
          if (content != null) {
            await loadInstancesFromXMI(content, uri, state);
            state.instance.setOrigin(uri, referrer);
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

const dokumente = /* @__PURE__ */ new Map();
const dokumenteVersion = ref(0);
function alleInstanzDokumente() {
  void dokumenteVersion.value;
  return dokumente;
}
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
function follow$1(tabId, dokument) {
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
  for (const [tabId, dokument] of dokumente) follow$1(tabId, dokument);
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
    dokumenteVersion.value++;
    follow$1(tabId, dokument);
  }
  return dokument;
}
const WORKSPACE_DOCUMENT_ID = "workspace";
function workspaceDokument() {
  return instanzTabDokument(WORKSPACE_DOCUMENT_ID);
}
let workspaceFile = null;
function setWorkspaceFile(path) {
  workspaceFile = path;
}
function getWorkspaceFile() {
  return workspaceFile;
}
const mirrors = /* @__PURE__ */ new Map();
function mirrorWorkspace(tabId) {
  const ws = workspaceDokument();
  const dokument = instanzTabDokument(tabId);
  if (!mirrors.has(tabId)) {
    mirrors.set(tabId, watch(
      () => [...ws.resources.value],
      (list) => {
        dokument.instance.setResources(list.map((r) => toRaw(r)));
        dokument.instance.triggerUpdate();
      },
      { immediate: true, flush: "sync" }
    ));
  }
  return true;
}
function isWorkspaceView(tabId) {
  return !!workspaceFile && tabId !== WORKSPACE_DOCUMENT_ID && pathOf$1(tabId) === workspaceFile;
}
const uriOf$1 = (r) => String(toRaw(r).getURI?.()?.toString?.() ?? "");
function heldResource(filePath) {
  for (const d of dokumente.values()) {
    const found = d.resources.value.find((r) => uriOf$1(r) === filePath);
    if (found) return toRaw(found);
  }
  return null;
}
function sharesModel(tabId) {
  const editor = viewScopeOf(tabId);
  return editor === "cwm" || editor.startsWith("cwm-");
}
function pathOf$1(tabId) {
  return tabId.slice(tabId.indexOf(":") + 1);
}
function geteiltesModellUebernehmen(tabId) {
  if (isWorkspaceView(tabId)) return mirrorWorkspace(tabId);
  const path = pathOf$1(tabId);
  if (!sharesModel(tabId)) return takeFromWorkspace(tabId, path);
  const own = dokumente.get(tabId);
  if (own?.resources.value.length) return true;
  for (const [id, other] of dokumente) {
    if (id === tabId || !sharesModel(id) || pathOf$1(id) !== path || !other.resources.value.length) continue;
    const dokument = instanzTabDokument(tabId);
    dokument.instance.setResources(other.resources.value.map((r) => toRaw(r)));
    dokument.instance.setOrigins(other.instance.origins.value);
    const active = other.activeResource.value;
    if (active) dokument.instance.setActiveResource(toRaw(active));
    dokument.instance.triggerUpdate();
    return true;
  }
  return takeFromWorkspace(tabId, path);
}
function takeFromWorkspace(tabId, path) {
  if (tabId === WORKSPACE_DOCUMENT_ID) return false;
  const own = dokumente.get(tabId);
  if (own?.resources.value.length) return false;
  const found = dokumente.get(WORKSPACE_DOCUMENT_ID)?.resources.value.find((r) => uriOf$1(r) === path);
  if (!found) return false;
  const dokument = instanzTabDokument(tabId);
  dokument.instance.setResources([toRaw(found)]);
  dokument.instance.setActiveResource(toRaw(found));
  dokument.instance.triggerUpdate();
  return true;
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
  mirrors.get(tabId)?.();
  mirrors.delete(tabId);
  unfollow(tabId);
  dokumente.get(tabId)?.instance.clearResources();
  if (dokumente.delete(tabId)) dokumenteVersion.value++;
}
function refersTo(from, to) {
  const target = toRaw(to);
  const targetUri = String(target.getURI?.() ?? "");
  const targetFile = targetUri.split("/").pop() ?? "";
  for (const root of toRaw(from).getContents()) {
    for (const obj of [root, ...root.eAllContents?.() ?? []]) {
      for (const ref2 of obj.eCrossReferences?.() ?? []) {
        const raw = toRaw(ref2);
        if (raw.eIsProxy?.()) {
          const file = String(raw.eProxyURI?.() ?? "").split("#")[0];
          if (file && (file === targetUri || file.split("/").pop() === targetFile)) return true;
        } else if (raw.eResource?.() === target) return true;
      }
    }
  }
  return false;
}
function instanzTabUngesichertReferenziert(tabId) {
  const dokument = dokumente.get(tabId);
  if (!dokument) return [];
  const others = [];
  for (const [id, d] of dokumente) {
    if (id === tabId) continue;
    for (const r of d.resources.value) others.push(toRaw(r));
  }
  return dokument.resources.value.map((r) => toRaw(r)).filter((r) => !!r.isModified?.()).filter((r) => !others.includes(r)).filter((r) => others.some((o) => refersTo(o, r)));
}
function offeneInstanzTabIds() {
  return [...dokumente.keys()];
}

function isModelFile(uri) {
  return !!uri && !/^[a-z][a-z0-9+.-]*:/i.test(uri) && !/\.ecore$/i.test(uri);
}
const uriOf = (r) => String(toRaw(r).getURI?.() ?? "");
function unresolvedCount(resource) {
  let count = 0;
  try {
    for (const root of toRaw(resource).getContents()) {
      for (const obj of [root, ...root.eAllContents?.() ?? []]) {
        for (const ref2 of obj.eCrossReferences?.() ?? []) if (toRaw(ref2).eIsProxy?.()) count++;
      }
    }
  } catch {
  }
  return count;
}
function computeFileStates(inSet, documents, unresolved = unresolvedCount) {
  const out = /* @__PURE__ */ new Map();
  for (const resource of inSet) {
    const uri = uriOf(resource);
    if (!isModelFile(uri) || out.has(uri)) continue;
    const raw = toRaw(resource);
    const holders = documents.filter((d) => d.resources.some((r) => toRaw(r) === raw));
    const own = holders.filter((d) => !d.origins.has(uri));
    const openIn = [...new Set(own.map((d) => d.editor))];
    const state = own.length > 0 ? "open" : holders.length > 0 ? "along" : "orphan";
    out.set(uri, {
      state,
      openIn,
      ...state === "along" ? { referrer: holders[0].origins.get(uri) } : {},
      unresolved: unresolved(resource)
    });
  }
  return out;
}
function editorOf(tabId) {
  const colon = tabId.indexOf(":");
  return colon > 0 ? tabId.slice(0, colon) : "instance";
}
const setVersion = ref(0);
function currentStates() {
  const documents = [];
  for (const [tabId, d] of alleInstanzDokumente()) {
    void d.instance.version.value;
    documents.push({ editor: editorOf(tabId), resources: d.resources.value, origins: d.instance.origins.value });
  }
  const inSet = [...getSharedResourceSet().getResources() ?? []];
  return computeFileStates(inSet, documents);
}
const fileStates = computed(() => {
  void setVersion.value;
  return currentStates();
});
function removeFromResourceSet(path) {
  if (currentStates().get(path)?.state !== "orphan") return;
  const resources = getSharedResourceSet().getResources();
  const found = [...resources].find((r) => uriOf(r) === path);
  if (!found) return;
  try {
    if (typeof resources.remove === "function") resources.remove(found);
  } catch {
  }
  setVersion.value++;
}
function summaryOf(states) {
  let open = 0, along = 0, orphan = 0, notFound = 0;
  for (const s of states.values()) {
    if (s.state === "open") open++;
    else if (s.state === "along") along++;
    else orphan++;
    notFound += s.unresolved;
  }
  const parts = [`${open} offen`];
  if (along) parts.push(`${along} mitgeladen`);
  if (orphan) parts.push(`${orphan} ohne Tab`);
  return { text: `ResourceSet: ${parts.join(" · ")}`, notFound };
}
let problemsOpener = () => {
};
function setProblemsOpener(open) {
  problemsOpener = open ?? (() => {
  });
}
function showProblems() {
  problemsOpener();
}
let metamodelOrigin = () => "";
function setMetamodelOriginLookup(lookup) {
  metamodelOrigin = lookup ?? (() => "");
}
function metamodelRows(inSet, originOf = metamodelOrigin) {
  const rows = [];
  const seen = /* @__PURE__ */ new Set();
  for (const resource of inSet) {
    if (isModelFile(uriOf(resource))) continue;
    let root;
    try {
      root = toRaw(resource).getContents()?.get?.(0) ?? [...toRaw(resource).getContents()][0];
    } catch {
      continue;
    }
    const nsURI = root?.getNsURI?.();
    if (!nsURI || seen.has(nsURI)) continue;
    seen.add(nsURI);
    rows.push({ name: root.getName?.() ?? "", nsURI, origin: originOf(nsURI), pkg: root });
  }
  return rows.sort((a, b) => a.name.localeCompare(b.name));
}
function currentMetamodelRows() {
  return metamodelRows([...getSharedResourceSet().getResources() ?? []]);
}
let catalogReader = async () => [];
function setMetamodelCatalogReader(read) {
  catalogReader = read ?? (async () => []);
}
function readMetamodelCatalogs() {
  return catalogReader();
}
function packageChoices(root) {
  const out = [];
  const visit = (pkg, path) => {
    const label = path ? `${path} / ${pkg.getName?.() ?? ""}` : pkg.getName?.() ?? "";
    out.push({ pkg, label, classifiers: [...pkg.getEClassifiers?.() ?? []].length });
    for (const sub of pkg.getESubpackages?.() ?? []) visit(sub, label);
  };
  visit(toRaw(root), "");
  return out;
}
function firstDrawable(choices) {
  return choices.find((c) => c.classifiers > 0) ?? choices[0] ?? null;
}
async function packageToLookAt(text, nsURI) {
  const rs = new EResourceSetImpl();
  const resource = new XMIResource(URI.createURI(nsURI));
  resource.setResourceSet(rs);
  rs.getResources().push(resource);
  await resource.loadFromString(text);
  const root = resource.getContents()?.[0] ?? resource.getContents()?.get?.(0);
  return root?.getNsURI ? root : null;
}

function sf(o, name) {
  const f = o.eClass().getEStructuralFeature(name);
  if (!f) throw new Error(`No feature "${name}" on ${o.eClass().getName()}`);
  return f;
}
function get(o, name) {
  return o.eGet(sf(o, name));
}
function elist(o, name) {
  return get(o, name);
}
function items(o, name) {
  return elist(o, name).toArray();
}

function wrap(o) {
  return new Proxy(o, {
    get(target, prop) {
      if (typeof prop !== "string") return target[prop];
      if (prop in target) return target[prop];
      const f = target.eClass?.()?.getEStructuralFeature?.(prop);
      return f ? target.eGet(f) : void 0;
    }
  });
}
function truthy$1(v) {
  return v === true || v === "true" || typeof v === "number" && v !== 0;
}
function readOperand(token, ctx) {
  const t = token.trim();
  if (t.startsWith("self.")) {
    let cur = ctx;
    for (const seg of t.slice(5).split(".")) {
      const f = cur?.eClass?.()?.getEStructuralFeature?.(seg);
      cur = f ? cur.eGet(f) : void 0;
    }
    return cur;
  }
  if (t === "true") return true;
  if (t === "false") return false;
  if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
  if (t.startsWith("'") && t.endsWith("'") || t.startsWith('"') && t.endsWith('"')) {
    return t.slice(1, -1);
  }
  return t;
}
function evalOclSubset(body, ctx) {
  const b = body.trim();
  if (/\bor\b/.test(b)) return b.split(/\bor\b/).some((p) => evalOclSubset(p, ctx));
  if (/\band\b/.test(b)) return b.split(/\band\b/).every((p) => evalOclSubset(p, ctx));
  let t = b;
  let negate = false;
  if (t.toLowerCase().startsWith("not ")) {
    negate = true;
    t = t.slice(4).trim();
  }
  const m = t.match(/^(.*?)\s*(=|<>)\s*(.*)$/);
  let result;
  if (m) {
    const eq = String(readOperand(m[1], ctx)) === String(readOperand(m[3], ctx));
    result = m[2] === "=" ? eq : !eq;
  } else {
    result = truthy$1(readOperand(t, ctx));
  }
  return negate ? !result : result;
}
function list$1(v) {
  if (v == null) return [];
  if (Array.isArray(v)) return v;
  const anyV = v;
  return typeof anyV.toArray === "function" ? anyV.toArray() : [v];
}
function getFeature(o, name) {
  const f = o?.eClass?.()?.getEStructuralFeature?.(name);
  if (!f) return void 0;
  const v = o.eGet(f);
  return f.isMany?.() ? list$1(v) : v;
}
const HELPERS = {
  get: getFeature,
  all: (o, name) => list$1(getFeature(o, name)),
  cls: (o) => String(o?.eClass?.()?.getName?.() ?? ""),
  isA: (o, name) => {
    const c = o?.eClass?.();
    if (!c) return false;
    if (c.getName?.() === name) return true;
    return list$1(c.getEAllSuperTypes?.()).some((s) => s.getName?.() === name);
  },
  literal: (v) => v == null ? "" : String(v.getLiteral?.() ?? v.getName?.() ?? v)
};
function runJs(body, ctx) {
  const fn = new Function("self", "it", "get", "all", "cls", "isA", "literal", `"use strict"; return (${body});`);
  return fn(wrap(ctx), ctx, HELPERS.get, HELPERS.all, HELPERS.cls, HELPERS.isA, HELPERS.literal);
}
function evaluateBoolean(expr, ctx) {
  if (!expr || !expr.body) return true;
  const lang = (expr.language || "JS").toUpperCase();
  try {
    if (lang === "JS") {
      return Boolean(runJs(expr.body, ctx));
    }
    if (lang === "OCL") {
      return evalOclSubset(expr.body, ctx);
    }
    return true;
  } catch {
    return true;
  }
}

function list(v) {
  if (v == null) return [];
  if (Array.isArray(v)) return v;
  const anyV = v;
  return typeof anyV.toArray === "function" ? anyV.toArray() : [v];
}
function feature(o, name) {
  return o.eClass().getEStructuralFeature(name);
}
function refOf(o, name) {
  if (!o) return null;
  const f = feature(o, name);
  const v = f ? o.eGet(f) : null;
  if (v && typeof v.eIsProxy === "function" && v.eIsProxy()) {
    try {
      return o.eResource?.()?.getResourceSet?.()?.getEObject?.(v.eProxyURI(), true) ?? v;
    } catch {
      return v;
    }
  }
  return v ?? null;
}
function attrOf(o, name) {
  if (!o) return "";
  const f = feature(o, name);
  const v = f ? o.eGet(f) : null;
  return v == null ? "" : String(v);
}
function boolOf(o, name) {
  if (!o) return false;
  const f = feature(o, name);
  const v = f ? o.eGet(f) : false;
  return v === true || v === "true";
}
function childrenOf(o, name) {
  if (!o) return [];
  const f = feature(o, name);
  return f ? list(o.eGet(f)) : [];
}
function childOf(o, name) {
  if (!o) return null;
  const f = feature(o, name);
  return f ? o.eGet(f) ?? null : null;
}
function sameFeature(a, b) {
  if (a === b) return true;
  if (!a || !b) return false;
  return a.getName?.() === b.getName?.() && a.getEContainingClass?.()?.getName?.() === b.getEContainingClass?.()?.getName?.();
}
function isInstance(o, cls) {
  if (!cls) return true;
  const name = cls.getName?.();
  const ns = cls.getEPackage?.()?.getNsURI?.();
  const matches = (c2) => c2?.getName?.() === name && (!ns || c2?.getEPackage?.()?.getNsURI?.() === ns);
  const c = o.eClass();
  return matches(c) || list(c.getEAllSuperTypes?.()).some(matches);
}
function modelFeature(o, defFeature) {
  if (!defFeature) return null;
  const own = o.eClass().getEStructuralFeature(defFeature.getName?.());
  return own && sameFeature(own, defFeature) ? own : own ?? null;
}
function inverseIndex(defFeature, ctx) {
  const key = `${defFeature.getEContainingClass?.()?.getName?.()}.${defFeature.getName?.()}`;
  let index = ctx.inverse.get(key);
  if (index) return index;
  index = /* @__PURE__ */ new Map();
  for (const o of ctx.scope()) {
    const f = modelFeature(o, defFeature);
    if (!f || !sameFeature(f, defFeature)) continue;
    for (const t of list(o.eGet(f))) {
      const arr = index.get(t) ?? [];
      arr.push(o);
      index.set(t, arr);
    }
  }
  ctx.inverse.set(key, index);
  return index;
}
function runQuery(query, start, ctx) {
  if (!query) return [start];
  let current = [start];
  for (const step of childrenOf(query, "steps")) {
    const f = refOf(step, "feature");
    const filter = refOf(step, "filterClass");
    const next = [];
    const where = childOf(step, "where");
    const index = attrOf(step, "index").trim();
    for (const o of current) {
      let found;
      const ancestor = attrOf(step, "ancestor").toLowerCase();
      if (ancestor) {
        const all = [];
        for (let p = o.eContainer?.(); p; p = p.eContainer?.()) if (isInstance(p, filter)) all.push(p);
        found = all.length ? [ancestor === "outermost" ? all[all.length - 1] : all[0]] : [];
      } else if (boolOf(step, "container")) found = o.eContainer?.() ? [o.eContainer()] : [];
      else if (boolOf(step, "siblings")) {
        const parent = o.eContainer?.();
        const cf = o.eContainingFeature?.();
        found = parent && cf ? list(parent.eGet(cf)).filter((x) => x !== o) : [];
      } else if (!f) found = [o];
      else if (boolOf(step, "inverse")) found = inverseIndex(f, ctx).get(o) ?? [];
      else {
        const mf = modelFeature(o, f);
        found = mf ? list(o.eGet(mf)) : [];
      }
      found = found.filter((x) => x && isInstance(x, filter) && (!where || evalCondition(where, x, ctx)));
      if (index) {
        const i = index === "last" ? found.length - 1 : Number(index);
        found = Number.isInteger(i) && i >= 0 && i < found.length ? [found[i]] : [];
      }
      for (const x of found) if (!next.includes(x)) next.push(x);
    }
    current = next;
  }
  for (const u of childrenOf(query, "union")) {
    for (const x of runQuery(u, start, ctx)) if (!current.includes(x)) current.push(x);
  }
  return current;
}
function literalText(v) {
  if (v == null) return "";
  if (typeof v === "object") {
    const o = v;
    if (typeof o.getLiteral === "function") return String(o.getLiteral());
    if (typeof o.eClass === "function") {
      const nf = o.eClass().getEStructuralFeature("name");
      return nf ? String(o.eGet(nf) ?? "") : "";
    }
  }
  return String(v);
}
function evalCondition(cond, obj, ctx) {
  if (!cond) return true;
  const kind = attrOf(cond, "kind").toUpperCase() || "EXISTS";
  switch (kind) {
    case "SWITCH": {
      const value = ctx.settings.get(attrOf(cond, "switch")) ?? "";
      const wanted = attrOf(cond, "value").split(",").map((v) => v.trim()).filter(Boolean);
      return wanted.length === 0 ? value === "true" : wanted.includes(value);
    }
    case "NOT":
      return !childrenOf(cond, "operands").every((c) => evalCondition(c, obj, ctx));
    case "AND":
      return childrenOf(cond, "operands").every((c) => evalCondition(c, obj, ctx));
    case "OR":
      return childrenOf(cond, "operands").some((c) => evalCondition(c, obj, ctx));
    case "EXPRESSION": {
      const e = childOf(cond, "expression");
      return e ? evaluateBoolean({ language: attrOf(e, "language"), body: attrOf(e, "body") }, obj) : true;
    }
    case "EXISTS":
      return runQuery(childOf(cond, "query"), obj, ctx).length > 0;
    case "SET":
    case "EQUALS": {
      const f = refOf(cond, "feature");
      const targets = runQuery(childOf(cond, "query"), obj, ctx);
      return targets.some((t) => {
        const mf = modelFeature(t, f);
        if (!mf) return false;
        if (kind === "SET") return typeof t.eIsSet === "function" ? t.eIsSet(mf) : t.eGet(mf) != null;
        return literalText(t.eGet(mf)) === attrOf(cond, "value");
      });
    }
    default:
      return true;
  }
}
function multiplicityText(o) {
  const m = childOf(o, "multiplicity");
  const range = m ? childrenOf(m, "range")[0] ?? null : null;
  const src = range ?? o;
  const lowF = feature(src, range ? "lower" : "lowerBound");
  const upF = feature(src, range ? "upper" : "upperBound");
  if (!lowF && !upF) return "";
  const isSet = (f) => f && (typeof src.eIsSet !== "function" || src.eIsSet(f));
  if (!isSet(lowF) && !isSet(upF)) return "";
  const lo = isSet(lowF) ? Number(src.eGet(lowF)) : 0;
  const up = isSet(upF) ? Number(src.eGet(upF)) : -1;
  const upText = up < 0 ? "*" : String(up);
  return String(lo) === upText ? upText : `${lo}..${upText}`;
}
function readValue(value, obj, ctx) {
  if (!value) return "";
  if (!evalCondition(childOf(value, "when"), obj, ctx)) return "";
  const fixed = attrOf(value, "text");
  const parts = childrenOf(value, "parts");
  let text;
  if (fixed) {
    text = fixed;
  } else if (parts.length) {
    const sepF = feature(value, "separator");
    const sep = sepF && value.eIsSet?.(sepF) ? attrOf(value, "separator") : " ";
    text = parts.map((p) => readValue(p, obj, ctx)).filter(Boolean).join(sep);
  } else {
    const targets = runQuery(childOf(value, "query"), obj, ctx);
    const f = refOf(value, "feature");
    const map = childrenOf(value, "literalMap");
    const texts = targets.map((t) => {
      if (boolOf(value, "multiplicity")) return multiplicityText(t);
      const raw = f ? t.eGet(modelFeature(t, f) ?? f) : t;
      const lit = literalText(raw);
      const mapped = map.find((m) => attrOf(m, "literal") === lit);
      return mapped ? attrOf(mapped, "text") : lit;
    }).filter(Boolean);
    text = texts.join(", ");
  }
  if (!text) text = attrOf(value, "fallback");
  if (!text) return "";
  if (boolOf(value, "upperCase")) text = text.toUpperCase();
  return `${attrOf(value, "prefix")}${text}${attrOf(value, "suffix")}`;
}
function settingsOf(model, presetName) {
  const settings = /* @__PURE__ */ new Map();
  for (const sw of childrenOf(model, "switches")) settings.set(attrOf(sw, "name"), attrOf(sw, "defaultValue"));
  const presets = childrenOf(model, "presets");
  const preset = presets.find((p) => attrOf(p, "name") === presetName) ?? presets[0];
  for (const s of childrenOf(preset, "settings")) settings.set(attrOf(s, "switch"), attrOf(s, "value"));
  return settings;
}
function createContext(model, root, presetName, focus) {
  let scope = null;
  const focusAncestors = /* @__PURE__ */ new Set();
  for (const f of []) for (let p = f.eContainer?.(); p; p = p.eContainer?.()) focusAncestors.add(p);
  return {
    settings: settingsOf(model, presetName),
    inverse: /* @__PURE__ */ new Map(),
    focus: null,
    focusAncestors,
    note: childOf(model, "noteValue"),
    scope: () => {
      if (scope) return scope;
      const out = [];
      const res = root.eResource?.();
      const resources = list(res?.getResourceSet?.()?.getResources?.());
      const roots = (resources.length ? resources : res ? [res] : []).flatMap((r) => list(r.getContents?.()));
      const walk = (o) => {
        out.push(o);
        for (const c of list(o.eContents?.())) walk(c);
      };
      (roots.length ? roots : [root]).forEach(walk);
      scope = out;
      return out;
    }
  };
}

const HEADER_H = 34;
const ROW_H = 20;
const SUBROW_H = 16;
const TITLE_H = 16;
const MIN_NODE_W = 160;
function nodeId(o) {
  const res = o.eResource?.();
  if (res?.getURIFragment) {
    try {
      const frag = res.getURIFragment(o);
      if (frag) return frag;
    } catch {
    }
  }
  const uri = EcoreUtil.getURI(o)?.toString();
  if (uri) return uri;
  const parts = [];
  for (let cur = o; cur && typeof cur.eClass === "function"; cur = cur.eContainer?.()) {
    const nf = cur.eClass().getEStructuralFeature("name");
    const nm = nf ? cur.eGet(nf) : null;
    parts.unshift(nm != null && nm !== "" ? String(nm) : "_");
  }
  return parts.join("/");
}
function truthy(v) {
  return v === true || v === "true" || typeof v === "number" && v !== 0;
}
function deproxy(o, ctx) {
  if (!o) return void 0;
  return typeof o.eIsProxy === "function" && o.eIsProxy() ? EcoreUtil.resolve(o, ctx) : o;
}
function featureOf(mappingObj, name) {
  return deproxy(get(mappingObj, name), mappingObj);
}
function pathOf(mappingObj, name) {
  return items(mappingObj, name).map((r) => deproxy(r, mappingObj)).filter(Boolean);
}
function readScalar(obj, feature) {
  if (!feature) return "";
  let v;
  try {
    v = obj.eGet(feature);
  } catch {
    return "";
  }
  if (v == null) return "";
  if (typeof v.eClass === "function") {
    const ref = deproxy(v, obj);
    if (!ref) return "";
    if (typeof ref.eIsProxy === "function" && ref.eIsProxy()) {
      try {
        const uri = EcoreUtil.getURI(ref)?.toString() ?? "";
        const frag = uri.includes("#//") ? uri.split("#//").pop() : uri;
        return frag.split("/").pop() ?? "";
      } catch {
        return "?";
      }
    }
    try {
      const nf = ref.eClass().getEStructuralFeature("name");
      return nf ? String(ref.eGet(nf) ?? "") : "";
    } catch {
      return "";
    }
  }
  return String(v);
}
function follow(start, path) {
  let current = [start];
  for (const ref of path) {
    current = current.flatMap((o) => {
      let v;
      try {
        v = o.eGet(ref);
      } catch {
        return [];
      }
      if (v == null) return [];
      const arr = Array.isArray(v) ? v : typeof v.toArray === "function" ? v.toArray() : [v];
      return arr.map((x) => deproxy(x, o)).filter(Boolean);
    });
  }
  return current;
}
function nodeFor(obj, index, portNodeMap) {
  if (!obj) return null;
  const id = nodeId(obj);
  if (index.has(id)) return id;
  const suffix = `__port__${id}`;
  for (const [pid, node] of portNodeMap) if (pid.endsWith(suffix)) return node;
  return nodeContaining(obj, index);
}
function nodeContaining(obj, index) {
  let cur = obj;
  while (cur && typeof cur.eClass === "function") {
    const id = nodeId(cur);
    if (index.has(id)) return id;
    cur = cur.eContainer?.();
  }
  return null;
}
function multiplicityOf(r, lowerF, upperF) {
  if (!lowerF && !upperF) return "";
  return formatMultiplicity(lowerF ? r.eGet(lowerF) : null, upperF ? r.eGet(upperF) : null);
}
function attrText(o, name) {
  const f = o.eClass().getEStructuralFeature(name);
  const v = f ? o.eGet(f) : null;
  return v == null ? "" : String(v);
}
function child(o, name) {
  const f = o.eClass().getEStructuralFeature(name);
  return f ? o.eGet(f) ?? null : null;
}
function kids(o, name) {
  const f = o.eClass().getEStructuralFeature(name);
  const v = f ? o.eGet(f) : null;
  return v && typeof v.toArray === "function" ? v.toArray() : [];
}
function applies(el, obj, ctx) {
  if (!ctx) return true;
  return evalCondition(child(el, "when"), obj, ctx);
}
const EMPTY_CTX = { settings: /* @__PURE__ */ new Map(), inverse: /* @__PURE__ */ new Map(), scope: () => [] };
function resolveNodeView(obj, mapping, ctx) {
  const c = ctx ?? EMPTY_CTX;
  const title = readScalar(obj, featureOf(mapping, "labelFeature"));
  const headerBadges = kids(mapping, "headerBadges").filter((b) => applies(b, obj, ctx)).filter((b) => {
    const wf = featureOf(b, "whenFeature");
    return !wf || truthy(readScalar(obj, wf));
  }).map((b) => ({ icon: String(get(b, "icon") ?? ""), color: attrText(b, "color") }));
  const italicWhen = child(mapping, "italicWhen");
  const italic = italicWhen ? evalCondition(italicWhen, obj, c) : false;
  const stereotype = String(get(mapping, "stereotype") ?? "");
  const subtitle = readScalar(obj, featureOf(mapping, "subtitleFeature"));
  const icon = String(get(mapping, "icon") ?? "");
  const compartments = [];
  let pendingTitle = "";
  for (const comp of items(mapping, "compartments")) {
    if (!applies(comp, obj, ctx)) continue;
    const color = attrText(comp, "color");
    const rowsFrom = child(comp, "rowsFrom");
    const labelValue = child(comp, "label");
    const detailValue = child(comp, "detail");
    const rowWhen = child(comp, "rowWhen");
    const icons = kids(comp, "icons");
    const links = child(comp, "links");
    const labelFeature = featureOf(comp, "labelFeature");
    const detailFeature = featureOf(comp, "detailFeature");
    const lowerF = featureOf(comp, "lowerBoundFeature");
    const upperF = featureOf(comp, "upperBoundFeature");
    const subFromPath = pathOf(comp, "subFrom");
    const subLabelF = featureOf(comp, "subLabelFeature");
    const subDetailF = featureOf(comp, "subDetailFeature");
    const separator = truthy(get(comp, "separator"));
    const title2 = String(get(comp, "title") ?? "");
    const badges = items(comp, "badges");
    const keyF = featureOf(comp, "keyFeature");
    const markerF = featureOf(comp, "markerFeature");
    const rowCond = get(comp, "rowCondition");
    const rowSC = deproxy(get(comp, "sourceClass"), comp);
    const rowSCName = rowSC ? String(get(rowSC, "name") ?? "") : "";
    const callable = subFromPath.length > 0 || !!child(comp, "subRowsFrom");
    const rowObjects = rowsFrom ? runQuery(rowsFrom, obj, c) : follow(obj, pathOf(comp, "from"));
    const rows = rowObjects.filter((r) => !rowSCName || r.eClass().getName() === rowSCName).filter((r) => !rowWhen || evalCondition(rowWhen, r, c)).filter(
      (r) => !rowCond || evaluateBoolean(
        { language: String(get(rowCond, "language") ?? ""), body: String(get(rowCond, "body") ?? "") },
        r
      )
    ).map((r) => {
      const base = labelValue ? readValue(labelValue, r, c) : readScalar(r, labelFeature);
      const shownIcons = icons.filter((i) => evalCondition(child(i, "when"), r, c));
      const iconKinds = shownIcons.map((i) => attrText(i, "kind").toUpperCase());
      const subRowsQuery = child(comp, "subRowsFrom");
      const subObjects = subRowsQuery ? runQuery(subRowsQuery, r, c) : callable ? follow(r, subFromPath) : [];
      const subRows = subObjects.length || callable ? subObjects.map((sr) => ({
        label: child(comp, "subLabel") ? readValue(child(comp, "subLabel"), sr, c) : readScalar(sr, subLabelF),
        detail: child(comp, "subDetail") ? readValue(child(comp, "subDetail"), sr, c) : readScalar(sr, subDetailF),
        multiplicity: multiplicityOf(sr, lowerF, upperF)
      })) : [];
      return {
        label: clip(callable ? `${base}(${subRows.length ? "…" : ""})` : base),
        detail: clip(detailValue ? readValue(detailValue, r, c) : readScalar(r, detailFeature)),
        multiplicity: child(comp, "multiplicityValue") ? readValue(child(comp, "multiplicityValue"), r, c) : multiplicityOf(r, lowerF, upperF),
        badges: badges.filter((b) => badgeShows(b, r, c)).map((b) => String(get(b, "icon"))),
        badgeColors: badges.filter((b) => badgeShows(b, r, c)).map((b) => attrText(b, "color")),
        glyphs: shownIcons.filter((i) => attrText(i, "glyph")).map((i) => ({ glyph: attrText(i, "glyph"), color: attrText(i, "color") })),
        subRows,
        op: callable,
        key: iconKinds.includes("PRIMARY_KEY") || (keyF ? truthy(readScalar(r, keyF)) : false),
        fk: iconKinds.includes("FOREIGN_KEY"),
        color,
        links: links ? runQuery(links, r, c).filter((x) => x !== r).map((x) => nodeId(x)) : [],
        marker: markerF ? truthy(readScalar(r, markerF)) ? "diamond" : "arrow" : "",
        // A row showing the node's own object (a reference name, a text) is told apart by its label:
        // an edge may start at it (sourceRow), and it brackets with nothing
        rowObjId: r === obj ? `${nodeId(obj)}::${base}` : nodeId(r),
        note: r === obj ? "" : readValue(c.note, r, c)
      };
    }).filter((row) => !ctx?.hiddenRows?.has(row.rowObjId));
    if (!rows.length) {
      if (title2 && !compartments.length) pendingTitle ||= title2;
      continue;
    }
    compartments.push({ separator, title: title2 || pendingTitle, rows, color });
    pendingTitle = "";
  }
  return { title, stereotype, subtitle, icon, compartments, headerBadges, italic };
}
function badgeShows(b, r, c) {
  const wf = featureOf(b, "whenFeature");
  if (wf && !truthy(readScalar(r, wf))) return false;
  return evalCondition(child(b, "when"), r, c);
}
const ROW_TEXT_MAX = 50;
function clip(text) {
  return text && text.length > ROW_TEXT_MAX ? `${text.slice(0, ROW_TEXT_MAX - 1).trimEnd()}…` : text;
}
function textWidth(text, fontSize, mono = false) {
  if (!text) return 0;
  const avgChar = mono ? fontSize * 0.62 : fontSize * 0.6;
  return text.length * avgChar;
}
function computeNodeWidth(view) {
  const titleW = textWidth(view.title, 13) + (view.icon ? 28 : 10) + 10;
  const subtitleW = view.subtitle ? textWidth(view.subtitle, 9, true) + (view.icon ? 28 : 10) + 10 : 0;
  const rowsAll = view.compartments.flatMap((c) => c.rows);
  const maxBadges = Math.max(0, ...rowsAll.map((r) => r.badges.length));
  const anyKey = rowsAll.some((r) => r.key || r.fk);
  const anyOp = rowsAll.some((r) => r.op);
  const maxGlyphs = Math.max(0, ...rowsAll.map((r) => r.glyphs.length));
  const anyMarker = rowsAll.some((r) => r.marker);
  const anyMult = rowsAll.some((r) => r.multiplicity);
  const padLeft = (anyKey ? 26 : anyOp ? 22 : maxGlyphs ? 8 : 12) + maxGlyphs * 12;
  const right = maxBadges * 13 + (maxBadges ? 4 : 0) + (anyMarker ? 14 : 0) + (anyMult ? 34 : 0) + 10;
  let maxRow = 0;
  for (const r of rowsAll) {
    const rowW = padLeft + textWidth(r.label, 11) + 16 + textWidth(r.detail, 10, true) + right;
    if (rowW > maxRow) maxRow = rowW;
    for (const sr of r.subRows) {
      const subW = 26 + textWidth(sr.label, 10) + 12 + textWidth(sr.detail, 9, true) + right;
      if (subW > maxRow) maxRow = subW;
    }
  }
  const headerBadgesW = view.headerBadges.reduce((w, b) => w + Math.max(22, b.icon.length * 6 + 12) + 4, 0);
  return Math.max(MIN_NODE_W, titleW + headerBadgesW, subtitleW, maxRow);
}
function layoutNode(view) {
  const items2 = [];
  let y = 0;
  for (const comp of view.compartments) {
    if (comp.title) {
      items2.push({ type: "title", y, h: TITLE_H, title: comp.title, sep: comp.separator, color: comp.color });
      y += TITLE_H;
    }
    comp.rows.forEach((r, ri) => {
      items2.push({ type: "row", y, h: ROW_H, row: r, sep: !comp.title && comp.separator && ri === 0 });
      y += ROW_H;
      r.subRows.forEach((sr) => {
        items2.push({ type: "subrow", y, h: SUBROW_H, sub: sr });
        y += SUBROW_H;
      });
    });
  }
  return { items: items2, height: Math.max(ROW_H, y), width: computeNodeWidth(view) };
}
function formatMultiplicity(lowVal, upVal) {
  const hasLow = lowVal !== null && lowVal !== void 0 && lowVal !== "";
  const hasUp = upVal !== null && upVal !== void 0 && upVal !== "";
  if (!hasLow && !hasUp) return "";
  const low = hasLow ? String(Number(lowVal)) : "0";
  const upN = hasUp ? Number(upVal) : -1;
  return `${low}..${upN === -1 ? "*" : upN}`;
}
function connectorCount(items2) {
  const ids = new Set(items2.filter((i) => i.type === "row").map((i) => i.row.rowObjId));
  return items2.filter((i) => i.type === "row" && i.row.links.some((l) => ids.has(l))).length;
}
function nodeHeaderColor(mapping) {
  const style = deproxy(get(mapping, "style"), mapping);
  return style ? String(get(style, "headerColor") ?? "#1e3a8a") : "#1e3a8a";
}
const SLICE_MS = 12;
let sliceStart = 0;
const yieldToMain = () => {
  const scheduler = globalThis.scheduler;
  if (scheduler?.yield) return scheduler.yield();
  return new Promise((resolve) => {
    const channel = new MessageChannel();
    channel.port1.onmessage = () => {
      channel.port1.close();
      resolve();
    };
    channel.port2.postMessage(null);
  });
};
async function breathe() {
  if (performance.now() - sliceStart < SLICE_MS) return;
  await yieldToMain();
  sliceStart = performance.now();
}
async function buildNodes(mappings, parentObj, index, portNodeMap, rowYMap, ctx, roots = []) {
  const out = [];
  for (const nm of mappings) {
    if (truthy(get(nm, "group"))) {
      if (!applies(nm, parentObj, ctx)) continue;
      const groupChildren = await buildNodes(items(nm, "children"), parentObj, index, portNodeMap, rowYMap, ctx, roots);
      if (groupChildren.length) {
        out.push({
          id: `${nodeId(parentObj)}::${String(get(nm, "name") ?? "group")}`,
          labels: [{ text: String(get(nm, "groupLabel") ?? "") }],
          children: groupChildren,
          layoutOptions: { "elk.padding": `[top=${HEADER_H + 16},left=20,bottom=20,right=20]`, "elk.spacing.nodeNode": "80", "elk.layered.spacing.nodeNodeBetweenLayers": "100" }
        });
      }
      continue;
    }
    const condition = get(nm, "condition");
    const sc = deproxy(get(nm, "sourceClass"), nm);
    const sourceClassName = sc ? String(get(sc, "name") ?? "") : "";
    const rowsFrom = child(nm, "rowsFrom");
    const objs = rowsFrom ? runQuery(rowsFrom, parentObj, ctx) : follow(parentObj, pathOf(nm, "from"));
    for (let oi = 0; oi < objs.length; oi++) {
      const obj = objs[oi];
      if (obj !== parentObj && roots.includes(obj)) continue;
      if (sourceClassName && obj.eClass().getName() !== sourceClassName) continue;
      if (ctx.focus && !ctx.focus.has(obj) && !ctx.focusAncestors?.has(obj)) continue;
      if (!applies(nm, obj, ctx)) continue;
      if (condition && !evaluateBoolean(
        { language: String(get(condition, "language") ?? ""), body: String(get(condition, "body") ?? "") },
        obj
      )) continue;
      const id = nodeId(obj);
      index.set(id, { obj, mapping: nm, ctx, note: readValue(ctx.note, obj, ctx) });
      const view = resolveNodeView(obj, nm, ctx);
      const childNodes = await buildNodes(items(nm, "children"), obj, index, portNodeMap, rowYMap, ctx, roots);
      let bracketCount = 0;
      if (!childNodes.length) {
        const lay = layoutNode(view);
        const seen = /* @__PURE__ */ new Set();
        const rowIdCounts = /* @__PURE__ */ new Map();
        for (const item of lay.items) {
          if (item.type === "row" && item.row.rowObjId) {
            rowIdCounts.set(item.row.rowObjId, (rowIdCounts.get(item.row.rowObjId) ?? 0) + 1);
            if (!seen.has(item.row.rowObjId)) {
              seen.add(item.row.rowObjId);
              const portId = `${id}__port__${item.row.rowObjId}`;
              const yCenter = HEADER_H + item.y + ROW_H / 2;
              portNodeMap.set(portId, id);
              rowYMap.set(portId, yCenter);
            }
          }
        }
        for (const c of rowIdCounts.values()) if (c >= 2) bracketCount++;
        bracketCount += connectorCount(lay.items);
      }
      const bracketExtra = bracketCount > 0 ? 10 + bracketCount * 9 : 0;
      if (childNodes.length) {
        const own = {};
        for (const opt of items(nm, "layoutOptions")) own[String(get(opt, "key"))] = String(get(opt, "value"));
        out.push({
          id,
          labels: [{ text: view.title }],
          children: childNodes,
          layoutOptions: {
            "elk.padding": `[top=${HEADER_H + 16},left=20,bottom=20,right=20]`,
            "elk.spacing.nodeNode": "80",
            "elk.layered.spacing.nodeNodeBetweenLayers": "100",
            // At least as wide as its title, so the title stays inside the frame
            "elk.nodeSize.constraints": "MINIMUM_SIZE",
            "elk.nodeSize.minimum": `(${Math.ceil(computeNodeWidth(view))}, ${HEADER_H + 40})`,
            ...own
          }
        });
      } else {
        const lay = layoutNode(view);
        out.push({
          id,
          width: lay.width + bracketExtra,
          // A node without compartments is its header alone - no empty body below it
          height: HEADER_H + (view.compartments.length ? lay.height : 0),
          labels: [{ text: view.title }]
        });
      }
      await breathe();
    }
  }
  return out;
}
async function interpret(model, rootOrRoots, preset, focus) {
  const first = await interpretOnce(model, rootOrRoots, preset);
  return first;
}
async function interpretOnce(model, rootOrRoots, preset, focus, hiddenRows) {
  const roots = Array.isArray(rootOrRoots) ? rootOrRoots : [rootOrRoots];
  const root = roots[0];
  sliceStart = performance.now();
  const ctx = createContext(model, root, preset);
  ctx.hiddenRows = hiddenRows;
  const index = /* @__PURE__ */ new Map();
  const portNodeMap = /* @__PURE__ */ new Map();
  const rowYMap = /* @__PURE__ */ new Map();
  const children = [];
  for (const r of roots) children.push(...await buildNodes(items(model, "nodes"), r, index, portNodeMap, rowYMap, ctx, roots));
  const edges = [];
  const edgeMeta = /* @__PURE__ */ new Map();
  const usedPorts = /* @__PURE__ */ new Set();
  const edgeMappings = items(model, "edges");
  const undirected = /* @__PURE__ */ new Set();
  const drawn = /* @__PURE__ */ new Set();
  const endLabels = /* @__PURE__ */ new Set();
  const drawnItself = (o, node) => {
    if (!ctx.focus || !o || !node) return true;
    return index.get(node)?.obj === o || portNodeMap.has(`${node}__port__${nodeId(o)}`);
  };
  for (const [mi, em] of edgeMappings.entries()) {
    const lineStyle = attrText(em, "lineStyle").toUpperCase();
    const sourceCardValue = child(em, "sourceCardinalityValue");
    const targetCardValue = child(em, "targetCardinalityValue");
    const sourcePath = pathOf(em, "sourcePath");
    const targetPath = pathOf(em, "targetPath");
    const labelFeature = featureOf(em, "labelFeature");
    const kind = String(get(em, "kind") ?? "");
    const sourceCardinality = String(get(em, "sourceCardinality") ?? "");
    const targetCardinality = String(get(em, "targetCardinality") ?? "");
    const sourceDecoration = String(get(em, "sourceDecoration") ?? "");
    const targetDecoration = String(get(em, "targetDecoration") ?? "");
    const edgeSC = deproxy(get(em, "sourceClass"), em);
    const edgeSCName = edgeSC ? String(get(edgeSC, "name") ?? "") : "";
    const edgeObjs = roots.flatMap((r) => follow(r, pathOf(em, "fromPath")));
    for (let ei = 0; ei < edgeObjs.length; ei++) {
      const e = edgeObjs[ei];
      if (edgeSCName && e.eClass().getName() !== edgeSCName) continue;
      if (!applies(em, e, ctx)) continue;
      const sourceQuery = child(em, "sourceQuery");
      const targetQuery = child(em, "targetQuery");
      const srcObjs = sourceQuery ? runQuery(sourceQuery, e, ctx) : sourcePath.length ? follow(e, sourcePath) : [e];
      const srcNode = nodeFor(srcObjs[0] ?? null, index, portNodeMap);
      if (!srcNode) continue;
      if (!drawnItself(srcObjs[0], srcNode)) continue;
      const label = labelFeature ? readScalar(e, labelFeature) : "";
      const rowPorts = srcObjs.map((o) => `${nodeFor(o, index, portNodeMap)}__port__${nodeId(o)}`).filter((p) => portNodeMap.has(p));
      const fallback = `${srcNode}__port__${nodeId(e)}`;
      const sourceRow = attrText(em, "sourceRow");
      const namedRow = sourceRow ? `${srcNode}__port__${nodeId(srcObjs[0] ?? e)}::${sourceRow}` : "";
      const ports = namedRow && portNodeMap.has(namedRow) ? [namedRow] : rowPorts.length ? rowPorts : [portNodeMap.has(fallback) ? fallback : ""];
      const sourceCard = sourceCardValue ? readValue(sourceCardValue, e, ctx) : sourceCardinality;
      const targetCard = targetCardValue ? readValue(targetCardValue, e, ctx) : targetCardinality;
      const tgtObjs = targetQuery ? runQuery(targetQuery, e, ctx) : follow(e, targetPath);
      const shown = (id) => {
        if (!id) return false;
        if (!ctx.focus) return true;
        const o = index.get(id)?.obj;
        return !!o && !(ctx.focusAncestors?.has(o) && !ctx.focus.has(o));
      };
      if (!shown(srcNode)) continue;
      const tgtNodes = [];
      const tgtRowObj = /* @__PURE__ */ new Map();
      for (const t of tgtObjs) {
        const node = nodeFor(t, index, portNodeMap);
        if (!drawnItself(t, node) || !shown(node) || tgtNodes.includes(node)) continue;
        tgtNodes.push(node);
        tgtRowObj.set(node, t);
      }
      const sourceLabel = readValue(child(em, "sourceLabelValue"), e, ctx);
      const targetLabel = readValue(child(em, "targetLabelValue"), e, ctx);
      const srcDeco = child(em, "sourceDecorationValue") ? readValue(child(em, "sourceDecorationValue"), e, ctx) || "NONE" : sourceDecoration;
      const tgtDeco = child(em, "targetDecorationValue") ? readValue(child(em, "targetDecorationValue"), e, ctx) || "NONE" : targetDecoration;
      const noSymbol = (d) => !d || d === "NONE";
      ports.forEach((portId, pi) => {
        const fromNode = portId ? portNodeMap.get(portId) : srcNode;
        tgtNodes.forEach((tgtNode, i) => {
          if (noSymbol(srcDeco) && noSymbol(tgtDeco)) {
            const pair = [fromNode, tgtNode].sort().join("|");
            if (undirected.has(`${mi}:${pair}`)) return;
            undirected.add(`${mi}:${pair}`);
          }
          const same = `${nodeId(e)}|${kind}|${srcNode}|${tgtNode}`;
          if (drawn.has(same)) return;
          drawn.add(same);
          const id = `${nodeId(e)}#${mi}.${pi}.${i}`;
          const usePort = !!portId && tgtNode !== fromNode;
          if (usePort) usedPorts.add(portId);
          const first = pi === 0 && i === 0;
          edges.push({
            id,
            sources: [usePort ? portId : fromNode],
            targets: [tgtNode],
            labels: label && first ? [{ text: label, width: label.length * 6 + 4, height: 12 }] : []
          });
          edgeMeta.set(id, {
            kind,
            lineStyle,
            color: attrText(em, "color"),
            sourceCardinality: first ? sourceCard : "",
            targetCardinality: first ? targetCard : "",
            sourceDecoration: srcDeco,
            targetDecoration: tgtDeco,
            sourcePortY: usePort ? rowYMap.get(portId) : void 0,
            targetPortY: tgtNode !== fromNode ? rowYMap.get(`${tgtNode}__port__${nodeId(tgtRowObj.get(tgtNode))}`) : void 0,
            // A port is `<node>__port__<rowObjId>` - the row's object, or `<object>::<name>` for a named row
            sourceRowId: usePort ? portId.split("__port__")[1] : void 0,
            targetRowId: tgtNode !== fromNode ? nodeId(tgtRowObj.get(tgtNode)) : void 0,
            sourceLabel: first ? sourceLabel : "",
            targetLabel: first && targetLabel && !endLabels.has(`${tgtNode}:${targetLabel}`) ? (endLabels.add(`${tgtNode}:${targetLabel}`), targetLabel) : "",
            note: readValue(ctx.note, e, ctx)
          });
        });
      });
      await breathe();
    }
  }
  const elkNodeMap = /* @__PURE__ */ new Map();
  function indexElkChildren(ch) {
    for (const c of ch) {
      elkNodeMap.set(c.id, c);
      if (c.children) indexElkChildren(c.children);
    }
  }
  indexElkChildren(children);
  for (const pid of usedPorts) {
    const nid = portNodeMap.get(pid);
    const node = elkNodeMap.get(nid);
    if (!node) continue;
    const ports = node.ports ?? [];
    ports.push({ id: pid, x: node.width ?? MIN_NODE_W, y: rowYMap.get(pid), width: 0, height: 0 });
    node.ports = ports;
    node.layoutOptions = { ...node.layoutOptions ?? {}, "elk.portConstraints": "FIXED_POS" };
  }
  const parentOf = /* @__PURE__ */ new Map();
  const walkParents = (ch, parent) => {
    for (const c of ch) {
      parentOf.set(c.id, parent);
      if (c.children) walkParents(c.children, c.id);
    }
  };
  walkParents(children, null);
  const chain = (id) => {
    const out = [];
    for (let p = parentOf.get(id) ?? null; p; p = parentOf.get(p) ?? null) out.push(p);
    return out;
  };
  const rootEdges = [];
  const lift = items(model, "layoutOptions").some((o) => String(get(o, "key")) === "gene.liftEdges" && String(get(o, "value")) === "true");
  const lifted = /* @__PURE__ */ new Set();
  const kept = [];
  for (const edge of edges) {
    const src = portNodeMap.get(edge.sources[0]) ?? edge.sources[0];
    const tgt = edge.targets[0];
    const srcChain = chain(src);
    const tgtChain = new Set(chain(tgt));
    if (srcChain.includes(tgt) || tgtChain.has(src)) {
      edgeMeta.delete(edge.id);
      continue;
    }
    kept.push(edge);
    const topSrc = srcChain[srcChain.length - 1] ?? src;
    const topTgt = [...tgtChain].pop() ?? tgt;
    if (lift && topSrc !== topTgt) {
      const id = `lift:${topSrc}->${topTgt}`;
      if (!lifted.has(id) && !lifted.has(`lift:${topTgt}->${topSrc}`)) {
        lifted.add(id);
        rootEdges.push({ id, sources: [topSrc], targets: [topTgt] });
      }
      continue;
    }
    const lca = srcChain.find((p) => tgtChain.has(p) && p !== src && p !== tgt) ?? null;
    const host = lca ? elkNodeMap.get(lca) : void 0;
    if (host) (host.edges ??= []).push(edge);
    else rootEdges.push(edge);
  }
  const layoutOptions = {};
  for (const opt of items(model, "layoutOptions")) {
    layoutOptions[String(get(opt, "key"))] = String(get(opt, "value"));
  }
  const unusedRows = /* @__PURE__ */ new Set();
  for (const pid of portNodeMap.keys()) {
    const rowObjId = pid.split("__port__")[1] ?? "";
    if (rowObjId.includes("::") && !usedPorts.has(pid)) unusedRows.add(rowObjId);
  }
  const graph = { id: "root", layoutOptions, children, edges: rootEdges, ...lift ? { routeEdges: kept } : {} };
  return { graph, index, edgeMeta, portNodeMap, unusedRows };
}

const elkWorkerUrl = "/elk-layout-worker.js";
let sharedWorker = null;
let workerRefCount = 0;
const pendingLayouts = /* @__PURE__ */ new Map();
let nextLayoutId = 0;
function getWorker() {
  if (!sharedWorker) {
    sharedWorker = new Worker(elkWorkerUrl);
    sharedWorker.onmessage = (e) => {
      const { id, data, error } = e.data;
      const pending = pendingLayouts.get(id);
      if (!pending) return;
      pendingLayouts.delete(id);
      if (error) pending.reject(new Error(String(error)));
      else pending.resolve(data);
    };
  }
  workerRefCount++;
  return sharedWorker;
}
function releaseWorker() {
  workerRefCount--;
  if (workerRefCount <= 0 && sharedWorker) {
    sharedWorker.terminate();
    sharedWorker = null;
    workerRefCount = 0;
  }
}
function layoutInWorker(graph) {
  return new Promise((resolve, reject) => {
    const id = nextLayoutId++;
    pendingLayouts.set(id, { resolve, reject });
    getWorker();
    sharedWorker.postMessage({ cmd: "layout", id, graph });
  });
}
const STRUCTURAL = /* @__PURE__ */ new Set([
  NotificationType.ADD,
  NotificationType.REMOVE,
  NotificationType.ADD_MANY,
  NotificationType.REMOVE_MANY
]);
function useElkLayout(model, root, preset, focus) {
  const layoutVersion = ref(0);
  const renderVersion = ref(0);
  const layoutPending = ref(false);
  const layoutError = ref("");
  const laidOut = shallowRef(null);
  const nodeIndex = shallowRef(/* @__PURE__ */ new Map());
  const edgeMeta = shallowRef(/* @__PURE__ */ new Map());
  const portNodeMap = shallowRef(/* @__PURE__ */ new Map());
  let currentRoot = null;
  let runId = 0;
  getWorker();
  class SyncAdapter extends EContentAdapter {
    notifyChanged(notification) {
      super.notifyChanged(notification);
      if (notification.isTouch()) return;
      if (STRUCTURAL.has(notification.getEventType())) layoutVersion.value++;
      else renderVersion.value++;
    }
  }
  const adapter = new SyncAdapter();
  function attachAdapter(r) {
    if (currentRoot) {
      const notifier = currentRoot;
      if (notifier.eAdapterRemove) notifier.eAdapterRemove(adapter);
      else {
        const a = notifier.eAdapters();
        const i = a.indexOf(adapter);
        if (i >= 0) a.splice(i, 1);
      }
    }
    currentRoot = r;
    if (r) {
      r.eAdapterAdd(adapter);
    }
  }
  let timer;
  async function run() {
    const thisRun = ++runId;
    const m = model.value;
    const r = root.value;
    if (!m || !r || Array.isArray(r) && r.length === 0) {
      laidOut.value = null;
      layoutPending.value = false;
      return;
    }
    layoutPending.value = true;
    layoutError.value = "";
    await new Promise((resolve) => setTimeout(resolve, 0));
    if (thisRun !== runId) return;
    try {
      const { graph, index, edgeMeta: meta, portNodeMap: ports } = await interpret(m, r, preset?.value, focus?.value);
      if (thisRun !== runId) return;
      nodeIndex.value = index;
      edgeMeta.value = meta;
      portNodeMap.value = ports;
      const result = await layoutInWorker(graph);
      if (thisRun !== runId) return;
      laidOut.value = result;
    } catch (e) {
      if (thisRun !== runId) return;
      console.error("[useElkLayout] Layout failed:", e);
      laidOut.value = null;
      layoutError.value = e instanceof Error ? e.message : String(e);
    }
    layoutPending.value = false;
  }
  watch(
    [model, root, () => preset?.value, () => focus?.value],
    () => {
      const r = root.value;
      attachAdapter(Array.isArray(r) ? r[0] ?? null : r);
      layoutVersion.value++;
    },
    { immediate: true }
  );
  watch(
    layoutVersion,
    () => {
      clearTimeout(timer);
      timer = setTimeout(run, 80);
    },
    { immediate: true }
  );
  onBeforeUnmount(() => {
    clearTimeout(timer);
    attachAdapter(null);
    releaseWorker();
  });
  return { laidOut, nodeIndex, edgeMeta, renderVersion, layoutVersion, portNodeMap, layoutPending, layoutError };
}

function usePanZoom() {
  const view = reactive({ x: 0, y: 0, scale: 1 });
  let isPanning = false;
  let panStartX = 0;
  let panStartY = 0;
  let viewStartX = 0;
  let viewStartY = 0;
  function onWheel(e) {
    e.preventDefault();
    const factor = e.deltaY > 0 ? 0.9 : 1.1;
    const newScale = Math.max(0.1, Math.min(5, view.scale * factor));
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    view.x = cx - (cx - view.x) * (newScale / view.scale);
    view.y = cy - (cy - view.y) * (newScale / view.scale);
    view.scale = newScale;
  }
  function onPanStart(e) {
    if (e.button === 0 || e.button === 1) {
      isPanning = true;
      panStartX = e.clientX;
      panStartY = e.clientY;
      viewStartX = view.x;
      viewStartY = view.y;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.preventDefault();
    }
  }
  function onPanMove(e) {
    if (!isPanning) return;
    view.x = viewStartX + (e.clientX - panStartX);
    view.y = viewStartY + (e.clientY - panStartY);
  }
  function onPanEnd() {
    isPanning = false;
  }
  function fitToContent(bbox, containerW, containerH) {
    if (bbox.w <= 0 || bbox.h <= 0) return;
    const pad = 20;
    const scaleX = (containerW - pad * 2) / bbox.w;
    const scaleY = (containerH - pad * 2) / bbox.h;
    const scale = Math.min(scaleX, scaleY, 1.5);
    view.scale = scale;
    view.x = (containerW - bbox.w * scale) / 2 - bbox.x * scale;
    view.y = (containerH - bbox.h * scale) / 2 - bbox.y * scale;
  }
  return { view, onWheel, onPanStart, onPanMove, onPanEnd, fitToContent };
}

const DEFAULT_OPTIONS = {
  margin: 20,
  bendPenalty: 50,
  nudgeDistance: 10,
  lineMargin: 10,
  allowCrossings: true,
  crossingPenalty: 100,
  allowOverlap: false
};

function expandRect(rect, margin) {
  return {
    x: rect.x - margin,
    y: rect.y - margin,
    width: rect.width + 2 * margin,
    height: rect.height + 2 * margin
  };
}
function rectContains(rect, p) {
  return p.x > rect.x && p.x < rect.x + rect.width && p.y > rect.y && p.y < rect.y + rect.height;
}
function rectCorners(rect) {
  return [
    { x: rect.x, y: rect.y },
    { x: rect.x + rect.width, y: rect.y },
    { x: rect.x + rect.width, y: rect.y + rect.height },
    { x: rect.x, y: rect.y + rect.height }
  ];
}
function portPosition(rect, side, offset) {
  switch (side) {
    case "top":
      return { x: rect.x + rect.width * offset, y: rect.y };
    case "bottom":
      return { x: rect.x + rect.width * offset, y: rect.y + rect.height };
    case "left":
      return { x: rect.x, y: rect.y + rect.height * offset };
    case "right":
      return { x: rect.x + rect.width, y: rect.y + rect.height * offset };
  }
}

function segmentOrientation(a, b) {
  if (Math.abs(a.y - b.y) < 1e-9) return "horizontal";
  if (Math.abs(a.x - b.x) < 1e-9) return "vertical";
  return null;
}
function segmentIntersectsRect(p1, p2, rect) {
  const minX = Math.min(p1.x, p2.x);
  const maxX = Math.max(p1.x, p2.x);
  const minY = Math.min(p1.y, p2.y);
  const maxY = Math.max(p1.y, p2.y);
  const rLeft = rect.x;
  const rRight = rect.x + rect.width;
  const rTop = rect.y;
  const rBottom = rect.y + rect.height;
  if (Math.abs(p1.y - p2.y) < 1e-9) {
    const y = p1.y;
    if (y <= rTop || y >= rBottom) return false;
    if (maxX <= rLeft || minX >= rRight) return false;
    return true;
  }
  if (Math.abs(p1.x - p2.x) < 1e-9) {
    const x = p1.x;
    if (x <= rLeft || x >= rRight) return false;
    if (maxY <= rTop || minY >= rBottom) return false;
    return true;
  }
  return false;
}
function segmentsCross(a1, a2, b1, b2) {
  const orientA = segmentOrientation(a1, a2);
  const orientB = segmentOrientation(b1, b2);
  if (!orientA || !orientB || orientA === orientB) return false;
  const [h1, h2] = orientA === "horizontal" ? [a1, a2] : [b1, b2];
  const [v1, v2] = orientA === "vertical" ? [a1, a2] : [b1, b2];
  const hY = h1.y;
  const hMinX = Math.min(h1.x, h2.x);
  const hMaxX = Math.max(h1.x, h2.x);
  const vX = v1.x;
  const vMinY = Math.min(v1.y, v2.y);
  const vMaxY = Math.max(v1.y, v2.y);
  return vX > hMinX && vX < hMaxX && hY > vMinY && hY < vMaxY;
}
function segmentsOverlap(a1, a2, b1, b2) {
  const orientA = segmentOrientation(a1, a2);
  const orientB = segmentOrientation(b1, b2);
  if (!orientA || !orientB || orientA !== orientB) return false;
  if (orientA === "horizontal") {
    if (Math.abs(a1.y - b1.y) > 1e-9) return false;
    const aMin = Math.min(a1.x, a2.x);
    const aMax = Math.max(a1.x, a2.x);
    const bMin = Math.min(b1.x, b2.x);
    const bMax = Math.max(b1.x, b2.x);
    return aMin < bMax && bMin < aMax;
  } else {
    if (Math.abs(a1.x - b1.x) > 1e-9) return false;
    const aMin = Math.min(a1.y, a2.y);
    const aMax = Math.max(a1.y, a2.y);
    const bMin = Math.min(b1.y, b2.y);
    const bMax = Math.max(b1.y, b2.y);
    return aMin < bMax && bMin < aMax;
  }
}

function pointEquals(a, b, epsilon = 1e-9) {
  return Math.abs(a.x - b.x) < epsilon && Math.abs(a.y - b.y) < epsilon;
}
function manhattanDistance(a, b) {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

function collectCoordinates(expandedRects, portPoints) {
  const xSet = /* @__PURE__ */ new Set();
  const ySet = /* @__PURE__ */ new Set();
  for (const rect of expandedRects) {
    for (const corner of rectCorners(rect)) {
      xSet.add(corner.x);
      ySet.add(corner.y);
    }
  }
  for (const p of portPoints) {
    xSet.add(p.x);
    ySet.add(p.y);
  }
  const xs = Array.from(xSet).sort((a, b) => a - b);
  const ys = Array.from(ySet).sort((a, b) => a - b);
  return { xs, ys };
}

function buildVisibilityGraph(expandedRects, portPoints, guideRects = []) {
  const { xs, ys } = collectCoordinates([...expandedRects, ...guideRects], portPoints);
  const points = [];
  const adjacency = [];
  for (const x of xs) {
    for (const y of ys) {
      const p = { x, y };
      if (!isInsideAnyRect(p, expandedRects)) {
        addPointInternal(p);
      }
    }
  }
  for (const pp of portPoints) {
    ensurePoint(pp);
  }
  buildEdges();
  function addPointInternal(p) {
    const idx = points.length;
    points.push(p);
    adjacency.push([]);
    return idx;
  }
  function ensurePoint(p) {
    const existing = points.findIndex((q) => pointEquals(p, q));
    if (existing >= 0) return existing;
    return addPointInternal(p);
  }
  function isInsideAnyRect(p, rects) {
    return rects.some((r) => rectContains(r, p));
  }
  function buildEdges() {
    const byX = /* @__PURE__ */ new Map();
    const byY = /* @__PURE__ */ new Map();
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const xKey = roundKey(p.x);
      const yKey = roundKey(p.y);
      if (!byX.has(xKey)) byX.set(xKey, []);
      byX.get(xKey).push(i);
      if (!byY.has(yKey)) byY.set(yKey, []);
      byY.get(yKey).push(i);
    }
    for (const indices of byX.values()) {
      indices.sort((a, b) => points[a].y - points[b].y);
    }
    for (const indices of byY.values()) {
      indices.sort((a, b) => points[a].x - points[b].x);
    }
    for (const indices of byY.values()) {
      for (let i = 0; i < indices.length - 1; i++) {
        const a = indices[i];
        const b = indices[i + 1];
        if (isVisible(points[a], points[b], expandedRects)) {
          const cost = Math.abs(points[b].x - points[a].x);
          adjacency[a].push({ to: b, direction: "right", cost });
          adjacency[b].push({ to: a, direction: "left", cost });
        }
      }
    }
    for (const indices of byX.values()) {
      for (let i = 0; i < indices.length - 1; i++) {
        const a = indices[i];
        const b = indices[i + 1];
        if (isVisible(points[a], points[b], expandedRects)) {
          const cost = Math.abs(points[b].y - points[a].y);
          adjacency[a].push({ to: b, direction: "down", cost });
          adjacency[b].push({ to: a, direction: "up", cost });
        }
      }
    }
  }
  return {
    points,
    neighbors(nodeIndex) {
      return adjacency[nodeIndex] ?? [];
    },
    getPoint(nodeIndex) {
      return points[nodeIndex];
    },
    findIndex(p) {
      return points.findIndex((q) => pointEquals(p, q));
    },
    addPoint(p) {
      const existing = points.findIndex((q) => pointEquals(p, q));
      if (existing >= 0) return existing;
      const idx = addPointInternal(p);
      connectNewPoint(idx);
      return idx;
    }
  };
  function connectNewPoint(idx) {
    const p = points[idx];
    for (let j = 0; j < points.length; j++) {
      if (j === idx) continue;
      const q = points[j];
      if (Math.abs(p.x - q.x) < 1e-9) {
        if (isVisible(p, q, expandedRects)) {
          const cost = Math.abs(q.y - p.y);
          const dir = q.y > p.y ? "down" : "up";
          adjacency[idx].push({ to: j, direction: dir, cost });
          adjacency[j].push({
            to: idx,
            direction: dir === "down" ? "up" : "down",
            cost
          });
        }
      } else if (Math.abs(p.y - q.y) < 1e-9) {
        if (isVisible(p, q, expandedRects)) {
          const cost = Math.abs(q.x - p.x);
          const dir = q.x > p.x ? "right" : "left";
          adjacency[idx].push({ to: j, direction: dir, cost });
          adjacency[j].push({
            to: idx,
            direction: dir === "right" ? "left" : "right",
            cost
          });
        }
      }
    }
  }
}
function roundKey(n) {
  return Math.round(n * 1e6) / 1e6;
}
function isVisible(a, b, rects) {
  return !rects.some((r) => segmentIntersectsRect(a, b, r));
}

class PriorityQueue {
  heap = [];
  get size() {
    return this.heap.length;
  }
  push(item, priority) {
    this.heap.push({ item, priority });
    this.bubbleUp(this.heap.length - 1);
  }
  pop() {
    if (this.heap.length === 0) return void 0;
    const top = this.heap[0];
    const last = this.heap.pop();
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this.sinkDown(0);
    }
    return top.item;
  }
  bubbleUp(i) {
    while (i > 0) {
      const parent = i - 1 >> 1;
      if (this.heap[parent].priority <= this.heap[i].priority) break;
      [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]];
      i = parent;
    }
  }
  sinkDown(i) {
    const n = this.heap.length;
    while (true) {
      let smallest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      if (left < n && this.heap[left].priority < this.heap[smallest].priority) {
        smallest = left;
      }
      if (right < n && this.heap[right].priority < this.heap[smallest].priority) {
        smallest = right;
      }
      if (smallest === i) break;
      [this.heap[smallest], this.heap[i]] = [this.heap[i], this.heap[smallest]];
      i = smallest;
    }
  }
}

function stateKey(s) {
  return `${s.nodeIndex}:${s.direction ?? "none"}`;
}
function astar(graph, startIndex, endIndex, options) {
  const target = graph.getPoint(endIndex);
  const pq = new PriorityQueue();
  const gScore = /* @__PURE__ */ new Map();
  const cameFrom = /* @__PURE__ */ new Map();
  const startState = { nodeIndex: startIndex, direction: null };
  const startKey = stateKey(startState);
  gScore.set(startKey, 0);
  cameFrom.set(startKey, null);
  pq.push(startState, manhattanDistance(graph.getPoint(startIndex), target));
  while (pq.size > 0) {
    const current = pq.pop();
    const currentKey = stateKey(current);
    const currentG = gScore.get(currentKey);
    if (current.nodeIndex === endIndex) {
      const path = [];
      let state = current;
      while (state !== null) {
        path.push(state.nodeIndex);
        state = cameFrom.get(stateKey(state)) ?? null;
      }
      path.reverse();
      return path;
    }
    for (const edge of graph.neighbors(current.nodeIndex)) {
      const bend = current.direction !== null && edge.direction !== current.direction ? options.bendPenalty : 0;
      const tentativeG = currentG + edge.cost + bend;
      const nextState = {
        nodeIndex: edge.to,
        direction: edge.direction
      };
      const nextKey = stateKey(nextState);
      const existingG = gScore.get(nextKey);
      if (existingG !== void 0 && tentativeG >= existingG) continue;
      gScore.set(nextKey, tentativeG);
      cameFrom.set(nextKey, current);
      const h = manhattanDistance(graph.getPoint(edge.to), target);
      pq.push(nextState, tentativeG + h);
    }
  }
  return null;
}

function simplifyPath(points) {
  if (points.length <= 2) return [...points];
  const result = [points[0]];
  for (let i = 1; i < points.length - 1; i++) {
    const prev = result[result.length - 1];
    const curr = points[i];
    const next = points[i + 1];
    const sameX = Math.abs(prev.x - curr.x) < 1e-9 && Math.abs(curr.x - next.x) < 1e-9;
    const sameY = Math.abs(prev.y - curr.y) < 1e-9 && Math.abs(curr.y - next.y) < 1e-9;
    if (!sameX && !sameY) {
      result.push(curr);
    }
  }
  result.push(points[points.length - 1]);
  return result;
}

function nudgePaths(paths, nudgeDistance, lineMargin) {
  const segments = collectSegments(paths);
  const groups = groupOverlappingSegments(segments, Math.max(nudgeDistance, lineMargin));
  const result = paths.map((p) => ({
    ...p,
    points: p.points.map((pt) => ({ ...pt }))
  }));
  for (const group of groups) {
    if (group.length <= 1) continue;
    const orientation = group[0].orientation;
    const spacing = Math.max(nudgeDistance, lineMargin);
    const laneList = [];
    for (const seg of group) {
      const own = paths[seg.pathIndex].groups ?? [];
      const lane = laneList.find(
        (l) => l[0].fixedCoord === seg.fixedCoord && l.some((o) => (paths[o.pathIndex].groups ?? []).some((g) => own.includes(g)))
      );
      if (lane) lane.push(seg);
      else laneList.push([seg]);
    }
    if (laneList.length <= 1) continue;
    const totalWidth = (laneList.length - 1) * spacing;
    const center = laneList.reduce((sum, l) => sum + l[0].fixedCoord, 0) / laneList.length;
    const startOffset = center - totalWidth / 2;
    laneList.sort((a, b) => a[0].fixedCoord - b[0].fixedCoord);
    for (let i = 0; i < laneList.length; i++) {
      const newFixed = startOffset + i * spacing;
      for (const seg of laneList[i]) {
        const delta = newFixed - seg.fixedCoord;
        if (Math.abs(delta) < 1e-9) continue;
        const pathPoints = result[seg.pathIndex].points;
        const p1 = pathPoints[seg.segIndex];
        const p2 = pathPoints[seg.segIndex + 1];
        if (orientation === "horizontal") {
          p1.y += delta;
          p2.y += delta;
        } else {
          p1.x += delta;
          p2.x += delta;
        }
      }
    }
  }
  return result;
}
function collectSegments(paths) {
  const segments = [];
  for (let pi = 0; pi < paths.length; pi++) {
    const pts = paths[pi].points;
    for (let si = 0; si < pts.length - 1; si++) {
      const orient = segmentOrientation(pts[si], pts[si + 1]);
      if (!orient) continue;
      if (orient === "horizontal") {
        segments.push({
          pathIndex: pi,
          segIndex: si,
          orientation: orient,
          fixedCoord: pts[si].y,
          minVar: Math.min(pts[si].x, pts[si + 1].x),
          maxVar: Math.max(pts[si].x, pts[si + 1].x)
        });
      } else {
        segments.push({
          pathIndex: pi,
          segIndex: si,
          orientation: orient,
          fixedCoord: pts[si].x,
          minVar: Math.min(pts[si].y, pts[si + 1].y),
          maxVar: Math.max(pts[si].y, pts[si + 1].y)
        });
      }
    }
  }
  return segments;
}
function groupOverlappingSegments(segments, near) {
  const groups = [];
  const used = /* @__PURE__ */ new Set();
  for (let i = 0; i < segments.length; i++) {
    if (used.has(i)) continue;
    const group = [segments[i]];
    used.add(i);
    for (let j = i + 1; j < segments.length; j++) {
      if (used.has(j)) continue;
      if (segmentsAreParallelAndOverlapping(segments[i], segments[j], near)) {
        group.push(segments[j]);
        used.add(j);
      }
    }
    groups.push(group);
  }
  return groups;
}
function segmentsAreParallelAndOverlapping(a, b, near = 0) {
  if (a.orientation !== b.orientation) return false;
  if (Math.abs(a.fixedCoord - b.fixedCoord) > Math.max(1e-9, near - 1e-6)) return false;
  return a.minVar < b.maxVar && b.minVar < a.maxVar;
}

function mergeBundles(paths, obstacles, maxGap, portStub, zones = [], allowedZones = /* @__PURE__ */ new Map()) {
  const result = paths.map((p) => ({ ...p, points: p.points.map((pt) => ({ ...pt })) }));
  const shareGroup = (a, b) => !!a.groups?.some((g) => b.groups?.includes(g));
  const vertical = (p, q) => Math.abs(p.x - q.x) < 1e-6 && Math.abs(p.y - q.y) > 1e-6;
  const horizontal = (p, q) => Math.abs(p.y - q.y) < 1e-6 && Math.abs(p.x - q.x) > 1e-6;
  const holds = (r, p) => p.x >= r.x && p.x <= r.x + r.width && p.y >= r.y && p.y <= r.y + r.height;
  const segmentsClear = (pts, from, to, connectionId) => {
    const n = pts.length;
    const allowed = connectionId ? allowedZones.get(connectionId) ?? [] : null;
    for (let k = from; k <= to; k++) {
      if (allowed) {
        for (const z of zones) {
          if (!allowed.includes(z.id) && segmentIntersectsRect(pts[k], pts[k + 1], z.rect)) return false;
        }
      }
      for (const r of obstacles) {
        if (k === 0 && holds(r, pts[0]) || k === n - 2 && holds(r, pts[n - 1])) continue;
        if (segmentIntersectsRect(pts[k], pts[k + 1], r)) return false;
      }
    }
    return true;
  };
  const tryMove = (a, si, isVertical, to) => {
    const pts = a.points;
    const n = pts.length;
    if (si <= 0 || si >= n - 2) return false;
    const moved = pts.map((pt) => ({ ...pt }));
    for (const k of [si, si + 1]) {
      if (isVertical) moved[k].x = to;
      else moved[k].y = to;
    }
    const first = Math.hypot(moved[1].x - moved[0].x, moved[1].y - moved[0].y);
    const last = Math.hypot(moved[n - 1].x - moved[n - 2].x, moved[n - 1].y - moved[n - 2].y);
    if (first < portStub || last < portStub) return false;
    const sameWay = (k) => Math.sign(moved[k + 1].x - moved[k].x) === Math.sign(pts[k + 1].x - pts[k].x) && Math.sign(moved[k + 1].y - moved[k].y) === Math.sign(pts[k + 1].y - pts[k].y);
    if (!sameWay(0) || !sameWay(n - 2)) return false;
    if (!segmentsClear(moved, Math.max(0, si - 1), Math.min(n - 2, si + 1), a.connectionId)) return false;
    a.points = moved;
    return true;
  };
  const near = (p, q) => Math.abs(p.x - q.x) < 1e-6 && Math.abs(p.y - q.y) < 1e-6;
  const liftJoin = (a, b) => {
    for (let ia = 2; ia < a.points.length; ia++) {
      const J = a.points[ia];
      const ib = b.points.findIndex((p, k) => k >= 2 && near(p, J));
      if (ib < 0) continue;
      const A1 = a.points[ia - 1], A0 = a.points[ia - 2];
      const B1 = b.points[ib - 1], B0 = b.points[ib - 2];
      if (!horizontal(A1, J) || !horizontal(B1, J) || Math.abs(A1.y - B1.y) > 1e-6) continue;
      if ((A1.x - J.x) * (B1.x - J.x) >= 0) continue;
      if (!vertical(A0, A1) || !vertical(B0, B1) || A0.y >= A1.y || B0.y >= B1.y) continue;
      if (ia - 2 < 1 || ib - 2 < 1) continue;
      const y = J.y;
      const lifted = Math.max(A0.y, B0.y) + 1e-4;
      if (lifted >= y - 1) continue;
      const top = Math.max(A0.y, B0.y);
      const newA = [...a.points.slice(0, ia - 1), { x: A0.x, y: top }, { x: J.x, y: top }, ...a.points.slice(ia)];
      const newB = [...b.points.slice(0, ib - 1), { x: B0.x, y: top }, { x: J.x, y: top }, ...b.points.slice(ib)];
      if (!segmentsClear(newA, Math.max(0, ia - 3), Math.min(newA.length - 2, ia + 1), a.connectionId)) continue;
      if (!segmentsClear(newB, Math.max(0, ib - 3), Math.min(newB.length - 2, ib + 1), b.connectionId)) continue;
      const oldA = [A0, A1, J].map((p) => ({ ...p }));
      const oldB = [B0, B1, J].map((p) => ({ ...p }));
      for (const c of result) {
        for (const [o0, o1, oj] of [oldA, oldB]) {
          const k = c.points.findIndex((p, m) => m >= 1 && near(p, o1) && near(c.points[m + 1] ?? p, oj) && near(c.points[m - 1], o0));
          if (k < 0) continue;
          const pts = [...c.points.slice(0, k), { x: o0.x, y: top }, { x: oj.x, y: top }, ...c.points.slice(k + 1)];
          c.points = simplifyPath(pts.filter((p, m, arr) => m === 0 || !near(p, arr[m - 1])));
        }
      }
      return true;
    }
    return false;
  };
  for (let round = 0; round < 4; round++) {
    let changed = false;
    for (let i = 0; i < result.length; i++) {
      for (let j = 0; j < result.length; j++) {
        if (i === j || !shareGroup(result[i], result[j])) continue;
        const a = result[i];
        const b = result[j];
        for (let si = 1; si < a.points.length - 2; si++) {
          const p1 = a.points[si];
          const p2 = a.points[si + 1];
          const isVertical = vertical(p1, p2);
          if (!isVertical && !horizontal(p1, p2)) continue;
          for (let sj = 0; sj < b.points.length - 1; sj++) {
            const q1 = b.points[sj];
            const q2 = b.points[sj + 1];
            if (isVertical ? !vertical(q1, q2) : !horizontal(q1, q2)) continue;
            const fa = isVertical ? p1.x : p1.y;
            const fb = isVertical ? q1.x : q1.y;
            const gap = Math.abs(fa - fb);
            if (gap < 0.5 || gap > maxGap) continue;
            const [a0, a1] = isVertical ? [Math.min(p1.y, p2.y), Math.max(p1.y, p2.y)] : [Math.min(p1.x, p2.x), Math.max(p1.x, p2.x)];
            const [b0, b1] = isVertical ? [Math.min(q1.y, q2.y), Math.max(q1.y, q2.y)] : [Math.min(q1.x, q2.x), Math.max(q1.x, q2.x)];
            if (a0 >= b1 || b0 >= a1) continue;
            if (tryMove(a, si, isVertical, fb)) {
              a.points = simplifyPath(a.points);
              changed = true;
              break;
            }
          }
          if (changed) break;
        }
      }
    }
    if (!changed) break;
  }
  for (let round = 0; round < 4; round++) {
    let changed = false;
    for (let i = 0; i < result.length && !changed; i++) {
      for (let j = i + 1; j < result.length && !changed; j++) {
        if (shareGroup(result[i], result[j]) && liftJoin(result[i], result[j])) changed = true;
      }
    }
    if (!changed) break;
  }
  return result;
}

function projectPort(pos, side, margin) {
  switch (side) {
    case "top":
      return { x: pos.x, y: pos.y - margin };
    case "bottom":
      return { x: pos.x, y: pos.y + margin };
    case "left":
      return { x: pos.x - margin, y: pos.y };
    case "right":
      return { x: pos.x + margin, y: pos.y };
  }
}
const MERGE_GAP = 120;
class OrthogonalRouter {
  options;
  nodes = /* @__PURE__ */ new Map();
  connections = /* @__PURE__ */ new Map();
  zones = /* @__PURE__ */ new Map();
  constructor(options) {
    this.options = { ...DEFAULT_OPTIONS, ...options };
  }
  addNode(node) {
    this.nodes.set(node.id, node);
  }
  removeNode(nodeId) {
    this.nodes.delete(nodeId);
  }
  updateNode(nodeId, rect) {
    const node = this.nodes.get(nodeId);
    if (node) {
      node.rect = rect;
    }
  }
  addZone(zone) {
    this.zones.set(zone.id, zone);
  }
  addConnection(conn) {
    this.connections.set(conn.id, conn);
  }
  removeConnection(connectionId) {
    this.connections.delete(connectionId);
  }
  getNodes() {
    return Array.from(this.nodes.values());
  }
  getConnections() {
    return Array.from(this.connections.values());
  }
  route() {
    const paths = [];
    const errors = [];
    const { margin, bendPenalty, allowCrossings, crossingPenalty, allowOverlap, nudgeDistance, lineMargin, portStub, arrowGuard } = this.options;
    const portInfo = /* @__PURE__ */ new Map();
    for (const node of this.nodes.values()) {
      for (const port of node.ports) {
        const pos = portPosition(node.rect, port.side, port.offset);
        const projected = projectPort(pos, port.side, Math.max(margin, port.stub ?? portStub ?? 0));
        portInfo.set(port.id, { pos, projected, side: port.side, ownStub: port.stub != null });
      }
    }
    const expandedRects = [];
    for (const node of this.nodes.values()) {
      expandedRects.push(expandRect(node.rect, margin));
    }
    const allProjectedPoints = Array.from(portInfo.values()).map(
      (p) => p.projected
    );
    const zoneRects = Array.from(this.zones.values()).map((z) => ({ id: z.id, rect: expandRect(z.rect, margin) }));
    const graph = buildVisibilityGraph(expandedRects, allProjectedPoints, zoneRects.map((z) => z.rect));
    const routedSegments = [];
    let currentGroups = [];
    let closedZones = [];
    const guards = [];
    if (arrowGuard) {
      const targets = new Set(Array.from(this.connections.values()).map((c) => c.targetPortId));
      for (const id of targets) {
        const info = portInfo.get(id);
        if (!info || info.ownStub) continue;
        const { pos, projected } = info;
        const x0 = Math.min(pos.x, projected.x), x1 = Math.max(pos.x, projected.x);
        const y0 = Math.min(pos.y, projected.y), y1 = Math.max(pos.y, projected.y);
        const vertical = Math.abs(pos.x - projected.x) < 1e-6;
        guards.push({
          portId: id,
          rect: vertical ? { x: x0 - arrowGuard, y: y0, width: x1 - x0 + 2 * arrowGuard, height: y1 - y0 } : { x: x0, y: y0 - arrowGuard, width: x1 - x0, height: y1 - y0 + 2 * arrowGuard }
        });
      }
    }
    let currentTarget = "";
    let startPoint = null;
    let startDir = { x: 0, y: 0 };
    let openZones = [];
    const crossed = /* @__PURE__ */ new Set();
    let openZoneIds = [];
    const ZONE_BORDER_PENALTY = 300;
    const inside = (p, r) => p.x > r.x && p.x < r.x + r.width && p.y > r.y && p.y < r.y + r.height;
    const bundledWith = (seg) => currentGroups.length > 0 && !!seg.groups?.some((g) => currentGroups.includes(g));
    const BUNDLE_FACTOR = 0.05;
    const wrappedGraph = {
      getPoint: (i) => graph.getPoint(i),
      neighbors: (i) => {
        const edges = graph.neighbors(i);
        if (routedSegments.length === 0 && closedZones.length === 0 && guards.length === 0 && !startPoint) return edges;
        return edges.filter((edge) => {
          const p1 = graph.getPoint(i);
          const p2 = graph.getPoint(edge.to);
          for (const zone of closedZones) {
            if (segmentIntersectsRect(p1, p2, zone)) return false;
          }
          if (startPoint && Math.abs(p1.x - startPoint.x) < 1e-6 && Math.abs(p1.y - startPoint.y) < 1e-6) {
            const dx = Math.sign(p2.x - p1.x), dy = Math.sign(p2.y - p1.y);
            if (dx === -startDir.x && dy === -startDir.y) return false;
          }
          for (const g of guards) {
            if (g.portId !== currentTarget && segmentIntersectsRect(p1, p2, g.rect)) return false;
          }
          for (let zi = 0; zi < openZones.length; zi++) {
            const zone = openZones[zi];
            if (inside(p1, zone) === inside(p2, zone)) continue;
            if (!currentGroups.some((g) => crossed.has(`${g}|${openZoneIds[zi]}`))) continue;
            const onBundle = routedSegments.some((seg) => bundledWith(seg) && segmentsOverlap(p1, p2, seg.p1, seg.p2));
            if (!onBundle) return false;
          }
          if (!allowOverlap) {
            for (const seg of routedSegments) {
              if (bundledWith(seg)) continue;
              if (segmentsOverlap(p1, p2, seg.p1, seg.p2)) {
                return false;
              }
            }
          }
          if (!allowCrossings) {
            for (const seg of routedSegments) {
              if (bundledWith(seg)) continue;
              if (segmentsCross(p1, p2, seg.p1, seg.p2)) {
                return false;
              }
            }
          }
          return true;
        }).map((edge) => {
          if (routedSegments.length === 0 && openZones.length === 0) return edge;
          const p1 = graph.getPoint(i);
          const p2 = graph.getPoint(edge.to);
          let extraCost = 0;
          let bundled2 = false;
          for (const seg of routedSegments) {
            if (bundledWith(seg)) {
              if (segmentsOverlap(p1, p2, seg.p1, seg.p2)) bundled2 = true;
              continue;
            }
            if (allowCrossings && segmentsCross(p1, p2, seg.p1, seg.p2)) {
              extraCost += crossingPenalty;
            }
          }
          if (!bundled2) {
            for (const zone of openZones) {
              if (inside(p1, zone) !== inside(p2, zone)) extraCost += ZONE_BORDER_PENALTY;
            }
          }
          const cost = (bundled2 ? edge.cost * BUNDLE_FACTOR : edge.cost) + extraCost;
          return cost !== edge.cost ? { ...edge, cost } : edge;
        });
      }
    };
    const byConn = /* @__PURE__ */ new Map();
    const rebuild = (without) => {
      routedSegments.length = 0;
      crossed.clear();
      for (const [id, r] of byConn) {
        if (id === without) continue;
        routedSegments.push(...r.segments);
        for (const c of r.crossings) crossed.add(c);
      }
    };
    const routeOne = (conn) => {
      const source = portInfo.get(conn.sourcePortId);
      if (!source) return `Port not found: ${conn.sourcePortId}`;
      const startIdx = graph.findIndex(source.projected);
      if (startIdx < 0) return "Source port position not in visibility graph";
      startPoint = source.projected;
      startDir = { x: Math.sign(source.projected.x - source.pos.x), y: Math.sign(source.projected.y - source.pos.y) };
      const targetPortIds = [
        conn.targetPortId,
        ...conn.alternativeTargetPortIds ?? []
      ];
      currentGroups = conn.groups ?? [];
      currentTarget = conn.targetPortId;
      closedZones = zoneRects.filter((z) => !(conn.zones ?? []).includes(z.id)).map((z) => z.rect);
      const open = zoneRects.filter((z) => (conn.zones ?? []).includes(z.id));
      openZones = open.map((z) => z.rect);
      openZoneIds = open.map((z) => z.id);
      for (const targetPortId of targetPortIds) {
        const target = portInfo.get(targetPortId);
        if (!target) continue;
        const endIdx = graph.findIndex(target.projected);
        if (endIdx < 0) continue;
        const pathIndices = astar(wrappedGraph, startIdx, endIdx, { bendPenalty });
        if (!pathIndices) continue;
        const rawPoints = pathIndices.map((i) => graph.getPoint(i));
        const fullPath = [source.pos, ...rawPoints, target.pos];
        const simplified = simplifyPath(fullPath);
        const segments = [];
        const crossings = [];
        for (let i = 0; i < simplified.length - 1; i++) {
          segments.push({ p1: simplified[i], p2: simplified[i + 1], groups: conn.groups });
          for (let zi = 0; zi < openZones.length; zi++) {
            if (inside(simplified[i], openZones[zi]) !== inside(simplified[i + 1], openZones[zi])) {
              for (const g of conn.groups ?? []) crossings.push(`${g}|${openZoneIds[zi]}`);
            }
          }
        }
        return {
          path: { connectionId: conn.id, points: simplified, targetPortId, groups: conn.groups },
          segments,
          crossings
        };
      }
      return "No path found to any target port";
    };
    for (const conn of this.connections.values()) {
      const r = routeOne(conn);
      if (typeof r === "string") {
        errors.push({ connectionId: conn.id, message: r });
        continue;
      }
      byConn.set(conn.id, r);
      routedSegments.push(...r.segments);
      for (const c of r.crossings) crossed.add(c);
    }
    const bundled = Array.from(this.connections.values()).filter((c) => (c.groups?.length ?? 0) > 0 && byConn.has(c.id));
    if (bundled.length > 1) {
      for (const conn of bundled) {
        const before = byConn.get(conn.id);
        rebuild(conn.id);
        const r = routeOne(conn);
        if (typeof r !== "string") byConn.set(conn.id, r);
        else byConn.set(conn.id, before);
      }
      rebuild();
    }
    for (const conn of this.connections.values()) {
      const r = byConn.get(conn.id);
      if (r) paths.push(r.path);
    }
    const merged = mergeBundles(
      paths,
      Array.from(this.nodes.values()).map((n) => expandRect(n.rect, Math.min(margin, 4))),
      MERGE_GAP,
      portStub ?? 0,
      zoneRects,
      new Map(Array.from(this.connections.values()).map((c) => [c.id, c.zones ?? []]))
    );
    const nudgedPaths = nudgePaths(merged, nudgeDistance, lineMargin);
    return {
      paths: nudgedPaths,
      errors: errors.length > 0 ? errors : void 0
    };
  }
}

const INHERITANCE_STUB = 32;
function stubFor(edge) {
  return edge.kind === "INHERITANCE" ? INHERITANCE_STUB : void 0;
}
const HEADER_HEIGHT = 34;
function routeAllEdges(nodes, edges, options = {}) {
  const margin = options.margin ?? (edges.some((e) => e.entryTop) ? 8 : 20);
  const nodeMap = /* @__PURE__ */ new Map();
  for (const n of nodes) nodeMap.set(n.id, n);
  const isContainer = /* @__PURE__ */ new Set();
  for (const n of nodes) {
    if (n.parentId) isContainer.add(n.parentId);
  }
  function getAncestors(nodeId) {
    const anc = /* @__PURE__ */ new Set();
    let cur = nodeMap.get(nodeId);
    while (cur?.parentId) {
      anc.add(cur.parentId);
      cur = nodeMap.get(cur.parentId);
    }
    return anc;
  }
  const globalPermeable = /* @__PURE__ */ new Set();
  for (const edge of edges) {
    const srcAnc = getAncestors(edge.srcId);
    const tgtAnc = getAncestors(edge.tgtId);
    for (const a of srcAnc) globalPermeable.add(a);
    for (const a of tgtAnc) globalPermeable.add(a);
    globalPermeable.add(edge.srcId);
    globalPermeable.add(edge.tgtId);
  }
  const router = new OrthogonalRouter({
    margin,
    // Straight out of and into a port for twice an arrow head (11px) before the first bend
    portStub: 24,
    // Room around an arrow: an arrow's width (11px) on either side
    arrowGuard: edges.some((e) => e.entryTop) ? 11 : 0,
    // Coming in from above: few bends (inside the frames too)
    bendPenalty: edges.some((e) => e.entryTop) ? 150 : 50,
    allowCrossings: true,
    crossingPenalty: 100,
    allowOverlap: false,
    // Lines that are not bundled keep 8px apart
    nudgeDistance: 8,
    lineMargin: 8
  });
  const addedNodes = /* @__PURE__ */ new Set();
  for (const n of nodes) {
    if (globalPermeable.has(n.id)) continue;
    router.addNode({
      id: n.id,
      rect: { x: n.x, y: n.y, width: n.w, height: n.h },
      ports: []
    });
    addedNodes.add(n.id);
  }
  for (const n of nodes) {
    if (globalPermeable.has(n.id) && isContainer.has(n.id)) {
      const hdrId = n.id + "__hdr";
      router.addNode({
        id: hdrId,
        rect: { x: n.x, y: n.y, width: n.w, height: HEADER_HEIGHT },
        ports: []
      });
      addedNodes.add(hdrId);
    }
  }
  const nodePortsMap = /* @__PURE__ */ new Map();
  const edgesByTarget = /* @__PURE__ */ new Map();
  for (const edge of edges) {
    if (!nodeMap.get(edge.srcId) || !nodeMap.get(edge.tgtId)) continue;
    if (!edgesByTarget.has(edge.tgtId)) edgesByTarget.set(edge.tgtId, []);
    edgesByTarget.get(edge.tgtId).push(edge.id);
  }
  const topGroups = /* @__PURE__ */ new Map();
  for (const edge of edges) {
    if (!edge.entryTop || edge.targetPortY != null) continue;
    const list = topGroups.get(edge.tgtId) ?? [];
    const g = edge.group ?? edge.id;
    if (!list.includes(g)) list.push(g);
    topGroups.set(edge.tgtId, list);
  }
  const sharedPorts = /* @__PURE__ */ new Set();
  const sideGroups = /* @__PURE__ */ new Map();
  if (edges.some((e) => e.entryTop)) {
    for (const n of nodes) if (isContainer.has(n.id)) router.addZone({ id: n.id, rect: { x: n.x, y: n.y, width: n.w, height: n.h } });
  }
  const gatherings = /* @__PURE__ */ new Map();
  {
    const byTarget = /* @__PURE__ */ new Map();
    for (const edge of edges) {
      const tgt = nodeMap.get(edge.tgtId);
      const tgtFrame = tgt?.parentId;
      if (!edge.entryTop || edge.targetPortY != null || !tgt || !tgtFrame || nodeMap.get(edge.srcId)?.parentId === tgtFrame) continue;
      const key = `${edge.tgtId}|${edge.group ?? edge.id}`;
      byTarget.set(key, [...byTarget.get(key) ?? [], edge]);
    }
    for (const [key, list] of byTarget) {
      const frames = new Set(list.map((e) => nodeMap.get(e.srcId)?.parentId ?? e.srcId));
      if (frames.size < 2) continue;
      const tgt = nodeMap.get(list[0].tgtId);
      const frame = nodeMap.get(tgt.parentId);
      if (!frame) continue;
      const leftCount = list.filter((e) => {
        const s = nodeMap.get(e.srcId);
        return s.x + s.w / 2 < frame.x + frame.w / 2;
      }).length;
      const side = leftCount * 2 >= list.length ? "left" : "right";
      gatherings.set(key, {
        id: `gather__${key}`,
        tgtId: tgt.id,
        group: list[0].group ?? list[0].id,
        x: side === "left" ? frame.x - 16 : frame.x + frame.w + 16,
        y: tgt.y - 32,
        side,
        edges: list
      });
    }
  }
  const beyond = (g, x) => g.side === "right" ? x - g.x : g.x - x;
  const THRU_MIN = 32;
  const gatherPort = (g, x) => beyond(g, x) > THRU_MIN ? `${g.id}__thru` : `${g.id}__in`;
  const gatheringOf = (e) => {
    const g = gatherings.get(`${e.tgtId}|${e.group ?? e.id}`);
    return g && g.edges.includes(e) ? g : null;
  };
  const gatheredOut = /* @__PURE__ */ new Set();
  const rowLeft = /* @__PURE__ */ new Map();
  const sideKey = (e) => `${nodeMap.get(e.srcId)?.parentId ?? e.srcId}@${e.group ?? ""}`;
  for (const edge of edges) {
    const src = nodeMap.get(edge.srcId);
    const tgt = nodeMap.get(edge.tgtId);
    if (!edge.entryTop || edge.sourcePortY == null || !src || !tgt) continue;
    const key = sideKey(edge);
    const tx = gatheringOf(edge)?.x ?? tgt.x + tgt.w / 2;
    const left = tx < src.x ? 1 : tx > src.x + src.w ? -1 : 0;
    rowLeft.set(key, (rowLeft.get(key) ?? 0) + left);
  }
  const exits = /* @__PURE__ */ new Map();
  const lanes = /* @__PURE__ */ new Map();
  {
    const byFrame = /* @__PURE__ */ new Map();
    for (const edge of edges) {
      const src = nodeMap.get(edge.srcId);
      const frameId = src?.parentId;
      if (!edge.entryTop || edge.targetPortY != null || edge.sourcePortY == null || !src || !frameId) continue;
      if (getAncestors(edge.tgtId).has(frameId)) continue;
      const key = sideKey(edge);
      byFrame.set(key, [...byFrame.get(key) ?? [], edge]);
    }
    for (const [key, list] of byFrame) {
      if (new Set(list.map((e) => `${e.srcId}|${e.sourcePortY}`)).size < 2) continue;
      const frame = nodeMap.get(nodeMap.get(list[0].srcId).parentId);
      if (!frame) continue;
      const side = (rowLeft.get(key) ?? 0) > 0 ? "left" : "right";
      const children = nodes.filter((n) => n.parentId === frame.id);
      const lane = lanes.get(`${frame.id}@${side}`) ?? 0;
      lanes.set(`${frame.id}@${side}`, lane + 1);
      const x = side === "left" ? Math.max(frame.x + 6, Math.min(...children.map((n) => n.x)) - 24 - lane * 20) : Math.min(frame.x + frame.w - 6, Math.max(...children.map((n) => n.x + n.w)) + 24 + lane * 20);
      const below = list.every((e) => (gatheringOf(e)?.y ?? nodeMap.get(e.tgtId).y) > frame.y + frame.h);
      const lowest = Math.max(...list.map((e) => nodeMap.get(e.srcId).y + e.sourcePortY));
      const y = below ? frame.y + frame.h - 6 : Math.min(lowest + 16, frame.y + frame.h - 6);
      exits.set(key, { id: `exit__${key}`, x, y, side, out: below ? "bottom" : side, stub: below ? frame.y + frame.h - y + 16 : 0, edges: list });
    }
    for (const x of exits.values()) {
      router.addNode({
        id: x.id,
        rect: { x: x.x - 1, y: x.y - 1, width: 2, height: 2 },
        ports: [
          { id: `${x.id}__in`, nodeId: x.id, side: "top", offset: 0.5, stub: 0 },
          { id: `${x.id}__out`, nodeId: x.id, side: x.out, offset: 0.5, stub: x.stub }
        ]
      });
      addedNodes.add(x.id);
    }
  }
  const exitOf = (e) => {
    const x = exits.get(sideKey(e));
    return x && x.edges.includes(e) ? x : null;
  };
  for (const g of gatherings.values()) {
    const from = g.edges.map((e) => exitOf(e)?.x ?? nodeMap.get(e.srcId).x + nodeMap.get(e.srcId).w / 2);
    const thru = from.map((x) => beyond(g, x)).filter((d) => d > THRU_MIN);
    router.addNode({
      id: g.id,
      rect: { x: g.x - 1, y: g.y - 1, width: 2, height: 2 },
      ports: [
        { id: `${g.id}__in`, nodeId: g.id, side: "top", offset: 0.5, stub: 0 },
        { id: `${g.id}__out`, nodeId: g.id, side: g.side === "left" ? "right" : "left", offset: 0.5, stub: 0 },
        { id: `${g.id}__thru`, nodeId: g.id, side: g.side, offset: 0.5, stub: thru.length ? Math.min(...thru) - 1 : 0 }
      ]
    });
    addedNodes.add(g.id);
  }
  const exitedOut = /* @__PURE__ */ new Set();
  for (const edge of edges) {
    const src = nodeMap.get(edge.srcId);
    const tgt = nodeMap.get(edge.tgtId);
    if (!src || !tgt) continue;
    const toLeft = !!edge.entryTop && (rowLeft.get(sideKey(edge)) ?? 0) > 0;
    const horizontals = toLeft ? ["left", "right"] : ["right", "left"];
    const below = tgt.y >= src.y + src.h;
    const srcSide = edge.sourcePortY != null ? toLeft ? "left" : "right" : edge.entryTop ? freeSide(src, tgt, nodes, margin, below ? ["bottom", ...horizontals, "top"] : [...horizontals, "bottom", "top"]) : freeSide(src, tgt, nodes, margin);
    const rowKey = `${edge.srcId}__row__${edge.sourcePortY ?? "node"}__${srcSide}__${edge.group ?? ""}`;
    const srcPortId = edge.entryTop ? rowKey : `${edge.id}__src`;
    if (!nodePortsMap.has(edge.srcId)) nodePortsMap.set(edge.srcId, []);
    if (!sharedPorts.has(srcPortId)) {
      if (edge.entryTop) sharedPorts.add(srcPortId);
      let srcOffset = 0.5;
      if (edge.sourcePortY != null) {
        srcOffset = edge.sourcePortY / src.h;
      } else if (edge.entryTop) {
        const key = `${edge.srcId}__${srcSide}`;
        const list = sideGroups.get(key) ?? [];
        if (!list.includes(srcPortId)) list.push(srcPortId);
        sideGroups.set(key, list);
        const i = list.indexOf(srcPortId);
        const step = i + 1 >> 1;
        const extent = srcSide === "top" || srcSide === "bottom" ? src.w : src.h;
        srcOffset = 0.5 + (i % 2 === 1 ? step : -step) * 16 / extent;
      }
      nodePortsMap.get(edge.srcId).push({ id: srcPortId, nodeId: edge.srcId, side: srcSide, offset: srcOffset, stub: stubFor(edge) });
    }
    if (edge.entryTop && edge.targetPortY != null) {
      const tgtPortId2 = `${edge.id}__tgt`;
      const sides2 = sidesTowards(tgt, src);
      const order = [...sides2.filter((s) => s === "left" || s === "right"), ...sides2.filter((s) => s !== "left" && s !== "right")];
      const tgtSide2 = freeSide(tgt, src, nodes, margin, order);
      if (!nodePortsMap.has(edge.tgtId)) nodePortsMap.set(edge.tgtId, []);
      nodePortsMap.get(edge.tgtId).push({ id: tgtPortId2, nodeId: edge.tgtId, side: tgtSide2, offset: edge.targetPortY / tgt.h, stub: stubFor(edge) });
      router.addConnection({
        id: edge.id,
        sourcePortId: srcPortId,
        targetPortId: tgtPortId2,
        groups: [srcPortId],
        zones: [...getAncestors(edge.srcId), ...getAncestors(edge.tgtId)]
      });
      continue;
    }
    if (edge.entryTop) {
      const groups = topGroups.get(edge.tgtId) ?? [];
      const g = edge.group ?? edge.id;
      const tgtPortId2 = `${edge.tgtId}__top__${g}`;
      if (!sharedPorts.has(tgtPortId2)) {
        sharedPorts.add(tgtPortId2);
        const offset = 0.5 + (groups.indexOf(g) - (groups.length - 1) / 2) * 14 / tgt.w;
        if (!nodePortsMap.has(edge.tgtId)) nodePortsMap.set(edge.tgtId, []);
        nodePortsMap.get(edge.tgtId).push({ id: tgtPortId2, nodeId: edge.tgtId, side: "top", offset, stub: stubFor(edge) });
      }
      const srcFrame = nodeMap.get(edge.srcId)?.parentId ?? "";
      const tgtFrame = nodeMap.get(edge.tgtId)?.parentId ?? "";
      const kind = edge.group ?? "";
      const gathering = gatheringOf(edge);
      const exit = exitOf(edge);
      if (exit) {
        router.addConnection({
          id: `${edge.id}::exit`,
          sourcePortId: srcPortId,
          targetPortId: `${exit.id}__in`,
          groups: [`${exit.id}__in`, srcPortId],
          zones: [...getAncestors(edge.srcId)]
        });
        const destPortId = gathering ? gatherPort(gathering, exit.x) : tgtPortId2;
        const legId = `${exit.id}::to::${destPortId}`;
        if (!exitedOut.has(legId)) {
          exitedOut.add(legId);
          router.addConnection({
            id: legId,
            sourcePortId: `${exit.id}__out`,
            targetPortId: destPortId,
            groups: gathering ? [destPortId, `out:${srcFrame}:${kind}`] : [destPortId, `out:${srcFrame}:${kind}`, `in:${tgtFrame}:${kind}`],
            zones: gathering ? [...getAncestors(edge.srcId)] : [...getAncestors(edge.srcId), ...getAncestors(edge.tgtId)]
          });
        }
      }
      if (gathering) {
        if (!exit) router.addConnection({
          id: `${edge.id}::gather`,
          sourcePortId: srcPortId,
          targetPortId: gatherPort(gathering, src.x + src.w / 2),
          groups: [`${gathering.id}__in`, srcPortId, `out:${srcFrame}:${kind}`],
          zones: [...getAncestors(edge.srcId)]
        });
        if (!gatheredOut.has(gathering.id)) {
          gatheredOut.add(gathering.id);
          router.addConnection({
            id: `${gathering.id}::in`,
            sourcePortId: `${gathering.id}__out`,
            targetPortId: tgtPortId2,
            groups: [tgtPortId2],
            zones: [...getAncestors(edge.tgtId)]
          });
        }
        continue;
      }
      if (!exit) router.addConnection({
        id: edge.id,
        sourcePortId: srcPortId,
        targetPortId: tgtPortId2,
        groups: [tgtPortId2, srcPortId, `out:${srcFrame}:${kind}`, `in:${tgtFrame}:${kind}`],
        zones: [...getAncestors(edge.srcId), ...getAncestors(edge.tgtId)]
      });
      continue;
    }
    const tgtSide = freeSide(tgt, src, nodes, margin);
    const tgtPortId = `${edge.id}__tgt`;
    const altPortIds = [];
    const allEdgesToTgt = edgesByTarget.get(edge.tgtId);
    const idx = allEdgesToTgt.indexOf(edge.id);
    const count = allEdgesToTgt.length;
    const sides = ["top", "left", "right"];
    const orderedSides = [tgtSide, ...sides.filter((s) => s !== tgtSide)].filter(
      (s) => s === "top" || s === "left" || s === "right"
    );
    if (!nodePortsMap.has(edge.tgtId)) nodePortsMap.set(edge.tgtId, []);
    for (let i = 0; i < orderedSides.length; i++) {
      const side = orderedSides[i];
      let offset;
      if (side === "top") {
        offset = count === 1 ? 0.5 : 0.2 + 0.6 * idx / (count - 1);
      } else {
        const headerTop = HEADER_HEIGHT * 0.2 / tgt.h;
        const headerBot = HEADER_HEIGHT * 0.8 / tgt.h;
        offset = count === 1 ? Math.min(0.5, HEADER_HEIGHT / 2 / tgt.h) : headerTop + (headerBot - headerTop) * idx / (count - 1);
      }
      const portId = i === 0 ? tgtPortId : `${edge.id}__tgt_alt${i}`;
      nodePortsMap.get(edge.tgtId).push({ id: portId, nodeId: edge.tgtId, side, offset, stub: stubFor(edge) });
      if (i > 0) altPortIds.push(portId);
    }
    router.addConnection({
      id: edge.id,
      sourcePortId: srcPortId,
      targetPortId: tgtPortId,
      alternativeTargetPortIds: altPortIds.length > 0 ? altPortIds : void 0
    });
  }
  for (const [nId, ports] of nodePortsMap) {
    const n = nodeMap.get(nId);
    if (!addedNodes.has(nId)) {
      router.addNode({
        id: nId,
        rect: { x: n.x, y: n.y, width: n.w, height: n.h },
        ports
      });
      addedNodes.add(nId);
    }
  }
  const routeResult = router.route();
  const result = /* @__PURE__ */ new Map();
  const pathOf = (id) => routeResult.paths.find((p) => p.connectionId === id)?.points;
  for (const edge of edges) {
    const bundled = edge.entryTop && edge.targetPortY == null;
    const g = bundled ? gatheringOf(edge) : null;
    const x = bundled ? exitOf(edge) : null;
    let points;
    if (x) {
      const toExit = pathOf(`${edge.id}::exit`);
      const out = pathOf(`${x.id}::to::${g ? gatherPort(g, x.x) : `${edge.tgtId}__top__${edge.group ?? edge.id}`}`);
      points = toExit && out ? joinAt(toExit, out, x) : void 0;
    } else {
      points = g ? pathOf(`${edge.id}::gather`) : pathOf(edge.id);
    }
    if (g && points) {
      const inside = pathOf(`${g.id}::in`);
      points = inside ? joinAt(points, inside, g) : void 0;
    }
    if (points && points.length >= 2) {
      const d = "M" + points.map((p) => `${p.x},${p.y}`).join(" L");
      result.set(edge.id, { path: points, d });
    }
  }
  return result;
}
function joinAt(there, on, at) {
  const a = there.slice(0, -1).map((p) => ({ ...p }));
  const b = on.slice(1).map((p) => ({ ...p }));
  const n = there.length;
  const across = n > 1 && Math.abs(there[n - 1].y - there[n - 2].y) < 1e-6;
  const inAxis = across ? "y" : "x";
  const av = a[a.length - 1]?.[inAxis];
  for (let k = a.length - 1; k >= 0 && Math.abs(a[k][inAxis] - av) < 1e-6; k--) a[k][inAxis] = at[inAxis];
  const down = on.length > 1 && Math.abs(on[0].x - on[1].x) < 1e-6;
  const axis = down ? "x" : "y";
  const bv = b[0]?.[axis];
  for (let k = 0; k < b.length && Math.abs(b[k][axis] - bv) < 1e-6; k++) b[k][axis] = at[axis];
  return [...a, { x: at.x, y: at.y }, ...b];
}
function sidesTowards(from, to) {
  const dx = to.x + to.w / 2 - (from.x + from.w / 2);
  const dy = to.y + to.h / 2 - (from.y + from.h / 2);
  const horizontal = dx > 0 ? ["right", "left"] : ["left", "right"];
  const vertical = dy > 0 ? ["bottom", "top"] : ["top", "bottom"];
  return Math.abs(dx) > Math.abs(dy) ? [horizontal[0], vertical[0], vertical[1], horizontal[1]] : [vertical[0], horizontal[0], horizontal[1], vertical[1]];
}
const STUB = 24;
function freeSide(from, to, all, berth, order = sidesTowards(from, to)) {
  for (const side of order) {
    const p = portOut(from, side);
    const blocked = all.some((n) => n !== from && n !== to && n.id !== from.parentId && n.id !== to.parentId && p.x > n.x - berth && p.x < n.x + n.w + berth && p.y > n.y - berth && p.y < n.y + n.h + berth);
    if (!blocked) return side;
  }
  return order[0];
}
function portOut(n, side) {
  const cx = n.x + n.w / 2, cy = n.y + n.h / 2;
  switch (side) {
    case "top":
      return { x: cx, y: n.y - STUB };
    case "bottom":
      return { x: cx, y: n.y + n.h + STUB };
    case "left":
      return { x: n.x - STUB, y: cy };
    case "right":
      return { x: n.x + n.w + STUB, y: cy };
  }
}

const _hoisted_1$a = ["id"];
const _hoisted_2$a = ["transform"];
const _hoisted_3$9 = ["transform", "data-node-id", "onPointerdown", "onClick", "onDblclick"];
const _hoisted_4$9 = ["width", "height"];
const _hoisted_5$9 = ["width", "height"];
const _hoisted_6$8 = ["y1", "x2", "y2"];
const _hoisted_7$7 = ["x"];
const _hoisted_8$7 = ["x"];
const _hoisted_9$7 = ["x"];
const _hoisted_10$7 = ["x"];
const _hoisted_11$7 = ["x"];
const _hoisted_12$7 = ["transform"];
const _hoisted_13$7 = ["x", "width"];
const _hoisted_14$7 = ["x"];
const _hoisted_15$7 = ["transform"];
const _hoisted_16$7 = ["onMouseenter"];
const _hoisted_17$7 = ["d"];
const _hoisted_18$7 = ["d", "marker-start", "marker-end"];
const _hoisted_19$6 = ["x", "y", "text-anchor"];
const _hoisted_20$6 = ["x", "y", "text-anchor"];
const _hoisted_21$5 = ["transform"];
const _hoisted_22$5 = ["x", "width"];
const _hoisted_23$5 = {
  y: "3",
  "text-anchor": "middle"
};
const _hoisted_24$4 = ["transform"];
const _hoisted_25$3 = ["x", "width"];
const _hoisted_26$3 = {
  y: "3",
  "text-anchor": "middle"
};
const _hoisted_27$2 = ["transform", "onMouseenter"];
const _hoisted_28$1 = ["x", "width"];
const _hoisted_29$1 = ["cx"];
const _hoisted_30$1 = ["transform", "data-node-id", "onPointerdown", "onClick", "onDblclick", "onMouseenter"];
const _hoisted_31$1 = ["width", "height"];
const _hoisted_32$1 = ["width", "height"];
const _hoisted_33$1 = ["y1", "x2", "y2"];
const _hoisted_34$1 = ["cx"];
const _hoisted_35$1 = ["x"];
const _hoisted_36$1 = ["x"];
const _hoisted_37$1 = ["x"];
const _hoisted_38$1 = ["x"];
const _hoisted_39$1 = ["x"];
const _hoisted_40$1 = ["transform"];
const _hoisted_41$1 = ["x", "width"];
const _hoisted_42$1 = ["x"];
const _hoisted_43$1 = ["transform"];
const _hoisted_44 = ["transform"];
const _hoisted_45 = ["x2"];
const _hoisted_46 = ["width", "height"];
const _hoisted_47 = {
  x: "26",
  y: "12",
  class: "col-sub"
};
const _hoisted_48 = ["x"];
const _hoisted_49 = ["x"];
const _hoisted_50 = ["x2"];
const _hoisted_51 = ["width", "height"];
const _hoisted_52 = ["width", "height"];
const _hoisted_53 = ["width", "height", "onMouseenter"];
const _hoisted_54 = ["cx", "cy"];
const _hoisted_55 = {
  key: 5,
  x: "4",
  y: "14",
  class: "key-icon"
};
const _hoisted_56 = {
  key: 6,
  x: "13",
  y: "14",
  class: "fk-icon"
};
const _hoisted_57 = ["x"];
const _hoisted_58 = {
  key: 7,
  x: "11",
  y: "14",
  class: "op-icon"
};
const _hoisted_59 = ["x"];
const _hoisted_60 = ["x"];
const _hoisted_61 = ["x"];
const _hoisted_62 = ["x"];
const _hoisted_63 = ["x"];
const _hoisted_64 = ["x"];
const _hoisted_65 = ["d"];
const _hoisted_66 = ["d"];
const _hoisted_67 = ["d"];
const _hoisted_68 = ["cx", "cy"];
const _hoisted_69 = ["d"];
const _hoisted_70 = ["cx", "cy"];
const _hoisted_71 = ["cx", "cy"];
const _hoisted_72 = {
  key: 0,
  class: "note"
};
const _hoisted_73 = ["x1", "y1", "x2", "y2"];
const _hoisted_74 = ["cx", "cy"];
const _hoisted_75 = ["transform"];
const _hoisted_76 = ["width", "height"];
const _hoisted_77 = ["d"];
const _hoisted_78 = {
  x: "16",
  y: "31",
  class: "note-text"
};
const _hoisted_79 = ["dy"];
const _hoisted_80 = ["x1", "y1", "x2", "y2"];
const ARROW_LENGTH = 16;
const TSROUTER_LIMIT = 50;
const NOTE_COLS = 36;
const NOTE_LINES = 8;
const _sfc_main$b = /* @__PURE__ */ defineComponent({
  __name: "DiagramRenderer",
  props: {
    laidOut: {},
    nodeIndex: {},
    edgeMeta: {},
    renderVersion: {},
    portNodeMap: {},
    highlightId: {},
    wheelZoomNeedsModifier: { type: Boolean },
    editable: { type: Boolean },
    tool: {}
  },
  emits: ["navigate", "open", "move", "place", "connect"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const emit = __emit;
    function onNodeClick(node, e) {
      if (suppressClick) {
        suppressClick = false;
        return;
      }
      if (props.editable && props.tool && props.tool !== "select" && props.tool !== "connect") {
        const p = e ? diagramPoint(e) : { x: node.x, y: node.y };
        const ref3 = props.nodeIndex.get(node.id);
        emit("place", p.x, p.y, ref3?.obj ?? null);
        return;
      }
      const ref2 = props.nodeIndex.get(node.id);
      if (ref2) emit("navigate", ref2.obj);
    }
    function onNodeOpen(node) {
      const ref2 = props.nodeIndex.get(node.id);
      if (ref2) emit("open", ref2.obj);
    }
    const { view, onWheel, onPanStart, onPanMove, onPanEnd, fitToContent } = usePanZoom();
    const svgEl = ref(null);
    const dragging = ref(null);
    const connecting = ref(null);
    let suppressClick = false;
    let panStart = null;
    function swallowNextClick() {
      suppressClick = true;
      setTimeout(() => {
        suppressClick = false;
      }, 0);
    }
    function capturePointer(e) {
      try {
        svgEl.value?.setPointerCapture(e.pointerId);
      } catch {
      }
    }
    function diagramPoint(e) {
      const rect = svgEl.value?.getBoundingClientRect();
      const px = e.clientX - (rect?.left ?? 0);
      const py = e.clientY - (rect?.top ?? 0);
      return { x: (px - view.x) / view.scale, y: (py - view.y) / view.scale };
    }
    function onNodePointerDown(node, e) {
      if (!props.editable || e.button !== 0) return;
      const tool = props.tool ?? "select";
      if (tool === "connect") {
        e.stopPropagation();
        e.preventDefault();
        const p = diagramPoint(e);
        connecting.value = { id: node.id, x: p.x, y: p.y };
        capturePointer(e);
        return;
      }
      if (tool !== "select") return;
      e.stopPropagation();
      e.preventDefault();
      dragging.value = { id: node.id, dx: 0, dy: 0, startX: e.clientX, startY: e.clientY, moved: false };
      capturePointer(e);
    }
    function onSvgPointerDown(e) {
      if (e.button === 0 || e.button === 1) panStart = { x: e.clientX, y: e.clientY };
      onPanStart(e);
    }
    function onSvgPointerMove(e) {
      const d = dragging.value;
      if (d) {
        d.dx = (e.clientX - d.startX) / view.scale;
        d.dy = (e.clientY - d.startY) / view.scale;
        if (Math.abs(e.clientX - d.startX) > 2 || Math.abs(e.clientY - d.startY) > 2) d.moved = true;
        return;
      }
      const c = connecting.value;
      if (c) {
        const p = diagramPoint(e);
        c.x = p.x;
        c.y = p.y;
        return;
      }
      onPanMove(e);
    }
    function nodeAt(x, y) {
      let best = null;
      let bestArea = Infinity;
      for (const n of nodes.value) {
        if (x < n.x || y < n.y || x > n.x + n.w || y > n.y + n.h) continue;
        const area = n.w * n.h;
        if (area < bestArea) {
          best = n;
          bestArea = area;
        }
      }
      return best;
    }
    function onSvgPointerUp(e) {
      const d = dragging.value;
      if (d) {
        dragging.value = null;
        if (d.moved) {
          swallowNextClick();
          const ref2 = props.nodeIndex.get(d.id);
          if (ref2) emit("move", ref2.obj, d.dx, d.dy);
        }
        return;
      }
      const c = connecting.value;
      if (c) {
        connecting.value = null;
        swallowNextClick();
        const target = nodeAt(c.x, c.y);
        const from = props.nodeIndex.get(c.id);
        const to = target ? props.nodeIndex.get(target.id) : null;
        if (from && to && from.obj !== to.obj) emit("connect", from.obj, to.obj);
        return;
      }
      if (panStart && (Math.abs(e.clientX - panStart.x) > 2 || Math.abs(e.clientY - panStart.y) > 2)) swallowNextClick();
      panStart = null;
      onPanEnd();
    }
    function onSvgPointerCancel() {
      dragging.value = null;
      connecting.value = null;
      panStart = null;
      onPanEnd();
    }
    function onSvgClick(e) {
      if (suppressClick) {
        suppressClick = false;
        return;
      }
      if (!props.editable) return;
      const p = diagramPoint(e);
      const n = nodeAt(p.x, p.y);
      emit("place", p.x, p.y, n ? props.nodeIndex.get(n.id)?.obj ?? null : null);
    }
    const bandStart = computed(() => {
      const c = connecting.value;
      if (!c) return null;
      const n = nodes.value.find((x) => x.id === c.id);
      return n ? { x: n.x + n.w / 2, y: n.y + n.h / 2 } : null;
    });
    function onWheelEvent(e) {
      if (props.wheelZoomNeedsModifier && !e.ctrlKey && !e.metaKey) return;
      onWheel(e);
    }
    const nodeParentId = /* @__PURE__ */ new Map();
    const nodes = computed(() => {
      void props.renderVersion;
      const g = props.laidOut;
      if (!g) return [];
      const out = [];
      nodeParentId.clear();
      const d = dragging.value;
      const walk = (parent, offX, offY, parentNodeId, shifted = false) => {
        for (const c of parent.children ?? []) {
          const drag = shifted || d?.id === c.id;
          const x = offX + (c.x ?? 0) + (drag && !shifted ? d.dx : 0);
          const y = offY + (c.y ?? 0) + (drag && !shifted ? d.dy : 0);
          if (parentNodeId) nodeParentId.set(c.id, parentNodeId);
          const ref2 = props.nodeIndex.get(c.id);
          if (ref2) {
            const nv = resolveNodeView(ref2.obj, ref2.mapping, ref2.ctx);
            const nodeItems = layoutNode(nv).items;
            const bc = countBrackets(nodeItems) + connectorCount(nodeItems);
            out.push({
              id: c.id,
              x,
              y,
              w: c.width ?? MIN_NODE_W,
              h: c.height ?? HEADER_H + ROW_H,
              name: nv.title,
              stereotype: nv.stereotype,
              subtitle: nv.subtitle,
              icon: nv.icon,
              headerColor: nodeHeaderColor(ref2.mapping),
              items: nodeItems,
              container: (c.children?.length ?? 0) > 0,
              bracketLane: bc > 0 ? 6 + bc * 9 : 0,
              highlighted: isHighlighted(ref2.obj),
              headerBadges: nv.headerBadges,
              italic: nv.italic,
              note: ref2.note ?? ""
            });
          } else if (c.children?.length) {
            out.push({
              id: c.id,
              x,
              y,
              w: c.width ?? MIN_NODE_W,
              h: c.height ?? HEADER_H,
              name: c.labels?.[0]?.text ?? "",
              stereotype: "",
              subtitle: "",
              icon: "",
              headerColor: "#475569",
              items: [],
              container: true,
              bracketLane: 0,
              highlighted: false,
              headerBadges: [],
              italic: false,
              note: ""
            });
          }
          walk(c, x, y, c.id, drag);
        }
      };
      walk(g, 0, 0);
      return out;
    });
    function isHighlighted(obj) {
      if (!props.highlightId) return false;
      return nodeId(obj) === props.highlightId;
    }
    const containerNodes = computed(() => nodes.value.filter((n) => n.container));
    const leafNodes = computed(() => nodes.value.filter((n) => !n.container));
    function computeNodeCols(items, w, bracketLane) {
      let hasKey = false, hasFk = false, hasOp = false, hasMarker = false, hasMult = false, maxBadges = 0;
      for (const item of items) {
        if (item.type === "row") {
          if (item.row.key) hasKey = true;
          if (item.row.fk) hasFk = true;
          if (item.row.op) hasOp = true;
          if (item.row.marker) hasMarker = true;
          if (item.row.multiplicity) hasMult = true;
          if (item.row.badges.length > maxBadges) maxBadges = item.row.badges.length;
        }
      }
      let maxGlyphs = 0;
      for (const item of items) if (item.type === "row") maxGlyphs = Math.max(maxGlyphs, item.row.glyphs.length);
      const labelX = (hasKey || hasFk ? 26 : hasOp ? 22 : maxGlyphs ? 8 : 12) + maxGlyphs * 12;
      const R = w - bracketLane - 8;
      const markerX = R - 5;
      let right = hasMarker ? R - 14 : R;
      const badgeStart = right - maxBadges * 13;
      if (maxBadges) right = badgeStart - 4;
      const multX = right;
      const typeX = multX - (hasMult ? 34 : 2);
      return { labelX, typeX, multX, badgeStart, markerX };
    }
    const nodeColsMap = computed(() => {
      const m = /* @__PURE__ */ new Map();
      for (const n of nodes.value) m.set(n.id, computeNodeCols(n.items, n.w, n.bracketLane));
      return m;
    });
    function countBrackets(items) {
      const counts = /* @__PURE__ */ new Map();
      for (const item of items) {
        if (item.type === "row" && item.row.rowObjId) {
          counts.set(item.row.rowObjId, (counts.get(item.row.rowObjId) ?? 0) + 1);
        }
      }
      let n = 0;
      for (const c of counts.values()) if (c >= 2) n++;
      return n;
    }
    function computeBrackets(node) {
      const byId = /* @__PURE__ */ new Map();
      for (const item of node.items) {
        if (item.type === "row" && item.row.rowObjId) {
          const arr = byId.get(item.row.rowObjId);
          if (arr) arr.push(HEADER_H + item.y + ROW_H / 2);
          else byId.set(item.row.rowObjId, [HEADER_H + item.y + ROW_H / 2]);
        }
      }
      const brackets = [];
      let bracketIdx = 0;
      for (const positions of byId.values()) {
        if (positions.length >= 2) {
          brackets.push({
            topY: positions[0],
            bottomY: positions[positions.length - 1],
            x: node.w - node.bracketLane + 2 + bracketIdx * 9
          });
          bracketIdx++;
        }
      }
      const rowY = /* @__PURE__ */ new Map();
      for (const item of node.items) {
        if (item.type === "row" && item.row.rowObjId && !rowY.has(item.row.rowObjId)) rowY.set(item.row.rowObjId, HEADER_H + item.y + ROW_H / 2);
      }
      for (const item of node.items) {
        if (item.type !== "row") continue;
        const ys = item.row.links.map((l) => rowY.get(l)).filter((y) => y != null);
        if (!ys.length) continue;
        const sourceY = HEADER_H + item.y + ROW_H / 2;
        const all = [...ys, sourceY];
        brackets.push({
          topY: Math.min(...all),
          bottomY: Math.max(...all),
          x: node.w - node.bracketLane + 2 + bracketIdx * 9,
          ticks: ys,
          sourceY,
          color: item.row.color || void 0
        });
        bracketIdx++;
      }
      return brackets;
    }
    const DECO = {
      OPEN_ARROW: "url(#mk-assoc)",
      TRIANGLE_HOLLOW: "url(#mk-inherit)",
      TRIANGLE_FILLED: "url(#mk-tri-filled)",
      DIAMOND_HOLLOW: "url(#mk-diamond-hollow)",
      DIAMOND_FILLED: "url(#mk-diamond-filled)",
      NONE: ""
    };
    function edgeStyle(meta) {
      const kind = meta?.kind ?? "";
      const base = kind === "INHERITANCE" ? "edge-inherit" : kind === "ASSOCIATION" ? "edge-assoc" : kind === "DEPENDENCY" ? "edge-dep" : "edge-fk";
      const cls = meta?.lineStyle === "DASHED" ? `${base} edge-dashed` : meta?.lineStyle === "SOLID" ? `${base} edge-solid` : base;
      const start = DECO[meta?.sourceDecoration ?? ""] ?? "";
      let end = DECO[meta?.targetDecoration ?? ""] ?? "";
      if (!meta?.sourceDecoration && !meta?.targetDecoration) {
        if (kind === "INHERITANCE") end = "url(#mk-inherit)";
        else if (kind === "ASSOCIATION" || kind === "DEPENDENCY") end = "url(#mk-assoc)";
      }
      return { cls, start, end };
    }
    function onBorder(n, x, y) {
      const cx = n.x + n.w / 2, cy = n.y + n.h / 2;
      const dx = x - cx, dy = y - cy;
      if (!dx && !dy) return { x: cx, y: cy };
      const scale = Math.min(dx ? n.w / 2 / Math.abs(dx) : Infinity, dy ? n.h / 2 / Math.abs(dy) : Infinity);
      return { x: cx + dx * scale, y: cy + dy * scale };
    }
    function straightEdges(nodeRects, edgeInputs) {
      const nodeMap = /* @__PURE__ */ new Map();
      for (const n of nodeRects) nodeMap.set(n.id, n);
      const result = /* @__PURE__ */ new Map();
      for (const edge of edgeInputs) {
        const src = nodeMap.get(edge.srcId);
        const tgt = nodeMap.get(edge.tgtId);
        if (!src || !tgt) continue;
        const s0 = onBorder(src, tgt.x + tgt.w / 2, tgt.y + tgt.h / 2);
        const t0 = onBorder(tgt, src.x + src.w / 2, src.y + src.h / 2);
        result.set(edge.id, { path: [s0, t0], d: `M${s0.x},${s0.y} L${t0.x},${t0.y}` });
      }
      return result;
    }
    function alongEdge(path, atEnd, dist) {
      if (path.length === 0) return { x: 0, y: 0 };
      const pts = atEnd ? [...path].reverse() : path;
      let total = 0;
      for (let i = 0; i + 1 < pts.length; i++) total += Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
      let left = Math.min(dist, total / 2);
      for (let i = 0; i + 1 < pts.length; i++) {
        const a = pts[i], b = pts[i + 1];
        const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
        if (left <= len) return { x: a.x + (b.x - a.x) / len * left, y: a.y + (b.y - a.y) / len * left };
        left -= len;
      }
      return pts[pts.length - 1] ?? { x: 0, y: 0 };
    }
    function endsHorizontal(path, atEnd) {
      if (path.length < 2) return true;
      const a = atEnd ? path[path.length - 1] : path[0];
      const b = atEnd ? path[path.length - 2] : path[1];
      return Math.abs(b.x - a.x) >= Math.abs(b.y - a.y);
    }
    function cardinalityAt(path, atEnd) {
      const p = alongEdge(path, atEnd, ARROW_LENGTH + 8);
      return endsHorizontal(path, atEnd) ? { x: p.x, y: p.y + 9 } : { x: p.x - 11, y: p.y };
    }
    function endLabelAt(path, atEnd) {
      const p = alongEdge(path, atEnd, ARROW_LENGTH + 8);
      if (path.length < 2) return { ...p, anchor: "start" };
      const a = atEnd ? path[path.length - 1] : path[0];
      const b = atEnd ? path[path.length - 2] : path[1];
      return endsHorizontal(path, atEnd) ? { x: p.x, y: p.y - 6, anchor: b.x > a.x ? "start" : "end" } : { x: p.x + 6, y: p.y + 3, anchor: "start" };
    }
    const edgeColors = computed(() => {
      const set = /* @__PURE__ */ new Set();
      for (const m of props.edgeMeta.values()) if (m.color) set.add(m.color);
      return [...set];
    });
    const colorIndex = (c) => edgeColors.value.indexOf(c);
    const edges = computed(() => {
      const g = props.laidOut;
      if (!g) return [];
      const topLevel = nodes.value.filter((n) => !nodeParentId.has(n.id));
      const root = topLevel.length === 1 && topLevel[0].container ? topLevel[0] : null;
      const nodeRects = nodes.value.filter((n) => n !== root).map((n) => ({ id: n.id, x: n.x, y: n.y, w: n.w, h: n.h, parentId: nodeParentId.get(n.id) }));
      const elkEdges = [];
      const edgeOffset = /* @__PURE__ */ new Map();
      const gather = (n, ox, oy) => {
        for (const e of n.edges ?? []) {
          elkEdges.push(e);
          edgeOffset.set(e.id, { x: ox, y: oy });
        }
        for (const c of n.children ?? []) gather(c, ox + (c.x ?? 0), oy + (c.y ?? 0));
      };
      gather(g, 0, 0);
      const lifted = g.routeEdges;
      if (lifted) elkEdges.splice(0, elkEdges.length, ...lifted);
      const edgeInputs = elkEdges.map((e) => {
        const rawSrcId = e.sources?.[0];
        const tgtId = e.targets?.[0];
        const srcNodeId = props.portNodeMap.get(rawSrcId) ?? rawSrcId;
        const meta = props.edgeMeta.get(e.id);
        const entryTop = g.layoutOptions?.["gene.edgeEntry"] === "top";
        return { id: e.id, srcId: srcNodeId, tgtId, sourcePortY: meta?.sourcePortY, entryTop, group: entryTop ? `${meta?.kind ?? ""}${meta?.color ?? ""}` : void 0, kind: meta?.kind, targetPortY: meta?.targetPortY };
      });
      const elkRoutes = g.layoutOptions?.["gene.edgeRouting"] === "elk";
      const edgeMargin = Number(g.layoutOptions?.["gene.edgeMargin"]);
      const routeOptions = { margin: Number.isFinite(edgeMargin) && edgeMargin > 0 ? edgeMargin : void 0 };
      const routes = elkRoutes ? /* @__PURE__ */ new Map() : nodeRects.length <= TSROUTER_LIMIT ? routeAllEdges(nodeRects, edgeInputs, routeOptions) : straightEdges(nodeRects, edgeInputs);
      if (elkRoutes) {
        for (const e of elkEdges) {
          const sec = e.sections?.[0];
          const off = edgeOffset.get(e.id);
          if (!sec || !off) continue;
          const pts = [sec.startPoint, ...sec.bendPoints ?? [], sec.endPoint].map((p) => ({ x: p.x + off.x, y: p.y + off.y }));
          routes.set(e.id, { path: pts, d: "M" + pts.map((p) => `${p.x},${p.y}`).join(" L") });
        }
      }
      let unrouted = edgeInputs.filter((e) => !routes.has(e.id));
      if (unrouted.length && !elkRoutes && nodeRects.length <= TSROUTER_LIMIT) {
        for (const [id, r] of routeAllEdges(nodeRects, unrouted, routeOptions)) routes.set(id, r);
        unrouted = unrouted.filter((e) => !routes.has(e.id));
      }
      if (unrouted.length) for (const [id, r] of straightEdges(nodeRects, unrouted)) routes.set(id, r);
      const byId = new Map(edgeInputs.map((e) => [e.id, e]));
      const taken = nodes.value.filter((n) => n !== root && !n.container).map((n) => ({ x0: n.x, y0: n.y, x1: n.x + n.w, y1: n.y + n.h }));
      const list = elkEdges.map((e) => {
        const lbl = e.labels?.[0];
        const meta = props.edgeMeta.get(e.id);
        const { cls, start, end } = edgeStyle(meta);
        const route = routes.get(e.id);
        const path = route?.path ?? [];
        const sp = path[0] ?? { x: 0, y: 0 };
        const ep = path[path.length - 1] ?? { x: 0, y: 0 };
        const label = lbl?.text ?? "";
        const others = [...routes.entries()].filter(([id]) => id !== e.id).map(([, r]) => r.path);
        const at = placeLabel(path, label, others, taken);
        if (label && at.box) taken.push(at.box);
        const color = meta?.color ?? "";
        const colored = (m) => color && m === "url(#mk-assoc)" ? `url(#mk-assoc-c${colorIndex(color)})` : m;
        const input = byId.get(e.id);
        return {
          id: e.id,
          d: route?.d ?? "",
          path,
          lx: at.x,
          ly: at.y,
          color,
          srcId: input?.srcId ?? "",
          tgtId: input?.tgtId ?? "",
          start: colored(start),
          end: colored(end),
          label,
          cls,
          sp,
          ep,
          sourceCard: meta?.sourceCardinality ?? "",
          targetCard: meta?.targetCardinality ?? "",
          note: meta?.note ?? "",
          sourceLabel: meta?.sourceLabel ?? "",
          targetLabel: meta?.targetLabel ?? "",
          sl: endLabelAt(path, false),
          tl: endLabelAt(path, true),
          sc: cardinalityAt(path, false),
          tc: cardinalityAt(path, true),
          scd: endDirection(path, false),
          tcd: endDirection(path, true)
        };
      });
      spreadCards(list);
      return list;
    });
    function tagW(text) {
      return text.length * 5.5 + 12;
    }
    function crossings(box, paths, room = 4) {
      const x0 = box.x0 - room, y0 = box.y0 - room, x1 = box.x1 + room, y1 = box.y1 + room;
      let n = 0;
      for (const p of paths) {
        for (let i = 0; i + 1 < p.length; i++) {
          const a = p[i], b = p[i + 1];
          const sx0 = Math.min(a.x, b.x), sx1 = Math.max(a.x, b.x), sy0 = Math.min(a.y, b.y), sy1 = Math.max(a.y, b.y);
          if (sx1 >= x0 && sx0 <= x1 && sy1 >= y0 && sy0 <= y1) n++;
        }
      }
      return n;
    }
    function overlaps(box, boxes, room = 2) {
      return boxes.filter((b) => box.x1 + room >= b.x0 && box.x0 - room <= b.x1 && box.y1 + room >= b.y0 && box.y0 - room <= b.y1).length;
    }
    function placeLabel(path, text, others, taken) {
      if (path.length < 2 || !text) return { x: path[0]?.x ?? 0, y: path[0]?.y ?? 0 };
      const stretches = [];
      for (let i = 0; i + 1 < path.length; i++) {
        const a = path[i], b = path[i + 1];
        stretches.push({ a, b, len: Math.hypot(b.x - a.x, b.y - a.y), i });
      }
      stretches.sort((s, t) => t.len - s.len);
      const w = tagW(text), h = 14;
      const candidates = [];
      for (const s of stretches) {
        const horizontal = Math.abs(s.b.x - s.a.x) >= Math.abs(s.b.y - s.a.y);
        const cut = s.len < (horizontal ? w : h) + 8;
        const own = stretches.filter((o) => o.i !== s.i).map((o) => [o.a, o.b]);
        for (const f of [0.5, 0.3, 0.7, 0.15, 0.85]) {
          const x = s.a.x + (s.b.x - s.a.x) * f, y = s.a.y + (s.b.y - s.a.y) * f;
          candidates.push({ x, y, box: { x0: x - w / 2, y0: y - h / 2, x1: x + w / 2, y1: y + h / 2 }, cut, own });
        }
      }
      const cost = (c) => (c.cut ? 1 : 0) + crossings(c.box, others) + crossings(c.box, c.own) + overlaps(c.box, taken);
      let pick = candidates[0], best = Infinity;
      for (const c of candidates) {
        const k = cost(c);
        if (k === 0) {
          pick = c;
          break;
        }
        if (k < best) {
          best = k;
          pick = c;
        }
      }
      return { x: pick.x, y: pick.y, box: pick.box };
    }
    function endDirection(path, atEnd) {
      if (path.length < 2) return { x: 0, y: 0 };
      const a = atEnd ? path[path.length - 1] : path[0];
      const b = atEnd ? path[path.length - 2] : path[1];
      const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      return { x: (b.x - a.x) / len, y: (b.y - a.y) / len };
    }
    function spreadCards(list) {
      const spots = [];
      for (const edge of list) {
        for (const end of ["sc", "tc"]) {
          const text = end === "sc" ? edge.sourceCard : edge.targetCard;
          if (!text) continue;
          const p = edge[end];
          let spot = spots.find((s) => Math.abs(s.x - p.x) < 12 && Math.abs(s.y - p.y) < 12);
          if (!spot) spots.push(spot = { x: p.x, y: p.y, next: 0, texts: /* @__PURE__ */ new Set() });
          if (spot.texts.has(text)) {
            if (end === "sc") edge.sourceCard = "";
            else edge.targetCard = "";
            continue;
          }
          spot.texts.add(text);
          if (spot.next > 0) {
            const d = end === "sc" ? edge.scd : edge.tcd;
            const step = cardW(text) + 4;
            edge[end] = { x: p.x + d.x * step * spot.next, y: p.y + d.y * step * spot.next };
          }
          spot.next++;
        }
      }
    }
    const hoveredId = ref(null);
    const hoveredEdgeId = ref(null);
    const hoveredRow = ref(null);
    function enterRow(node, item) {
      if (item.type !== "row") return;
      hoveredRow.value = { note: item.row.note, x: node.x + node.w, y: node.y + HEADER_H + item.y + item.h / 2 };
    }
    const hoverRelated = computed(() => {
      const edgeId = hoveredEdgeId.value;
      if (edgeId) {
        const e = edges.value.find((x) => x.id === edgeId);
        if (!e) return null;
        const meta = props.edgeMeta.get(edgeId);
        const rows = /* @__PURE__ */ new Set();
        if (meta?.sourceRowId) rows.add(`${e.srcId}|${meta.sourceRowId}`);
        if (meta?.targetRowId) rows.add(`${e.tgtId}|${meta.targetRowId}`);
        return { nodes: /* @__PURE__ */ new Set([e.srcId, e.tgtId]), edges: /* @__PURE__ */ new Set([edgeId]), rows };
      }
      const id = hoveredId.value;
      if (!id) return null;
      const nodes2 = /* @__PURE__ */ new Set([id]);
      const edgeIds = /* @__PURE__ */ new Set();
      for (const e of edges.value) {
        if (e.srcId === id || e.tgtId === id) {
          edgeIds.add(e.id);
          nodes2.add(e.srcId);
          nodes2.add(e.tgtId);
        }
      }
      return { nodes: nodes2, edges: edgeIds, rows: /* @__PURE__ */ new Set() };
    });
    function rowHighlighted(nodeId, rowObjId) {
      return !!rowObjId && !!hoverRelated.value?.rows.has(`${nodeId}|${rowObjId}`);
    }
    function noteLines(text) {
      const lines = [];
      for (const para of text.split(/\r?\n/)) {
        let line = "";
        for (const word of para.split(/\s+/).filter(Boolean)) {
          if (line && line.length + 1 + word.length > NOTE_COLS) {
            lines.push(line);
            line = word;
          } else line = line ? `${line} ${word}` : word;
        }
        if (line) lines.push(line);
      }
      if (lines.length > NOTE_LINES) return [...lines.slice(0, NOTE_LINES - 1), lines[NOTE_LINES - 1].slice(0, NOTE_COLS - 1) + "…"];
      return lines;
    }
    const hoverNote = computed(() => {
      let text = "", ax = 0, ay = 0;
      if (hoveredRow.value?.note) {
        text = hoveredRow.value.note;
        ax = hoveredRow.value.x;
        ay = hoveredRow.value.y;
      } else if (hoveredEdgeId.value) {
        const e = edges.value.find((x2) => x2.id === hoveredEdgeId.value);
        if (!e) return null;
        text = props.edgeMeta.get(e.id)?.note ?? "";
        if (e.label) {
          ax = e.lx + tagW(e.label) / 2;
          ay = e.ly - 7;
        } else {
          const m = midpoint(e.path);
          if (!m) return null;
          ax = m.x;
          ay = m.y;
        }
      } else if (hoveredId.value) {
        const n = nodes.value.find((x2) => x2.id === hoveredId.value);
        if (!n) return null;
        text = n.note;
        ax = n.x + n.w;
        ay = n.y;
      }
      if (!text) return null;
      const lines = noteLines(text);
      const w = Math.max(...lines.map((l) => l.length)) * 5.5 + 30;
      const h = lines.length * 13 + 32;
      const x = ax + 36, y = ay - h - 28;
      return { lines, x, y, w, h, ax, ay, lx: x, ly: y + h };
    });
    function midpoint(path) {
      if (path.length < 2) return null;
      const i = Math.floor((path.length - 1) / 2);
      return { x: (path[i].x + path[i + 1].x) / 2, y: (path[i].y + path[i + 1].y) / 2 };
    }
    function nodeDimmed(id) {
      const r = hoverRelated.value;
      return !!r && !r.nodes.has(id);
    }
    function edgeDimmed(id) {
      const r = hoverRelated.value;
      return !!r && !r.edges.has(id);
    }
    function edgeRelated(id) {
      return !!hoverRelated.value?.edges.has(id);
    }
    function headerBadgeW(text) {
      return Math.max(22, text.length * 6 + 12);
    }
    function headerBadgeOffset(badges, index) {
      let x = 0;
      for (let i = 0; i < index; i++) x += headerBadgeW(badges[i].icon) + 4;
      return x;
    }
    function cardW(text) {
      return Math.max(12, text.length * 5.5 + 6);
    }
    const viewTransform = computed(() => `translate(${view.x}, ${view.y}) scale(${view.scale})`);
    __expose({ fitToContent, view });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(
        "svg",
        {
          ref_key: "svgEl",
          ref: svgEl,
          class: normalizeClass(["diagram-svg", { editable: __props.editable, [`tool-${__props.tool ?? "select"}`]: __props.editable }]),
          onWheel: onWheelEvent,
          onPointerdown: onSvgPointerDown,
          onPointermove: onSvgPointerMove,
          onPointerup: onSvgPointerUp,
          onPointercancel: onSvgPointerCancel,
          onLostpointercapture: onSvgPointerCancel,
          onClick: onSvgClick
        },
        [
          createElementVNode("defs", null, [
            _cache[4] || (_cache[4] = createElementVNode(
              "marker",
              {
                id: "mk-inherit",
                viewBox: "0 0 12 12",
                refX: "11",
                refY: "6",
                markerWidth: "14",
                markerHeight: "14",
                orient: "auto-start-reverse"
              },
              [
                createElementVNode("path", {
                  d: "M1,1 L11,6 L1,11 Z",
                  class: "mk-hollow"
                })
              ],
              -1
              /* CACHED */
            )),
            _cache[5] || (_cache[5] = createElementVNode(
              "marker",
              {
                id: "mk-assoc",
                viewBox: "0 0 10 10",
                refX: "9",
                refY: "5",
                markerWidth: "11",
                markerHeight: "11",
                orient: "auto-start-reverse"
              },
              [
                createElementVNode("path", {
                  d: "M1,1 L9,5 L1,9",
                  class: "mk-open"
                })
              ],
              -1
              /* CACHED */
            )),
            createCommentVNode(" The open arrow once per edge colour, so the arrow takes its line's colour "),
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(unref(edgeColors), (c, i) => {
                return openBlock(), createElementBlock("marker", {
                  id: `mk-assoc-c${i}`,
                  key: c,
                  viewBox: "0 0 10 10",
                  refX: "9",
                  refY: "5",
                  markerWidth: "11",
                  markerHeight: "11",
                  orient: "auto-start-reverse"
                }, [
                  createElementVNode(
                    "path",
                    {
                      d: "M1,1 L9,5 L1,9",
                      class: "mk-open",
                      style: normalizeStyle({ stroke: c })
                    },
                    null,
                    4
                    /* STYLE */
                  )
                ], 8, _hoisted_1$a);
              }),
              128
              /* KEYED_FRAGMENT */
            )),
            _cache[6] || (_cache[6] = createStaticVNode('<marker id="mk-tri-filled" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto-start-reverse" data-v-1db52597><path d="M1,1 L11,6 L1,11 Z" class="mk-filled" data-v-1db52597></path></marker><marker id="mk-diamond-hollow" viewBox="0 0 16 12" refX="15" refY="6" markerWidth="16" markerHeight="12" orient="auto-start-reverse" data-v-1db52597><path d="M1,6 L8,1 L15,6 L8,11 Z" class="mk-hollow" data-v-1db52597></path></marker><marker id="mk-diamond-filled" viewBox="0 0 16 12" refX="15" refY="6" markerWidth="16" markerHeight="12" orient="auto-start-reverse" data-v-1db52597><path d="M1,6 L8,1 L15,6 L8,11 Z" class="mk-filled" data-v-1db52597></path></marker>', 3)),
            createCommentVNode(" Highlight glow filter "),
            createCommentVNode(" Soft shadow under a note card "),
            _cache[7] || (_cache[7] = createElementVNode(
              "filter",
              {
                id: "note-shadow",
                x: "-10%",
                y: "-10%",
                width: "120%",
                height: "130%"
              },
              [
                createElementVNode("feDropShadow", {
                  dx: "0",
                  dy: "2",
                  stdDeviation: "3",
                  "flood-opacity": "0.25"
                })
              ],
              -1
              /* CACHED */
            )),
            _cache[8] || (_cache[8] = createElementVNode(
              "filter",
              {
                id: "highlight-glow",
                x: "-20%",
                y: "-20%",
                width: "140%",
                height: "140%"
              },
              [
                createElementVNode("feDropShadow", {
                  dx: "0",
                  dy: "0",
                  stdDeviation: "4",
                  "flood-opacity": "0.5",
                  class: "highlight-shadow"
                })
              ],
              -1
              /* CACHED */
            ))
          ]),
          createElementVNode("g", { transform: unref(viewTransform) }, [
            createCommentVNode(" containers "),
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(unref(containerNodes), (node) => {
                return openBlock(), createElementBlock("g", {
                  key: node.id,
                  transform: `translate(${node.x}, ${node.y})`,
                  class: normalizeClass(["node clickable", { highlighted: node.highlighted, dimmed: nodeDimmed(node.id) }]),
                  "data-node-id": node.id,
                  onPointerdown: ($event) => onNodePointerDown(node, $event),
                  onClick: withModifiers(($event) => onNodeClick(node, $event), ["stop"]),
                  onDblclick: withModifiers(($event) => onNodeOpen(node), ["stop"])
                }, [
                  createElementVNode("rect", {
                    class: "frame frame-container",
                    x: "0",
                    y: "0",
                    width: node.w,
                    height: node.h,
                    rx: "4",
                    ry: "4"
                  }, null, 8, _hoisted_4$9),
                  createElementVNode("rect", {
                    class: "header",
                    x: "0",
                    y: "0",
                    width: node.w,
                    height: unref(HEADER_H),
                    rx: "4",
                    ry: "4",
                    style: normalizeStyle({ fill: node.headerColor, fillOpacity: 0.16 })
                  }, null, 12, _hoisted_5$9),
                  createElementVNode("line", {
                    x1: "0",
                    y1: unref(HEADER_H),
                    x2: node.w,
                    y2: unref(HEADER_H),
                    class: "header-rule",
                    style: normalizeStyle({ stroke: node.headerColor })
                  }, null, 12, _hoisted_6$8),
                  node.icon ? (openBlock(), createElementBlock(
                    "text",
                    {
                      key: 0,
                      x: "11",
                      y: "22",
                      class: "type-icon",
                      style: normalizeStyle({ fill: node.headerColor })
                    },
                    toDisplayString(node.icon),
                    5
                    /* TEXT, STYLE */
                  )) : createCommentVNode("v-if", true),
                  node.subtitle ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 1 },
                    [
                      createElementVNode("text", {
                        x: node.icon ? 28 : 10,
                        y: "15",
                        class: normalizeClass(["title-dark", { italic: node.italic }])
                      }, toDisplayString(node.name), 11, _hoisted_7$7),
                      createElementVNode("text", {
                        x: node.icon ? 28 : 10,
                        y: "27",
                        class: "subtitle-dim"
                      }, toDisplayString(node.subtitle), 9, _hoisted_8$7)
                    ],
                    64
                    /* STABLE_FRAGMENT */
                  )) : node.stereotype ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 2 },
                    [
                      createElementVNode("text", {
                        x: node.icon ? 28 : 10,
                        y: "14",
                        class: "kind"
                      }, toDisplayString(node.stereotype), 9, _hoisted_9$7),
                      createElementVNode("text", {
                        x: node.icon ? 28 : 10,
                        y: "27",
                        class: normalizeClass(["title-dark", { italic: node.italic }])
                      }, toDisplayString(node.name), 11, _hoisted_10$7)
                    ],
                    64
                    /* STABLE_FRAGMENT */
                  )) : (openBlock(), createElementBlock("text", {
                    key: 3,
                    x: node.icon ? 28 : 10,
                    y: "21",
                    class: normalizeClass(["title-dark", { italic: node.italic }])
                  }, toDisplayString(node.name), 11, _hoisted_11$7)),
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(node.headerBadges, (b, bi) => {
                      return openBlock(), createElementBlock("g", {
                        key: `hb-${bi}`,
                        class: "header-badge",
                        transform: `translate(${node.w - 8 - headerBadgeOffset(node.headerBadges, bi)}, 9)`
                      }, [
                        createElementVNode("rect", {
                          x: -headerBadgeW(b.icon),
                          y: "0",
                          width: headerBadgeW(b.icon),
                          height: "15",
                          rx: "7.5",
                          style: normalizeStyle({ fill: `color-mix(in srgb, ${b.color || "#f59e0b"} 25%, var(--diagram-surface))`, stroke: b.color || "#f59e0b" })
                        }, null, 12, _hoisted_13$7),
                        createElementVNode("text", {
                          x: -headerBadgeW(b.icon) / 2,
                          y: "11",
                          "text-anchor": "middle"
                        }, toDisplayString(b.icon), 9, _hoisted_14$7)
                      ], 8, _hoisted_12$7);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  )),
                  node.highlighted ? (openBlock(), createElementBlock("g", {
                    key: 4,
                    class: "main-badge",
                    transform: `translate(${node.w}, 0)`
                  }, [..._cache[9] || (_cache[9] = [
                    createElementVNode(
                      "rect",
                      {
                        x: "-30",
                        y: "-9",
                        width: "34",
                        height: "14",
                        rx: "7"
                      },
                      null,
                      -1
                      /* CACHED */
                    ),
                    createElementVNode(
                      "text",
                      {
                        x: "-13",
                        y: "2",
                        "text-anchor": "middle"
                      },
                      "main",
                      -1
                      /* CACHED */
                    )
                  ])], 8, _hoisted_15$7)) : createCommentVNode("v-if", true)
                ], 42, _hoisted_3$9);
              }),
              128
              /* KEYED_FRAGMENT */
            )),
            createCommentVNode(" edges "),
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(unref(edges), (edge) => {
                return openBlock(), createElementBlock("g", {
                  key: edge.id,
                  class: normalizeClass(["edge", { dimmed: edgeDimmed(edge.id), related: edgeRelated(edge.id) }]),
                  onMouseenter: ($event) => hoveredEdgeId.value = edge.id,
                  onMouseleave: _cache[0] || (_cache[0] = ($event) => hoveredEdgeId.value = null)
                }, [
                  createCommentVNode(" A wide, unseen stroke under the line, so the line is easy to hover "),
                  createElementVNode("path", {
                    d: edge.d,
                    class: "edge-hit"
                  }, null, 8, _hoisted_17$7),
                  createElementVNode("path", {
                    d: edge.d,
                    class: normalizeClass(["edge-line", edge.cls]),
                    style: normalizeStyle(edge.color ? { stroke: edge.color } : void 0),
                    "marker-start": edge.start || void 0,
                    "marker-end": edge.end || void 0
                  }, null, 14, _hoisted_18$7),
                  edge.sourceLabel ? (openBlock(), createElementBlock("text", {
                    key: 0,
                    x: edge.sl.x,
                    y: edge.sl.y,
                    "text-anchor": edge.sl.anchor,
                    class: "end-label"
                  }, toDisplayString(edge.sourceLabel), 9, _hoisted_19$6)) : createCommentVNode("v-if", true),
                  edge.targetLabel ? (openBlock(), createElementBlock("text", {
                    key: 1,
                    x: edge.tl.x,
                    y: edge.tl.y,
                    "text-anchor": edge.tl.anchor,
                    class: "end-label"
                  }, toDisplayString(edge.targetLabel), 9, _hoisted_20$6)) : createCommentVNode("v-if", true),
                  edge.sourceCard ? (openBlock(), createElementBlock("g", {
                    key: 2,
                    transform: `translate(${edge.sc.x}, ${edge.sc.y})`,
                    class: "card"
                  }, [
                    createElementVNode("rect", {
                      x: -cardW(edge.sourceCard) / 2,
                      y: "-6",
                      width: cardW(edge.sourceCard),
                      height: "12",
                      rx: "6"
                    }, null, 8, _hoisted_22$5),
                    createElementVNode(
                      "text",
                      _hoisted_23$5,
                      toDisplayString(edge.sourceCard),
                      1
                      /* TEXT */
                    )
                  ], 8, _hoisted_21$5)) : createCommentVNode("v-if", true),
                  edge.targetCard ? (openBlock(), createElementBlock("g", {
                    key: 3,
                    transform: `translate(${edge.tc.x}, ${edge.tc.y})`,
                    class: "card"
                  }, [
                    createElementVNode("rect", {
                      x: -cardW(edge.targetCard) / 2,
                      y: "-6",
                      width: cardW(edge.targetCard),
                      height: "12",
                      rx: "6"
                    }, null, 8, _hoisted_25$3),
                    createElementVNode(
                      "text",
                      _hoisted_26$3,
                      toDisplayString(edge.targetCard),
                      1
                      /* TEXT */
                    )
                  ], 8, _hoisted_24$4)) : createCommentVNode("v-if", true)
                ], 42, _hoisted_16$7);
              }),
              128
              /* KEYED_FRAGMENT */
            )),
            createCommentVNode(" The edges' names as tags on their lines, above every line: the line's colour as border and text, white inside "),
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(unref(edges), (edge) => {
                return openBlock(), createElementBlock(
                  Fragment,
                  {
                    key: `tag:${edge.id}`
                  },
                  [
                    edge.label ? (openBlock(), createElementBlock("g", {
                      key: 0,
                      transform: `translate(${edge.lx}, ${edge.ly})`,
                      class: normalizeClass(["edge-tag", { dimmed: edgeDimmed(edge.id), related: edgeRelated(edge.id) }]),
                      onMouseenter: ($event) => hoveredEdgeId.value = edge.id,
                      onMouseleave: _cache[1] || (_cache[1] = ($event) => hoveredEdgeId.value = null)
                    }, [
                      createElementVNode("rect", {
                        x: -tagW(edge.label) / 2,
                        y: "-7",
                        width: tagW(edge.label),
                        height: "14",
                        rx: "7",
                        style: normalizeStyle(edge.color ? { stroke: edge.color } : void 0)
                      }, null, 12, _hoisted_28$1),
                      createElementVNode(
                        "text",
                        {
                          y: "3.5",
                          "text-anchor": "middle",
                          style: normalizeStyle(edge.color ? { fill: edge.color } : void 0)
                        },
                        toDisplayString(edge.label),
                        5
                        /* TEXT, STYLE */
                      ),
                      edge.note ? (openBlock(), createElementBlock("circle", {
                        key: 0,
                        cx: tagW(edge.label) / 2,
                        cy: "-7",
                        r: "3",
                        class: "note-dot"
                      }, null, 8, _hoisted_29$1)) : createCommentVNode("v-if", true)
                    ], 42, _hoisted_27$2)) : createCommentVNode("v-if", true)
                  ],
                  64
                  /* STABLE_FRAGMENT */
                );
              }),
              128
              /* KEYED_FRAGMENT */
            )),
            createCommentVNode(" leaf nodes "),
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(unref(leafNodes), (node) => {
                return openBlock(), createElementBlock("g", {
                  key: node.id,
                  transform: `translate(${node.x}, ${node.y})`,
                  class: normalizeClass(["node clickable", { highlighted: node.highlighted, dimmed: nodeDimmed(node.id) }]),
                  "data-node-id": node.id,
                  onPointerdown: ($event) => onNodePointerDown(node, $event),
                  onClick: withModifiers(($event) => onNodeClick(node, $event), ["stop"]),
                  onDblclick: withModifiers(($event) => onNodeOpen(node), ["stop"]),
                  onMouseenter: ($event) => hoveredId.value = node.id,
                  onMouseleave: _cache[3] || (_cache[3] = ($event) => hoveredId.value = null)
                }, [
                  createElementVNode("rect", {
                    class: "frame",
                    x: "0",
                    y: "0",
                    width: node.w,
                    height: node.h,
                    rx: "4",
                    ry: "4"
                  }, null, 8, _hoisted_31$1),
                  createElementVNode("rect", {
                    class: "header",
                    x: "0",
                    y: "0",
                    width: node.w,
                    height: unref(HEADER_H),
                    rx: "4",
                    ry: "4",
                    style: normalizeStyle({ fill: node.headerColor, fillOpacity: 0.16 })
                  }, null, 12, _hoisted_32$1),
                  createElementVNode("line", {
                    x1: "0",
                    y1: unref(HEADER_H),
                    x2: node.w,
                    y2: unref(HEADER_H),
                    class: "header-rule",
                    style: normalizeStyle({ stroke: node.headerColor })
                  }, null, 12, _hoisted_33$1),
                  createCommentVNode(" A dot where a note hangs: the node has a remark "),
                  node.note ? (openBlock(), createElementBlock("circle", {
                    key: 0,
                    cx: node.w,
                    cy: "0",
                    r: "3.5",
                    class: "note-dot"
                  }, null, 8, _hoisted_34$1)) : createCommentVNode("v-if", true),
                  node.icon ? (openBlock(), createElementBlock(
                    "text",
                    {
                      key: 1,
                      x: "11",
                      y: "22",
                      class: "type-icon",
                      style: normalizeStyle({ fill: node.headerColor })
                    },
                    toDisplayString(node.icon),
                    5
                    /* TEXT, STYLE */
                  )) : createCommentVNode("v-if", true),
                  node.subtitle ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 2 },
                    [
                      createElementVNode("text", {
                        x: node.icon ? 28 : 10,
                        y: "15",
                        class: normalizeClass(["title-dark", { italic: node.italic }])
                      }, toDisplayString(node.name), 11, _hoisted_35$1),
                      createElementVNode("text", {
                        x: node.icon ? 28 : 10,
                        y: "27",
                        class: "subtitle-dim"
                      }, toDisplayString(node.subtitle), 9, _hoisted_36$1)
                    ],
                    64
                    /* STABLE_FRAGMENT */
                  )) : node.stereotype ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 3 },
                    [
                      createElementVNode("text", {
                        x: node.icon ? 28 : 10,
                        y: "14",
                        class: "kind"
                      }, toDisplayString(node.stereotype), 9, _hoisted_37$1),
                      createElementVNode("text", {
                        x: node.icon ? 28 : 10,
                        y: "27",
                        class: normalizeClass(["title-dark", { italic: node.italic }])
                      }, toDisplayString(node.name), 11, _hoisted_38$1)
                    ],
                    64
                    /* STABLE_FRAGMENT */
                  )) : (openBlock(), createElementBlock("text", {
                    key: 4,
                    x: node.icon ? 28 : 10,
                    y: "21",
                    class: normalizeClass(["title-dark", { italic: node.italic }])
                  }, toDisplayString(node.name), 11, _hoisted_39$1)),
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(node.headerBadges, (b, bi) => {
                      return openBlock(), createElementBlock("g", {
                        key: `hb-${bi}`,
                        class: "header-badge",
                        transform: `translate(${node.w - 8 - headerBadgeOffset(node.headerBadges, bi)}, 9)`
                      }, [
                        createElementVNode("rect", {
                          x: -headerBadgeW(b.icon),
                          y: "0",
                          width: headerBadgeW(b.icon),
                          height: "15",
                          rx: "7.5",
                          style: normalizeStyle({ fill: `color-mix(in srgb, ${b.color || "#f59e0b"} 25%, var(--diagram-surface))`, stroke: b.color || "#f59e0b" })
                        }, null, 12, _hoisted_41$1),
                        createElementVNode("text", {
                          x: -headerBadgeW(b.icon) / 2,
                          y: "11",
                          "text-anchor": "middle"
                        }, toDisplayString(b.icon), 9, _hoisted_42$1)
                      ], 8, _hoisted_40$1);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  )),
                  node.highlighted ? (openBlock(), createElementBlock("g", {
                    key: 5,
                    class: "main-badge",
                    transform: `translate(${node.w}, 0)`
                  }, [..._cache[10] || (_cache[10] = [
                    createElementVNode(
                      "rect",
                      {
                        x: "-30",
                        y: "-9",
                        width: "34",
                        height: "14",
                        rx: "7"
                      },
                      null,
                      -1
                      /* CACHED */
                    ),
                    createElementVNode(
                      "text",
                      {
                        x: "-13",
                        y: "2",
                        "text-anchor": "middle"
                      },
                      "main",
                      -1
                      /* CACHED */
                    )
                  ])], 8, _hoisted_43$1)) : createCommentVNode("v-if", true),
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(node.items, (item, idx) => {
                      return openBlock(), createElementBlock("g", {
                        key: idx,
                        transform: `translate(0, ${unref(HEADER_H) + item.y})`
                      }, [
                        item.type === "title" ? (openBlock(), createElementBlock(
                          Fragment,
                          { key: 0 },
                          [
                            item.sep ? (openBlock(), createElementBlock("line", {
                              key: 0,
                              x1: "0",
                              y1: "0",
                              x2: node.w,
                              y2: "0",
                              class: "compartment-sep"
                            }, null, 8, _hoisted_45)) : createCommentVNode("v-if", true),
                            createElementVNode("rect", {
                              x: "1",
                              y: "0",
                              width: node.w - 2,
                              height: item.h,
                              class: "section-band",
                              style: normalizeStyle(item.color ? { fill: `color-mix(in srgb, ${item.color} 30%, var(--diagram-surface))` } : void 0)
                            }, null, 12, _hoisted_46),
                            createElementVNode(
                              "text",
                              {
                                x: "10",
                                y: "11",
                                class: "section-title",
                                style: normalizeStyle(item.color ? { fill: `color-mix(in srgb, ${item.color} 75%, var(--diagram-text))` } : void 0)
                              },
                              toDisplayString(item.title),
                              5
                              /* TEXT, STYLE */
                            )
                          ],
                          64
                          /* STABLE_FRAGMENT */
                        )) : item.type === "subrow" ? (openBlock(), createElementBlock(
                          Fragment,
                          { key: 1 },
                          [
                            createElementVNode(
                              "text",
                              _hoisted_47,
                              "• " + toDisplayString(item.sub.label),
                              1
                              /* TEXT */
                            ),
                            createElementVNode("text", {
                              x: unref(nodeColsMap).get(node.id).typeX,
                              y: "12",
                              "text-anchor": "end",
                              class: "col-sub-type"
                            }, toDisplayString(item.sub.detail), 9, _hoisted_48),
                            item.sub.multiplicity ? (openBlock(), createElementBlock("text", {
                              key: 0,
                              x: unref(nodeColsMap).get(node.id).multX,
                              y: "12",
                              "text-anchor": "end",
                              class: "col-mult"
                            }, toDisplayString(item.sub.multiplicity), 9, _hoisted_49)) : createCommentVNode("v-if", true)
                          ],
                          64
                          /* STABLE_FRAGMENT */
                        )) : (openBlock(), createElementBlock(
                          Fragment,
                          { key: 2 },
                          [
                            item.sep ? (openBlock(), createElementBlock("line", {
                              key: 0,
                              x1: "0",
                              y1: "0",
                              x2: node.w,
                              y2: "0",
                              class: "compartment-sep"
                            }, null, 8, _hoisted_50)) : createCommentVNode("v-if", true),
                            item.row.color ? (openBlock(), createElementBlock("rect", {
                              key: 1,
                              x: "1",
                              y: "0",
                              width: node.w - 2,
                              height: item.h,
                              style: normalizeStyle({ fill: `color-mix(in srgb, ${item.row.color} 9%, transparent)` })
                            }, null, 12, _hoisted_51)) : createCommentVNode("v-if", true),
                            createCommentVNode(" The row an edge being hovered starts or ends at "),
                            rowHighlighted(node.id, item.row.rowObjId) ? (openBlock(), createElementBlock("rect", {
                              key: 2,
                              x: "1",
                              y: "0",
                              width: node.w - 2,
                              height: item.h,
                              class: "row-hl"
                            }, null, 8, _hoisted_52)) : createCommentVNode("v-if", true),
                            createCommentVNode(" A row with a note takes the mouse, so the note shows while the row is hovered "),
                            item.row.note ? (openBlock(), createElementBlock("rect", {
                              key: 3,
                              x: "1",
                              y: "0",
                              width: node.w - 2,
                              height: item.h,
                              class: "row-hit",
                              onMouseenter: ($event) => enterRow(node, item),
                              onMouseleave: _cache[2] || (_cache[2] = ($event) => hoveredRow.value = null)
                            }, null, 40, _hoisted_53)) : createCommentVNode("v-if", true),
                            item.row.note ? (openBlock(), createElementBlock("circle", {
                              key: 4,
                              cx: node.w,
                              cy: item.h / 2,
                              r: "2.5",
                              class: "note-dot"
                            }, null, 8, _hoisted_54)) : createCommentVNode("v-if", true),
                            item.row.key ? (openBlock(), createElementBlock("text", _hoisted_55, "⚷")) : createCommentVNode("v-if", true),
                            item.row.fk ? (openBlock(), createElementBlock("text", _hoisted_56, "⊸")) : createCommentVNode("v-if", true),
                            (openBlock(true), createElementBlock(
                              Fragment,
                              null,
                              renderList(item.row.glyphs, (g, gi) => {
                                return openBlock(), createElementBlock("text", {
                                  key: `g-${gi}`,
                                  x: (item.row.key || item.row.fk ? 26 : 8) + gi * 12,
                                  y: "14",
                                  class: "row-glyph",
                                  style: normalizeStyle(g.color ? { fill: g.color } : void 0)
                                }, toDisplayString(g.glyph), 13, _hoisted_57);
                              }),
                              128
                              /* KEYED_FRAGMENT */
                            )),
                            item.row.op ? (openBlock(), createElementBlock("text", _hoisted_58, "ƒ")) : createCommentVNode("v-if", true),
                            createElementVNode("text", {
                              x: unref(nodeColsMap).get(node.id).labelX,
                              y: "14",
                              class: normalizeClass(["col", { "col-key": item.row.key }])
                            }, toDisplayString(item.row.label), 11, _hoisted_59),
                            createElementVNode("text", {
                              x: unref(nodeColsMap).get(node.id).typeX,
                              y: "14",
                              "text-anchor": "end",
                              class: "col-type"
                            }, toDisplayString(item.row.detail), 9, _hoisted_60),
                            item.row.multiplicity ? (openBlock(), createElementBlock("text", {
                              key: 8,
                              x: unref(nodeColsMap).get(node.id).multX,
                              y: "14",
                              "text-anchor": "end",
                              class: "col-mult"
                            }, toDisplayString(item.row.multiplicity), 9, _hoisted_61)) : createCommentVNode("v-if", true),
                            (openBlock(true), createElementBlock(
                              Fragment,
                              null,
                              renderList(item.row.badges, (b, bi) => {
                                return openBlock(), createElementBlock("g", { key: bi }, [
                                  createElementVNode("rect", {
                                    x: unref(nodeColsMap).get(node.id).badgeStart + bi * 13,
                                    y: "3",
                                    width: "11",
                                    height: "13",
                                    rx: "2",
                                    class: "flag-box",
                                    style: normalizeStyle(item.row.badgeColors[bi] ? { fill: `color-mix(in srgb, ${item.row.badgeColors[bi]} 22%, var(--diagram-surface))`, stroke: item.row.badgeColors[bi] } : void 0)
                                  }, null, 12, _hoisted_62),
                                  createElementVNode("text", {
                                    x: unref(nodeColsMap).get(node.id).badgeStart + bi * 13 + 5.5,
                                    y: "13",
                                    "text-anchor": "middle",
                                    class: "flag-text"
                                  }, toDisplayString(b), 9, _hoisted_63)
                                ]);
                              }),
                              128
                              /* KEYED_FRAGMENT */
                            )),
                            item.row.marker ? (openBlock(), createElementBlock("text", {
                              key: 9,
                              x: unref(nodeColsMap).get(node.id).markerX,
                              y: "15",
                              "text-anchor": "middle",
                              class: "ref-marker"
                            }, toDisplayString(item.row.marker === "diamond" ? "◆" : "›"), 9, _hoisted_64)) : createCommentVNode("v-if", true)
                          ],
                          64
                          /* STABLE_FRAGMENT */
                        ))
                      ], 8, _hoisted_44);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  )),
                  createCommentVNode(" brackets "),
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(computeBrackets(node), (br, bi) => {
                      return openBlock(), createElementBlock(
                        "g",
                        {
                          key: `br-${bi}`,
                          class: "bracket",
                          style: normalizeStyle(br.color ? { "--bracket-color": br.color } : void 0)
                        },
                        [
                          br.ticks ? (openBlock(), createElementBlock(
                            Fragment,
                            { key: 0 },
                            [
                              createElementVNode("path", {
                                d: `M${br.x + 4},${br.topY} L${br.x + 4},${br.bottomY}`,
                                class: "bracket-line"
                              }, null, 8, _hoisted_65),
                              (openBlock(true), createElementBlock(
                                Fragment,
                                null,
                                renderList(br.ticks, (ty, ti) => {
                                  return openBlock(), createElementBlock("path", {
                                    key: ti,
                                    d: `M${br.x - 2},${ty} L${br.x + 4},${ty}`,
                                    class: "bracket-line"
                                  }, null, 8, _hoisted_66);
                                }),
                                128
                                /* KEYED_FRAGMENT */
                              )),
                              createElementVNode("path", {
                                d: `M${br.x - 2},${br.sourceY} L${br.x + 4},${br.sourceY}`,
                                class: "bracket-line"
                              }, null, 8, _hoisted_67),
                              createElementVNode("circle", {
                                cx: br.x - 2,
                                cy: br.sourceY,
                                r: "1.8",
                                class: "bracket-dot"
                              }, null, 8, _hoisted_68)
                            ],
                            64
                            /* STABLE_FRAGMENT */
                          )) : (openBlock(), createElementBlock(
                            Fragment,
                            { key: 1 },
                            [
                              createElementVNode("path", {
                                d: `M${br.x},${br.topY} L${br.x + 4},${br.topY} L${br.x + 4},${br.bottomY} L${br.x},${br.bottomY}`,
                                class: "bracket-line"
                              }, null, 8, _hoisted_69),
                              createElementVNode("circle", {
                                cx: br.x,
                                cy: br.topY,
                                r: "1.6",
                                class: "bracket-dot"
                              }, null, 8, _hoisted_70),
                              createElementVNode("circle", {
                                cx: br.x,
                                cy: br.bottomY,
                                r: "1.6",
                                class: "bracket-dot"
                              }, null, 8, _hoisted_71)
                            ],
                            64
                            /* STABLE_FRAGMENT */
                          ))
                        ],
                        4
                        /* STYLE */
                      );
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ], 42, _hoisted_30$1);
              }),
              128
              /* KEYED_FRAGMENT */
            )),
            createCommentVNode(" The hovered element's note: a card on a dashed line, above everything, not in the way of the mouse "),
            unref(hoverNote) ? (openBlock(), createElementBlock("g", _hoisted_72, [
              createElementVNode("line", {
                x1: unref(hoverNote).ax,
                y1: unref(hoverNote).ay,
                x2: unref(hoverNote).lx,
                y2: unref(hoverNote).ly,
                class: "note-link"
              }, null, 8, _hoisted_73),
              createElementVNode("circle", {
                cx: unref(hoverNote).lx,
                cy: unref(hoverNote).ly,
                r: "2.5",
                class: "note-end"
              }, null, 8, _hoisted_74),
              createElementVNode("g", {
                transform: `translate(${unref(hoverNote).x}, ${unref(hoverNote).y})`
              }, [
                createElementVNode("rect", {
                  x: "0",
                  y: "0",
                  width: unref(hoverNote).w,
                  height: unref(hoverNote).h,
                  rx: "6",
                  class: "note-card",
                  filter: "url(#note-shadow)"
                }, null, 8, _hoisted_76),
                createCommentVNode(" Accent bar at the left, clipped to the card's rounded corners "),
                createElementVNode("path", {
                  d: `M6,0 H3 A3,3 0 0 0 0,3 V${unref(hoverNote).h - 3} A3,3 0 0 0 3,${unref(hoverNote).h} H6 Z`,
                  class: "note-accent"
                }, null, 8, _hoisted_77),
                _cache[11] || (_cache[11] = createElementVNode(
                  "text",
                  {
                    x: "16",
                    y: "15",
                    class: "note-caption"
                  },
                  "REMARK",
                  -1
                  /* CACHED */
                )),
                createElementVNode("text", _hoisted_78, [
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(unref(hoverNote).lines, (l, li) => {
                      return openBlock(), createElementBlock("tspan", {
                        key: li,
                        x: "16",
                        dy: li ? 13 : 0
                      }, toDisplayString(l), 9, _hoisted_79);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ])
              ], 8, _hoisted_75)
            ])) : createCommentVNode("v-if", true),
            createCommentVNode(" the connect tool's band, from the node it started at to the pointer "),
            unref(connecting) && unref(bandStart) ? (openBlock(), createElementBlock("line", {
              key: 1,
              x1: unref(bandStart).x,
              y1: unref(bandStart).y,
              x2: unref(connecting).x,
              y2: unref(connecting).y,
              class: "connect-band"
            }, null, 8, _hoisted_80)) : createCommentVNode("v-if", true)
          ], 8, _hoisted_2$a)
        ],
        34
        /* CLASS, NEED_HYDRATION */
      );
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

const DiagramRenderer = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["__scopeId", "data-v-1db52597"]]);

const diagrammodelEcore = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!--\n  Declarative diagram projection model — the model-driven analog of uimodel.ecore.\n  A DiagramModel maps a domain model (any EMF model) to an ELK graph: which\n  EClass becomes a node, which feature provides the label/rows, which reference\n  pair becomes an edge. A generic interpreter executes this against a domain\n  EObject at runtime (see src/diagram/interpret.ts) — no per-domain code.\n\n  All *feature* references (labelFeature, detailFeature, from, sourcePath,\n  targetPath, whenFeature, fromPath) are typed EReferences pointing into\n  http://www.eclipse.org/emf/2002/Ecore — following the same pattern as\n  uimodel.ecore (WidgetComponent.feature → EStructuralFeature, etc.).\n  Ordered multi-valued references (upperBound=\"-1\") represent traversal paths,\n  e.g. fromPath = [Database.tables, Table.foreignKeys].\n-->\n<ecore:EPackage xmi:version=\"2.0\" xmlns:xmi=\"http://www.omg.org/XMI\"\n    xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:ecore=\"http://www.eclipse.org/emf/2002/Ecore\"\n    name=\"diagrammodel\" nsURI=\"http://diagrammodel/1.0\" nsPrefix=\"diagrammodel\">\n\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"DiagramModel\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <!-- Typed reference to the root EClass of the domain model being visualised -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"targetClass\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EClass\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"layoutOptions\"\n        upperBound=\"-1\" eType=\"#//LayoutOption\" containment=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"nodes\"\n        upperBound=\"-1\" eType=\"#//NodeMapping\" containment=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"edges\"\n        upperBound=\"-1\" eType=\"#//EdgeMapping\" containment=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"styles\"\n        upperBound=\"-1\" eType=\"#//DiagramStyle\" containment=\"true\"/>\n      <!-- Settings of the diagram, like the feature records of daanse: what is shown and how -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"switches\" upperBound=\"-1\"\n        eType=\"#//Switch\" containment=\"true\"/>\n    <!-- Named settings combinations (minimal, full, ...); the first is the default -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"presets\" upperBound=\"-1\"\n        eType=\"#//Preset\" containment=\"true\"/>\n      <!-- Which objects show this diagram, from which root, focused on which objects -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"bindings\" upperBound=\"-1\"\n        eType=\"#//Binding\" containment=\"true\"/>\n      <!-- The note of an element (a UML note, shown while the element is hovered): a text read from\n           a node's or an edge's object, e.g. the body of a Description of type remark about it -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"noteValue\"\n        eType=\"#//Value\" containment=\"true\"/>\n  </eClassifiers>\n\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"LayoutOption\">\n    <eAnnotations source=\"documentation\">\n      <details key=\"documentation\" value=\"An ELK layout option, e.g. key='elk.algorithm' value='layered'.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"key\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"value\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n  </eClassifiers>\n\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"NodeMapping\">\n    <eAnnotations source=\"documentation\">\n      <details key=\"documentation\" value=\"Projects each domain object reached by 'from' into a diagram node. 'from' is an ordered list of EReferences forming a path from the diagram root (e.g. [Database.tables]).\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <!-- Optional stereotype/kind label shown above the node title, e.g. «Class» -->\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"stereotype\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <!-- Optional small type-icon glyph rendered in the header next to the kind -->\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"icon\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <!-- Optional feature rendered as a small subtitle under the title (e.g. EPackage.nsURI) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"subtitleFeature\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <!-- A \"group\" node has no domain object of its own: it is a synthetic visual\n         bucket (e.g. DATATYPES) whose `children` are built from the PARENT object.\n         groupLabel is the fixed header text. -->\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"group\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"groupLabel\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <!-- Optional metaclass filter: only objects whose eClass is exactly this\n         EClass become nodes (discriminate e.g. EClass vs EEnum vs EDataType). -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"sourceClass\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EClass\"/>\n    <!-- Optional filter: only domain objects for which this OCL/JS expression is\n         true become nodes (enables type discrimination, e.g. self.abstract). -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"condition\"\n        eType=\"#//Expression\" containment=\"true\"/>\n    <!-- Ordered path of EReferences from the diagram root to the node instances -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"from\"\n        upperBound=\"-1\" ordered=\"true\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EReference\"/>\n    <!-- Feature whose value is rendered as the node header label -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"labelFeature\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"style\"\n        eType=\"#//DiagramStyle\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"compartments\"\n        upperBound=\"-1\" eType=\"#//Compartment\" containment=\"true\"/>\n    <!-- Nested node mappings rendered as children inside this (container) node;\n         their 'from' path is relative to THIS node's domain object. -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"children\"\n        upperBound=\"-1\" eType=\"#//NodeMapping\" containment=\"true\"/>\n      <!-- Only when this condition holds - typically a switch of the diagram -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"when\"\n        eType=\"#//Condition\" containment=\"true\"/>\n    <!-- Declarative alternative to from: a query from the parent object -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"rowsFrom\"\n        eType=\"#//Query\" containment=\"true\"/>\n    <!-- Badges in the node header (TMP, SYS, abstract) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"headerBadges\" upperBound=\"-1\"\n        eType=\"#//Badge\" containment=\"true\"/>\n    <!-- Title in italics when this holds (abstract classes) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"italicWhen\"\n        eType=\"#//Condition\" containment=\"true\"/>\n      <!-- ELK options for this node's own content when it is a container (direction, aspect ratio, spacing) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"layoutOptions\" upperBound=\"-1\"\n        eType=\"#//LayoutOption\" containment=\"true\"/>\n  </eClassifiers>\n\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Compartment\">\n    <eAnnotations source=\"documentation\">\n      <details key=\"documentation\" value=\"A group of rows inside a node. 'from' is an ordered path of EReferences from the owning node object.\"/>\n    </eAnnotations>\n    <!-- Ordered path of EReferences from the node object to the row items -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"from\"\n        upperBound=\"-1\" ordered=\"true\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EReference\"/>\n    <!-- Optional uppercase section header drawn above the rows (e.g. ATTRIBUTES) -->\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"title\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"labelFeature\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"detailFeature\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"separator\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\"/>\n    <!-- Optional per-row filter: only row objects for which this expression is\n         true are shown (e.g. only features that declare a default value). -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"rowCondition\"\n        eType=\"#//Expression\" containment=\"true\"/>\n    <!-- Optional boolean feature → leading key icon on the row (e.g. EAttribute.iD) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"keyFeature\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <!-- Optional boolean feature → trailing edge marker: true = containment\n         diamond (◆), false = navigable arrow (›). E.g. EReference.containment. -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"markerFeature\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <!-- Optional 3rd column: multiplicity rendered as \"lower..upper\" (-1 = *) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"lowerBoundFeature\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"upperBoundFeature\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <!-- Optional nested rows (e.g. operation parameters): subFrom is a path from\n         the row object, subLabel/subDetail are read off each sub-row object. -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"subFrom\"\n        upperBound=\"-1\" ordered=\"true\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EReference\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"subLabelFeature\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"subDetailFeature\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <!-- Optional metaclass filter for rows (e.g. only EAttribute, only EReference) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"sourceClass\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EClass\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"badges\"\n        upperBound=\"-1\" eType=\"#//Badge\" containment=\"true\"/>\n      <!-- Only when this condition holds - typically a switch of the diagram -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"when\"\n        eType=\"#//Condition\" containment=\"true\"/>\n    <!-- Section colour: tints the title band and the rows -->\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"color\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <!-- Declarative alternative to from: a query from the node object to the rows -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"rowsFrom\"\n        eType=\"#//Query\" containment=\"true\"/>\n    <!-- Declarative alternative to labelFeature -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"label\"\n        eType=\"#//Value\" containment=\"true\"/>\n    <!-- Declarative alternative to detailFeature -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"detail\"\n        eType=\"#//Value\" containment=\"true\"/>\n    <!-- Declarative row filter -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"rowWhen\"\n        eType=\"#//Condition\" containment=\"true\"/>\n    <!-- Leading icons of a row, each with its condition (PK, FK, parameter direction) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"icons\" upperBound=\"-1\"\n        eType=\"#//RowIcon\" containment=\"true\"/>\n      <!-- Connectors inside the node: from each row to the rows of the objects this query leads to (index row -> its column rows) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"links\"\n        eType=\"#//Query\" containment=\"true\"/>\n      <!-- Declarative alternative to subFrom: the sub-rows of a row (an operation's parameters) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"subRowsFrom\"\n        eType=\"#//Query\" containment=\"true\"/>\n      <!-- Declarative multiplicity of a row (e.g. a Value with multiplicity=true) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"multiplicityValue\"\n        eType=\"#//Value\" containment=\"true\"/>\n    <!-- Declarative label of a sub-row -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"subLabel\"\n        eType=\"#//Value\" containment=\"true\"/>\n    <!-- Declarative detail of a sub-row -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"subDetail\"\n        eType=\"#//Value\" containment=\"true\"/>\n  </eClassifiers>\n\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Expression\">\n    <eAnnotations source=\"documentation\">\n      <details key=\"documentation\" value=\"A boolean expression (OCL/JS) evaluated against a domain object, e.g. language='OCL' body='self.abstract = true'. Mirrors uimodel.ecore Expression.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"language\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"body\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n  </eClassifiers>\n\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Badge\">\n    <eAnnotations source=\"documentation\">\n      <details key=\"documentation\" value=\"An icon shown on a row when 'whenFeature' is truthy, e.g. icon='PK' whenFeature=Column.primaryKey.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"icon\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <!-- EStructuralFeature (typically EAttribute of EBoolean) evaluated for truthiness -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"whenFeature\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n      <!-- Only when this condition holds - typically a switch of the diagram -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"when\"\n        eType=\"#//Condition\" containment=\"true\"/>\n    <!-- Badge colour; default amber -->\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"color\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n  </eClassifiers>\n\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"EdgeMapping\">\n    <eAnnotations source=\"documentation\">\n      <details key=\"documentation\" value=\"Projects domain objects into edges. fromPath navigates from the diagram root to the edge objects. sourcePath/targetPath navigate from the edge object to source/target node objects. All paths are ordered lists of EReferences.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <!-- Ordered path from diagram root to the objects that represent edges -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"fromPath\"\n        upperBound=\"-1\" ordered=\"true\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EReference\"/>\n    <!-- Ordered path from the edge object to the source node objects -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"sourcePath\"\n        upperBound=\"-1\" ordered=\"true\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EReference\"/>\n    <!-- Ordered path from the edge object to the target node objects -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"targetPath\"\n        upperBound=\"-1\" ordered=\"true\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EReference\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"labelFeature\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"kind\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <!-- Optional metaclass filter for edge objects (e.g. only EReference) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"sourceClass\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EClass\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"sourceCardinality\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"targetCardinality\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <!-- Optional per-end decoration overriding the kind-derived marker:\n         NONE | OPEN_ARROW | TRIANGLE_HOLLOW | TRIANGLE_FILLED | DIAMOND_HOLLOW | DIAMOND_FILLED -->\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"sourceDecoration\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"targetDecoration\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n      <!-- Only when this condition holds - typically a switch of the diagram -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"when\"\n        eType=\"#//Condition\" containment=\"true\"/>\n    <!-- SOLID | DASHED; default by kind -->\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"lineStyle\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <!-- The edge starts at the source node's row with this label among the rows showing the node's own\n         object (e.g. a reference name listed in the node) - instead of at the node -->\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"sourceRow\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <!-- Colour of the line and its arrow (CSS colour), e.g. one per kind of reference; empty = by kind -->\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"color\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <!-- Cardinality at the source end, computed (e.g. the multiplicity of an association end) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"sourceCardinalityValue\"\n        eType=\"#//Value\" containment=\"true\"/>\n    <!-- Cardinality at the target end, computed -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"targetCardinalityValue\"\n        eType=\"#//Value\" containment=\"true\"/>\n      <!-- Declarative alternative to sourcePath, from the edge object -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"sourceQuery\"\n        eType=\"#//Query\" containment=\"true\"/>\n    <!-- Declarative alternative to targetPath, from the edge object -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"targetQuery\"\n        eType=\"#//Query\" containment=\"true\"/>\n    <!-- Text at the source end (role name) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"sourceLabelValue\"\n        eType=\"#//Value\" containment=\"true\"/>\n    <!-- Text at the target end (role name) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"targetLabelValue\"\n        eType=\"#//Value\" containment=\"true\"/>\n    <!-- Decoration of the source end, computed (aggregation literal mapped to DIAMOND_HOLLOW / DIAMOND_FILLED) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"sourceDecorationValue\"\n        eType=\"#//Value\" containment=\"true\"/>\n    <!-- Decoration of the target end, computed -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"targetDecorationValue\"\n        eType=\"#//Value\" containment=\"true\"/>\n  </eClassifiers>\n\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"DiagramStyle\">\n    <eAnnotations source=\"documentation\">\n      <details key=\"documentation\" value=\"Visual style for nodes/edges.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"headerColor\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"css\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n  </eClassifiers>\n\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Query\">\n    <eAnnotations source=\"documentation\">\n      <details key=\"documentation\" value=\"A navigation from a start object: an ordered list of steps; every step maps each current object to zero or more objects.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"steps\" upperBound=\"-1\"\n        eType=\"#//Step\" containment=\"true\"/>\n      <!-- Further queries from the same start object; their results are added (partners via associations AND via generalizations) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"union\" upperBound=\"-1\"\n        eType=\"#//Query\" containment=\"true\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Step\">\n    <eAnnotations source=\"documentation\">\n      <details key=\"documentation\" value=\"One navigation step: follow 'feature' forward, or inverse (the objects whose 'feature' holds the current object, searched in the diagram's resource), or go to the container. 'filterClass' keeps only instances of that class or its subclasses.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"feature\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"inverse\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"container\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"filterClass\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EClass\"/>\n      <!-- Keep only the objects of this step for which the condition holds -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"where\"\n        eType=\"#//Condition\" containment=\"true\"/>\n    <!-- Instead of a feature: the other objects in the same containment list as the current one (the other end of an association) -->\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"siblings\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\"/>\n    <!-- Keep only the n-th object of this step per current object (0-based; \"last\") -->\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"index\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n      <!-- Instead of a feature: an ancestor whose class is filterClass - \"nearest\" or \"outermost\" -->\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"ancestor\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Condition\">\n    <eAnnotations source=\"documentation\">\n      <details key=\"documentation\" value=\"A declarative condition on an object. kind: EXISTS (query not empty), EQUALS (feature at the query's end has the value or literal), SET (feature set), NOT / AND / OR (over operands), SWITCH (the diagram's switch has one of the values), EXPRESSION (escape hatch: 'expression').\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"kind\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"query\"\n        eType=\"#//Query\" containment=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"feature\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <!-- Value, literal or comma-separated switch values -->\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"value\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <!-- Switch name for kind SWITCH -->\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"switch\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"operands\" upperBound=\"-1\"\n        eType=\"#//Condition\" containment=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"expression\"\n        eType=\"#//Expression\" containment=\"true\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Value\">\n    <eAnnotations source=\"documentation\">\n      <details key=\"documentation\" value=\"A text read from an object: follow 'query', read 'feature' (a referenced object gives its name), join several results with ', '; 'multiplicity' reads a CWM-style multiplicity range as lower..upper; prefix/suffix wrap a non-empty text; 'text' is a fixed text; 'fallback' stands in when nothing was read (an attribute without a multiplicity shows 1) - not when 'when' fails.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"query\"\n        eType=\"#//Query\" containment=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"feature\"\n        eType=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"text\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"prefix\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"suffix\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"multiplicity\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\"/>\n    <!-- Shown when nothing was read; the condition still decides whether anything shows -->\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"fallback\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <!-- Maps a literal to a text (pdk_in -> arrow) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"literalMap\" upperBound=\"-1\"\n        eType=\"#//LiteralText\" containment=\"true\"/>\n      <!-- Several values joined into one text (e.g. timing, event, orientation), with 'separator' (default a space) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"parts\" upperBound=\"-1\"\n        eType=\"#//Value\" containment=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"separator\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"upperCase\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\"/>\n      <!-- Empty text unless this holds (e.g. a switch: column types on) -->\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"when\"\n        eType=\"#//Condition\" containment=\"true\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"LiteralText\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"literal\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"text\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"RowIcon\">\n    <eAnnotations source=\"documentation\">\n      <details key=\"documentation\" value=\"A leading icon of a row: PRIMARY_KEY, FOREIGN_KEY or a free glyph in 'glyph', shown when 'when' holds for the row object.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"kind\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"glyph\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"color\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"when\"\n        eType=\"#//Condition\" containment=\"true\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Switch\">\n    <eAnnotations source=\"documentation\">\n      <details key=\"documentation\" value=\"A diagram setting: kind BOOLEAN (values true/false) or CHOICE (values e.g. HIDDEN, INLINE, OBJECT, BOTH).\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"label\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"kind\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"values\" upperBound=\"-1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"defaultValue\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Preset\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"label\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"settings\" upperBound=\"-1\"\n        eType=\"#//Setting\" containment=\"true\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Setting\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"switch\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"value\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Binding\">\n    <eAnnotations source=\"documentation\">\n      <details key=\"documentation\" value=\"An object of exactly 'sourceClass' shows this diagram. 'root' leads from it to the diagram root (none: the object itself). 'focus' leads to the objects to show; without it everything under the root shows. With a focus only those objects and their containers become nodes, and only edges between shown objects are drawn. The object itself is the diagram's main object.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"sourceClass\"\n        eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EClass\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"root\"\n        eType=\"#//Query\" containment=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"focus\"\n        eType=\"#//Query\" containment=\"true\"/>\n  </eClassifiers>\n</ecore:EPackage>\n";

const ecoreClassDiagramXmi = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!--\n  Maps an Ecore model (EPackage) to a UML-ish class diagram, mirroring daanse's\n  ecore-class showcase. Node types are discriminated by metaclass (sourceClass) +\n  OCL condition (abstract/interface). All feature refs point into the Ecore\n  metamodel (http://www.eclipse.org/emf/2002/Ecore).\n\n  Visual conventions copied from the showcase: light kind-tinted header with a\n  type icon + plain kind text + bold name (no «guillemets»); named compartment\n  sections (ATTRIBUTES / REFERENCES / OPERATIONS / LITERALS / INSTANCE CLASS /\n  DEFAULTS); flag badges (/ T V) right-aligned; iD key icon; reference end\n  markers (◆ containment / › navigable); datatypes & enums grouped into\n  DATATYPES / ENUMERATIONS buckets.\n-->\n<diagrammodel:DiagramModel xmi:version=\"2.0\"\n    xmlns:xmi=\"http://www.omg.org/XMI\"\n    xmlns:diagrammodel=\"http://diagrammodel/1.0\"\n    name=\"Ecore Class Diagram\">\n  <targetClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage\"/>\n  <layoutOptions key=\"elk.algorithm\" value=\"org.eclipse.elk.layered\"/>\n  <layoutOptions key=\"elk.direction\" value=\"DOWN\"/>\n  <layoutOptions key=\"elk.edgeRouting\" value=\"ORTHOGONAL\"/>\n  <layoutOptions key=\"elk.hierarchyHandling\" value=\"INCLUDE_CHILDREN\"/>\n  <layoutOptions key=\"elk.layered.spacing.nodeNodeBetweenLayers\" value=\"100\"/>\n  <layoutOptions key=\"elk.spacing.nodeNode\" value=\"80\"/>\n  <layoutOptions key=\"elk.spacing.edgeNode\" value=\"30\"/>\n  <layoutOptions key=\"elk.layered.spacing.edgeNodeBetweenLayers\" value=\"30\"/>\n  <layoutOptions key=\"elk.padding\" value=\"[top=50,left=20,bottom=20,right=20]\"/>\n\n  <styles xmi:id=\"pkgStyle\" headerColor=\"#7c3aed\"/>\n  <styles xmi:id=\"classStyle\" headerColor=\"#2563eb\"/>\n  <styles xmi:id=\"abstractStyle\" headerColor=\"#7c3aed\"/>\n  <styles xmi:id=\"interfaceStyle\" headerColor=\"#9333ea\"/>\n  <styles xmi:id=\"enumStyle\" headerColor=\"#be185d\"/>\n  <styles xmi:id=\"datatypeStyle\" headerColor=\"#0891b2\"/>\n\n  <!-- Root package container (no `from` → the EPackage root itself) -->\n  <nodes name=\"PackageNode\" stereotype=\"Package\" icon=\"▣\">\n    <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage\"/>\n    <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n    <subtitleFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/nsURI\"/>\n    <style href=\"#pkgStyle\"/>\n\n    <!-- ===== classifier mappings (root) ===== -->\n    <children name=\"ConcreteClass\" stereotype=\"Class\" icon=\"▭\">\n      <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass\"/>\n      <condition language=\"OCL\" body=\"self.abstract = false\"/>\n      <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n      <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n      <style href=\"#classStyle\"/>\n      <compartments separator=\"false\" title=\"ATTRIBUTES\">\n        <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EAttribute\"/>\n        <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n        <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n        <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n        <lowerBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/lowerBound\"/>\n        <upperBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/upperBound\"/>\n        <keyFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EAttribute/iD\"/>\n        <badges icon=\"/\"><whenFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature/derived\"/></badges>\n        <badges icon=\"T\"><whenFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature/transient\"/></badges>\n        <badges icon=\"V\"><whenFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature/volatile\"/></badges>\n      </compartments>\n      <compartments separator=\"true\" title=\"REFERENCES\">\n        <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EReference\"/>\n        <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n        <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n        <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n        <lowerBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/lowerBound\"/>\n        <upperBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/upperBound\"/>\n        <markerFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EReference/containment\"/>\n      </compartments>\n      <compartments separator=\"true\" title=\"OPERATIONS\">\n        <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eOperations\"/>\n        <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n        <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n        <lowerBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/lowerBound\"/>\n        <upperBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/upperBound\"/>\n        <subFrom href=\"http://www.eclipse.org/emf/2002/Ecore#//EOperation/eParameters\"/>\n        <subLabelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n        <subDetailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n      </compartments>\n      <compartments separator=\"true\" title=\"DEFAULTS\">\n        <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n        <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature/defaultValueLiteral\"/>\n        <rowCondition language=\"JS\" body=\"!!self.defaultValueLiteral\"/>\n        <badges icon=\"D\"/>\n      </compartments>\n    </children>\n\n    <children name=\"AbstractClass\" stereotype=\"abstract Class\" icon=\"▭\">\n      <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass\"/>\n      <condition language=\"OCL\" body=\"self.abstract = true and self.interface &lt;&gt; true\"/>\n      <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n      <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n      <style href=\"#abstractStyle\"/>\n      <compartments separator=\"false\" title=\"ATTRIBUTES\">\n        <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EAttribute\"/>\n        <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n        <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n        <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n        <lowerBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/lowerBound\"/>\n        <upperBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/upperBound\"/>\n        <keyFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EAttribute/iD\"/>\n        <badges icon=\"/\"><whenFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature/derived\"/></badges>\n        <badges icon=\"T\"><whenFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature/transient\"/></badges>\n        <badges icon=\"V\"><whenFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature/volatile\"/></badges>\n      </compartments>\n      <compartments separator=\"true\" title=\"REFERENCES\">\n        <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EReference\"/>\n        <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n        <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n        <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n        <lowerBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/lowerBound\"/>\n        <upperBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/upperBound\"/>\n        <markerFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EReference/containment\"/>\n      </compartments>\n      <compartments separator=\"true\" title=\"OPERATIONS\">\n        <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eOperations\"/>\n        <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n        <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n        <lowerBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/lowerBound\"/>\n        <upperBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/upperBound\"/>\n        <subFrom href=\"http://www.eclipse.org/emf/2002/Ecore#//EOperation/eParameters\"/>\n        <subLabelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n        <subDetailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n      </compartments>\n    </children>\n\n    <children name=\"Interface\" stereotype=\"Interface\" icon=\"◯\">\n      <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass\"/>\n      <condition language=\"OCL\" body=\"self.interface = true\"/>\n      <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n      <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n      <style href=\"#interfaceStyle\"/>\n      <compartments separator=\"true\" title=\"OPERATIONS\">\n        <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eOperations\"/>\n        <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n        <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n        <lowerBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/lowerBound\"/>\n        <upperBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/upperBound\"/>\n        <subFrom href=\"http://www.eclipse.org/emf/2002/Ecore#//EOperation/eParameters\"/>\n        <subLabelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n        <subDetailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n      </compartments>\n    </children>\n\n    <!-- ===== grouped classifiers: datatypes & enumerations buckets ===== -->\n    <children name=\"DatatypesGroup\" group=\"true\" groupLabel=\"DATATYPES\">\n      <children name=\"Datatype\" stereotype=\"Datatype\" icon=\"◈\">\n        <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EDataType\"/>\n        <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n        <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n        <style href=\"#datatypeStyle\"/>\n        <compartments separator=\"false\" title=\"INSTANCE CLASS\">\n          <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EClassifier/instanceClassName\"/>\n        </compartments>\n      </children>\n    </children>\n\n    <children name=\"EnumsGroup\" group=\"true\" groupLabel=\"ENUMERATIONS\">\n      <children name=\"Enumeration\" stereotype=\"Enumeration\" icon=\"☰\">\n        <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EEnum\"/>\n        <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n        <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n        <style href=\"#enumStyle\"/>\n        <compartments separator=\"false\" title=\"LITERALS\">\n          <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EEnum/eLiterals\"/>\n          <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n          <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EEnumLiteral/value\"/>\n        </compartments>\n      </children>\n    </children>\n\n    <!-- ===== sub-package container (recursive, 3 levels deep) ===== -->\n    <children name=\"SubPackageNode\" stereotype=\"Package\" icon=\"▣\">\n      <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eSubpackages\"/>\n      <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n      <subtitleFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/nsURI\"/>\n      <style href=\"#pkgStyle\"/>\n\n      <children name=\"Sub1ConcreteClass\" stereotype=\"Class\" icon=\"▭\">\n        <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass\"/>\n        <condition language=\"OCL\" body=\"self.abstract = false\"/>\n        <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n        <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n        <style href=\"#classStyle\"/>\n        <compartments separator=\"false\" title=\"ATTRIBUTES\">\n          <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EAttribute\"/>\n          <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n          <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n          <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n          <lowerBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/lowerBound\"/>\n          <upperBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/upperBound\"/>\n          <keyFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EAttribute/iD\"/>\n          <badges icon=\"/\"><whenFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature/derived\"/></badges>\n          <badges icon=\"T\"><whenFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature/transient\"/></badges>\n          <badges icon=\"V\"><whenFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature/volatile\"/></badges>\n        </compartments>\n        <compartments separator=\"true\" title=\"REFERENCES\">\n          <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EReference\"/>\n          <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n          <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n          <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n          <lowerBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/lowerBound\"/>\n          <upperBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/upperBound\"/>\n          <markerFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EReference/containment\"/>\n        </compartments>\n        <compartments separator=\"true\" title=\"OPERATIONS\">\n          <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eOperations\"/>\n          <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n          <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n          <subFrom href=\"http://www.eclipse.org/emf/2002/Ecore#//EOperation/eParameters\"/>\n          <subLabelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n          <subDetailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n        </compartments>\n        <compartments separator=\"true\" title=\"DEFAULTS\">\n          <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n          <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature/defaultValueLiteral\"/>\n          <rowCondition language=\"JS\" body=\"!!self.defaultValueLiteral\"/>\n          <badges icon=\"D\"/>\n        </compartments>\n      </children>\n\n      <children name=\"Sub1AbstractClass\" stereotype=\"abstract Class\" icon=\"▭\">\n        <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass\"/>\n        <condition language=\"OCL\" body=\"self.abstract = true and self.interface &lt;&gt; true\"/>\n        <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n        <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n        <style href=\"#abstractStyle\"/>\n        <compartments separator=\"false\" title=\"ATTRIBUTES\">\n          <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EAttribute\"/>\n          <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n          <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n          <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n          <lowerBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/lowerBound\"/>\n          <upperBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/upperBound\"/>\n          <keyFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EAttribute/iD\"/>\n        </compartments>\n        <compartments separator=\"true\" title=\"REFERENCES\">\n          <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EReference\"/>\n          <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n          <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n          <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n          <lowerBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/lowerBound\"/>\n          <upperBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/upperBound\"/>\n          <markerFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EReference/containment\"/>\n        </compartments>\n        <compartments separator=\"true\" title=\"OPERATIONS\">\n          <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eOperations\"/>\n          <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n          <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n          <subFrom href=\"http://www.eclipse.org/emf/2002/Ecore#//EOperation/eParameters\"/>\n          <subLabelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n          <subDetailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n        </compartments>\n      </children>\n\n      <children name=\"Sub1Interface\" stereotype=\"Interface\" icon=\"◯\">\n        <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass\"/>\n        <condition language=\"OCL\" body=\"self.interface = true\"/>\n        <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n        <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n        <style href=\"#interfaceStyle\"/>\n        <compartments separator=\"true\" title=\"OPERATIONS\">\n          <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eOperations\"/>\n          <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n          <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n          <subFrom href=\"http://www.eclipse.org/emf/2002/Ecore#//EOperation/eParameters\"/>\n          <subLabelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n          <subDetailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n        </compartments>\n      </children>\n\n      <children name=\"Sub1DatatypesGroup\" group=\"true\" groupLabel=\"DATATYPES\">\n        <children name=\"Sub1Datatype\" stereotype=\"Datatype\" icon=\"◈\">\n          <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EDataType\"/>\n          <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n          <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n          <style href=\"#datatypeStyle\"/>\n          <compartments separator=\"false\" title=\"INSTANCE CLASS\">\n            <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EClassifier/instanceClassName\"/>\n          </compartments>\n        </children>\n      </children>\n\n      <children name=\"Sub1EnumsGroup\" group=\"true\" groupLabel=\"ENUMERATIONS\">\n        <children name=\"Sub1Enumeration\" stereotype=\"Enumeration\" icon=\"☰\">\n          <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EEnum\"/>\n          <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n          <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n          <style href=\"#enumStyle\"/>\n          <compartments separator=\"false\" title=\"LITERALS\">\n            <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EEnum/eLiterals\"/>\n            <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n            <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EEnumLiteral/value\"/>\n          </compartments>\n        </children>\n      </children>\n\n      <!-- Sub-subpackage (level 2) -->\n      <children name=\"Sub2PackageNode\" stereotype=\"Package\" icon=\"▣\">\n        <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eSubpackages\"/>\n        <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n        <subtitleFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/nsURI\"/>\n        <style href=\"#pkgStyle\"/>\n        <children name=\"Sub2ConcreteClass\" stereotype=\"Class\" icon=\"▭\">\n          <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass\"/>\n          <condition language=\"OCL\" body=\"self.abstract = false\"/>\n          <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n          <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n          <style href=\"#classStyle\"/>\n          <compartments separator=\"false\" title=\"ATTRIBUTES\">\n            <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EAttribute\"/>\n            <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n            <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n            <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n          </compartments>\n          <compartments separator=\"true\" title=\"REFERENCES\">\n            <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EReference\"/>\n            <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n            <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n            <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n            <markerFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EReference/containment\"/>\n          </compartments>\n        </children>\n        <children name=\"Sub2AbstractClass\" stereotype=\"abstract Class\" icon=\"▭\">\n          <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass\"/>\n          <condition language=\"OCL\" body=\"self.abstract = true and self.interface &lt;&gt; true\"/>\n          <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n          <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n          <style href=\"#abstractStyle\"/>\n          <compartments separator=\"false\" title=\"ATTRIBUTES\">\n            <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EAttribute\"/>\n            <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n            <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n            <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n          </compartments>\n          <compartments separator=\"true\" title=\"REFERENCES\">\n            <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EReference\"/>\n            <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n            <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n            <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n            <markerFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EReference/containment\"/>\n          </compartments>\n        </children>\n        <children name=\"Sub2Enumeration\" stereotype=\"Enumeration\" icon=\"☰\">\n          <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EEnum\"/>\n          <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n          <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n          <style href=\"#enumStyle\"/>\n          <compartments separator=\"false\" title=\"LITERALS\">\n            <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EEnum/eLiterals\"/>\n            <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n            <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EEnumLiteral/value\"/>\n          </compartments>\n        </children>\n        <children name=\"Sub2Datatype\" stereotype=\"Datatype\" icon=\"◈\">\n          <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EDataType\"/>\n          <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n          <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n          <style href=\"#datatypeStyle\"/>\n        </children>\n\n        <!-- Sub-sub-subpackage (level 3) -->\n        <children name=\"Sub3PackageNode\" stereotype=\"Package\" icon=\"▣\">\n          <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eSubpackages\"/>\n          <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n          <style href=\"#pkgStyle\"/>\n          <children name=\"Sub3ConcreteClass\" stereotype=\"Class\" icon=\"▭\">\n            <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass\"/>\n            <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n            <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n            <style href=\"#classStyle\"/>\n            <compartments separator=\"false\" title=\"ATTRIBUTES\">\n              <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EAttribute\"/>\n              <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n              <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n              <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n            </compartments>\n            <compartments separator=\"true\" title=\"REFERENCES\">\n              <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EReference\"/>\n              <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n              <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n              <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n              <markerFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EReference/containment\"/>\n            </compartments>\n          </children>\n          <children name=\"Sub3Enumeration\" stereotype=\"Enumeration\" icon=\"☰\">\n            <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EEnum\"/>\n            <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n            <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n            <style href=\"#enumStyle\"/>\n          </children>\n        </children>\n      </children>\n    </children>\n  </nodes>\n\n  <!-- Inheritance (root classifiers) -->\n  <edges name=\"Inheritance\" kind=\"INHERITANCE\">\n    <fromPath href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n    <targetPath href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eSuperTypes\"/>\n  </edges>\n  <!-- Inheritance (subpackage level 1) -->\n  <edges name=\"InheritanceSub1\" kind=\"INHERITANCE\">\n    <fromPath href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eSubpackages\"/>\n    <fromPath href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n    <targetPath href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eSuperTypes\"/>\n  </edges>\n  <!-- Inheritance (subpackage level 2) -->\n  <edges name=\"InheritanceSub2\" kind=\"INHERITANCE\">\n    <fromPath href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eSubpackages\"/>\n    <fromPath href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eSubpackages\"/>\n    <fromPath href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n    <targetPath href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eSuperTypes\"/>\n  </edges>\n\n  <!-- Reference associations (root classifiers) -->\n  <edges name=\"References\" kind=\"ASSOCIATION\" targetDecoration=\"OPEN_ARROW\">\n    <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EReference\"/>\n    <fromPath href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n    <fromPath href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n    <targetPath href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n    <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n  </edges>\n  <!-- Reference associations (subpackage level 1) -->\n  <edges name=\"ReferencesSub1\" kind=\"ASSOCIATION\" targetDecoration=\"OPEN_ARROW\">\n    <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EReference\"/>\n    <fromPath href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eSubpackages\"/>\n    <fromPath href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n    <fromPath href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n    <targetPath href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n    <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n  </edges>\n  <!-- Reference associations (subpackage level 2) -->\n  <edges name=\"ReferencesSub2\" kind=\"ASSOCIATION\" targetDecoration=\"OPEN_ARROW\">\n    <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EReference\"/>\n    <fromPath href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eSubpackages\"/>\n    <fromPath href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eSubpackages\"/>\n    <fromPath href=\"http://www.eclipse.org/emf/2002/Ecore#//EPackage/eClassifiers\"/>\n    <fromPath href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n    <targetPath href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n    <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n  </edges>\n  <!-- ===== Single-class root (no `from` → root IS the class) ===== -->\n  <nodes name=\"ClassRoot\" stereotype=\"Class\" icon=\"▭\">\n    <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass\"/>\n    <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n    <style href=\"#classStyle\"/>\n    <compartments separator=\"false\" title=\"ATTRIBUTES\">\n      <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EAttribute\"/>\n      <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n      <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n      <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n      <lowerBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/lowerBound\"/>\n      <upperBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/upperBound\"/>\n      <keyFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EAttribute/iD\"/>\n      <badges icon=\"/\"><whenFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature/derived\"/></badges>\n      <badges icon=\"T\"><whenFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature/transient\"/></badges>\n      <badges icon=\"V\"><whenFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature/volatile\"/></badges>\n    </compartments>\n    <compartments separator=\"true\" title=\"REFERENCES\">\n      <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EReference\"/>\n      <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eStructuralFeatures\"/>\n      <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n      <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n      <lowerBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/lowerBound\"/>\n      <upperBoundFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/upperBound\"/>\n      <markerFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EReference/containment\"/>\n    </compartments>\n    <compartments separator=\"true\" title=\"OPERATIONS\">\n      <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EClass/eOperations\"/>\n      <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n      <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n      <subFrom href=\"http://www.eclipse.org/emf/2002/Ecore#//EOperation/eParameters\"/>\n      <subLabelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n      <subDetailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ETypedElement/eType\"/>\n    </compartments>\n  </nodes>\n\n  <!-- Single enum root -->\n  <nodes name=\"EnumRoot\" stereotype=\"Enumeration\" icon=\"☰\">\n    <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EEnum\"/>\n    <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n    <style href=\"#enumStyle\"/>\n    <compartments separator=\"false\" title=\"LITERALS\">\n      <from href=\"http://www.eclipse.org/emf/2002/Ecore#//EEnum/eLiterals\"/>\n      <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n      <detailFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EEnumLiteral/value\"/>\n    </compartments>\n  </nodes>\n\n  <!-- Single datatype root -->\n  <nodes name=\"DatatypeRoot\" stereotype=\"Datatype\" icon=\"◈\">\n    <sourceClass href=\"http://www.eclipse.org/emf/2002/Ecore#//EDataType\"/>\n    <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//ENamedElement/name\"/>\n    <style href=\"#datatypeStyle\"/>\n    <compartments separator=\"false\" title=\"INSTANCE CLASS\">\n      <labelFeature href=\"http://www.eclipse.org/emf/2002/Ecore#//EClassifier/instanceClassName\"/>\n    </compartments>\n  </nodes>\n</diagrammodel:DiagramModel>\n";

const _hoisted_1$9 = { class: "ecore-diagram-preview" };
const _hoisted_2$9 = {
  key: 0,
  class: "diagram-error"
};
const _hoisted_3$8 = {
  key: 1,
  class: "diagram-loading"
};
const _hoisted_4$8 = {
  key: 2,
  class: "diagram-error",
  role: "alert"
};
const _hoisted_5$8 = {
  key: 3,
  class: "diagram-empty"
};
const _sfc_main$a = /* @__PURE__ */ defineComponent({
  __name: "EcoreDiagramPreview",
  props: {
    selectedObject: {},
    mode: {},
    rootPackage: {}
  },
  emits: ["navigate"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const diagramModel = shallowRef(null);
    const rendererRef = ref(null);
    const loading = ref(true);
    const loadError = ref(null);
    onMounted(async () => {
      try {
        const rs = new EResourceSetImpl();
        rs.getPackageRegistry().set("http://www.eclipse.org/emf/2002/Ecore", getEcorePackage());
        const metaRes = new XMIResource(new URI("diagrammodel.ecore"));
        metaRes.setResourceSet(rs);
        await metaRes.loadFromString(diagrammodelEcore);
        const dmPkg = metaRes.getContents()[0];
        if (dmPkg) {
          const nsURI = dmPkg.eGet(dmPkg.eClass().getEStructuralFeature("nsURI"));
          rs.getPackageRegistry().set(String(nsURI), dmPkg);
        }
        const diagRes = new XMIResource(new URI("ecore-class-diagram.xmi"));
        diagRes.setResourceSet(rs);
        await diagRes.loadFromString(ecoreClassDiagramXmi);
        const contents = diagRes.getContents();
        if (contents.length > 0) {
          diagramModel.value = contents[0];
        }
      } catch (e) {
        loadError.value = String(e);
        console.error("[EcoreDiagramPreview] Failed to load diagram model:", e);
      } finally {
        loading.value = false;
      }
    });
    const diagramRoot = computed(() => {
      const sel = props.selectedObject;
      if (!sel) return null;
      if (props.mode === "instance") {
        return props.rootPackage ?? null;
      }
      try {
        const cn = sel.eClass().getName();
        if (cn === "EPackage" || cn === "EClass" || cn === "EEnum" || cn === "EDataType") {
          return sel;
        }
      } catch {
      }
      return null;
    });
    const highlightId = computed(() => null);
    const modelRef = computed(() => diagramModel.value);
    const rootRef = computed(() => diagramRoot.value);
    const { laidOut, nodeIndex, edgeMeta, renderVersion, portNodeMap, layoutPending, layoutError } = useElkLayout(modelRef, rootRef);
    watch(laidOut, async (g) => {
      if (!g) return;
      await nextTick();
      const renderer = rendererRef.value;
      if (!renderer) return;
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      function walkBounds(parent, offX, offY) {
        for (const c of parent.children ?? []) {
          const x = offX + (c.x ?? 0);
          const y = offY + (c.y ?? 0);
          const w = c.width ?? 220;
          const h = c.height ?? 34;
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x + w > maxX) maxX = x + w;
          if (y + h > maxY) maxY = y + h;
          walkBounds(c, x, y);
        }
      }
      walkBounds(g, 0, 0);
      if (minX < Infinity) {
        const svgEl = renderer.$el;
        const containerW = svgEl?.clientWidth ?? 400;
        const containerH = svgEl?.clientHeight ?? 300;
        renderer.fitToContent({ x: minX, y: minY, w: maxX - minX, h: maxY - minY }, containerW, containerH);
      }
    });
    const hasDiagram = computed(() => !!diagramModel.value && !!diagramRoot.value);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$9, [
        unref(loadError) ? (openBlock(), createElementBlock("div", _hoisted_2$9, [
          _cache[1] || (_cache[1] = createElementVNode(
            "span",
            { class: "error-icon" },
            "⚠",
            -1
            /* CACHED */
          )),
          createElementVNode(
            "span",
            null,
            toDisplayString(unref(loadError)),
            1
            /* TEXT */
          )
        ])) : createCommentVNode("v-if", true),
        unref(loading) || unref(layoutPending) ? (openBlock(), createElementBlock("div", _hoisted_3$8, [..._cache[2] || (_cache[2] = [
          createElementVNode(
            "div",
            { class: "loading-bar" },
            null,
            -1
            /* CACHED */
          )
        ])])) : unref(layoutError) ? (openBlock(), createElementBlock("div", _hoisted_4$8, [
          _cache[3] || (_cache[3] = createElementVNode(
            "span",
            { class: "error-icon" },
            "⚠",
            -1
            /* CACHED */
          )),
          createElementVNode(
            "span",
            null,
            "Diagramm konnte nicht gezeichnet werden: " + toDisplayString(unref(layoutError)),
            1
            /* TEXT */
          )
        ])) : !unref(hasDiagram) ? (openBlock(), createElementBlock("div", _hoisted_5$8, [..._cache[4] || (_cache[4] = [
          createElementVNode(
            "span",
            { class: "empty-text" },
            "No diagram available",
            -1
            /* CACHED */
          )
        ])])) : (openBlock(), createBlock(DiagramRenderer, {
          key: 4,
          ref_key: "rendererRef",
          ref: rendererRef,
          laidOut: unref(laidOut),
          nodeIndex: unref(nodeIndex),
          edgeMeta: unref(edgeMeta),
          renderVersion: unref(renderVersion),
          portNodeMap: unref(portNodeMap),
          highlightId: unref(highlightId),
          onNavigate: _cache[0] || (_cache[0] = (obj) => emit("navigate", obj))
        }, null, 8, ["laidOut", "nodeIndex", "edgeMeta", "renderVersion", "portNodeMap", "highlightId"]))
      ]);
    };
  }
});

const EcoreDiagramPreview = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["__scopeId", "data-v-18b5f730"]]);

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
let workspaceKind = null;
function setWorkspaceKind(kind) {
  workspaceKind = kind;
}
function fitsWorkspace(art) {
  return !workspaceKind || !art.workspaceKind || art.workspaceKind === workspaceKind;
}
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
    if (!fitsWorkspace(art)) return false;
    const ueberNsUri = !!nsURI && !!art.nsURIs?.includes(nsURI);
    const ueberEndung = art.extensions.some((e) => e.toLowerCase() === endung);
    return ueberNsUri || ueberEndung;
  });
  return passend.sort((a, b) => rang(b, endung, nsURI) - rang(a, endung, nsURI));
}
function rang(art, endung, nsURI) {
  const nsTreffer = nsURI && art.nsURIs?.includes(nsURI) ? 1e3 : 0;
  const endungsTreffer = art.extensions.some((e) => e.toLowerCase() === endung) ? 100 : 0;
  const artTreffer = workspaceKind && art.workspaceKind === workspaceKind ? 500 : 0;
  return nsTreffer + endungsTreffer + artTreffer + (art.priority ?? 0);
}
function editorFuer(pfad, inhalt) {
  const nsURI = inhalt ? wurzelNsUri(inhalt) : null;
  const ueberPfad = zuordnungen.find((z) => z.pattern && passtMuster(z.pattern, pfad));
  const ueberNsUri = nsURI ? zuordnungen.find((z) => !z.pattern && z.nsURI === nsURI) : void 0;
  const regel = ueberPfad ?? ueberNsUri;
  if (regel) {
    const gewuenscht = arten.value.find((a) => a.id === regel.editorId);
    if (gewuenscht && fitsWorkspace(gewuenscht)) return gewuenscht;
  }
  return kandidatenFuer(pfad, inhalt)[0] ?? null;
}

const _hoisted_1$8 = {
  key: 0,
  class: "rs-status__missing"
};
const _hoisted_2$8 = {
  class: "rs-tabs",
  role: "tablist"
};
const _hoisted_3$7 = ["aria-selected"];
const _hoisted_4$7 = { class: "rs-tab__count" };
const _hoisted_5$7 = ["aria-selected"];
const _hoisted_6$7 = { class: "rs-tab__count" };
const _hoisted_7$6 = {
  key: 0,
  class: "rs-pane",
  "data-testid": "gene.ResourceSetDialog.Resources"
};
const _hoisted_8$6 = {
  key: 0,
  class: "rs-empty"
};
const _hoisted_9$6 = {
  key: 1,
  class: "rs-table"
};
const _hoisted_10$6 = { class: "rs-file" };
const _hoisted_11$6 = {
  key: 0,
  class: "rs-sub"
};
const _hoisted_12$6 = {
  key: 0,
  class: "pi pi-link"
};
const _hoisted_13$6 = { class: "rs-muted" };
const _hoisted_14$6 = { class: "rs-col-num" };
const _hoisted_15$6 = {
  key: 1,
  class: "rs-muted"
};
const _hoisted_16$6 = { class: "rs-col-action" };
const _hoisted_17$6 = ["onClick"];
const _hoisted_18$6 = {
  class: "rs-split",
  "data-testid": "gene.ResourceSetDialog.Metamodels"
};
const _hoisted_19$5 = {
  class: "rs-list",
  role: "listbox",
  "aria-label": "Metamodelle"
};
const _hoisted_20$5 = { class: "rs-group" };
const _hoisted_21$4 = { class: "rs-group__count" };
const _hoisted_22$4 = {
  key: 0,
  class: "rs-empty"
};
const _hoisted_23$4 = ["aria-selected", "data-testid", "onClick"];
const _hoisted_24$3 = { class: "rs-item__name" };
const _hoisted_25$2 = { class: "rs-item__ns" };
const _hoisted_26$2 = {
  key: 0,
  class: "rs-item__origin"
};
const _hoisted_27$1 = {
  class: "rs-group",
  "data-testid": "gene.ResourceSetDialog.Catalog"
};
const _hoisted_28 = { class: "rs-group__count" };
const _hoisted_29 = { class: "rs-group__sub" };
const _hoisted_30 = ["aria-selected", "disabled", "data-testid", "onClick"];
const _hoisted_31 = { class: "rs-item__name" };
const _hoisted_32 = { class: "rs-item__ns" };
const _hoisted_33 = { class: "rs-diagram" };
const _hoisted_34 = {
  key: 0,
  class: "rs-placeholder"
};
const _hoisted_35 = { class: "rs-diagram__head" };
const _hoisted_36 = { class: "rs-diagram__title" };
const _hoisted_37 = { class: "rs-sub" };
const _hoisted_38 = ["value"];
const _hoisted_39 = ["value"];
const _hoisted_40 = { class: "rs-diagram__body" };
const _hoisted_41 = {
  key: 0,
  class: "rs-placeholder"
};
const _hoisted_42 = {
  key: 1,
  class: "rs-placeholder rs-placeholder--error"
};
const _hoisted_43 = {
  key: 2,
  class: "rs-placeholder"
};
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "ResourceSetStatus",
  setup(__props) {
    const summary = computed(() => summaryOf(fileStates.value));
    const visible = ref(false);
    const tab = ref("files");
    const files = computed(
      () => [...fileStates.value.entries()].map(([path, status]) => ({ path, status })).sort((a, b) => a.path.localeCompare(b.path))
    );
    const STATE_LABEL = {
      open: "Offen",
      along: "Mitgeladen",
      orphan: "Ohne Tab"
    };
    function stateLabel(status) {
      return STATE_LABEL[status.state];
    }
    function fileName(path) {
      return path.split("/").pop() || path;
    }
    function folderOf(path) {
      const at = path.lastIndexOf("/");
      return at > 0 ? path.slice(0, at) : "";
    }
    function details(status) {
      if (status.state === "open") {
        return status.openIn.map((id) => alleEditorArten().find((a) => a.id === id)?.name ?? id).join(", ");
      }
      if (status.state === "along") return `weil ${fileName(status.referrer ?? "")} darauf verweist`;
      return "kein Tab hält sie mehr";
    }
    function showProblems$1() {
      visible.value = false;
      showProblems();
    }
    const loadedModels = ref([]);
    const bundles = ref([]);
    const modelCount = computed(
      () => loadedModels.value.length + bundles.value.reduce((n, b) => n + b.models.length, 0)
    );
    function open() {
      const rows = currentMetamodelRows();
      loadedModels.value = rows.map((r) => ({ nsURI: r.nsURI, name: r.name, origin: r.origin, loaded: true, pkg: r.pkg }));
      const loaded = new Set(rows.map((r) => r.nsURI));
      bundles.value = [];
      void readMetamodelCatalogs().then((found) => {
        bundles.value = found.map((c) => ({
          label: c.label,
          version: c.version,
          models: c.models.filter((m) => !loaded.has(m.nsURI)).map((m) => ({ nsURI: m.nsURI, name: m.name, origin: "", loaded: false, read: c.read ? () => c.read(m.nsURI) : void 0 })).sort((a, b) => a.name.localeCompare(b.name))
        })).filter((b) => b.models.length > 0);
      });
      visible.value = true;
    }
    const selected = shallowRef(null);
    const choices = shallowRef([]);
    const current = shallowRef(null);
    const diagramLoading = ref(false);
    const diagramError = ref(null);
    async function select(entry) {
      selected.value = entry;
      choices.value = [];
      current.value = null;
      diagramError.value = null;
      diagramLoading.value = true;
      try {
        const pkg = entry.pkg ?? (entry.read ? await packageToLookAt(await entry.read(), entry.nsURI) : null);
        if (selected.value !== entry) return;
        if (!pkg) throw new Error("Das Metamodell ließ sich nicht lesen.");
        choices.value = packageChoices(pkg);
        current.value = firstDrawable(choices.value);
      } catch (e) {
        if (selected.value === entry) diagramError.value = e instanceof Error ? e.message : String(e);
      } finally {
        if (selected.value === entry) diagramLoading.value = false;
      }
    }
    function choose(label) {
      current.value = choices.value.find((c) => c.label === label) ?? current.value;
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(
        Fragment,
        null,
        [
          createElementVNode(
            "span",
            {
              class: "rs-status",
              role: "button",
              tabindex: "0",
              "data-testid": "gene.StatusBar.ResourceSet",
              onClick: open,
              onKeydown: withKeys(open, ["enter"])
            },
            [
              createTextVNode(
                toDisplayString(unref(summary).text),
                1
                /* TEXT */
              ),
              unref(summary).notFound > 0 ? (openBlock(), createElementBlock(
                "span",
                _hoisted_1$8,
                " · " + toDisplayString(unref(summary).notFound) + " nicht gefunden",
                1
                /* TEXT */
              )) : createCommentVNode("v-if", true)
            ],
            32
            /* NEED_HYDRATION */
          ),
          createVNode(unref(Dialog), {
            visible: unref(visible),
            "onUpdate:visible": _cache[3] || (_cache[3] = ($event) => isRef(visible) ? visible.value = $event : null),
            header: "ResourceSet",
            modal: true,
            "dismissable-mask": true,
            style: { width: "1120px", maxWidth: "95vw" },
            "content-style": { padding: 0 },
            "data-testid": "gene.ResourceSetDialog"
          }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_2$8, [
                createElementVNode("button", {
                  type: "button",
                  role: "tab",
                  class: normalizeClass(["rs-tab", { "is-active": unref(tab) === "files" }]),
                  "aria-selected": unref(tab) === "files",
                  "data-testid": "gene.ResourceSetDialog.Tab.Resources",
                  onClick: _cache[0] || (_cache[0] = ($event) => tab.value = "files")
                }, [
                  _cache[4] || (_cache[4] = createTextVNode(
                    "Ressourcen ",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "span",
                    _hoisted_4$7,
                    toDisplayString(unref(files).length),
                    1
                    /* TEXT */
                  )
                ], 10, _hoisted_3$7),
                createElementVNode("button", {
                  type: "button",
                  role: "tab",
                  class: normalizeClass(["rs-tab", { "is-active": unref(tab) === "metamodels" }]),
                  "aria-selected": unref(tab) === "metamodels",
                  "data-testid": "gene.ResourceSetDialog.Tab.Metamodels",
                  onClick: _cache[1] || (_cache[1] = ($event) => tab.value = "metamodels")
                }, [
                  _cache[5] || (_cache[5] = createTextVNode(
                    "Metamodelle ",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "span",
                    _hoisted_6$7,
                    toDisplayString(unref(modelCount)),
                    1
                    /* TEXT */
                  )
                ], 10, _hoisted_5$7)
              ]),
              createCommentVNode(" Resources "),
              unref(tab) === "files" ? (openBlock(), createElementBlock("div", _hoisted_7$6, [
                unref(files).length === 0 ? (openBlock(), createElementBlock("p", _hoisted_8$6, "Keine Ressource im ResourceSet.")) : (openBlock(), createElementBlock("table", _hoisted_9$6, [
                  _cache[7] || (_cache[7] = createElementVNode(
                    "thead",
                    null,
                    [
                      createElementVNode("tr", null, [
                        createElementVNode("th", null, "Ressource"),
                        createElementVNode("th", { class: "rs-col-state" }, "Zustand"),
                        createElementVNode("th", null, "Grund"),
                        createElementVNode("th", { class: "rs-col-num" }, "Nicht aufgelöst"),
                        createElementVNode("th", { class: "rs-col-action" })
                      ])
                    ],
                    -1
                    /* CACHED */
                  )),
                  createElementVNode("tbody", null, [
                    (openBlock(true), createElementBlock(
                      Fragment,
                      null,
                      renderList(unref(files), (row) => {
                        return openBlock(), createElementBlock("tr", {
                          key: row.path
                        }, [
                          createElementVNode("td", null, [
                            createElementVNode(
                              "div",
                              _hoisted_10$6,
                              toDisplayString(fileName(row.path)),
                              1
                              /* TEXT */
                            ),
                            folderOf(row.path) ? (openBlock(), createElementBlock(
                              "div",
                              _hoisted_11$6,
                              toDisplayString(folderOf(row.path)),
                              1
                              /* TEXT */
                            )) : createCommentVNode("v-if", true)
                          ]),
                          createElementVNode("td", null, [
                            createElementVNode(
                              "span",
                              {
                                class: normalizeClass(["rs-chip", `rs-chip--${row.status.state}`])
                              },
                              [
                                row.status.state === "along" ? (openBlock(), createElementBlock("i", _hoisted_12$6)) : createCommentVNode("v-if", true),
                                createTextVNode(
                                  toDisplayString(stateLabel(row.status)),
                                  1
                                  /* TEXT */
                                )
                              ],
                              2
                              /* CLASS */
                            )
                          ]),
                          createElementVNode(
                            "td",
                            _hoisted_13$6,
                            toDisplayString(details(row.status)),
                            1
                            /* TEXT */
                          ),
                          createElementVNode("td", _hoisted_14$6, [
                            row.status.unresolved > 0 ? (openBlock(), createElementBlock("button", {
                              key: 0,
                              type: "button",
                              class: "rs-link rs-link--warn",
                              onClick: showProblems$1
                            }, [
                              _cache[6] || (_cache[6] = createElementVNode(
                                "i",
                                { class: "pi pi-exclamation-triangle" },
                                null,
                                -1
                                /* CACHED */
                              )),
                              createTextVNode(
                                " " + toDisplayString(row.status.unresolved),
                                1
                                /* TEXT */
                              )
                            ])) : (openBlock(), createElementBlock("span", _hoisted_15$6, "–"))
                          ]),
                          createElementVNode("td", _hoisted_16$6, [
                            row.status.state === "orphan" ? (openBlock(), createElementBlock("button", {
                              key: 0,
                              type: "button",
                              class: "rs-link",
                              "data-testid": "gene.ResourceSetDialog.Remove",
                              onClick: ($event) => unref(removeFromResourceSet)(row.path)
                            }, "Entfernen", 8, _hoisted_17$6)) : createCommentVNode("v-if", true)
                          ])
                        ]);
                      }),
                      128
                      /* KEYED_FRAGMENT */
                    ))
                  ])
                ]))
              ])) : (openBlock(), createElementBlock(
                Fragment,
                { key: 1 },
                [
                  createCommentVNode(" Metamodels: list and class diagram "),
                  createElementVNode("div", _hoisted_18$6, [
                    createElementVNode("div", _hoisted_19$5, [
                      createElementVNode("div", _hoisted_20$5, [
                        _cache[8] || (_cache[8] = createTextVNode(
                          "Geladen ",
                          -1
                          /* CACHED */
                        )),
                        createElementVNode(
                          "span",
                          _hoisted_21$4,
                          toDisplayString(unref(loadedModels).length),
                          1
                          /* TEXT */
                        )
                      ]),
                      unref(loadedModels).length === 0 ? (openBlock(), createElementBlock("p", _hoisted_22$4, "Kein Metamodell im ResourceSet.")) : createCommentVNode("v-if", true),
                      (openBlock(true), createElementBlock(
                        Fragment,
                        null,
                        renderList(unref(loadedModels), (m) => {
                          return openBlock(), createElementBlock("button", {
                            key: m.nsURI,
                            type: "button",
                            role: "option",
                            class: normalizeClass(["rs-item", { "is-selected": unref(selected)?.nsURI === m.nsURI }]),
                            "aria-selected": unref(selected)?.nsURI === m.nsURI,
                            "data-testid": `gene.ResourceSetDialog.Model.${m.name}`,
                            onClick: ($event) => select(m)
                          }, [
                            createElementVNode(
                              "span",
                              _hoisted_24$3,
                              toDisplayString(m.name),
                              1
                              /* TEXT */
                            ),
                            createElementVNode(
                              "span",
                              _hoisted_25$2,
                              toDisplayString(m.nsURI),
                              1
                              /* TEXT */
                            ),
                            m.origin ? (openBlock(), createElementBlock(
                              "span",
                              _hoisted_26$2,
                              toDisplayString(m.origin),
                              1
                              /* TEXT */
                            )) : createCommentVNode("v-if", true)
                          ], 10, _hoisted_23$4);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      )),
                      (openBlock(true), createElementBlock(
                        Fragment,
                        null,
                        renderList(unref(bundles), (bundle) => {
                          return openBlock(), createElementBlock(
                            Fragment,
                            {
                              key: bundle.label
                            },
                            [
                              createElementVNode("div", _hoisted_27$1, [
                                createTextVNode(
                                  toDisplayString(bundle.label) + " ",
                                  1
                                  /* TEXT */
                                ),
                                createElementVNode(
                                  "span",
                                  _hoisted_28,
                                  toDisplayString(bundle.models.length),
                                  1
                                  /* TEXT */
                                ),
                                createElementVNode("div", _hoisted_29, [
                                  _cache[9] || (_cache[9] = createTextVNode(
                                    " nicht geladen, kommt bei Bedarf",
                                    -1
                                    /* CACHED */
                                  )),
                                  bundle.version ? (openBlock(), createElementBlock(
                                    Fragment,
                                    { key: 0 },
                                    [
                                      createTextVNode(
                                        " · " + toDisplayString(bundle.version),
                                        1
                                        /* TEXT */
                                      )
                                    ],
                                    64
                                    /* STABLE_FRAGMENT */
                                  )) : createCommentVNode("v-if", true)
                                ])
                              ]),
                              (openBlock(true), createElementBlock(
                                Fragment,
                                null,
                                renderList(bundle.models, (m) => {
                                  return openBlock(), createElementBlock("button", {
                                    key: m.nsURI,
                                    type: "button",
                                    role: "option",
                                    class: normalizeClass(["rs-item rs-item--unloaded", { "is-selected": unref(selected)?.nsURI === m.nsURI }]),
                                    "aria-selected": unref(selected)?.nsURI === m.nsURI,
                                    disabled: !m.read,
                                    "data-testid": `gene.ResourceSetDialog.Model.${m.name}`,
                                    onClick: ($event) => select(m)
                                  }, [
                                    createElementVNode(
                                      "span",
                                      _hoisted_31,
                                      toDisplayString(m.name),
                                      1
                                      /* TEXT */
                                    ),
                                    createElementVNode(
                                      "span",
                                      _hoisted_32,
                                      toDisplayString(m.nsURI),
                                      1
                                      /* TEXT */
                                    )
                                  ], 10, _hoisted_30);
                                }),
                                128
                                /* KEYED_FRAGMENT */
                              ))
                            ],
                            64
                            /* STABLE_FRAGMENT */
                          );
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ]),
                    createElementVNode("div", _hoisted_33, [
                      !unref(selected) ? (openBlock(), createElementBlock("div", _hoisted_34, [..._cache[10] || (_cache[10] = [
                        createElementVNode(
                          "i",
                          { class: "pi pi-sitemap" },
                          null,
                          -1
                          /* CACHED */
                        ),
                        createElementVNode(
                          "span",
                          null,
                          "Ein Metamodell wählen, um seine Klassen zu sehen.",
                          -1
                          /* CACHED */
                        )
                      ])])) : (openBlock(), createElementBlock(
                        Fragment,
                        { key: 1 },
                        [
                          createElementVNode("div", _hoisted_35, [
                            createElementVNode("div", null, [
                              createElementVNode(
                                "div",
                                _hoisted_36,
                                toDisplayString(unref(selected).name),
                                1
                                /* TEXT */
                              ),
                              createElementVNode("div", _hoisted_37, [
                                createTextVNode(
                                  toDisplayString(unref(selected).nsURI),
                                  1
                                  /* TEXT */
                                ),
                                !unref(selected).loaded ? (openBlock(), createElementBlock(
                                  Fragment,
                                  { key: 0 },
                                  [
                                    createTextVNode(" · nur angesehen, nicht geladen")
                                  ],
                                  64
                                  /* STABLE_FRAGMENT */
                                )) : createCommentVNode("v-if", true)
                              ])
                            ]),
                            unref(choices).length > 1 ? (openBlock(), createElementBlock("select", {
                              key: 0,
                              class: "rs-select",
                              "aria-label": "Paket",
                              "data-testid": "gene.ResourceSetDialog.Package",
                              value: unref(current)?.label,
                              onChange: _cache[2] || (_cache[2] = ($event) => choose($event.target.value))
                            }, [
                              (openBlock(true), createElementBlock(
                                Fragment,
                                null,
                                renderList(unref(choices), (c) => {
                                  return openBlock(), createElementBlock("option", {
                                    key: c.label,
                                    value: c.label
                                  }, toDisplayString(c.label) + " (" + toDisplayString(c.classifiers) + ") ", 9, _hoisted_39);
                                }),
                                128
                                /* KEYED_FRAGMENT */
                              ))
                            ], 40, _hoisted_38)) : createCommentVNode("v-if", true)
                          ]),
                          createElementVNode("div", _hoisted_40, [
                            unref(diagramLoading) ? (openBlock(), createElementBlock("div", _hoisted_41, "Wird gelesen …")) : unref(diagramError) ? (openBlock(), createElementBlock(
                              "div",
                              _hoisted_42,
                              toDisplayString(unref(diagramError)),
                              1
                              /* TEXT */
                            )) : unref(current) && unref(current).classifiers === 0 ? (openBlock(), createElementBlock("div", _hoisted_43, " Dieses Paket hat keine eigenen Klassen. ")) : unref(current) ? (openBlock(), createBlock(unref(EcoreDiagramPreview), {
                              key: unref(current).label + unref(selected).nsURI,
                              "selected-object": unref(current).pkg,
                              mode: "metamodel"
                            }, null, 8, ["selected-object"])) : createCommentVNode("v-if", true)
                          ])
                        ],
                        64
                        /* STABLE_FRAGMENT */
                      ))
                    ])
                  ])
                ],
                2112
                /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
              ))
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

const ResourceSetStatus = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["__scopeId", "data-v-68eb1973"]]);

const instanceCommandsEcore = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ecore:EPackage xmi:version=\"2.0\" xmlns:xmi=\"http://www.omg.org/XMI\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:ecore=\"http://www.eclipse.org/emf/2002/Ecore\" name=\"instancecommands\" nsURI=\"http://gene/commands/instance-tree/1.0.0\"\n    nsPrefix=\"instancecommands\">\n\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"InstanceCommands\"\n      eSuperTypes=\"command-model.ecore#//CommandInterface\">\n\n    <eOperations name=\"loadInstance\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"instance.loadInstance\"/>\n        <details key=\"label\" value=\"Load Instance\"/>\n        <details key=\"category\" value=\"MODEL\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-download\"/>\n        <details key=\"when\" value=\"hasWorkspace\"/>\n      </eAnnotations>\n      <eParameters name=\"path\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" lowerBound=\"1\"/>\n    </eOperations>\n\n    <eOperations name=\"saveInstance\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"instance.saveInstance\"/>\n        <details key=\"label\" value=\"Save Instance\"/>\n        <details key=\"category\" value=\"MODEL\"/>\n        <details key=\"scope\" value=\"EDITOR\"/>\n        <details key=\"keybinding\" value=\"Ctrl+S\"/>\n        <details key=\"icon\" value=\"pi pi-save\"/>\n        <details key=\"when\" value=\"perspectiveId == 'model-editor' &amp;&amp; hasWorkspace\"/>\n      </eAnnotations>\n    </eOperations>\n\n    <eOperations name=\"createInstance\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"instance.createInstance\"/>\n        <details key=\"label\" value=\"Create Instance\"/>\n        <details key=\"category\" value=\"MODEL\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-plus\"/>\n      </eAnnotations>\n      <eParameters name=\"className\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    </eOperations>\n\n    <eOperations name=\"setIcon\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"instance.setIcon\"/>\n        <details key=\"label\" value=\"Set Icon...\"/>\n        <details key=\"category\" value=\"MODEL\"/>\n        <details key=\"scope\" value=\"OBJECT\"/>\n        <details key=\"icon\" value=\"pi pi-palette\"/>\n        <details key=\"when\" value=\"hasSelection\"/>\n      </eAnnotations>\n      <eParameters name=\"targetType\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    </eOperations>\n\n    <eOperations name=\"deleteSelected\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"instance.deleteSelected\"/>\n        <details key=\"label\" value=\"Delete Selected\"/>\n        <details key=\"category\" value=\"EDIT\"/>\n        <details key=\"scope\" value=\"OBJECT\"/>\n        <details key=\"keybinding\" value=\"Delete\"/>\n        <details key=\"icon\" value=\"pi pi-trash\"/>\n        <details key=\"when\" value=\"hasSelection\"/>\n      </eAnnotations>\n    </eOperations>\n\n    <eOperations name=\"importXmi\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"instance.importXmi\"/>\n        <details key=\"label\" value=\"Import XMI\"/>\n        <details key=\"category\" value=\"MODEL\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-file-import\"/>\n      </eAnnotations>\n      <eParameters name=\"xmiContent\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" lowerBound=\"1\"/>\n      <eParameters name=\"mode\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n      <eParameters name=\"targetResourceUri\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    </eOperations>\n\n    <eOperations name=\"duplicateSelected\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"instance.duplicateSelected\"/>\n        <details key=\"label\" value=\"Duplicate Selected\"/>\n        <details key=\"category\" value=\"EDIT\"/>\n        <details key=\"scope\" value=\"OBJECT\"/>\n        <details key=\"keybinding\" value=\"Ctrl+D\"/>\n        <details key=\"icon\" value=\"pi pi-copy\"/>\n        <details key=\"when\" value=\"hasSelection\"/>\n      </eAnnotations>\n    </eOperations>\n\n  </eClassifiers>\n</ecore:EPackage>\n";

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

function getEditorContextService() {
  return {
    createMetamodelContext,
    registerEditorArt,
    unregisterEditorArt,
    alleEditorArten,
    abgeloestePerspektiven,
    setEditorZuordnungen,
    setWorkspaceKind,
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
const _hoisted_13$5 = ["src"];
const _hoisted_14$5 = { class: "klassenauswahl__name" };
const _hoisted_15$5 = {
  key: 2,
  class: "klassenauswahl__klasse"
};
const _hoisted_16$5 = { class: "klassenauswahl__paket" };
const _hoisted_17$5 = {
  key: 0,
  class: "klassenauswahl__leer"
};
const _hoisted_18$5 = { class: "klassenauswahl__fuss" };
const _hoisted_19$4 = { class: "klassenauswahl__legende" };
const _hoisted_20$4 = { class: "klassenauswahl__zaehler" };
const INTENDED_GROUP = "@intended";
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "AddChildDialog",
  props: {
    visible: { type: Boolean },
    options: {},
    start: {},
    target: {},
    header: {},
    targetPrefix: {}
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
      const first = props.start ?? props.options[0]?.ref;
      if (first !== void 0) chooseField(first);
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
      if (props.options.some((o) => o.ref === field.value)) emit("choose", info.eClass, field.value);
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(unref(Dialog), {
        visible: __props.visible,
        modal: "",
        header: __props.header ?? "Element hinzufügen",
        style: { width: "48rem", maxWidth: "95vw" },
        "onUpdate:visible": _cache[1] || (_cache[1] = ($event) => emit("update:visible", $event))
      }, {
        default: withCtx(() => [
          createElementVNode("div", _hoisted_1$7, [
            createElementVNode("div", _hoisted_2$7, [
              createTextVNode(
                toDisplayString(__props.targetPrefix ?? "unter") + " ",
                1
                /* TEXT */
              ),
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
                              info.icon?.iconDataUrl ? (openBlock(), createElementBlock("img", {
                                key: 0,
                                src: info.icon.iconDataUrl,
                                class: "klassenauswahl__icon klassenauswahl__icon--img",
                                alt: ""
                              }, null, 8, _hoisted_13$5)) : (openBlock(), createElementBlock(
                                "i",
                                {
                                  key: 1,
                                  class: normalizeClass([info.icon?.iconClass || "pi pi-file", "klassenauswahl__icon"])
                                },
                                null,
                                2
                                /* CLASS */
                              )),
                              createElementVNode(
                                "span",
                                _hoisted_14$5,
                                toDisplayString(info.title),
                                1
                                /* TEXT */
                              ),
                              info.caption ? (openBlock(), createElementBlock(
                                "span",
                                _hoisted_15$5,
                                toDisplayString(info.name),
                                1
                                /* TEXT */
                              )) : createCommentVNode("v-if", true),
                              createElementVNode(
                                "span",
                                _hoisted_16$5,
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
                  _hoisted_17$5,
                  "Keine Klasse passt zu „" + toDisplayString(unref(search)) + '"',
                  1
                  /* TEXT */
                )) : createCommentVNode("v-if", true)
              ])
            ]),
            createElementVNode("div", _hoisted_18$5, [
              createElementVNode("span", _hoisted_19$4, [
                _cache[2] || (_cache[2] = createElementVNode(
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
                _hoisted_20$4,
                toDisplayString(unref(total)) + " Klassen",
                1
                /* TEXT */
              )
            ])
          ])
        ]),
        _: 1
        /* STABLE */
      }, 8, ["visible", "header"]);
    };
  }
});

const AddChildDialog = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-a9aab54a"]]);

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
const _hoisted_27 = { class: "selected-class" };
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
              _hoisted_27,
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

function originTooltip(referrer) {
  const file = referrer.split(/[\\/]/).pop() || referrer;
  return `Mitgeladen, weil ${file} darauf verweist`;
}

function projectMetamodelsOf(tsm) {
  return tsm?.getService?.(PROJECT_METAMODELS) ?? null;
}
function inProject(pkg, nsURIs) {
  for (let p = pkg; p; p = p.getESuperPackage?.()) {
    const ns = p.getNsURI?.();
    if (ns && nsURIs.has(ns)) return true;
  }
  return false;
}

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
const _hoisted_6$3 = ["data-testid"];
const _hoisted_7$2 = ["title"];
const _hoisted_8$2 = {
  key: 0,
  class: "resource-dirty",
  title: "Ungespeicherte Änderungen"
};
const _hoisted_9$2 = ["src"];
const _hoisted_10$2 = ["title"];
const _hoisted_11$2 = {
  key: 0,
  class: "node-type-tag"
};
const _hoisted_12$2 = ["title"];
const _hoisted_13$2 = ["onClick"];
const _hoisted_14$2 = {
  key: 0,
  class: "drop-message"
};
const _hoisted_15$2 = {
  key: 3,
  class: "drag-overlay"
};
const _hoisted_16$2 = { class: "menue-eintrag__label" };
const _hoisted_17$2 = {
  key: 1,
  class: "menue-eintrag__paket"
};
const _hoisted_18$2 = {
  key: 2,
  class: "pi pi-angle-right menue-eintrag__pfeil"
};
const _hoisted_19$1 = { class: "into-options" };
const _hoisted_20$1 = ["onClick"];
const _hoisted_21$1 = { class: "into-ref" };
const _hoisted_22$1 = {
  key: 0,
  class: "into-type"
};
const _hoisted_23$1 = { class: "dialog-content" };
const _hoisted_24$1 = { class: "field" };
const _hoisted_25 = { class: "field" };
const _hoisted_26 = { class: "new-resource-preview" };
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
    resourceDimmed: { type: Function },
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
      loadProjectMetamodels();
      const wanted = payload?.className;
      if (wanted) {
        const match = availableClasses.value.find((cls) => cls.qualifiedName === wanted) ?? availableClasses.value.find((cls) => cls.name === wanted);
        if (match) {
          createRootOf(match);
          return;
        }
      }
      openNewInstance();
    }
    function onAddMenuRequest(e) {
      loadProjectMetamodels();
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
      loadProjectMetamodels();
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
        { label: "New Instance", icon: "pi pi-plus", command: () => openNewInstance() }
      ];
      if (canManageResources.value) {
        items.push({ label: "New Resource…", icon: "pi pi-box", command: () => createResourcePrompt() });
      }
      return items;
    });
    const views = ctx.views ?? useSharedViews();
    const offeredPackages = computed(() => {
      const projectNsURIs = ctx.mode === "instance" ? projectMetamodelsOf(tsm)?.nsURIs() ?? null : null;
      const chosen = ctxAllPackages.value.filter((pkg) => {
        if (projectNsURIs) return inProject(pkg.ePackage, projectNsURIs);
        return !(ctx.mode === "instance" && pkg.isBuiltIn);
      });
      const listed = new Set(chosen.map((pkg) => toRaw(pkg.ePackage)));
      const below = (ePackage) => {
        for (let p = ePackage?.getESuperPackage?.(); p; p = p.getESuperPackage?.()) if (listed.has(toRaw(p))) return true;
        return false;
      };
      return chosen.filter((pkg) => !below(toRaw(pkg.ePackage)));
    });
    function classOffered(eClass) {
      return !views.activeView.value || !views.isTypeHidden(eClass);
    }
    const availableClasses = computed(() => {
      const classes = [];
      for (const pkg of offeredPackages.value) classes.push(...ctx.getConcreteClasses(pkg));
      return views.activeView.value ? classes.filter((cls) => classOffered(cls.eClass)) : classes;
    });
    function loadProjectMetamodels() {
      if (ctx.mode !== "instance") return;
      void projectMetamodelsOf(tsm)?.ensureLoaded().catch((e) => console.warn("[InstanceTree] Loading the project metamodels failed:", e));
    }
    loadProjectMetamodels();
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
        preferred: !!props.preferredClass?.(eClass),
        icon: getClassIconInfo(eClass)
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
      if (ref2) handleAddChild(eClass, ref2);
      klassenauswahlOptionen.value = [];
    }
    const showNewInstance = ref(false);
    const newInstanceOptions = shallowRef([]);
    const newInstanceTarget = ref("");
    function openNewInstance() {
      loadProjectMetamodels();
      newInstanceOptions.value = [{ ref: null, name: "", classes: availableClasses.value.map((c) => classInfo(c.eClass)), intended: /* @__PURE__ */ new Set() }];
      const res = toRaw(ctxSelectedNode.value?.kind === "resource" ? ctxSelectedNode.value?.data : null);
      newInstanceTarget.value = String(res?.getURI?.()?.toString?.()?.split("/").pop() ?? ctxSelectedNode.value?.label ?? "die Ressource");
      showNewInstance.value = true;
    }
    function chooseRootClass(eClass) {
      showNewInstance.value = false;
      createRootOf({ eClass });
      newInstanceOptions.value = [];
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
        command: () => openNewInstance()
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
          !unref(hasModels) ? (openBlock(), createElementBlock("div", _hoisted_1$4, [..._cache[17] || (_cache[17] = [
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
                _cache[18] || (_cache[18] = createElementVNode(
                  "i",
                  { class: "pi pi-plus-circle" },
                  null,
                  -1
                  /* CACHED */
                )),
                _cache[19] || (_cache[19] = createElementVNode(
                  "p",
                  null,
                  "No instances",
                  -1
                  /* CACHED */
                )),
                _cache[20] || (_cache[20] = createElementVNode(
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
                  onClick: _cache[0] || (_cache[0] = ($event) => openNewInstance())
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
                    _cache[21] || (_cache[21] = createElementVNode(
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
                          "tree-node--dimmed": node.kind === "resource" ? !!__props.resourceDimmed && __props.resourceDimmed(node.resource) : !!__props.nodeDimmed && __props.nodeDimmed(node.data)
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
                            createElementVNode("i", {
                              class: normalizeClass(["node-icon node-icon--resource pi", node.loadedBecauseOf ? "pi-link" : "pi-box"]),
                              "data-testid": node.loadedBecauseOf ? "gene.InstanceTree.resource.LoadedAlong" : void 0
                            }, null, 10, _hoisted_6$3),
                            createElementVNode("span", {
                              class: normalizeClass(["node-label node-label--resource", { "node-label--loaded-along": !!node.loadedBecauseOf }]),
                              title: node.loadedBecauseOf ? `${unref(originTooltip)(node.loadedBecauseOf)}
${node.uri}` : node.uri
                            }, toDisplayString(node.label), 11, _hoisted_7$2),
                            node.dirty ? (openBlock(), createElementBlock("span", _hoisted_8$2, "●")) : createCommentVNode("v-if", true)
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
                            }, null, 8, _hoisted_9$2)) : node.iconClass ? (openBlock(), createElementBlock(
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
                                }, toDisplayString(nameOf(node)), 9, _hoisted_10$2),
                                !__props.hideTypeTag || !__props.hideTypeTag(node.data) ? (openBlock(), createElementBlock(
                                  "span",
                                  _hoisted_11$2,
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
                            }, toDisplayString(node.label), 9, _hoisted_12$2))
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
                            }, [..._cache[22] || (_cache[22] = [
                              createElementVNode(
                                "i",
                                { class: "pi pi-ellipsis-h" },
                                null,
                                -1
                                /* CACHED */
                              )
                            ])], 8, _hoisted_13$2)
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
                      unref(dropMessage) ? (openBlock(), createElementBlock("div", _hoisted_14$2, [
                        _cache[23] || (_cache[23] = createElementVNode(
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
          unref(isDragOver) ? (openBlock(), createElementBlock("div", _hoisted_15$2, [..._cache[24] || (_cache[24] = [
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
                    _hoisted_16$2,
                    toDisplayString(item.label),
                    1
                    /* TEXT */
                  ),
                  item.paketPfad ? (openBlock(), createElementBlock(
                    "span",
                    _hoisted_17$2,
                    toDisplayString(item.paketPfad),
                    1
                    /* TEXT */
                  )) : createCommentVNode("v-if", true),
                  item.items ? (openBlock(), createElementBlock("span", _hoisted_18$2)) : createCommentVNode("v-if", true)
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
          createCommentVNode(' New Instance: the same dialog as "Element hinzufügen", without fields '),
          createVNode(AddChildDialog, {
            visible: unref(showNewInstance),
            "onUpdate:visible": _cache[10] || (_cache[10] = ($event) => isRef(showNewInstance) ? showNewInstance.value = $event : null),
            options: unref(newInstanceOptions),
            start: null,
            target: unref(newInstanceTarget),
            header: "New Instance",
            "target-prefix": "in",
            onChoose: chooseRootClass
          }, null, 8, ["visible", "options", "target"]),
          createCommentVNode(" Insert-into dialog: target has several matching containment references "),
          createVNode(unref(Dialog), {
            visible: unref(showIntoDialog),
            "onUpdate:visible": _cache[11] || (_cache[11] = ($event) => isRef(showIntoDialog) ? showIntoDialog.value = $event : null),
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
              createElementVNode("div", _hoisted_19$1, [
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
                      _cache[25] || (_cache[25] = createElementVNode(
                        "i",
                        { class: "pi pi-sitemap" },
                        null,
                        -1
                        /* CACHED */
                      )),
                      createElementVNode(
                        "span",
                        _hoisted_21$1,
                        toDisplayString(refLabel(r)),
                        1
                        /* TEXT */
                      ),
                      refTypeLabel(r) ? (openBlock(), createElementBlock(
                        "span",
                        _hoisted_22$1,
                        toDisplayString(refTypeLabel(r)),
                        1
                        /* TEXT */
                      )) : createCommentVNode("v-if", true)
                    ], 8, _hoisted_20$1);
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
            "onUpdate:visible": _cache[15] || (_cache[15] = ($event) => isRef(showNewResourceDialog) ? showNewResourceDialog.value = $event : null),
            header: "New Resource",
            modal: true,
            style: { width: "440px" }
          }, {
            footer: withCtx(() => [
              createVNode(unref(Button), {
                label: "Cancel",
                severity: "secondary",
                onClick: _cache[14] || (_cache[14] = ($event) => showNewResourceDialog.value = false)
              }),
              createVNode(unref(Button), {
                label: "Create",
                icon: "pi pi-plus",
                onClick: confirmNewResource,
                disabled: !unref(newResourceName).trim()
              }, null, 8, ["disabled"])
            ]),
            default: withCtx(() => [
              createElementVNode("div", _hoisted_23$1, [
                createElementVNode("div", _hoisted_24$1, [
                  _cache[26] || (_cache[26] = createElementVNode(
                    "label",
                    null,
                    "Name",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    modelValue: unref(newResourceName),
                    "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => isRef(newResourceName) ? newResourceName.value = $event : null),
                    placeholder: "my-instances",
                    class: "w-full",
                    onKeyup: withKeys(confirmNewResource, ["enter"])
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_25, [
                  _cache[27] || (_cache[27] = createElementVNode(
                    "label",
                    null,
                    "Path (folder, relative to workspace)",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(Dropdown), {
                    modelValue: unref(newResourcePath),
                    "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => isRef(newResourcePath) ? newResourcePath.value = $event : null),
                    options: unref(folderOptions),
                    optionLabel: "label",
                    optionValue: "value",
                    placeholder: "Select or type a folder…",
                    editable: "",
                    class: "w-full"
                  }, null, 8, ["modelValue", "options"])
                ]),
                createElementVNode("p", _hoisted_26, [
                  _cache[28] || (_cache[28] = createElementVNode(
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
            "onUpdate:visible": _cache[16] || (_cache[16] = ($event) => isRef(showViewsEditor) ? showViewsEditor.value = $event : null),
            packages: unref(ctxAllPackages)
          }, null, 8, ["visible", "packages"])
        ],
        34
        /* CLASS, NEED_HYDRATION */
      );
    };
  }
});

const InstanceTree = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-1b39d02b"]]);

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
    instanzTabUngesichertReferenziert: instanzTabUngesichertReferenziert,
    offeneInstanzTabIds: offeneInstanzTabIds,
    geteiltesModellUebernehmen: geteiltesModellUebernehmen,
    // The document of a CWM workspace: all its instance files
    workspaceDokument: workspaceDokument,
    heldResource: heldResource,
    setWorkspaceFile: setWorkspaceFile,
    getWorkspaceFile: getWorkspaceFile,
    isWorkspaceView: isWorkspaceView,
    WORKSPACE_DOCUMENT_ID: WORKSPACE_DOCUMENT_ID,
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
  setMetamodelOriginLookup((nsURI) => {
    const registry = context.services.get("ui.model-browser.composables")?.useSharedModelRegistry?.();
    const info = (registry?.userPackages?.value ?? []).find((p) => p.nsURI === nsURI);
    const location = info?.sourceFile ?? "";
    if (!location) return info?.isBuiltIn ? "eingebaut" : "";
    const sources = context.services.get(METAMODEL_SOURCES)?.items.value ?? [];
    for (const source of sources) {
      const described = source.describeLocation?.(location);
      if (described) return described;
    }
    return location;
  });
  setMetamodelCatalogReader(async () => {
    const sources = context.services.get(METAMODEL_SOURCES)?.items.value ?? [];
    const catalogs = await Promise.all(sources.map((s) => s.catalog?.().catch(() => null) ?? Promise.resolve(null)));
    return catalogs.filter((c) => !!c);
  });
  void context.services.whenAvailable("gene.layout.state").then((layoutState) => {
    setProblemsOpener(() => {
      if (!layoutState.state?.visibility?.panelArea) layoutState.togglePanelArea?.();
      layoutState.selectPanelTab?.("ocl-problems");
    });
    layoutState?.registerStatusBarItem?.({
      id: "resourceset-summary",
      content: markRaw(ResourceSetStatus),
      alignment: "left",
      priority: 50,
      tooltip: "Was im ResourceSet liegt – Klick zeigt die Ressourcen"
    });
  });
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
  setMetamodelOriginLookup(null);
  setMetamodelCatalogReader(null);
  setProblemsOpener(null);
  context.services.get("gene.layout.state")?.unregisterStatusBarItem?.("resourceset-summary");
  context.services.unregister("gene.editor.context");
  context.services.unregister("gene.views");
  context.services.unregister("ui.instance-tree.components");
  context.services.unregister("ui.instance-tree.composables");
  context.services.unregister("ui.instance-tree.iconRegistry");
  context.services.unregister("ui.instance-tree.views");
  context.services.unregister("ui.instance-tree.context");
  context.log.info("Instance Tree module deactivated");
}

export { CUSTOM_ICONS_PROVIDER_ID, CustomIconProvider, EDITOR_CONTEXT_KEY, EditorArtCollector, IconLibrary, IconPicker, InstanceTree, MappingScope, PrimeIconsProvider, ViewsPanel, WORKSPACE_DOCUMENT_ID, activate, assignXmiId, assignXmiIdsRecursive, clearCustomMappings, clearEditorConfigMappings, createIconMapping, createInstanceContext, createMetamodelContext, deactivate, generateMissingXmiIds, generateXmiId, getAllMappings, getClassIconInfo, getClassName, getEditorContextService, getElementUri, getIconForClass, getIconProviderRegistry, getInstanceLoadingState, getObjectByXmiId, getObjectIcon, getObjectIconInfo, getObjectId, getObjectLabel, getObjectSourcePath, getPerspectiveManager, getSharedResource, getSharedResourceSet, getSharedResources, getSharedViews, getTypeUri, getWorkspaceFile, getXmiId, geteiltesModellUebernehmen, hasXmiId, heldResource, iconProviderRegistry, instanzTabDokument, instanzTabGeschlossen, instanzTabIdFuer, instanzTabIstGeladen, instanzTabUngesichertReferenziert, isWorkspaceView, loadFromEditorConfig, loadInstancesFromXMI, loadResourceStandalone, offeneInstanzTabIds, onIconsChanged, provideEditorContext, registerIconMapping, registerIconMappings, resolveCustomIconDataUrl, resolveIconClass, setCanonicalPackageRegistry, setInstanceFileReader, setObjectSourcePath, setPackageURIConverter, setPerspectiveManager, setSharedResource, setWorkspaceFile, setXmiId, updateXmiIdFromAttribute, useEditorContext, useInstanceTree, useSharedInstanceTree, useSharedViews, useViews, workspaceDokument };
//# sourceMappingURL=index.js.map
