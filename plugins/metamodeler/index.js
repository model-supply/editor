const { ref, shallowRef, computed, toRaw, triggerRef, inject, watch, onMounted, onUnmounted, provide, markRaw } = __tsm__.require('vue');
const { getEcorePackage, BasicEEnumLiteral, BasicEEnum, BasicEReference, BasicEClass, BasicEAttribute, BasicEDataType, URI, XMIResource, EValidatorRegistry, EcoreValidator, Diagnostician, BasicEPackage, BasicEFactory, BasicResourceSet, EContentAdapter } = __tsm__.require('@emfts/core');
const { defineComponent, openBlock, createElementBlock, Fragment, createCommentVNode, createElementVNode, unref, createVNode, isRef, withCtx, withModifiers, normalizeClass, toDisplayString, Transition, renderList, createTextVNode, createBlock, resolveDynamicComponent, createSlots, resolveDirective, withDirectives, normalizeStyle } = __tsm__.require('vue');
const { Button, Tree, ContextMenu, Dialog, InputText, Checkbox, Select, Textarea, Dropdown, InputNumber, Toolbar } = __tsm__.require('primevue');
const { EPackageToJsonSchemaConverter } = __tsm__.require('@emfts/codec.jsonschema');

const metamodelCommandsEcore = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ecore:EPackage xmi:version=\"2.0\" xmlns:xmi=\"http://www.omg.org/XMI\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:ecore=\"http://www.eclipse.org/emf/2002/Ecore\" name=\"metamodelcommands\" nsURI=\"http://gene/commands/metamodeler/1.0.0\"\n    nsPrefix=\"metamodelcommands\">\n\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"MetamodelCommands\"\n      eSuperTypes=\"command-model.ecore#//CommandInterface\">\n\n    <eOperations name=\"createPackage\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"metamodeler.createPackage\"/>\n        <details key=\"label\" value=\"Create Package\"/>\n        <details key=\"category\" value=\"MODEL\"/>\n        <details key=\"scope\" value=\"EDITOR\"/>\n        <details key=\"icon\" value=\"pi pi-box\"/>\n        <details key=\"when\" value=\"perspectiveId == 'metamodeler'\"/>\n      </eAnnotations>\n      <eParameters name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" lowerBound=\"1\"/>\n    </eOperations>\n\n    <eOperations name=\"createClass\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"metamodeler.createClass\"/>\n        <details key=\"label\" value=\"Create Class\"/>\n        <details key=\"category\" value=\"MODEL\"/>\n        <details key=\"scope\" value=\"EDITOR\"/>\n        <details key=\"icon\" value=\"pi pi-table\"/>\n        <details key=\"when\" value=\"perspectiveId == 'metamodeler'\"/>\n      </eAnnotations>\n      <eParameters name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" lowerBound=\"1\"/>\n    </eOperations>\n\n  </eClassifiers>\n</ecore:EPackage>\n";

const DEFAULT_CONSTRAINT_SEVERITY = "ERROR";
const DEFAULT_CONSTRAINT_ROLE = "VALIDATION";
const META_ICONS = {
  package: "pi pi-box",
  class: "pi pi-file",
  abstractClass: "pi pi-file-o",
  interface: "pi pi-share-alt",
  attribute: "pi pi-minus",
  reference: "pi pi-arrow-right",
  containment: "pi pi-inbox",
  constraint: "pi pi-check-circle",
  datatype: "pi pi-hashtag",
  literal: "pi pi-list",
  operation: "pi pi-bolt"
};
const OCL_ANNOTATION_SOURCES = {
  EMF_OCL: "http://www.eclipse.org/emf/2002/Ecore/OCL",
  OCL_PIVOT: "http://www.eclipse.org/OCL/Pivot"
};
function getClassifierIcon(eClass) {
  if (eClass.isInterface()) {
    return META_ICONS.interface;
  }
  if (eClass.isAbstract()) {
    return META_ICONS.abstractClass;
  }
  return META_ICONS.class;
}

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

function asEditableList(value) {
  if (!value || typeof value !== "object") return null;
  const l = value;
  return typeof l.add === "function" && typeof l.indexOf === "function" ? l : null;
}
function detach(element) {
  const parent = parentOf(element);
  if (!parent) return false;
  const parentClass = parent.eClass?.();
  if (!parentClass) return false;
  for (const feature of parentClass.getEAllStructuralFeatures()) {
    const ref = feature;
    if (typeof ref.isContainment !== "function" || !ref.isContainment()) continue;
    const list = asEditableList(parent.eGet(feature));
    if (list?.remove?.(element)) return true;
  }
  return false;
}
function moveInto(element, target, ref) {
  if (!acceptingReferences(element, target).some((r) => r === ref)) return false;
  const vorher = parentOf(element);
  if (vorher && !detach(element)) return false;
  if (addToContainment(element, target, ref)) return true;
  if (vorher) {
    const zurueck = acceptingReferences(element, vorher, { checkCycle: false })[0];
    if (zurueck) addToContainment(element, vorher, zurueck);
  }
  return false;
}
function moveBeside(element, target, after = false) {
  const parent = parentOf(target);
  if (!parent || element === target) return false;
  const refs = acceptingReferences(element, parent);
  const ref = refs.find((r) => {
    const list2 = asEditableList(parent.eGet(r));
    return !!list2 && (list2.indexOf?.(target) ?? -1) >= 0;
  }) ?? refs[0];
  if (!ref) return false;
  const list = asEditableList(parent.eGet(ref));
  if (!list) return false;
  const schonDrin = (list.indexOf?.(element) ?? -1) >= 0;
  if (!schonDrin) {
    if (parentOf(element) && !detach(element)) return false;
    if (!list.add?.(element)) return false;
  }
  const von = list.indexOf?.(element) ?? -1;
  let nach = list.indexOf?.(target) ?? -1;
  if (von < 0 || nach < 0) return false;
  if (after && von > nach) nach += 1;
  if (!after && von < nach) nach -= 1;
  if (von !== nach) list.move?.(nach, von);
  return true;
}
function canMoveBeside(element, target) {
  if (element === target) return { ok: false, reason: "Ein Element kann nicht neben sich selbst." };
  const parent = parentOf(target);
  if (!parent) return { ok: false, reason: "Das Ziel hat keinen Container." };
  if (acceptingReferences(element, parent).length === 0) {
    return { ok: false, reason: "Passt nicht in denselben Container wie das Ziel." };
  }
  return { ok: true };
}

const CONSTRAINT_META_SUFFIXES = [".severity", ".role", ".description"];
let _iconRegistry = null;
function setMetamodelerIconRegistry(registry) {
  _iconRegistry = registry;
}
let _problemsServiceGetter = null;
function setMetamodelerProblemsService(getter) {
  _problemsServiceGetter = getter;
}
let _confirmSaveHandler = null;
function setMetamodelerConfirmSaveHandler(handler) {
  _confirmSaveHandler = handler;
}
const _iconVersion = ref(0);
function refreshMetamodelerIcons() {
  _iconVersion.value++;
}
function getIconForClassViaRegistry(eClass) {
  if (_iconRegistry?.getIconForClass) {
    const icon = _iconRegistry.getIconForClass(eClass);
    if (icon && icon !== "pi pi-circle") {
      return icon;
    }
  }
  return null;
}
let resourceSet = null;
let _canonicalRegistry = null;
function useLogicalURI(rs, resource, nsURI, sourceFile) {
  if (!nsURI) return;
  try {
    const logical = URI.createURI(nsURI);
    if (sourceFile) {
      rs.getURIConverter?.()?.getURIMap?.()?.set(URI.createURI(sourceFile), logical);
    }
    resource.setURI?.(logical);
  } catch (e) {
    console.warn("[Metamodeler] Could not move the resource onto its nsURI:", e);
  }
}
function setCanonicalPackageRegistry(registry) {
  _canonicalRegistry = registry;
}
let _getModelRegistry = null;
function setMetamodelerModelRegistry(getter) {
  _getModelRegistry = getter;
}
function getResourceSet() {
  if (!resourceSet) {
    resourceSet = _canonicalRegistry ? new BasicResourceSet(_canonicalRegistry) : new BasicResourceSet();
  }
  return resourceSet;
}
class MetamodelerContentAdapter extends EContentAdapter {
  resourceRef;
  onChanged;
  constructor(resourceRef, onChanged) {
    super();
    this.resourceRef = resourceRef;
    this.onChanged = onChanged;
  }
  /**
   * Called when any change occurs in the observed model tree
   */
  notifyChanged(notification) {
    super.notifyChanged(notification);
    console.log("[MetamodelerContentAdapter] Model changed:", notification.toString?.() || notification);
    this.onChanged();
  }
}
let objectIdCounter = 0;
const objectIdMap = /* @__PURE__ */ new WeakMap();
function getObjectId(obj) {
  const rawObj = toRaw(obj);
  let id = objectIdMap.get(rawObj);
  if (!id) {
    id = `meta_${++objectIdCounter}`;
    objectIdMap.set(rawObj, id);
  }
  return id;
}
function useMetamodeler() {
  const resource = shallowRef(null);
  const selectedElement = shallowRef(null);
  const dirty = ref(false);
  const filePath = ref(null);
  const fileHandle = shallowRef(null);
  const version = ref(0);
  const expandedKeys = ref({});
  const showSuperTypes = ref(false);
  const nodeCache = /* @__PURE__ */ new Map();
  let contentAdapter = null;
  const importedPackages = ref(/* @__PURE__ */ new Map());
  function initializeRegistry() {
    const ecorePkg = getEcorePackage();
    const nsURI = ecorePkg.getNsURI() || "http://www.eclipse.org/emf/2002/Ecore";
    importedPackages.value.set(nsURI, {
      nsURI,
      name: ecorePkg.getName() || "ecore",
      nsPrefix: ecorePkg.getNsPrefix() || "ecore",
      ePackage: ecorePkg,
      sourceFile: null,
      isBuiltIn: true
    });
    console.log("[Metamodeler] Registry initialized with Ecore.ecore");
  }
  initializeRegistry();
  async function importPackage(ecoreContent, sourceFile) {
    try {
      console.log("[Metamodeler] Importing package from:", sourceFile);
      const rs = getResourceSet();
      const uri = URI.createURI(sourceFile);
      const res = rs.createResource(uri);
      if (!res) {
        console.error("[Metamodeler] Failed to create resource");
        return null;
      }
      await res.loadFromString(ecoreContent);
      const contents = res.getContents();
      if (contents.length === 0) {
        console.error("[Metamodeler] No contents in .ecore file");
        return null;
      }
      const ePackage = contents.get(0);
      if (!ePackage.getNsURI || !ePackage.getName) {
        console.error("[Metamodeler] Root element is not an EPackage");
        return null;
      }
      useLogicalURI(rs, res, ePackage.getNsURI() ?? "", sourceFile);
      const info = {
        nsURI: ePackage.getNsURI() || "",
        name: ePackage.getName() || "unnamed",
        nsPrefix: ePackage.getNsPrefix() || "",
        ePackage,
        sourceFile,
        isBuiltIn: false
      };
      importedPackages.value.set(info.nsURI, info);
      console.log("[Metamodeler] Package imported:", info.name, info.nsURI);
      return info;
    } catch (error) {
      console.error("[Metamodeler] Failed to import package:", error);
      return null;
    }
  }
  function unimportPackage(nsURI) {
    const info = importedPackages.value.get(nsURI);
    if (!info || info.isBuiltIn) {
      console.warn("[Metamodeler] Cannot remove built-in or non-existent package:", nsURI);
      return false;
    }
    return importedPackages.value.delete(nsURI);
  }
  const allImportedPackages = computed(() => {
    return Array.from(importedPackages.value.values());
  });
  const availableSuperTypes = computed(() => {
    const result = [];
    for (const pkgInfo of importedPackages.value.values()) {
      const classifiers = pkgInfo.ePackage.getEClassifiers?.() || [];
      for (const classifier of classifiers) {
        if ("isAbstract" in classifier && "isInterface" in classifier) {
          result.push({
            eClass: classifier,
            packageInfo: pkgInfo
          });
        }
      }
    }
    return result;
  });
  const modelTreeNodes = computed(() => {
    void _iconVersion.value;
    const nodes = [];
    for (const pkgInfo of importedPackages.value.values()) {
      const classChildren = [];
      const dataTypeChildren = [];
      const classifiers = pkgInfo.ePackage.getEClassifiers?.() || [];
      console.log("[Metamodeler] Package", pkgInfo.name, "has", classifiers.length, "classifiers");
      for (const classifier of classifiers) {
        const name = classifier.getName?.() || "Unknown";
        if (typeof classifier.isAbstract === "function") {
          const eClass = classifier;
          const isAbstract = eClass.isAbstract();
          const isInterface = eClass.isInterface();
          const customIcon = getIconForClassViaRegistry(eClass);
          classChildren.push({
            key: `cls:${pkgInfo.nsPrefix}:${name}`,
            label: name,
            icon: customIcon || (isInterface ? "pi pi-circle" : isAbstract ? "pi pi-circle-off" : "pi pi-file"),
            data: {
              qualifiedName: `${pkgInfo.nsPrefix}:${name}`,
              name,
              isAbstract,
              isInterface,
              eClass,
              packageInfo: pkgInfo
            },
            type: "class",
            leaf: true,
            selectable: true,
            draggable: !isAbstract && !isInterface
          });
        } else if (typeof classifier.getInstanceClassName === "function") {
          const isEnum = typeof classifier.getELiterals === "function";
          dataTypeChildren.push({
            key: `dtype:${pkgInfo.nsPrefix}:${name}`,
            label: name,
            icon: isEnum ? "pi pi-list" : "pi pi-tag",
            data: {
              qualifiedName: `${pkgInfo.nsPrefix}:${name}`,
              name,
              isDataType: true,
              isEnum,
              classifier,
              packageInfo: pkgInfo
            },
            type: "datatype",
            leaf: true,
            selectable: true,
            draggable: false
          });
        }
      }
      console.log("[Metamodeler] Package", pkgInfo.name, "- classes:", classChildren.length, "datatypes:", dataTypeChildren.length);
      const children = [...classChildren, ...dataTypeChildren];
      nodes.push({
        key: `pkg:${pkgInfo.nsURI}`,
        label: pkgInfo.name,
        icon: "pi pi-box",
        data: pkgInfo,
        type: "package",
        leaf: children.length === 0,
        selectable: true,
        children
      });
    }
    return nodes;
  });
  function triggerUpdate() {
    const newVersion = version.value + 1;
    console.log("[Metamodeler] triggerUpdate called, version:", version.value, "->", newVersion);
    version.value = newVersion;
    triggerRef(resource);
  }
  function setupAdapter(res, oldRes) {
    if (oldRes && contentAdapter) {
      try {
        const adapters = oldRes.eAdapters?.();
        if (adapters) {
          const idx = adapters.indexOf(contentAdapter);
          if (idx >= 0) {
            adapters.splice(idx, 1);
          }
        }
        contentAdapter.unsetTarget(oldRes);
      } catch (e) {
        console.warn("[Metamodeler] Failed to remove adapter from old resource:", e);
      }
    }
    if (res) {
      contentAdapter = new MetamodelerContentAdapter(resource, triggerUpdate);
      try {
        const adapters = res.eAdapters?.();
        if (adapters) {
          adapters.push(contentAdapter);
          contentAdapter.setTarget(res);
          console.log("[Metamodeler] Content adapter attached to resource and propagated to contents");
        } else {
          console.warn("[Metamodeler] Resource does not support eAdapters, falling back to manual updates");
        }
      } catch (e) {
        console.warn("[Metamodeler] Failed to add adapter to resource:", e);
      }
    }
  }
  const rootPackage = computed(() => {
    version.value;
    if (!resource.value) return null;
    const contents = resource.value.getContents();
    if (contents.length === 0) return null;
    const root = contents.get(0);
    if (root && "getNsURI" in root && "getEClassifiers" in root) {
      return root;
    }
    return null;
  });
  const treeNodes = computed(() => {
    const currentVersion = version.value;
    void _iconVersion.value;
    console.log("[Metamodeler] treeNodes recomputing, version:", currentVersion);
    nodeCache.clear();
    if (!resource.value) return [];
    const rawResource = toRaw(resource.value);
    const contents = toRaw(rawResource.getContents());
    console.log("[Metamodeler] Building tree, contents:", contents.length);
    const validContents = Array.from(contents).filter((obj) => {
      const rawObj = toRaw(obj);
      return rawObj && typeof rawObj.eClass === "function";
    });
    return validContents.map((obj) => buildTreeNode(obj));
  });
  function isConstraintMetaEntry(obj) {
    try {
      if (obj?.eClass?.()?.getName?.() !== "EStringToStringMapEntry") return false;
      const key = typeof obj.getKey === "function" ? obj.getKey() : obj.eGet?.(obj.eClass().getEStructuralFeature("key"));
      return typeof key === "string" && CONSTRAINT_META_SUFFIXES.some((s) => key.endsWith(s));
    } catch {
      return false;
    }
  }
  function buildTreeNode(obj, parent, containmentRef) {
    const rawObj = toRaw(obj);
    const eClass = rawObj.eClass();
    const id = getObjectId(rawObj);
    const typeName = eClass.getName() || "EObject";
    const nodeType = getNodeType(typeName);
    const icon = getNodeIcon(rawObj, typeName);
    let label = getNodeLabel(rawObj, typeName);
    if (showSuperTypes.value && typeName === "EClass") {
      try {
        const superTypes = typeof rawObj.getESuperTypes === "function" ? rawObj.getESuperTypes() : [];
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
    const node = {
      key: id,
      label,
      icon,
      type: nodeType,
      data: rawObj,
      selectable: true
    };
    const children = [];
    const containmentRefs = getContainmentReferences(eClass);
    for (const ref2 of containmentRefs) {
      const value = toRaw(rawObj.eGet(ref2));
      if (value) {
        if (Array.isArray(value) || value[Symbol.iterator]) {
          const items = Array.from(value);
          for (const child of items) {
            if (child && typeof child.eClass === "function") {
              if (isConstraintMetaEntry(child)) continue;
              children.push(buildTreeNode(child));
            }
          }
        } else if (typeof value.eClass === "function") {
          children.push(buildTreeNode(value));
        }
      }
    }
    if (children.length > 0) {
      node.children = children;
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
  function getNodeType(className) {
    switch (className) {
      case "EPackage":
        return "package";
      case "EClass":
        return "class";
      case "EAttribute":
        return "attribute";
      case "EReference":
        return "reference";
      case "EDataType":
        return "datatype";
      case "EEnum":
        return "datatype";
      case "EEnumLiteral":
        return "literal";
      case "EOperation":
        return "operation";
      case "EAnnotation":
        return "constraint";
      default:
        return "class";
    }
  }
  function getNodeIcon(obj, className) {
    switch (className) {
      case "EPackage":
        return META_ICONS.package;
      case "EClass":
        return getIconForClassViaRegistry(obj) || getClassifierIcon(obj);
      case "EAttribute":
        return META_ICONS.attribute;
      case "EReference":
        return obj.isContainment() ? META_ICONS.containment : META_ICONS.reference;
      case "EDataType":
      case "EEnum":
        return META_ICONS.datatype;
      case "EEnumLiteral":
        return META_ICONS.literal;
      case "EOperation":
        return META_ICONS.operation;
      case "EAnnotation":
        return META_ICONS.constraint;
      default:
        return "pi pi-file";
    }
  }
  function getEObjectName(obj) {
    if (!obj) return null;
    if (typeof obj.getName === "function") {
      const n = obj.getName();
      if (n) return n;
    }
    if (typeof obj.eClass === "function") {
      const ec = obj.eClass();
      const nf = ec.getEStructuralFeature?.("name");
      if (nf) {
        const val = obj.eGet?.(nf);
        if (val) return String(val);
      }
    }
    return null;
  }
  function getNodeLabel(obj, className) {
    const name = getEObjectName(obj);
    if (name) {
      if (className === "EAttribute" || className === "EReference") {
        let type = "?";
        try {
          let eType = null;
          if (className === "EAttribute") {
            eType = obj.getEAttributeType?.();
          } else {
            eType = obj.getEReferenceType?.();
          }
          if (!eType) {
            eType = obj.getEType?.();
          }
          if (!eType) {
            const eTypeFeature = obj.eClass().getEStructuralFeature("eType");
            if (eTypeFeature) eType = obj.eGet(eTypeFeature);
          }
          type = getEObjectName(eType) || "?";
        } catch {
        }
        return `${name}: ${type}`;
      }
      if (className === "EEnum") {
        return `${name} <<enum>>`;
      }
      if (className === "EEnumLiteral") {
        const eClass = obj.eClass();
        const valueFeature = eClass.getEStructuralFeature("value");
        if (valueFeature) {
          const val = obj.eGet(valueFeature);
          if (val !== void 0 && val !== null) {
            return `${name} = ${val}`;
          }
        }
        return name;
      }
      return name;
    }
    return `(${className})`;
  }
  const selectedClass = computed(() => {
    const el = selectedElement.value;
    if (el && "isAbstract" in el && "isInterface" in el) {
      return el;
    }
    return null;
  });
  const selectedAttribute = computed(() => {
    const el = selectedElement.value;
    if (el && "getEAttributeType" in el) {
      return el;
    }
    return null;
  });
  const selectedReference = computed(() => {
    const el = selectedElement.value;
    if (el && "getEReferenceType" in el && "isContainment" in el) {
      return el;
    }
    return null;
  });
  function createNewPackage(name, nsURI, nsPrefix) {
    const oldResource = resource.value;
    const pkg = new BasicEPackage(nsURI);
    pkg.setName(name);
    pkg.setNsPrefix(nsPrefix);
    const factory = new BasicEFactory();
    factory.setEPackage(pkg);
    pkg.setEFactoryInstance(factory);
    const rs = getResourceSet();
    const uri = URI.createURI("metamodel.ecore");
    const newResource = new XMIResource(uri);
    rs.getResources().push(newResource);
    newResource.setResourceSet(rs);
    const contents = newResource.getContents();
    if (typeof contents.add === "function") {
      contents.add(pkg);
    } else {
      contents.push(pkg);
    }
    resource.value = newResource;
    dirty.value = true;
    setupAdapter(newResource, oldResource);
    return pkg;
  }
  function loadPackage(pkg, path) {
    const oldResource = resource.value;
    const rs = getResourceSet();
    const uri = URI.createURI(path || "metamodel.ecore");
    const newResource = new XMIResource(uri);
    rs.getResources().push(newResource);
    newResource.setResourceSet(rs);
    const contents = newResource.getContents();
    if (typeof contents.add === "function") {
      contents.add(pkg);
    } else {
      contents.push(pkg);
    }
    resource.value = newResource;
    filePath.value = path ?? null;
    dirty.value = false;
    selectedElement.value = null;
    setupAdapter(newResource, oldResource);
  }
  function buildClassifierMap(root) {
    const map = /* @__PURE__ */ new Map();
    function walk(pkg) {
      const nsURI = pkg.getNsURI?.() || "";
      for (const c of pkg.getEClassifiers()) {
        const name = c.getName?.();
        if (name) {
          map.set(`${nsURI}::${name}`, c);
          if (!map.has(`::${name}`)) map.set(`::${name}`, c);
        }
      }
      for (const sub of pkg.getESubpackages()) walk(sub);
    }
    walk(root);
    return map;
  }
  function isLiveObject(obj, liveResource) {
    if (!obj) return true;
    try {
      const res = obj.eResource?.();
      return res === liveResource;
    } catch {
      return false;
    }
  }
  function resolveLive(foreign, classifierMap) {
    if (!foreign) return null;
    const name = foreign.getName?.();
    if (!name) return null;
    const pkg = foreign.getEPackage?.();
    const nsURI = pkg?.getNsURI?.() || "";
    return classifierMap.get(`${nsURI}::${name}`) ?? classifierMap.get(`::${name}`) ?? null;
  }
  function rebindForeignReferences(rootPkg) {
    const res = rootPkg.eResource?.();
    if (!res) return;
    const classifierMap = buildClassifierMap(rootPkg);
    let reboundCount = 0;
    function visitPackage(pkg) {
      for (const classifier of pkg.getEClassifiers()) {
        if (!("isAbstract" in classifier && "isInterface" in classifier)) continue;
        const eClass = classifier;
        try {
          const superTypes = eClass.getESuperTypes?.();
          if (superTypes) {
            for (let i = 0; i < superTypes.length; i++) {
              const st = superTypes[i];
              if (!isLiveObject(st, res)) {
                const live = resolveLive(st, classifierMap);
                if (live && live !== st) {
                  superTypes[i] = live;
                  reboundCount++;
                }
              }
            }
          }
        } catch {
        }
        try {
          const features = eClass.getEStructuralFeatures?.() || [];
          for (const feature of features) {
            try {
              const eType = feature.getEType?.();
              if (eType && !isLiveObject(eType, res)) {
                const live = resolveLive(eType, classifierMap);
                if (live && live !== eType) {
                  feature.setEType(live);
                  reboundCount++;
                }
              }
            } catch {
            }
            if ("isContainment" in feature && typeof feature.getEOpposite === "function") {
              try {
                const opposite = feature.getEOpposite?.();
                if (opposite && !isLiveObject(opposite, res)) {
                  const oppName = opposite.getName?.();
                  const oppContainer = opposite.eContainer?.();
                  if (oppName && oppContainer) {
                    const liveContainer = resolveLive(oppContainer, classifierMap);
                    if (liveContainer) {
                      const liveRefs = liveContainer.getEStructuralFeatures?.() || [];
                      for (const lr of liveRefs) {
                        if (lr.getName?.() === oppName) {
                          ;
                          feature.setEOpposite(lr);
                          reboundCount++;
                          break;
                        }
                      }
                    }
                  }
                }
              } catch {
              }
            }
          }
        } catch {
        }
      }
      for (const sub of pkg.getESubpackages()) visitPackage(sub);
    }
    visitPackage(rootPkg);
    if (reboundCount > 0) {
      console.log(`[Metamodeler] Rebound ${reboundCount} foreign cross-references to live Resource`);
    }
  }
  async function loadFromEcoreString(ecoreContent, sourceFile, handle) {
    const registered = _getModelRegistry?.()?.userPackages?.value?.find(
      (p) => p.sourceFile === sourceFile
    );
    const adoptedRes = registered ? registered.ePackage?.eResource?.() ?? null : null;
    if (registered && adoptedRes) {
      const oldResource = resource.value;
      resource.value = adoptedRes;
      filePath.value = sourceFile;
      fileHandle.value = handle ?? null;
      dirty.value = false;
      selectedElement.value = null;
      expandedKeys.value = {};
      setupAdapter(adoptedRes, oldResource);
      triggerUpdate();
      const rp = adoptedRes.getContents().get(0);
      console.log("[Metamodeler] Editing shared registered resource:", sourceFile, rp?.getName?.());
      return { name: rp?.getName?.() || "unnamed", nsURI: rp?.getNsURI?.() || "" };
    }
    if (registered) {
      console.warn("[Metamodeler] Registered model has no editable resource; parsing fresh:", sourceFile);
    }
    try {
      console.log("[Metamodeler] Loading .ecore for editing from:", sourceFile);
      const oldResource = resource.value;
      const rs = getResourceSet();
      const uri = URI.createURI(sourceFile);
      const existingRes = rs.getResource(uri, false);
      if (existingRes) {
        rs.getResources().remove(existingRes);
      }
      const newResource = new XMIResource(uri);
      rs.getResources().push(newResource);
      newResource.setResourceSet(rs);
      newResource.loadFromString(ecoreContent);
      const contents = newResource.getContents();
      if (contents.length === 0) {
        console.error("[Metamodeler] No contents in .ecore file");
        return null;
      }
      const ePackage = contents.get(0);
      if (!ePackage.getNsURI || !ePackage.getName) {
        console.error("[Metamodeler] Root element is not an EPackage");
        return null;
      }
      const name = ePackage.getName() || "unnamed";
      const nsURI = ePackage.getNsURI() || "";
      rebindForeignReferences(ePackage);
      useLogicalURI(rs, newResource, nsURI, sourceFile);
      resource.value = newResource;
      filePath.value = sourceFile;
      fileHandle.value = handle ?? null;
      dirty.value = false;
      selectedElement.value = null;
      expandedKeys.value = {};
      setupAdapter(newResource, oldResource);
      console.log("[Metamodeler] Metamodel loaded for editing:", name, nsURI);
      triggerUpdate();
      return { name, nsURI };
    } catch (error) {
      console.error("[Metamodeler] Failed to load .ecore file:", error);
      return null;
    }
  }
  const ECORE_NS_URI = "http://www.eclipse.org/emf/2002/Ecore";
  let _ecoreValidatorRegistered = false;
  function severityToString(severity) {
    if (severity >= 4) return "error";
    if (severity === 2) return "warning";
    return "info";
  }
  function describeObject(obj) {
    if (!obj) return { objectLabel: "(model)", eClassName: "" };
    const eClass = obj.eClass?.();
    const eClassName = eClass?.getName?.() || "";
    let name = "";
    if (typeof obj.getName === "function") {
      name = obj.getName() || "";
    }
    const objectLabel = name ? eClassName ? `${eClassName} '${name}'` : name : eClassName || "(model)";
    return { objectLabel, eClassName };
  }
  function collectLeafDiagnostics(diag, out) {
    const children = diag.getChildren?.() ?? [];
    if (children.length === 0) {
      const sev = diag.getSeverity?.() ?? 0;
      if (sev !== 0) {
        const obj = (diag.getData?.() ?? [])[0] ?? null;
        out.push({
          severity: severityToString(sev),
          message: diag.getMessage?.() ?? "",
          object: obj,
          ...describeObject(obj)
        });
      }
      return;
    }
    for (const child of children) collectLeafDiagnostics(child, out);
  }
  function validate() {
    const root = rootPackage.value;
    if (!root) return [];
    try {
      if (!_ecoreValidatorRegistered) {
        EValidatorRegistry.INSTANCE.setValidator(ECORE_NS_URI, EcoreValidator.INSTANCE);
        _ecoreValidatorRegistered = true;
      }
      const diagnostic = Diagnostician.INSTANCE.validate(toRaw(root));
      const issues = [];
      collectLeafDiagnostics(diagnostic, issues);
      return issues;
    } catch (error) {
      console.warn("[Metamodeler] Validation skipped (validator error, non-blocking):", error);
      return [];
    }
  }
  function validateAndPublish() {
    const issues = validate();
    const problems = _problemsServiceGetter?.();
    if (problems?.clearIssuesBySource) {
      try {
        problems.clearIssuesBySource("ecore-validation");
        if (issues.length > 0 && problems.addIssues) {
          problems.addIssues(issues.map((i) => ({
            severity: i.severity,
            message: i.message,
            source: "ecore-validation",
            object: i.object ?? void 0,
            objectLabel: i.objectLabel,
            eClassName: i.eClassName,
            filePath: filePath.value ?? void 0
          })));
        }
      } catch (error) {
        console.error("[Metamodeler] Failed to publish validation issues:", error);
      }
    }
    if (issues.length > 0) {
      console.warn(`[Metamodeler] Validation found ${issues.length} issue(s) before save`);
    }
    return issues;
  }
  async function confirmSaveAfterValidation() {
    const issues = validateAndPublish();
    const errorCount = issues.filter((i) => i.severity === "error").length;
    if (errorCount === 0) return true;
    if (_confirmSaveHandler) {
      try {
        return await _confirmSaveHandler({ errorCount, totalCount: issues.length });
      } catch {
        return false;
      }
    }
    const others = issues.length - errorCount;
    const msg = `Das Metamodell hat ${errorCount} Validierungsfehler` + (others > 0 ? ` und ${others} weitere Probleme` : "") + `.

Trotzdem speichern?`;
    if (typeof confirm === "function") {
      return confirm(msg);
    }
    return true;
  }
  async function saveToEcoreString(options) {
    if (!resource.value) {
      console.error("[Metamodeler] No resource to save");
      return null;
    }
    try {
      const xmiResource = resource.value;
      if (typeof xmiResource.saveToString === "function") {
        const content = await xmiResource.saveToString(options);
        dirty.value = false;
        console.log("[Metamodeler] Metamodel saved to string");
        return content;
      } else {
        console.error("[Metamodeler] Resource does not support saveToString");
        return null;
      }
    } catch (error) {
      console.error("[Metamodeler] Failed to save metamodel:", error);
      return null;
    }
  }
  function isFileSystemAccessSupported() {
    return typeof window.showSaveFilePicker === "function";
  }
  async function promptSaveFilePicker(suggestedName) {
    if (!isFileSystemAccessSupported()) {
      console.error("[Metamodeler] File System Access API not supported");
      return null;
    }
    const picker = window.showSaveFilePicker;
    return await picker({
      suggestedName: `${suggestedName}.ecore`,
      types: [{
        description: "Ecore Files",
        accept: { "application/xml": [".ecore"] }
      }]
    });
  }
  async function saveToFile() {
    if (!await confirmSaveAfterValidation()) {
      console.log("[Metamodeler] Save abgebrochen wegen Validierungsfehlern");
      return false;
    }
    const content = await saveToEcoreString();
    if (!content) {
      return false;
    }
    try {
      let handle = fileHandle.value;
      if (!handle) {
        const suggestedName = rootPackage.value?.getName() || "metamodel";
        handle = await promptSaveFilePicker(suggestedName);
        if (!handle) {
          return false;
        }
        fileHandle.value = handle;
        filePath.value = handle.name;
      }
      const writable = await handle.createWritable();
      await writable.write(content);
      await writable.close();
      dirty.value = false;
      console.log("[Metamodeler] Metamodel saved to file:", handle.name);
      return true;
    } catch (error) {
      if (error.name === "AbortError") {
        return false;
      }
      console.error("[Metamodeler] Failed to save to file:", error);
      return false;
    }
  }
  async function saveAsFile() {
    if (!await confirmSaveAfterValidation()) {
      console.log("[Metamodeler] Save abgebrochen wegen Validierungsfehlern");
      return false;
    }
    const content = await saveToEcoreString();
    if (!content) {
      return false;
    }
    try {
      const suggestedName = rootPackage.value?.getName() || "metamodel";
      const handle = await promptSaveFilePicker(suggestedName);
      if (!handle) {
        return false;
      }
      const writable = await handle.createWritable();
      await writable.write(content);
      await writable.close();
      fileHandle.value = handle;
      filePath.value = handle.name;
      dirty.value = false;
      console.log("[Metamodeler] Metamodel saved as:", handle.name);
      return true;
    } catch (error) {
      if (error.name === "AbortError") {
        return false;
      }
      console.error("[Metamodeler] Failed to save as file:", error);
      return false;
    }
  }
  function addRootObject(obj) {
    console.log("[Metamodeler] addRootObject:", obj);
    if (!resource.value) {
      const rs = getResourceSet();
      const uri = URI.createURI("metamodel.ecore");
      const newResource = new XMIResource(uri);
      rs.getResources().push(newResource);
      newResource.setResourceSet(rs);
      resource.value = newResource;
      setupAdapter(newResource, null);
    }
    const contents = resource.value.getContents();
    if (typeof contents.add === "function") {
      contents.add(obj);
    } else {
      contents.push(obj);
    }
    dirty.value = true;
    triggerUpdate();
    console.log("[Metamodeler] Root object added, contents now:", contents.length);
  }
  function createChild(parent, containmentRef, eClass) {
    const rawParent = toRaw(parent);
    const eClassName = eClass.getName() || "";
    console.log("[Metamodeler] createChild:", eClassName, "in", containmentRef.getName());
    if (eClassName === "EEnumLiteral" && typeof rawParent.getELiterals === "function") {
      const eEnum = rawParent;
      requestAddLiteral(eEnum);
      return null;
    }
    const ecorePkg = getEcorePackage();
    const factory = ecorePkg.getEFactoryInstance();
    const newObj = factory.create(eClass);
    try {
      const nameFeature = eClass.getEStructuralFeature("name");
      if (nameFeature && !newObj.eGet(nameFeature)) {
        const baseName = eClassName.replace(/^E/, "").toLowerCase();
        newObj.eSet(nameFeature, `new${eClassName}`);
      }
    } catch {
    }
    console.log("[Metamodeler] Created new instance:", newObj);
    const value = toRaw(rawParent.eGet(containmentRef));
    if (value && typeof value.add === "function") {
      value.add(newObj);
      console.log("[Metamodeler] Added to EList");
    } else if (Array.isArray(value)) {
      value.push(newObj);
      console.log("[Metamodeler] Fallback to array.push()");
    } else {
      rawParent.eSet(containmentRef, newObj);
    }
    triggerUpdate();
    dirty.value = true;
    return newObj;
  }
  function addSubpackage(parentPkg, name, nsURI, nsPrefix) {
    const subPkg = new BasicEPackage(nsURI);
    subPkg.setName(name);
    subPkg.setNsPrefix(nsPrefix);
    const factory = new BasicEFactory();
    factory.setEPackage(subPkg);
    subPkg.setEFactoryInstance(factory);
    const subPackages = parentPkg.getESubpackages();
    if (typeof subPackages.add === "function") {
      subPackages.add(subPkg);
    } else {
      subPackages.push(subPkg);
    }
    console.log("[Metamodeler] addSubpackage:", name, "to parent:", parentPkg.getName());
    dirty.value = true;
    triggerUpdate();
    return subPkg;
  }
  function addClass(pkg, name, options) {
    const eClass = new BasicEClass();
    eClass.setName(name);
    eClass.setAbstract(options?.isAbstract ?? false);
    eClass.setInterface(options?.isInterface ?? false);
    console.log("[Metamodeler] addClass:", name, "to package:", pkg.getName());
    const classifiers = pkg.getEClassifiers();
    console.log("[Metamodeler] classifiers before add:", classifiers.length);
    classifiers.add(eClass);
    console.log("[Metamodeler] classifiers after add:", classifiers.length);
    dirty.value = true;
    triggerUpdate();
    return eClass;
  }
  function addDataType(pkg, name, instanceClassName) {
    const eDataType = new BasicEDataType();
    eDataType.setName(name);
    if (instanceClassName) eDataType.setInstanceClassName(instanceClassName);
    console.log("[Metamodeler] addDataType:", name, "to package:", pkg.getName());
    pkg.getEClassifiers().add(eDataType);
    dirty.value = true;
    triggerUpdate();
    return eDataType;
  }
  function addEnum(pkg, name) {
    const eEnum = new BasicEEnum();
    eEnum.setName(name);
    console.log("[Metamodeler] addEnum:", name, "to package:", pkg.getName());
    pkg.getEClassifiers().add(eEnum);
    dirty.value = true;
    triggerUpdate();
    return eEnum;
  }
  function updateClass(eClass, updates) {
    if (updates.name !== void 0) {
      eClass.setName(updates.name);
    }
    if (updates.isAbstract !== void 0) {
      eClass.setAbstract(updates.isAbstract);
    }
    if (updates.isInterface !== void 0) {
      eClass.setInterface(updates.isInterface);
    }
    dirty.value = true;
    triggerUpdate();
  }
  function addSuperType(eClass, superType) {
    if (eClass instanceof BasicEClass) {
      eClass.addSuperType(superType);
      dirty.value = true;
    }
  }
  function removeSuperType(eClass, superType) {
    if (eClass.getESuperTypes().remove(superType)) {
      dirty.value = true;
    }
  }
  function addAttribute(eClass, name, typeName, options) {
    const attr = new BasicEAttribute();
    attr.setName(name);
    attr.setLowerBound(options?.lowerBound ?? 0);
    attr.setUpperBound(options?.upperBound ?? 1);
    attr.setDerived(options?.isDerived ?? false);
    if (eClass instanceof BasicEClass) {
      eClass.addFeature(attr);
    }
    dirty.value = true;
    triggerUpdate();
    return attr;
  }
  function updateAttribute(attr, updates) {
    if (updates.name !== void 0) {
      attr.setName(updates.name);
    }
    if (updates.lowerBound !== void 0) {
      attr.setLowerBound(updates.lowerBound);
    }
    if (updates.upperBound !== void 0) {
      attr.setUpperBound(updates.upperBound);
    }
    dirty.value = true;
    triggerUpdate();
  }
  function addReference(eClass, name, options) {
    const ref2 = new BasicEReference();
    ref2.setName(name);
    ref2.setLowerBound(options?.lowerBound ?? 0);
    ref2.setUpperBound(options?.upperBound ?? 1);
    ref2.setContainment(options?.isContainment ?? false);
    if (eClass instanceof BasicEClass) {
      eClass.addFeature(ref2);
    }
    dirty.value = true;
    triggerUpdate();
    return ref2;
  }
  function updateReference(ref2, updates) {
    if (updates.name !== void 0) {
      ref2.setName(updates.name);
    }
    if (updates.lowerBound !== void 0) {
      ref2.setLowerBound(updates.lowerBound);
    }
    if (updates.upperBound !== void 0) {
      ref2.setUpperBound(updates.upperBound);
    }
    if (updates.isContainment !== void 0) {
      ref2.setContainment(updates.isContainment);
    }
    dirty.value = true;
    triggerUpdate();
  }
  const pendingLiteralDialog = shallowRef(null);
  function requestAddLiteral(eEnum) {
    pendingLiteralDialog.value = { eEnum };
  }
  function clearPendingLiteralDialog() {
    pendingLiteralDialog.value = null;
  }
  function addEnumLiteral(eEnum, name, value) {
    const rawEnum = toRaw(eEnum);
    const literal = new BasicEEnumLiteral();
    literal.setName(name);
    literal.setValue(value);
    literal.setLiteral(name);
    if (rawEnum instanceof BasicEEnum) {
      rawEnum.addLiteral(literal);
    } else if (typeof rawEnum.getELiterals === "function") {
      const literals = rawEnum.getELiterals();
      if (typeof literals.add === "function") {
        literals.add(literal);
      } else {
        literals.push(literal);
      }
    } else {
      const eClass = rawEnum.eClass();
      const eLiteralsFeature = eClass.getEStructuralFeature("eLiterals");
      if (eLiteralsFeature) {
        const literals = rawEnum.eGet(eLiteralsFeature);
        if (literals && typeof literals.add === "function") {
          literals.add(literal);
        } else if (Array.isArray(literals)) {
          literals.push(literal);
        }
      }
    }
    console.log("[Metamodeler] addEnumLiteral:", name, "=", value, "to enum:", rawEnum.getName?.());
    dirty.value = true;
    triggerUpdate();
    return literal;
  }
  function emapPut(map, key, value) {
    if (typeof map?.putByKey === "function") map.putByKey(key, value);
    else map?.set?.(key, value);
  }
  function emapRemove(map, key) {
    if (typeof map?.removeByKey === "function") map.removeByKey(key);
    else map?.delete?.(key);
  }
  function emapEntries(map) {
    if (typeof map?.toMap === "function") return map.toMap();
    return map;
  }
  function addOclConstraint(eClass, name, expression, options) {
    let annotation = eClass.getEAnnotation(OCL_ANNOTATION_SOURCES.EMF_OCL);
    if (!annotation) {
      annotation = createSimpleAnnotation(OCL_ANNOTATION_SOURCES.EMF_OCL);
      eClass.getEAnnotations().push(annotation);
    }
    const details = annotation.getDetails();
    emapPut(details, name, expression);
    emapPut(details, `${name}.severity`, options?.severity ?? DEFAULT_CONSTRAINT_SEVERITY);
    emapPut(details, `${name}.role`, options?.role ?? DEFAULT_CONSTRAINT_ROLE);
    if (options?.description) {
      emapPut(details, `${name}.description`, options.description);
    }
    dirty.value = true;
    triggerUpdate();
    return annotation;
  }
  function createSimpleAnnotation(source) {
    const details = /* @__PURE__ */ new Map();
    const detailEntries = [];
    let modelElement = null;
    const mapEntryClass = getEcorePackage().getEClassifier("EStringToStringMapEntry");
    const annotationClass = getEcorePackage().getEClassifier("EAnnotation");
    function createMapEntry(key, value) {
      const eSettings = /* @__PURE__ */ new Map([["key", key], ["value", value]]);
      const entry = {
        eSettings,
        _key: key,
        _value: value,
        eClass: () => mapEntryClass,
        eGet: (feature) => {
          const fname = typeof feature?.getName === "function" ? feature.getName() : "";
          if (fname === "key") return eSettings.get("key");
          if (fname === "value") return eSettings.get("value");
          return null;
        },
        eSet: (feature, val) => {
          const fname = typeof feature?.getName === "function" ? feature.getName() : "";
          if (fname === "key") {
            const oldKey = eSettings.get("key");
            eSettings.set("key", val);
            entry._key = val;
            const currentValue = eSettings.get("value");
            if (oldKey !== val) {
              origDelete(oldKey);
              origSet(val, currentValue);
            }
          }
          if (fname === "value") {
            eSettings.set("value", val);
            entry._value = val;
            origSet(eSettings.get("key"), val);
          }
        },
        eIsSet: (feature) => {
          const fname = typeof feature?.getName === "function" ? feature.getName() : "";
          return eSettings.has(fname);
        },
        eUnset: () => {
        },
        eContainer: () => annotation,
        eContainingFeature: () => null,
        eResource: () => null,
        eAllContents: () => [],
        eContents: () => [],
        eCrossReferences: () => [],
        eIsProxy: () => false,
        getName: () => eSettings.get("key")
      };
      return entry;
    }
    const origSet = details.set.bind(details);
    const origDelete = details.delete.bind(details);
    details.set = (key, value) => {
      origSet(key, value);
      const existing = detailEntries.find((e) => e._key === key);
      if (existing) {
        existing._value = value;
      } else {
        detailEntries.push(createMapEntry(key, value));
      }
      return details;
    };
    details.delete = (key) => {
      const result = origDelete(key);
      const idx = detailEntries.findIndex((e) => e._key === key);
      if (idx >= 0) detailEntries.splice(idx, 1);
      return result;
    };
    const annotation = {
      getSource: () => source,
      setSource: () => {
      },
      getDetails: () => details,
      getEModelElement: () => modelElement,
      setEModelElement: (v) => {
        modelElement = v;
      },
      getContents: () => [],
      getReferences: () => [],
      // EModelElement
      getEAnnotations: () => [],
      getEAnnotation: () => null,
      // EObject basics
      eClass: () => annotationClass,
      eGet: (feature) => {
        const fname = typeof feature?.getName === "function" ? feature.getName() : "";
        if (fname === "source") return source;
        if (fname === "details") return detailEntries;
        if (fname === "eAnnotations") return [];
        return null;
      },
      eSet: () => {
      },
      eIsSet: () => false,
      eUnset: () => {
      },
      eContainer: () => null,
      eContainingFeature: () => null,
      eResource: () => null,
      eAllContents: () => detailEntries,
      eContents: () => detailEntries,
      eCrossReferences: () => [],
      eIsProxy: () => false,
      // For tree label
      getName: () => source
    };
    return annotation;
  }
  function updateOclConstraint(eClass, oldName, newName, expression, options) {
    const annotation = eClass.getEAnnotation(OCL_ANNOTATION_SOURCES.EMF_OCL);
    if (!annotation) return;
    const details = annotation.getDetails();
    if (oldName !== newName) {
      emapRemove(details, oldName);
      for (const suffix of CONSTRAINT_META_SUFFIXES) emapRemove(details, `${oldName}${suffix}`);
    }
    emapPut(details, newName, expression);
    emapPut(details, `${newName}.severity`, options?.severity ?? DEFAULT_CONSTRAINT_SEVERITY);
    emapPut(details, `${newName}.role`, options?.role ?? DEFAULT_CONSTRAINT_ROLE);
    if (options?.description) {
      emapPut(details, `${newName}.description`, options.description);
    } else {
      emapRemove(details, `${newName}.description`);
    }
    dirty.value = true;
    triggerUpdate();
  }
  function removeOclConstraint(eClass, name) {
    const annotation = eClass.getEAnnotation(OCL_ANNOTATION_SOURCES.EMF_OCL);
    if (!annotation) return;
    const details = annotation.getDetails();
    emapRemove(details, name);
    for (const suffix of CONSTRAINT_META_SUFFIXES) emapRemove(details, `${name}${suffix}`);
    dirty.value = true;
    triggerUpdate();
  }
  function getOclConstraints(eClass) {
    const constraints = [];
    const annotation = eClass.getEAnnotation(OCL_ANNOTATION_SOURCES.EMF_OCL);
    if (annotation) {
      const map = /* @__PURE__ */ new Map();
      for (const [k, v] of emapEntries(annotation.getDetails())) map.set(k, v);
      const reserved = ["body", "derivation", "documentation", "_body"];
      for (const [name, expression] of map) {
        if (reserved.includes(name)) continue;
        if (CONSTRAINT_META_SUFFIXES.some((suffix) => name.endsWith(suffix))) continue;
        constraints.push({
          name,
          expression,
          contextClassName: eClass.getName() || "",
          description: map.get(`${name}.description`) || void 0,
          severity: map.get(`${name}.severity`) || DEFAULT_CONSTRAINT_SEVERITY,
          role: map.get(`${name}.role`) || DEFAULT_CONSTRAINT_ROLE,
          annotation
        });
      }
    }
    return constraints;
  }
  function deleteElement(element) {
    if ("isAbstract" in element && "isInterface" in element) {
      const eClass = element;
      const pkg = eClass.getEPackage();
      if (pkg) {
        const classifiers = pkg.getEClassifiers();
        if (typeof classifiers.remove === "function") {
          classifiers.remove(eClass);
        } else if (typeof classifiers.removeAt === "function") {
          const idx = classifiers.indexOf(eClass);
          if (idx >= 0) {
            classifiers.removeAt(idx);
          }
        }
      }
    } else if ("getEContainingClass" in element) {
      const feature = element;
      const containingClass = feature.getEContainingClass();
      if (containingClass) {
        const features = containingClass.getEStructuralFeatures();
        if (typeof features.remove === "function") {
          features.remove(feature);
        } else if (typeof features.removeAt === "function") {
          const idx = features.indexOf(feature);
          if (idx >= 0) {
            features.removeAt(idx);
          }
        }
      }
    } else if ("getEEnum" in element && typeof element.getEEnum === "function") {
      const rawLiteral = toRaw(element);
      const eEnum = rawLiteral.getEEnum?.();
      if (eEnum) {
        const literals = typeof eEnum.getELiterals === "function" ? eEnum.getELiterals() : null;
        if (literals) {
          const idx = literals.findIndex((l) => toRaw(l) === rawLiteral);
          if (idx >= 0) {
            literals.splice(idx, 1);
          }
        }
      }
    } else if ("getSource" in element && typeof element.getSource === "function") {
      const annotation = element;
      if (resource.value) {
        const contents = toRaw(resource.value).getContents();
        for (const obj of contents) {
          const rawObj = toRaw(obj);
          if (rawObj && typeof rawObj.getEClassifiers === "function") {
            const classifiers = rawObj.getEClassifiers();
            const size = typeof classifiers.size === "function" ? classifiers.size() : classifiers.length;
            for (let i = 0; i < size; i++) {
              const classifier = typeof classifiers.get === "function" ? classifiers.get(i) : classifiers[i];
              if (classifier && typeof classifier.getEAnnotations === "function") {
                const annotations = classifier.getEAnnotations();
                const rawAnnotation = toRaw(annotation);
                const idx = annotations.findIndex((a) => toRaw(a) === rawAnnotation);
                if (idx >= 0) {
                  annotations.splice(idx, 1);
                  break;
                }
              }
            }
          }
        }
      }
    }
    if (selectedElement.value === element) {
      selectedElement.value = null;
    }
    dirty.value = true;
    triggerUpdate();
  }
  function selectElement(element) {
    selectedElement.value = element;
  }
  function findElementPath(element) {
    const target = toRaw(element);
    if (!target) return [];
    const walk = (nodes, trail) => {
      for (const node of nodes) {
        const here = [...trail, node];
        if (toRaw(node.data) === target) return here;
        const hit = walk(node.children ?? [], here);
        if (hit.length > 0) return hit;
      }
      return [];
    };
    return walk(treeNodes.value, []);
  }
  function getAvailableContainmentRefs() {
    if (!selectedElement.value) return [];
    const obj = selectedElement.value;
    if (typeof obj.eClass !== "function") return [];
    return getContainmentReferences(obj.eClass());
  }
  function getValidChildClasses(ref2) {
    const refType = ref2.getEType();
    if (!refType) return [];
    const ecorePkg = getEcorePackage();
    const result = [];
    const typeName = refType.getName();
    if (typeName === "EClassifier") {
      result.push(ecorePkg.getEClassClass());
      result.push(ecorePkg.getEDataTypeClass());
      result.push(ecorePkg.getEEnumClass());
    } else if (typeName === "EStructuralFeature") {
      result.push(ecorePkg.getEAttributeClass());
      result.push(ecorePkg.getEReferenceClass());
    } else if (!refType.isAbstract() && !refType.isInterface()) {
      result.push(refType);
    }
    return result;
  }
  function markClean() {
    dirty.value = false;
  }
  function reset() {
    resource.value = null;
    selectedElement.value = null;
    dirty.value = false;
    filePath.value = null;
    fileHandle.value = null;
    expandedKeys.value = {};
    nodeCache.clear();
  }
  const clipboard = shallowRef(null);
  const hasClipboardContent = computed(() => clipboard.value !== null);
  function copyToClipboard(element) {
    clipboard.value = { element, cut: false };
  }
  function cutToClipboard(element) {
    clipboard.value = { element, cut: true };
  }
  function clearClipboard() {
    clipboard.value = null;
  }
  function canPasteInto(target) {
    const entry = clipboard.value;
    if (!entry) return { ok: false, refs: [], reason: "Die Zwischenablage ist leer." };
    return checkContainment(
      toRaw(entry.element),
      toRaw(target),
      { checkCycle: entry.cut }
    );
  }
  function findFreeName(base, siblings) {
    const taken = /* @__PURE__ */ new Set();
    for (const s of siblings) {
      const n = s?.getName?.();
      if (n) taken.add(n);
    }
    if (!taken.has(base)) return base;
    for (let i = 2; i < 1e3; i++) {
      const kandidat = `${base}${i}`;
      if (!taken.has(kandidat)) return kandidat;
    }
    return `${base}_${Date.now()}`;
  }
  function pasteInto(target, zielRef) {
    const entry = clipboard.value;
    if (!entry) return false;
    const pruefung = canPasteInto(target);
    if (!pruefung.ok || pruefung.refs.length === 0) return false;
    const ref2 = zielRef ? pruefung.refs.find((r) => r === toRaw(zielRef)) : pruefung.refs[0];
    if (!ref2) return false;
    const zielRoh = toRaw(target);
    try {
      let einzufuegen;
      if (entry.cut) {
        einzufuegen = toRaw(entry.element);
        if (!detachFromParent(einzufuegen)) return false;
      } else {
        einzufuegen = copyDeep(toRaw(entry.element));
      }
      const named = einzufuegen;
      const bisher = named.getName?.();
      if (bisher && named.setName) {
        const vorhandene = zielRoh.eGet(ref2);
        if (vorhandene) named.setName(findFreeName(bisher, vorhandene));
      }
      if (!addToContainment(einzufuegen, zielRoh, ref2)) return false;
      if (entry.cut) clipboard.value = null;
      markDirtyAndUpdate();
      return true;
    } catch (e) {
      console.warn("[Metamodeler] Einfügen fehlgeschlagen:", e);
      return false;
    }
  }
  function detachFromParent(element) {
    const parent = parentOf(element);
    if (!parent) return false;
    const parentClass = parent.eClass?.();
    if (!parentClass) return false;
    for (const feature of parentClass.getEAllStructuralFeatures()) {
      const ref2 = feature;
      if (typeof ref2.isContainment !== "function" || !ref2.isContainment()) continue;
      const list = parent.eGet(feature);
      if (list && typeof list.remove === "function" && list.remove(element)) return true;
    }
    return false;
  }
  function markDirtyAndUpdate() {
    dirty.value = true;
    triggerUpdate();
  }
  function canDropInto(dragged, target) {
    return checkContainment(
      toRaw(dragged),
      toRaw(target)
    );
  }
  function canDropBeside(dragged, target) {
    return canMoveBeside(
      toRaw(dragged),
      toRaw(target)
    );
  }
  function dropInto(dragged, target, zielRef) {
    const element = toRaw(dragged);
    const ziel = toRaw(target);
    const refs = acceptingReferences(element, ziel);
    if (refs.length === 0) return false;
    const ref2 = zielRef ? refs.find((r) => r === toRaw(zielRef)) : refs[0];
    if (!ref2) return false;
    if (!moveInto(element, ziel, ref2)) return false;
    markDirtyAndUpdate();
    return true;
  }
  function dropBeside(dragged, target, after) {
    const ok = moveBeside(
      toRaw(dragged),
      toRaw(target),
      after
    );
    if (ok) markDirtyAndUpdate();
    return ok;
  }
  return {
    // Drag & Drop (#63)
    canDropInto,
    canDropBeside,
    dropInto,
    dropBeside,
    // Zwischenablage (#63)
    clipboard,
    hasClipboardContent,
    copyToClipboard,
    cutToClipboard,
    clearClipboard,
    canPasteInto,
    pasteInto,
    // State
    resource,
    rootPackage,
    version,
    // bumped on every model mutation; depend on it to react to edits
    selectedElement,
    dirty,
    filePath,
    fileHandle,
    expandedKeys,
    showSuperTypes,
    // Computed
    treeNodes,
    selectedClass,
    selectedAttribute,
    selectedReference,
    // Imported Packages Registry (for supertypes from other .ecore files)
    importedPackages,
    allImportedPackages,
    availableSuperTypes,
    modelTreeNodes,
    // Tree nodes for Model Browser showing imported packages
    importPackage,
    unimportPackage,
    // Package operations
    createNewPackage,
    addSubpackage,
    loadPackage,
    loadFromEcoreString,
    saveToEcoreString,
    saveToFile,
    saveAsFile,
    validate,
    addRootObject,
    // Generic child creation (Instance Tree pattern)
    createChild,
    getAvailableContainmentRefs,
    getValidChildClasses,
    // Class operations
    addClass,
    addDataType,
    addEnum,
    updateClass,
    addSuperType,
    removeSuperType,
    // Attribute operations
    addAttribute,
    updateAttribute,
    // Reference operations
    addReference,
    updateReference,
    // Enum literal operations
    addEnumLiteral,
    pendingLiteralDialog,
    requestAddLiteral,
    clearPendingLiteralDialog,
    // OCL operations
    addOclConstraint,
    updateOclConstraint,
    removeOclConstraint,
    getOclConstraints,
    // Delete
    deleteElement,
    // Selection
    selectElement,
    findElementPath,
    // State management
    markClean,
    reset,
    // Reactivity
    triggerUpdate
  };
}
let _sharedState = null;
function getOrCreateSharedState() {
  if (_sharedState) {
    return _sharedState;
  }
  console.log("[Metamodeler] Creating new shared state");
  _sharedState = {
    instance: useMetamodeler()
  };
  return _sharedState;
}
let frontResolver = null;
function setMetamodelerFrontResolver(resolver) {
  frontResolver = resolver;
}
function zielInstanz() {
  return frontResolver?.() ?? getOrCreateSharedState().instance;
}
let fassade = null;
function useSharedMetamodeler() {
  if (!fassade) {
    fassade = new Proxy({}, {
      get: (_ziel, feld) => Reflect.get(zielInstanz(), feld),
      has: (_ziel, feld) => Reflect.has(zielInstanz(), feld),
      ownKeys: () => Reflect.ownKeys(zielInstanz()),
      getOwnPropertyDescriptor: (_ziel, feld) => {
        const beschreibung = Reflect.getOwnPropertyDescriptor(zielInstanz(), feld);
        return beschreibung ? { ...beschreibung, configurable: true } : void 0;
      }
    });
  }
  return fassade;
}

const instanzen = /* @__PURE__ */ new Map();
function tabIdFuer(sourceFile) {
  return `metamodel:${sourceFile}`;
}
function metamodelerFuerTab(tabId) {
  let instanz = instanzen.get(tabId);
  if (!instanz) {
    instanz = useMetamodeler();
    instanzen.set(tabId, instanz);
  }
  return instanz;
}
function tabIstGeladen(tabId) {
  return !!instanzen.get(tabId)?.resource.value;
}
function tabGeschlossen(tabId) {
  instanzen.delete(tabId);
}
function offeneTabIds() {
  return [...instanzen.keys()];
}
function tabIstGeaendert(tabId) {
  return instanzen.get(tabId)?.dirty.value === true;
}

const _hoisted_1$3 = {
  key: 0,
  class: "empty-state"
};
const _hoisted_2$3 = { class: "tree-container" };
const _hoisted_3$2 = ["onContextmenu"];
const _hoisted_4$2 = ["src"];
const _hoisted_5$2 = { class: "node-label" };
const _hoisted_6$2 = {
  key: 1,
  class: "badge interface"
};
const _hoisted_7$2 = {
  key: 2,
  class: "badge abstract"
};
const _hoisted_8$2 = {
  key: 3,
  class: "badge containment"
};
const _hoisted_9$1 = {
  key: 4,
  class: "badge enum"
};
const _hoisted_10$1 = {
  key: 0,
  class: "drop-message"
};
const _hoisted_11$1 = { class: "into-options" };
const _hoisted_12$1 = ["onClick"];
const _hoisted_13$1 = { class: "into-ref" };
const _hoisted_14$1 = {
  key: 0,
  class: "into-type"
};
const _hoisted_15$1 = { class: "dialog-content" };
const _hoisted_16$1 = { class: "field" };
const _hoisted_17$1 = { class: "field" };
const _hoisted_18$1 = { class: "field" };
const _hoisted_19$1 = { class: "dialog-content" };
const _hoisted_20$1 = { class: "field" };
const _hoisted_21$1 = { class: "field-checkbox" };
const _hoisted_22$1 = { class: "field-checkbox" };
const _hoisted_23$1 = { class: "dialog-content" };
const _hoisted_24$1 = { class: "field" };
const _hoisted_25$1 = { class: "field" };
const _hoisted_26$1 = { class: "dialog-content" };
const _hoisted_27$1 = { class: "field" };
const _hoisted_28$1 = { class: "dialog-content" };
const _hoisted_29$1 = { class: "field" };
const _hoisted_30$1 = { class: "field" };
const _hoisted_31$1 = { key: 0 };
const _hoisted_32$1 = { key: 1 };
const _hoisted_33$1 = { class: "dialog-content" };
const _hoisted_34$1 = { class: "field" };
const _hoisted_35$1 = { class: "field" };
const _hoisted_36$1 = { class: "target-type-picker" };
const _hoisted_37$1 = { class: "field-checkbox" };
const _hoisted_38$1 = { class: "dialog-content" };
const _hoisted_39$1 = { class: "field" };
const _hoisted_40$1 = { class: "field" };
const _hoisted_41$1 = { class: "dialog-content" };
const _hoisted_42$1 = { class: "field" };
const _hoisted_43$1 = { class: "field" };
const _hoisted_44$1 = { class: "field" };
const _hoisted_45$1 = { class: "field" };
const _hoisted_46$1 = { class: "field" };
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "MetamodelerTree",
  props: {
    metamodeler: {}
  },
  emits: ["element-select"],
  setup(__props, { emit: __emit }) {
    const CONSTRAINT_SEVERITIES = ["TRACE", "INFO", "WARN", "ERROR", "FATAL"];
    const CONSTRAINT_ROLES = ["VALIDATION", "DERIVED", "REFERENCE_FILTER"];
    const emit = __emit;
    const tsm = inject("tsm");
    const openFileTitle = tsm?.getService("gene.layout.openFile");
    function getIconDataUrl(iconClass) {
      if (!iconClass || !iconClass.startsWith("custom-icon custom-icon--")) return void 0;
      const id = iconClass.replace("custom-icon custom-icon--", "");
      const registry = tsm?.getService("gene.icons.registry");
      const provider = registry?.get?.("custom-icons");
      return provider?.getDataUrl?.(id);
    }
    const props = __props;
    const metamodeler = props.metamodeler ?? useSharedMetamodeler();
    watch(() => metamodeler.filePath.value, (fp) => {
      if (openFileTitle) openFileTitle.value = fp ? fp.split("/").pop() ?? fp : metamodeler.rootPackage.value?.getName() ? `${metamodeler.rootPackage.value.getName()}.ecore` : "Neues Metamodell";
    }, { immediate: true });
    watch(() => metamodeler.rootPackage.value, (pkg) => {
      if (!metamodeler.filePath.value && pkg) {
        if (openFileTitle) openFileTitle.value = `${pkg.getName?.() ?? "metamodel"}.ecore`;
      }
    });
    const selectedKey = ref({});
    const expandedKeys = ref({});
    watch(
      () => metamodeler.selectedElement.value,
      (element) => {
        if (!element) return;
        const path = metamodeler.findElementPath?.(element) ?? [];
        const ziel = path[path.length - 1];
        if (!ziel) return;
        const zielKey = String(ziel.key);
        if (selectedKey.value[zielKey]) return;
        for (const node of path.slice(0, -1)) expandedKeys.value[String(node.key)] = true;
        expandedKeys.value = { ...expandedKeys.value };
        selectedKey.value = { [zielKey]: true };
      }
    );
    const contextMenu = ref(null);
    const selectedNode = ref(null);
    const showNewPackageDialog = ref(false);
    const showNewClassDialog = ref(false);
    const showNewAttributeDialog = ref(false);
    const showNewReferenceDialog = ref(false);
    const showNewLiteralDialog = ref(false);
    const showNewDataTypeDialog = ref(false);
    const showNewEnumDialog = ref(false);
    const showConstraintDialog = ref(false);
    const constraintTargetClass = ref(null);
    const constraintOldName = ref(null);
    const constraintName = ref("");
    const constraintExpression = ref("");
    const constraintSeverity = ref(DEFAULT_CONSTRAINT_SEVERITY);
    const constraintRole = ref(DEFAULT_CONSTRAINT_ROLE);
    const constraintDescription = ref("");
    const newPackageName = ref("");
    const newPackageNsURI = ref("");
    const newPackageNsPrefix = ref("");
    const newClassName = ref("");
    const newClassAbstract = ref(false);
    const newClassInterface = ref(false);
    const newDataTypeName = ref("");
    const newDataTypeInstanceClass = ref("");
    const newEnumName = ref("");
    const newAttributeName = ref("");
    const newAttributeType = ref(null);
    const availableDataTypes = computed(() => {
      const ecorePkg = getEcorePackage();
      const dataTypes = [];
      const classifiers = ecorePkg.getEClassifiers();
      for (const classifier of classifiers) {
        if ("getInstanceClassName" in classifier && !("isAbstract" in classifier && "isInterface" in classifier)) {
          dataTypes.push(classifier);
        }
      }
      dataTypes.sort((a, b) => (a.getName() || "").localeCompare(b.getName() || ""));
      return dataTypes;
    });
    const newLiteralName = ref("");
    const newLiteralValue = ref(0);
    const literalTargetEnum = ref(null);
    const newReferenceName = ref("");
    const newReferenceContainment = ref(false);
    const newReferenceTargetType = ref(null);
    const showReferenceClassPicker = ref(false);
    const ClassPickerDialog = shallowRef(
      tsm?.getService?.("ui.model-browser.components")?.ClassPickerDialog ?? null
    );
    const metamodelerRootPackages = computed(() => {
      void metamodeler.version.value;
      return metamodeler.rootPackage.value ? [metamodeler.rootPackage.value] : [];
    });
    function resolveLocalClass(packageNsURI, className) {
      const root = metamodeler.rootPackage.value;
      if (!root) return null;
      let byName = null;
      let byNsAndName = null;
      const walk = (pkg) => {
        const nsMatch = pkg.getNsURI?.() === packageNsURI;
        for (const c of pkg.getEClassifiers()) {
          if (c.getName?.() !== className) continue;
          if (!("isAbstract" in c && "isInterface" in c)) continue;
          byName = byName ?? c;
          if (nsMatch) byNsAndName = c;
        }
        for (const sub of pkg.getESubpackages()) walk(sub);
      };
      walk(root);
      return byNsAndName ?? byName;
    }
    function handleReferenceTargetSelect(selection) {
      newReferenceTargetType.value = resolveLocalClass(selection.packageNsURI, selection.className) ?? selection.eClass;
      showReferenceClassPicker.value = false;
    }
    function clipboardMenuItems(node) {
      const element = node.data;
      const paste = metamodeler.canPasteInto(element);
      return [
        { separator: true },
        {
          label: "Copy",
          icon: "pi pi-copy",
          command: () => metamodeler.copyToClipboard(element)
        },
        {
          label: "Cut",
          icon: "pi pi-scissors",
          command: () => metamodeler.cutToClipboard(element)
        },
        {
          label: "Paste",
          icon: "pi pi-clipboard",
          disabled: !paste.ok,
          // Der Grund steht im Menü: sonst ist ein ausgegrauter Eintrag ohne
          // Erklärung, und der Nutzer probiert weiter.
          ...paste.ok ? {} : { label: `Paste (${paste.reason ?? "nicht möglich"})` },
          command: () => {
            pasteIntoElement(element);
          }
        }
      ];
    }
    const contextMenuItems = computed(() => {
      if (!selectedNode.value) return [];
      const node = selectedNode.value;
      if (node.type === "package") {
        return [
          {
            label: "Add Class",
            icon: "pi pi-plus",
            command: () => openNewClassDialog()
          },
          {
            label: "Add Subpackage",
            icon: "pi pi-folder-plus",
            command: () => openNewPackageDialog()
          },
          {
            label: "Add Datatype",
            icon: "pi pi-tag",
            command: () => openNewDataTypeDialog()
          },
          {
            label: "Add Enum",
            icon: "pi pi-list",
            command: () => openNewEnumDialog()
          },
          { separator: true },
          {
            label: "Delete Package",
            icon: "pi pi-trash",
            disabled: true,
            // Can't delete root package
            command: () => {
            }
          },
          ...clipboardMenuItems(node)
        ];
      }
      if (node.type === "class") {
        return [
          {
            label: "Add Attribute",
            icon: "pi pi-plus",
            command: () => openNewAttributeDialog()
          },
          {
            label: "Add Reference",
            icon: "pi pi-plus",
            command: () => openNewReferenceDialog()
          },
          {
            label: "Add Constraint",
            icon: "pi pi-check-circle",
            command: () => handleAddConstraint()
          },
          { separator: true },
          {
            label: "Delete Class",
            icon: "pi pi-trash",
            command: () => handleDelete()
          },
          ...clipboardMenuItems(node)
        ];
      }
      if (node.type === "datatype") {
        const isEnum = typeof node.data.getELiterals === "function" || node.data.eClass?.()?.getName?.() === "EEnum";
        if (isEnum) {
          return [
            {
              label: "Add Literal",
              icon: "pi pi-plus",
              command: () => openNewLiteralDialog()
            },
            { separator: true },
            {
              label: "Delete Enum",
              icon: "pi pi-trash",
              command: () => handleDelete()
            },
            ...clipboardMenuItems(node)
          ];
        }
        return [
          {
            label: "Delete",
            icon: "pi pi-trash",
            command: () => handleDelete()
          },
          ...clipboardMenuItems(node)
        ];
      }
      if (node.type === "attribute" || node.type === "reference" || node.type === "constraint" || node.type === "literal") {
        return [
          {
            label: "Delete",
            icon: "pi pi-trash",
            command: () => handleDelete()
          },
          ...clipboardMenuItems(node)
        ];
      }
      return [];
    });
    function handleNodeSelect(node) {
      const metaNode = node;
      selectedNode.value = metaNode;
      emit("element-select", metaNode.data);
      metamodeler.selectElement(metaNode.data);
    }
    function handleContextMenu(event, node) {
      selectedNode.value = node;
      contextMenu.value?.show(event);
    }
    function openNewPackageDialog() {
      newPackageName.value = "";
      newPackageNsURI.value = "";
      newPackageNsPrefix.value = "";
      showNewPackageDialog.value = true;
    }
    function createNewPackage() {
      if (!newPackageName.value || !newPackageNsURI.value) return;
      if (selectedNode.value && selectedNode.value.type === "package" && metamodeler.rootPackage.value) {
        const parentPkg = selectedNode.value.data;
        metamodeler.addSubpackage(
          parentPkg,
          newPackageName.value,
          newPackageNsURI.value,
          newPackageNsPrefix.value || newPackageName.value.toLowerCase()
        );
      } else {
        metamodeler.createNewPackage(
          newPackageName.value,
          newPackageNsURI.value,
          newPackageNsPrefix.value || newPackageName.value.toLowerCase()
        );
      }
      showNewPackageDialog.value = false;
    }
    function openNewClassDialog() {
      newClassName.value = "";
      newClassAbstract.value = false;
      newClassInterface.value = false;
      showNewClassDialog.value = true;
    }
    function createNewClass() {
      if (!newClassName.value || !selectedNode.value) return;
      const pkg = selectedNode.value.data;
      metamodeler.addClass(pkg, newClassName.value, {
        isAbstract: newClassAbstract.value,
        isInterface: newClassInterface.value
      });
      showNewClassDialog.value = false;
    }
    function openNewDataTypeDialog() {
      newDataTypeName.value = "";
      newDataTypeInstanceClass.value = "";
      showNewDataTypeDialog.value = true;
    }
    function createNewDataType() {
      if (!newDataTypeName.value || !selectedNode.value) return;
      const pkg = selectedNode.value.data;
      metamodeler.addDataType(pkg, newDataTypeName.value, newDataTypeInstanceClass.value || void 0);
      showNewDataTypeDialog.value = false;
    }
    function openNewEnumDialog() {
      newEnumName.value = "";
      showNewEnumDialog.value = true;
    }
    function createNewEnum() {
      if (!newEnumName.value || !selectedNode.value) return;
      const pkg = selectedNode.value.data;
      metamodeler.addEnum(pkg, newEnumName.value);
      showNewEnumDialog.value = false;
    }
    function openNewAttributeDialog() {
      newAttributeName.value = "";
      const eStringType = availableDataTypes.value.find((dt) => dt.getName() === "EString");
      newAttributeType.value = eStringType || null;
      showNewAttributeDialog.value = true;
    }
    function createNewAttribute() {
      if (!newAttributeName.value || !selectedNode.value || !newAttributeType.value) return;
      const eClass = selectedNode.value.data;
      const typeName = newAttributeType.value.getName() || "EString";
      const attr = metamodeler.addAttribute(eClass, newAttributeName.value, typeName);
      if (attr && newAttributeType.value) {
        attr.setEType(newAttributeType.value);
      }
      showNewAttributeDialog.value = false;
    }
    function openNewReferenceDialog() {
      newReferenceName.value = "";
      newReferenceContainment.value = false;
      newReferenceTargetType.value = null;
      showNewReferenceDialog.value = true;
    }
    function createNewReference() {
      if (!newReferenceName.value || !selectedNode.value || !newReferenceTargetType.value) return;
      const eClass = selectedNode.value.data;
      const ref2 = metamodeler.addReference(eClass, newReferenceName.value, {
        isContainment: newReferenceContainment.value
      });
      if (ref2 && newReferenceTargetType.value) {
        ref2.setEType(newReferenceTargetType.value);
      }
      showNewReferenceDialog.value = false;
    }
    function openNewLiteralDialog(targetEnum) {
      newLiteralName.value = "";
      const eEnum = targetEnum || (selectedNode.value?.type === "datatype" ? selectedNode.value.data : null);
      literalTargetEnum.value = eEnum;
      if (eEnum && typeof eEnum.getELiterals === "function") {
        const literals = eEnum.getELiterals();
        newLiteralValue.value = literals.length;
      } else {
        newLiteralValue.value = 0;
      }
      showNewLiteralDialog.value = true;
    }
    function createNewLiteral() {
      if (!newLiteralName.value || !literalTargetEnum.value) return;
      metamodeler.addEnumLiteral(literalTargetEnum.value, newLiteralName.value, newLiteralValue.value);
      showNewLiteralDialog.value = false;
      literalTargetEnum.value = null;
      metamodeler.clearPendingLiteralDialog();
    }
    watch(() => metamodeler.pendingLiteralDialog.value, (pending) => {
      if (pending) {
        openNewLiteralDialog(pending.eEnum);
      }
    });
    function handleAddConstraint() {
      if (!selectedNode.value || selectedNode.value.type !== "class") return;
      constraintTargetClass.value = selectedNode.value.data;
      constraintOldName.value = null;
      constraintName.value = `constraint${Date.now()}`;
      constraintExpression.value = "self.name.size() > 0";
      constraintSeverity.value = DEFAULT_CONSTRAINT_SEVERITY;
      constraintRole.value = DEFAULT_CONSTRAINT_ROLE;
      constraintDescription.value = "";
      showConstraintDialog.value = true;
    }
    function saveConstraint() {
      const eClass = constraintTargetClass.value;
      if (!eClass || !constraintName.value) return;
      const options = {
        severity: constraintSeverity.value,
        role: constraintRole.value,
        description: constraintDescription.value || void 0
      };
      if (constraintOldName.value) {
        metamodeler.updateOclConstraint(eClass, constraintOldName.value, constraintName.value, constraintExpression.value, options);
      } else {
        metamodeler.addOclConstraint(eClass, constraintName.value, constraintExpression.value, options);
      }
      showConstraintDialog.value = false;
    }
    function handleDelete() {
      if (!selectedNode.value) return;
      const element = selectedNode.value.data;
      metamodeler.deleteElement(element);
    }
    function handleCreateInitialPackage() {
      openNewPackageDialog();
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
    const dropMessage = ref(null);
    let dropMessageTimer;
    function showDropMessage(reason) {
      dropMessage.value = reason || "Verschieben an dieser Stelle nicht möglich.";
      if (dropMessageTimer) window.clearTimeout(dropMessageTimer);
      dropMessageTimer = window.setTimeout(() => {
        dropMessage.value = null;
      }, 3e3);
    }
    function handleNodeDrop(event) {
      const dragged = event?.dragNode?.data;
      const target = event?.dropNode?.data;
      if (!dragged || !target || dragged === target) return;
      const zone = getDropZone(event);
      if (zone === "into") {
        const pruefung2 = metamodeler.canDropInto(dragged, target);
        if (!pruefung2.ok) {
          showDropMessage(pruefung2.reason);
          return;
        }
        if (pruefung2.refs.length > 1 && !pruefung2.origin) {
          openIntoDialog(dragged, target, pruefung2.refs, "move");
          return;
        }
        if (!metamodeler.dropInto(dragged, target)) showDropMessage();
        return;
      }
      const pruefung = metamodeler.canDropBeside(dragged, target);
      if (!pruefung.ok) {
        showDropMessage(pruefung.reason);
        return;
      }
      if (!metamodeler.dropBeside(dragged, target, zone === "after")) showDropMessage();
    }
    const showIntoDialog = ref(false);
    const intoDragged = ref(null);
    const intoTarget = ref(null);
    const intoRefs = ref([]);
    const intoMode = ref("move");
    function openIntoDialog(dragged, target, refs, mode) {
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
      if (!target) return;
      if (mode === "paste") {
        if (!metamodeler.pasteInto(target, ref2)) showDropMessage();
        return;
      }
      if (dragged && !metamodeler.dropInto(dragged, target, ref2)) showDropMessage();
    }
    function refLabel(ref2) {
      return ref2?.getName?.() ?? "Referenz";
    }
    function refTypeLabel(ref2) {
      const typ = typeof ref2?.getEReferenceType === "function" ? ref2.getEReferenceType() : null;
      return typ?.getName?.() ?? "";
    }
    function pasteIntoElement(target) {
      const pruefung = metamodeler.canPasteInto(target);
      if (!pruefung.ok) {
        showDropMessage(pruefung.reason);
        return;
      }
      if (pruefung.refs.length > 1 && !pruefung.origin) {
        openIntoDialog(null, target, pruefung.refs, "paste");
        return;
      }
      if (!metamodeler.pasteInto(target)) showDropMessage();
    }
    function focusTree(event) {
      const ziel = event.currentTarget;
      if (event.target?.closest?.('input, textarea, [contenteditable="true"]')) return;
      if (ziel && !ziel.contains(document.activeElement)) ziel.focus({ preventScroll: true });
    }
    function handleClipboardShortcut(event) {
      if (!(event.ctrlKey || event.metaKey) || event.shiftKey || event.altKey) return;
      const node = selectedNode.value;
      if (!node?.data) return;
      const ziel = event.target;
      if (ziel?.closest?.('input, textarea, [contenteditable="true"]')) return;
      const element = node.data;
      const taste = event.key.toLowerCase();
      if (taste === "c") {
        metamodeler.copyToClipboard(element);
      } else if (taste === "x") {
        metamodeler.cutToClipboard(element);
      } else if (taste === "v") {
        pasteIntoElement(element);
      } else {
        return;
      }
      event.preventDefault();
    }
    onMounted(() => {
      const eb = tsm?.getService("gene.eventbus");
      eb?.on?.("metamodeler:new-package", () => handleCreateInitialPackage());
      eb?.on?.("metamodeler:export-json-schema", () => exportJsonSchema());
    });
    onUnmounted(() => {
      const eb = tsm?.getService("gene.eventbus");
      eb?.off?.("metamodeler:new-package", handleCreateInitialPackage);
      eb?.off?.("metamodeler:export-json-schema", exportJsonSchema);
    });
    async function exportJsonSchema() {
      const ePackage = metamodeler.rootPackage.value;
      if (!ePackage) return;
      const converter = new EPackageToJsonSchemaConverter();
      const schema = converter.convert(ePackage);
      const jsonStr = JSON.stringify(schema, null, 2);
      const name = ePackage.getName() || "schema";
      try {
        const handle = await window.showSaveFilePicker({
          suggestedName: `${name}.schema.json`,
          types: [{
            description: "JSON Schema",
            accept: { "application/json": [".json", ".schema.json"] }
          }]
        });
        const writable = await handle.createWritable();
        await writable.write(jsonStr);
        await writable.close();
        console.log("[MetamodelerTree] JSON Schema exported successfully");
      } catch (e) {
        if (e.name !== "AbortError") {
          console.error("[MetamodelerTree] Failed to export JSON Schema:", e);
        }
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(
        Fragment,
        null,
        [
          createCommentVNode(" pointerdown holt den Fokus in den Baum: Ohne das liegt er nach einem\n       Klick auf einen Knoten beim body, und die Tastenkuerzel unten kaemen\n       nie an (#63). "),
          createElementVNode(
            "div",
            {
              class: "metamodeler-tree",
              tabindex: "-1",
              onPointerdown: focusTree,
              onKeydown: handleClipboardShortcut
            },
            [
              createCommentVNode(" Empty state "),
              !unref(metamodeler).rootPackage.value ? (openBlock(), createElementBlock("div", _hoisted_1$3, [
                _cache[41] || (_cache[41] = createElementVNode(
                  "i",
                  { class: "pi pi-box" },
                  null,
                  -1
                  /* CACHED */
                )),
                _cache[42] || (_cache[42] = createElementVNode(
                  "p",
                  null,
                  "No metamodel loaded",
                  -1
                  /* CACHED */
                )),
                createVNode(unref(Button), {
                  label: "Create Package",
                  icon: "pi pi-plus",
                  size: "small",
                  onClick: handleCreateInitialPackage
                })
              ])) : (openBlock(), createElementBlock(
                Fragment,
                { key: 1 },
                [
                  createCommentVNode(" Tree "),
                  createElementVNode("div", _hoisted_2$3, [
                    createVNode(unref(Tree), {
                      value: unref(metamodeler).treeNodes.value,
                      selectionKeys: unref(selectedKey),
                      "onUpdate:selectionKeys": _cache[0] || (_cache[0] = ($event) => isRef(selectedKey) ? selectedKey.value = $event : null),
                      expandedKeys: unref(expandedKeys),
                      "onUpdate:expandedKeys": _cache[1] || (_cache[1] = ($event) => isRef(expandedKeys) ? expandedKeys.value = $event : null),
                      selectionMode: "single",
                      draggableNodes: true,
                      droppableNodes: true,
                      onNodeSelect: handleNodeSelect,
                      onNodeDrop: handleNodeDrop,
                      class: "meta-tree"
                    }, {
                      default: withCtx(({ node }) => [
                        createElementVNode("div", {
                          class: normalizeClass(["tree-node", {
                            "is-abstract": node.type === "class" && node.data.isAbstract?.(),
                            "is-interface": node.type === "class" && node.data.isInterface?.(),
                            "is-attribute": node.type === "attribute",
                            "is-reference": node.type === "reference",
                            "is-containment": node.type === "reference" && node.data.isContainment?.(),
                            "is-constraint": node.type === "constraint",
                            "is-literal": node.type === "literal",
                            "is-enum": node.type === "datatype" && (typeof node.data.getELiterals === "function" || node.data.eClass?.()?.getName?.() === "EEnum")
                          }]),
                          onContextmenu: withModifiers(($event) => handleContextMenu($event, node), ["prevent"])
                        }, [
                          getIconDataUrl(node.icon) ? (openBlock(), createElementBlock("img", {
                            key: 0,
                            src: getIconDataUrl(node.icon),
                            class: "node-icon node-icon--img",
                            alt: ""
                          }, null, 8, _hoisted_4$2)) : createCommentVNode("v-if", true),
                          createElementVNode(
                            "span",
                            _hoisted_5$2,
                            toDisplayString(node.label),
                            1
                            /* TEXT */
                          ),
                          node.type === "class" && node.data.isInterface?.() ? (openBlock(), createElementBlock("span", _hoisted_6$2, "I")) : node.type === "class" && node.data.isAbstract?.() ? (openBlock(), createElementBlock("span", _hoisted_7$2, "A")) : createCommentVNode("v-if", true),
                          node.type === "reference" && node.data.isContainment?.() ? (openBlock(), createElementBlock("span", _hoisted_8$2, "C")) : createCommentVNode("v-if", true),
                          node.type === "datatype" && (typeof node.data.getELiterals === "function" || node.data.eClass?.()?.getName?.() === "EEnum") ? (openBlock(), createElementBlock("span", _hoisted_9$1, "E")) : createCommentVNode("v-if", true)
                        ], 42, _hoisted_3$2)
                      ]),
                      _: 1
                      /* STABLE */
                    }, 8, ["value", "selectionKeys", "expandedKeys"])
                  ])
                ],
                2112
                /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
              )),
              createCommentVNode(" Context Menu "),
              createVNode(unref(ContextMenu), {
                ref_key: "contextMenu",
                ref: contextMenu,
                model: unref(contextMenuItems)
              }, null, 8, ["model"]),
              createCommentVNode(" Rückmeldung, wenn ein Zug abgelehnt wurde (#63) "),
              createVNode(Transition, { name: "drop-msg" }, {
                default: withCtx(() => [
                  unref(dropMessage) ? (openBlock(), createElementBlock("div", _hoisted_10$1, [
                    _cache[43] || (_cache[43] = createElementVNode(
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
              }),
              createCommentVNode(" Auswahl der Zielreferenz, wenn mehrere passen (#148) "),
              createVNode(unref(Dialog), {
                visible: unref(showIntoDialog),
                "onUpdate:visible": _cache[2] || (_cache[2] = ($event) => isRef(showIntoDialog) ? showIntoDialog.value = $event : null),
                header: unref(intoMode) === "paste" ? "Wohin einfügen?" : "In welche Referenz verschieben?",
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
                  createElementVNode("div", _hoisted_11$1, [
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
                          _cache[44] || (_cache[44] = createElementVNode(
                            "i",
                            { class: "pi pi-sitemap" },
                            null,
                            -1
                            /* CACHED */
                          )),
                          createElementVNode(
                            "span",
                            _hoisted_13$1,
                            toDisplayString(refLabel(r)),
                            1
                            /* TEXT */
                          ),
                          refTypeLabel(r) ? (openBlock(), createElementBlock(
                            "span",
                            _hoisted_14$1,
                            toDisplayString(refTypeLabel(r)),
                            1
                            /* TEXT */
                          )) : createCommentVNode("v-if", true)
                        ], 8, _hoisted_12$1);
                      }),
                      128
                      /* KEYED_FRAGMENT */
                    ))
                  ])
                ]),
                _: 1
                /* STABLE */
              }, 8, ["visible", "header"]),
              createCommentVNode(" New Package Dialog "),
              createVNode(unref(Dialog), {
                visible: unref(showNewPackageDialog),
                "onUpdate:visible": _cache[7] || (_cache[7] = ($event) => isRef(showNewPackageDialog) ? showNewPackageDialog.value = $event : null),
                header: "New Package",
                modal: true,
                style: { width: "400px" }
              }, {
                footer: withCtx(() => [
                  createVNode(unref(Button), {
                    label: "Cancel",
                    severity: "secondary",
                    onClick: _cache[6] || (_cache[6] = ($event) => showNewPackageDialog.value = false)
                  }),
                  createVNode(unref(Button), {
                    label: "Create",
                    onClick: createNewPackage,
                    disabled: !unref(newPackageName) || !unref(newPackageNsURI)
                  }, null, 8, ["disabled"])
                ]),
                default: withCtx(() => [
                  createElementVNode("div", _hoisted_15$1, [
                    createElementVNode("div", _hoisted_16$1, [
                      _cache[45] || (_cache[45] = createElementVNode(
                        "label",
                        { for: "pkgName" },
                        "Name",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(InputText), {
                        id: "pkgName",
                        modelValue: unref(newPackageName),
                        "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => isRef(newPackageName) ? newPackageName.value = $event : null),
                        class: "w-full",
                        placeholder: "MyPackage"
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_17$1, [
                      _cache[46] || (_cache[46] = createElementVNode(
                        "label",
                        { for: "pkgNsURI" },
                        "Namespace URI",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(InputText), {
                        id: "pkgNsURI",
                        modelValue: unref(newPackageNsURI),
                        "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => isRef(newPackageNsURI) ? newPackageNsURI.value = $event : null),
                        class: "w-full",
                        placeholder: "http://example.org/mypackage"
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_18$1, [
                      _cache[47] || (_cache[47] = createElementVNode(
                        "label",
                        { for: "pkgNsPrefix" },
                        "Namespace Prefix",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(InputText), {
                        id: "pkgNsPrefix",
                        modelValue: unref(newPackageNsPrefix),
                        "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => isRef(newPackageNsPrefix) ? newPackageNsPrefix.value = $event : null),
                        class: "w-full",
                        placeholder: "mypackage"
                      }, null, 8, ["modelValue"])
                    ])
                  ])
                ]),
                _: 1
                /* STABLE */
              }, 8, ["visible"]),
              createCommentVNode(" New Class Dialog "),
              createVNode(unref(Dialog), {
                visible: unref(showNewClassDialog),
                "onUpdate:visible": _cache[12] || (_cache[12] = ($event) => isRef(showNewClassDialog) ? showNewClassDialog.value = $event : null),
                header: "New Class",
                modal: true,
                style: { width: "400px" }
              }, {
                footer: withCtx(() => [
                  createVNode(unref(Button), {
                    label: "Cancel",
                    severity: "secondary",
                    onClick: _cache[11] || (_cache[11] = ($event) => showNewClassDialog.value = false)
                  }),
                  createVNode(unref(Button), {
                    label: "Create",
                    onClick: createNewClass,
                    disabled: !unref(newClassName)
                  }, null, 8, ["disabled"])
                ]),
                default: withCtx(() => [
                  createElementVNode("div", _hoisted_19$1, [
                    createElementVNode("div", _hoisted_20$1, [
                      _cache[48] || (_cache[48] = createElementVNode(
                        "label",
                        { for: "className" },
                        "Name",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(InputText), {
                        id: "className",
                        modelValue: unref(newClassName),
                        "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => isRef(newClassName) ? newClassName.value = $event : null),
                        class: "w-full",
                        placeholder: "MyClass"
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_21$1, [
                      createVNode(unref(Checkbox), {
                        modelValue: unref(newClassAbstract),
                        "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => isRef(newClassAbstract) ? newClassAbstract.value = $event : null),
                        inputId: "classAbstract",
                        binary: true
                      }, null, 8, ["modelValue"]),
                      _cache[49] || (_cache[49] = createElementVNode(
                        "label",
                        { for: "classAbstract" },
                        "Abstract",
                        -1
                        /* CACHED */
                      ))
                    ]),
                    createElementVNode("div", _hoisted_22$1, [
                      createVNode(unref(Checkbox), {
                        modelValue: unref(newClassInterface),
                        "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => isRef(newClassInterface) ? newClassInterface.value = $event : null),
                        inputId: "classInterface",
                        binary: true
                      }, null, 8, ["modelValue"]),
                      _cache[50] || (_cache[50] = createElementVNode(
                        "label",
                        { for: "classInterface" },
                        "Interface",
                        -1
                        /* CACHED */
                      ))
                    ])
                  ])
                ]),
                _: 1
                /* STABLE */
              }, 8, ["visible"]),
              createCommentVNode(" New Datatype Dialog "),
              createVNode(unref(Dialog), {
                visible: unref(showNewDataTypeDialog),
                "onUpdate:visible": _cache[16] || (_cache[16] = ($event) => isRef(showNewDataTypeDialog) ? showNewDataTypeDialog.value = $event : null),
                header: "New Datatype",
                modal: true,
                style: { width: "400px" }
              }, {
                footer: withCtx(() => [
                  createVNode(unref(Button), {
                    label: "Cancel",
                    severity: "secondary",
                    onClick: _cache[15] || (_cache[15] = ($event) => showNewDataTypeDialog.value = false)
                  }),
                  createVNode(unref(Button), {
                    label: "Create",
                    onClick: createNewDataType,
                    disabled: !unref(newDataTypeName)
                  }, null, 8, ["disabled"])
                ]),
                default: withCtx(() => [
                  createElementVNode("div", _hoisted_23$1, [
                    createElementVNode("div", _hoisted_24$1, [
                      _cache[51] || (_cache[51] = createElementVNode(
                        "label",
                        { for: "dtName" },
                        "Name",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(InputText), {
                        id: "dtName",
                        modelValue: unref(newDataTypeName),
                        "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => isRef(newDataTypeName) ? newDataTypeName.value = $event : null),
                        class: "w-full",
                        placeholder: "MyType"
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_25$1, [
                      _cache[52] || (_cache[52] = createElementVNode(
                        "label",
                        { for: "dtInstance" },
                        "Instance Class Name (optional)",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(InputText), {
                        id: "dtInstance",
                        modelValue: unref(newDataTypeInstanceClass),
                        "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => isRef(newDataTypeInstanceClass) ? newDataTypeInstanceClass.value = $event : null),
                        class: "w-full",
                        placeholder: "java.lang.String"
                      }, null, 8, ["modelValue"])
                    ])
                  ])
                ]),
                _: 1
                /* STABLE */
              }, 8, ["visible"]),
              createCommentVNode(" New Enum Dialog "),
              createVNode(unref(Dialog), {
                visible: unref(showNewEnumDialog),
                "onUpdate:visible": _cache[19] || (_cache[19] = ($event) => isRef(showNewEnumDialog) ? showNewEnumDialog.value = $event : null),
                header: "New Enum",
                modal: true,
                style: { width: "400px" }
              }, {
                footer: withCtx(() => [
                  createVNode(unref(Button), {
                    label: "Cancel",
                    severity: "secondary",
                    onClick: _cache[18] || (_cache[18] = ($event) => showNewEnumDialog.value = false)
                  }),
                  createVNode(unref(Button), {
                    label: "Create",
                    onClick: createNewEnum,
                    disabled: !unref(newEnumName)
                  }, null, 8, ["disabled"])
                ]),
                default: withCtx(() => [
                  createElementVNode("div", _hoisted_26$1, [
                    createElementVNode("div", _hoisted_27$1, [
                      _cache[53] || (_cache[53] = createElementVNode(
                        "label",
                        { for: "enumName" },
                        "Name",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(InputText), {
                        id: "enumName",
                        modelValue: unref(newEnumName),
                        "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => isRef(newEnumName) ? newEnumName.value = $event : null),
                        class: "w-full",
                        placeholder: "MyEnum"
                      }, null, 8, ["modelValue"])
                    ])
                  ])
                ]),
                _: 1
                /* STABLE */
              }, 8, ["visible"]),
              createCommentVNode(" New Attribute Dialog "),
              createVNode(unref(Dialog), {
                visible: unref(showNewAttributeDialog),
                "onUpdate:visible": _cache[23] || (_cache[23] = ($event) => isRef(showNewAttributeDialog) ? showNewAttributeDialog.value = $event : null),
                header: "New Attribute",
                modal: true,
                style: { width: "400px" }
              }, {
                footer: withCtx(() => [
                  createVNode(unref(Button), {
                    label: "Cancel",
                    severity: "secondary",
                    onClick: _cache[22] || (_cache[22] = ($event) => showNewAttributeDialog.value = false)
                  }),
                  createVNode(unref(Button), {
                    label: "Create",
                    onClick: createNewAttribute,
                    disabled: !unref(newAttributeName) || !unref(newAttributeType)
                  }, null, 8, ["disabled"])
                ]),
                default: withCtx(() => [
                  createElementVNode("div", _hoisted_28$1, [
                    createElementVNode("div", _hoisted_29$1, [
                      _cache[54] || (_cache[54] = createElementVNode(
                        "label",
                        { for: "attrName" },
                        "Name",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(InputText), {
                        id: "attrName",
                        modelValue: unref(newAttributeName),
                        "onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => isRef(newAttributeName) ? newAttributeName.value = $event : null),
                        class: "w-full",
                        placeholder: "myAttribute"
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_30$1, [
                      _cache[55] || (_cache[55] = createElementVNode(
                        "label",
                        { for: "attrType" },
                        "Type",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(Select), {
                        id: "attrType",
                        modelValue: unref(newAttributeType),
                        "onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => isRef(newAttributeType) ? newAttributeType.value = $event : null),
                        options: unref(availableDataTypes),
                        optionLabel: "getName",
                        placeholder: "Select type",
                        class: "w-full"
                      }, {
                        value: withCtx((slotProps) => [
                          slotProps.value ? (openBlock(), createElementBlock(
                            "span",
                            _hoisted_31$1,
                            toDisplayString(slotProps.value.getName()),
                            1
                            /* TEXT */
                          )) : (openBlock(), createElementBlock(
                            "span",
                            _hoisted_32$1,
                            toDisplayString(slotProps.placeholder),
                            1
                            /* TEXT */
                          ))
                        ]),
                        option: withCtx((slotProps) => [
                          createTextVNode(
                            toDisplayString(slotProps.option.getName()),
                            1
                            /* TEXT */
                          )
                        ]),
                        _: 1
                        /* STABLE */
                      }, 8, ["modelValue", "options"])
                    ])
                  ])
                ]),
                _: 1
                /* STABLE */
              }, 8, ["visible"]),
              createCommentVNode(" New Reference Dialog "),
              createVNode(unref(Dialog), {
                visible: unref(showNewReferenceDialog),
                "onUpdate:visible": _cache[28] || (_cache[28] = ($event) => isRef(showNewReferenceDialog) ? showNewReferenceDialog.value = $event : null),
                header: "New Reference",
                modal: true,
                style: { width: "400px" }
              }, {
                footer: withCtx(() => [
                  createVNode(unref(Button), {
                    label: "Cancel",
                    severity: "secondary",
                    onClick: _cache[27] || (_cache[27] = ($event) => showNewReferenceDialog.value = false)
                  }),
                  createVNode(unref(Button), {
                    label: "Create",
                    onClick: createNewReference,
                    disabled: !unref(newReferenceName) || !unref(newReferenceTargetType)
                  }, null, 8, ["disabled"])
                ]),
                default: withCtx(() => [
                  createElementVNode("div", _hoisted_33$1, [
                    createElementVNode("div", _hoisted_34$1, [
                      _cache[56] || (_cache[56] = createElementVNode(
                        "label",
                        { for: "refName" },
                        "Name",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(InputText), {
                        id: "refName",
                        modelValue: unref(newReferenceName),
                        "onUpdate:modelValue": _cache[24] || (_cache[24] = ($event) => isRef(newReferenceName) ? newReferenceName.value = $event : null),
                        class: "w-full",
                        placeholder: "myReference"
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_35$1, [
                      _cache[57] || (_cache[57] = createElementVNode(
                        "label",
                        { for: "refTargetType" },
                        "Target Type",
                        -1
                        /* CACHED */
                      )),
                      createElementVNode("div", _hoisted_36$1, [
                        createElementVNode(
                          "span",
                          {
                            class: normalizeClass(["target-type-value", { placeholder: !unref(newReferenceTargetType) }])
                          },
                          toDisplayString(unref(newReferenceTargetType) ? unref(newReferenceTargetType).getName() : "No class selected"),
                          3
                          /* TEXT, CLASS */
                        ),
                        createVNode(unref(Button), {
                          label: "Select…",
                          size: "small",
                          severity: "secondary",
                          onClick: _cache[25] || (_cache[25] = ($event) => showReferenceClassPicker.value = true)
                        })
                      ])
                    ]),
                    createElementVNode("div", _hoisted_37$1, [
                      createVNode(unref(Checkbox), {
                        modelValue: unref(newReferenceContainment),
                        "onUpdate:modelValue": _cache[26] || (_cache[26] = ($event) => isRef(newReferenceContainment) ? newReferenceContainment.value = $event : null),
                        inputId: "refContainment",
                        binary: true
                      }, null, 8, ["modelValue"]),
                      _cache[58] || (_cache[58] = createElementVNode(
                        "label",
                        { for: "refContainment" },
                        "Containment",
                        -1
                        /* CACHED */
                      ))
                    ])
                  ])
                ]),
                _: 1
                /* STABLE */
              }, 8, ["visible"]),
              createCommentVNode(" Target class picker for the New Reference dialog (shared component via TSM service) "),
              unref(ClassPickerDialog) ? (openBlock(), createBlock(resolveDynamicComponent(unref(ClassPickerDialog)), {
                key: 2,
                visible: unref(showReferenceClassPicker),
                "onUpdate:visible": _cache[29] || (_cache[29] = ($event) => isRef(showReferenceClassPicker) ? showReferenceClassPicker.value = $event : null),
                header: "Select Target Class",
                "source-packages": unref(metamodelerRootPackages),
                "include-ecore-classes": true,
                onSelect: handleReferenceTargetSelect
              }, null, 40, ["visible", "source-packages"])) : createCommentVNode("v-if", true),
              createCommentVNode(" New Enum Literal Dialog "),
              createVNode(unref(Dialog), {
                visible: unref(showNewLiteralDialog),
                "onUpdate:visible": _cache[33] || (_cache[33] = ($event) => isRef(showNewLiteralDialog) ? showNewLiteralDialog.value = $event : null),
                header: "New Enum Literal",
                modal: true,
                style: { width: "400px" }
              }, {
                footer: withCtx(() => [
                  createVNode(unref(Button), {
                    label: "Cancel",
                    severity: "secondary",
                    onClick: _cache[32] || (_cache[32] = ($event) => {
                      showNewLiteralDialog.value = false;
                      unref(metamodeler).clearPendingLiteralDialog();
                    })
                  }),
                  createVNode(unref(Button), {
                    label: "Create",
                    onClick: createNewLiteral,
                    disabled: !unref(newLiteralName)
                  }, null, 8, ["disabled"])
                ]),
                default: withCtx(() => [
                  createElementVNode("div", _hoisted_38$1, [
                    createElementVNode("div", _hoisted_39$1, [
                      _cache[59] || (_cache[59] = createElementVNode(
                        "label",
                        { for: "litName" },
                        "Name",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(InputText), {
                        id: "litName",
                        modelValue: unref(newLiteralName),
                        "onUpdate:modelValue": _cache[30] || (_cache[30] = ($event) => isRef(newLiteralName) ? newLiteralName.value = $event : null),
                        class: "w-full",
                        placeholder: "MY_LITERAL"
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_40$1, [
                      _cache[60] || (_cache[60] = createElementVNode(
                        "label",
                        { for: "litValue" },
                        "Value",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(InputText), {
                        id: "litValue",
                        "model-value": String(unref(newLiteralValue)),
                        "onUpdate:modelValue": _cache[31] || (_cache[31] = (v) => newLiteralValue.value = parseInt(v) || 0),
                        class: "w-full",
                        type: "number"
                      }, null, 8, ["model-value"])
                    ])
                  ])
                ]),
                _: 1
                /* STABLE */
              }, 8, ["visible"]),
              createCommentVNode(" Constraint Dialog (Add / Edit) "),
              createVNode(unref(Dialog), {
                visible: unref(showConstraintDialog),
                "onUpdate:visible": _cache[40] || (_cache[40] = ($event) => isRef(showConstraintDialog) ? showConstraintDialog.value = $event : null),
                header: unref(constraintOldName) ? "Edit Constraint" : "New Constraint",
                modal: true,
                style: { width: "480px" }
              }, {
                footer: withCtx(() => [
                  createVNode(unref(Button), {
                    label: "Cancel",
                    severity: "secondary",
                    onClick: _cache[39] || (_cache[39] = ($event) => showConstraintDialog.value = false)
                  }),
                  createVNode(unref(Button), {
                    label: "Save",
                    onClick: saveConstraint,
                    disabled: !unref(constraintName) || !unref(constraintExpression)
                  }, null, 8, ["disabled"])
                ]),
                default: withCtx(() => [
                  createElementVNode("div", _hoisted_41$1, [
                    createElementVNode("div", _hoisted_42$1, [
                      _cache[61] || (_cache[61] = createElementVNode(
                        "label",
                        { for: "cName" },
                        "Name",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(InputText), {
                        id: "cName",
                        modelValue: unref(constraintName),
                        "onUpdate:modelValue": _cache[34] || (_cache[34] = ($event) => isRef(constraintName) ? constraintName.value = $event : null),
                        class: "w-full",
                        placeholder: "myConstraint"
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_43$1, [
                      _cache[62] || (_cache[62] = createElementVNode(
                        "label",
                        { for: "cExpr" },
                        "OCL Expression",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(Textarea), {
                        id: "cExpr",
                        modelValue: unref(constraintExpression),
                        "onUpdate:modelValue": _cache[35] || (_cache[35] = ($event) => isRef(constraintExpression) ? constraintExpression.value = $event : null),
                        class: "w-full",
                        rows: "3",
                        autoResize: "",
                        placeholder: "self.name.size() > 0"
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_44$1, [
                      _cache[63] || (_cache[63] = createElementVNode(
                        "label",
                        { for: "cSeverity" },
                        "Severity",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(Select), {
                        id: "cSeverity",
                        modelValue: unref(constraintSeverity),
                        "onUpdate:modelValue": _cache[36] || (_cache[36] = ($event) => isRef(constraintSeverity) ? constraintSeverity.value = $event : null),
                        options: CONSTRAINT_SEVERITIES,
                        class: "w-full"
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_45$1, [
                      _cache[64] || (_cache[64] = createElementVNode(
                        "label",
                        { for: "cRole" },
                        "Role",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(Select), {
                        id: "cRole",
                        modelValue: unref(constraintRole),
                        "onUpdate:modelValue": _cache[37] || (_cache[37] = ($event) => isRef(constraintRole) ? constraintRole.value = $event : null),
                        options: CONSTRAINT_ROLES,
                        class: "w-full"
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_46$1, [
                      _cache[65] || (_cache[65] = createElementVNode(
                        "label",
                        { for: "cDesc" },
                        "Description",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(Textarea), {
                        id: "cDesc",
                        modelValue: unref(constraintDescription),
                        "onUpdate:modelValue": _cache[38] || (_cache[38] = ($event) => isRef(constraintDescription) ? constraintDescription.value = $event : null),
                        class: "w-full",
                        rows: "2",
                        autoResize: "",
                        placeholder: "(optional)"
                      }, null, 8, ["modelValue"])
                    ])
                  ])
                ]),
                _: 1
                /* STABLE */
              }, 8, ["visible", "header"])
            ],
            32
            /* NEED_HYDRATION */
          )
        ],
        2112
        /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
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

const MetamodelerTree = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-5286d295"]]);

const _hoisted_1$2 = {
  key: 1,
  class: "missing"
};
const _hoisted_2$2 = {
  key: 1,
  class: "missing"
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "MetamodelEditorTab",
  props: {
    tabId: {}
  },
  setup(__props) {
    const props = __props;
    const tsm = inject("tsm");
    const metamodeler = metamodelerFuerTab(props.tabId);
    const EDITOR_CONTEXT_KEY = /* @__PURE__ */ Symbol.for("gene:editorContext");
    const ctx = tsm?.getService("gene.editor.context")?.createMetamodelContext?.(metamodeler) ?? null;
    if (ctx) provide(EDITOR_CONTEXT_KEY, ctx);
    const TabLayout = tsm?.getService("ui.layout.components")?.EditorTabLayout ?? null;
    const PropertiesPanel = tsm?.getService("ui.properties-panel.components")?.PropertiesPanel ?? null;
    const ModelBrowser = tsm?.getService("ui.model-browser.components")?.ModelBrowser ?? null;
    return (_ctx, _cache) => {
      return unref(TabLayout) ? (openBlock(), createBlock(
        resolveDynamicComponent(unref(TabLayout)),
        {
          key: 0,
          "view-id": "metamodel",
          "left-title": "Metamodell",
          "left-icon": "pi pi-sitemap",
          "left-dock": "primary-bottom",
          "right-title": "Ecore-Typen",
          "right-icon": "pi pi-box",
          "right-dock": "secondary"
        },
        createSlots({
          left: withCtx(() => [
            createVNode(MetamodelerTree, { metamodeler: unref(metamodeler) }, null, 8, ["metamodeler"])
          ]),
          center: withCtx(() => [
            unref(PropertiesPanel) && unref(ctx) ? (openBlock(), createBlock(resolveDynamicComponent(unref(PropertiesPanel)), {
              key: 0,
              context: unref(ctx)
            }, null, 8, ["context"])) : (openBlock(), createElementBlock("div", _hoisted_1$2, "Eigenschaften nicht verfügbar"))
          ]),
          _: 2
          /* DYNAMIC */
        }, [
          unref(ModelBrowser) && unref(ctx) ? {
            name: "right",
            fn: withCtx(() => [
              (openBlock(), createBlock(resolveDynamicComponent(unref(ModelBrowser)), { context: unref(ctx) }, null, 8, ["context"]))
            ]),
            key: "0"
          } : void 0
        ]),
        1024
        /* DYNAMIC_SLOTS */
      )) : (openBlock(), createElementBlock("div", _hoisted_2$2, "Layout nicht verfügbar"));
    };
  }
});

const MetamodelEditorTab = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-591007f5"]]);

const _hoisted_1$1 = { class: "metamodeler-editor" };
const _hoisted_2$1 = { class: "editor-header" };
const _hoisted_3$1 = {
  key: 0,
  class: "dirty-indicator"
};
const _hoisted_4$1 = {
  key: 0,
  class: "empty-state"
};
const _hoisted_5$1 = { class: "editor-content" };
const _hoisted_6$1 = { class: "editor-section" };
const _hoisted_7$1 = { class: "field" };
const _hoisted_8$1 = { class: "field" };
const _hoisted_9 = { class: "field" };
const _hoisted_10 = { class: "editor-content" };
const _hoisted_11 = { class: "editor-section" };
const _hoisted_12 = { class: "field" };
const _hoisted_13 = { class: "field-checkbox" };
const _hoisted_14 = { class: "field-checkbox" };
const _hoisted_15 = { class: "field" };
const _hoisted_16 = { class: "hint" };
const _hoisted_17 = { class: "editor-actions" };
const _hoisted_18 = { class: "editor-content" };
const _hoisted_19 = { class: "editor-section" };
const _hoisted_20 = { class: "field" };
const _hoisted_21 = { class: "field" };
const _hoisted_22 = { class: "field-row" };
const _hoisted_23 = { class: "field" };
const _hoisted_24 = { class: "field" };
const _hoisted_25 = { class: "field-checkbox" };
const _hoisted_26 = { class: "editor-actions" };
const _hoisted_27 = { class: "editor-content" };
const _hoisted_28 = { class: "editor-section" };
const _hoisted_29 = { class: "field" };
const _hoisted_30 = { class: "field" };
const _hoisted_31 = { class: "field-row" };
const _hoisted_32 = { class: "field" };
const _hoisted_33 = { class: "field" };
const _hoisted_34 = { class: "field-checkbox" };
const _hoisted_35 = { class: "editor-actions" };
const _hoisted_36 = { class: "editor-content" };
const _hoisted_37 = { class: "editor-section" };
const _hoisted_38 = { class: "field" };
const _hoisted_39 = { class: "field" };
const _hoisted_40 = { class: "hint" };
const _hoisted_41 = { class: "editor-actions" };
const _hoisted_42 = { class: "editor-content" };
const _hoisted_43 = { class: "editor-section" };
const _hoisted_44 = { class: "field" };
const _hoisted_45 = { class: "field" };
const _hoisted_46 = { class: "field" };
const _hoisted_47 = { class: "editor-actions" };
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "MetamodelerEditor",
  setup(__props) {
    const metamodeler = useSharedMetamodeler();
    const elementType = computed(() => {
      const el = metamodeler.selectedElement.value;
      if (!el) return "none";
      if ("getNsURI" in el && "getEClassifiers" in el) return "package";
      if ("isAbstract" in el && "isInterface" in el && "getEAttributes" in el) return "class";
      if ("getEEnum" in el && typeof el.getEEnum === "function") return "literal";
      if ("getELiterals" in el && typeof el.getELiterals === "function") return "enum";
      if ("getEAttributeType" in el) return "attribute";
      if ("getEReferenceType" in el && "isContainment" in el) return "reference";
      try {
        const eClassName = el.eClass?.()?.getName?.();
        if (eClassName === "EEnum") return "enum";
        if (eClassName === "EEnumLiteral") return "literal";
      } catch {
      }
      return "none";
    });
    const pkgName = ref("");
    const pkgNsURI = ref("");
    const pkgNsPrefix = ref("");
    const className = ref("");
    const classAbstract = ref(false);
    const classInterface = ref(false);
    const attrName = ref("");
    const attrType = ref("");
    const attrLowerBound = ref(0);
    const attrUpperBound = ref(1);
    const attrDerived = ref(false);
    const refName = ref("");
    const refType = ref("");
    const refLowerBound = ref(0);
    const refUpperBound = ref(1);
    const refContainment = ref(false);
    const enumName = ref("");
    const litName = ref("");
    const litValue = ref(0);
    const litLiteral = ref("");
    const dataTypes = [
      { label: "EString", value: "EString" },
      { label: "EInt", value: "EInt" },
      { label: "EBoolean", value: "EBoolean" },
      { label: "EDouble", value: "EDouble" },
      { label: "EFloat", value: "EFloat" },
      { label: "ELong", value: "ELong" },
      { label: "EDate", value: "EDate" },
      { label: "EBigDecimal", value: "EBigDecimal" },
      { label: "EBigInteger", value: "EBigInteger" }
    ];
    watch(() => metamodeler.selectedElement.value, (el) => {
      if (!el) return;
      if (elementType.value === "package") {
        const pkg = el;
        pkgName.value = pkg.getName() || "";
        pkgNsURI.value = pkg.getNsURI() || "";
        pkgNsPrefix.value = pkg.getNsPrefix() || "";
      } else if (elementType.value === "class") {
        const eClass = el;
        className.value = eClass.getName() || "";
        classAbstract.value = eClass.isAbstract();
        classInterface.value = eClass.isInterface();
      } else if (elementType.value === "attribute") {
        const attr = el;
        attrName.value = attr.getName() || "";
        attrType.value = attr.getEAttributeType()?.getName() || "EString";
        attrLowerBound.value = attr.getLowerBound();
        attrUpperBound.value = attr.getUpperBound();
        attrDerived.value = attr.isDerived();
      } else if (elementType.value === "reference") {
        const ref2 = el;
        refName.value = ref2.getName() || "";
        try {
          refType.value = ref2.getEReferenceType()?.getName() || "";
        } catch {
          refType.value = "";
        }
        refLowerBound.value = ref2.getLowerBound();
        refUpperBound.value = ref2.getUpperBound();
        refContainment.value = ref2.isContainment();
      } else if (elementType.value === "enum") {
        const eEnum = el;
        enumName.value = eEnum.getName?.() || "";
      } else if (elementType.value === "literal") {
        const lit = el;
        litName.value = lit.getName() || "";
        litValue.value = lit.getValue();
        litLiteral.value = lit.getLiteral() || "";
      }
    }, { immediate: true });
    function savePackage() {
      const pkg = metamodeler.selectedElement.value;
      if (!pkg) return;
      pkg.setName(pkgName.value);
      pkg.setNsURI(pkgNsURI.value);
      pkg.setNsPrefix(pkgNsPrefix.value);
      metamodeler.dirty.value = true;
    }
    function saveClass() {
      const eClass = metamodeler.selectedElement.value;
      if (!eClass) return;
      metamodeler.updateClass(eClass, {
        name: className.value,
        isAbstract: classAbstract.value,
        isInterface: classInterface.value
      });
    }
    function saveAttribute() {
      const attr = metamodeler.selectedElement.value;
      if (!attr) return;
      metamodeler.updateAttribute(attr, {
        name: attrName.value,
        lowerBound: attrLowerBound.value,
        upperBound: attrUpperBound.value
      });
    }
    function saveReference() {
      const ref2 = metamodeler.selectedElement.value;
      if (!ref2) return;
      metamodeler.updateReference(ref2, {
        name: refName.value,
        lowerBound: refLowerBound.value,
        upperBound: refUpperBound.value,
        isContainment: refContainment.value
      });
    }
    function saveEnum() {
      const eEnum = metamodeler.selectedElement.value;
      if (!eEnum) return;
      eEnum.setName?.(enumName.value);
      metamodeler.dirty.value = true;
      metamodeler.triggerUpdate();
    }
    function saveLiteral() {
      const lit = metamodeler.selectedElement.value;
      if (!lit) return;
      lit.setName(litName.value);
      lit.setValue(litValue.value);
      lit.setLiteral(litLiteral.value);
      metamodeler.dirty.value = true;
      metamodeler.triggerUpdate();
    }
    function deleteElement() {
      const el = metamodeler.selectedElement.value;
      if (el) {
        metamodeler.deleteElement(el);
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createCommentVNode(" Header "),
        createElementVNode("div", _hoisted_2$1, [
          _cache[20] || (_cache[20] = createElementVNode(
            "span",
            { class: "header-title" },
            "Properties",
            -1
            /* CACHED */
          )),
          unref(metamodeler).dirty.value ? (openBlock(), createElementBlock("span", _hoisted_3$1, "*")) : createCommentVNode("v-if", true)
        ]),
        createCommentVNode(" No selection "),
        unref(elementType) === "none" ? (openBlock(), createElementBlock("div", _hoisted_4$1, [..._cache[21] || (_cache[21] = [
          createElementVNode(
            "i",
            { class: "pi pi-info-circle" },
            null,
            -1
            /* CACHED */
          ),
          createElementVNode(
            "p",
            null,
            "Select an element to edit its properties",
            -1
            /* CACHED */
          )
        ])])) : unref(elementType) === "package" ? (openBlock(), createElementBlock(
          Fragment,
          { key: 1 },
          [
            createCommentVNode(" Package Editor "),
            createElementVNode("div", _hoisted_5$1, [
              createElementVNode("div", _hoisted_6$1, [
                _cache[25] || (_cache[25] = createElementVNode(
                  "h3",
                  null,
                  "EPackage",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_7$1, [
                  _cache[22] || (_cache[22] = createElementVNode(
                    "label",
                    { for: "pkgName" },
                    "Name",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    id: "pkgName",
                    modelValue: unref(pkgName),
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(pkgName) ? pkgName.value = $event : null),
                    class: "w-full",
                    onChange: savePackage
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_8$1, [
                  _cache[23] || (_cache[23] = createElementVNode(
                    "label",
                    { for: "pkgNsURI" },
                    "Namespace URI",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    id: "pkgNsURI",
                    modelValue: unref(pkgNsURI),
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(pkgNsURI) ? pkgNsURI.value = $event : null),
                    class: "w-full",
                    onChange: savePackage
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_9, [
                  _cache[24] || (_cache[24] = createElementVNode(
                    "label",
                    { for: "pkgNsPrefix" },
                    "Namespace Prefix",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    id: "pkgNsPrefix",
                    modelValue: unref(pkgNsPrefix),
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => isRef(pkgNsPrefix) ? pkgNsPrefix.value = $event : null),
                    class: "w-full",
                    onChange: savePackage
                  }, null, 8, ["modelValue"])
                ])
              ])
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : unref(elementType) === "class" ? (openBlock(), createElementBlock(
          Fragment,
          { key: 2 },
          [
            createCommentVNode(" Class Editor "),
            createElementVNode("div", _hoisted_10, [
              createElementVNode("div", _hoisted_11, [
                _cache[30] || (_cache[30] = createElementVNode(
                  "h3",
                  null,
                  "EClass",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_12, [
                  _cache[26] || (_cache[26] = createElementVNode(
                    "label",
                    { for: "className" },
                    "Name",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    id: "className",
                    modelValue: unref(className),
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => isRef(className) ? className.value = $event : null),
                    class: "w-full",
                    onChange: saveClass
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_13, [
                  createVNode(unref(Checkbox), {
                    modelValue: unref(classAbstract),
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => isRef(classAbstract) ? classAbstract.value = $event : null),
                    inputId: "classAbstract",
                    binary: true,
                    onChange: saveClass
                  }, null, 8, ["modelValue"]),
                  _cache[27] || (_cache[27] = createElementVNode(
                    "label",
                    { for: "classAbstract" },
                    "Abstract",
                    -1
                    /* CACHED */
                  ))
                ]),
                createElementVNode("div", _hoisted_14, [
                  createVNode(unref(Checkbox), {
                    modelValue: unref(classInterface),
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => isRef(classInterface) ? classInterface.value = $event : null),
                    inputId: "classInterface",
                    binary: true,
                    onChange: saveClass
                  }, null, 8, ["modelValue"]),
                  _cache[28] || (_cache[28] = createElementVNode(
                    "label",
                    { for: "classInterface" },
                    "Interface",
                    -1
                    /* CACHED */
                  ))
                ]),
                createElementVNode("div", _hoisted_15, [
                  _cache[29] || (_cache[29] = createElementVNode(
                    "label",
                    null,
                    "Super Types",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "p",
                    _hoisted_16,
                    toDisplayString(unref(metamodeler).selectedElement.value?.getESuperTypes?.()?.map((st) => st.getName()).join(", ") || "None"),
                    1
                    /* TEXT */
                  )
                ])
              ]),
              createElementVNode("div", _hoisted_17, [
                createVNode(unref(Button), {
                  label: "Delete Class",
                  icon: "pi pi-trash",
                  severity: "danger",
                  size: "small",
                  onClick: deleteElement
                })
              ])
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : unref(elementType) === "attribute" ? (openBlock(), createElementBlock(
          Fragment,
          { key: 3 },
          [
            createCommentVNode(" Attribute Editor "),
            createElementVNode("div", _hoisted_18, [
              createElementVNode("div", _hoisted_19, [
                _cache[36] || (_cache[36] = createElementVNode(
                  "h3",
                  null,
                  "EAttribute",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_20, [
                  _cache[31] || (_cache[31] = createElementVNode(
                    "label",
                    { for: "attrName" },
                    "Name",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    id: "attrName",
                    modelValue: unref(attrName),
                    "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => isRef(attrName) ? attrName.value = $event : null),
                    class: "w-full",
                    onChange: saveAttribute
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_21, [
                  _cache[32] || (_cache[32] = createElementVNode(
                    "label",
                    { for: "attrType" },
                    "Type",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(Dropdown), {
                    id: "attrType",
                    modelValue: unref(attrType),
                    "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => isRef(attrType) ? attrType.value = $event : null),
                    options: dataTypes,
                    optionLabel: "label",
                    optionValue: "value",
                    class: "w-full",
                    placeholder: "Select type"
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_22, [
                  createElementVNode("div", _hoisted_23, [
                    _cache[33] || (_cache[33] = createElementVNode(
                      "label",
                      { for: "attrLower" },
                      "Lower Bound",
                      -1
                      /* CACHED */
                    )),
                    createVNode(unref(InputNumber), {
                      id: "attrLower",
                      modelValue: unref(attrLowerBound),
                      "onUpdate:modelValue": [
                        _cache[8] || (_cache[8] = ($event) => isRef(attrLowerBound) ? attrLowerBound.value = $event : null),
                        saveAttribute
                      ],
                      min: 0,
                      class: "w-full"
                    }, null, 8, ["modelValue"])
                  ]),
                  createElementVNode("div", _hoisted_24, [
                    _cache[34] || (_cache[34] = createElementVNode(
                      "label",
                      { for: "attrUpper" },
                      "Upper Bound",
                      -1
                      /* CACHED */
                    )),
                    createVNode(unref(InputNumber), {
                      id: "attrUpper",
                      modelValue: unref(attrUpperBound),
                      "onUpdate:modelValue": [
                        _cache[9] || (_cache[9] = ($event) => isRef(attrUpperBound) ? attrUpperBound.value = $event : null),
                        saveAttribute
                      ],
                      min: -1,
                      class: "w-full"
                    }, null, 8, ["modelValue"])
                  ])
                ]),
                createElementVNode("div", _hoisted_25, [
                  createVNode(unref(Checkbox), {
                    modelValue: unref(attrDerived),
                    "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => isRef(attrDerived) ? attrDerived.value = $event : null),
                    inputId: "attrDerived",
                    binary: true
                  }, null, 8, ["modelValue"]),
                  _cache[35] || (_cache[35] = createElementVNode(
                    "label",
                    { for: "attrDerived" },
                    "Derived",
                    -1
                    /* CACHED */
                  ))
                ])
              ]),
              createElementVNode("div", _hoisted_26, [
                createVNode(unref(Button), {
                  label: "Delete Attribute",
                  icon: "pi pi-trash",
                  severity: "danger",
                  size: "small",
                  onClick: deleteElement
                })
              ])
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : unref(elementType) === "reference" ? (openBlock(), createElementBlock(
          Fragment,
          { key: 4 },
          [
            createCommentVNode(" Reference Editor "),
            createElementVNode("div", _hoisted_27, [
              createElementVNode("div", _hoisted_28, [
                _cache[43] || (_cache[43] = createElementVNode(
                  "h3",
                  null,
                  "EReference",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_29, [
                  _cache[37] || (_cache[37] = createElementVNode(
                    "label",
                    { for: "refName" },
                    "Name",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    id: "refName",
                    modelValue: unref(refName),
                    "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => isRef(refName) ? refName.value = $event : null),
                    class: "w-full",
                    onChange: saveReference
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_30, [
                  _cache[38] || (_cache[38] = createElementVNode(
                    "label",
                    { for: "refType" },
                    "Target Type",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    id: "refType",
                    modelValue: unref(refType),
                    "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => isRef(refType) ? refType.value = $event : null),
                    class: "w-full",
                    disabled: ""
                  }, null, 8, ["modelValue"]),
                  _cache[39] || (_cache[39] = createElementVNode(
                    "p",
                    { class: "hint" },
                    "Set via context menu on the tree",
                    -1
                    /* CACHED */
                  ))
                ]),
                createElementVNode("div", _hoisted_31, [
                  createElementVNode("div", _hoisted_32, [
                    _cache[40] || (_cache[40] = createElementVNode(
                      "label",
                      { for: "refLower" },
                      "Lower Bound",
                      -1
                      /* CACHED */
                    )),
                    createVNode(unref(InputNumber), {
                      id: "refLower",
                      modelValue: unref(refLowerBound),
                      "onUpdate:modelValue": [
                        _cache[13] || (_cache[13] = ($event) => isRef(refLowerBound) ? refLowerBound.value = $event : null),
                        saveReference
                      ],
                      min: 0,
                      class: "w-full"
                    }, null, 8, ["modelValue"])
                  ]),
                  createElementVNode("div", _hoisted_33, [
                    _cache[41] || (_cache[41] = createElementVNode(
                      "label",
                      { for: "refUpper" },
                      "Upper Bound",
                      -1
                      /* CACHED */
                    )),
                    createVNode(unref(InputNumber), {
                      id: "refUpper",
                      modelValue: unref(refUpperBound),
                      "onUpdate:modelValue": [
                        _cache[14] || (_cache[14] = ($event) => isRef(refUpperBound) ? refUpperBound.value = $event : null),
                        saveReference
                      ],
                      min: -1,
                      class: "w-full"
                    }, null, 8, ["modelValue"])
                  ])
                ]),
                createElementVNode("div", _hoisted_34, [
                  createVNode(unref(Checkbox), {
                    modelValue: unref(refContainment),
                    "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => isRef(refContainment) ? refContainment.value = $event : null),
                    inputId: "refContainment",
                    binary: true,
                    onChange: saveReference
                  }, null, 8, ["modelValue"]),
                  _cache[42] || (_cache[42] = createElementVNode(
                    "label",
                    { for: "refContainment" },
                    "Containment",
                    -1
                    /* CACHED */
                  ))
                ])
              ]),
              createElementVNode("div", _hoisted_35, [
                createVNode(unref(Button), {
                  label: "Delete Reference",
                  icon: "pi pi-trash",
                  severity: "danger",
                  size: "small",
                  onClick: deleteElement
                })
              ])
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : unref(elementType) === "enum" ? (openBlock(), createElementBlock(
          Fragment,
          { key: 5 },
          [
            createCommentVNode(" Enum Editor "),
            createElementVNode("div", _hoisted_36, [
              createElementVNode("div", _hoisted_37, [
                _cache[47] || (_cache[47] = createElementVNode(
                  "h3",
                  null,
                  "EEnum",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_38, [
                  _cache[44] || (_cache[44] = createElementVNode(
                    "label",
                    { for: "enumName" },
                    "Name",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    id: "enumName",
                    modelValue: unref(enumName),
                    "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => isRef(enumName) ? enumName.value = $event : null),
                    class: "w-full",
                    onChange: saveEnum
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_39, [
                  _cache[45] || (_cache[45] = createElementVNode(
                    "label",
                    null,
                    "Literals",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "p",
                    _hoisted_40,
                    toDisplayString((unref(metamodeler).selectedElement.value?.getELiterals?.() || []).map((l) => l.getName?.() || "?").join(", ") || "None"),
                    1
                    /* TEXT */
                  ),
                  _cache[46] || (_cache[46] = createElementVNode(
                    "p",
                    { class: "hint" },
                    "Right-click on the enum in the tree to add literals.",
                    -1
                    /* CACHED */
                  ))
                ])
              ]),
              createElementVNode("div", _hoisted_41, [
                createVNode(unref(Button), {
                  label: "Delete Enum",
                  icon: "pi pi-trash",
                  severity: "danger",
                  size: "small",
                  onClick: deleteElement
                })
              ])
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : unref(elementType) === "literal" ? (openBlock(), createElementBlock(
          Fragment,
          { key: 6 },
          [
            createCommentVNode(" Enum Literal Editor "),
            createElementVNode("div", _hoisted_42, [
              createElementVNode("div", _hoisted_43, [
                _cache[51] || (_cache[51] = createElementVNode(
                  "h3",
                  null,
                  "EEnumLiteral",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_44, [
                  _cache[48] || (_cache[48] = createElementVNode(
                    "label",
                    { for: "litName" },
                    "Name",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    id: "litName",
                    modelValue: unref(litName),
                    "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => isRef(litName) ? litName.value = $event : null),
                    class: "w-full",
                    onChange: saveLiteral
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_45, [
                  _cache[49] || (_cache[49] = createElementVNode(
                    "label",
                    { for: "litValue" },
                    "Value",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputNumber), {
                    id: "litValue",
                    modelValue: unref(litValue),
                    "onUpdate:modelValue": [
                      _cache[18] || (_cache[18] = ($event) => isRef(litValue) ? litValue.value = $event : null),
                      saveLiteral
                    ],
                    class: "w-full"
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_46, [
                  _cache[50] || (_cache[50] = createElementVNode(
                    "label",
                    { for: "litLiteral" },
                    "Literal",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    id: "litLiteral",
                    modelValue: unref(litLiteral),
                    "onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => isRef(litLiteral) ? litLiteral.value = $event : null),
                    class: "w-full",
                    onChange: saveLiteral
                  }, null, 8, ["modelValue"])
                ])
              ]),
              createElementVNode("div", _hoisted_47, [
                createVNode(unref(Button), {
                  label: "Delete Literal",
                  icon: "pi pi-trash",
                  severity: "danger",
                  size: "small",
                  onClick: deleteElement
                })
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

const MetamodelerEditor = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-bbe7c0f1"]]);

const _hoisted_1 = { class: "metamodeler-perspective" };
const _hoisted_2 = { class: "toolbar-title" };
const _hoisted_3 = {
  key: 0,
  class: "unsaved-indicator"
};
const _hoisted_4 = { class: "toolbar-actions" };
const _hoisted_5 = { class: "toolbar-info" };
const _hoisted_6 = {
  key: 0,
  class: "info-text"
};
const _hoisted_7 = { class: "perspective-content" };
const _hoisted_8 = { class: "editor-panel" };
const OPTION_FEATURE_NAME_MAP = "FEATURE_NAME_MAP";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "MetamodelerPerspective",
  setup(__props) {
    const metamodeler = useSharedMetamodeler();
    const treePanelWidth = ref(300);
    const hasUnsavedChanges = computed(() => metamodeler.dirty.value);
    const packageName = computed(() => metamodeler.rootPackage.value?.getName() || "New Metamodel");
    function handleNew() {
      if (hasUnsavedChanges.value) {
        console.log("Unsaved changes!");
      }
      metamodeler.reset();
    }
    async function handleSave() {
      console.log("Saving metamodel...");
      const success = await metamodeler.saveToFile();
      if (success) {
        console.log("Metamodel saved successfully");
      } else {
        console.warn("Failed to save metamodel or save was cancelled");
      }
    }
    async function handleSaveAs() {
      console.log("Save metamodel as...");
      const success = await metamodeler.saveAsFile();
      if (success) {
        console.log("Metamodel saved successfully");
      } else {
        console.warn("Failed to save metamodel or save was cancelled");
      }
    }
    function handleUndo() {
      console.log("Undo");
    }
    function handleRedo() {
      console.log("Redo");
    }
    const atlasUploadService = inject("gene.atlas.upload", null);
    const atlasAvailable = computed(() => !!atlasUploadService);
    const ATLAS_SAVE_OPTIONS = /* @__PURE__ */ new Map([
      [OPTION_FEATURE_NAME_MAP, /* @__PURE__ */ new Map([["eType", "_type"]])]
    ]);
    const tsm = inject("tsm");
    async function handlePublishToAtlas() {
      const content = await metamodeler.saveToEcoreString(ATLAS_SAVE_OPTIONS);
      if (!content) return;
      const name = (metamodeler.rootPackage.value?.getName?.() || "Metamodel") + ".ecore";
      const openUploadFn = tsm?.getService?.("gene.atlas.openUpload");
      if (openUploadFn) {
        openUploadFn(content, name);
      }
    }
    return (_ctx, _cache) => {
      const _directive_tooltip = resolveDirective("tooltip");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createCommentVNode(" Toolbar "),
        createVNode(unref(Toolbar), { class: "perspective-toolbar" }, {
          start: withCtx(() => [
            createElementVNode("div", _hoisted_2, [
              _cache[0] || (_cache[0] = createElementVNode(
                "i",
                { class: "pi pi-sitemap" },
                null,
                -1
                /* CACHED */
              )),
              createElementVNode(
                "span",
                null,
                toDisplayString(unref(packageName)),
                1
                /* TEXT */
              ),
              unref(hasUnsavedChanges) ? (openBlock(), createElementBlock("span", _hoisted_3, "*")) : createCommentVNode("v-if", true)
            ])
          ]),
          center: withCtx(() => [
            createElementVNode("div", _hoisted_4, [
              withDirectives(createVNode(
                unref(Button),
                {
                  icon: "pi pi-file",
                  text: "",
                  rounded: "",
                  size: "small",
                  onClick: handleNew
                },
                null,
                512
                /* NEED_PATCH */
              ), [
                [
                  _directive_tooltip,
                  "New Metamodel",
                  void 0,
                  { bottom: true }
                ]
              ]),
              withDirectives(createVNode(unref(Button), {
                icon: "pi pi-save",
                text: "",
                rounded: "",
                size: "small",
                disabled: !unref(hasUnsavedChanges) && !!unref(metamodeler).fileHandle.value,
                onClick: handleSave
              }, null, 8, ["disabled"]), [
                [
                  _directive_tooltip,
                  "Save (Ctrl+S)",
                  void 0,
                  { bottom: true }
                ]
              ]),
              withDirectives(createVNode(unref(Button), {
                icon: "pi pi-file-export",
                text: "",
                rounded: "",
                size: "small",
                disabled: !unref(metamodeler).rootPackage.value,
                onClick: handleSaveAs
              }, null, 8, ["disabled"]), [
                [
                  _directive_tooltip,
                  "Save As...",
                  void 0,
                  { bottom: true }
                ]
              ]),
              _cache[1] || (_cache[1] = createElementVNode(
                "span",
                { class: "toolbar-separator" },
                null,
                -1
                /* CACHED */
              )),
              withDirectives(createVNode(
                unref(Button),
                {
                  icon: "pi pi-undo",
                  text: "",
                  rounded: "",
                  size: "small",
                  disabled: "",
                  onClick: handleUndo
                },
                null,
                512
                /* NEED_PATCH */
              ), [
                [
                  _directive_tooltip,
                  "Undo (Ctrl+Z)",
                  void 0,
                  { bottom: true }
                ]
              ]),
              withDirectives(createVNode(
                unref(Button),
                {
                  icon: "pi pi-refresh",
                  text: "",
                  rounded: "",
                  size: "small",
                  disabled: "",
                  onClick: handleRedo
                },
                null,
                512
                /* NEED_PATCH */
              ), [
                [
                  _directive_tooltip,
                  "Redo (Ctrl+Y)",
                  void 0,
                  { bottom: true }
                ]
              ]),
              _cache[2] || (_cache[2] = createElementVNode(
                "span",
                { class: "toolbar-separator" },
                null,
                -1
                /* CACHED */
              )),
              withDirectives(createVNode(unref(Button), {
                icon: "pi pi-cloud-upload",
                text: "",
                rounded: "",
                size: "small",
                disabled: !unref(metamodeler).rootPackage.value || !unref(atlasAvailable),
                onClick: handlePublishToAtlas
              }, null, 8, ["disabled"]), [
                [
                  _directive_tooltip,
                  "Publish to Atlas",
                  void 0,
                  { bottom: true }
                ]
              ])
            ])
          ]),
          end: withCtx(() => [
            createElementVNode("div", _hoisted_5, [
              unref(metamodeler).rootPackage.value ? (openBlock(), createElementBlock(
                "span",
                _hoisted_6,
                toDisplayString(unref(metamodeler).rootPackage.value.getEClassifiers?.()?.length || 0) + " classes ",
                1
                /* TEXT */
              )) : createCommentVNode("v-if", true)
            ])
          ]),
          _: 1
          /* STABLE */
        }),
        createCommentVNode(" Main Content "),
        createElementVNode("div", _hoisted_7, [
          createCommentVNode(" Tree Panel "),
          createElementVNode(
            "div",
            {
              class: "tree-panel",
              style: normalizeStyle({ width: unref(treePanelWidth) + "px" })
            },
            [
              createVNode(MetamodelerTree)
            ],
            4
            /* STYLE */
          ),
          createCommentVNode(" Resizer "),
          _cache[3] || (_cache[3] = createElementVNode(
            "div",
            { class: "panel-resizer" },
            null,
            -1
            /* CACHED */
          )),
          createCommentVNode(" Editor Panel "),
          createElementVNode("div", _hoisted_8, [
            createVNode(MetamodelerEditor)
          ])
        ])
      ]);
    };
  }
});

const MetamodelerPerspective = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-548cd81b"]]);

function sobaldDienstDa(context, serviceId, fn) {
  const vorhanden = context.services.get(serviceId);
  if (vorhanden !== void 0) {
    fn(vorhanden);
    return;
  }
  const listener = {
    onServiceEvent: (event) => {
      if (event.type !== "registered" || event.serviceId !== serviceId) return;
      const dienst = context.services.get(serviceId);
      if (dienst === void 0) return;
      context.services.removeListener(listener);
      fn(dienst);
    }
  };
  context.services.addListener(listener);
}
async function activate(context) {
  context.log.info("Activating Metamodeler plugin...");
  const canonicalRegistry = context.services.get("gene.package.registry");
  if (canonicalRegistry) {
    setCanonicalPackageRegistry(canonicalRegistry);
  }
  setMetamodelerModelRegistry(
    () => context.services.get("ui.model-browser.composables")?.useSharedModelRegistry?.() ?? null
  );
  function trySetupIconRegistry() {
    const svc = context.services.get("gene.icons.classRegistry");
    if (svc) {
      setMetamodelerIconRegistry(svc);
      if (svc.onIconsChanged) {
        svc.onIconsChanged(() => refreshMetamodelerIcons());
      }
      refreshMetamodelerIcons();
      context.log.info("Subscribed to icon changes");
      return true;
    }
    return false;
  }
  sobaldDienstDa(context, "gene.icons.classRegistry", () => trySetupIconRegistry());
  setMetamodelerProblemsService(() => context.services.get("gene.problems") ?? null);
  context.services.register("ui.metamodeler.components", {
    MetamodelerPerspective,
    MetamodelerTree,
    MetamodelerEditor,
    // One .ecore as a tab with its own context - see the tab architecture plan
    MetamodelEditorTab
  });
  context.services.register("ui.metamodeler.composables", {
    useMetamodeler: useMetamodeler,
    useSharedMetamodeler: useSharedMetamodeler,
    setMetamodelerConfirmSaveHandler,
    // Ein Metamodell je Editor-Tab
    tabIdFuer: tabIdFuer,
    metamodelerFuerTab: metamodelerFuerTab,
    tabIstGeladen: tabIstGeladen,
    tabGeschlossen: tabGeschlossen,
    tabIstGeaendert: tabIstGeaendert,
    offeneTabIds: offeneTabIds
  });
  setMetamodelerFrontResolver(() => {
    const front = context.services.get("gene.editor.front");
    const tabId = front?.frontTabId?.() ?? null;
    return tabId && front?.editorIdOf?.(tabId) === "metamodel" ? metamodelerFuerTab(tabId) : null;
  });
  const perspectiveManager = context.services.get("ui.registry.perspectives");
  if (perspectiveManager) {
    perspectiveManager.registry.register({
      id: "metamodeler",
      name: "Metamodeler",
      icon: "pi pi-sitemap",
      requiresWorkspace: true,
      order: 30,
      defaultLayout: {
        left: ["metamodeler-tree"],
        center: ["properties"],
        right: ["model-browser"],
        bottom: ["ocl-problems"]
      },
      defaultVisibility: { left: true, right: true, bottom: false }
    });
    context.log.info("Metamodeler perspective registered");
  }
  const panelRegistry = context.services.get("ui.registry.panels");
  if (panelRegistry) {
    panelRegistry.register({
      id: "metamodeler-tree",
      title: "Metamodel",
      icon: "pi pi-sitemap",
      component: markRaw(MetamodelerTree),
      perspectives: ["metamodeler"],
      defaultLocation: "left",
      defaultOrder: 0
    });
    context.log.info("Metamodeler tree panel registered");
  }
  const activityRegistry = context.services.get("ui.registry.activities");
  if (activityRegistry) {
    activityRegistry.register({
      id: "metamodeler",
      icon: "pi pi-sitemap",
      label: "Metamodeler",
      tooltip: "Ecore Metamodel Editor",
      panelId: "metamodeler",
      perspectiveId: "metamodeler",
      order: 30,
      perspectives: ["metamodeler"]
    });
    context.log.info("Metamodeler activity registered");
  }
  const openMetamodeler = () => {
    const perspectiveService = context.services.get("ui.perspectives");
    if (perspectiveService?.usePerspective) {
      const perspective = perspectiveService.usePerspective();
      perspective.switchTo("metamodeler");
      context.log.info("Switched to Metamodeler perspective");
    } else {
      context.log.warn("Perspective service not available");
    }
  };
  context.services.register("ui.metamodeler.open", openMetamodeler);
  const menuRegistry = context.services.get("gene.menu.registry");
  if (menuRegistry) {
    const eventBus = context.services.get("gene.eventbus");
    const mm = useSharedMetamodeler();
    const hasPackage = () => !!mm.rootPackage.value;
    menuRegistry.registerMenu("metamodeler", [
      {
        id: "meta.newPackage",
        icon: "pi pi-plus",
        label: "New Package",
        disabled: () => hasPackage(),
        action: () => eventBus?.emit("metamodeler:new-package")
      },
      { id: "meta.sep1", separator: true, icon: "", label: "", action: () => {
      } },
      {
        id: "meta.showSupertypes",
        icon: "pi pi-sitemap",
        label: "Show Supertypes",
        active: () => mm.showSuperTypes.value,
        action: () => {
          mm.showSuperTypes.value = !mm.showSuperTypes.value;
        }
      },
      { id: "meta.sep2", separator: true, icon: "", label: "", action: () => {
      } },
      {
        id: "meta.save",
        icon: "pi pi-save",
        label: "Save Metamodel",
        disabled: () => !hasPackage() || !mm.dirty.value,
        action: () => mm.saveToFile()
      },
      {
        id: "meta.saveAs",
        icon: "pi pi-file-export",
        label: "Save As...",
        disabled: () => !hasPackage(),
        action: () => mm.saveAsFile()
      },
      {
        id: "meta.exportJson",
        icon: "pi pi-download",
        label: "Export JSON Schema",
        disabled: () => !hasPackage(),
        action: () => eventBus?.emit("metamodeler:export-json-schema")
      }
    ]);
    context.log.info("Metamodeler menu registered");
  }
  const commandRegistry = context.services.get("gene.command.registry");
  const keybindingSvc = context.services.get("gene.keybindings");
  if (commandRegistry) {
    const cmds = commandRegistry.registerCommandsFromEcore(metamodelCommandsEcore, "metamodeler");
    if (keybindingSvc) keybindingSvc.registerFromCommands(cmds);
    context.log.info("Metamodeler commands registered");
  }
  context.log.info("Metamodeler plugin activated");
}
async function deactivate(context) {
  context.log.info("Deactivating Metamodeler plugin...");
  context.services.unregister("ui.metamodeler.open");
  const perspectiveManager = context.services.get("ui.registry.perspectives");
  if (perspectiveManager) {
    perspectiveManager.registry.unregister("metamodeler");
  }
  context.services.unregister("ui.metamodeler.components");
  context.services.unregister("ui.metamodeler.composables");
  context.log.info("Metamodeler plugin deactivated");
}

export { DEFAULT_CONSTRAINT_ROLE, DEFAULT_CONSTRAINT_SEVERITY, META_ICONS, MetamodelEditorTab, MetamodelerEditor, MetamodelerPerspective, MetamodelerTree, OCL_ANNOTATION_SOURCES, activate, deactivate, getClassifierIcon, metamodelerFuerTab, offeneTabIds, setMetamodelerFrontResolver, tabGeschlossen, tabIdFuer, tabIstGeaendert, tabIstGeladen, useMetamodeler, useSharedMetamodeler };
//# sourceMappingURL=index.js.map
