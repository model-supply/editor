const { ref, computed, watch, inject, toRaw, shallowRef, onMounted, onUnmounted } = __tsm__.require('vue');
const { defineComponent, openBlock, createBlock, unref, resolveComponent, createElementBlock, createTextVNode, toDisplayString, createCommentVNode, Fragment, renderList, createVNode, createElementVNode, normalizeClass, withCtx, mergeProps, isRef, resolveDirective, withDirectives, resolveDynamicComponent } = __tsm__.require('vue');
const { Dropdown, Button, InputText, InputNumber, Checkbox, Calendar, Textarea, Menu, Dialog, Select, Message, Fieldset } = __tsm__.require('primevue');
const { getEcorePackage, AdapterImpl } = __tsm__.require('@emfts/core');

const FeatureTypes = {
  STRING: "EString",
  INT: "EInt",
  INTEGER: "EInteger",
  LONG: "ELong",
  FLOAT: "EFloat",
  DOUBLE: "EDouble",
  BOOLEAN: "EBoolean",
  DATE: "EDate",
  BYTE_ARRAY: "EByteArray"
};
function isEAttribute(feature) {
  return "eAttributeType" in feature || !("eReferenceType" in feature || "isContainment" in feature);
}
function isEReference(feature) {
  return "isContainment" in feature || "eReferenceType" in feature;
}
function isMany(feature) {
  return feature.getUpperBound() === -1 || feature.getUpperBound() > 1;
}
function isRequired(feature) {
  return feature.getLowerBound() > 0;
}
function analyzeFeature(feature) {
  const isRef = isEReference(feature);
  const ref = isRef ? feature : null;
  return {
    feature,
    isAttribute: !isRef,
    isReference: isRef,
    isMany: isMany(feature),
    isRequired: isRequired(feature),
    isContainment: ref?.isContainment() ?? false,
    isOpposite: ref?.getEOpposite() != null,
    isDerived: feature.isDerived(),
    isTransient: feature.isTransient()
  };
}

let instanceTreeModule = null;
async function getUpdateXmiIdFromAttribute() {
  if (!instanceTreeModule) {
    try {
      instanceTreeModule = await import('ui-instance-tree');
    } catch {
      instanceTreeModule = {};
    }
  }
  return instanceTreeModule.updateXmiIdFromAttribute;
}
let problemsServiceModule = null;
function useInstanceEditor(options) {
  const { eObject, eClass: inputEClass, isNew = false, includeEcoreFeatures = false } = options;
  const eClass = ref(eObject?.eClass() ?? inputEClass ?? null);
  const originalValues = ref(/* @__PURE__ */ new Map());
  const values = ref(/* @__PURE__ */ new Map());
  const isDirty = ref(false);
  const errors = ref(/* @__PURE__ */ new Map());
  function isEcoreBaseFeature(feature) {
    try {
      const containingClass = feature.getEContainingClass?.();
      if (!containingClass) return false;
      const pkg = containingClass.getEPackage?.();
      if (!pkg) return false;
      const nsURI = pkg.getNsURI?.();
      return nsURI === "http://www.eclipse.org/emf/2002/Ecore";
    } catch {
      return false;
    }
  }
  const features = computed(() => {
    if (!eClass.value) return [];
    const allFeatures = eClass.value.getEAllStructuralFeatures();
    return includeEcoreFeatures ? allFeatures : allFeatures.filter((f) => !isEcoreBaseFeature(f));
  });
  const attributes = computed(() => {
    return features.value.filter((f) => {
      const info = analyzeFeature(f);
      return info.isAttribute && !info.isDerived && !info.isTransient;
    });
  });
  const references = computed(() => {
    return features.value.filter((f) => {
      const info = analyzeFeature(f);
      return info.isReference && !info.isDerived && !info.isTransient;
    });
  });
  const derivedAttributes = computed(() => {
    return features.value.filter((f) => {
      const info = analyzeFeature(f);
      return info.isAttribute && info.isDerived;
    });
  });
  const derivedReferences = computed(() => {
    return features.value.filter((f) => {
      const info = analyzeFeature(f);
      return info.isReference && info.isDerived;
    });
  });
  function initializeValues() {
    if (!eObject || !eClass.value) return;
    originalValues.value.clear();
    values.value.clear();
    for (const feature of features.value) {
      const info = analyzeFeature(feature);
      if (info.isDerived || info.isTransient) continue;
      try {
        let value = eObject.eGet(feature);
        if (info.isMany && value) {
          value = Array.isArray(value) ? [...value] : Array.from(value);
        }
        originalValues.value.set(feature.getName(), value);
        values.value.set(feature.getName(), value);
      } catch (e) {
        console.warn(`Failed to get value for feature ${feature.getName()}:`, e);
      }
    }
  }
  function getValue(feature) {
    const info = analyzeFeature(feature);
    if (info.isMany) {
      if (eObject) {
        try {
          const live = eObject.eGet(feature);
          if (live != null) {
            return Array.isArray(live) ? [...live] : Array.from(live);
          }
        } catch {
        }
      }
      const cached = values.value.get(feature.getName());
      if (cached == null) return cached;
      return Array.isArray(cached) ? [...cached] : Array.from(cached);
    }
    if (info.isReference && eObject) {
      try {
        return eObject.eGet(feature);
      } catch {
      }
    }
    return values.value.get(feature.getName());
  }
  function getDerivedValue(feature) {
    if (!eObject) return void 0;
    const info = analyzeFeature(feature);
    if (!info.isDerived) {
      return getValue(feature);
    }
    try {
      if (problemsServiceModule) ;
    } catch (e) {
      console.warn(`Failed to evaluate derived attribute ${feature.getName()} via OCL:`, e);
    }
    try {
      return eObject.eGet(feature);
    } catch {
      return void 0;
    }
  }
  function setValue(feature, value) {
    values.value.set(feature.getName(), value);
    if (eObject) {
      try {
        const info = analyzeFeature(feature);
        if (info.isMany) {
          const existingList = eObject.eGet(feature);
          const werte = Array.isArray(value) ? value : value === null || value === void 0 || value === "" ? [] : [value];
          if (existingList && typeof existingList.clear === "function") {
            existingList.clear();
            for (let i = 0; i < werte.length; i++) {
              existingList.add(werte[i]);
            }
          } else if (existingList && typeof existingList.addAll === "function") {
            existingList.clear();
            existingList.addAll(werte);
          } else {
            eObject.eSet(feature, value);
          }
        } else {
          eObject.eSet(feature, value);
        }
        if ("isID" in feature && typeof feature.isID === "function" && feature.isID()) {
          getUpdateXmiIdFromAttribute().then((fn) => fn?.(eObject, value));
        }
        originalValues.value.set(feature.getName(), value);
      } catch (e) {
        console.error(`Failed to set value for feature ${feature.getName()}:`, e);
      }
    }
    updateDirtyState();
    validateFeature(feature, value);
  }
  function updateDirtyState() {
    if (isNew) {
      isDirty.value = values.value.size > 0;
      return;
    }
    for (const [name, value] of values.value) {
      const original = originalValues.value.get(name);
      if (value !== original) {
        isDirty.value = true;
        return;
      }
    }
    isDirty.value = false;
  }
  function validateFeature(feature, value) {
    const info = analyzeFeature(feature);
    const name = feature.getName();
    errors.value.delete(name);
    if (info.isRequired && (value === null || value === void 0 || value === "")) {
      errors.value.set(name, `${name} is required`);
      return false;
    }
    return true;
  }
  function validate() {
    errors.value.clear();
    let valid = true;
    for (const feature of features.value) {
      const info = analyzeFeature(feature);
      if (info.isDerived || info.isTransient) continue;
      const value = values.value.get(feature.getName());
      if (!validateFeature(feature, value)) {
        valid = false;
      }
    }
    return valid;
  }
  function reset() {
    values.value = new Map(originalValues.value);
    errors.value.clear();
    isDirty.value = false;
  }
  function save() {
    if (!eObject || !validate()) return;
    for (const feature of features.value) {
      const info = analyzeFeature(feature);
      if (info.isDerived || info.isTransient) continue;
      const value = values.value.get(feature.getName());
      try {
        eObject.eSet(feature, value);
      } catch (e) {
        console.error(`Failed to set value for feature ${feature.getName()}:`, e);
      }
    }
    originalValues.value = new Map(values.value);
    isDirty.value = false;
  }
  if (eObject) {
    initializeValues();
  }
  return {
    eClass,
    features,
    attributes,
    derivedAttributes,
    references,
    derivedReferences,
    values,
    isDirty,
    errors,
    getValue,
    getDerivedValue,
    setValue,
    reset,
    validate,
    save
  };
}

let registryInstance = null;
let registryLoadFailed = false;
function getPropertyRegistry() {
  if (registryLoadFailed) return null;
  if (!registryInstance) {
    try {
      const mod = window.__tsm__?.require?.("@emfts/vue-registry");
      if (mod?.ComponentRegistry) {
        registryInstance = new mod.ComponentRegistry();
      } else {
        console.warn("[usePropertyRegistry] emfts-vue-registry not available via TSM runtime");
        registryLoadFailed = true;
      }
    } catch (e) {
      console.warn("[usePropertyRegistry] Failed to load emfts-vue-registry:", e);
      registryLoadFailed = true;
    }
  }
  return registryInstance;
}
function usePropertyRegistry() {
  return {
    get registry() {
      return getPropertyRegistry();
    },
    /**
     * Register an editor for all instances of an EClass.
     */
    registerForEClass(eClass, component, options) {
      return getPropertyRegistry()?.registerForEClass(eClass, component, options);
    },
    /**
     * Register an editor for a specific structural feature of an EClass.
     */
    registerForFeature(eClass, featureName, component, options) {
      return getPropertyRegistry()?.registerForFeature(eClass, featureName, component, options);
    },
    /**
     * Register an editor for attributes of a specific data type.
     */
    registerForDataType(dataTypeName, component, options) {
      return getPropertyRegistry()?.registerForDataType(dataTypeName, component, options);
    },
    /**
     * Register an editor for enum attributes.
     */
    registerForEnum(component, enumName, options) {
      return getPropertyRegistry()?.registerForEnum(component, enumName, options);
    },
    /**
     * Register an editor for references.
     */
    registerForReference(component, options) {
      return getPropertyRegistry()?.registerForReference(component, options);
    },
    /**
     * Get the custom editor for a feature, or undefined for built-in fallback.
     */
    getCustomEditor(feature, eObject) {
      try {
        return getPropertyRegistry()?.getComponentForFeature(feature, eObject);
      } catch (e) {
        console.warn("[usePropertyRegistry] Error in getCustomEditor:", e);
        return void 0;
      }
    },
    /**
     * Get a custom class-level editor, or undefined for built-in fallback.
     */
    getCustomClassEditor(eClass, eObject) {
      try {
        return getPropertyRegistry()?.getComponentForEClass(eClass, eObject);
      } catch (e) {
        console.warn("[usePropertyRegistry] Error in getCustomClassEditor:", e);
        return void 0;
      }
    }
  };
}

const GENE_EDITOR_CONTEXT_KEY = /* @__PURE__ */ Symbol("gene-editor-context");

function readLiteralFeature(literal, getter, featureName) {
  if (typeof literal?.[getter] === "function") {
    const value = literal[getter]();
    if (value !== null && value !== void 0) return value;
  }
  try {
    const feature = literal?.eClass?.()?.getEStructuralFeature?.(featureName);
    if (feature) return literal.eGet?.(feature);
  } catch {
  }
  return void 0;
}
function readEnumLiterals(eType) {
  if (!eType) return [];
  try {
    if (typeof eType.getELiterals === "function") {
      const literals = eType.getELiterals();
      return [...literals?.data ?? literals ?? []];
    }
    const feature = eType.eClass?.()?.getEStructuralFeature?.("eLiterals");
    if (feature) {
      const literals = eType.eGet?.(feature);
      return [...literals?.data ?? literals ?? []];
    }
  } catch (e) {
    console.warn("[enumLiterals] Error reading enum literals:", e);
  }
  return [];
}
function enumLiteralInfos(eType) {
  return readEnumLiterals(eType).map((literal) => {
    const name = readLiteralFeature(literal, "getName", "name");
    if (!name) return null;
    const literalString = readLiteralFeature(literal, "getLiteral", "literal") ?? name;
    const ordinal = readLiteralFeature(literal, "getValue", "value");
    return {
      literal,
      name: String(name),
      literalString: String(literalString),
      ordinal: typeof ordinal === "number" ? ordinal : null
    };
  }).filter((info) => info !== null);
}
function resolveEnumLiteral(infos, value) {
  if (value === null || value === void 0 || value === "") return null;
  if (typeof value === "object") {
    const byIdentity = infos.find((info) => info.literal === value);
    if (byIdentity) return byIdentity;
    const name = readLiteralFeature(value, "getName", "name");
    return name ? infos.find((info) => info.name === String(name)) ?? null : null;
  }
  if (typeof value === "number") {
    return infos.find((info) => info.ordinal === value) ?? null;
  }
  const text = String(value).trim();
  const byLiteral = infos.find((info) => info.literalString === text);
  if (byLiteral) return byLiteral;
  const byName = infos.find((info) => info.name === text);
  if (byName) return byName;
  if (/^-?\d+$/.test(text)) {
    return infos.find((info) => info.ordinal === Number(text)) ?? null;
  }
  return null;
}

const _sfc_main$c = /* @__PURE__ */ defineComponent({
  __name: "EnumField",
  props: {
    feature: {},
    value: {},
    readonly: { type: Boolean },
    error: {}
  },
  emits: ["update:value"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const literalInfos = computed(() => enumLiteralInfos(props.feature.getEType()));
    const options = computed(
      () => literalInfos.value.map((info) => ({
        label: info.literalString,
        value: info.literalString
      }))
    );
    const selected = computed(
      () => resolveEnumLiteral(literalInfos.value, props.value)?.literalString ?? null
    );
    function onUpdate(newValue) {
      const info = resolveEnumLiteral(literalInfos.value, newValue);
      emit("update:value", info ? info.literal : null);
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(unref(Dropdown), {
        id: __props.feature.getName(),
        modelValue: unref(selected),
        "onUpdate:modelValue": onUpdate,
        options: unref(options),
        optionLabel: "label",
        optionValue: "value",
        disabled: __props.readonly,
        invalid: !!__props.error,
        placeholder: "Select...",
        class: "w-full"
      }, null, 8, ["id", "modelValue", "options", "disabled", "invalid"]);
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

const EnumField = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["__scopeId", "data-v-566ffee9"]]);

const _hoisted_1$a = { class: "attribute-field" };
const _hoisted_2$a = ["for"];
const _hoisted_3$9 = {
  key: 0,
  class: "required-indicator"
};
const _hoisted_4$8 = {
  key: 1,
  class: "value-list"
};
const _hoisted_5$7 = {
  key: 0,
  class: "value-empty"
};
const _hoisted_6$6 = { class: "value-footer" };
const _hoisted_7$6 = { class: "boolean-field" };
const _hoisted_8$4 = ["for"];
const _hoisted_9$3 = {
  key: 10,
  class: "field-error"
};
const _sfc_main$b = /* @__PURE__ */ defineComponent({
  __name: "AttributeField",
  props: {
    feature: {},
    value: {},
    readonly: { type: Boolean },
    error: {},
    label: {},
    widgetHint: {},
    einzelwert: { type: Boolean }
  },
  emits: ["update:value"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const dataTypeName = computed(() => {
      const eType = props.feature.getEType();
      if (!eType) return "EString";
      if (typeof eType === "string") return eType;
      if (typeof eType.getName === "function") return eType.getName();
      if ("name" in eType) return String(eType.name);
      return "EString";
    });
    const isEnum = computed(() => {
      const eType = props.feature.getEType();
      if (!eType) return false;
      if (typeof eType === "object" && "getELiterals" in eType) {
        return true;
      }
      try {
        const eClass = eType.eClass?.();
        if (eClass) {
          const className = eClass.getName?.();
          if (className === "EEnum") return true;
        }
      } catch {
      }
      try {
        const eClass = eType.eClass?.();
        if (eClass) {
          const literalsFeature = eClass.getEStructuralFeature?.("eLiterals");
          if (literalsFeature) {
            const literals = eType.eGet?.(literalsFeature);
            if (literals && (Array.isArray(literals) || literals.data)) {
              return true;
            }
          }
        }
      } catch {
      }
      return false;
    });
    const inputType = computed(() => {
      const typeName = dataTypeName.value;
      if (isEnum.value) return "enum";
      if (props.widgetHint === "TextAreaWidget" && ["EString", "String"].includes(typeName)) {
        return "textarea";
      }
      switch (typeName) {
        case "EString":
        case "String":
          return "string";
        case "EInt":
        case "EInteger":
        case "ELong":
        case "Integer":
        case "Long":
          return "integer";
        case "EFloat":
        case "EDouble":
        case "Float":
        case "Double":
          return "decimal";
        case "EBoolean":
        case "Boolean":
          return "boolean";
        case "EDate":
        case "Date":
          return "date";
        case "EByteArray":
          return "textarea";
        default:
          return "string";
      }
    });
    const istMehrwertig = computed(() => !props.einzelwert && isMany(props.feature));
    const werte = computed(() => {
      const v = props.value;
      if (v == null) return [];
      if (Array.isArray(v)) return v;
      if (typeof v === "object" && typeof v[Symbol.iterator] === "function") {
        return Array.from(v);
      }
      return [v];
    });
    const obergrenze = computed(() => {
      const grenze = props.feature.getUpperBound?.();
      return typeof grenze === "number" ? grenze : -1;
    });
    const unbegrenzt = computed(() => obergrenze.value === -1);
    const grenzeErreicht = computed(() => !unbegrenzt.value && werte.value.length >= obergrenze.value);
    function neuerEintrag() {
      switch (inputType.value) {
        case "integer":
        case "decimal":
          return 0;
        case "boolean":
          return false;
        case "date":
          return null;
        default:
          return "";
      }
    }
    function aendereEintrag(index, neu) {
      const kopie = [...werte.value];
      kopie[index] = neu;
      emit("update:value", kopie);
    }
    function entferneEintrag(index) {
      emit("update:value", werte.value.filter((_, i) => i !== index));
    }
    function fuegeEintragHinzu() {
      if (grenzeErreicht.value) return;
      emit("update:value", [...werte.value, neuerEintrag()]);
    }
    function onUpdate(newValue) {
      emit("update:value", newValue);
    }
    const displayName = computed(() => {
      if (props.label) return props.label;
      const name = props.feature.getName();
      return name.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase());
    });
    const isRequired = computed(() => {
      return props.feature.getLowerBound() > 0;
    });
    return (_ctx, _cache) => {
      const _component_AttributeField = resolveComponent("AttributeField", true);
      return openBlock(), createElementBlock("div", _hoisted_1$a, [
        !__props.einzelwert ? (openBlock(), createElementBlock("label", {
          key: 0,
          for: __props.feature.getName(),
          class: "field-label"
        }, [
          createTextVNode(
            toDisplayString(unref(displayName)) + " ",
            1
            /* TEXT */
          ),
          unref(isRequired) ? (openBlock(), createElementBlock("span", _hoisted_3$9, "*")) : createCommentVNode("v-if", true)
        ], 8, _hoisted_2$a)) : createCommentVNode("v-if", true),
        createCommentVNode(" Mehrwertiges Attribut: eine Zeile je Eintrag. Jede Zeile rendert diese\n         Komponente erneut im Einzelwert-Modus, damit die Typ-Verzweigung\n         (String, Zahl, Datum, Enum …) nur an einer Stelle steht. "),
        unref(istMehrwertig) ? (openBlock(), createElementBlock("div", _hoisted_4$8, [
          (openBlock(true), createElementBlock(
            Fragment,
            null,
            renderList(unref(werte), (eintrag, i) => {
              return openBlock(), createElementBlock("div", {
                key: i,
                class: "value-row"
              }, [
                createVNode(_component_AttributeField, {
                  class: "value-row-field",
                  feature: __props.feature,
                  value: eintrag,
                  readonly: __props.readonly,
                  widgetHint: __props.widgetHint,
                  einzelwert: true,
                  "onUpdate:value": (neu) => aendereEintrag(i, neu)
                }, null, 8, ["feature", "value", "readonly", "widgetHint", "onUpdate:value"]),
                createVNode(unref(Button), {
                  type: "button",
                  icon: "pi pi-times",
                  text: "",
                  severity: "secondary",
                  disabled: __props.readonly,
                  "aria-label": `Eintrag ${i + 1} entfernen`,
                  onClick: ($event) => entferneEintrag(i)
                }, null, 8, ["disabled", "aria-label", "onClick"])
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          )),
          unref(werte).length === 0 ? (openBlock(), createElementBlock("div", _hoisted_5$7, "Keine Einträge")) : createCommentVNode("v-if", true),
          createElementVNode("div", _hoisted_6$6, [
            createVNode(unref(Button), {
              type: "button",
              label: "Hinzufügen",
              icon: "pi pi-plus",
              text: "",
              size: "small",
              disabled: __props.readonly || unref(grenzeErreicht),
              class: "value-add",
              onClick: fuegeEintragHinzu
            }, null, 8, ["disabled"]),
            !unref(unbegrenzt) ? (openBlock(), createElementBlock(
              "span",
              {
                key: 0,
                class: normalizeClass(["value-count", { "value-count--voll": unref(grenzeErreicht) }])
              },
              toDisplayString(unref(werte).length) + " / " + toDisplayString(unref(obergrenze)),
              3
              /* TEXT, CLASS */
            )) : createCommentVNode("v-if", true)
          ])
        ])) : unref(inputType) === "string" ? (openBlock(), createElementBlock(
          Fragment,
          { key: 2 },
          [
            createCommentVNode(" String input "),
            createVNode(unref(InputText), {
              id: __props.feature.getName(),
              modelValue: __props.value ?? "",
              "onUpdate:modelValue": onUpdate,
              disabled: __props.readonly,
              invalid: !!__props.error,
              class: "w-full"
            }, null, 8, ["id", "modelValue", "disabled", "invalid"])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : unref(inputType) === "integer" ? (openBlock(), createElementBlock(
          Fragment,
          { key: 3 },
          [
            createCommentVNode(" Integer input "),
            createVNode(unref(InputNumber), {
              id: __props.feature.getName(),
              modelValue: __props.value,
              "onUpdate:modelValue": onUpdate,
              disabled: __props.readonly,
              invalid: !!__props.error,
              useGrouping: false,
              class: "w-full"
            }, null, 8, ["id", "modelValue", "disabled", "invalid"])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : unref(inputType) === "decimal" ? (openBlock(), createElementBlock(
          Fragment,
          { key: 4 },
          [
            createCommentVNode(" Decimal input "),
            createVNode(unref(InputNumber), {
              id: __props.feature.getName(),
              modelValue: __props.value,
              "onUpdate:modelValue": onUpdate,
              disabled: __props.readonly,
              invalid: !!__props.error,
              minFractionDigits: 1,
              maxFractionDigits: 10,
              class: "w-full"
            }, null, 8, ["id", "modelValue", "disabled", "invalid"])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : unref(inputType) === "boolean" ? (openBlock(), createElementBlock(
          Fragment,
          { key: 5 },
          [
            createCommentVNode(" Boolean input "),
            createElementVNode("div", _hoisted_7$6, [
              createVNode(unref(Checkbox), {
                id: __props.feature.getName(),
                modelValue: __props.value ?? false,
                "onUpdate:modelValue": onUpdate,
                disabled: __props.readonly,
                binary: ""
              }, null, 8, ["id", "modelValue", "disabled"]),
              createElementVNode("label", {
                for: __props.feature.getName(),
                class: "boolean-label"
              }, toDisplayString(__props.value ? "Yes" : "No"), 9, _hoisted_8$4)
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : unref(inputType) === "date" ? (openBlock(), createElementBlock(
          Fragment,
          { key: 6 },
          [
            createCommentVNode(" Date input "),
            createVNode(unref(Calendar), {
              id: __props.feature.getName(),
              modelValue: __props.value,
              "onUpdate:modelValue": onUpdate,
              disabled: __props.readonly,
              invalid: !!__props.error,
              showIcon: "",
              class: "w-full"
            }, null, 8, ["id", "modelValue", "disabled", "invalid"])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : unref(inputType) === "textarea" ? (openBlock(), createElementBlock(
          Fragment,
          { key: 7 },
          [
            createCommentVNode(" Textarea for large content "),
            createVNode(unref(Textarea), {
              id: __props.feature.getName(),
              modelValue: __props.value ?? "",
              "onUpdate:modelValue": onUpdate,
              disabled: __props.readonly,
              invalid: !!__props.error,
              rows: "3",
              class: "w-full"
            }, null, 8, ["id", "modelValue", "disabled", "invalid"])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : unref(inputType) === "enum" ? (openBlock(), createElementBlock(
          Fragment,
          { key: 8 },
          [
            createCommentVNode(" Enum field "),
            createVNode(EnumField, {
              feature: __props.feature,
              value: __props.value,
              "onUpdate:value": onUpdate,
              readonly: __props.readonly,
              error: __props.error
            }, null, 8, ["feature", "value", "readonly", "error"])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : (openBlock(), createElementBlock(
          Fragment,
          { key: 9 },
          [
            createCommentVNode(" Fallback string input "),
            createVNode(unref(InputText), {
              id: __props.feature.getName(),
              modelValue: String(__props.value ?? ""),
              "onUpdate:modelValue": onUpdate,
              disabled: __props.readonly,
              invalid: !!__props.error,
              class: "w-full"
            }, null, 8, ["id", "modelValue", "disabled", "invalid"])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )),
        createCommentVNode(" Error message "),
        __props.error ? (openBlock(), createElementBlock(
          "small",
          _hoisted_9$3,
          toDisplayString(__props.error),
          1
          /* TEXT */
        )) : createCommentVNode("v-if", true)
      ]);
    };
  }
});

const AttributeField = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["__scopeId", "data-v-468119ad"]]);

const _hoisted_1$9 = { class: "field-label" };
const _hoisted_2$9 = {
  key: 0,
  class: "required-indicator"
};
const _hoisted_3$8 = {
  key: 1,
  class: "containment-badge",
  title: "Containment reference"
};
const _hoisted_4$7 = {
  key: 2,
  class: "opposite-badge",
  title: "Has opposite reference"
};
const _hoisted_5$6 = {
  key: 0,
  class: "single-reference"
};
const _hoisted_6$5 = ["title"];
const _hoisted_7$5 = {
  key: 0,
  class: "pi pi-ban ocl-icon"
};
const _hoisted_8$3 = {
  key: 0,
  class: "reference-actions"
};
const _hoisted_9$2 = { class: "single-reference" };
const _hoisted_10$1 = { class: "value-text" };
const _hoisted_11$1 = {
  key: 0,
  class: "pi pi-external-link navigate-icon"
};
const _hoisted_12$1 = { class: "reference-actions" };
const _hoisted_13$1 = { class: "multi-reference" };
const _hoisted_14$1 = { class: "reference-list" };
const _hoisted_15$1 = ["title"];
const _hoisted_16 = ["onClick"];
const _hoisted_17 = {
  key: 0,
  class: "empty-list"
};
const _hoisted_18 = { class: "reference-actions" };
const _hoisted_19 = {
  key: 3,
  class: "field-error"
};
const _hoisted_20 = { class: "ref-menue-eintrag__label" };
const _hoisted_21 = {
  key: 1,
  class: "ref-menue-eintrag__paket"
};
const _hoisted_22 = { class: "class-search" };
const _hoisted_23 = { class: "class-search__list" };
const _hoisted_24 = ["onClick"];
const _hoisted_25 = { class: "class-search__name" };
const _hoisted_26 = { class: "class-search__package" };
const _hoisted_27 = {
  key: 0,
  class: "class-search__empty"
};
const _hoisted_28 = { class: "class-search__count" };
const _sfc_main$a = /* @__PURE__ */ defineComponent({
  __name: "ReferenceField",
  props: {
    label: {},
    feature: {},
    value: {},
    readonly: { type: Boolean },
    error: {},
    availableObjects: {},
    validChildClasses: {},
    oclFilter: {},
    sourceObject: {},
    problemsService: {}
  },
  emits: ["update:value", "create", "select", "navigate", "search", "ocl-blocked"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isManyValued = computed(() => isMany(props.feature));
    const isContainment = computed(() => props.feature.isContainment());
    const referenceType = computed(() => {
      const ref2 = props.feature;
      if (typeof ref2.getEReferenceType === "function") {
        try {
          return ref2.getEReferenceType();
        } catch {
        }
      }
      if (typeof ref2.getEType === "function") {
        const eType = ref2.getEType();
        if (eType && typeof eType.getEAllStructuralFeatures === "function") {
          return eType;
        }
      }
      return null;
    });
    const displayValue = computed(() => {
      if (!props.value) return "Not set";
      if (isManyValued.value) {
        const list = props.value;
        if (!list || list.length === 0) return "Empty";
        return `${list.length} item(s)`;
      }
      const obj = props.value;
      return getObjectDisplayName(obj);
    });
    const displayName = computed(() => {
      if (props.label) return props.label;
      const name = props.feature.getName();
      return name.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase());
    });
    const hasOpposite = computed(() => {
      return props.feature.getEOpposite() != null;
    });
    function getObjectDisplayName(obj) {
      if (obj.eIsProxy?.()) {
        const proxyURI = obj.eProxyURI?.();
        if (proxyURI) {
          const fragment = String(proxyURI).split("#//").pop() || "Proxy";
          return `[Unresolved: ${fragment}]`;
        }
        return "[Unresolved Proxy]";
      }
      try {
        const eClass = obj.eClass();
        const nameFeature = eClass.getEStructuralFeature("name");
        if (nameFeature) {
          const name = obj.eGet(nameFeature);
          if (name) return String(name);
        }
        return `[${eClass.getName()}]`;
      } catch (e) {
        return "[Unresolved]";
      }
    }
    const oclFilteredOptions = ref(/* @__PURE__ */ new Map());
    const isEvaluatingOcl = ref(false);
    function currentValues() {
      const raw = props.value;
      if (!raw) return [];
      if (Array.isArray(raw)) return raw;
      if (typeof raw[Symbol.iterator] === "function") return Array.from(raw);
      return [raw];
    }
    function filterStatusOf(obj) {
      return oclFilteredOptions.value.get(toRaw(obj)) ?? oclFilteredOptions.value.get(obj);
    }
    let evaluationRun = 0;
    async function evaluateOclFilter() {
      const filter = props.oclFilter;
      const service = props.problemsService;
      const owner = props.sourceObject;
      const run = ++evaluationRun;
      if (!filter || !service?.query || !owner) {
        oclFilteredOptions.value = /* @__PURE__ */ new Map();
        return;
      }
      isEvaluatingOcl.value = true;
      const candidates = new Set(
        [...props.availableObjects ?? [], ...currentValues()].map((o) => toRaw(o))
      );
      const results = /* @__PURE__ */ new Map();
      for (const candidate of candidates) {
        try {
          const pass = await service.query(owner, filter, { target: candidate }) === true;
          results.set(candidate, { disabled: !pass, reason: pass ? void 0 : `OCL: ${filter}` });
        } catch {
          results.set(candidate, { disabled: false });
        }
      }
      if (run !== evaluationRun) return;
      oclFilteredOptions.value = results;
      isEvaluatingOcl.value = false;
    }
    const forbiddenValues = computed(() => currentValues().filter((v) => filterStatusOf(v)?.disabled));
    const fieldError = computed(() => {
      if (props.error) return props.error;
      if (forbiddenValues.value.length === 0) return void 0;
      const names = forbiddenValues.value.map((v) => getObjectDisplayName(v)).join(", ");
      return `Nicht zulässig nach OCL-Filter: ${names}`;
    });
    watch(
      () => {
        const deps = [props.availableObjects, props.oclFilter, props.problemsService];
        if (props.sourceObject && props.oclFilter) {
          const eClass = props.sourceObject.eClass();
          const features = eClass?.getEAllStructuralFeatures?.() ?? [];
          for (const f of features) {
            try {
              deps.push(props.sourceObject.eGet(f));
            } catch {
            }
          }
        }
        return deps;
      },
      () => evaluateOclFilter(),
      { immediate: true }
    );
    const selectedKey = computed(() => {
      if (!props.value || !props.availableObjects) return null;
      for (let i = 0; i < props.availableObjects.length; i++) {
        if (props.availableObjects[i] === props.value) return String(i);
        if (getObjectDisplayName(props.availableObjects[i]) === getObjectDisplayName(props.value)) return String(i);
      }
      return null;
    });
    function handleSelectByKey(key) {
      if (key === null || !props.availableObjects) {
        handleSelect(null);
        return;
      }
      const idx = parseInt(key, 10);
      if (idx >= 0 && idx < props.availableObjects.length) {
        handleSelect(props.availableObjects[idx]);
      }
    }
    const dropdownOptions = computed(() => {
      if (!props.availableObjects) return [];
      return props.availableObjects.map((obj, idx) => {
        const name = getObjectDisplayName(obj);
        const eClass = obj.eClass();
        const filterStatus = filterStatusOf(obj);
        const container = obj.eContainer?.();
        const ownerName = container && typeof container.getName === "function" ? container.getName() : null;
        const displayLabel = ownerName ? `${name} (${ownerName})` : `${name} (${eClass.getName()})`;
        return {
          key: String(idx),
          label: displayLabel,
          value: obj,
          disabled: filterStatus?.disabled ?? false,
          oclReason: filterStatus?.reason
        };
      });
    });
    const createMenu = ref(null);
    const concreteClasses = computed(() => {
      if (props.validChildClasses && props.validChildClasses.length > 0) {
        return props.validChildClasses;
      }
      const refType = referenceType.value;
      if (refType && !refType.isAbstract() && !refType.isInterface()) {
        return [refType];
      }
      return [];
    });
    const tsm = inject("tsm");
    function classLabel(eClass) {
      const mb = tsm?.getService("ui.model-browser.composables");
      return mb?.classLabelWithPackage?.(eClass) ?? eClass?.getName?.() ?? "";
    }
    function packagePathFor(eClass) {
      const mb = tsm?.getService("ui.model-browser.composables");
      return mb?.packagePathOf?.(eClass) ?? "";
    }
    const createMenuItems = computed(() => {
      const classes = [...concreteClasses.value].sort((a, b) => classLabel(a).localeCompare(classLabel(b), "de"));
      return [
        /*
         * Suche als erster Eintrag (#104): Bei 200 Klassen aus mehreren Modellen
         * reicht eine scrollbare Liste nicht — man muss den Namen eingeben
         * koennen. Die vollstaendige Liste bleibt darunter, damit der kurze Weg
         * kurz bleibt.
         */
        {
          label: `Suchen… (${classes.length})`,
          icon: "pi pi-search",
          command: () => openClassSearch(classes)
        },
        { separator: true },
        ...classes.map((eClass) => ({
          label: eClass.getName(),
          // Der Pfad reist getrennt mit, damit das Item-Template ihn gedaempft
          // daneben stellen kann statt ihn in den Namen zu mischen.
          packagePath: packagePathFor(eClass),
          icon: "pi pi-file",
          command: () => emit("create", eClass)
        }))
      ];
    });
    const showClassSearch = ref(false);
    const searchableClasses = ref([]);
    const classSearchText = ref("");
    function openClassSearch(classes) {
      searchableClasses.value = classes;
      classSearchText.value = "";
      showClassSearch.value = true;
    }
    const matchingClasses = computed(() => {
      const query = classSearchText.value.trim().toLowerCase();
      if (!query) return searchableClasses.value;
      return searchableClasses.value.filter(
        (c) => classLabel(c).toLowerCase().includes(query)
      );
    });
    function selectSearchedClass(eClass) {
      showClassSearch.value = false;
      searchableClasses.value = [];
      emit("create", eClass);
    }
    const canCreate = computed(() => concreteClasses.value.length > 0);
    function handleNavigate(obj) {
      emit("navigate", obj);
    }
    function handleCreate(event) {
      const classes = concreteClasses.value;
      if (classes.length === 0) {
        console.warn("[ReferenceField] No concrete classes available for:", referenceType.value?.getName());
        return;
      }
      if (classes.length === 1) {
        emit("create", classes[0]);
      } else {
        createMenu.value?.toggle(event);
      }
    }
    function handleSelect(obj) {
      const filterStatus = filterStatusOf(obj);
      if (filterStatus?.disabled) {
        emit("ocl-blocked", obj, filterStatus.reason || "OCL constraint not satisfied");
        return;
      }
      emit("update:value", obj);
      emit("select", obj);
    }
    function handleRemove(index) {
      if (!isManyValued.value) {
        emit("update:value", null);
        return;
      }
      const list = [...props.value];
      list.splice(index, 1);
      emit("update:value", list);
    }
    ref(null);
    function handleSearch() {
      const callback = (obj) => {
        if (isManyValued.value) {
          const currentList = props.value || [];
          if (!currentList.includes(obj)) {
            emit("update:value", [...currentList, obj]);
          }
        } else {
          emit("update:value", obj);
          emit("select", obj);
        }
      };
      emit("search", props.feature, callback);
    }
    const availableObjectsFiltered = computed(() => {
      if (!props.availableObjects) return [];
      const raw = props.value;
      const currentList = Array.isArray(raw) ? raw : raw && typeof raw[Symbol.iterator] === "function" ? Array.from(raw) : [];
      return props.availableObjects.filter((obj) => !currentList.includes(obj));
    });
    const addDropdownOptions = computed(() => {
      return availableObjectsFiltered.value.map((obj) => {
        const name = getObjectDisplayName(obj);
        const eClass = obj.eClass();
        const filterStatus = filterStatusOf(obj);
        const container = obj.eContainer?.();
        const ownerName = container && typeof container.getName === "function" ? container.getName() : null;
        const displayLabel = ownerName ? `${name} (${ownerName})` : `${name} (${eClass.getName()})`;
        return {
          label: displayLabel,
          value: obj,
          disabled: filterStatus?.disabled ?? false,
          oclReason: filterStatus?.reason
        };
      });
    });
    const addMenu = ref(null);
    const addMenuItems = computed(() => {
      return addDropdownOptions.value.map((opt) => ({
        label: opt.label,
        disabled: opt.disabled,
        command: () => {
          if (opt.disabled) {
            emit("ocl-blocked", opt.value, opt.oclReason || "OCL constraint not satisfied");
            return;
          }
          const currentList = props.value || [];
          if (!currentList.includes(opt.value)) {
            emit("update:value", [...currentList, opt.value]);
          }
        }
      }));
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(
        "div",
        {
          class: normalizeClass(["reference-field", { "reference-field--invalid": !!unref(fieldError) }])
        },
        [
          createElementVNode("label", _hoisted_1$9, [
            createTextVNode(
              toDisplayString(unref(displayName)) + " ",
              1
              /* TEXT */
            ),
            unref(isRequired)(__props.feature) ? (openBlock(), createElementBlock("span", _hoisted_2$9, "*")) : createCommentVNode("v-if", true),
            unref(isContainment) ? (openBlock(), createElementBlock("span", _hoisted_3$8, "C")) : createCommentVNode("v-if", true),
            unref(hasOpposite) ? (openBlock(), createElementBlock("span", _hoisted_4$7, "B")) : createCommentVNode("v-if", true)
          ]),
          createCommentVNode(" Single non-containment reference with available objects "),
          !unref(isManyValued) && !unref(isContainment) && __props.availableObjects ? (openBlock(), createElementBlock("div", _hoisted_5$6, [
            createVNode(unref(Dropdown), {
              modelValue: unref(selectedKey),
              "onUpdate:modelValue": handleSelectByKey,
              options: unref(dropdownOptions),
              optionLabel: "label",
              optionValue: "key",
              optionDisabled: "disabled",
              disabled: __props.readonly,
              invalid: !!unref(fieldError),
              placeholder: "Select...",
              showClear: ""
            }, {
              option: withCtx(({ option }) => [
                createElementVNode("div", {
                  class: normalizeClass(["dropdown-option", { "ocl-disabled": option.disabled }]),
                  title: option.oclReason
                }, [
                  createElementVNode(
                    "span",
                    null,
                    toDisplayString(option.label),
                    1
                    /* TEXT */
                  ),
                  option.disabled ? (openBlock(), createElementBlock("i", _hoisted_7$5)) : createCommentVNode("v-if", true)
                ], 10, _hoisted_6$5)
              ]),
              _: 1
              /* STABLE */
            }, 8, ["modelValue", "options", "disabled", "invalid"]),
            !__props.readonly ? (openBlock(), createElementBlock("div", _hoisted_8$3, [
              createVNode(unref(Button), {
                icon: "pi pi-list-check",
                text: "",
                size: "small",
                onClick: handleSearch,
                title: "Search for reference target"
              })
            ])) : createCommentVNode("v-if", true)
          ])) : !unref(isManyValued) ? (openBlock(), createElementBlock(
            Fragment,
            { key: 1 },
            [
              createCommentVNode(" Single containment or without options - show current value "),
              createElementVNode("div", _hoisted_9$2, [
                createElementVNode("div", {
                  class: "reference-value",
                  onClick: _cache[0] || (_cache[0] = ($event) => __props.value && handleNavigate(__props.value))
                }, [
                  createElementVNode(
                    "span",
                    _hoisted_10$1,
                    toDisplayString(unref(displayValue)),
                    1
                    /* TEXT */
                  ),
                  __props.value ? (openBlock(), createElementBlock("i", _hoisted_11$1)) : createCommentVNode("v-if", true)
                ]),
                createElementVNode("div", _hoisted_12$1, [
                  unref(isContainment) && !__props.readonly && unref(canCreate) ? (openBlock(), createBlock(unref(Button), {
                    key: 0,
                    icon: "pi pi-plus",
                    severity: "secondary",
                    size: "small",
                    onClick: _cache[1] || (_cache[1] = ($event) => handleCreate($event)),
                    title: unref(concreteClasses).length > 1 ? "Create new (click to select type)" : `Create new ${unref(concreteClasses)[0]?.getName()}`
                  }, null, 8, ["title"])) : createCommentVNode("v-if", true),
                  __props.value && !__props.readonly && !unref(hasOpposite) ? (openBlock(), createBlock(unref(Button), {
                    key: 1,
                    icon: "pi pi-times",
                    severity: "danger",
                    size: "small",
                    text: "",
                    onClick: _cache[2] || (_cache[2] = ($event) => handleRemove(-1)),
                    title: "Clear"
                  })) : createCommentVNode("v-if", true)
                ])
              ])
            ],
            2112
            /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
          )) : (openBlock(), createElementBlock(
            Fragment,
            { key: 2 },
            [
              createCommentVNode(" Many-valued reference "),
              createElementVNode("div", _hoisted_13$1, [
                createElementVNode("div", _hoisted_14$1, [
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(__props.value || [], (item, index) => {
                      return openBlock(), createElementBlock("div", {
                        key: index,
                        class: normalizeClass(["reference-item", { "reference-item--invalid": filterStatusOf(item)?.disabled }]),
                        title: filterStatusOf(item)?.reason
                      }, [
                        createElementVNode("span", {
                          class: "item-text",
                          onClick: ($event) => handleNavigate(item)
                        }, [
                          createTextVNode(
                            toDisplayString(getObjectDisplayName(item)) + " ",
                            1
                            /* TEXT */
                          ),
                          _cache[6] || (_cache[6] = createElementVNode(
                            "i",
                            { class: "pi pi-external-link navigate-icon" },
                            null,
                            -1
                            /* CACHED */
                          ))
                        ], 8, _hoisted_16),
                        !__props.readonly ? (openBlock(), createBlock(unref(Button), {
                          key: 0,
                          icon: "pi pi-times",
                          severity: "danger",
                          size: "small",
                          text: "",
                          onClick: ($event) => handleRemove(index)
                        }, null, 8, ["onClick"])) : createCommentVNode("v-if", true)
                      ], 10, _hoisted_15$1);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  )),
                  !__props.value || __props.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_17, " No items ")) : createCommentVNode("v-if", true)
                ]),
                createElementVNode("div", _hoisted_18, [
                  createCommentVNode(" Containment: Create new "),
                  unref(isContainment) && !__props.readonly && unref(canCreate) ? (openBlock(), createBlock(unref(Button), {
                    key: 0,
                    icon: "pi pi-plus",
                    label: unref(concreteClasses).length > 1 ? "Add..." : "Add",
                    severity: "secondary",
                    size: "small",
                    outlined: "",
                    onClick: _cache[3] || (_cache[3] = ($event) => handleCreate($event))
                  }, null, 8, ["label"])) : createCommentVNode("v-if", true),
                  createCommentVNode(" Non-containment: Select from available via search only "),
                  !unref(isContainment) && !__props.readonly ? (openBlock(), createBlock(unref(Button), {
                    key: 1,
                    icon: "pi pi-list-check",
                    severity: "secondary",
                    size: "small",
                    text: "",
                    onClick: handleSearch,
                    title: "Search"
                  })) : createCommentVNode("v-if", true)
                ])
              ])
            ],
            2112
            /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
          )),
          createCommentVNode(" Error message: the field's own, or which assigned values the filter rejects "),
          unref(fieldError) ? (openBlock(), createElementBlock(
            "small",
            _hoisted_19,
            toDisplayString(unref(fieldError)),
            1
            /* TEXT */
          )) : createCommentVNode("v-if", true),
          createCommentVNode(" Subclass selection menu "),
          createVNode(unref(Menu), {
            ref_key: "createMenu",
            ref: createMenu,
            model: unref(createMenuItems),
            popup: true
          }, {
            item: withCtx(({ item, props: props2 }) => [
              createElementVNode(
                "a",
                mergeProps(props2.action, { class: "ref-menue-eintrag" }),
                [
                  item.icon ? (openBlock(), createElementBlock(
                    "span",
                    {
                      key: 0,
                      class: normalizeClass(item.icon)
                    },
                    null,
                    2
                    /* CLASS */
                  )) : createCommentVNode("v-if", true),
                  createElementVNode(
                    "span",
                    _hoisted_20,
                    toDisplayString(item.label),
                    1
                    /* TEXT */
                  ),
                  item.packagePath ? (openBlock(), createElementBlock(
                    "span",
                    _hoisted_21,
                    toDisplayString(item.packagePath),
                    1
                    /* TEXT */
                  )) : createCommentVNode("v-if", true)
                ],
                16
                /* FULL_PROPS */
              )
            ]),
            _: 1
            /* STABLE */
          }, 8, ["model"]),
          createVNode(unref(Menu), {
            ref_key: "addMenu",
            ref: addMenu,
            model: unref(addMenuItems),
            popup: true,
            class: "add-ref-menu"
          }, null, 8, ["model"]),
          createCommentVNode(" Suchdialog für lange Klassenlisten (#104) "),
          createVNode(unref(Dialog), {
            visible: unref(showClassSearch),
            "onUpdate:visible": _cache[5] || (_cache[5] = ($event) => isRef(showClassSearch) ? showClassSearch.value = $event : null),
            modal: "",
            header: "Klasse auswählen",
            style: { width: "32rem" }
          }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_22, [
                createVNode(unref(InputText), {
                  modelValue: unref(classSearchText),
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => isRef(classSearchText) ? classSearchText.value = $event : null),
                  placeholder: "Suchen…",
                  class: "class-search__input",
                  autofocus: ""
                }, null, 8, ["modelValue"]),
                createElementVNode("div", _hoisted_23, [
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(unref(matchingClasses), (eClass) => {
                      return openBlock(), createElementBlock("button", {
                        key: classLabel(eClass),
                        type: "button",
                        class: "class-search__entry",
                        onClick: ($event) => selectSearchedClass(eClass)
                      }, [
                        _cache[7] || (_cache[7] = createElementVNode(
                          "i",
                          { class: "pi pi-file" },
                          null,
                          -1
                          /* CACHED */
                        )),
                        createElementVNode(
                          "span",
                          _hoisted_25,
                          toDisplayString(eClass.getName()),
                          1
                          /* TEXT */
                        ),
                        createElementVNode(
                          "span",
                          _hoisted_26,
                          toDisplayString(packagePathFor(eClass)),
                          1
                          /* TEXT */
                        )
                      ], 8, _hoisted_24);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  )),
                  unref(matchingClasses).length === 0 ? (openBlock(), createElementBlock(
                    "div",
                    _hoisted_27,
                    " Keine Klasse passt zu „" + toDisplayString(unref(classSearchText)) + '" ',
                    1
                    /* TEXT */
                  )) : createCommentVNode("v-if", true)
                ]),
                createElementVNode(
                  "div",
                  _hoisted_28,
                  toDisplayString(unref(matchingClasses).length) + " von " + toDisplayString(unref(searchableClasses).length),
                  1
                  /* TEXT */
                )
              ])
            ]),
            _: 1
            /* STABLE */
          }, 8, ["visible"])
        ],
        2
        /* CLASS */
      );
    };
  }
});

const ReferenceField = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["__scopeId", "data-v-2f490c27"]]);

const _hoisted_1$8 = { class: "etype-field" };
const _hoisted_2$8 = { class: "field-label" };
const _hoisted_3$7 = {
  key: 0,
  class: "p-error"
};
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "ETypeField",
  props: {
    feature: {},
    value: {},
    readonly: { type: Boolean },
    error: {}
  },
  emits: ["update:value"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const availableTypes = computed(() => {
      const ecorePkg = getEcorePackage();
      const types = [];
      const classifiers = ecorePkg.getEClassifiers?.() || [];
      for (const classifier of classifiers) {
        if (typeof classifier.getInstanceClassName === "function" && typeof classifier.isAbstract !== "function") {
          types.push({
            label: classifier.getName() || "Unknown",
            value: classifier
          });
        }
      }
      types.sort((a, b) => a.label.localeCompare(b.label));
      return types;
    });
    const selectedType = ref(props.value);
    watch(() => props.value, (newValue) => {
      selectedType.value = newValue;
    }, { immediate: true });
    function onTypeChange(newType) {
      selectedType.value = newType;
      emit("update:value", newType);
    }
    computed(() => {
      if (!selectedType.value) return "";
      if (typeof selectedType.value.getName === "function") {
        return selectedType.value.getName();
      }
      return "Unknown";
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$8, [
        createElementVNode(
          "label",
          _hoisted_2$8,
          toDisplayString(__props.feature.getName()),
          1
          /* TEXT */
        ),
        createVNode(unref(Dropdown), {
          modelValue: unref(selectedType),
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(selectedType) ? selectedType.value = $event : null),
          options: unref(availableTypes),
          optionLabel: "label",
          optionValue: "value",
          placeholder: "Select type...",
          disabled: __props.readonly,
          class: normalizeClass([{ "p-invalid": __props.error }, "w-full"]),
          onChange: _cache[1] || (_cache[1] = (e) => onTypeChange(e.value))
        }, null, 8, ["modelValue", "options", "disabled", "class"]),
        __props.error ? (openBlock(), createElementBlock(
          "small",
          _hoisted_3$7,
          toDisplayString(__props.error),
          1
          /* TEXT */
        )) : createCommentVNode("v-if", true)
      ]);
    };
  }
});

const ETypeField = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["__scopeId", "data-v-b4ceaba7"]]);

const _hoisted_1$7 = { class: "eclass-field" };
const _hoisted_2$7 = { class: "field-label" };
const _hoisted_3$6 = { class: "eclass-actions" };
const _hoisted_4$6 = {
  key: 0,
  class: "p-error"
};
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "EClassField",
  props: {
    feature: {},
    value: {},
    readonly: { type: Boolean },
    error: {},
    eObject: {},
    rootPackage: {}
  },
  emits: ["update:value"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const tsm = inject("tsm");
    const ClassPickerDialog = shallowRef(
      tsm?.getService?.("ui.model-browser.components")?.ClassPickerDialog ?? null
    );
    const showPicker = ref(false);
    const sourcePackages = computed(() => props.rootPackage ? [props.rootPackage] : []);
    const currentName = computed(() => props.value?.getName?.() ?? null);
    function handleSelect(selection) {
      emit("update:value", selection?.eClass ?? null);
      showPicker.value = false;
    }
    function clear() {
      emit("update:value", null);
    }
    return (_ctx, _cache) => {
      const _directive_tooltip = resolveDirective("tooltip");
      return openBlock(), createElementBlock("div", _hoisted_1$7, [
        createElementVNode(
          "label",
          _hoisted_2$7,
          toDisplayString(__props.feature.getName()),
          1
          /* TEXT */
        ),
        createElementVNode(
          "div",
          {
            class: normalizeClass(["eclass-field-value", { "p-invalid": __props.error }])
          },
          [
            createElementVNode(
              "span",
              {
                class: normalizeClass(["eclass-name", { placeholder: !unref(currentName) }])
              },
              toDisplayString(unref(currentName) || "Select class…"),
              3
              /* TEXT, CLASS */
            ),
            createElementVNode("div", _hoisted_3$6, [
              !__props.readonly && unref(currentName) ? withDirectives((openBlock(), createBlock(
                unref(Button),
                {
                  key: 0,
                  icon: "pi pi-times",
                  text: "",
                  rounded: "",
                  size: "small",
                  onClick: clear
                },
                null,
                512
                /* NEED_PATCH */
              )), [
                [
                  _directive_tooltip,
                  "Clear",
                  void 0,
                  { bottom: true }
                ]
              ]) : createCommentVNode("v-if", true),
              !__props.readonly ? (openBlock(), createBlock(unref(Button), {
                key: 1,
                label: "Select…",
                size: "small",
                severity: "secondary",
                onClick: _cache[0] || (_cache[0] = ($event) => showPicker.value = true)
              })) : createCommentVNode("v-if", true)
            ])
          ],
          2
          /* CLASS */
        ),
        __props.error ? (openBlock(), createElementBlock(
          "small",
          _hoisted_4$6,
          toDisplayString(__props.error),
          1
          /* TEXT */
        )) : createCommentVNode("v-if", true),
        createCommentVNode(" Shared class picker (via TSM service) "),
        unref(ClassPickerDialog) ? (openBlock(), createBlock(resolveDynamicComponent(unref(ClassPickerDialog)), {
          key: 1,
          visible: unref(showPicker),
          "onUpdate:visible": _cache[1] || (_cache[1] = ($event) => isRef(showPicker) ? showPicker.value = $event : null),
          header: "Select Type",
          "source-packages": unref(sourcePackages),
          "include-ecore-classes": true,
          onSelect: handleSelect
        }, null, 40, ["visible", "source-packages"])) : createCommentVNode("v-if", true)
      ]);
    };
  }
});

const EClassField = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-e5bb95aa"]]);

const _hoisted_1$6 = { class: "eopposite-field" };
const _hoisted_2$6 = { class: "field-label" };
const _hoisted_3$5 = {
  key: 0,
  class: "hint"
};
const _hoisted_4$5 = {
  key: 1,
  class: "hint"
};
const _hoisted_5$5 = {
  key: 2,
  class: "p-error"
};
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "EOppositeField",
  props: {
    feature: {},
    value: {},
    readonly: { type: Boolean },
    error: {},
    eObject: {}
  },
  emits: ["update:value"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    function resolveInLiveResource(nsURI, className) {
      if (!props.eObject) return null;
      const resource = props.eObject.eResource?.();
      if (!resource) return null;
      const contents = resource.getContents();
      for (let i = 0; i < contents.size(); i++) {
        const root = contents.get(i);
        const found = walkPackageForClass(root, nsURI, className);
        if (found) return found;
      }
      return null;
    }
    function walkPackageForClass(pkg, nsURI, className) {
      if (!pkg || typeof pkg.getEClassifiers !== "function") return null;
      const pkgNsURI = pkg.getNsURI?.();
      for (const c of pkg.getEClassifiers()) {
        if (c.getName?.() === className && (!nsURI || pkgNsURI === nsURI)) {
          if ("isAbstract" in c && "isInterface" in c) return c;
        }
      }
      for (const sub of pkg.getESubpackages?.() || []) {
        const found = walkPackageForClass(sub, nsURI, className);
        if (found) return found;
      }
      return null;
    }
    const targetEClass = computed(() => {
      if (!props.eObject) return null;
      try {
        const eRef = props.eObject;
        const rawTarget = eRef.getEReferenceType?.();
        if (!rawTarget) return null;
        const targetName = rawTarget.getName?.();
        const targetPkg = rawTarget.getEPackage?.();
        const targetNsURI = targetPkg?.getNsURI?.() || null;
        if (targetName) {
          const liveTarget = resolveInLiveResource(targetNsURI, targetName);
          if (liveTarget) return liveTarget;
        }
        return rawTarget;
      } catch {
        return null;
      }
    });
    const containingEClass = computed(() => {
      if (!props.eObject) return null;
      try {
        const container = props.eObject.eContainer?.();
        if (container && typeof container.isAbstract === "function") {
          return container;
        }
      } catch {
      }
      return null;
    });
    const availableOpposites = computed(() => {
      const opposites = [];
      const target = targetEClass.value;
      const containing = containingEClass.value;
      if (!target) return opposites;
      try {
        const allRefs = target.getEAllReferences?.() || [];
        for (const ref of allRefs) {
          try {
            const refTarget = ref.getEReferenceType?.();
            if (refTarget && containing) {
              const refTargetName = refTarget.getName();
              const containingName = containing.getName();
              if (refTargetName === containingName || isSuperTypeOf(refTarget, containing)) {
                opposites.push({
                  label: ref.getName() || "Unknown",
                  value: ref
                });
              }
            }
          } catch {
          }
        }
      } catch (e) {
        console.warn("[EOppositeField] Failed to get references:", e);
      }
      return opposites;
    });
    function isSuperTypeOf(potentialSuper, sub) {
      if (potentialSuper === sub) return true;
      try {
        const superTypes = sub.getESuperTypes?.() || [];
        for (const st of superTypes) {
          if (st === potentialSuper || isSuperTypeOf(potentialSuper, st)) {
            return true;
          }
        }
      } catch {
      }
      return false;
    }
    const selectedOption = computed({
      get() {
        if (!props.value) return null;
        const found = availableOpposites.value.find((opt) => {
          if (opt.value === props.value) return true;
          const optName = opt.value.getName?.();
          const valName = props.value?.getName?.();
          return optName && valName && optName === valName;
        });
        return found || null;
      },
      set(option) {
        emit("update:value", option?.value ?? null);
      }
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$6, [
        createElementVNode(
          "label",
          _hoisted_2$6,
          toDisplayString(__props.feature.getName()),
          1
          /* TEXT */
        ),
        createVNode(unref(Dropdown), {
          modelValue: unref(selectedOption),
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(selectedOption) ? selectedOption.value = $event : null),
          options: unref(availableOpposites),
          optionLabel: "label",
          dataKey: "label",
          placeholder: "Select opposite...",
          disabled: __props.readonly || unref(availableOpposites).length === 0,
          class: normalizeClass([{ "p-invalid": __props.error }, "w-full"]),
          showClear: ""
        }, null, 8, ["modelValue", "options", "disabled", "class"]),
        !unref(targetEClass) ? (openBlock(), createElementBlock("small", _hoisted_3$5, "Set eType first to see available opposites")) : unref(availableOpposites).length === 0 ? (openBlock(), createElementBlock(
          "small",
          _hoisted_4$5,
          "No matching references in " + toDisplayString(unref(targetEClass).getName()),
          1
          /* TEXT */
        )) : createCommentVNode("v-if", true),
        __props.error ? (openBlock(), createElementBlock(
          "small",
          _hoisted_5$5,
          toDisplayString(__props.error),
          1
          /* TEXT */
        )) : createCommentVNode("v-if", true)
      ]);
    };
  }
});

const EOppositeField = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-ed504d93"]]);

const _hoisted_1$5 = { class: "derived-field" };
const _hoisted_2$5 = { class: "field-header" };
const _hoisted_3$4 = { class: "field-label" };
const _hoisted_4$4 = { class: "pi pi-calculator derived-icon" };
const _hoisted_5$4 = { class: "error-text" };
const _hoisted_6$4 = { class: "reference-list" };
const _hoisted_7$4 = { class: "value-text" };
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "DerivedField",
  props: {
    feature: {},
    eObject: {},
    problemsService: {}
  },
  emits: ["navigate"],
  setup(__props, { emit: __emit }) {
    const OCL_SOURCES = ["http://www.eclipse.org/fennec/m2x/ocl/1.0", "http://www.eclipse.org/emf/2002/Ecore/OCL", "http://www.eclipse.org/OCL/Pivot"];
    function isOclSource(s) {
      return !!s && OCL_SOURCES.includes(s);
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
    const emit = __emit;
    const computedValue = ref(null);
    const isLoading = ref(false);
    const error = ref(null);
    const oclExpression = ref(null);
    const featureName = computed(() => props.feature.getName());
    const isReference = computed(() => isEReference(props.feature));
    computed(() => isMany(props.feature));
    const displayName = computed(() => {
      const name = featureName.value;
      return name.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase());
    });
    async function getOclExpressionAsync() {
      try {
        const coclLoader = await loadCoclLoader();
        if (coclLoader?.getDerivedConstraint) {
          const eClass = props.eObject.eClass();
          const className = eClass.getName();
          const pkg = eClass.getEPackage();
          const pkgName = pkg?.getName();
          const fullClassName = pkgName ? `${pkgName}.${className}` : className;
          let constraint = coclLoader.getDerivedConstraint(fullClassName, featureName.value);
          if (!constraint) {
            constraint = coclLoader.getDerivedConstraint(className, featureName.value);
          }
          if (constraint) {
            console.log("[DerivedField] Found C-OCL DERIVED constraint for", fullClassName + "." + featureName.value, ":", constraint.expression);
            return constraint.expression;
          }
        }
      } catch (e) {
        console.warn("[DerivedField] Error getting C-OCL derived constraint:", e);
      }
      return getOclExpressionFromAnnotation();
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
      if (typeof details.get === "function" && typeof details.size === "function") {
        try {
          const val = details.get(targetKey);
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
    function getOclExpressionFromAnnotation() {
      try {
        const annotations = props.feature.getEAnnotations?.() || [];
        for (const annotation of annotations) {
          const source = getAnnotationSource(annotation);
          if (isOclSource(source)) {
            const derivation = getAnnotationDetailValue(annotation, "derivation");
            if (derivation) return derivation;
            const body = getAnnotationDetailValue(annotation, "body");
            if (body) return body;
          }
        }
      } catch (e) {
        console.warn("[DerivedField] Error getting OCL expression from annotation:", e);
      }
      return null;
    }
    async function evaluate() {
      if (!props.problemsService) {
        error.value = "OCL service not available";
        return;
      }
      isLoading.value = true;
      error.value = null;
      try {
        oclExpression.value = await getOclExpressionAsync();
        let result = void 0;
        if (oclExpression.value && props.problemsService.query) {
          result = await props.problemsService.query(props.eObject, oclExpression.value);
        } else {
          result = await props.problemsService.evaluateDerived(props.eObject, featureName.value);
        }
        computedValue.value = result;
      } catch (e) {
        console.error("[DerivedField] Evaluation error:", e);
        error.value = e.message || "Evaluation failed";
        computedValue.value = null;
      } finally {
        isLoading.value = false;
      }
    }
    const displayValue = computed(() => {
      if (isLoading.value) return "Computing...";
      if (error.value) return `Error: ${error.value}`;
      if (computedValue.value === null || computedValue.value === void 0) return "—";
      const val = computedValue.value;
      if (Array.isArray(val)) {
        if (val.length === 0) return "Empty";
        if (isReference.value) {
          return val.map((obj) => getObjectLabel(obj)).join(", ");
        }
        return val.join(", ");
      }
      if (isReference.value && val && typeof val === "object") {
        return getObjectLabel(val);
      }
      if (typeof val === "boolean") return val ? "Yes" : "No";
      if (val instanceof Date) return val.toLocaleDateString();
      return String(val);
    });
    function getObjectLabel(obj) {
      try {
        const eClass = obj.eClass();
        const className = eClass.getName();
        const nameFeature = eClass.getEStructuralFeature("name");
        if (nameFeature) {
          const name = obj.eGet(nameFeature);
          if (name) return `${name} (${className})`;
        }
        return `[${className}]`;
      } catch {
        return "[Object]";
      }
    }
    function handleNavigate(obj) {
      emit("navigate", obj);
    }
    const clickableReferences = computed(() => {
      if (!isReference.value || computedValue.value === null) return [];
      const val = computedValue.value;
      if (Array.isArray(val)) return val;
      if (val && typeof val === "object") return [val];
      return [];
    });
    const tooltipContent = computed(() => {
      if (oclExpression.value) {
        return `OCL: ${oclExpression.value}`;
      }
      return "Derived value (no OCL expression found)";
    });
    class DerivedValueAdapter extends AdapterImpl {
      onChanged;
      constructor(onChanged) {
        super();
        this.onChanged = onChanged;
      }
      notifyChanged(notification) {
        console.log("[DerivedField] EObject changed:", notification.toString?.() || notification);
        this.onChanged();
      }
    }
    let currentAdapter = null;
    function attachAdapter(obj) {
      if (!obj) return;
      currentAdapter = new DerivedValueAdapter(() => {
        evaluate();
      });
      try {
        const rawObj = toRaw(obj);
        const adapters = rawObj.eAdapters?.();
        if (adapters) {
          adapters.push(currentAdapter);
          console.log("[DerivedField] Adapter attached to eObject");
        } else {
          console.warn("[DerivedField] eObject does not support eAdapters");
        }
      } catch (e) {
        console.warn("[DerivedField] Failed to attach adapter:", e);
      }
    }
    function detachAdapter(obj) {
      if (!obj || !currentAdapter) return;
      try {
        const rawObj = toRaw(obj);
        const adapters = rawObj.eAdapters?.();
        if (adapters) {
          const idx = adapters.indexOf(currentAdapter);
          if (idx >= 0) {
            adapters.splice(idx, 1);
            console.log("[DerivedField] Adapter detached from eObject");
          }
        }
      } catch (e) {
        console.warn("[DerivedField] Failed to detach adapter:", e);
      }
      currentAdapter = null;
    }
    onMounted(() => {
      evaluate();
      attachAdapter(props.eObject);
    });
    onUnmounted(() => {
      detachAdapter(props.eObject);
    });
    watch(() => props.eObject, (newObj, oldObj) => {
      detachAdapter(oldObj);
      evaluate();
      if (newObj) {
        attachAdapter(newObj);
      }
    });
    watch(() => props.problemsService, (newService) => {
      if (newService && (computedValue.value === null || computedValue.value === void 0)) {
        evaluate();
      }
    });
    return (_ctx, _cache) => {
      const _directive_tooltip = resolveDirective("tooltip");
      return openBlock(), createElementBlock("div", _hoisted_1$5, [
        createElementVNode("div", _hoisted_2$5, [
          createElementVNode("span", _hoisted_3$4, [
            withDirectives(createElementVNode(
              "i",
              _hoisted_4$4,
              null,
              512
              /* NEED_PATCH */
            ), [
              [
                _directive_tooltip,
                unref(tooltipContent),
                void 0,
                { top: true }
              ]
            ]),
            createTextVNode(
              " " + toDisplayString(unref(displayName)),
              1
              /* TEXT */
            )
          ]),
          _cache[0] || (_cache[0] = createElementVNode(
            "span",
            { class: "derived-badge" },
            "derived",
            -1
            /* CACHED */
          ))
        ]),
        createElementVNode(
          "div",
          {
            class: normalizeClass(["field-value", { "has-error": unref(error), "is-loading": unref(isLoading) }])
          },
          [
            createCommentVNode(" Loading state "),
            unref(isLoading) ? (openBlock(), createElementBlock(
              Fragment,
              { key: 0 },
              [
                _cache[1] || (_cache[1] = createElementVNode(
                  "i",
                  { class: "pi pi-spin pi-spinner" },
                  null,
                  -1
                  /* CACHED */
                )),
                _cache[2] || (_cache[2] = createElementVNode(
                  "span",
                  { class: "loading-text" },
                  "Computing...",
                  -1
                  /* CACHED */
                ))
              ],
              64
              /* STABLE_FRAGMENT */
            )) : unref(error) ? (openBlock(), createElementBlock(
              Fragment,
              { key: 1 },
              [
                createCommentVNode(" Error state "),
                _cache[3] || (_cache[3] = createElementVNode(
                  "i",
                  { class: "pi pi-exclamation-triangle error-icon" },
                  null,
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "span",
                  _hoisted_5$4,
                  toDisplayString(unref(error)),
                  1
                  /* TEXT */
                )
              ],
              64
              /* STABLE_FRAGMENT */
            )) : unref(isReference) && unref(clickableReferences).length > 0 ? (openBlock(), createElementBlock(
              Fragment,
              { key: 2 },
              [
                createCommentVNode(" Reference value(s) - clickable "),
                createElementVNode("div", _hoisted_6$4, [
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(unref(clickableReferences), (obj, idx) => {
                      return openBlock(), createBlock(unref(Button), {
                        key: idx,
                        label: getObjectLabel(obj),
                        link: "",
                        size: "small",
                        class: "reference-link",
                        onClick: ($event) => handleNavigate(obj)
                      }, null, 8, ["label", "onClick"]);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ])
              ],
              64
              /* STABLE_FRAGMENT */
            )) : (openBlock(), createElementBlock(
              Fragment,
              { key: 3 },
              [
                createCommentVNode(" Primitive value "),
                createElementVNode(
                  "span",
                  _hoisted_7$4,
                  toDisplayString(unref(displayValue)),
                  1
                  /* TEXT */
                )
              ],
              64
              /* STABLE_FRAGMENT */
            ))
          ],
          2
          /* CLASS */
        )
      ]);
    };
  }
});

const DerivedField = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-3df0667c"]]);

const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "PropertyField",
  props: {
    feature: {},
    eObject: {},
    value: {},
    readonly: { type: Boolean },
    error: {},
    label: {},
    widgetHint: {},
    availableObjects: {},
    validChildClasses: {},
    rootPackage: {},
    problemsService: {},
    oclFilter: {}
  },
  emits: ["update:value", "create", "select", "navigate", "search", "ocl-blocked"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const featureInfo = computed(() => analyzeFeature(props.feature));
    const isEAttributeTypeFeature = computed(() => {
      const featureName = props.feature.getName();
      if (featureName !== "eType" && featureName !== "eAttributeType") {
        return false;
      }
      const eObj = props.eObject;
      return eObj && typeof eObj.getEAttributeType === "function";
    });
    const isEReferenceTypeFeature = computed(() => {
      const featureName = props.feature.getName();
      if (featureName !== "eType" && featureName !== "eReferenceType") {
        return false;
      }
      const eObj = props.eObject;
      return eObj && typeof eObj.getEReferenceType === "function";
    });
    const isEOppositeFeature = computed(() => {
      const featureName = props.feature.getName();
      if (featureName !== "eOpposite") {
        return false;
      }
      const eObj = props.eObject;
      return eObj && typeof eObj.getEReferenceType === "function";
    });
    const { getCustomEditor } = usePropertyRegistry();
    const customEditor = computed(() => getCustomEditor(props.feature, props.eObject));
    function onUpdate(value) {
      emit("update:value", value);
    }
    function onCreate(eClass) {
      emit("create", eClass);
    }
    function onSelect(eObject) {
      emit("select", eObject);
    }
    function onNavigate(eObject) {
      emit("navigate", eObject);
    }
    function onSearch(feature, callback) {
      emit("search", feature, callback);
    }
    function onOclBlocked(object, reason) {
      emit("ocl-blocked", object, reason);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(
        Fragment,
        null,
        [
          createCommentVNode(" Custom editor from registry (highest priority) "),
          unref(customEditor) ? (openBlock(), createBlock(resolveDynamicComponent(unref(customEditor)), {
            key: 0,
            feature: __props.feature,
            eObject: __props.eObject,
            value: __props.value,
            readonly: __props.readonly,
            error: __props.error,
            "onUpdate:value": onUpdate,
            onNavigate
          }, null, 40, ["feature", "eObject", "value", "readonly", "error"])) : (openBlock(), createElementBlock(
            Fragment,
            { key: 1 },
            [
              createCommentVNode(" Built-in editors (fallback) "),
              createCommentVNode(" Derived features (read-only, OCL computed) "),
              unref(featureInfo).isDerived && !unref(featureInfo).isTransient ? (openBlock(), createBlock(DerivedField, {
                key: 0,
                feature: __props.feature,
                eObject: __props.eObject,
                problemsService: __props.problemsService,
                onNavigate
              }, null, 8, ["feature", "eObject", "problemsService"])) : !unref(featureInfo).isTransient ? (openBlock(), createElementBlock(
                Fragment,
                { key: 1 },
                [
                  createCommentVNode(" Skip transient features, show regular features "),
                  createCommentVNode(" Attribute field "),
                  unref(featureInfo).isAttribute ? (openBlock(), createBlock(AttributeField, {
                    key: 0,
                    feature: __props.feature,
                    value: __props.value,
                    label: __props.label,
                    widgetHint: __props.widgetHint,
                    "onUpdate:value": onUpdate,
                    readonly: __props.readonly,
                    error: __props.error
                  }, null, 8, ["feature", "value", "label", "widgetHint", "readonly", "error"])) : unref(featureInfo).isReference && unref(isEAttributeTypeFeature) ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 1 },
                    [
                      createCommentVNode(" EType field for EDataType selection (only for EAttribute.eType) "),
                      createVNode(ETypeField, {
                        feature: __props.feature,
                        value: __props.value,
                        "onUpdate:value": onUpdate,
                        readonly: __props.readonly,
                        error: __props.error
                      }, null, 8, ["feature", "value", "readonly", "error"])
                    ],
                    2112
                    /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                  )) : unref(featureInfo).isReference && unref(isEReferenceTypeFeature) ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 2 },
                    [
                      createCommentVNode(" EClass field for EClass selection (only for EReference.eType) "),
                      createVNode(EClassField, {
                        feature: __props.feature,
                        value: __props.value,
                        eObject: __props.eObject,
                        rootPackage: __props.rootPackage,
                        "onUpdate:value": onUpdate,
                        readonly: __props.readonly,
                        error: __props.error
                      }, null, 8, ["feature", "value", "eObject", "rootPackage", "readonly", "error"])
                    ],
                    2112
                    /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                  )) : unref(featureInfo).isReference && unref(isEOppositeFeature) ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 3 },
                    [
                      createCommentVNode(" EOpposite field for selecting opposite reference "),
                      createVNode(EOppositeField, {
                        feature: __props.feature,
                        value: __props.value,
                        eObject: __props.eObject,
                        "onUpdate:value": onUpdate,
                        readonly: __props.readonly,
                        error: __props.error
                      }, null, 8, ["feature", "value", "eObject", "readonly", "error"])
                    ],
                    2112
                    /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                  )) : unref(featureInfo).isReference ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 4 },
                    [
                      createCommentVNode(" Reference field "),
                      createVNode(ReferenceField, {
                        feature: __props.feature,
                        value: __props.value,
                        label: __props.label,
                        "onUpdate:value": onUpdate,
                        onCreate,
                        onSelect,
                        onNavigate,
                        onSearch,
                        onOclBlocked,
                        readonly: __props.readonly,
                        error: __props.error,
                        availableObjects: __props.availableObjects,
                        validChildClasses: __props.validChildClasses,
                        oclFilter: __props.oclFilter,
                        sourceObject: __props.eObject,
                        problemsService: __props.problemsService
                      }, null, 8, ["feature", "value", "label", "readonly", "error", "availableObjects", "validChildClasses", "oclFilter", "sourceObject", "problemsService"])
                    ],
                    2112
                    /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                  )) : createCommentVNode("v-if", true)
                ],
                64
                /* STABLE_FRAGMENT */
              )) : createCommentVNode("v-if", true)
            ],
            64
            /* STABLE_FRAGMENT */
          ))
        ],
        2112
        /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
      );
    };
  }
});

const _hoisted_1$4 = { class: "class-selector" };
const _hoisted_2$4 = {
  key: 0,
  class: "selector-label"
};
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "ClassSelector",
  props: {
    classes: {},
    modelValue: {},
    label: {},
    placeholder: {},
    labelFor: { type: Function }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const options = computed(() => {
      const beschriftung = props.labelFor ?? ((c) => c.getName() ?? "");
      return props.classes.filter((eClass) => !eClass.isAbstract()).map((eClass) => ({
        label: beschriftung(eClass),
        value: eClass
      })).sort((a, b) => a.label.localeCompare(b.label, "de"));
    });
    function onUpdate(eClass) {
      emit("update:modelValue", eClass);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$4, [
        __props.label ? (openBlock(), createElementBlock(
          "label",
          _hoisted_2$4,
          toDisplayString(__props.label),
          1
          /* TEXT */
        )) : createCommentVNode("v-if", true),
        createVNode(unref(Dropdown), {
          modelValue: __props.modelValue,
          "onUpdate:modelValue": onUpdate,
          options: unref(options),
          optionLabel: "label",
          optionValue: "value",
          placeholder: __props.placeholder || "Select class...",
          class: "w-full",
          filter: "",
          filterPlaceholder: "Search..."
        }, null, 8, ["modelValue", "options", "placeholder"])
      ]);
    };
  }
});

const ClassSelector = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-fb88dabf"]]);

const _hoisted_1$3 = { class: "operation-field" };
const _hoisted_2$3 = { class: "field-header" };
const _hoisted_3$3 = { class: "field-label" };
const _hoisted_4$3 = { class: "pi pi-code operation-icon" };
const _hoisted_5$3 = { class: "return-type" };
const _hoisted_6$3 = {
  key: 0,
  class: "not-executed"
};
const _hoisted_7$3 = { class: "error-text" };
const _hoisted_8$2 = { class: "reference-list" };
const _hoisted_9$1 = { class: "value-text" };
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "OperationField",
  props: {
    operation: {},
    eObject: {},
    problemsService: {},
    autoExecute: { type: Boolean }
  },
  emits: ["navigate", "open-parameter-dialog"],
  setup(__props, { emit: __emit }) {
    const OCL_SOURCES = ["http://www.eclipse.org/fennec/m2x/ocl/1.0", "http://www.eclipse.org/emf/2002/Ecore/OCL", "http://www.eclipse.org/OCL/Pivot"];
    function isOclSource(s) {
      return !!s && OCL_SOURCES.includes(s);
    }
    const props = __props;
    const emit = __emit;
    const result = ref(null);
    const isExecuting = ref(false);
    const error = ref(null);
    const hasExecuted = ref(false);
    const oclExpression = ref(null);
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
    function getElementType(element) {
      let eType = element.getEType?.();
      if (eType) return eType;
      const eClass = element.eClass?.();
      if (eClass) {
        const typeFeature = eClass.getEStructuralFeature?.("eType");
        if (typeFeature) {
          eType = element.eGet?.(typeFeature);
          if (eType) return eType;
        }
      }
      return null;
    }
    function getOperationParameters(op) {
      let params = op.getEParameters?.();
      if (params && (Array.isArray(params) || params.data)) {
        return params.data ?? params ?? [];
      }
      const eClass = op.eClass?.();
      if (eClass) {
        const paramsFeature = eClass.getEStructuralFeature?.("eParameters");
        if (paramsFeature) {
          params = op.eGet?.(paramsFeature);
          if (params) {
            return params.data ?? params ?? [];
          }
        }
      }
      return [];
    }
    function getElementAnnotations(element) {
      let annotations = element.getEAnnotations?.();
      if (annotations && (Array.isArray(annotations) || annotations.data)) {
        return annotations.data ?? annotations ?? [];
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
    const operationName = computed(() => getElementName(props.operation));
    const returnType = computed(() => {
      const eType = getElementType(props.operation);
      return eType ? getElementName(eType) : "void";
    });
    const parameters = computed(() => {
      return getOperationParameters(props.operation);
    });
    const hasParameters = computed(() => parameters.value.length > 0);
    const displayName = computed(() => {
      const name = operationName.value;
      const params = parameters.value.map((p) => {
        const pType = getElementType(p);
        const pTypeName = pType ? getElementName(pType) : "?";
        return `${getElementName(p)}: ${pTypeName}`;
      }).join(", ");
      return `${name}(${params})`;
    });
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
      if (typeof details.get === "function" && typeof details.size === "function") {
        try {
          const val = details.get(targetKey);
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
    function getOclExpression() {
      try {
        const annotations = getElementAnnotations(props.operation);
        for (const annotation of annotations) {
          const source = getAnnotationSource(annotation);
          if (isOclSource(source)) {
            const body = getAnnotationDetailValue(annotation, "body");
            if (body) return body;
          }
        }
      } catch (e) {
        console.warn("[OperationField] Error getting OCL expression:", e);
      }
      return null;
    }
    async function execute(params) {
      if (!props.problemsService) {
        error.value = "OCL service not available";
        return;
      }
      isExecuting.value = true;
      error.value = null;
      try {
        oclExpression.value = getOclExpression();
        let execResult = void 0;
        if (oclExpression.value && props.problemsService.query) {
          let expression = oclExpression.value;
          if (params && Object.keys(params).length > 0) {
            for (const [paramName, paramValue] of Object.entries(params)) {
              let oclValue;
              if (typeof paramValue === "string") {
                oclValue = `'${paramValue}'`;
              } else if (typeof paramValue === "number") {
                oclValue = String(paramValue);
              } else if (typeof paramValue === "boolean") {
                oclValue = paramValue ? "true" : "false";
              } else if (paramValue === null || paramValue === void 0) {
                oclValue = "null";
              } else if (typeof paramValue === "object" && paramValue.name) {
                oclValue = paramValue.name;
              } else {
                oclValue = "null";
              }
              expression = expression.replace(new RegExp(`\\b${paramName}\\b`, "g"), oclValue);
            }
          }
          execResult = await props.problemsService.query(props.eObject, expression);
        } else {
          execResult = await props.problemsService.executeOperation(
            props.eObject,
            operationName.value,
            params
          );
        }
        result.value = execResult;
        hasExecuted.value = true;
      } catch (e) {
        console.error("[OperationField] Execution error:", e);
        error.value = e.message || "Execution failed";
        result.value = null;
      } finally {
        isExecuting.value = false;
      }
    }
    function handleExecute() {
      if (hasParameters.value) {
        emit("open-parameter-dialog", props.operation, (params) => {
          execute(params);
        });
      } else {
        execute();
      }
    }
    const displayResult = computed(() => {
      if (isExecuting.value) return "Executing...";
      if (error.value) return `Error: ${error.value}`;
      if (!hasExecuted.value) return "—";
      if (result.value === null || result.value === void 0) return "null";
      const val = result.value;
      if (Array.isArray(val)) {
        if (val.length === 0) return "[]";
        if (typeof val[0] === "object" && val[0]?.eClass) {
          return val.map((obj) => getObjectLabel(obj)).join(", ");
        }
        return `[${val.join(", ")}]`;
      }
      if (val && typeof val === "object" && val.eClass) {
        return getObjectLabel(val);
      }
      if (typeof val === "boolean") return val ? "true" : "false";
      if (val instanceof Date) return val.toLocaleDateString();
      return String(val);
    });
    function getObjectLabel(obj) {
      try {
        const eClass = obj.eClass();
        const className = eClass.getName();
        const nameFeature = eClass.getEStructuralFeature("name");
        if (nameFeature) {
          const name = obj.eGet(nameFeature);
          if (name) return `${name} (${className})`;
        }
        return `[${className}]`;
      } catch {
        return "[Object]";
      }
    }
    function handleNavigate(obj) {
      emit("navigate", obj);
    }
    const isResultReference = computed(() => {
      if (!hasExecuted.value || result.value === null) return false;
      const val = result.value;
      if (Array.isArray(val)) {
        return val.length > 0 && typeof val[0] === "object" && val[0]?.eClass;
      }
      return typeof val === "object" && val?.eClass;
    });
    const clickableReferences = computed(() => {
      if (!isResultReference.value || result.value === null) return [];
      const val = result.value;
      if (Array.isArray(val)) return val;
      if (val && typeof val === "object") return [val];
      return [];
    });
    const tooltipContent = computed(() => {
      if (oclExpression.value) {
        return `OCL: ${oclExpression.value}`;
      }
      return "Operation (no OCL expression found)";
    });
    onMounted(async () => {
      oclExpression.value = getOclExpression();
      if (props.autoExecute && !hasParameters.value && oclExpression.value) {
        await execute();
      }
    });
    watch(() => props.eObject, async () => {
      result.value = null;
      hasExecuted.value = false;
      error.value = null;
      oclExpression.value = getOclExpression();
      if (props.autoExecute && !hasParameters.value && oclExpression.value) {
        await execute();
      }
    });
    return (_ctx, _cache) => {
      const _directive_tooltip = resolveDirective("tooltip");
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        createElementVNode("div", _hoisted_2$3, [
          createElementVNode("span", _hoisted_3$3, [
            withDirectives(createElementVNode(
              "i",
              _hoisted_4$3,
              null,
              512
              /* NEED_PATCH */
            ), [
              [
                _directive_tooltip,
                unref(tooltipContent),
                void 0,
                { top: true }
              ]
            ]),
            createTextVNode(
              " " + toDisplayString(unref(displayName)),
              1
              /* TEXT */
            )
          ]),
          createElementVNode(
            "span",
            _hoisted_5$3,
            "→ " + toDisplayString(unref(returnType)),
            1
            /* TEXT */
          ),
          withDirectives(createVNode(unref(Button), {
            icon: "pi pi-play",
            size: "small",
            rounded: "",
            text: "",
            loading: unref(isExecuting),
            disabled: unref(isExecuting),
            onClick: handleExecute
          }, null, 8, ["loading", "disabled"]), [
            [
              _directive_tooltip,
              "Execute operation",
              void 0,
              { top: true }
            ]
          ])
        ]),
        createElementVNode(
          "div",
          {
            class: normalizeClass(["field-value", { "has-error": unref(error), "is-loading": unref(isExecuting) }])
          },
          [
            createCommentVNode(" Not executed yet "),
            !unref(hasExecuted) && !unref(isExecuting) ? (openBlock(), createElementBlock("span", _hoisted_6$3, "Click play to execute")) : unref(isExecuting) ? (openBlock(), createElementBlock(
              Fragment,
              { key: 1 },
              [
                createCommentVNode(" Loading state "),
                _cache[0] || (_cache[0] = createElementVNode(
                  "i",
                  { class: "pi pi-spin pi-spinner" },
                  null,
                  -1
                  /* CACHED */
                )),
                _cache[1] || (_cache[1] = createElementVNode(
                  "span",
                  { class: "loading-text" },
                  "Executing...",
                  -1
                  /* CACHED */
                ))
              ],
              64
              /* STABLE_FRAGMENT */
            )) : unref(error) ? (openBlock(), createElementBlock(
              Fragment,
              { key: 2 },
              [
                createCommentVNode(" Error state "),
                _cache[2] || (_cache[2] = createElementVNode(
                  "i",
                  { class: "pi pi-exclamation-triangle error-icon" },
                  null,
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "span",
                  _hoisted_7$3,
                  toDisplayString(unref(error)),
                  1
                  /* TEXT */
                )
              ],
              64
              /* STABLE_FRAGMENT */
            )) : unref(isResultReference) && unref(clickableReferences).length > 0 ? (openBlock(), createElementBlock(
              Fragment,
              { key: 3 },
              [
                createCommentVNode(" Reference result(s) - clickable "),
                createElementVNode("div", _hoisted_8$2, [
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(unref(clickableReferences), (obj, idx) => {
                      return openBlock(), createBlock(unref(Button), {
                        key: idx,
                        label: getObjectLabel(obj),
                        link: "",
                        size: "small",
                        class: "reference-link",
                        onClick: ($event) => handleNavigate(obj)
                      }, null, 8, ["label", "onClick"]);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ])
              ],
              64
              /* STABLE_FRAGMENT */
            )) : (openBlock(), createElementBlock(
              Fragment,
              { key: 4 },
              [
                createCommentVNode(" Primitive result "),
                createElementVNode(
                  "span",
                  _hoisted_9$1,
                  toDisplayString(unref(displayResult)),
                  1
                  /* TEXT */
                )
              ],
              64
              /* STABLE_FRAGMENT */
            ))
          ],
          2
          /* CLASS */
        )
      ]);
    };
  }
});

const OperationField = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-9d4c5edd"]]);

const _hoisted_1$2 = { class: "parameter-form" };
const _hoisted_2$2 = {
  key: 0,
  class: "no-params"
};
const _hoisted_3$2 = { class: "parameter-label" };
const _hoisted_4$2 = {
  key: 0,
  class: "required-marker"
};
const _hoisted_5$2 = {
  key: 0,
  class: "parameter-doc"
};
const _hoisted_6$2 = { class: "boolean-field" };
const _hoisted_7$2 = ["for"];
const _hoisted_8$1 = { class: "parameter-type" };
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "OperationParameterDialog",
  props: {
    visible: { type: Boolean },
    operation: {},
    eObject: {},
    availableObjects: {}
  },
  emits: ["update:visible", "execute", "cancel"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const parameterValues = ref({});
    function getElementName(element) {
      if (!element) return "unnamed";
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
    function getElementType(element) {
      if (!element) return null;
      let eType = element.getEType?.();
      if (eType) return eType;
      const eClass = element.eClass?.();
      if (eClass) {
        const typeFeature = eClass.getEStructuralFeature?.("eType");
        if (typeFeature) {
          eType = element.eGet?.(typeFeature);
          if (eType) return eType;
        }
      }
      return null;
    }
    function getElementLowerBound(element) {
      if (!element) return 0;
      let lowerBound = element.getLowerBound?.();
      if (typeof lowerBound === "number") return lowerBound;
      const eClass = element.eClass?.();
      if (eClass) {
        const lowerBoundFeature = eClass.getEStructuralFeature?.("lowerBound");
        if (lowerBoundFeature) {
          lowerBound = element.eGet?.(lowerBoundFeature);
          if (typeof lowerBound === "number") return lowerBound;
        }
      }
      if (element.eSettings instanceof Map) {
        lowerBound = element.eSettings.get("lowerBound");
        if (typeof lowerBound === "number") return lowerBound;
      }
      return 0;
    }
    function getOperationParameters(op) {
      if (!op) return [];
      let params = op.getEParameters?.();
      if (params && (Array.isArray(params) || params.data)) {
        return params.data ?? params ?? [];
      }
      const eClass = op.eClass?.();
      if (eClass) {
        const paramsFeature = eClass.getEStructuralFeature?.("eParameters");
        if (paramsFeature) {
          params = op.eGet?.(paramsFeature);
          if (params) {
            return params.data ?? params ?? [];
          }
        }
      }
      return [];
    }
    function getElementAnnotations(element) {
      if (!element) return [];
      let annotations = element.getEAnnotations?.();
      if (annotations && (Array.isArray(annotations) || annotations.data)) {
        return annotations.data ?? annotations ?? [];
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
    function getEnumLiterals(eEnum) {
      if (!eEnum) return [];
      let literals = eEnum.getELiterals?.();
      if (literals && (Array.isArray(literals) || literals.data)) {
        return literals.data ?? literals ?? [];
      }
      const eClass = eEnum.eClass?.();
      if (eClass) {
        const literalsFeature = eClass.getEStructuralFeature?.("eLiterals");
        if (literalsFeature) {
          literals = eEnum.eGet?.(literalsFeature);
          if (literals) {
            return literals.data ?? literals ?? [];
          }
        }
      }
      return [];
    }
    function getEnumOptions(literals) {
      return (literals ?? []).map((literal) => ({
        label: String(
          readLiteralFeature(literal, "getLiteral", "literal") ?? readLiteralFeature(literal, "getName", "name") ?? ""
        ),
        value: literal
      }));
    }
    const parameters = computed(() => {
      return getOperationParameters(props.operation);
    });
    const operationName = computed(() => {
      return getElementName(props.operation) || "Operation";
    });
    watch(() => props.visible, (visible) => {
      if (visible && props.operation) {
        parameterValues.value = {};
        for (const param of parameters.value) {
          const name = getElementName(param);
          const defaultValue = getDefaultValue(param);
          parameterValues.value[name] = defaultValue;
        }
      }
    });
    function getDefaultValue(param) {
      const eType = getElementType(param);
      if (!eType) return null;
      const typeName = getElementName(eType);
      switch (typeName) {
        case "EString":
          return "";
        case "EInt":
        case "EInteger":
        case "ELong":
        case "EFloat":
        case "EDouble":
          return 0;
        case "EBoolean":
          return false;
        default:
          if (isEnumType(eType)) {
            const enumLiterals = getEnumLiterals(eType);
            if (enumLiterals && enumLiterals.length > 0) {
              return enumLiterals[0];
            }
          }
          return null;
      }
    }
    function isEnumType(eType) {
      return eType && typeof eType.getELiterals === "function";
    }
    function isReferenceType(eType) {
      return eType && typeof eType.getEAllStructuralFeatures === "function";
    }
    function getParameterTypeInfo(param) {
      const eType = getElementType(param);
      if (!eType) return { type: "unknown", name: "?" };
      const typeName = getElementName(eType);
      if (["EInt", "EInteger", "ELong"].includes(typeName)) {
        return { type: "integer", name: typeName };
      }
      if (["EFloat", "EDouble"].includes(typeName)) {
        return { type: "decimal", name: typeName };
      }
      if (typeName === "EBoolean") {
        return { type: "boolean", name: typeName };
      }
      if (typeName === "EString") {
        return { type: "string", name: typeName };
      }
      if (isEnumType(eType)) {
        return {
          type: "enum",
          name: typeName,
          literals: getEnumLiterals(eType)
        };
      }
      if (isReferenceType(eType)) {
        return {
          type: "reference",
          name: typeName,
          eClass: eType
        };
      }
      return { type: "unknown", name: typeName };
    }
    function getAvailableObjectsForType(eClass) {
      if (!props.availableObjects) return [];
      return props.availableObjects.filter((obj) => {
        try {
          const objClass = obj.eClass();
          if (objClass === eClass) return true;
          if (objClass.getName() === eClass.getName()) return true;
          const superTypes = objClass.getEAllSuperTypes?.() || [];
          for (const superType of superTypes) {
            if (superType === eClass || superType.getName() === eClass.getName()) {
              return true;
            }
          }
          return false;
        } catch {
          return false;
        }
      });
    }
    function getObjectLabel(obj) {
      try {
        const eClass = obj.eClass();
        const className = eClass.getName();
        const nameFeature = eClass.getEStructuralFeature("name");
        if (nameFeature) {
          const name = obj.eGet(nameFeature);
          if (name) return `${name} (${className})`;
        }
        return `[${className}]`;
      } catch {
        return "[Object]";
      }
    }
    function getParameterDocumentation(param) {
      try {
        const annotations = getElementAnnotations(param);
        for (const annotation of annotations) {
          const annClass = annotation.eClass?.();
          let source;
          if (annClass) {
            const sourceFeature = annClass.getEStructuralFeature?.("source");
            if (sourceFeature) {
              source = annotation.eGet?.(sourceFeature);
            }
          }
          if (!source && annotation.eSettings instanceof Map) {
            source = annotation.eSettings.get("source");
          }
          if (!source) {
            source = annotation.getSource?.() ?? annotation.source;
          }
          if (source === "http://www.eclipse.org/emf/2002/GenModel") {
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
            if (details) {
              if (details.get) {
                return details.get("documentation") || null;
              }
              const entries = details.data ?? details;
              if (Array.isArray(entries)) {
                for (const entry of entries) {
                  const eSettings = entry?.eSettings;
                  if (eSettings instanceof Map) {
                    const key = eSettings.get("key");
                    const value = eSettings.get("value");
                    if (key === "documentation") {
                      return value;
                    }
                  }
                }
              }
            }
          }
        }
      } catch {
      }
      return null;
    }
    const isValid = computed(() => {
      for (const param of parameters.value) {
        const name = getElementName(param);
        const value = parameterValues.value[name];
        const isRequired = getElementLowerBound(param) > 0;
        if (isRequired && (value === null || value === void 0 || value === "")) {
          return false;
        }
      }
      return true;
    });
    function handleExecute() {
      if (!isValid.value) return;
      emit("execute", { ...parameterValues.value });
      emit("update:visible", false);
    }
    function handleCancel() {
      emit("cancel");
      emit("update:visible", false);
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(unref(Dialog), {
        visible: __props.visible,
        "onUpdate:visible": _cache[0] || (_cache[0] = ($event) => _ctx.$emit("update:visible", $event)),
        header: `Execute: ${unref(operationName)}`,
        modal: true,
        closable: true,
        style: { width: "450px" }
      }, {
        footer: withCtx(() => [
          createVNode(unref(Button), {
            label: "Cancel",
            icon: "pi pi-times",
            severity: "secondary",
            onClick: handleCancel
          }),
          createVNode(unref(Button), {
            label: "Execute",
            icon: "pi pi-play",
            disabled: !unref(isValid),
            onClick: handleExecute
          }, null, 8, ["disabled"])
        ]),
        default: withCtx(() => [
          createElementVNode("div", _hoisted_1$2, [
            unref(parameters).length === 0 ? (openBlock(), createElementBlock("div", _hoisted_2$2, " This operation has no parameters. ")) : createCommentVNode("v-if", true),
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(unref(parameters), (param) => {
                return openBlock(), createElementBlock("div", {
                  key: getElementName(param),
                  class: "parameter-field"
                }, [
                  createElementVNode("label", _hoisted_3$2, [
                    createTextVNode(
                      toDisplayString(getElementName(param)) + " ",
                      1
                      /* TEXT */
                    ),
                    getElementLowerBound(param) > 0 ? (openBlock(), createElementBlock("span", _hoisted_4$2, "*")) : createCommentVNode("v-if", true)
                  ]),
                  getParameterDocumentation(param) ? (openBlock(), createElementBlock(
                    "small",
                    _hoisted_5$2,
                    toDisplayString(getParameterDocumentation(param)),
                    1
                    /* TEXT */
                  )) : createCommentVNode("v-if", true),
                  createCommentVNode(" String input "),
                  getParameterTypeInfo(param).type === "string" ? (openBlock(), createBlock(unref(InputText), {
                    key: 1,
                    modelValue: unref(parameterValues)[getElementName(param)],
                    "onUpdate:modelValue": ($event) => unref(parameterValues)[getElementName(param)] = $event,
                    class: "w-full",
                    placeholder: `Enter ${getElementName(param)}...`
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])) : getParameterTypeInfo(param).type === "integer" ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 2 },
                    [
                      createCommentVNode(" Integer input "),
                      createVNode(unref(InputNumber), {
                        modelValue: unref(parameterValues)[getElementName(param)],
                        "onUpdate:modelValue": ($event) => unref(parameterValues)[getElementName(param)] = $event,
                        class: "w-full",
                        useGrouping: false
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ],
                    2112
                    /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                  )) : getParameterTypeInfo(param).type === "decimal" ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 3 },
                    [
                      createCommentVNode(" Decimal input "),
                      createVNode(unref(InputNumber), {
                        modelValue: unref(parameterValues)[getElementName(param)],
                        "onUpdate:modelValue": ($event) => unref(parameterValues)[getElementName(param)] = $event,
                        class: "w-full",
                        minFractionDigits: 1,
                        maxFractionDigits: 6
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ],
                    2112
                    /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                  )) : getParameterTypeInfo(param).type === "boolean" ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 4 },
                    [
                      createCommentVNode(" Boolean input "),
                      createElementVNode("div", _hoisted_6$2, [
                        createVNode(unref(Checkbox), {
                          modelValue: unref(parameterValues)[getElementName(param)],
                          "onUpdate:modelValue": ($event) => unref(parameterValues)[getElementName(param)] = $event,
                          inputId: getElementName(param),
                          binary: true
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "inputId"]),
                        createElementVNode("label", {
                          for: getElementName(param)
                        }, toDisplayString(getElementName(param)), 9, _hoisted_7$2)
                      ])
                    ],
                    2112
                    /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                  )) : getParameterTypeInfo(param).type === "enum" ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 5 },
                    [
                      createCommentVNode(" Enum dropdown "),
                      createVNode(unref(Select), {
                        modelValue: unref(parameterValues)[getElementName(param)],
                        "onUpdate:modelValue": ($event) => unref(parameterValues)[getElementName(param)] = $event,
                        options: getEnumOptions(getParameterTypeInfo(param).literals),
                        optionLabel: "label",
                        optionValue: "value",
                        class: "w-full",
                        placeholder: `Select ${getElementName(param)}...`
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "options", "placeholder"])
                    ],
                    2112
                    /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                  )) : getParameterTypeInfo(param).type === "reference" ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 6 },
                    [
                      createCommentVNode(" Reference selector "),
                      createVNode(unref(Select), {
                        modelValue: unref(parameterValues)[getElementName(param)],
                        "onUpdate:modelValue": ($event) => unref(parameterValues)[getElementName(param)] = $event,
                        options: getAvailableObjectsForType(getParameterTypeInfo(param).eClass),
                        optionLabel: getObjectLabel,
                        class: "w-full",
                        placeholder: `Select ${getParameterTypeInfo(param).name}...`,
                        filter: true
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "options", "placeholder"])
                    ],
                    2112
                    /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                  )) : (openBlock(), createElementBlock(
                    Fragment,
                    { key: 7 },
                    [
                      createCommentVNode(" Unknown type - show as text "),
                      createVNode(unref(InputText), {
                        modelValue: unref(parameterValues)[getElementName(param)],
                        "onUpdate:modelValue": ($event) => unref(parameterValues)[getElementName(param)] = $event,
                        class: "w-full",
                        placeholder: `Enter ${getElementName(param)}...`
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                    ],
                    2112
                    /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                  )),
                  createElementVNode(
                    "small",
                    _hoisted_8$1,
                    " Type: " + toDisplayString(getParameterTypeInfo(param).name),
                    1
                    /* TEXT */
                  )
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ])
        ]),
        _: 1
        /* STABLE */
      }, 8, ["visible", "header"]);
    };
  }
});

const OperationParameterDialog = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-bc850f7c"]]);

const _hoisted_1$1 = { class: "instance-editor" };
const _hoisted_2$1 = { class: "editor-header" };
const _hoisted_3$1 = { class: "header-info" };
const _hoisted_4$1 = { class: "class-name" };
const _hoisted_5$1 = {
  key: 0,
  class: "instance-name"
};
const _hoisted_6$1 = {
  key: 1,
  class: "new-badge"
};
const _hoisted_7$1 = {
  key: 2,
  class: "dirty-indicator",
  title: "Unsaved changes"
};
const _hoisted_8 = { class: "header-actions" };
const _hoisted_9 = {
  key: 0,
  class: "class-selection"
};
const _hoisted_10 = {
  key: 1,
  class: "editor-content"
};
const _hoisted_11 = { class: "fields-grid" };
const _hoisted_12 = { class: "fields-grid" };
const _hoisted_13 = { class: "fields-grid" };
const _hoisted_14 = { class: "operations-list" };
const _hoisted_15 = {
  key: 5,
  class: "empty-state"
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "InstanceEditor",
  props: {
    eObject: {},
    eClass: {},
    isNew: { type: Boolean }
  },
  emits: ["save", "close"],
  setup(__props, { emit: __emit }) {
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
    const props = __props;
    const emit = __emit;
    const tsm = inject("tsm");
    function classLabel(eClass) {
      const mb = tsm?.getService("ui.model-browser.composables");
      return mb?.classLabelWithPackage?.(eClass) ?? eClass?.getName?.() ?? "";
    }
    const selectedClass = ref(props.eClass);
    const availableClasses = ref([]);
    const problemsService = ref(null);
    let coclLoader = null;
    onMounted(async () => {
      problemsService.value = await loadProblemsService();
      try {
        const mod = await import('ui-problems-panel');
        coclLoader = mod;
      } catch {
      }
    });
    function getAvailableObjects(feature) {
      const ref2 = feature;
      if (ref2.isContainment?.()) return [];
      const refType = ref2.getEReferenceType?.() ?? ref2.getEType?.();
      if (!refType) return [];
      const resource = props.eObject?.eResource?.();
      if (!resource) return [];
      const result = [];
      const contents = resource.getContents();
      for (let i = 0; i < contents.size(); i++) {
        collectObjectsOfType(contents.get(i), refType, result);
      }
      return result;
    }
    function collectObjectsOfType(obj, targetType, result) {
      if (obj.eClass()?.getName() === targetType.getName() || isSubtypeOf(obj.eClass(), targetType)) {
        result.push(obj);
      }
      const eClass = obj.eClass();
      if (!eClass) return;
      const refs = eClass.getEAllReferences?.() ?? [];
      for (const ref2 of refs) {
        if (!ref2.isContainment?.()) continue;
        const val = obj.eGet(ref2);
        if (!val) continue;
        if (ref2.isMany?.()) {
          for (const child of val) {
            collectObjectsOfType(child, targetType, result);
          }
        } else {
          collectObjectsOfType(val, targetType, result);
        }
      }
    }
    function isSubtypeOf(eClass, superType) {
      if (!eClass) return false;
      const supers = eClass.getEAllSuperTypes?.() ?? [];
      for (const sup of supers) {
        if (sup.getName() === superType.getName()) return true;
      }
      return false;
    }
    function getReferenceFilter(feature) {
      if (!coclLoader?.getReferenceFilterConstraint || !props.eObject) return void 0;
      const featureName = feature.getName();
      const eClass = props.eObject.eClass();
      const className2 = eClass?.getName?.() ?? "";
      const pkg = eClass?.getEPackage?.();
      const pkgName = pkg?.getName?.() ?? "";
      const fullClassName = pkgName ? `${pkgName}.${className2}` : className2;
      let constraint = coclLoader.getReferenceFilterConstraint(fullClassName, featureName);
      if (!constraint) {
        constraint = coclLoader.getReferenceFilterConstraint(className2, featureName);
      }
      return constraint?.expression;
    }
    const editor = computed(() => {
      const eClass = props.isNew ? selectedClass.value : props.eObject?.eClass();
      return useInstanceEditor({
        eObject: props.eObject,
        eClass,
        isNew: props.isNew
      });
    });
    const className = computed(() => {
      return editor.value.eClass.value?.getName() ?? "Unknown";
    });
    const instanceName = computed(() => {
      if (props.isNew) return "New Instance";
      const name = editor.value.getValue({ getName: () => "name" });
      return name || "Instance";
    });
    const attributeFeatures = computed(() => {
      return editor.value.attributes.value;
    });
    const referenceFeatures = computed(() => {
      return editor.value.references.value;
    });
    const derivedAttributeFeatures = computed(() => {
      return editor.value.derivedAttributes.value;
    });
    const derivedReferenceFeatures = computed(() => {
      return editor.value.derivedReferences.value;
    });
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
    function getElementAnnotations(element) {
      let annotations = element.getEAnnotations?.();
      if (annotations && (Array.isArray(annotations) || annotations.data)) {
        return annotations.data ?? annotations ?? [];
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
    const operations = computed(() => {
      const eClass = editor.value.eClass.value;
      if (!eClass) return [];
      const allOps = eClass.getEAllOperations?.() || [];
      return allOps.filter((op) => {
        try {
          const annotations = getElementAnnotations(op);
          for (const annotation of annotations) {
            const annClass = annotation.eClass?.();
            let source;
            if (annClass) {
              const sourceFeature = annClass.getEStructuralFeature?.("source");
              if (sourceFeature) {
                source = annotation.eGet?.(sourceFeature);
              }
            }
            if (!source && annotation.eSettings instanceof Map) {
              source = annotation.eSettings.get("source");
            }
            if (!source) {
              source = annotation.getSource?.() ?? annotation.source;
            }
            if (isOclSource(source)) {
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
              if (details) {
                const entries = details.data ?? details;
                if (Array.isArray(entries)) {
                  for (const entry of entries) {
                    const eSettings = entry?.eSettings;
                    if (eSettings instanceof Map) {
                      const key = eSettings.get("key");
                      if (key === "body") {
                        return true;
                      }
                    }
                  }
                }
              }
            }
          }
          return false;
        } catch {
          return false;
        }
      });
    });
    const showParameterDialog = ref(false);
    const selectedOperation = ref(null);
    const operationCallback = ref(null);
    const hasAttributes = computed(() => attributeFeatures.value.length > 0);
    const hasReferences = computed(() => referenceFeatures.value.length > 0);
    const hasDerivedFeatures = computed(
      () => derivedAttributeFeatures.value.length > 0 || derivedReferenceFeatures.value.length > 0
    );
    const hasOperations = computed(() => operations.value.length > 0);
    async function handleSave() {
      if (!editor.value.validate()) {
        return;
      }
      editor.value.save();
      if (props.eObject) {
        emit("save", props.eObject);
      }
    }
    function handleReset() {
      editor.value.reset();
    }
    function handleCreateReference(eClass) {
      const editorService = tsm?.getService("ui.instance.editor");
      if (editorService) {
        editorService.openNewEditor(eClass);
      }
    }
    function handleNavigate(eObject) {
      const editorService = tsm?.getService("ui.instance.editor");
      if (editorService) {
        editorService.openEditor(eObject);
      }
    }
    function getFeatureValue(feature) {
      return editor.value.getValue(feature);
    }
    function setFeatureValue(feature, value) {
      editor.value.setValue(feature, value);
    }
    function getFeatureError(feature) {
      return editor.value.errors.value.get(feature.getName());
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
    watch(selectedClass, (newClass) => {
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createCommentVNode(" Header "),
        createElementVNode("div", _hoisted_2$1, [
          createElementVNode("div", _hoisted_3$1, [
            createElementVNode(
              "span",
              _hoisted_4$1,
              toDisplayString(unref(className)),
              1
              /* TEXT */
            ),
            !__props.isNew ? (openBlock(), createElementBlock(
              "span",
              _hoisted_5$1,
              toDisplayString(unref(instanceName)),
              1
              /* TEXT */
            )) : createCommentVNode("v-if", true),
            __props.isNew ? (openBlock(), createElementBlock("span", _hoisted_6$1, "New")) : createCommentVNode("v-if", true),
            unref(editor).isDirty.value ? (openBlock(), createElementBlock("span", _hoisted_7$1, "*")) : createCommentVNode("v-if", true)
          ]),
          createElementVNode("div", _hoisted_8, [
            createVNode(unref(Button), {
              label: "Reset",
              icon: "pi pi-refresh",
              severity: "secondary",
              size: "small",
              onClick: handleReset,
              disabled: !unref(editor).isDirty.value
            }, null, 8, ["disabled"]),
            createVNode(unref(Button), {
              label: "Save",
              icon: "pi pi-save",
              size: "small",
              onClick: handleSave,
              disabled: !unref(editor).isDirty.value && !__props.isNew
            }, null, 8, ["disabled"])
          ])
        ]),
        createCommentVNode(" Class selector for new instances without a class "),
        __props.isNew && !__props.eClass ? (openBlock(), createElementBlock("div", _hoisted_9, [
          createVNode(unref(Message), {
            severity: "info",
            closable: false
          }, {
            default: withCtx(() => [..._cache[2] || (_cache[2] = [
              createTextVNode(
                " Select a class to create a new instance. ",
                -1
                /* CACHED */
              )
            ])]),
            _: 1
            /* STABLE */
          }),
          createVNode(ClassSelector, {
            modelValue: unref(selectedClass),
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(selectedClass) ? selectedClass.value = $event : null),
            classes: unref(availableClasses),
            label: "Class",
            placeholder: "Select class to create...",
            labelFor: classLabel
          }, null, 8, ["modelValue", "classes"])
        ])) : createCommentVNode("v-if", true),
        createCommentVNode(" Editor content "),
        unref(editor).eClass.value ? (openBlock(), createElementBlock("div", _hoisted_10, [
          createCommentVNode(" Validation errors summary "),
          unref(editor).errors.value.size > 0 ? (openBlock(), createBlock(unref(Message), {
            key: 0,
            severity: "error",
            closable: false
          }, {
            default: withCtx(() => [..._cache[3] || (_cache[3] = [
              createTextVNode(
                " Please fix the validation errors below. ",
                -1
                /* CACHED */
              )
            ])]),
            _: 1
            /* STABLE */
          })) : createCommentVNode("v-if", true),
          createCommentVNode(" Attributes section "),
          unref(hasAttributes) ? (openBlock(), createBlock(unref(Fieldset), {
            key: 1,
            legend: "Attributes",
            toggleable: true
          }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_11, [
                (openBlock(true), createElementBlock(
                  Fragment,
                  null,
                  renderList(unref(attributeFeatures), (feature) => {
                    return openBlock(), createBlock(_sfc_main$5, {
                      key: feature.getName(),
                      feature,
                      eObject: __props.eObject,
                      value: getFeatureValue(feature),
                      "onUpdate:value": (v) => setFeatureValue(feature, v),
                      error: getFeatureError(feature)
                    }, null, 8, ["feature", "eObject", "value", "onUpdate:value", "error"]);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])
            ]),
            _: 1
            /* STABLE */
          })) : createCommentVNode("v-if", true),
          createCommentVNode(" References section "),
          unref(hasReferences) ? (openBlock(), createBlock(unref(Fieldset), {
            key: 2,
            legend: "References",
            toggleable: true
          }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_12, [
                (openBlock(true), createElementBlock(
                  Fragment,
                  null,
                  renderList(unref(referenceFeatures), (feature) => {
                    return openBlock(), createBlock(_sfc_main$5, {
                      key: feature.getName(),
                      feature,
                      eObject: __props.eObject,
                      value: getFeatureValue(feature),
                      "onUpdate:value": (v) => setFeatureValue(feature, v),
                      onCreate: handleCreateReference,
                      onNavigate: handleNavigate,
                      error: getFeatureError(feature),
                      availableObjects: getAvailableObjects(feature),
                      oclFilter: getReferenceFilter(feature),
                      problemsService: unref(problemsService)
                    }, null, 8, ["feature", "eObject", "value", "onUpdate:value", "error", "availableObjects", "oclFilter", "problemsService"]);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])
            ]),
            _: 1
            /* STABLE */
          })) : createCommentVNode("v-if", true),
          createCommentVNode(" Derived Values section "),
          unref(hasDerivedFeatures) ? (openBlock(), createBlock(unref(Fieldset), {
            key: 3,
            legend: "Derived Values",
            toggleable: true
          }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_13, [
                (openBlock(true), createElementBlock(
                  Fragment,
                  null,
                  renderList(unref(derivedAttributeFeatures), (feature) => {
                    return openBlock(), createBlock(_sfc_main$5, {
                      key: feature.getName(),
                      feature,
                      eObject: __props.eObject,
                      value: void 0,
                      problemsService: unref(problemsService),
                      onNavigate: handleNavigate
                    }, null, 8, ["feature", "eObject", "problemsService"]);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                )),
                (openBlock(true), createElementBlock(
                  Fragment,
                  null,
                  renderList(unref(derivedReferenceFeatures), (feature) => {
                    return openBlock(), createBlock(_sfc_main$5, {
                      key: feature.getName(),
                      feature,
                      eObject: __props.eObject,
                      value: void 0,
                      problemsService: unref(problemsService),
                      onNavigate: handleNavigate
                    }, null, 8, ["feature", "eObject", "problemsService"]);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])
            ]),
            _: 1
            /* STABLE */
          })) : createCommentVNode("v-if", true),
          createCommentVNode(" Operations section "),
          unref(hasOperations) ? (openBlock(), createBlock(unref(Fieldset), {
            key: 4,
            legend: "Operations",
            toggleable: true
          }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_14, [
                (openBlock(true), createElementBlock(
                  Fragment,
                  null,
                  renderList(unref(operations), (op, idx) => {
                    return openBlock(), createBlock(OperationField, {
                      key: getElementName(op) + "-" + idx,
                      operation: op,
                      eObject: __props.eObject,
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
            ]),
            _: 1
            /* STABLE */
          })) : createCommentVNode("v-if", true),
          createCommentVNode(" Empty state "),
          !unref(hasAttributes) && !unref(hasReferences) ? (openBlock(), createElementBlock("div", _hoisted_15, [..._cache[4] || (_cache[4] = [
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
              "This class has no editable features.",
              -1
              /* CACHED */
            )
          ])])) : createCommentVNode("v-if", true)
        ])) : __props.isNew ? (openBlock(), createElementBlock(
          Fragment,
          { key: 2 },
          [
            createCommentVNode(" No class selected state "),
            _cache[5] || (_cache[5] = createElementVNode(
              "div",
              { class: "empty-state" },
              [
                createElementVNode("i", { class: "pi pi-list" }),
                createElementVNode("span", null, "Select a class above to see its properties.")
              ],
              -1
              /* CACHED */
            ))
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : createCommentVNode("v-if", true),
        createCommentVNode(" Operation Parameter Dialog "),
        createVNode(OperationParameterDialog, {
          visible: unref(showParameterDialog),
          "onUpdate:visible": _cache[1] || (_cache[1] = ($event) => isRef(showParameterDialog) ? showParameterDialog.value = $event : null),
          operation: unref(selectedOperation),
          eObject: __props.eObject,
          onExecute: handleExecuteWithParams,
          onCancel: handleCancelParameterDialog
        }, null, 8, ["visible", "operation", "eObject"])
      ]);
    };
  }
});

const InstanceEditor = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-e98924a0"]]);

const _hoisted_1 = { class: "cocl-derived-field" };
const _hoisted_2 = { class: "field-header" };
const _hoisted_3 = { class: "field-label" };
const _hoisted_4 = { class: "pi pi-calculator derived-icon" };
const _hoisted_5 = { class: "error-text" };
const _hoisted_6 = { class: "reference-list" };
const _hoisted_7 = { class: "value-text" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "CoclDerivedField",
  props: {
    constraint: {},
    eObject: {},
    problemsService: {}
  },
  emits: ["navigate"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const computedValue = ref(null);
    const isLoading = ref(false);
    const error = ref(null);
    const featureName = computed(() => props.constraint.featureName || props.constraint.name);
    const displayName = computed(() => {
      const name = featureName.value;
      return name.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase());
    });
    async function evaluate() {
      if (!props.problemsService?.query) {
        error.value = "OCL service not available";
        return;
      }
      isLoading.value = true;
      error.value = null;
      try {
        const result = await props.problemsService.query(props.eObject, props.constraint.expression);
        computedValue.value = result;
      } catch (e) {
        console.error("[CoclDerivedField] Evaluation error:", e);
        error.value = e.message || "Evaluation failed";
        computedValue.value = null;
      } finally {
        isLoading.value = false;
      }
    }
    function isEObject(val) {
      return val !== null && typeof val === "object" && typeof val.eClass === "function";
    }
    const displayValue = computed(() => {
      if (isLoading.value) return "Computing...";
      if (error.value) return `Error: ${error.value}`;
      if (computedValue.value === null || computedValue.value === void 0) return "—";
      const val = computedValue.value;
      if (Array.isArray(val)) {
        if (val.length === 0) return "Empty";
        if (val.every((item) => isEObject(item))) {
          return val.map((obj) => getObjectLabel(obj)).join(", ");
        }
        return val.join(", ");
      }
      if (isEObject(val)) {
        return getObjectLabel(val);
      }
      if (typeof val === "boolean") return val ? "Yes" : "No";
      if (val instanceof Date) return val.toLocaleDateString();
      return String(val);
    });
    function getObjectLabel(obj) {
      try {
        const eClass = obj.eClass();
        const className = eClass.getName();
        const nameFeature = eClass.getEStructuralFeature("name");
        if (nameFeature) {
          const name = obj.eGet(nameFeature);
          if (name) return `${name} (${className})`;
        }
        return `[${className}]`;
      } catch {
        return "[Object]";
      }
    }
    function handleNavigate(obj) {
      emit("navigate", obj);
    }
    const clickableReferences = computed(() => {
      if (computedValue.value === null) return [];
      const val = computedValue.value;
      if (Array.isArray(val)) {
        return val.filter((item) => isEObject(item));
      }
      if (isEObject(val)) return [val];
      return [];
    });
    const tooltipContent = computed(() => {
      let tip = `OCL: ${props.constraint.expression}`;
      if (props.constraint.description) {
        tip = `${props.constraint.description}

${tip}`;
      }
      return tip;
    });
    class DerivedValueAdapter extends AdapterImpl {
      onChanged;
      constructor(onChanged) {
        super();
        this.onChanged = onChanged;
      }
      notifyChanged(notification) {
        console.log("[CoclDerivedField] EObject changed:", notification.toString?.() || notification);
        this.onChanged();
      }
    }
    let currentAdapter = null;
    function attachAdapter(obj) {
      if (!obj) return;
      currentAdapter = new DerivedValueAdapter(() => {
        evaluate();
      });
      try {
        const rawObj = toRaw(obj);
        const adapters = rawObj.eAdapters?.();
        if (adapters) {
          adapters.push(currentAdapter);
        }
      } catch (e) {
        console.warn("[CoclDerivedField] Failed to attach adapter:", e);
      }
    }
    function detachAdapter(obj) {
      if (!obj || !currentAdapter) return;
      try {
        const rawObj = toRaw(obj);
        const adapters = rawObj.eAdapters?.();
        if (adapters) {
          const idx = adapters.indexOf(currentAdapter);
          if (idx >= 0) {
            adapters.splice(idx, 1);
          }
        }
      } catch (e) {
        console.warn("[CoclDerivedField] Failed to detach adapter:", e);
      }
      currentAdapter = null;
    }
    onMounted(() => {
      evaluate();
      attachAdapter(props.eObject);
    });
    onUnmounted(() => {
      detachAdapter(props.eObject);
    });
    watch(() => props.eObject, (newObj, oldObj) => {
      detachAdapter(oldObj);
      evaluate();
      if (newObj) {
        attachAdapter(newObj);
      }
    });
    return (_ctx, _cache) => {
      const _directive_tooltip = resolveDirective("tooltip");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createElementVNode("div", _hoisted_2, [
          createElementVNode("span", _hoisted_3, [
            withDirectives(createElementVNode(
              "i",
              _hoisted_4,
              null,
              512
              /* NEED_PATCH */
            ), [
              [
                _directive_tooltip,
                unref(tooltipContent),
                void 0,
                { top: true }
              ]
            ]),
            createTextVNode(
              " " + toDisplayString(unref(displayName)),
              1
              /* TEXT */
            )
          ]),
          _cache[0] || (_cache[0] = createElementVNode(
            "span",
            { class: "derived-badge" },
            "C-OCL",
            -1
            /* CACHED */
          ))
        ]),
        createElementVNode(
          "div",
          {
            class: normalizeClass(["field-value", { "has-error": unref(error), "is-loading": unref(isLoading) }])
          },
          [
            createCommentVNode(" Loading state "),
            unref(isLoading) ? (openBlock(), createElementBlock(
              Fragment,
              { key: 0 },
              [
                _cache[1] || (_cache[1] = createElementVNode(
                  "i",
                  { class: "pi pi-spin pi-spinner" },
                  null,
                  -1
                  /* CACHED */
                )),
                _cache[2] || (_cache[2] = createElementVNode(
                  "span",
                  { class: "loading-text" },
                  "Computing...",
                  -1
                  /* CACHED */
                ))
              ],
              64
              /* STABLE_FRAGMENT */
            )) : unref(error) ? (openBlock(), createElementBlock(
              Fragment,
              { key: 1 },
              [
                createCommentVNode(" Error state "),
                _cache[3] || (_cache[3] = createElementVNode(
                  "i",
                  { class: "pi pi-exclamation-triangle error-icon" },
                  null,
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "span",
                  _hoisted_5,
                  toDisplayString(unref(error)),
                  1
                  /* TEXT */
                )
              ],
              64
              /* STABLE_FRAGMENT */
            )) : unref(clickableReferences).length > 0 ? (openBlock(), createElementBlock(
              Fragment,
              { key: 2 },
              [
                createCommentVNode(" Reference value(s) - clickable "),
                createElementVNode("div", _hoisted_6, [
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(unref(clickableReferences), (obj, idx) => {
                      return openBlock(), createBlock(unref(Button), {
                        key: idx,
                        label: getObjectLabel(obj),
                        link: "",
                        size: "small",
                        class: "reference-link",
                        onClick: ($event) => handleNavigate(obj)
                      }, null, 8, ["label", "onClick"]);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ])
              ],
              64
              /* STABLE_FRAGMENT */
            )) : (openBlock(), createElementBlock(
              Fragment,
              { key: 3 },
              [
                createCommentVNode(" Primitive value "),
                createElementVNode(
                  "span",
                  _hoisted_7,
                  toDisplayString(unref(displayValue)),
                  1
                  /* TEXT */
                )
              ],
              64
              /* STABLE_FRAGMENT */
            ))
          ],
          2
          /* CLASS */
        )
      ]);
    };
  }
});

const CoclDerivedField = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-2851fcca"]]);

const components = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  AttributeField,
  ClassSelector,
  CoclDerivedField,
  DerivedField,
  EClassField,
  EOppositeField,
  ETypeField,
  EnumField,
  InstanceEditor,
  OperationField,
  OperationParameterDialog,
  PropertyField: _sfc_main$5,
  ReferenceField
}, Symbol.toStringTag, { value: 'Module' }));

async function activate(context) {
  context.log.info("Activating Instance Builder module...");
  const layoutState = context.services.get("ui.layout.state");
  const editorService = {
    openEditor(eObject) {
      const layout = layoutState?.useLayoutState();
      if (!layout) {
        context.log.warn("Layout service not available");
        return;
      }
      const eClass = eObject.eClass();
      const name = eObject.name || eObject.getName?.() || "Instance";
      layout.openEditor({
        id: `instance-${eClass.getName()}-${Date.now()}`,
        title: `${eClass.getName()}: ${name}`,
        icon: "pi pi-box",
        component: InstanceEditor,
        props: { eObject, isNew: false }
      });
    },
    openNewEditor(eClass) {
      const layout = layoutState?.useLayoutState();
      if (!layout) {
        context.log.warn("Layout service not available");
        return;
      }
      layout.openEditor({
        id: `new-instance-${eClass.getName()}-${Date.now()}`,
        title: `New ${eClass.getName()}`,
        icon: "pi pi-plus",
        component: InstanceEditor,
        props: { eClass, isNew: true }
      });
    },
    getConcreteClasses() {
      return [];
    }
  };
  context.services.register("ui.instance.components", components);
  context.services.register("ui.instance.composables", {
    useInstanceEditor: useInstanceEditor,
    GENE_EDITOR_CONTEXT_KEY: GENE_EDITOR_CONTEXT_KEY
  });
  context.services.register("ui.instance.editor", editorService);
  const registry = getPropertyRegistry();
  if (registry) {
    context.services.register("ui.component.registry", { registry });
  }
  context.log.info("Instance Builder module activated");
}
async function deactivate(context) {
  context.log.info("Deactivating Instance Builder module...");
  context.services.unregister("ui.instance.components");
  context.services.unregister("ui.instance.editor");
  try {
    context.services.unregister("ui.component.registry");
  } catch {
  }
  context.log.info("Instance Builder module deactivated");
}

export { AttributeField, ClassSelector, CoclDerivedField, DerivedField, EnumField, FeatureTypes, GENE_EDITOR_CONTEXT_KEY, InstanceEditor, OperationField, OperationParameterDialog, _sfc_main$5 as PropertyField, ReferenceField, activate, analyzeFeature, deactivate, getPropertyRegistry, isEAttribute, isEReference, isMany, isRequired, useInstanceEditor, usePropertyRegistry };
//# sourceMappingURL=index.js.map
