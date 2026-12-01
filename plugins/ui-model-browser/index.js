const { shallowRef, reactive, ref, computed, inject, markRaw } = __tsm__.require('vue');
const { EPackageRegistry, EResourceSetImpl, URI, XMIResource, getEcorePackage } = __tsm__.require('@emfts/core');
const { defineComponent, resolveDirective, openBlock, createElementBlock, createCommentVNode, unref, createElementVNode, createVNode, Fragment, withDirectives, withKeys, isRef, vModelText, toDisplayString, withCtx, withModifiers, normalizeClass, createTextVNode, createBlock } = __tsm__.require('vue');
const { Button, Tree, ContextMenu, Dialog, Message } = __tsm__.require('primevue');
import { PickerDialog } from 'ui-search';

const modelCommandsEcore = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ecore:EPackage xmi:version=\"2.0\" xmlns:xmi=\"http://www.omg.org/XMI\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:ecore=\"http://www.eclipse.org/emf/2002/Ecore\" name=\"modelcommands\" nsURI=\"http://gene/commands/model-browser/1.0.0\"\n    nsPrefix=\"modelcommands\">\n\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ModelCommands\"\n      eSuperTypes=\"command-model.ecore#//CommandInterface\">\n\n    <eOperations name=\"loadModel\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"model-browser.loadModel\"/>\n        <details key=\"label\" value=\"Load Model\"/>\n        <details key=\"category\" value=\"MODEL\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-box\"/>\n        <details key=\"when\" value=\"hasWorkspace\"/>\n      </eAnnotations>\n      <eParameters name=\"path\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" lowerBound=\"1\"/>\n    </eOperations>\n\n    <eOperations name=\"unloadModel\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"model-browser.unloadModel\"/>\n        <details key=\"label\" value=\"Unload Model\"/>\n        <details key=\"category\" value=\"MODEL\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-minus-circle\"/>\n      </eAnnotations>\n      <eParameters name=\"nsUri\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" lowerBound=\"1\"/>\n    </eOperations>\n\n    <eOperations name=\"reloadModel\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"model-browser.reloadModel\"/>\n        <details key=\"label\" value=\"Reload Model\"/>\n        <details key=\"category\" value=\"MODEL\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-refresh\"/>\n      </eAnnotations>\n      <eParameters name=\"nsUri\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" lowerBound=\"1\"/>\n    </eOperations>\n\n  </eClassifiers>\n</ecore:EPackage>\n";

const MODEL_ICONS = {
  package: "pi pi-box",
  class: "pi pi-file",
  abstractClass: "pi pi-file-o",
  interface: "pi pi-share-alt",
  enum: "pi pi-hashtag"
};
function getClassifierIcon(classifier) {
  if (!isEClass$1(classifier)) {
    return "pi pi-question";
  }
  const eClass = classifier;
  if (eClass.isInterface()) {
    return MODEL_ICONS.interface;
  }
  if (eClass.isAbstract()) {
    return MODEL_ICONS.abstractClass;
  }
  return MODEL_ICONS.class;
}
function isEClass$1(classifier) {
  return "isAbstract" in classifier && "isInterface" in classifier;
}
let _iconRegistry = null;
function setIconRegistry(registry) {
  _iconRegistry = registry;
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

let _canonicalRegistry = null;
function setCanonicalPackageRegistry(registry) {
  _canonicalRegistry = registry;
}
function useLogicalURI(rs, resource, nsURI, sourceFile) {
  if (!nsURI) return;
  try {
    const logical = URI.createURI(nsURI);
    if (sourceFile) {
      const map = rs.getURIConverter?.()?.getURIMap?.();
      map?.set(URI.createURI(sourceFile), logical);
    }
    resource.setURI?.(logical);
  } catch (e) {
    console.warn("[ModelRegistry] Could not move the resource onto its nsURI:", e);
  }
}
function registerInGlobalRegistry(nsURI, pkg) {
  EPackageRegistry.INSTANCE.set(nsURI, pkg);
  if (_canonicalRegistry && _canonicalRegistry !== EPackageRegistry.INSTANCE) {
    _canonicalRegistry.set(nsURI, pkg);
  }
}
const _viewsServiceRef = shallowRef(null);
function resolveInternalReferences(ePackage, ecoreXml) {
  const classifiers = ePackage.getEClassifiers?.() || [];
  const classifierMap = /* @__PURE__ */ new Map();
  for (const c of classifiers) {
    const name = c.getName?.();
    if (name) classifierMap.set(name, c);
  }
  const typeMap = ecoreXml ? parseETypeMapFromXml(ecoreXml) : /* @__PURE__ */ new Map();
  console.log("[resolveInternalReferences] Package:", ePackage.getName?.(), "typeMap entries:", typeMap.size);
  for (const classifier of classifiers) {
    const metaName = classifier.eClass?.()?.getName?.();
    if (metaName !== "EClass") continue;
    const clsName = classifier.getName?.();
    const features = classifier.getEAllStructuralFeatures?.() || [];
    for (const feature of features) {
      const featureMeta = feature.eClass?.();
      if (!featureMeta) continue;
      const featureName = feature.getName?.();
      const eTypeFeature = featureMeta.getEStructuralFeature?.("eType");
      if (!eTypeFeature) continue;
      const currentType = feature.eGet?.(eTypeFeature);
      if (currentType) continue;
      const key = `${clsName}.${featureName}`;
      const eTypeUri = typeMap.get(key);
      if (!eTypeUri) continue;
      const typeName = extractClassNameFromURI(eTypeUri);
      if (!typeName) continue;
      const resolved = classifierMap.get(typeName);
      if (resolved) {
        feature.eSet(eTypeFeature, resolved);
        console.log("[resolveInternalReferences] RESOLVED:", key, "→", typeName);
        continue;
      }
      const fromRegistry = resolveFromPackageRegistry(typeName);
      if (fromRegistry) {
        feature.eSet(eTypeFeature, fromRegistry);
        console.log("[resolveInternalReferences] RESOLVED (registry):", key, "→", typeName);
      }
    }
    resolveOpposites(classifier, classifierMap, typeMap);
  }
}
function parseETypeMapFromXml(xml) {
  const result = /* @__PURE__ */ new Map();
  let currentClass = "";
  const tagRegex = /<(\w+:)?(\w+)\s([^>]*?)(?:\/>|>)/g;
  let match;
  while ((match = tagRegex.exec(xml)) !== null) {
    const tagName = match[2];
    const attrs = match[3];
    if (tagName === "eClassifiers" || tagName === "EClass") {
      const nameMatch = attrs.match(/\bname="([^"]*)"/);
      if (nameMatch) {
        currentClass = nameMatch[1];
      }
    }
    if (tagName === "eStructuralFeatures") {
      const nameMatch = attrs.match(/\bname="([^"]*)"/);
      const eTypeMatch = attrs.match(/\beType="([^"]*)"/);
      const eOppositeMatch = attrs.match(/\beOpposite="([^"]*)"/);
      if (nameMatch && eTypeMatch && currentClass) {
        result.set(`${currentClass}.${nameMatch[1]}`, eTypeMatch[1]);
      }
      if (nameMatch && eOppositeMatch && currentClass) {
        result.set(`${currentClass}.${nameMatch[1]}.__opposite`, eOppositeMatch[1]);
      }
    }
  }
  return result;
}
function extractClassNameFromURI(uri) {
  const hashIdx = uri.indexOf("#//");
  if (hashIdx >= 0) {
    return uri.substring(hashIdx + 3);
  }
  const simpleHash = uri.indexOf("#");
  if (simpleHash >= 0) {
    return uri.substring(simpleHash + 1).replace(/^\/\//, "");
  }
  if (uri.includes("ecore:EDataType")) {
    const parts = uri.split("#//");
    if (parts.length > 1) return parts[1];
  }
  return null;
}
function resolveFromPackageRegistry(typeName) {
  for (const nsURI of EPackageRegistry.INSTANCE.keys()) {
    const pkg = EPackageRegistry.INSTANCE.getEPackage(nsURI);
    if (pkg) {
      const classifier = pkg.getEClassifier?.(typeName);
      if (classifier) return classifier;
    }
  }
  return null;
}
function resolveCrossPackageProxies() {
  for (const [, info] of state.packages) {
    resolveProxiesInPackage(info.ePackage);
  }
}
function findPackageForProxy(nsURI, subPath) {
  let pkg = state.packages.get(nsURI)?.ePackage;
  if (!pkg) return null;
  for (const seg of subPath) {
    const subs = pkg.getESubpackages?.() || [];
    pkg = null;
    for (const sp of subs) {
      if (sp.getName?.() === seg) {
        pkg = sp;
        break;
      }
    }
    if (!pkg) return null;
  }
  return pkg;
}
function resolveProxiesInPackage(pkg) {
  const classifiers = pkg.getEClassifiers?.() || [];
  for (const classifier of classifiers) {
    if (classifier.eClass?.()?.getName?.() !== "EClass") continue;
    const features = classifier.getEStructuralFeatures?.() || [];
    for (const feature of features) {
      const eType = feature.eType;
      if (!eType || typeof eType.eIsProxy !== "function" || !eType.eIsProxy()) continue;
      const proxyURI = eType.eProxyURI?.()?.toString?.() || "";
      const hashIdx = proxyURI.indexOf("#");
      if (hashIdx < 0) continue;
      const nsURI = proxyURI.substring(0, hashIdx);
      const fragment = proxyURI.substring(hashIdx + 1).replace(/^\/+/, "");
      const segments = fragment.split("/");
      const className = segments.pop();
      const targetPkg = findPackageForProxy(nsURI, segments);
      if (!targetPkg) continue;
      const resolved = targetPkg.getEClassifier?.(className);
      if (resolved) {
        feature.eType = resolved;
        if (typeof feature.setEType === "function") feature.setEType(resolved);
      }
    }
  }
  const subPackages = pkg.getESubpackages?.() || [];
  for (const sub of subPackages) {
    resolveProxiesInPackage(sub);
  }
}
function resolveOpposites(classifier, classifierMap, typeMap) {
  const clsName = classifier.getName?.();
  const features = classifier.getEAllStructuralFeatures?.() || [];
  for (const feature of features) {
    const featureMeta = feature.eClass?.();
    if (!featureMeta || featureMeta.getName?.() !== "EReference") continue;
    const oppositeFeature = featureMeta.getEStructuralFeature?.("eOpposite");
    if (!oppositeFeature) continue;
    const currentOpposite = feature.eGet?.(oppositeFeature);
    if (currentOpposite) continue;
    const featureName = feature.getName?.();
    const key = `${clsName}.${featureName}.__opposite`;
    const oppositeUri = typeMap.get(key);
    if (!oppositeUri) continue;
    const match = oppositeUri.match(/#\/\/(\w+)\/(\w+)/);
    if (match) {
      const [, targetClass, targetFeature] = match;
      const targetCls = classifierMap.get(targetClass);
      if (targetCls) {
        const targetFeatures = targetCls.getEAllStructuralFeatures?.() || [];
        const opposite = targetFeatures.find((f) => f.getName?.() === targetFeature);
        if (opposite) {
          feature.eSet(oppositeFeature, opposite);
          console.log("[resolveInternalReferences] RESOLVED opposite:", key, "→", targetClass + "." + targetFeature);
        }
      }
    }
  }
}
function setViewsService(views) {
  _viewsServiceRef.value = views;
}
const state = reactive({
  packages: /* @__PURE__ */ new Map()
});
function registerBuiltInPackages() {
  for (const nsURI of EPackageRegistry.INSTANCE.keys()) {
    if (state.packages.has(nsURI)) continue;
    const ePackage = EPackageRegistry.INSTANCE.getEPackage(nsURI);
    if (!ePackage) continue;
    state.packages.set(nsURI, {
      nsURI,
      name: ePackage.getName?.() ?? "unknown",
      nsPrefix: ePackage.getNsPrefix?.() ?? "",
      ePackage,
      sourceFile: "<built-in>",
      isBuiltIn: true
    });
  }
}
registerBuiltInPackages();
const iconVersionRef = ref(0);
const isLoadingModel = ref(false);
const loadingModelName = ref("");
let ecoreResourceSet = null;
let sharedResourceSet = null;
function setSharedResourceSet(rs) {
  sharedResourceSet = rs;
}
function getEcoreResourceSet() {
  if (sharedResourceSet) return sharedResourceSet;
  if (!ecoreResourceSet) {
    ecoreResourceSet = new EResourceSetImpl();
  }
  return ecoreResourceSet;
}
function useModelRegistry() {
  function initialize() {
    console.log("[ModelRegistry] Initialized");
  }
  async function loadEcoreFile(ecoreContent, sourceFile) {
    if (sourceFile) {
      const existing = Array.from(state.packages.values()).find(
        (p) => p.sourceFile === sourceFile && !p.isBuiltIn && !!p.ePackage?.eResource?.()
      );
      if (existing) {
        console.log("[ModelRegistry] Reusing already-loaded resource for:", sourceFile);
        registerInGlobalRegistry(existing.ePackage.getNsURI(), existing.ePackage);
        return existing;
      }
    }
    const fileName = sourceFile.split("/").pop() || sourceFile;
    loadingModelName.value = fileName;
    isLoadingModel.value = true;
    console.log("[ModelRegistry] Setting loading state:", fileName);
    await new Promise((resolve) => setTimeout(resolve, 50));
    try {
      console.log("[ModelRegistry] Loading .ecore file:", sourceFile);
      const rs = getEcoreResourceSet();
      const uri = URI.createURI(sourceFile || "file://temp.ecore");
      const resource = new XMIResource(uri);
      resource.setResourceSet(rs);
      rs.getResources().push(resource);
      resource.loadFromString(ecoreContent);
      const contents = resource.getContents();
      if (contents.length === 0) {
        console.error("[ModelRegistry] No contents in .ecore file");
        return null;
      }
      const ePackage = contents.get(0);
      if (!ePackage.getNsURI || !ePackage.getName) {
        console.error("[ModelRegistry] Root element is not an EPackage");
        return null;
      }
      console.log("[ModelRegistry] Loaded EPackage:", ePackage.getName(), ePackage.getNsURI());
      useLogicalURI(rs, resource, ePackage.getNsURI() ?? "", sourceFile);
      const classifiers = ePackage.getEClassifiers ? ePackage.getEClassifiers() : [];
      console.log("[ModelRegistry] EClassifiers count:", classifiers.length);
      classifiers.forEach((c) => {
        console.log("[ModelRegistry]   -", c.getName ? c.getName() : c);
      });
      const subPackages = ePackage.getESubpackages ? ePackage.getESubpackages() : [];
      console.log("[ModelRegistry] Subpackages count:", subPackages.length);
      subPackages.forEach((sp) => {
        console.log("[ModelRegistry]   Subpackage:", sp.getName ? sp.getName() : sp);
      });
      resolveInternalReferences(ePackage, ecoreContent);
      registerInGlobalRegistry(ePackage.getNsURI(), ePackage);
      const info = registerLoadedPackage(ePackage, sourceFile);
      console.log("[ModelRegistry] Registered, total packages:", state.packages.size);
      resolveCrossPackageProxies();
      return info;
    } catch (error) {
      console.error("[ModelRegistry] Failed to load .ecore file:", error);
      return null;
    } finally {
      isLoadingModel.value = false;
      loadingModelName.value = "";
    }
  }
  function registerLoadedPackage(ePackage, sourceFile) {
    const info = {
      nsURI: ePackage.getNsURI(),
      name: ePackage.getName(),
      nsPrefix: ePackage.getNsPrefix(),
      ePackage,
      sourceFile,
      isBuiltIn: false
    };
    state.packages.set(info.nsURI, info);
    console.log("[ModelRegistry] Registered package:", info.name, info.nsURI);
    registerSubpackages(ePackage, sourceFile);
    return info;
  }
  function registerSubpackages(parentPkg, sourceFile) {
    const subPackages = parentPkg.getESubpackages ? parentPkg.getESubpackages() : [];
    for (const subPkg of subPackages) {
      const nsURI = subPkg.getNsURI?.();
      const nsPrefix = subPkg.getNsPrefix?.();
      const name = subPkg.getName?.();
      if (nsURI && nsPrefix && !state.packages.has(nsURI)) {
        const info = {
          nsURI,
          name: name || "unknown",
          nsPrefix,
          ePackage: subPkg,
          sourceFile,
          isBuiltIn: false
        };
        state.packages.set(nsURI, info);
        registerInGlobalRegistry(nsURI, subPkg);
        console.log("[ModelRegistry] Registered subpackage:", info.name, info.nsURI, "prefix:", nsPrefix);
      }
      registerSubpackages(subPkg, sourceFile);
    }
  }
  function unregisterPackage(nsURI) {
    return state.packages.delete(nsURI);
  }
  function unregisterModelBySourceFile(sourceFile) {
    let removed = 0;
    for (const [nsURI, info] of Array.from(state.packages.entries())) {
      if (info.sourceFile === sourceFile) {
        state.packages.delete(nsURI);
        try {
          EPackageRegistry.INSTANCE?.delete?.(nsURI);
        } catch {
        }
        try {
          if (_canonicalRegistry && _canonicalRegistry !== EPackageRegistry.INSTANCE) {
            _canonicalRegistry.delete?.(nsURI);
          }
        } catch {
        }
        removed++;
      }
    }
    console.log("[ModelRegistry] Unregistered", removed, "package(s) for", sourceFile);
    return removed;
  }
  function unloadUserModels() {
    const rs = getEcoreResourceSet();
    let removed = 0;
    const entries = Array.from(state.packages.entries());
    for (const [nsURI, info] of entries) {
      if (info.isBuiltIn) continue;
      state.packages.delete(nsURI);
      try {
        EPackageRegistry.INSTANCE?.delete?.(nsURI);
      } catch {
      }
      try {
        if (_canonicalRegistry && _canonicalRegistry !== EPackageRegistry.INSTANCE) {
          _canonicalRegistry.delete?.(nsURI);
        }
      } catch {
      }
      try {
        const resource = info.ePackage?.eResource?.();
        if (resource) (resource.getResourceSet?.() ?? rs)?.getResources?.()?.remove?.(resource);
      } catch {
      }
      removed++;
    }
    console.log("[ModelRegistry] Unloaded", removed, "workspace package(s)");
    return removed;
  }
  function getPackage(nsURI) {
    return state.packages.get(nsURI);
  }
  const allPackages = computed(() => {
    return Array.from(state.packages.values());
  });
  const userPackages = computed(() => {
    return Array.from(state.packages.values()).filter((p) => !p.isBuiltIn);
  });
  function getConcreteClasses(packageInfo) {
    const result = [];
    collectConcreteClasses(packageInfo.ePackage, packageInfo, result);
    return result.sort((a, b) => a.name.localeCompare(b.name));
  }
  function collectConcreteClasses(ePackage, packageInfo, result) {
    const classifiers = ePackage.getEClassifiers ? ePackage.getEClassifiers() : [];
    for (const classifier of classifiers) {
      if (isEClass(classifier)) {
        const eClass = classifier;
        if (!eClass.isAbstract() && !eClass.isInterface()) {
          result.push({
            qualifiedName: `${packageInfo.nsPrefix}:${eClass.getName()}`,
            name: eClass.getName(),
            isAbstract: false,
            isInterface: false,
            eClass,
            packageInfo
          });
        }
      }
    }
    const subPackages = ePackage.getESubpackages ? ePackage.getESubpackages() : [];
    for (const subPkg of subPackages) {
      collectConcreteClasses(subPkg, packageInfo, result);
    }
  }
  function getAllClasses(packageInfo) {
    const result = [];
    const visit = (ePackage) => {
      const nsPrefix = ePackage.getNsPrefix?.() || packageInfo.nsPrefix;
      for (const classifier of ePackage.getEClassifiers?.() ?? []) {
        if (isEClass(classifier)) {
          const eClass = classifier;
          result.push({
            qualifiedName: `${nsPrefix}:${eClass.getName()}`,
            name: eClass.getName(),
            isAbstract: eClass.isAbstract(),
            isInterface: eClass.isInterface(),
            eClass,
            packageInfo
          });
        }
      }
      for (const subPkg of ePackage.getESubpackages?.() ?? []) {
        visit(subPkg);
      }
    };
    visit(packageInfo.ePackage);
    return result.sort((a, b) => a.name.localeCompare(b.name));
  }
  const treeNodes = computed(() => {
    const _iconVersion = iconVersionRef.value;
    _viewsServiceRef.value?.version?.value ?? 0;
    console.log("[ModelRegistry] Computing treeNodes, icon version:", _iconVersion, "packages:", allPackages.value.length);
    try {
      const rootPackages = allPackages.value.filter((pkg) => {
        if (pkg.isBuiltIn) return false;
        const eSuperPackage = pkg.ePackage.getESuperPackage?.();
        return !eSuperPackage;
      });
      console.log("[ModelRegistry] Root packages:", rootPackages.length);
      const rawNodes = rootPackages.map((pkg) => packageToTreeNode(pkg));
      const isTypeHidden = _viewsServiceRef.value?.isTypeHidden ?? (() => false);
      return filterModelTreeNodes(rawNodes, isTypeHidden);
    } catch (e) {
      console.error("[ModelRegistry] Error computing treeNodes:", e);
      return [];
    }
  });
  function hasVisibleClass(node, isTypeHidden) {
    if (node.type === "class" && node.data?.eClass) {
      return !isTypeHidden(node.data.eClass);
    }
    if (node.children) {
      return node.children.some((child) => hasVisibleClass(child, isTypeHidden));
    }
    return false;
  }
  function filterModelTreeNodes(nodes, isTypeHidden) {
    return nodes.map((node) => {
      if (node.type === "class" && node.data?.eClass) {
        if (isTypeHidden(node.data.eClass)) {
          return null;
        }
        return node;
      }
      if (node.type === "package" || node.type === "subpackage") {
        if (!node.children || !hasVisibleClass(node, isTypeHidden)) {
          return null;
        }
        const filteredChildren = filterModelTreeNodes(node.children, isTypeHidden);
        if (filteredChildren.length === 0) return null;
        return {
          ...node,
          children: filteredChildren,
          leaf: false
        };
      }
      return node;
    }).filter((node) => node !== null);
  }
  function packageToTreeNode(pkg) {
    const children = [];
    try {
      const classes = [];
      for (const classifier of pkg.ePackage.getEClassifiers?.() ?? []) {
        if (isEClass(classifier)) {
          const eClass = classifier;
          classes.push({
            qualifiedName: `${pkg.nsPrefix}:${eClass.getName()}`,
            name: eClass.getName(),
            isAbstract: eClass.isAbstract(),
            isInterface: eClass.isInterface(),
            eClass,
            packageInfo: pkg
          });
        }
      }
      classes.sort((a, b) => a.name.localeCompare(b.name));
      const subPackages = pkg.ePackage.getESubpackages ? pkg.ePackage.getESubpackages() : [];
      for (const subPkg of subPackages) {
        try {
          children.push(ePackageToTreeNode(subPkg, pkg));
        } catch (e) {
          console.warn("[ModelRegistry] Error processing subpackage:", e);
        }
      }
      for (const cls of classes) {
        try {
          children.push(classToTreeNode(cls));
        } catch (e) {
          console.warn("[ModelRegistry] Error processing class:", cls.name, e);
        }
      }
      const classifiers = pkg.ePackage.getEClassifiers ? pkg.ePackage.getEClassifiers() : [];
      for (const classifier of classifiers) {
        if (isEEnum(classifier)) {
          try {
            children.push(enumToTreeNode(classifier, pkg));
          } catch (e) {
            console.warn("[ModelRegistry] Error processing enum:", e);
          }
        }
      }
    } catch (e) {
      console.error("[ModelRegistry] Error in packageToTreeNode:", e);
    }
    return {
      key: `pkg:${pkg.nsURI}`,
      label: pkg.name,
      icon: MODEL_ICONS.package,
      data: pkg,
      type: "package",
      leaf: children.length === 0,
      selectable: true,
      children
    };
  }
  function ePackageToTreeNode(ePackage, parentPkgInfo) {
    const children = [];
    const subPackages = ePackage.getESubpackages ? ePackage.getESubpackages() : [];
    for (const subPkg of subPackages) {
      children.push(ePackageToTreeNode(subPkg, parentPkgInfo));
    }
    const classifiers = ePackage.getEClassifiers ? ePackage.getEClassifiers() : [];
    for (const classifier of classifiers) {
      if (isEClass(classifier)) {
        const eClass = classifier;
        const classInfo = {
          qualifiedName: `${parentPkgInfo.nsPrefix}:${ePackage.getName()}:${eClass.getName()}`,
          name: eClass.getName(),
          isAbstract: eClass.isAbstract(),
          isInterface: eClass.isInterface(),
          eClass,
          packageInfo: parentPkgInfo
        };
        children.push(classToTreeNode(classInfo));
      } else if (isEEnum(classifier)) {
        children.push(enumToTreeNode(classifier, parentPkgInfo));
      }
    }
    return {
      key: `pkg:${parentPkgInfo.nsURI}:${ePackage.getName()}`,
      label: ePackage.getName(),
      icon: MODEL_ICONS.package,
      data: { ePackage, parentPkgInfo },
      type: "subpackage",
      leaf: children.length === 0,
      selectable: true,
      children
    };
  }
  function classToTreeNode(cls) {
    const customIcon = getIconForClassViaRegistry(cls.eClass);
    const icon = customIcon || getClassifierIcon(cls.eClass);
    const children = [];
    try {
      const attributes = cls.eClass.getEAttributes ? cls.eClass.getEAttributes() : [];
      for (const attr of attributes) {
        try {
          const eType = attr.getEType ? attr.getEType() : null;
          const typeName = getEObjectName(eType) || "unknown";
          const attrName = typeof attr.getName === "function" ? attr.getName() : attr.name || "unknown";
          const attrInfo = {
            name: attrName,
            typeName,
            isMany: typeof attr.isMany === "function" ? attr.isMany() : false,
            isRequired: typeof attr.isRequired === "function" ? attr.isRequired() : false
          };
          children.push({
            key: `attr:${cls.qualifiedName}:${attrName}`,
            label: `${attrName}: ${typeName}${attrInfo.isMany ? "[]" : ""}`,
            icon: "pi pi-minus",
            data: attrInfo,
            type: "attribute",
            leaf: true,
            selectable: false
          });
        } catch (e) {
          console.warn("[ModelRegistry] Error processing attribute:", e);
        }
      }
    } catch (e) {
      console.warn("[ModelRegistry] Error getting attributes:", e);
    }
    try {
      const references = cls.eClass.getEReferences ? cls.eClass.getEReferences() : [];
      for (const ref2 of references) {
        try {
          const refType = ref2.getEReferenceType ? ref2.getEReferenceType() : null;
          const typeName = getEObjectName(refType) || "unknown";
          const refName = typeof ref2.getName === "function" ? ref2.getName() : ref2.name || "unknown";
          const refInfo = {
            name: refName,
            typeName,
            isMany: typeof ref2.isMany === "function" ? ref2.isMany() : false,
            isRequired: typeof ref2.isRequired === "function" ? ref2.isRequired() : false,
            isContainment: typeof ref2.isContainment === "function" ? ref2.isContainment() : false
          };
          const refIcon = refInfo.isContainment ? "pi pi-box" : "pi pi-link";
          children.push({
            key: `ref:${cls.qualifiedName}:${refName}`,
            label: `${refName}: ${typeName}${refInfo.isMany ? "[]" : ""}`,
            icon: refIcon,
            data: refInfo,
            type: "reference",
            leaf: true,
            selectable: false
          });
        } catch (e) {
          console.warn("[ModelRegistry] Error processing reference:", e);
        }
      }
    } catch (e) {
      console.warn("[ModelRegistry] Error getting references:", e);
    }
    try {
      const constraints = extractOclConstraints(cls.eClass, cls.name);
      for (const constraint of constraints) {
        children.push({
          key: `ocl:${cls.qualifiedName}:${constraint.name}`,
          label: constraint.name,
          icon: "pi pi-code",
          data: constraint,
          type: "constraint",
          leaf: true,
          selectable: true
        });
      }
    } catch (e) {
      console.warn("[ModelRegistry] Error getting OCL constraints:", e);
    }
    return {
      key: `cls:${cls.qualifiedName}`,
      label: cls.name,
      icon,
      data: cls,
      type: "class",
      leaf: children.length === 0,
      selectable: true,
      children: children.length > 0 ? children : void 0,
      // Only concrete classes are draggable (for creating instances)
      draggable: !cls.isAbstract && !cls.isInterface
    };
  }
  function enumToTreeNode(classifier, pkg) {
    const enumName = getEObjectName(classifier) || "(EEnum)";
    const literals = [];
    const children = [];
    try {
      let eLiterals = null;
      if (typeof classifier.getELiterals === "function") {
        eLiterals = classifier.getELiterals();
      } else if (typeof classifier.eClass === "function") {
        const ec = classifier.eClass();
        const litFeature = ec.getEStructuralFeature?.("eLiterals");
        if (litFeature) eLiterals = classifier.eGet?.(litFeature);
      }
      if (eLiterals) {
        for (const lit of eLiterals) {
          const litName = getEObjectName(lit) || "?";
          let value = void 0;
          if (typeof lit.getValue === "function") {
            value = lit.getValue();
          } else if (typeof lit.eClass === "function") {
            const ec = lit.eClass();
            const vf = ec.getEStructuralFeature?.("value");
            if (vf) value = lit.eGet?.(vf);
          }
          const label = value !== void 0 && value !== null ? `${litName} = ${value}` : litName;
          literals.push(litName);
          children.push({
            key: `enumlit:${pkg.nsPrefix}:${enumName}:${litName}`,
            label,
            icon: "pi pi-minus",
            data: { name: litName, typeName: enumName, isMany: false, isRequired: false },
            type: "attribute",
            leaf: true,
            selectable: false
          });
        }
      }
    } catch (e) {
      console.warn("[ModelRegistry] Error reading enum literals:", e);
    }
    const enumInfo = {
      name: enumName,
      qualifiedName: `${pkg.nsPrefix}:${enumName}`,
      literals,
      packageInfo: pkg
    };
    return {
      key: `enum:${pkg.nsPrefix}:${enumName}`,
      label: `${enumName} <<enum>>`,
      icon: MODEL_ICONS.enum,
      data: enumInfo,
      type: "enum",
      leaf: children.length === 0,
      selectable: false,
      children: children.length > 0 ? children : void 0
    };
  }
  function findClass(qualifiedName) {
    const [prefix, name] = qualifiedName.split(":");
    for (const pkg of state.packages.values()) {
      if (pkg.nsPrefix === prefix) {
        const classes = getAllClasses(pkg);
        return classes.find((c) => c.name === name);
      }
    }
    return void 0;
  }
  function findClassInfo(eClass) {
    const ePackage = eClass.getEPackage();
    if (!ePackage) return void 0;
    const pkg = state.packages.get(ePackage.getNsURI());
    if (!pkg) return void 0;
    const classes = getAllClasses(pkg);
    return classes.find((c) => c.eClass === eClass);
  }
  function refreshIcons() {
    iconVersionRef.value++;
    console.log("[ModelRegistry] Icons refreshed, version:", iconVersionRef.value);
  }
  return {
    // State
    allPackages,
    userPackages,
    treeNodes,
    isLoading: isLoadingModel,
    loadingName: loadingModelName,
    // Methods
    initialize,
    loadEcoreFile,
    registerLoadedPackage,
    unregisterPackage,
    unregisterModelBySourceFile,
    unloadUserModels,
    getPackage,
    getConcreteClasses,
    getAllClasses,
    findClass,
    findClassInfo,
    refreshIcons,
    getEcoreResourceSet
  };
}
function isEClass(classifier) {
  return "isAbstract" in classifier && "isInterface" in classifier;
}
function isEEnum(classifier) {
  if (typeof classifier.getELiterals === "function") return true;
  if (typeof classifier.eClass === "function") {
    return classifier.eClass().getName() === "EEnum";
  }
  return false;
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
const OCL_SOURCES = ["http://www.eclipse.org/fennec/m2x/ocl/1.0", "http://www.eclipse.org/emf/2002/Ecore/OCL", "http://www.eclipse.org/OCL/Pivot"];
function isOclSource(s) {
  return !!s && OCL_SOURCES.includes(s);
}
function getAnnotationSource(annotation) {
  if ("getSource" in annotation && typeof annotation.getSource === "function") {
    return annotation.getSource();
  }
  if ("eGet" in annotation && typeof annotation.eGet === "function") {
    const eClass = annotation.eClass?.();
    if (eClass) {
      const sourceFeature = eClass.getEStructuralFeature("source");
      if (sourceFeature) {
        return annotation.eGet(sourceFeature);
      }
    }
  }
  return null;
}
function getAnnotationDetails(annotation) {
  if ("getDetails" in annotation && typeof annotation.getDetails === "function") {
    const details = annotation.getDetails();
    if (details instanceof Map) {
      return details;
    }
  }
  if ("eGet" in annotation && typeof annotation.eGet === "function") {
    const eClass = annotation.eClass?.();
    if (eClass) {
      const detailsFeature = eClass.getEStructuralFeature("details");
      if (detailsFeature) {
        const detailsList = annotation.eGet(detailsFeature);
        const result = /* @__PURE__ */ new Map();
        if (Array.isArray(detailsList)) {
          for (const entry of detailsList) {
            const key = getMapEntryKey(entry);
            const value = getMapEntryValue(entry);
            if (key !== null) {
              result.set(key, value ?? "");
            }
          }
        } else if (detailsList && typeof detailsList === "object") {
          const list = detailsList;
          if (typeof list.size === "function") {
            for (let i = 0; i < list.size(); i++) {
              const entry = list.get(i);
              const key = getMapEntryKey(entry);
              const value = getMapEntryValue(entry);
              if (key !== null) {
                result.set(key, value ?? "");
              }
            }
          }
        }
        return result;
      }
    }
  }
  return /* @__PURE__ */ new Map();
}
function getMapEntryKey(entry) {
  if (!entry) return null;
  if ("key" in entry) return entry.key;
  if ("eGet" in entry && typeof entry.eGet === "function") {
    const eClass = entry.eClass?.();
    if (eClass) {
      const keyFeature = eClass.getEStructuralFeature("key");
      if (keyFeature) return entry.eGet(keyFeature);
    }
  }
  return null;
}
function getMapEntryValue(entry) {
  if (!entry) return null;
  if ("value" in entry) return entry.value;
  if ("eGet" in entry && typeof entry.eGet === "function") {
    const eClass = entry.eClass?.();
    if (eClass) {
      const valueFeature = eClass.getEStructuralFeature("value");
      if (valueFeature) return entry.eGet(valueFeature);
    }
  }
  return null;
}
function extractOclConstraints(eClass, className) {
  const constraints = [];
  try {
    const annotations = eClass.getEAnnotations?.() ?? [];
    for (const annotation of annotations) {
      const source = getAnnotationSource(annotation);
      if (isOclSource(source)) {
        const details = getAnnotationDetails(annotation);
        for (const [constraintName, oclExpression] of details) {
          if (["body", "derivation", "documentation", "_body"].includes(constraintName)) {
            continue;
          }
          constraints.push({
            name: constraintName,
            expression: oclExpression,
            contextClass: className
          });
        }
      }
    }
  } catch (e) {
    console.warn("[ModelRegistry] Error extracting OCL constraints:", e);
  }
  return constraints;
}
let sharedInstance = null;
function useSharedModelRegistry() {
  if (!sharedInstance) {
    sharedInstance = useModelRegistry();
    sharedInstance.initialize();
  }
  return sharedInstance;
}

function repairLegacyEcoreHrefs(content) {
  const rootMatch = content.match(/<ecore:EPackage[^>]*\bnsURI="([^"]+)"/);
  if (!rootMatch) return content;
  const root = rootMatch[1];
  const esc = root.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let out = content.replace(new RegExp(esc + '/([^"#\\s]*)#//', "g"), "#//$1/");
  out = out.replace(new RegExp(esc + "#//", "g"), "#//");
  out = out.replace(/="ecore:EClass #\/\//g, '="#//');
  return out;
}
function needsLegacyHrefRepair(content) {
  const rootMatch = content.match(/<ecore:EPackage[^>]*\bnsURI="([^"]+)"/);
  if (!rootMatch) return false;
  const root = rootMatch[1];
  const esc = root.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(esc + '(/[^"#\\s]*)?#//').test(content);
}

const _hoisted_1 = { class: "model-browser" };
const _hoisted_2 = {
  key: 0,
  class: "empty-state"
};
const _hoisted_3 = { class: "tree-container" };
const _hoisted_4 = { class: "search" };
const _hoisted_5 = {
  key: 0,
  class: "no-match"
};
const _hoisted_6 = ["draggable", "onDragstart", "onContextmenu"];
const _hoisted_7 = ["src"];
const _hoisted_8 = { class: "node-label" };
const _hoisted_9 = {
  key: 1,
  class: "badge interface"
};
const _hoisted_10 = {
  key: 2,
  class: "badge abstract"
};
const _hoisted_11 = {
  key: 3,
  class: "badge containment"
};
const _hoisted_12 = {
  key: 4,
  class: "badge enum"
};
const _hoisted_13 = {
  key: 5,
  class: "constraint-expression"
};
const _hoisted_14 = {
  key: 6,
  class: "extends-info"
};
const _hoisted_15 = {
  key: 7,
  class: "badge built-in"
};
const _hoisted_16 = ["onClick"];
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ModelBrowser",
  props: {
    context: {}
  },
  emits: ["class-select", "class-drag-start", "create-instance"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const modelRegistry = useSharedModelRegistry();
    const tsm = inject("tsm");
    const eventBus = tsm?.getService("gene.eventbus");
    eventBus?.on?.("show-add-model-dialog", () => handleAddModel());
    const injectedContext = inject(/* @__PURE__ */ Symbol.for("gene:editorContext"), null);
    function getActiveContext() {
      return props.context ?? injectedContext ?? null;
    }
    function getActions() {
      return tsm?.getService("gene.workspace.actions");
    }
    function getIconDataUrl(iconClass) {
      if (!iconClass || !iconClass.startsWith("custom-icon custom-icon--")) return void 0;
      const id = iconClass.replace("custom-icon custom-icon--", "");
      const registry = tsm?.getService("gene.icons.registry");
      const provider = registry?.get?.("custom-icons");
      return provider?.getDataUrl?.(id);
    }
    const activeContext = computed(() => getActiveContext());
    console.log("[ModelBrowser.vue] Using context:", props.context?.mode ?? "fallback", "from props:", !!props.context);
    const treeNodes = computed(() => {
      const ctx = activeContext.value;
      if (ctx?.modelTreeNodes) {
        return ctx.modelTreeNodes.value;
      }
      return modelRegistry.treeNodes.value;
    });
    const search = ref("");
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
    const shownNodes = computed(() => {
      const q = search.value.trim().toLowerCase();
      return q ? matchingNodes(treeNodes.value, q) : treeNodes.value;
    });
    const searchExpandedKeys = computed(() => {
      const keys = {};
      const walk = (nodes) => {
        for (const n of nodes) {
          if (n.children?.length && !String(n.label ?? "").toLowerCase().includes(search.value.trim().toLowerCase())) {
            keys[n.key] = true;
            walk(n.children);
          }
        }
      };
      walk(shownNodes.value);
      return keys;
    });
    const selectedKey = ref({});
    const expandedKeys = ref({});
    const contextMenu = ref(null);
    const selectedNode = ref(null);
    const showAddModelDialog = ref(false);
    const addModelError = ref(null);
    const contextMenuItems = computed(() => {
      if (!selectedNode.value) return [];
      if (selectedNode.value.type === "package" || selectedNode.value.type === "subpackage") {
        const pkg = selectedNode.value.data;
        return [
          {
            label: "Remove Package",
            icon: "pi pi-trash",
            disabled: pkg?.isBuiltIn,
            command: () => handleRemovePackage(pkg)
          }
        ];
      }
      if (selectedNode.value.type === "class") {
        const classInfo = selectedNode.value.data;
        const isInstantiable = !classInfo.isAbstract && !classInfo.isInterface;
        return [
          {
            label: "Create Instance",
            icon: "pi pi-plus",
            disabled: !isInstantiable,
            command: () => handleCreateInstance(classInfo)
          }
        ];
      }
      return [];
    });
    function handleNodeSelect(node) {
      if (node.type === "class") {
        const classInfo = node.data;
        emit("class-select", classInfo);
      }
    }
    function hasMenu(node) {
      return node.type === "package" || node.type === "subpackage" || node.type === "class";
    }
    function showMenu(event, node) {
      selectedNode.value = node;
      if (hasMenu(node)) contextMenu.value?.show(event);
    }
    function handleCreateInstance(classInfo) {
      if (classInfo.isAbstract || classInfo.isInterface) {
        console.warn("Cannot instantiate abstract class or interface");
        return;
      }
      console.log("Creating instance of:", classInfo.name);
      const context = getActiveContext();
      if (context?.addRootObject && classInfo.eClass) {
        const eClass = classInfo.eClass;
        const created = eClass.getEPackage().getEFactoryInstance().create(eClass);
        context.addRootObject(created);
        return;
      }
      const actions = getActions();
      if (actions) {
        actions.createInstance(classInfo);
      } else {
        emit("create-instance", classInfo);
      }
    }
    function handleDragStart(event, node) {
      if (node.type === "class" && node.draggable) {
        const classInfo = node.data;
        event.dataTransfer?.setData("application/x-eclass", classInfo.qualifiedName);
        event.dataTransfer.effectAllowed = "copy";
        emit("class-drag-start", classInfo, event);
      }
    }
    function handleAddModel() {
      addModelError.value = null;
      showAddModelDialog.value = true;
    }
    function handleRemovePackage(pkg) {
      if (pkg.isBuiltIn) {
        return;
      }
      const ctx = activeContext.value;
      if (ctx?.unregisterPackage) {
        ctx.unregisterPackage(pkg.nsURI);
        return;
      }
      modelRegistry.unregisterPackage(pkg.nsURI);
    }
    function closeAddModelDialog() {
      showAddModelDialog.value = false;
      addModelError.value = null;
    }
    function getSuperTypes(classInfo) {
      try {
        const superTypes = typeof classInfo.eClass.getESuperTypes === "function" ? classInfo.eClass.getESuperTypes() : [];
        if (superTypes && (Array.isArray(superTypes) || superTypes[Symbol.iterator])) {
          return Array.from(superTypes).map((st) => st.getName());
        }
      } catch (e) {
      }
      return [];
    }
    return (_ctx, _cache) => {
      const _directive_tooltip = resolveDirective("tooltip");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createCommentVNode(" Empty state "),
        unref(treeNodes).length === 0 ? (openBlock(), createElementBlock("div", _hoisted_2, [
          _cache[8] || (_cache[8] = createElementVNode(
            "i",
            { class: "pi pi-box" },
            null,
            -1
            /* CACHED */
          )),
          _cache[9] || (_cache[9] = createElementVNode(
            "p",
            null,
            "No models registered",
            -1
            /* CACHED */
          )),
          createVNode(unref(Button), {
            label: "Add Model",
            icon: "pi pi-plus",
            size: "small",
            onClick: handleAddModel
          })
        ])) : (openBlock(), createElementBlock(
          Fragment,
          { key: 1 },
          [
            createCommentVNode(" Model tree "),
            createElementVNode("div", _hoisted_3, [
              createElementVNode("div", _hoisted_4, [
                _cache[10] || (_cache[10] = createElementVNode(
                  "i",
                  { class: "pi pi-search" },
                  null,
                  -1
                  /* CACHED */
                )),
                withDirectives(createElementVNode(
                  "input",
                  {
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(search) ? search.value = $event : null),
                    type: "search",
                    placeholder: "Suchen …",
                    "aria-label": "Modelle durchsuchen",
                    "data-testid": "ModelBrowser.Search",
                    onKeydown: _cache[1] || (_cache[1] = withKeys(($event) => search.value = "", ["escape"]))
                  },
                  null,
                  544
                  /* NEED_HYDRATION, NEED_PATCH */
                ), [
                  [vModelText, unref(search)]
                ])
              ]),
              unref(search).trim() && unref(shownNodes).length === 0 ? (openBlock(), createElementBlock(
                "div",
                _hoisted_5,
                "Nichts gefunden für „" + toDisplayString(unref(search).trim()) + "“",
                1
                /* TEXT */
              )) : createCommentVNode("v-if", true),
              createVNode(unref(Tree), {
                value: unref(shownNodes),
                selectionKeys: unref(selectedKey),
                "onUpdate:selectionKeys": _cache[5] || (_cache[5] = ($event) => isRef(selectedKey) ? selectedKey.value = $event : null),
                expandedKeys: unref(search).trim() ? unref(searchExpandedKeys) : unref(expandedKeys),
                "onUpdate:expandedKeys": _cache[6] || (_cache[6] = (k) => {
                  if (!unref(search).trim()) expandedKeys.value = k;
                }),
                selectionMode: "single",
                onNodeSelect: handleNodeSelect,
                class: "model-tree"
              }, {
                default: withCtx(({ node }) => [
                  createElementVNode("div", {
                    class: normalizeClass(["tree-node", {
                      "is-abstract": node.type === "class" && node.data.isAbstract,
                      "is-interface": node.type === "class" && node.data.isInterface,
                      "is-draggable": node.draggable,
                      "is-attribute": node.type === "attribute",
                      "is-reference": node.type === "reference",
                      "is-containment": node.type === "reference" && node.data.isContainment,
                      "is-constraint": node.type === "constraint",
                      "is-enum": node.type === "enum"
                    }]),
                    draggable: node.draggable,
                    onDragstart: ($event) => handleDragStart($event, node),
                    onContextmenu: withModifiers(($event) => showMenu($event, node), ["prevent"])
                  }, [
                    getIconDataUrl(node.icon) ? (openBlock(), createElementBlock("img", {
                      key: 0,
                      src: getIconDataUrl(node.icon),
                      class: "node-icon node-icon--img",
                      alt: ""
                    }, null, 8, _hoisted_7)) : createCommentVNode("v-if", true),
                    createElementVNode(
                      "span",
                      _hoisted_8,
                      toDisplayString(node.label),
                      1
                      /* TEXT */
                    ),
                    node.type === "class" && node.data.isInterface ? withDirectives((openBlock(), createElementBlock("span", _hoisted_9, [..._cache[11] || (_cache[11] = [
                      createTextVNode(
                        "I",
                        -1
                        /* CACHED */
                      )
                    ])])), [
                      [
                        _directive_tooltip,
                        "Interface",
                        void 0,
                        { top: true }
                      ]
                    ]) : node.type === "class" && node.data.isAbstract ? withDirectives((openBlock(), createElementBlock("span", _hoisted_10, [..._cache[12] || (_cache[12] = [
                      createTextVNode(
                        "A",
                        -1
                        /* CACHED */
                      )
                    ])])), [
                      [
                        _directive_tooltip,
                        "Abstract",
                        void 0,
                        { top: true }
                      ]
                    ]) : createCommentVNode("v-if", true),
                    node.type === "reference" && node.data.isContainment ? withDirectives((openBlock(), createElementBlock("span", _hoisted_11, [..._cache[13] || (_cache[13] = [
                      createTextVNode(
                        "C",
                        -1
                        /* CACHED */
                      )
                    ])])), [
                      [
                        _directive_tooltip,
                        "Containment",
                        void 0,
                        { top: true }
                      ]
                    ]) : createCommentVNode("v-if", true),
                    node.type === "enum" ? withDirectives((openBlock(), createElementBlock("span", _hoisted_12, [..._cache[14] || (_cache[14] = [
                      createTextVNode(
                        "E",
                        -1
                        /* CACHED */
                      )
                    ])])), [
                      [
                        _directive_tooltip,
                        "Enumeration",
                        void 0,
                        { top: true }
                      ]
                    ]) : createCommentVNode("v-if", true),
                    node.type === "constraint" ? withDirectives((openBlock(), createElementBlock("span", _hoisted_13, [
                      createTextVNode(
                        toDisplayString(node.data.expression),
                        1
                        /* TEXT */
                      )
                    ])), [
                      [
                        _directive_tooltip,
                        node.data.expression,
                        void 0,
                        { top: true }
                      ]
                    ]) : createCommentVNode("v-if", true),
                    node.type === "class" && getSuperTypes(node.data).length > 0 ? (openBlock(), createElementBlock(
                      "span",
                      _hoisted_14,
                      " → " + toDisplayString(getSuperTypes(node.data).join(", ")),
                      1
                      /* TEXT */
                    )) : createCommentVNode("v-if", true),
                    node.type === "package" && node.data.isBuiltIn ? (openBlock(), createElementBlock("span", _hoisted_15, " built-in ")) : createCommentVNode("v-if", true),
                    createCommentVNode(" Shown on hover; the click stays here and does not select the row "),
                    hasMenu(node) ? (openBlock(), createElementBlock(
                      "span",
                      {
                        key: 8,
                        class: "node-actions",
                        onClick: _cache[2] || (_cache[2] = withModifiers(() => {
                        }, ["stop"])),
                        onDblclick: _cache[3] || (_cache[3] = withModifiers(() => {
                        }, ["stop"])),
                        onMousedown: _cache[4] || (_cache[4] = withModifiers(() => {
                        }, ["stop"]))
                      },
                      [
                        createElementVNode("button", {
                          class: "node-action",
                          title: "Mehr",
                          onClick: ($event) => showMenu($event, node)
                        }, [..._cache[15] || (_cache[15] = [
                          createElementVNode(
                            "i",
                            { class: "pi pi-ellipsis-h" },
                            null,
                            -1
                            /* CACHED */
                          )
                        ])], 8, _hoisted_16)
                      ],
                      32
                      /* NEED_HYDRATION */
                    )) : createCommentVNode("v-if", true)
                  ], 42, _hoisted_6)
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
        createCommentVNode(" Add Model Dialog "),
        createVNode(unref(Dialog), {
          visible: unref(showAddModelDialog),
          "onUpdate:visible": _cache[7] || (_cache[7] = ($event) => isRef(showAddModelDialog) ? showAddModelDialog.value = $event : null),
          header: "Add Model",
          modal: true,
          style: { width: "400px" }
        }, {
          footer: withCtx(() => [
            createVNode(unref(Button), {
              label: "Close",
              onClick: closeAddModelDialog
            })
          ]),
          default: withCtx(() => [
            unref(addModelError) ? (openBlock(), createBlock(unref(Message), {
              key: 0,
              severity: "error",
              closable: false
            }, {
              default: withCtx(() => [
                createTextVNode(
                  toDisplayString(unref(addModelError)),
                  1
                  /* TEXT */
                )
              ]),
              _: 1
              /* STABLE */
            })) : createCommentVNode("v-if", true),
            _cache[16] || (_cache[16] = createElementVNode(
              "div",
              { class: "add-model-content" },
              [
                createElementVNode("p", null, " To add a model to your workspace: "),
                createElementVNode("ol", null, [
                  createElementVNode("li", null, [
                    createTextVNode("Navigate to a "),
                    createElementVNode("code", null, ".ecore"),
                    createTextVNode(" file in the File Explorer")
                  ]),
                  createElementVNode("li", null, "Right-click on the file"),
                  createElementVNode("li", null, [
                    createTextVNode("Select "),
                    createElementVNode("strong", null, '"Add Model to Workspace"')
                  ])
                ]),
                createElementVNode("p", { class: "hint" }, " The model's EPackage will be registered and its classes will appear here. You can then drag classes to create instances. ")
              ],
              -1
              /* CACHED */
            ))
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

const ModelBrowser = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-94b49152"]]);

function deriveRootEPackages(registryPackages, sourcePackages) {
  if (sourcePackages && sourcePackages.length) return sourcePackages;
  const pkgs = registryPackages ?? [];
  const listed = new Set(pkgs.map((p) => p.ePackage));
  return pkgs.filter((p) => {
    const sup = p.ePackage?.getESuperPackage?.();
    return !sup || !listed.has(sup);
  }).map((p) => p.ePackage);
}
function packagePathOf(eClass) {
  const teile = [];
  let pkg = eClass?.getEPackage?.();
  for (let i = 0; pkg && i < 50; i++) {
    const name = pkg.getName?.();
    if (name) teile.unshift(name);
    pkg = pkg.getESuperPackage?.();
  }
  return teile.join(".");
}
function classLabelWithPackage(eClass) {
  const name = eClass?.getName?.() || "unknown";
  const pfad = packagePathOf(eClass);
  return pfad ? `${name} — ${pfad}` : name;
}
function collectClassesDeep(rootEPackages, includeAbstract = true) {
  const result = [];
  const visit = (pkg, pkgLabel) => {
    const nsURI = pkg.getNsURI?.() || "";
    for (const cls of Array.from(pkg.getEClassifiers?.() ?? [])) {
      if (!("getEAllAttributes" in cls || "getEAttributes" in cls)) continue;
      const name = cls.getName?.() || "";
      if (!name) continue;
      const isAbstract = cls.isAbstract?.() || false;
      if (!includeAbstract && isAbstract) continue;
      result.push({
        eClass: cls,
        qualifiedName: nsURI ? `${nsURI}#//${name}` : `${pkgLabel}.${name}`,
        className: name,
        packageNsURI: nsURI,
        packageName: pkgLabel,
        isAbstract
      });
    }
    for (const sub of Array.from(pkg.getESubpackages?.() ?? [])) {
      visit(sub, `${pkgLabel}.${sub.getName?.() || ""}`);
    }
  };
  rootEPackages.forEach((p) => visit(p, p.getName?.() || ""));
  return result;
}

function iconFor(eClass) {
  return eClass && getIconForClassViaRegistry(eClass) || getClassifierIcon(eClass);
}
function classToPickerItem(cls, grouped) {
  return {
    key: cls.qualifiedName,
    label: cls.className,
    icon: iconFor(cls.eClass),
    styleHints: cls.isAbstract ? { italic: true, tag: "abstract" } : void 0,
    groupKey: grouped ? cls.packageNsURI || cls.packageName : void 0,
    groupLabel: grouped ? cls.packageName : void 0,
    groupIcon: grouped ? "pi pi-folder" : void 0,
    secondaryLabel: grouped ? void 0 : cls.packageName,
    payload: {
      eClass: cls.eClass,
      qualifiedName: cls.qualifiedName,
      className: cls.className,
      packageNsURI: cls.packageNsURI
    }
  };
}
function createClassPickerDataSource(opts) {
  const grouped = opts.grouped ?? false;
  function getRootPackages() {
    const roots = deriveRootEPackages(
      opts.registryPackages?.()?.map?.((p) => p.ePackage ? p : { ePackage: p }),
      opts.sourcePackages?.()
    );
    if (opts.includeEcoreClasses) {
      try {
        const ecore = getEcorePackage();
        if (ecore) return [...roots, ecore];
      } catch {
      }
    }
    return roots;
  }
  function getAllClasses() {
    return collectClassesDeep(getRootPackages(), opts.includeAbstract ?? true);
  }
  return {
    minQueryLength: 0,
    loadInitial() {
      return getAllClasses().map((c) => classToPickerItem(c, grouped));
    },
    search(query) {
      const q = query.toLowerCase();
      return getAllClasses().filter((c) => c.className.toLowerCase().includes(q) || c.packageName.toLowerCase().includes(q)).map((c) => classToPickerItem(c, grouped));
    }
  };
}

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ClassPickerDialog",
  props: {
    visible: { type: Boolean },
    header: { default: "Select Class" },
    viewMode: { default: "tree" },
    includeAbstract: { type: Boolean, default: true },
    sourcePackages: {},
    includeEcoreClasses: { type: Boolean }
  },
  emits: ["update:visible", "select"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const modelRegistry = useSharedModelRegistry();
    const displayMode = computed(() => props.viewMode === "list" ? "flat" : "grouped");
    const dataSource = computed(
      () => createClassPickerDataSource({
        registryPackages: () => modelRegistry.userPackages?.value,
        sourcePackages: () => props.sourcePackages,
        includeAbstract: props.includeAbstract,
        includeEcoreClasses: props.includeEcoreClasses,
        grouped: displayMode.value === "grouped"
      })
    );
    function onSelect(item) {
      const selection = item.payload;
      emit("select", selection);
      emit("update:visible", false);
    }
    function onClose() {
      emit("update:visible", false);
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(unref(PickerDialog), {
        visible: __props.visible,
        header: __props.header,
        placeholder: "Search classes...",
        "display-mode": unref(displayMode),
        "data-source": unref(dataSource),
        "show-search": true,
        "show-keyboard-hints": true,
        onClose,
        onSelect
      }, null, 8, ["visible", "header", "display-mode", "data-source"]);
    };
  }
});

const components = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  ClassPickerDialog: _sfc_main,
  ModelBrowser
}, Symbol.toStringTag, { value: 'Module' }));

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
  context.log.info("Activating Model Browser module...");
  const canonicalRegistry = context.services.get("gene.package.registry");
  if (canonicalRegistry) {
    setCanonicalPackageRegistry(canonicalRegistry);
    context.log.info("Canonical package registry set");
  }
  function trySetupResourceSet() {
    const rs = context.services.get("gene.resourceset");
    if (!rs) return false;
    setSharedResourceSet(rs);
    context.log.info("Shared resource set taken over");
    return true;
  }
  if (!trySetupResourceSet()) {
    setTimeout(trySetupResourceSet, 500);
  }
  context.services.register("ui.model-browser.components", components);
  const registry = useSharedModelRegistry();
  context.log.info(`Model registry initialized with ${registry.allPackages.value.length} packages`);
  function trySetupIconRegistry() {
    const svc = context.services.get("gene.icons.classRegistry");
    if (svc) {
      setIconRegistry(svc);
      if (svc.onIconsChanged) {
        svc.onIconsChanged(() => registry.refreshIcons());
      }
      registry.refreshIcons();
      context.log.info("Subscribed to icon changes");
      return true;
    }
    return false;
  }
  sobaldDienstDa(context, "gene.icons.classRegistry", () => trySetupIconRegistry());
  function trySetViews() {
    const viewsService = context.services.get("gene.views");
    if (viewsService) {
      setViewsService(viewsService);
      return true;
    }
    return false;
  }
  if (!trySetViews()) {
    const interval = setInterval(() => {
      if (trySetViews()) clearInterval(interval);
    }, 100);
  }
  context.services.register("ui.model-browser.composables", {
    useModelRegistry: useModelRegistry,
    useSharedModelRegistry: useSharedModelRegistry,
    loadEcoreFile: registry.loadEcoreFile,
    /*
     * Ein bereits geladenes EPackage eintragen, ohne es neu zu parsen. Wer es
     * aus einer anderen Quelle hat — der XMI-Loader holt Metamodelle ueber
     * seinen URIConverter —, darf es nicht noch einmal einlesen: dann gaebe es
     * zwei Instanzen desselben nsURI, und Vergleiche ueber Identitaet (welche
     * Klasse passt zu dieser Referenz?) gingen ins Leere (#155).
     */
    registerLoadedPackage: registry.registerLoadedPackage,
    refreshIcons: registry.refreshIcons,
    getEcoreResourceSet: registry.getEcoreResourceSet,
    unregisterModelBySourceFile: registry.unregisterModelBySourceFile,
    unloadUserModels: registry.unloadUserModels,
    // Legacy .ecore repair — lives with the loader so every load path can offer
    // "repair & reload" for old files with absolute self-nsURI hrefs.
    repairLegacyEcoreHrefs: repairLegacyEcoreHrefs,
    needsLegacyHrefRepair: needsLegacyHrefRepair,
    // Beschriftung von Klassen mit ihrem Package-Pfad (#104). Über den Dienst
    // statt per Import: Andere Module dürfen ui-model-browser nicht statisch
    // einbinden (siehe __tests__/tsm-module-dependencies.test.ts).
    packagePathOf: packagePathOf,
    classLabelWithPackage: classLabelWithPackage
  });
  const panelRegistry = context.services.get("ui.registry.panels");
  if (panelRegistry) {
    const eventBus = context.services.get("gene.eventbus");
    panelRegistry.register({
      id: "model-browser",
      title: "Models",
      icon: "pi pi-box",
      component: markRaw(ModelBrowser),
      perspectives: ["model-editor", "metamodeler"],
      defaultLocation: "right",
      defaultOrder: 0,
      headerActions: [
        { icon: "pi pi-plus", tooltip: "Add Model", onClick: () => eventBus?.emit("show-add-model-dialog") }
      ]
    });
    context.log.info("Model Browser panel registered");
  }
  const activityRegistry = context.services.get("ui.registry.activities");
  if (activityRegistry) {
    activityRegistry.register({
      id: "model-browser",
      icon: "pi pi-box",
      label: "Models",
      tooltip: "Model Browser",
      panelId: "model-browser",
      order: 20,
      perspectives: ["model-editor", "metamodeler"]
    });
    context.log.info("Model Browser activity registered");
  }
  const commandRegistry = context.services.get("gene.command.registry");
  const keybindingSvc = context.services.get("gene.keybindings");
  if (commandRegistry) {
    const cmds = commandRegistry.registerCommandsFromEcore(modelCommandsEcore, "ui-model-browser");
    if (keybindingSvc) keybindingSvc.registerFromCommands(cmds);
    context.log.info("Model commands registered");
  }
  context.log.info("Model Browser module activated");
}
async function deactivate(context) {
  context.log.info("Deactivating Model Browser module...");
  context.services.unregister("ui.model-browser.components");
  context.services.unregister("ui.model-browser.composables");
  context.log.info("Model Browser module deactivated");
}

export { _sfc_main as ClassPickerDialog, MODEL_ICONS, ModelBrowser, activate, classLabelWithPackage, collectClassesDeep, deactivate, getClassifierIcon, getIconForClassViaRegistry, needsLegacyHrefRepair, packagePathOf, repairLegacyEcoreHrefs, setIconRegistry, setSharedResourceSet, useModelRegistry, useSharedModelRegistry };
//# sourceMappingURL=index.js.map
