const { inject, computed, ref, onMounted, reactive, watch, provide, markRaw } = __tsm__.require('vue');
const { defineComponent, resolveDirective, openBlock, createElementBlock, createCommentVNode, unref, createElementVNode, withDirectives, createVNode, Fragment, createBlock, toDisplayString, withKeys, isRef, normalizeClass, withCtx, createTextVNode, resolveDynamicComponent, renderList } = __tsm__.require('vue');
const { Button, Breadcrumb, InputText, Message, Fieldset, Textarea, Select } = __tsm__.require('primevue');

const _hoisted_1 = { class: "properties-panel" };
const _hoisted_2 = {
  key: 0,
  class: "panel-header"
};
const _hoisted_3 = { class: "header-actions" };
const _hoisted_4 = {
  key: 1,
  class: "empty-state"
};
const _hoisted_5 = { class: "panel-content" };
const _hoisted_6 = { class: "object-info" };
const _hoisted_7 = { class: "class-name" };
const _hoisted_8 = { class: "instance-name" };
const _hoisted_9 = {
  key: 0,
  class: "dirty-indicator",
  title: "Unsaved changes"
};
const _hoisted_10 = { class: "xmi-id-row" };
const _hoisted_11 = {
  key: 1,
  class: "xmi-id-row"
};
const _hoisted_12 = { class: "xmi-id-label" };
const _hoisted_13 = { class: "xmi-id-value" };
const _hoisted_14 = {
  key: 3,
  class: "section-group"
};
const _hoisted_15 = {
  key: 0,
  class: "empty-features"
};
const _hoisted_16 = {
  key: 0,
  class: "section-group"
};
const _hoisted_17 = {
  key: 1,
  class: "section-group"
};
const _hoisted_18 = {
  key: 3,
  class: "section-group"
};
const _hoisted_19 = {
  key: 4,
  class: "section-group"
};
const _hoisted_20 = { class: "operations-list" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "PropertiesPanel",
  props: {
    context: {}
  },
  setup(__props) {
    const OCL_SOURCES = ["http://www.eclipse.org/fennec/m2x/ocl/1.0", "http://www.eclipse.org/emf/2002/Ecore/OCL", "http://www.eclipse.org/OCL/Pivot"];
    function isOclSource(s) {
      return !!s && OCL_SOURCES.includes(s);
    }
    let problemsServiceModule = null;
    async function loadProblemsService() {
      if (!problemsServiceModule) {
        try {
          problemsServiceModule = await import('ui-problems-panel');
        } catch {
          problemsServiceModule = null;
        }
      }
      return problemsServiceModule?.useSharedProblemsService?.();
    }
    let coclLoaderModule = null;
    async function loadCoclLoader() {
      if (!coclLoaderModule) {
        try {
          coclLoaderModule = await import('ui-problems-panel');
        } catch {
          coclLoaderModule = null;
        }
      }
      return coclLoaderModule;
    }
    const props = __props;
    const tsm = inject("tsm");
    const injectedContext = inject(/* @__PURE__ */ Symbol.for("gene:editorContext"), null);
    const ctx = computed(() => props.context ?? injectedContext ?? null);
    function getActions() {
      return tsm?.getService("gene.workspace.actions");
    }
    const instanceTreeComposables = tsm?.getService("ui.instance-tree.composables");
    const getXmiId = instanceTreeComposables?.getXmiId;
    const setXmiId = instanceTreeComposables?.setXmiId;
    const generateXmiId = instanceTreeComposables?.generateXmiId;
    const instanceComponents = tsm?.getService("ui.instance.components");
    const PropertyField = instanceComponents?.PropertyField;
    const DerivedField = instanceComponents?.DerivedField;
    const CoclDerivedField = instanceComponents?.CoclDerivedField;
    const OperationField = instanceComponents?.OperationField;
    const OperationParameterDialog = instanceComponents?.OperationParameterDialog;
    const instanceComposables = tsm?.getService("ui.instance.composables");
    const useInstanceEditor = instanceComposables?.useInstanceEditor;
    const GENE_EDITOR_CONTEXT_KEY = instanceComposables?.GENE_EDITOR_CONTEXT_KEY;
    const modelRegistry = tsm?.getService("ui.model-browser.composables")?.useSharedModelRegistry();
    const problemsService = ref(null);
    const coclLoader = ref(null);
    onMounted(async () => {
      problemsService.value = await loadProblemsService();
      coclLoader.value = await loadCoclLoader();
    });
    const selectedObject = computed(() => {
      return ctx.value?.selectedObject?.value ?? null;
    });
    const rootPackage = computed(() => {
      void ctx.value?.version?.value;
      return ctx.value?.rootPackage?.value ?? null;
    });
    const currentEClass = computed(() => selectedObject.value?.eClass() ?? null);
    const editor = computed(() => {
      if (!selectedObject.value) return null;
      const isMetamodelMode = ctx.value?.mode === "metamodel";
      const ed = useInstanceEditor({
        eObject: selectedObject.value,
        eClass: currentEClass.value ?? void 0,
        isNew: false,
        includeEcoreFeatures: isMetamodelMode
      });
      return ed;
    });
    const className = computed(() => {
      return currentEClass.value?.getName() ?? "Unknown";
    });
    const instanceName = computed(() => {
      if (!selectedObject.value) return "";
      const nameAttr = currentEClass.value?.getEStructuralFeature("name");
      if (nameAttr) {
        const name = selectedObject.value.eGet(nameAttr);
        if (name) return String(name);
      }
      return "Instance";
    });
    const xmiId = computed(() => {
      if (!selectedObject.value) return null;
      void ctx.value?.version?.value;
      return getXmiId(selectedObject.value);
    });
    const primaryKeyId = computed(() => {
      if (!selectedObject.value || !currentEClass.value) return null;
      const eClass = currentEClass.value;
      if (typeof eClass.getEIDAttribute === "function") {
        const eidAttr = eClass.getEIDAttribute();
        if (eidAttr) {
          const val = selectedObject.value.eGet(eidAttr);
          if (val) return { name: eidAttr.getName(), value: String(val) };
        }
      }
      const idAttr = eClass.getEStructuralFeature("id");
      if (idAttr) {
        const val = selectedObject.value.eGet(idAttr);
        if (val) return { name: "id", value: String(val) };
      }
      return null;
    });
    const editingXmiId = ref(false);
    const editXmiIdValue = ref("");
    function startEditXmiId() {
      editXmiIdValue.value = xmiId.value || "";
      editingXmiId.value = true;
    }
    function saveXmiId() {
      if (selectedObject.value && editXmiIdValue.value.trim()) {
        setXmiId(selectedObject.value, editXmiIdValue.value.trim());
        ctx.value?.triggerUpdate?.();
      }
      editingXmiId.value = false;
    }
    function cancelEditXmiId() {
      editingXmiId.value = false;
    }
    function handleGenerateXmiId() {
      if (selectedObject.value) {
        generateXmiId(selectedObject.value);
        ctx.value?.triggerUpdate?.();
      }
    }
    function getObjectLabel(obj) {
      const eClass = obj.eClass();
      const nameAttr = eClass.getEStructuralFeature("name");
      if (nameAttr) {
        const name = obj.eGet(nameAttr);
        if (name) return String(name);
      }
      return eClass.getName();
    }
    const breadcrumbItems = computed(() => {
      if (!selectedObject.value) return [];
      const items = [];
      let current = selectedObject.value;
      while (current) {
        items.unshift({
          label: getObjectLabel(current),
          data: current
        });
        current = current.eContainer();
      }
      return items.slice(0, -1).map((item) => ({
        label: item.label,
        command: () => handleNavigate(item.data)
      }));
    });
    const breadcrumbHome = computed(() => ({
      icon: "pi pi-home",
      command: () => {
        if (breadcrumbItems.value.length > 0) {
          const rootItem = breadcrumbItems.value[0];
          if (rootItem.command) rootItem.command();
        }
      }
    }));
    const attributeFeatures = computed(() => editor.value?.attributes.value ?? []);
    const referenceFeatures = computed(() => editor.value?.references.value ?? []);
    const derivedAttributeFeatures = computed(() => editor.value?.derivedAttributes.value ?? []);
    const derivedReferenceFeatures = computed(() => editor.value?.derivedReferences.value ?? []);
    function getAnnotationsFromElement(element) {
      let annotations = element.getEAnnotations?.();
      if (annotations && (Array.isArray(annotations) || annotations.data)) {
        return annotations.data ?? annotations;
      }
      const eClass = element.eClass?.();
      if (eClass) {
        const annotationsFeature = eClass.getEStructuralFeature?.("eAnnotations");
        if (annotationsFeature) {
          annotations = element.eGet?.(annotationsFeature);
          if (annotations) {
            return annotations.data ?? annotations ?? [];
          }
        }
      }
      return [];
    }
    function getElementName(element) {
      let name = element.getName?.();
      if (name) return name;
      const eClass = element.eClass?.();
      if (eClass) {
        const nameFeature = eClass.getEStructuralFeature?.("name");
        if (nameFeature) {
          name = element.eGet?.(nameFeature);
          if (name) return name;
        }
      }
      if (element.eSettings instanceof Map) {
        name = element.eSettings.get("name");
        if (name) return name;
      }
      return "unnamed";
    }
    function getAllOperations(eClass) {
      if (typeof eClass.getEAllOperations === "function") {
        const ops = eClass.getEAllOperations();
        if (ops) return Array.isArray(ops) ? ops : ops.data ?? [];
      }
      const metaClass = eClass.eClass?.();
      if (metaClass) {
        const opsFeature = metaClass.getEStructuralFeature?.("eOperations");
        if (opsFeature) {
          const ops = eClass.eGet?.(opsFeature);
          if (ops) {
            const ownOps = Array.isArray(ops) ? ops : ops.data ?? [];
            const allOps = [...ownOps];
            const superTypesFeature = metaClass.getEStructuralFeature?.("eSuperTypes");
            if (superTypesFeature) {
              const supers = eClass.eGet?.(superTypesFeature);
              const superList = supers ? Array.isArray(supers) ? supers : supers.data ?? [] : [];
              for (const superType of superList) {
                allOps.push(...getAllOperations(superType));
              }
            }
            return allOps;
          }
        }
      }
      return [];
    }
    function getAnnotationSource(annotation) {
      const annClass = annotation.eClass?.();
      if (annClass) {
        const sourceFeature = annClass.getEStructuralFeature?.("source");
        if (sourceFeature) {
          const s = annotation.eGet?.(sourceFeature);
          if (s) return String(s);
        }
      }
      if (annotation.eSettings instanceof Map) {
        const s = annotation.eSettings.get("source");
        if (s) return String(s);
      }
      return annotation.getSource?.() ?? annotation.source;
    }
    function getMapEntryKey(entry) {
      if (!entry) return null;
      if ("key" in entry) return entry.key;
      const eSettings = entry.eSettings;
      if (eSettings instanceof Map) return eSettings.get("key") ?? null;
      if (typeof entry.eGet === "function") {
        const ec = entry.eClass?.();
        if (ec) {
          const kf = ec.getEStructuralFeature?.("key");
          if (kf) return entry.eGet(kf);
        }
      }
      if (typeof entry.getKey === "function") return entry.getKey();
      return null;
    }
    function getMapEntryValue(entry) {
      if (!entry) return null;
      if ("value" in entry) return entry.value;
      const eSettings = entry.eSettings;
      if (eSettings instanceof Map) return eSettings.get("value") ?? null;
      if (typeof entry.eGet === "function") {
        const ec = entry.eClass?.();
        if (ec) {
          const vf = ec.getEStructuralFeature?.("value");
          if (vf) return entry.eGet(vf);
        }
      }
      if (typeof entry.getValue === "function") return entry.getValue();
      return null;
    }
    function getAnnotationDetailValue(annotation, targetKey) {
      const annClass = annotation.eClass?.();
      let details = null;
      if (annClass) {
        const detailsFeature = annClass.getEStructuralFeature?.("details");
        if (detailsFeature) {
          details = annotation.eGet?.(detailsFeature);
        }
      }
      if (!details) {
        details = annotation.getDetails?.() ?? annotation.details;
      }
      if (!details) return void 0;
      if (typeof details.getByKey === "function") {
        try {
          const val = details.getByKey(targetKey);
          if (val !== void 0 && val !== null) return String(val);
        } catch {
        }
      }
      const entries = [];
      if (Array.isArray(details.data)) {
        entries.push(...details.data);
      } else if (Array.isArray(details)) {
        entries.push(...details);
      } else if (typeof details.size === "function") {
        for (let i = 0; i < details.size(); i++) {
          entries.push(details.get(i));
        }
      }
      for (const entry of entries) {
        if (getMapEntryKey(entry) === targetKey) {
          return getMapEntryValue(entry) ?? void 0;
        }
      }
      return void 0;
    }
    const CONSTRAINT_META_SUFFIXES = [".severity", ".role", ".description"];
    const CONSTRAINT_SEVERITIES = ["TRACE", "INFO", "WARN", "ERROR", "FATAL"];
    const CONSTRAINT_ROLES = ["VALIDATION", "DERIVED", "REFERENCE_FILTER"];
    function getDetailsEMap(annotation) {
      const ec = annotation?.eClass?.();
      const sf = ec?.getEStructuralFeature?.("details");
      return sf && annotation.eGet?.(sf) || annotation?.getDetails?.() || null;
    }
    function emapPutByKey(map, key, value) {
      if (!map) return;
      if (typeof map.putByKey === "function") map.putByKey(key, value);
      else if (typeof map.set === "function") map.set(key, value);
    }
    function emapRemoveByKey(map, key) {
      if (!map) return;
      if (typeof map.removeByKey === "function") map.removeByKey(key);
      else if (typeof map.delete === "function") map.delete(key);
    }
    const selectedConstraint = computed(() => {
      const obj = selectedObject.value;
      if (!obj || obj.eClass?.()?.getName?.() !== "EStringToStringMapEntry") return null;
      const annotation = obj.eContainer?.();
      if (!annotation || !isOclSource(getAnnotationSource(annotation))) return null;
      const name = getMapEntryKey(obj);
      if (!name || CONSTRAINT_META_SUFFIXES.some((s) => name.endsWith(s))) return null;
      return {
        annotation,
        name,
        expression: getMapEntryValue(obj) ?? "",
        severity: getAnnotationDetailValue(annotation, `${name}.severity`) ?? "ERROR",
        role: getAnnotationDetailValue(annotation, `${name}.role`) ?? "VALIDATION",
        description: getAnnotationDetailValue(annotation, `${name}.description`) ?? ""
      };
    });
    const constraintForm = reactive({ name: "", expression: "", severity: "ERROR", role: "VALIDATION", description: "" });
    watch(selectedConstraint, (c) => {
      if (c) {
        constraintForm.name = c.name;
        constraintForm.expression = c.expression;
        constraintForm.severity = c.severity;
        constraintForm.role = c.role;
        constraintForm.description = c.description;
      }
    }, { immediate: true });
    function findDetailEntry(annotation, key) {
      const details = getDetailsEMap(annotation);
      if (!details) return null;
      const entries = [];
      if (Array.isArray(details.data)) entries.push(...details.data);
      else if (Array.isArray(details)) entries.push(...details);
      else if (typeof details.size === "function") {
        for (let i = 0; i < details.size(); i++) entries.push(details.get(i));
      }
      return entries.find((e) => getMapEntryKey(e) === key) ?? null;
    }
    function commitConstraint() {
      const c = selectedConstraint.value;
      if (!c) return;
      const details = c.annotation?.getDetails?.();
      if (!details) return;
      const oldName = c.name;
      const newName = (constraintForm.name || "").trim() || oldName;
      if (newName !== oldName) {
        emapRemoveByKey(details, oldName);
        for (const suffix of CONSTRAINT_META_SUFFIXES) emapRemoveByKey(details, `${oldName}${suffix}`);
      }
      emapPutByKey(details, newName, constraintForm.expression);
      emapPutByKey(details, `${newName}.severity`, constraintForm.severity);
      emapPutByKey(details, `${newName}.role`, constraintForm.role);
      if (constraintForm.description) emapPutByKey(details, `${newName}.description`, constraintForm.description);
      else emapRemoveByKey(details, `${newName}.description`);
      ctx.value?.markDirty?.();
      ctx.value?.triggerUpdate?.();
      if (newName !== oldName) {
        const newEntry = findDetailEntry(c.annotation, newName);
        if (newEntry && ctx.value?.selectObject) ctx.value.selectObject(newEntry);
      }
    }
    const operations = computed(() => {
      const eClass = currentEClass.value;
      if (!eClass) return [];
      const allOps = getAllOperations(eClass);
      return allOps.filter((op) => {
        try {
          const annotations = getAnnotationsFromElement(op);
          for (const annotation of annotations) {
            const source = getAnnotationSource(annotation);
            if (isOclSource(source)) {
              return true;
            }
          }
          return false;
        } catch (e) {
          return false;
        }
      });
    });
    const showParameterDialog = ref(false);
    const selectedOperation = ref(null);
    const operationCallback = ref(null);
    const coclDerivedConstraints = ref([]);
    async function loadCoclDerivedConstraints() {
      coclDerivedConstraints.value = [];
      if (!selectedObject.value || !coclLoader.value?.getConstraintsForClass) {
        return;
      }
      try {
        const eClass = selectedObject.value.eClass();
        const className2 = eClass.getName();
        const pkg = eClass.getEPackage();
        const pkgName = pkg?.getName();
        const fullClassName = pkgName ? `${pkgName}.${className2}` : className2;
        const allConstraints = [
          ...coclLoader.value.getConstraintsForClass?.(fullClassName, "DERIVED") || [],
          ...coclLoader.value.getConstraintsForClass?.(className2, "DERIVED") || []
        ];
        const ecoreDerivedFeatureNames = /* @__PURE__ */ new Set([
          ...derivedAttributeFeatures.value.map((f) => f.getName()),
          ...derivedReferenceFeatures.value.map((f) => f.getName())
        ]);
        const uniqueConstraints = /* @__PURE__ */ new Map();
        for (const constraint of allConstraints) {
          const key = constraint.featureName || constraint.name;
          if (ecoreDerivedFeatureNames.has(key)) continue;
          if (!uniqueConstraints.has(key)) {
            uniqueConstraints.set(key, constraint);
          }
        }
        coclDerivedConstraints.value = Array.from(uniqueConstraints.values());
      } catch (e) {
        console.warn("[PropertiesPanel] Error loading C-OCL DERIVED constraints:", e);
      }
    }
    watch(selectedObject, () => {
      loadCoclDerivedConstraints();
    }, { immediate: true });
    const hasAttributes = computed(() => attributeFeatures.value.length > 0);
    const hasReferences = computed(() => referenceFeatures.value.length > 0);
    const hasDerivedFeatures = computed(
      () => derivedAttributeFeatures.value.length > 0 || derivedReferenceFeatures.value.length > 0 || coclDerivedConstraints.value.length > 0
    );
    const hasOperations = computed(() => operations.value.length > 0);
    const hasFeatures = computed(() => hasAttributes.value || hasReferences.value || hasDerivedFeatures.value || hasOperations.value);
    const modelVersion = computed(() => ctx.value?.version?.value ?? 0);
    function getFeatureValue(feature) {
      void modelVersion.value;
      return editor.value?.getValue(feature);
    }
    function setFeatureValue(feature, value) {
      editor.value?.setValue(feature, value);
      if (selectedObject.value && "isID" in feature && typeof feature.isID === "function" && feature.isID()) {
        if (value !== null && value !== void 0 && value !== "") {
          setXmiId?.(selectedObject.value, String(value));
        }
        ctx.value?.triggerUpdate?.();
      }
      if (ctx.value?.markDirty) {
        ctx.value.markDirty();
      }
      if (ctx.value?.triggerUpdate) {
        ctx.value.triggerUpdate();
      }
    }
    function getFeatureError(feature) {
      return editor.value?.errors.value.get(feature.getName());
    }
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
    function getReferenceType(ref2) {
      if (typeof ref2.getEReferenceType === "function") {
        try {
          const result = ref2.getEReferenceType();
          if (result) return result;
        } catch {
        }
      }
      if (typeof ref2.getEType === "function") {
        const eType = ref2.getEType();
        if (eType) {
          if (typeof eType.getEAllStructuralFeatures === "function") {
            return eType;
          }
          try {
            const metaClass = eType.eClass?.();
            if (metaClass) {
              const metaName = metaClass.getName?.();
              if (metaName === "EClass") {
                return eType;
              }
            }
          } catch {
          }
          if (typeof eType.eIsProxy === "function" && eType.eIsProxy()) {
            return resolveProxyType(eType);
          }
        }
      }
      return resolveTypeByName(ref2);
    }
    function resolveProxyType(eType) {
      const proxyURI = eType.eProxyURI?.()?.toString?.() || "";
      const hashIdx = proxyURI.indexOf("#//");
      if (hashIdx >= 0) {
        const nsURI = proxyURI.substring(0, hashIdx);
        const className2 = proxyURI.substring(hashIdx + 3);
        return findClassInRegistry(nsURI, className2);
      }
      const simpleHashIdx = proxyURI.indexOf("#");
      if (simpleHashIdx >= 0) {
        const nsURI = proxyURI.substring(0, simpleHashIdx);
        const className2 = proxyURI.substring(simpleHashIdx + 1).replace(/^\/\//, "");
        return findClassInRegistry(nsURI, className2);
      }
      return null;
    }
    function findClassInRegistry(nsURI, className2) {
      if (!modelRegistry?.allPackages?.value) return null;
      for (const pkg of modelRegistry.allPackages.value) {
        if (pkg.nsURI === nsURI) {
          if (modelRegistry.getAllClasses) {
            const cls2 = modelRegistry.getAllClasses(pkg).find((c) => c.name === className2);
            if (cls2?.eClass) return cls2.eClass;
          }
          const cls = modelRegistry.getConcreteClasses(pkg).find((c) => c.name === className2);
          if (cls?.eClass) return cls.eClass;
          const classifier = pkg.ePackage?.getEClassifier?.(className2);
          if (classifier && typeof classifier.getEAllStructuralFeatures === "function") {
            return classifier;
          }
        }
      }
      return null;
    }
    function resolveTypeByName(ref2) {
      try {
        const refClass = ref2.eClass?.();
        if (refClass) {
          const eTypeFeature = refClass.getEStructuralFeature?.("eType");
          if (eTypeFeature) {
            const eType = ref2.eGet?.(eTypeFeature);
            if (eType) {
              if (typeof eType.eIsProxy === "function" && eType.eIsProxy()) {
                return resolveProxyType(eType);
              }
              const metaName = eType.eClass?.()?.getName?.();
              if (metaName === "EClass") return eType;
            }
          }
        }
      } catch {
      }
      return null;
    }
    function isClassAbstract(eClass) {
      if (typeof eClass.isAbstract === "function") {
        return eClass.isAbstract();
      }
      try {
        const metaClass = eClass.eClass?.();
        if (metaClass) {
          const abstractFeature = metaClass.getEStructuralFeature?.("abstract");
          if (abstractFeature) {
            return eClass.eGet?.(abstractFeature) ?? false;
          }
        }
      } catch {
      }
      return false;
    }
    function isClassInterface(eClass) {
      if (typeof eClass.isInterface === "function") {
        return eClass.isInterface();
      }
      try {
        const metaClass = eClass.eClass?.();
        if (metaClass) {
          const interfaceFeature = metaClass.getEStructuralFeature?.("interface");
          if (interfaceFeature) {
            return eClass.eGet?.(interfaceFeature) ?? false;
          }
        }
      } catch {
      }
      return false;
    }
    function getAvailableObjects(feature) {
      const ref2 = feature;
      const containment = ref2.isContainment();
      if (containment) {
        return [];
      }
      const refType = getReferenceType(ref2);
      if (!refType) {
        return [];
      }
      if (ctx.value?.mode === "metamodel" && rootPackage.value) {
        return collectObjectsFromPackage(rootPackage.value, refType);
      }
      if (isEcoreMetaType(refType) && modelRegistry?.allPackages?.value) {
        return collectEcoreMetaObjects(refType, selectedObject.value);
      }
      return ctx.value?.getAllObjectsOfType?.(refType) ?? [];
    }
    function isEcoreMetaType(refType) {
      try {
        const uri = refType.getEPackage?.()?.getNsURI?.();
        return uri === "http://www.eclipse.org/emf/2002/Ecore";
      } catch {
        return false;
      }
    }
    function collectEcoreMetaObjects(refType, currentObj) {
      const typeName = refType.getName?.() ?? "";
      const wantsFeature = typeName === "EStructuralFeature" || typeName === "EAttribute" || typeName === "EReference";
      const wantsClass = typeName === "EClass";
      const result = [];
      let targetClasses = [];
      try {
        const tcRaw = currentObj?.eGet?.("targetClasses");
        if (tcRaw) {
          targetClasses = Array.isArray(tcRaw) ? tcRaw : typeof tcRaw[Symbol.iterator] === "function" ? Array.from(tcRaw) : [];
        }
      } catch {
      }
      for (const pkg of modelRegistry.allPackages.value) {
        if (pkg.isBuiltIn) continue;
        const classes = modelRegistry.getAllClasses(pkg);
        for (const classInfo of classes) {
          const eClass = classInfo.eClass;
          if (wantsClass) {
            if (!result.includes(eClass)) result.push(eClass);
          } else if (wantsFeature) {
            if (targetClasses.length > 0 && !targetClasses.includes(eClass)) continue;
            const features = eClass.getEStructuralFeatures?.() ?? [];
            for (const f of features) {
              if (!result.includes(f)) result.push(f);
            }
          }
        }
      }
      return result;
    }
    function collectObjectsFromPackage(pkg, targetType) {
      const result = [];
      const seen = /* @__PURE__ */ new Set();
      function matches(obj) {
        const objClass = obj.eClass();
        if (objClass === targetType) return true;
        try {
          const name = objClass.getName?.();
          const tName = targetType.getName?.();
          if (name && tName && name === tName) return true;
          const supers = objClass.getESuperTypes?.() || [];
          for (const s of supers) {
            if (s === targetType || s.getName?.() === tName) return true;
          }
        } catch {
        }
        return false;
      }
      function collect(container) {
        if (seen.has(container)) return;
        seen.add(container);
        const classifiers = container.getEClassifiers?.() || [];
        for (const c of classifiers) {
          if (!seen.has(c) && matches(c)) {
            seen.add(c);
            result.push(c);
          }
        }
        const subPkgs = container.getESubpackages?.() || [];
        for (const sub of subPkgs) {
          collect(sub);
        }
      }
      collect(pkg);
      return result;
    }
    function getValidChildClasses(feature) {
      const ref2 = feature;
      if (!ref2.isContainment()) return [];
      const refType = getReferenceType(ref2);
      if (!refType) return [];
      const validClasses = [];
      if (!isClassAbstract(refType) && !isClassInterface(refType)) {
        validClasses.push(refType);
      }
      for (const pkg of modelRegistry.allPackages.value) {
        const concreteClasses = modelRegistry.getConcreteClasses(pkg);
        for (const classInfo of concreteClasses) {
          if (isSubtypeOf(classInfo.eClass, refType)) {
            if (!validClasses.includes(classInfo.eClass)) {
              validClasses.push(classInfo.eClass);
            }
          }
        }
      }
      const beschriftung = (c) => tsm?.getService("ui.model-browser.composables")?.classLabelWithPackage?.(c) ?? c.getName?.() ?? "";
      return validClasses.sort((a, b) => beschriftung(a).localeCompare(beschriftung(b), "de"));
    }
    async function handleSave() {
      if (!editor.value?.validate()) {
        return;
      }
      editor.value.save();
    }
    function handleReset() {
      editor.value?.reset();
    }
    function handleCreate(eClass, feature) {
      if (!selectedObject.value) return;
      if (ctx.value?.mode === "metamodel" && ctx.value.createChild) {
        ctx.value.createChild(selectedObject.value, feature, eClass);
        if (ctx.value.triggerUpdate) ctx.value.triggerUpdate();
        return;
      }
      ctx.value?.createChildInSelected?.(eClass, feature);
    }
    function handleNavigate(obj) {
      ctx.value?.selectObject?.(obj);
    }
    function handleSearch(feature, callback) {
      const actions = getActions();
      if (!actions) return;
      const refType = getReferenceType(feature);
      if (refType && ctx.value?.mode === "metamodel" && rootPackage.value) {
        const candidates = collectObjectsFromPackage(rootPackage.value, refType);
        actions.openSearchDialog({ feature, resource: null, callback, candidates });
        return;
      }
      if (refType && isEcoreMetaType(refType) && modelRegistry?.allPackages?.value) {
        const candidates = collectEcoreMetaObjects(refType, selectedObject.value);
        actions.openSearchDialog({ feature, resource: null, callback, candidates });
        return;
      }
      const resource = ctx.value?.mode === "metamodel" ? rootPackage.value?.eResource?.() ?? null : ctx.value?.activeResource?.value ?? null;
      if (!resource) return;
      actions.openSearchDialog({ feature, resource, callback });
    }
    function getOclFilter(feature) {
      const featureName = feature.getName();
      if (coclLoader.value?.getReferenceFilterConstraint && selectedObject.value) {
        try {
          const eClass = selectedObject.value.eClass();
          const className2 = eClass.getName();
          const pkg = eClass.getEPackage();
          const pkgName = pkg?.getName();
          const fullClassName = pkgName ? `${pkgName}.${className2}` : className2;
          let constraint = coclLoader.value.getReferenceFilterConstraint(fullClassName, featureName);
          if (!constraint) {
            constraint = coclLoader.value.getReferenceFilterConstraint(className2, featureName);
          }
          if (constraint) {
            return constraint.expression;
          }
        } catch (e) {
          console.warn("[PropertiesPanel] Error getting C-OCL reference filter:", e);
        }
      }
      try {
        const annotations = getAnnotationsFromElement(feature);
        for (const annotation of annotations) {
          const source = getAnnotationSource(annotation);
          if (isOclSource(source)) {
            const value = getAnnotationDetailValue(annotation, "referenceFilter");
            if (value) return value;
          }
        }
      } catch (e) {
        console.warn("[PropertiesPanel] Error getting OCL referenceFilter:", e);
      }
      return void 0;
    }
    provide(GENE_EDITOR_CONTEXT_KEY, {
      getAvailableObjects,
      getValidChildClasses,
      getOclFilter,
      problemsService: problemsService.value,
      // Reaktive Variante: problemsService laedt asynchron (onMounted) — der
      // obige Snapshot ist beim fruehen provide() noch null und bleibt es.
      // Die Widget-Bridge liest deshalb den Ref.
      problemsServiceRef: problemsService,
      handleNavigate,
      handleSearch,
      mode: ctx.value?.mode ?? "instance",
      rootPackage: rootPackage.value,
      // Wert-Zugriff + Aktionen fuer die UiModel-Widget-Bridge (ui-uimodel-forms):
      // die Bridge rendert PropertyField ausserhalb dieses Templates und braucht
      // dieselben Pfade fuer Lesen/Schreiben/Fehler wie die bisherigen Sektionen.
      getFeatureValue,
      setFeatureValue,
      getFeatureError,
      handleCreate,
      handleOclBlocked,
      // Objektbewusste Varianten (uimodel ForEach/GroupWidget, emf.ts.ui#6):
      // im Body eines ForEach ist das Ziel-Objekt ein Collection-Element,
      // NICHT das selektierte Objekt — der Editor-Pfad gilt nur fuer dieses.
      getFeatureValueOn: (obj, feature) => {
        if (obj === selectedObject.value) return getFeatureValue(feature);
        void modelVersion.value;
        try {
          return obj.eGet(feature);
        } catch {
          return void 0;
        }
      },
      setFeatureValueOn: (obj, feature, value) => {
        if (obj === selectedObject.value) {
          setFeatureValue(feature, value);
          return;
        }
        try {
          obj.eSet(feature, value);
        } catch {
          return;
        }
        ctx.value?.markDirty?.();
        ctx.value?.triggerUpdate?.();
      },
      // Reaktive Modell-Version (EMF-Content-Adapter → triggerUpdate): die
      // UiModel-View koppelt daran die Invalidierung des OCL-Expression-Caches.
      modelVersion
    });
    const uimodelFormsRef = ref(tsm?.getService("ui.uimodel.forms") ?? null);
    if (!uimodelFormsRef.value && tsm) {
      let attempts = 0;
      const poll = setInterval(() => {
        const svc = tsm.getService("ui.uimodel.forms");
        if (svc || ++attempts > 50) {
          if (svc) uimodelFormsRef.value = svc;
          clearInterval(poll);
        }
      }, 100);
    }
    const uimodelFlag = computed(() => uimodelFormsRef.value?.useUimodelPropertiesFlag?.());
    const UimodelPropertiesView = computed(() => uimodelFormsRef.value?.UimodelPropertiesView ?? null);
    const useUimodelRendering = computed(
      () => !!(uimodelFlag.value?.enabled?.value && UimodelPropertiesView.value && (ctx.value?.mode ?? "instance") === "instance")
    );
    function handleOclBlocked(object, reason) {
      if (problemsService.value?.addIssue) {
        problemsService.value.addIssue({
          severity: "warning",
          message: `Reference assignment blocked: ${reason}`,
          source: "ocl-filter",
          object,
          objectLabel: getObjectLabel(object),
          eClassName: object.eClass().getName()
        });
      }
      const actions = getActions();
      if (actions) {
        actions.showProblemsPanel();
      } else {
        const eventBus = tsm?.getService("gene.eventbus");
        if (eventBus) {
          eventBus.emit("show-problems");
        }
      }
    }
    function handleOpenParameterDialog(operation, callback) {
      selectedOperation.value = operation;
      operationCallback.value = callback;
      showParameterDialog.value = true;
    }
    function handleExecuteWithParams(params) {
      if (operationCallback.value) {
        operationCallback.value(params);
      }
      selectedOperation.value = null;
      operationCallback.value = null;
    }
    function handleCancelParameterDialog() {
      selectedOperation.value = null;
      operationCallback.value = null;
    }
    return (_ctx, _cache) => {
      const _directive_tooltip = resolveDirective("tooltip");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createCommentVNode(" Header (only shown when dirty — buttons for reset/save) "),
        unref(editor)?.isDirty.value ? (openBlock(), createElementBlock("div", _hoisted_2, [
          createElementVNode("div", _hoisted_3, [
            withDirectives(createVNode(
              unref(Button),
              {
                icon: "pi pi-refresh",
                text: "",
                rounded: "",
                size: "small",
                onClick: handleReset
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [
                _directive_tooltip,
                "Reset",
                void 0,
                { bottom: true }
              ]
            ]),
            withDirectives(createVNode(
              unref(Button),
              {
                icon: "pi pi-save",
                text: "",
                rounded: "",
                size: "small",
                onClick: handleSave
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [
                _directive_tooltip,
                "Save",
                void 0,
                { bottom: true }
              ]
            ])
          ])
        ])) : createCommentVNode("v-if", true),
        createCommentVNode(" No selection "),
        !unref(selectedObject) ? (openBlock(), createElementBlock("div", _hoisted_4, [..._cache[7] || (_cache[7] = [
          createElementVNode(
            "i",
            { class: "pi pi-file-edit" },
            null,
            -1
            /* CACHED */
          ),
          createElementVNode(
            "p",
            null,
            "No object selected",
            -1
            /* CACHED */
          ),
          createElementVNode(
            "p",
            { class: "hint" },
            "Select an object in the instance tree to edit its properties",
            -1
            /* CACHED */
          )
        ])])) : (openBlock(), createElementBlock(
          Fragment,
          { key: 2 },
          [
            createCommentVNode(" Properties content "),
            createElementVNode("div", _hoisted_5, [
              createCommentVNode(" Breadcrumbs "),
              unref(breadcrumbItems).length > 0 ? (openBlock(), createBlock(unref(Breadcrumb), {
                key: 0,
                model: unref(breadcrumbItems),
                home: unref(breadcrumbHome),
                class: "instance-breadcrumb"
              }, null, 8, ["model", "home"])) : createCommentVNode("v-if", true),
              createCommentVNode(" Object info "),
              createElementVNode("div", _hoisted_6, [
                createElementVNode(
                  "span",
                  _hoisted_7,
                  toDisplayString(unref(className)),
                  1
                  /* TEXT */
                ),
                createElementVNode(
                  "span",
                  _hoisted_8,
                  toDisplayString(unref(instanceName)),
                  1
                  /* TEXT */
                ),
                unref(editor)?.isDirty.value ? (openBlock(), createElementBlock("span", _hoisted_9, "*")) : createCommentVNode("v-if", true)
              ]),
              createCommentVNode(" XMI ID "),
              createElementVNode("div", _hoisted_10, [
                _cache[8] || (_cache[8] = createElementVNode(
                  "label",
                  { class: "xmi-id-label" },
                  "XMI ID:",
                  -1
                  /* CACHED */
                )),
                unref(editingXmiId) ? (openBlock(), createElementBlock(
                  Fragment,
                  { key: 0 },
                  [
                    createVNode(unref(InputText), {
                      modelValue: unref(editXmiIdValue),
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(editXmiIdValue) ? editXmiIdValue.value = $event : null),
                      size: "small",
                      class: "xmi-id-input",
                      onKeyup: [
                        withKeys(saveXmiId, ["enter"]),
                        withKeys(cancelEditXmiId, ["escape"])
                      ]
                    }, null, 8, ["modelValue"]),
                    withDirectives(createVNode(
                      unref(Button),
                      {
                        icon: "pi pi-check",
                        text: "",
                        rounded: "",
                        size: "small",
                        onClick: saveXmiId
                      },
                      null,
                      512
                      /* NEED_PATCH */
                    ), [
                      [
                        _directive_tooltip,
                        "Save",
                        void 0,
                        { bottom: true }
                      ]
                    ]),
                    withDirectives(createVNode(
                      unref(Button),
                      {
                        icon: "pi pi-times",
                        text: "",
                        rounded: "",
                        size: "small",
                        onClick: cancelEditXmiId
                      },
                      null,
                      512
                      /* NEED_PATCH */
                    ), [
                      [
                        _directive_tooltip,
                        "Cancel",
                        void 0,
                        { bottom: true }
                      ]
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : (openBlock(), createElementBlock(
                  Fragment,
                  { key: 1 },
                  [
                    createElementVNode(
                      "span",
                      {
                        class: normalizeClass(["xmi-id-value", { "no-id": !unref(xmiId) }])
                      },
                      toDisplayString(unref(xmiId) || "(no ID)"),
                      3
                      /* TEXT, CLASS */
                    ),
                    withDirectives(createVNode(
                      unref(Button),
                      {
                        icon: "pi pi-pencil",
                        text: "",
                        rounded: "",
                        size: "small",
                        onClick: startEditXmiId
                      },
                      null,
                      512
                      /* NEED_PATCH */
                    ), [
                      [
                        _directive_tooltip,
                        "Edit ID",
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
                        onClick: handleGenerateXmiId
                      },
                      null,
                      512
                      /* NEED_PATCH */
                    ), [
                      [
                        _directive_tooltip,
                        "Generate new UUID",
                        void 0,
                        { bottom: true }
                      ]
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                ))
              ]),
              createCommentVNode(" Primary-Key ID (model-level) - only show if different from xmi:id "),
              unref(primaryKeyId) && unref(primaryKeyId).value !== unref(xmiId) ? (openBlock(), createElementBlock("div", _hoisted_11, [
                createElementVNode(
                  "label",
                  _hoisted_12,
                  "ID (" + toDisplayString(unref(primaryKeyId).name) + "):",
                  1
                  /* TEXT */
                ),
                createElementVNode(
                  "span",
                  _hoisted_13,
                  toDisplayString(unref(primaryKeyId).value),
                  1
                  /* TEXT */
                )
              ])) : createCommentVNode("v-if", true),
              createCommentVNode(" Validation errors "),
              unref(editor)?.errors.value.size ?? 0 > 0 ? (openBlock(), createBlock(unref(Message), {
                key: 2,
                severity: "error",
                closable: false,
                class: "validation-message"
              }, {
                default: withCtx(() => [..._cache[9] || (_cache[9] = [
                  createTextVNode(
                    " Please fix the validation errors below. ",
                    -1
                    /* CACHED */
                  )
                ])]),
                _: 1
                /* STABLE */
              })) : createCommentVNode("v-if", true),
              createCommentVNode(" OCL Constraint editor "),
              unref(selectedConstraint) ? (openBlock(), createElementBlock("div", _hoisted_14, [
                _cache[10] || (_cache[10] = createElementVNode(
                  "div",
                  { class: "section-heading" },
                  "Constraint",
                  -1
                  /* CACHED */
                )),
                createVNode(unref(Fieldset), {
                  legend: "Name",
                  toggleable: true,
                  class: "property-fieldset"
                }, {
                  default: withCtx(() => [
                    createVNode(unref(InputText), {
                      modelValue: unref(constraintForm).name,
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(constraintForm).name = $event),
                      class: "w-full",
                      onBlur: commitConstraint,
                      onKeyup: withKeys(commitConstraint, ["enter"])
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                  /* STABLE */
                }),
                createVNode(unref(Fieldset), {
                  legend: "OCL Expression",
                  toggleable: true,
                  class: "property-fieldset"
                }, {
                  default: withCtx(() => [
                    createVNode(unref(Textarea), {
                      modelValue: unref(constraintForm).expression,
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(constraintForm).expression = $event),
                      rows: "3",
                      autoResize: "",
                      class: "w-full",
                      onBlur: commitConstraint
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                  /* STABLE */
                }),
                createVNode(unref(Fieldset), {
                  legend: "Severity",
                  toggleable: true,
                  class: "property-fieldset"
                }, {
                  default: withCtx(() => [
                    createVNode(unref(Select), {
                      modelValue: unref(constraintForm).severity,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(constraintForm).severity = $event),
                      options: CONSTRAINT_SEVERITIES,
                      class: "w-full",
                      onChange: commitConstraint
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                  /* STABLE */
                }),
                createVNode(unref(Fieldset), {
                  legend: "Role",
                  toggleable: true,
                  class: "property-fieldset"
                }, {
                  default: withCtx(() => [
                    createVNode(unref(Select), {
                      modelValue: unref(constraintForm).role,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(constraintForm).role = $event),
                      options: CONSTRAINT_ROLES,
                      class: "w-full",
                      onChange: commitConstraint
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                  /* STABLE */
                }),
                createVNode(unref(Fieldset), {
                  legend: "Description",
                  toggleable: true,
                  class: "property-fieldset"
                }, {
                  default: withCtx(() => [
                    createVNode(unref(Textarea), {
                      modelValue: unref(constraintForm).description,
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(constraintForm).description = $event),
                      rows: "2",
                      autoResize: "",
                      class: "w-full",
                      onBlur: commitConstraint
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                  /* STABLE */
                })
              ])) : createCommentVNode("v-if", true),
              !unref(selectedConstraint) ? (openBlock(), createElementBlock(
                Fragment,
                { key: 4 },
                [
                  createCommentVNode(" No features "),
                  !unref(hasFeatures) ? (openBlock(), createElementBlock("div", _hoisted_15, [..._cache[11] || (_cache[11] = [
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
                      "This class has no editable properties.",
                      -1
                      /* CACHED */
                    )
                  ])])) : createCommentVNode("v-if", true),
                  createCommentVNode(" UiModel-Pfad (Feature-Flag): Attributes + References rendert der\n             uimodel-composer; Wert-Zugriff/Aktionen laufen ueber den oben\n             bereitgestellten Editor-Kontext (identisches Verhalten). "),
                  unref(useUimodelRendering) && unref(selectedObject) ? (openBlock(), createBlock(resolveDynamicComponent(unref(UimodelPropertiesView)), {
                    key: 1,
                    eObject: unref(selectedObject),
                    attributes: unref(attributeFeatures),
                    references: unref(referenceFeatures),
                    derived: [...unref(derivedAttributeFeatures), ...unref(derivedReferenceFeatures)]
                  }, null, 8, ["eObject", "attributes", "references", "derived"])) : (openBlock(), createElementBlock(
                    Fragment,
                    { key: 2 },
                    [
                      createCommentVNode(" Attributes "),
                      unref(hasAttributes) ? (openBlock(), createElementBlock("div", _hoisted_16, [
                        _cache[12] || (_cache[12] = createElementVNode(
                          "div",
                          { class: "section-heading" },
                          "Attributes",
                          -1
                          /* CACHED */
                        )),
                        (openBlock(true), createElementBlock(
                          Fragment,
                          null,
                          renderList(unref(attributeFeatures), (feature) => {
                            return openBlock(), createElementBlock("div", {
                              key: feature.getName(),
                              class: "property-row"
                            }, [
                              createVNode(unref(PropertyField), {
                                feature,
                                eObject: unref(selectedObject),
                                value: getFeatureValue(feature),
                                "onUpdate:value": (v) => setFeatureValue(feature, v),
                                error: getFeatureError(feature)
                              }, null, 8, ["feature", "eObject", "value", "onUpdate:value", "error"])
                            ]);
                          }),
                          128
                          /* KEYED_FRAGMENT */
                        ))
                      ])) : createCommentVNode("v-if", true),
                      createCommentVNode(" References "),
                      unref(hasReferences) ? (openBlock(), createElementBlock("div", _hoisted_17, [
                        _cache[13] || (_cache[13] = createElementVNode(
                          "div",
                          { class: "section-heading" },
                          "References",
                          -1
                          /* CACHED */
                        )),
                        (openBlock(true), createElementBlock(
                          Fragment,
                          null,
                          renderList(unref(referenceFeatures), (feature) => {
                            return openBlock(), createElementBlock("div", {
                              key: feature.getName(),
                              class: "property-row"
                            }, [
                              createVNode(unref(PropertyField), {
                                feature,
                                eObject: unref(selectedObject),
                                value: getFeatureValue(feature),
                                "onUpdate:value": (v) => setFeatureValue(feature, v),
                                onCreate: (eClass) => handleCreate(eClass, feature),
                                onNavigate: handleNavigate,
                                onSearch: handleSearch,
                                onOclBlocked: handleOclBlocked,
                                error: getFeatureError(feature),
                                validChildClasses: getValidChildClasses(feature),
                                availableObjects: getAvailableObjects(feature),
                                rootPackage: unref(rootPackage),
                                oclFilter: getOclFilter(feature),
                                problemsService: unref(problemsService)
                              }, null, 8, ["feature", "eObject", "value", "onUpdate:value", "onCreate", "error", "validChildClasses", "availableObjects", "rootPackage", "oclFilter", "problemsService"])
                            ]);
                          }),
                          128
                          /* KEYED_FRAGMENT */
                        ))
                      ])) : createCommentVNode("v-if", true)
                    ],
                    64
                    /* STABLE_FRAGMENT */
                  )),
                  createCommentVNode(" Derived Values: mit UiModel-Rendering kommen die Ecore-derived\n             Features aus dem Composer — hier bleiben dann nur C-OCL-only. "),
                  (unref(useUimodelRendering) ? unref(coclDerivedConstraints).length > 0 : unref(hasDerivedFeatures)) ? (openBlock(), createElementBlock("div", _hoisted_18, [
                    _cache[14] || (_cache[14] = createElementVNode(
                      "div",
                      { class: "section-heading" },
                      "Derived Values",
                      -1
                      /* CACHED */
                    )),
                    !unref(useUimodelRendering) ? (openBlock(), createElementBlock(
                      Fragment,
                      { key: 0 },
                      [
                        (openBlock(true), createElementBlock(
                          Fragment,
                          null,
                          renderList(unref(derivedAttributeFeatures), (feature) => {
                            return openBlock(), createElementBlock("div", {
                              key: feature.getName(),
                              class: "property-row"
                            }, [
                              createVNode(unref(DerivedField), {
                                feature,
                                eObject: unref(selectedObject),
                                problemsService: unref(problemsService),
                                onNavigate: handleNavigate
                              }, null, 8, ["feature", "eObject", "problemsService"])
                            ]);
                          }),
                          128
                          /* KEYED_FRAGMENT */
                        )),
                        (openBlock(true), createElementBlock(
                          Fragment,
                          null,
                          renderList(unref(derivedReferenceFeatures), (feature) => {
                            return openBlock(), createElementBlock("div", {
                              key: feature.getName(),
                              class: "property-row"
                            }, [
                              createVNode(unref(DerivedField), {
                                feature,
                                eObject: unref(selectedObject),
                                problemsService: unref(problemsService),
                                onNavigate: handleNavigate
                              }, null, 8, ["feature", "eObject", "problemsService"])
                            ]);
                          }),
                          128
                          /* KEYED_FRAGMENT */
                        ))
                      ],
                      64
                      /* STABLE_FRAGMENT */
                    )) : createCommentVNode("v-if", true),
                    createCommentVNode(" C-OCL-only derived features "),
                    (openBlock(true), createElementBlock(
                      Fragment,
                      null,
                      renderList(unref(coclDerivedConstraints), (constraint) => {
                        return openBlock(), createBlock(unref(CoclDerivedField), {
                          key: constraint.name,
                          constraint,
                          eObject: unref(selectedObject),
                          problemsService: unref(problemsService),
                          onNavigate: handleNavigate
                        }, null, 8, ["constraint", "eObject", "problemsService"]);
                      }),
                      128
                      /* KEYED_FRAGMENT */
                    ))
                  ])) : createCommentVNode("v-if", true),
                  createCommentVNode(" Operations "),
                  unref(hasOperations) ? (openBlock(), createElementBlock("div", _hoisted_19, [
                    _cache[15] || (_cache[15] = createElementVNode(
                      "div",
                      { class: "section-heading" },
                      "Operations",
                      -1
                      /* CACHED */
                    )),
                    createElementVNode("div", _hoisted_20, [
                      (openBlock(true), createElementBlock(
                        Fragment,
                        null,
                        renderList(unref(operations), (op, idx) => {
                          return openBlock(), createBlock(unref(OperationField), {
                            key: getElementName(op) + "-" + idx,
                            operation: op,
                            eObject: unref(selectedObject),
                            problemsService: unref(problemsService),
                            autoExecute: false,
                            onNavigate: handleNavigate,
                            onOpenParameterDialog: handleOpenParameterDialog
                          }, null, 8, ["operation", "eObject", "problemsService"]);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ])
                  ])) : createCommentVNode("v-if", true)
                ],
                64
                /* STABLE_FRAGMENT */
              )) : createCommentVNode("v-if", true)
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )),
        createCommentVNode(" Operation Parameter Dialog "),
        createVNode(unref(OperationParameterDialog), {
          visible: unref(showParameterDialog),
          "onUpdate:visible": _cache[6] || (_cache[6] = ($event) => isRef(showParameterDialog) ? showParameterDialog.value = $event : null),
          operation: unref(selectedOperation),
          eObject: unref(selectedObject),
          onExecute: handleExecuteWithParams,
          onCancel: handleCancelParameterDialog
        }, null, 8, ["visible", "operation", "eObject"])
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

const PropertiesPanel = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a78c50aa"]]);

const components = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  PropertiesPanel
}, Symbol.toStringTag, { value: 'Module' }));

async function activate(context) {
  context.log.info("Activating Properties Panel module...");
  context.services.register("ui.properties-panel.components", components);
  const panelRegistry = context.services.get("ui.registry.panels");
  if (panelRegistry) {
    panelRegistry.register({
      id: "properties",
      title: "Properties",
      icon: "pi pi-sliders-h",
      component: markRaw(PropertiesPanel),
      perspectives: ["model-editor", "metamodeler"],
      defaultLocation: "center",
      defaultOrder: 0,
      closable: false
    });
    context.log.info("Properties Panel registered");
  }
  context.log.info("Properties Panel module activated");
}
async function deactivate(context) {
  context.log.info("Deactivating Properties Panel module...");
  context.services.unregister("ui.properties-panel.components");
  context.log.info("Properties Panel module deactivated");
}

export { PropertiesPanel, activate, deactivate };
//# sourceMappingURL=index.js.map
