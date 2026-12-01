const { ref, inject, computed, shallowReactive, onMounted, onUnmounted, watch, markRaw } = __tsm__.require('vue');
const { defineComponent, openBlock, createElementBlock, createElementVNode, createVNode, unref, Fragment, renderList, normalizeClass, toDisplayString, createCommentVNode, createBlock, resolveDynamicComponent, createTextVNode, isRef, withCtx } = __tsm__.require('vue');
const { Button, InputText, Dropdown, Dialog } = __tsm__.require('primevue');
const { URI, XMIResource, BasicResourceSet } = __tsm__.require('@emfts/core');

const coclCommandsEcore = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ecore:EPackage xmi:version=\"2.0\" xmlns:xmi=\"http://www.omg.org/XMI\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:ecore=\"http://www.eclipse.org/emf/2002/Ecore\" name=\"coclcommands\" nsURI=\"http://gene/commands/cocl/1.0.0\"\n    nsPrefix=\"coclcommands\">\n\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"CoclCommands\"\n      eSuperTypes=\"command-model.ecore#//CommandInterface\">\n\n    <eOperations name=\"loadConstraints\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"cocl.loadConstraints\"/>\n        <details key=\"label\" value=\"Load Constraints\"/>\n        <details key=\"category\" value=\"TOOLS\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-file-import\"/>\n        <details key=\"when\" value=\"hasWorkspace\"/>\n      </eAnnotations>\n      <eParameters name=\"path\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" lowerBound=\"1\"/>\n    </eOperations>\n\n    <eOperations name=\"reloadConstraints\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"cocl.reloadConstraints\"/>\n        <details key=\"label\" value=\"Reload Constraints\"/>\n        <details key=\"category\" value=\"TOOLS\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-refresh\"/>\n      </eAnnotations>\n    </eOperations>\n\n  </eClassifiers>\n</ecore:EPackage>\n";

function escapeXml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function serializeCoclToXml(constraintSet) {
  const lines = [];
  lines.push('<?xml version="1.0" encoding="UTF-8"?>');
  const rootAttrs = [
    'xmi:version="2.0"',
    'xmlns:xmi="http://www.omg.org/XMI"',
    'xmlns:cocl="http://www.gme.org/cocl/1.0"'
  ];
  if (constraintSet.id) {
    rootAttrs.push(`id="${escapeXml(constraintSet.id)}"`);
  }
  rootAttrs.push(`name="${escapeXml(constraintSet.name)}"`);
  rootAttrs.push(`version="${escapeXml(constraintSet.version || "1.0")}"`);
  if (constraintSet.description) {
    rootAttrs.push(`description="${escapeXml(constraintSet.description)}"`);
  }
  lines.push(`<cocl:OclConstraintSet ${rootAttrs.join("\n    ")}>`);
  for (const nsUri of constraintSet.targetModelNsURIs) {
    lines.push(`  <targetModelNsURIs>${escapeXml(nsUri)}</targetModelNsURIs>`);
  }
  if (constraintSet.targetModelNsURIs.length > 0 && constraintSet.constraints.length > 0) {
    lines.push("");
  }
  for (const constraint of constraintSet.constraints) {
    lines.push(serializeConstraint(constraint));
  }
  lines.push("");
  lines.push("</cocl:OclConstraintSet>");
  return lines.join("\n");
}
function serializeConstraint(constraint) {
  const attrs = [];
  if (constraint.id) {
    attrs.push(`id="${escapeXml(constraint.id)}"`);
  }
  attrs.push(`name="${escapeXml(constraint.name)}"`);
  if (constraint.description) {
    attrs.push(`description="${escapeXml(constraint.description)}"`);
  }
  attrs.push(`expression="${escapeXml(constraint.expression)}"`);
  attrs.push(`severity="${constraint.severity}"`);
  attrs.push(`role="${constraint.role}"`);
  attrs.push(`contextClass="${escapeXml(constraint.contextClass)}"`);
  if (constraint.featureName) {
    attrs.push(`featureName="${escapeXml(constraint.featureName)}"`);
  }
  attrs.push(`active="${constraint.active}"`);
  if (constraint.overrides) {
    attrs.push(`overrides="${constraint.overrides}"`);
  }
  const indent = "  ";
  const attrIndent = "      ";
  return `${indent}<constraints ${attrs.join(`
${attrIndent}`)}/>`;
}

const REGISTRY = "cocl";
function getAtlasClient(tsm, connectionId) {
  const browser = tsm?.getService?.("gene.atlas.browser");
  if (!browser) return null;
  const connections = browser.connections?.value || [];
  const conn = connections.find((c) => c.status === "connected");
  if (!conn) return null;
  const client = browser.getClient(conn.id);
  return client ? { client, scopeName: conn.scopeName || "jena" } : null;
}
function getFeatureValue(obj, eClass, name) {
  const feature = eClass?.getEStructuralFeature?.(name);
  return feature ? obj.eGet(feature) : void 0;
}
function useCoclAtlas(tsm) {
  const loading = ref(false);
  const error = ref(null);
  const configs = ref([]);
  async function listConstraintSets(stage) {
    loading.value = true;
    error.value = null;
    try {
      const atlas = getAtlasClient(tsm);
      if (!atlas) {
        error.value = "No Atlas connection";
        return [];
      }
      const xmi = stage ? await atlas.client.listObjects(atlas.scopeName, REGISTRY, stage) : await atlas.client.listAllObjects(atlas.scopeName, REGISTRY);
      if (!xmi) return [];
      const uri = URI.createURI("cocl-metadata.xmi");
      const resource = new XMIResource(uri);
      const resourceSet = new BasicResourceSet();
      resourceSet.getResources().push(resource);
      resource.setResourceSet(resourceSet);
      resource.loadFromString(xmi);
      const contents = resource.getContents();
      const items = [];
      for (let i = 0; i < contents.size(); i++) {
        const root = contents.get(i);
        const metadataFeature = root.eClass()?.getEStructuralFeature("metadata");
        if (metadataFeature) {
          const metadataList = root.eGet(metadataFeature);
          for (const meta of metadataList) {
            const eClass = meta.eClass();
            items.push({
              objectId: getFeatureValue(meta, eClass, "objectId") || "",
              name: getFeatureValue(meta, eClass, "objectName") || "",
              version: getFeatureValue(meta, eClass, "version") || "",
              stage: getFeatureValue(meta, eClass, "stage") || ""
            });
          }
        }
      }
      configs.value = items;
      return items;
    } catch (e) {
      error.value = e.message;
      return [];
    } finally {
      loading.value = false;
    }
  }
  async function loadConstraintSet(objectId, stage = "release") {
    loading.value = true;
    error.value = null;
    try {
      const atlas = getAtlasClient(tsm);
      if (!atlas) {
        error.value = "No Atlas connection";
        return null;
      }
      return await atlas.client.getObjectContent(atlas.scopeName, REGISTRY, stage, objectId);
    } catch (e) {
      error.value = e.message;
      return null;
    } finally {
      loading.value = false;
    }
  }
  async function uploadConstraintSet(xmiContent, name, version, objectId, stage = "draft") {
    loading.value = true;
    error.value = null;
    try {
      const atlas = getAtlasClient(tsm);
      if (!atlas) {
        error.value = "No Atlas connection";
        return { success: false };
      }
      const id = objectId || name.toLowerCase().replace(/\s+/g, "-");
      await atlas.client.uploadObject(atlas.scopeName, REGISTRY, stage, id, xmiContent, { name, version, override: true });
      return { success: true, objectId: id };
    } catch (e) {
      error.value = e.message;
      return { success: false };
    } finally {
      loading.value = false;
    }
  }
  return {
    loading,
    error,
    configs,
    listConstraintSets,
    loadConstraintSet,
    uploadConstraintSet
  };
}

const _hoisted_1$3 = { class: "constraint-list" };
const _hoisted_2$2 = { class: "list-toolbar" };
const _hoisted_3$2 = { class: "list-items" };
const _hoisted_4$2 = ["onClick"];
const _hoisted_5$2 = { class: "item-header" };
const _hoisted_6$2 = { class: "item-name" };
const _hoisted_7$2 = ["title"];
const _hoisted_8$2 = { class: "item-meta" };
const _hoisted_9$2 = { class: "context-class" };
const _hoisted_10$2 = {
  key: 0,
  class: "empty-state"
};
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "ConstraintList",
  props: {
    constraints: {},
    selectedId: {}
  },
  emits: ["select", "add", "remove", "move-up", "move-down"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    function getRoleBadgeClass(role) {
      switch (role) {
        case "VALIDATION":
          return "badge-validation";
        case "DERIVED":
          return "badge-derived";
        case "REFERENCE_FILTER":
          return "badge-reffilter";
        default:
          return "";
      }
    }
    function getRoleLabel(role) {
      switch (role) {
        case "VALIDATION":
          return "VAL";
        case "DERIVED":
          return "DER";
        case "REFERENCE_FILTER":
          return "REF";
        default:
          return role;
      }
    }
    function getSeverityClass(severity) {
      switch (severity) {
        case "ERROR":
        case "FATAL":
          return "severity-error";
        case "WARN":
          return "severity-warn";
        case "INFO":
          return "severity-info";
        case "TRACE":
          return "severity-trace";
        default:
          return "";
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        createElementVNode("div", _hoisted_2$2, [
          createVNode(unref(Button), {
            icon: "pi pi-plus",
            severity: "secondary",
            text: "",
            size: "small",
            onClick: _cache[0] || (_cache[0] = ($event) => emit("add")),
            title: "Add constraint"
          }),
          createVNode(unref(Button), {
            icon: "pi pi-minus",
            severity: "secondary",
            text: "",
            size: "small",
            disabled: !__props.selectedId,
            onClick: _cache[1] || (_cache[1] = ($event) => __props.selectedId && emit("remove", __props.selectedId)),
            title: "Remove constraint"
          }, null, 8, ["disabled"]),
          createVNode(unref(Button), {
            icon: "pi pi-arrow-up",
            severity: "secondary",
            text: "",
            size: "small",
            disabled: !__props.selectedId,
            onClick: _cache[2] || (_cache[2] = ($event) => __props.selectedId && emit("move-up", __props.selectedId)),
            title: "Move up"
          }, null, 8, ["disabled"]),
          createVNode(unref(Button), {
            icon: "pi pi-arrow-down",
            severity: "secondary",
            text: "",
            size: "small",
            disabled: !__props.selectedId,
            onClick: _cache[3] || (_cache[3] = ($event) => __props.selectedId && emit("move-down", __props.selectedId)),
            title: "Move down"
          }, null, 8, ["disabled"])
        ]),
        createElementVNode("div", _hoisted_3$2, [
          (openBlock(true), createElementBlock(
            Fragment,
            null,
            renderList(__props.constraints, (constraint) => {
              return openBlock(), createElementBlock("div", {
                key: constraint.name,
                class: normalizeClass(["constraint-item", {
                  selected: constraint.name === __props.selectedId,
                  inactive: !constraint.active
                }]),
                onClick: ($event) => emit("select", constraint.name)
              }, [
                createElementVNode("div", _hoisted_5$2, [
                  createElementVNode(
                    "span",
                    _hoisted_6$2,
                    toDisplayString(constraint.name),
                    1
                    /* TEXT */
                  ),
                  createElementVNode("span", {
                    class: normalizeClass(["severity-dot", getSeverityClass(constraint.severity)]),
                    title: constraint.severity
                  }, null, 10, _hoisted_7$2)
                ]),
                createElementVNode("div", _hoisted_8$2, [
                  createElementVNode(
                    "span",
                    {
                      class: normalizeClass(["role-badge", getRoleBadgeClass(constraint.role)])
                    },
                    toDisplayString(getRoleLabel(constraint.role)),
                    3
                    /* TEXT, CLASS */
                  ),
                  createElementVNode(
                    "span",
                    _hoisted_9$2,
                    toDisplayString(constraint.contextClass),
                    1
                    /* TEXT */
                  )
                ])
              ], 10, _hoisted_4$2);
            }),
            128
            /* KEYED_FRAGMENT */
          )),
          __props.constraints.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_10$2, " No constraints defined. ")) : createCommentVNode("v-if", true)
        ])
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

const ConstraintList = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-ec6c789e"]]);

const _hoisted_1$2 = {
  key: 0,
  class: "constraint-form"
};
const _hoisted_2$1 = { class: "form-grid" };
const _hoisted_3$1 = { class: "form-field" };
const _hoisted_4$1 = { class: "form-field" };
const _hoisted_5$1 = { class: "form-row" };
const _hoisted_6$1 = { class: "form-field flex-1" };
const _hoisted_7$1 = { class: "class-picker" };
const _hoisted_8$1 = {
  class: "form-field",
  style: { "width": "160px" }
};
const _hoisted_9$1 = {
  key: 0,
  class: "form-field"
};
const _hoisted_10$1 = {
  class: "form-field",
  style: { "width": "160px" }
};
const _hoisted_11$1 = { class: "form-field" };
const _hoisted_12$1 = { class: "form-row toggles" };
const _hoisted_13$1 = { class: "toggle-label" };
const _hoisted_14$1 = ["checked"];
const _hoisted_15$1 = { class: "toggle-label" };
const _hoisted_16$1 = ["checked"];
const _hoisted_17$1 = {
  key: 1,
  class: "no-selection"
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "ConstraintForm",
  props: {
    constraint: {},
    featureNameOptions: {}
  },
  emits: ["update:constraint", "open-class-search", "open-class-tree"],
  setup(__props, { emit: __emit }) {
    const _tsm = inject("tsm");
    const OclMonacoEditor = computed(() => _tsm?.getService("ui.transformation.components")?.OclMonacoEditor);
    const props = __props;
    const emit = __emit;
    const roleOptions = [
      { label: "Validation", value: "VALIDATION" },
      { label: "Derived", value: "DERIVED" },
      { label: "Reference Filter", value: "REFERENCE_FILTER" }
    ];
    const severityOptions = [
      { label: "Trace", value: "TRACE" },
      { label: "Info", value: "INFO" },
      { label: "Warning", value: "WARN" },
      { label: "Error", value: "ERROR" },
      { label: "Fatal", value: "FATAL" }
    ];
    const showFeatureName = computed(() => {
      return props.constraint?.role === "DERIVED" || props.constraint?.role === "REFERENCE_FILTER";
    });
    const editorContextClass = computed(() => {
      return props.constraint?.contextClass || "";
    });
    function updateField(field, value) {
      if (!props.constraint) return;
      emit("update:constraint", { ...props.constraint, [field]: value });
    }
    function updateExpression(value) {
      updateField("expression", value);
    }
    return (_ctx, _cache) => {
      return __props.constraint ? (openBlock(), createElementBlock("div", _hoisted_1$2, [
        createElementVNode("div", _hoisted_2$1, [
          createElementVNode("div", _hoisted_3$1, [
            _cache[10] || (_cache[10] = createElementVNode(
              "label",
              null,
              "Name",
              -1
              /* CACHED */
            )),
            createVNode(unref(InputText), {
              modelValue: __props.constraint.name,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => updateField("name", $event)),
              placeholder: "Constraint name",
              class: "w-full",
              size: "small"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_4$1, [
            _cache[11] || (_cache[11] = createElementVNode(
              "label",
              null,
              "Description",
              -1
              /* CACHED */
            )),
            createVNode(unref(InputText), {
              modelValue: __props.constraint.description || "",
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => updateField("description", $event)),
              placeholder: "Optional description",
              class: "w-full",
              size: "small"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_5$1, [
            createElementVNode("div", _hoisted_6$1, [
              _cache[12] || (_cache[12] = createElementVNode(
                "label",
                null,
                "Context Class",
                -1
                /* CACHED */
              )),
              createElementVNode("div", _hoisted_7$1, [
                createVNode(unref(InputText), {
                  modelValue: __props.constraint.contextClass,
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => updateField("contextClass", $event)),
                  placeholder: "package.ClassName",
                  class: "class-input",
                  size: "small"
                }, null, 8, ["modelValue"]),
                createVNode(unref(Button), {
                  icon: "pi pi-search",
                  severity: "secondary",
                  size: "small",
                  onClick: _cache[3] || (_cache[3] = ($event) => emit("open-class-search")),
                  title: "Search class"
                }),
                createVNode(unref(Button), {
                  icon: "pi pi-sitemap",
                  severity: "secondary",
                  size: "small",
                  onClick: _cache[4] || (_cache[4] = ($event) => emit("open-class-tree")),
                  title: "Browse model tree"
                })
              ])
            ]),
            createElementVNode("div", _hoisted_8$1, [
              _cache[13] || (_cache[13] = createElementVNode(
                "label",
                null,
                "Role",
                -1
                /* CACHED */
              )),
              createVNode(unref(Dropdown), {
                modelValue: __props.constraint.role,
                "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => updateField("role", $event)),
                options: roleOptions,
                optionLabel: "label",
                optionValue: "value",
                class: "w-full",
                size: "small"
              }, null, 8, ["modelValue"])
            ])
          ]),
          unref(showFeatureName) ? (openBlock(), createElementBlock("div", _hoisted_9$1, [
            createElementVNode(
              "label",
              null,
              toDisplayString(__props.constraint?.role === "DERIVED" ? "Derived Attribute" : "Reference"),
              1
              /* TEXT */
            ),
            createVNode(unref(Dropdown), {
              modelValue: __props.constraint.featureName || "",
              "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => updateField("featureName", $event)),
              options: __props.featureNameOptions,
              editable: true,
              placeholder: __props.constraint?.role === "DERIVED" ? "Select attribute..." : "Select reference...",
              class: "w-full",
              size: "small"
            }, null, 8, ["modelValue", "options", "placeholder"])
          ])) : createCommentVNode("v-if", true),
          createElementVNode("div", _hoisted_10$1, [
            _cache[14] || (_cache[14] = createElementVNode(
              "label",
              null,
              "Severity",
              -1
              /* CACHED */
            )),
            createVNode(unref(Dropdown), {
              modelValue: __props.constraint.severity,
              "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => updateField("severity", $event)),
              options: severityOptions,
              optionLabel: "label",
              optionValue: "value",
              class: "w-full",
              size: "small"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_11$1, [
            _cache[15] || (_cache[15] = createElementVNode(
              "label",
              null,
              "Expression",
              -1
              /* CACHED */
            )),
            unref(OclMonacoEditor) ? (openBlock(), createBlock(resolveDynamicComponent(unref(OclMonacoEditor)), {
              key: 0,
              modelValue: __props.constraint.expression,
              "onUpdate:modelValue": updateExpression,
              height: 150,
              singleLine: false,
              contextClass: unref(editorContextClass)
            }, null, 8, ["modelValue", "contextClass"])) : createCommentVNode("v-if", true)
          ]),
          createElementVNode("div", _hoisted_12$1, [
            createElementVNode("label", _hoisted_13$1, [
              createElementVNode("input", {
                type: "checkbox",
                checked: __props.constraint.active,
                onChange: _cache[8] || (_cache[8] = ($event) => updateField("active", $event.target.checked))
              }, null, 40, _hoisted_14$1),
              _cache[16] || (_cache[16] = createTextVNode(
                " Active ",
                -1
                /* CACHED */
              ))
            ]),
            createElementVNode("label", _hoisted_15$1, [
              createElementVNode("input", {
                type: "checkbox",
                checked: __props.constraint.overrides,
                onChange: _cache[9] || (_cache[9] = ($event) => updateField("overrides", $event.target.checked))
              }, null, 40, _hoisted_16$1),
              _cache[17] || (_cache[17] = createTextVNode(
                " Overrides ",
                -1
                /* CACHED */
              ))
            ])
          ])
        ])
      ])) : (openBlock(), createElementBlock("div", _hoisted_17$1, [..._cache[18] || (_cache[18] = [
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
          "Select a constraint to edit",
          -1
          /* CACHED */
        )
      ])]));
    };
  }
});

const ConstraintForm = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-46497fa1"]]);

const requests = shallowReactive(/* @__PURE__ */ new Map());
function requestFocus(filePath, request) {
  requests.set(filePath, request);
}
function pendingFocus(filePath) {
  return requests.get(filePath);
}
function takeFocus(filePath) {
  const request = requests.get(filePath);
  requests.delete(filePath);
  return request;
}

const _hoisted_1$1 = {
  key: 0,
  class: "cocl-editor"
};
const _hoisted_2 = { class: "editor-header" };
const _hoisted_3 = { class: "header-fields" };
const _hoisted_4 = { class: "header-field" };
const _hoisted_5 = {
  class: "header-field",
  style: { "width": "80px" }
};
const _hoisted_6 = { class: "header-field flex-1" };
const _hoisted_7 = { class: "header-field flex-1" };
const _hoisted_8 = { class: "editor-content" };
const _hoisted_9 = { class: "list-panel" };
const _hoisted_10 = { class: "form-panel" };
const _hoisted_11 = {
  key: 3,
  class: "cocl-editor-empty"
};
const _hoisted_12 = {
  key: 0,
  style: { "text-align": "center", "padding": "20px" }
};
const _hoisted_13 = {
  key: 1,
  style: { "text-align": "center", "padding": "20px", "color": "var(--text-color-secondary)" }
};
const _hoisted_14 = {
  key: 2,
  style: { "display": "flex", "flex-direction": "column", "gap": "4px", "max-height": "300px", "overflow-y": "auto" }
};
const _hoisted_15 = ["onClick"];
const _hoisted_16 = { style: { "display": "flex", "align-items": "center", "gap": "8px" } };
const _hoisted_17 = { style: { "font-weight": "600", "font-size": "0.875rem" } };
const _hoisted_18 = { style: { "font-size": "0.75rem", "color": "var(--text-color-secondary)" } };
const _hoisted_19 = { style: { "font-size": "0.6875rem", "font-family": "monospace", "color": "var(--text-color-secondary)" } };
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "CoclEditor",
  props: {
    document: {}
  },
  setup(__props) {
    const props = __props;
    const _tsm = inject("tsm");
    const openFileTitle = _tsm?.getService("gene.layout.openFile");
    const SearchDialog = computed(() => _tsm?.getService("ui.search.components")?.SearchDialog);
    const ClassPickerDialog = computed(() => _tsm?.getService("ui.model-browser.components")?.ClassPickerDialog);
    const loadCoclFromString = _tsm?.getService("ui.problems-panel.service")?.loadCoclFromString;
    const getSharedOclClient = () => _tsm?.getService("ui.transformation.composables")?.getSharedOclClient?.();
    const atlas = useCoclAtlas(_tsm);
    const showServerListDialog = ref(false);
    const serverConfigs = ref([]);
    const constraintSet = ref(null);
    const selectedConstraintName = ref(null);
    const isDirty = ref(false);
    const saveStatus = ref("saved");
    let fileEntry = null;
    let filePath = "";
    const modelRegistry = _tsm?.getService("ui.model-browser.composables")?.useSharedModelRegistry();
    const contextClassOptions = computed(() => {
      const options = [];
      for (const pkgInfo of modelRegistry.allPackages.value) {
        const pkg = pkgInfo.ePackage;
        const nsURI = pkg.getNsURI?.() || "";
        collectClassURIs(pkg, nsURI, options);
      }
      return options.sort();
    });
    function collectClassURIs(pkg, nsURI, result) {
      const classifiers = pkg.getEClassifiers?.() || [];
      for (const classifier of Array.from(classifiers)) {
        if ("getEAttributes" in classifier || "getEAllAttributes" in classifier) {
          const className = classifier.getName?.() || "";
          if (className && nsURI) {
            result.push(`${nsURI}#//${className}`);
          }
        }
      }
      const subPackages = pkg.getESubpackages?.() || [];
      for (const subPkg of Array.from(subPackages)) {
        const subNsURI = subPkg.getNsURI?.() || nsURI;
        collectClassURIs(subPkg, subNsURI, result);
      }
    }
    const showClassSearch = ref(false);
    const metamodelResource = computed(() => {
      const targetURIs = constraintSet.value?.targetModelNsURIs || [];
      const userPkgs = modelRegistry.userPackages?.value ?? [];
      for (const pkgInfo of userPkgs) {
        if (targetURIs.includes(pkgInfo.nsURI)) {
          const resource = pkgInfo.ePackage.eResource?.();
          if (resource) return resource;
        }
      }
      for (const pkgInfo of userPkgs) {
        const resource = pkgInfo.ePackage.eResource?.();
        if (resource) return resource;
      }
      return null;
    });
    function handleOpenClassSearch() {
      if (metamodelResource.value) {
        showClassSearch.value = true;
      }
    }
    function handleClassSearchSelect(hit) {
      const obj = hit?.object || hit;
      try {
        const objMetaClass = obj.eClass?.()?.getName?.();
        const name = obj.getName?.();
        if (!name) return;
        let qualifiedName = name;
        if (objMetaClass === "EClass") {
          let container = obj.eContainer?.();
          while (container) {
            const nsURI = container.getNsURI?.();
            if (nsURI) {
              qualifiedName = `${nsURI}#//${name}`;
              break;
            }
            const parent = container.eContainer?.();
            if (!parent || parent === container) break;
            container = parent;
          }
        }
        if (constraintSet.value && selectedConstraintName.value) {
          const idx = constraintSet.value.constraints.findIndex((c) => c.name === selectedConstraintName.value);
          if (idx >= 0) {
            constraintSet.value.constraints[idx] = {
              ...constraintSet.value.constraints[idx],
              contextClass: qualifiedName
            };
            markDirty();
          }
        }
      } catch (e) {
        console.warn("[CoclEditor] Failed to extract class from search hit:", e);
      }
      showClassSearch.value = false;
    }
    const showClassTree = ref(false);
    function handleOpenClassTree() {
      showClassTree.value = true;
    }
    function handleClassTreeSelect(selection) {
      if (constraintSet.value && selectedConstraintName.value) {
        const idx = constraintSet.value.constraints.findIndex((c) => c.name === selectedConstraintName.value);
        if (idx >= 0) {
          constraintSet.value.constraints[idx] = {
            ...constraintSet.value.constraints[idx],
            contextClass: selection.qualifiedName
          };
          markDirty();
        }
      }
    }
    const selectedConstraint = computed(() => {
      if (!constraintSet.value || !selectedConstraintName.value) return null;
      return constraintSet.value.constraints.find((c) => c.name === selectedConstraintName.value) || null;
    });
    function findEClassByContextName(contextClass) {
      if (!contextClass) return null;
      const hashIdx = contextClass.indexOf("#//");
      if (hashIdx < 0) return null;
      const nsURI = contextClass.substring(0, hashIdx);
      const className = contextClass.substring(hashIdx + 3);
      for (const pkgInfo of modelRegistry.allPackages.value) {
        const pkg = pkgInfo.ePackage;
        if (pkg.getNsURI?.() === nsURI) {
          const found = findClassInPackage(pkg, className);
          if (found) return found;
        }
      }
      return null;
    }
    function findClassInPackage(pkg, className) {
      const classifiers = pkg.getEClassifiers?.() || [];
      for (const classifier of Array.from(classifiers)) {
        const cName = classifier.getName?.();
        if (cName === className) return classifier;
      }
      const subPackages = pkg.getESubpackages?.() || [];
      for (const subPkg of Array.from(subPackages)) {
        const found = findClassInPackage(subPkg, className);
        if (found) return found;
      }
      return null;
    }
    const featureNameOptions = computed(() => {
      const constraint = selectedConstraint.value;
      if (!constraint?.contextClass) return [];
      if (constraint.role !== "DERIVED" && constraint.role !== "REFERENCE_FILTER") return [];
      const eClass = findEClassByContextName(constraint.contextClass);
      if (!eClass) return [];
      const names = [];
      if (constraint.role === "DERIVED") {
        const attrs = eClass.getEAllAttributes?.() || eClass.getEAttributes?.() || [];
        for (const attr of attrs) {
          const n = attr.getName?.();
          if (n) names.push(n);
        }
      } else {
        const refs = eClass.getEAllReferences?.() || eClass.getEReferences?.() || [];
        for (const ref2 of refs) {
          const n = ref2.getName?.();
          if (n) names.push(n);
        }
      }
      return names.sort();
    });
    const targetNsURIsText = computed({
      get: () => constraintSet.value?.targetModelNsURIs.join(", ") || "",
      set: (val) => {
        if (!constraintSet.value) return;
        constraintSet.value.targetModelNsURIs = val.split(",").map((s) => s.trim()).filter(Boolean);
        markDirty();
      }
    });
    function markDirty() {
      isDirty.value = true;
      saveStatus.value = "dirty";
      updateTargetNsURIs();
    }
    function updateTargetNsURIs() {
      if (!constraintSet.value) return;
      const nsURIs = /* @__PURE__ */ new Set();
      for (const c of constraintSet.value.constraints) {
        if (c.contextClass?.includes("#//")) {
          const nsURI = c.contextClass.split("#//")[0];
          if (nsURI) nsURIs.add(nsURI);
        }
      }
      constraintSet.value.targetModelNsURIs = Array.from(nsURIs);
    }
    onMounted(async () => {
      const data = props.document;
      if (!data) {
        console.warn("[CoclEditor] No document - this editor is meant to be opened as a tab");
        return;
      }
      filePath = data.filePath || "";
      fileEntry = data.fileEntry || null;
      if (openFileTitle) openFileTitle.value = (filePath.split("/").pop() ?? filePath) || "constraints.c-ocl";
      try {
        const parsed = await loadCoclFromString(data.content, filePath);
        if (parsed) {
          constraintSet.value = JSON.parse(JSON.stringify(parsed));
          console.log("[CoclEditor] Loaded constraint set:", parsed.name, "with", parsed.constraints.length, "constraints");
          if (constraintSet.value.constraints.length > 0) {
            selectedConstraintName.value = constraintSet.value.constraints[0].name;
          }
        }
      } catch (e) {
        console.error("[CoclEditor] Failed to parse C-OCL:", e);
      }
      registerPackagesWithOcl();
      applyFocus(takeFocus(filePath));
      const eb = _tsm?.getService("gene.eventbus");
      eb?.on?.("cocl:new", handleNew);
      eb?.on?.("cocl:save", handleSave);
      eb?.on?.("cocl:save-as", handleSaveAs);
      eb?.on?.("cocl:upload", handleUploadToServer);
      eb?.on?.("cocl:load", handleLoadFromServer);
      eb?.on?.("cocl:discard", handleDiscard);
    });
    onUnmounted(() => {
      const eb = _tsm?.getService("gene.eventbus");
      eb?.off?.("cocl:new", handleNew);
      eb?.off?.("cocl:save", handleSave);
      eb?.off?.("cocl:save-as", handleSaveAs);
      eb?.off?.("cocl:upload", handleUploadToServer);
      eb?.off?.("cocl:load", handleLoadFromServer);
      eb?.off?.("cocl:discard", handleDiscard);
    });
    function registerPackagesWithOcl() {
      let oclClient;
      try {
        oclClient = getSharedOclClient();
      } catch (e) {
        console.warn("[CoclEditor] OCL LSP not available:", e);
        return;
      }
      let registered = 0;
      for (const pkgInfo of modelRegistry.allPackages.value) {
        if (pkgInfo.isBuiltIn) continue;
        try {
          oclClient.registerPackage(pkgInfo.ePackage);
          registered++;
        } catch (e) {
          console.warn("[CoclEditor] Could not register", pkgInfo.nsURI, "with OCL LSP:", e);
        }
      }
      console.log("[CoclEditor] Registered", registered, "packages with OCL LSP");
    }
    watch(() => modelRegistry.allPackages.value.length, () => {
      registerPackagesWithOcl();
    });
    function applyFocus(request) {
      if (!request || !constraintSet.value) return;
      if (request.create) {
        handleAdd();
        const added = selectedConstraint.value;
        if (added) handleConstraintUpdate({ ...added, contextClass: request.contextClass });
        return;
      }
      const names = /* @__PURE__ */ new Set([request.contextClass, ...request.matches ?? []]);
      const hit = constraintSet.value.constraints.find((c) => names.has(c.contextClass));
      if (hit) selectedConstraintName.value = hit.name;
    }
    watch(() => filePath ? pendingFocus(filePath) : void 0, (request) => {
      if (request && constraintSet.value) applyFocus(takeFocus(filePath));
    });
    function handleNew() {
      constraintSet.value = {
        name: "NewConstraints",
        version: "1.0",
        description: "",
        targetModelNsURIs: [],
        constraints: []
      };
      selectedConstraintName.value = null;
      fileEntry = null;
      filePath = "";
      isDirty.value = true;
      saveStatus.value = "dirty";
      if (openFileTitle) openFileTitle.value = "Neue Constraints";
      registerPackagesWithOcl();
    }
    function handleSelect(name) {
      selectedConstraintName.value = name;
    }
    function handleAdd() {
      if (!constraintSet.value) return;
      const baseName = "NewConstraint";
      let name = baseName;
      let counter = 1;
      while (constraintSet.value.constraints.some((c) => c.name === name)) {
        name = `${baseName}${counter++}`;
      }
      const newConstraint = {
        name,
        description: "",
        expression: "true",
        severity: "ERROR",
        role: "VALIDATION",
        contextClass: contextClassOptions.value[0] || "",
        active: true,
        overrides: false,
        targetURIs: []
      };
      constraintSet.value.constraints.push(newConstraint);
      selectedConstraintName.value = name;
      markDirty();
    }
    function handleRemove(name) {
      if (!constraintSet.value) return;
      const idx = constraintSet.value.constraints.findIndex((c) => c.name === name);
      if (idx < 0) return;
      constraintSet.value.constraints.splice(idx, 1);
      if (constraintSet.value.constraints.length > 0) {
        const newIdx = Math.min(idx, constraintSet.value.constraints.length - 1);
        selectedConstraintName.value = constraintSet.value.constraints[newIdx].name;
      } else {
        selectedConstraintName.value = null;
      }
      markDirty();
    }
    function handleMoveUp(name) {
      if (!constraintSet.value) return;
      const idx = constraintSet.value.constraints.findIndex((c) => c.name === name);
      if (idx <= 0) return;
      const arr = constraintSet.value.constraints;
      [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
      markDirty();
    }
    function handleMoveDown(name) {
      if (!constraintSet.value) return;
      const arr = constraintSet.value.constraints;
      const idx = arr.findIndex((c) => c.name === name);
      if (idx < 0 || idx >= arr.length - 1) return;
      [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
      markDirty();
    }
    function handleConstraintUpdate(updated) {
      if (!constraintSet.value) return;
      const idx = constraintSet.value.constraints.findIndex((c) => c.name === selectedConstraintName.value);
      if (idx < 0) return;
      if (updated.name !== selectedConstraintName.value) {
        selectedConstraintName.value = updated.name;
      }
      constraintSet.value.constraints[idx] = updated;
      markDirty();
    }
    function handleSetFieldUpdate(field, value) {
      if (!constraintSet.value) return;
      constraintSet.value[field] = value;
      markDirty();
    }
    async function handleSave() {
      if (!constraintSet.value) return;
      if (!fileEntry) {
        return handleSaveAs();
      }
      saveStatus.value = "saving";
      try {
        const xml = serializeCoclToXml(constraintSet.value);
        const geneFS = _tsm?.getService("gene.filesystem");
        if (geneFS && fileEntry) {
          await geneFS.writeTextFile(fileEntry, xml);
          console.log("[CoclEditor] File saved:", filePath);
        } else {
          console.warn("[CoclEditor] No file system or file entry available, logging XML");
          console.log(xml);
        }
        try {
          const { useSharedProblemsService } = await import('ui-problems-panel');
          const problemsService = useSharedProblemsService();
          await problemsService.loadCoclFile(xml, filePath);
          console.log("[CoclEditor] Constraints reloaded in ProblemsService");
        } catch (e) {
          console.warn("[CoclEditor] Failed to reload in ProblemsService:", e);
        }
        isDirty.value = false;
        saveStatus.value = "saved";
        if (openFileTitle && filePath) openFileTitle.value = filePath.split("/").pop() ?? filePath;
      } catch (e) {
        console.error("[CoclEditor] Save failed:", e);
        saveStatus.value = "error";
      }
    }
    async function handleSaveAs() {
      if (!constraintSet.value) return;
      const xml = serializeCoclToXml(constraintSet.value);
      const defaultName = constraintSet.value.name ? `${constraintSet.value.name}.c-ocl` : "constraints.c-ocl";
      if ("showSaveFilePicker" in window) {
        try {
          const handle = await window.showSaveFilePicker({
            suggestedName: defaultName
          });
          const writable = await handle.createWritable();
          await writable.write(xml);
          await writable.close();
          console.log("[CoclEditor] File saved via Save As");
          if (openFileTitle) openFileTitle.value = handle.name ?? defaultName;
        } catch (e) {
          if (e.name !== "AbortError") {
            console.error("[CoclEditor] Save As failed:", e);
          }
        }
      } else {
        const blob = new Blob([xml], { type: "application/xml" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = defaultName;
        a.click();
        URL.revokeObjectURL(url);
      }
    }
    function handleDiscard() {
      const data = props.document;
      if (!data) return;
      loadCoclFromString(data.content, filePath).then((parsed) => {
        if (parsed) {
          constraintSet.value = JSON.parse(JSON.stringify(parsed));
          if (constraintSet.value.constraints.length > 0) {
            selectedConstraintName.value = constraintSet.value.constraints[0].name;
          } else {
            selectedConstraintName.value = null;
          }
          isDirty.value = false;
          saveStatus.value = "saved";
        }
      });
    }
    async function handleUploadToServer() {
      if (!constraintSet.value) return;
      const xml = serializeCoclToXml(constraintSet.value);
      const name = constraintSet.value.name || "Unnamed";
      const version = constraintSet.value.version || "1.0";
      const id = constraintSet.value.id;
      const result = await atlas.uploadConstraintSet(xml, name, version, id);
      if (result.success) {
        console.log(`[CoclEditor] Uploaded to server: ${name} v${version}`);
      } else {
        console.error("[CoclEditor] Upload failed:", atlas.error.value);
      }
    }
    async function handleLoadFromServer() {
      showServerListDialog.value = true;
      serverConfigs.value = await atlas.listConstraintSets();
    }
    async function handleSelectServerConfig(cfg) {
      showServerListDialog.value = false;
      const xmi = await atlas.loadConstraintSet(cfg.objectId, cfg.stage);
      if (xmi) {
        const parsed = await loadCoclFromString(xmi, `server:${cfg.name}`);
        if (parsed) {
          constraintSet.value = JSON.parse(JSON.stringify(parsed));
          if (constraintSet.value.constraints.length > 0) {
            selectedConstraintName.value = constraintSet.value.constraints[0].name;
          }
          isDirty.value = false;
          saveStatus.value = "saved";
          console.log(`[CoclEditor] Loaded from server: ${cfg.name}`);
        }
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(
        Fragment,
        null,
        [
          unref(constraintSet) ? (openBlock(), createElementBlock("div", _hoisted_1$1, [
            createCommentVNode(" Header "),
            createElementVNode("div", _hoisted_2, [
              createElementVNode("div", _hoisted_3, [
                createElementVNode("div", _hoisted_4, [
                  _cache[7] || (_cache[7] = createElementVNode(
                    "label",
                    null,
                    "Name",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    modelValue: unref(constraintSet).name,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => handleSetFieldUpdate("name", $event)),
                    size: "small",
                    class: "header-input"
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_5, [
                  _cache[8] || (_cache[8] = createElementVNode(
                    "label",
                    null,
                    "Version",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    modelValue: unref(constraintSet).version,
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => handleSetFieldUpdate("version", $event)),
                    size: "small",
                    class: "header-input"
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_6, [
                  _cache[9] || (_cache[9] = createElementVNode(
                    "label",
                    null,
                    "Description",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    modelValue: unref(constraintSet).description || "",
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => handleSetFieldUpdate("description", $event)),
                    size: "small",
                    placeholder: "Optional description",
                    class: "header-input"
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_7, [
                  _cache[10] || (_cache[10] = createElementVNode(
                    "label",
                    null,
                    "Target NS URIs",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    modelValue: unref(targetNsURIsText),
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => isRef(targetNsURIsText) ? targetNsURIsText.value = $event : null),
                    size: "small",
                    placeholder: "Comma-separated namespace URIs",
                    class: "header-input"
                  }, null, 8, ["modelValue"])
                ])
              ])
            ]),
            createCommentVNode(" Main content area "),
            createElementVNode("div", _hoisted_8, [
              createElementVNode("div", _hoisted_9, [
                createVNode(ConstraintList, {
                  constraints: unref(constraintSet).constraints,
                  selectedId: unref(selectedConstraintName),
                  onSelect: handleSelect,
                  onAdd: handleAdd,
                  onRemove: handleRemove,
                  onMoveUp: handleMoveUp,
                  onMoveDown: handleMoveDown
                }, null, 8, ["constraints", "selectedId"])
              ]),
              createElementVNode("div", _hoisted_10, [
                createVNode(ConstraintForm, {
                  constraint: unref(selectedConstraint),
                  featureNameOptions: unref(featureNameOptions),
                  "onUpdate:constraint": handleConstraintUpdate,
                  onOpenClassSearch: handleOpenClassSearch,
                  onOpenClassTree: handleOpenClassTree
                }, null, 8, ["constraint", "featureNameOptions"])
              ])
            ])
          ])) : createCommentVNode("v-if", true),
          createCommentVNode(" Class Search Dialog "),
          unref(SearchDialog) && unref(metamodelResource) ? (openBlock(), createBlock(resolveDynamicComponent(unref(SearchDialog)), {
            key: 1,
            visible: unref(showClassSearch),
            resource: unref(metamodelResource),
            browseMode: true,
            onClose: _cache[4] || (_cache[4] = ($event) => showClassSearch.value = false),
            onSelect: handleClassSearchSelect,
            onNavigate: handleClassSearchSelect
          }, null, 40, ["visible", "resource"])) : createCommentVNode("v-if", true),
          createCommentVNode(" Class Tree Picker Dialog "),
          unref(ClassPickerDialog) ? (openBlock(), createBlock(resolveDynamicComponent(unref(ClassPickerDialog)), {
            key: 2,
            visible: unref(showClassTree),
            "onUpdate:visible": _cache[5] || (_cache[5] = ($event) => isRef(showClassTree) ? showClassTree.value = $event : null),
            header: "Select Context Class",
            onSelect: handleClassTreeSelect
          }, null, 40, ["visible"])) : createCommentVNode("v-if", true),
          createCommentVNode(" Loading / empty state "),
          !unref(constraintSet) ? (openBlock(), createElementBlock("div", _hoisted_11, [
            _cache[11] || (_cache[11] = createElementVNode(
              "i",
              {
                class: "pi pi-check-square",
                style: { "font-size": "2rem", "opacity": "0.3" }
              },
              null,
              -1
              /* CACHED */
            )),
            _cache[12] || (_cache[12] = createElementVNode(
              "span",
              null,
              "No C-OCL file loaded",
              -1
              /* CACHED */
            )),
            _cache[13] || (_cache[13] = createElementVNode(
              "span",
              { class: "hint" },
              "Open a .c-ocl file from the Explorer or create a new one.",
              -1
              /* CACHED */
            )),
            createVNode(unref(Button), {
              label: "New Constraint File",
              icon: "pi pi-plus",
              severity: "secondary",
              size: "small",
              onClick: handleNew,
              style: { "margin-top": "8px" }
            })
          ])) : createCommentVNode("v-if", true),
          createCommentVNode(" Server Config List Dialog "),
          createVNode(unref(Dialog), {
            visible: unref(showServerListDialog),
            "onUpdate:visible": _cache[6] || (_cache[6] = ($event) => isRef(showServerListDialog) ? showServerListDialog.value = $event : null),
            header: "C-OCL Constraints auf Server",
            modal: true,
            style: { width: "500px" }
          }, {
            default: withCtx(() => [
              unref(atlas).loading.value ? (openBlock(), createElementBlock("div", _hoisted_12, [..._cache[14] || (_cache[14] = [
                createElementVNode(
                  "i",
                  {
                    class: "pi pi-spinner pi-spin",
                    style: { "font-size": "1.5rem" }
                  },
                  null,
                  -1
                  /* CACHED */
                )
              ])])) : unref(serverConfigs).length === 0 ? (openBlock(), createElementBlock("div", _hoisted_13, " Keine Constraint-Sets auf dem Server gefunden. ")) : (openBlock(), createElementBlock("div", _hoisted_14, [
                (openBlock(true), createElementBlock(
                  Fragment,
                  null,
                  renderList(unref(serverConfigs), (cfg) => {
                    return openBlock(), createElementBlock("div", {
                      key: cfg.objectId,
                      style: { "display": "flex", "align-items": "center", "justify-content": "space-between", "padding": "8px 12px", "border-radius": "6px", "cursor": "pointer", "border": "1px solid var(--surface-border)" },
                      onClick: ($event) => handleSelectServerConfig(cfg)
                    }, [
                      createElementVNode("div", _hoisted_16, [
                        createElementVNode(
                          "span",
                          _hoisted_17,
                          toDisplayString(cfg.name),
                          1
                          /* TEXT */
                        ),
                        createElementVNode(
                          "span",
                          _hoisted_18,
                          "v" + toDisplayString(cfg.version),
                          1
                          /* TEXT */
                        )
                      ]),
                      createElementVNode(
                        "span",
                        _hoisted_19,
                        toDisplayString(cfg.objectId),
                        1
                        /* TEXT */
                      )
                    ], 8, _hoisted_15);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ]))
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

const CoclEditor2 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-d4d868b4"]]);

const documents = /* @__PURE__ */ new Map();
function setTabDocument(tabId, document) {
  documents.set(tabId, document);
}
function tabDocument(tabId) {
  return documents.get(tabId);
}
function closeTabDocument(tabId) {
  documents.delete(tabId);
}
function openTabIds() {
  return [...documents.keys()];
}

const _hoisted_1 = {
  key: 1,
  class: "missing"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "CoclEditorTab",
  props: {
    tabId: {}
  },
  setup(__props) {
    const props = __props;
    const document = computed(() => tabDocument(props.tabId));
    return (_ctx, _cache) => {
      return unref(document) ? (openBlock(), createBlock(CoclEditor2, {
        key: 0,
        document: unref(document)
      }, null, 8, ["document"])) : (openBlock(), createElementBlock("div", _hoisted_1, "Keine Datei für diesen Tab"));
    };
  }
});

const CoclEditorTab2 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-950e46de"]]);

async function activate(context) {
  context.log.info("Activating C-OCL Editor plugin...");
  context.services.register("ui.cocl-editor.components", {
    CoclEditor: CoclEditor2,
    // One .c-ocl as a tab with its own document
    CoclEditorTab: CoclEditorTab2
  });
  context.services.register("ui.cocl-editor.composables", {
    setTabDocument: setTabDocument,
    tabDocument: tabDocument,
    closeTabDocument: closeTabDocument,
    openTabIds: openTabIds,
    // Another view opening a file at a class: its constraints, or a new one
    requestFocus: requestFocus
  });
  const perspectiveManager = context.services.get("ui.registry.perspectives");
  if (perspectiveManager) {
    perspectiveManager.registry.register({
      id: "cocl-editor",
      name: "Constraints",
      icon: "pi pi-check-square",
      requiresWorkspace: true,
      order: 50,
      defaultLayout: {
        left: [],
        center: ["cocl-editor"],
        right: [],
        bottom: []
      },
      defaultVisibility: { left: false, right: false, bottom: false }
    });
    context.log.info("C-OCL Editor perspective registered");
  }
  const panelRegistry = context.services.get("ui.registry.panels");
  if (panelRegistry) {
    panelRegistry.register({
      id: "cocl-editor",
      title: "C-OCL Constraint Editor",
      icon: "pi pi-check-square",
      component: markRaw(CoclEditor2),
      perspectives: ["cocl-editor"],
      defaultLocation: "center",
      defaultOrder: 0,
      // A tab among files now - it can be closed like any other
      closable: true
    });
    context.log.info("C-OCL Editor panel registered");
  }
  const activityRegistry = context.services.get("ui.registry.activities");
  if (activityRegistry) {
    activityRegistry.register({
      id: "cocl-editor",
      icon: "pi pi-check-square",
      label: "Constraints",
      tooltip: "C-OCL Constraint Editor",
      panelId: "cocl-editor",
      perspectiveId: "cocl-editor",
      order: 50,
      perspectives: ["cocl-editor"]
    });
    context.log.info("C-OCL Editor activity registered");
  }
  const commandRegistry = context.services.get("gene.command.registry");
  const keybindingSvc = context.services.get("gene.keybindings");
  if (commandRegistry) {
    const cmds = commandRegistry.registerCommandsFromEcore(coclCommandsEcore, "cocl-editor");
    if (keybindingSvc) keybindingSvc.registerFromCommands(cmds);
    context.log.info("C-OCL commands registered");
  }
  const menuRegistry = context.services.get("gene.menu.registry");
  if (menuRegistry) {
    const eb = context.services.get("gene.eventbus");
    menuRegistry.registerMenu("cocl-editor", [
      { id: "cocl.new", icon: "pi pi-file", label: "New", action: () => eb?.emit("cocl:new") },
      { id: "cocl.save", icon: "pi pi-save", label: "Save", action: () => eb?.emit("cocl:save") },
      { id: "cocl.saveAs", icon: "pi pi-file-export", label: "Save As...", action: () => eb?.emit("cocl:save-as") },
      { id: "cocl.sep1", separator: true, icon: "", label: "", action: () => {
      } },
      { id: "cocl.upload", icon: "pi pi-cloud-upload", label: "Upload to Server", action: () => eb?.emit("cocl:upload") },
      { id: "cocl.load", icon: "pi pi-cloud-download", label: "Load from Server", action: () => eb?.emit("cocl:load") },
      { id: "cocl.sep2", separator: true, icon: "", label: "", action: () => {
      } },
      { id: "cocl.discard", icon: "pi pi-undo", label: "Discard Changes", action: () => eb?.emit("cocl:discard") }
    ]);
    context.log.info("C-OCL editor menu registered");
  }
  context.log.info("C-OCL Editor plugin activated");
}
async function deactivate(context) {
  context.log.info("Deactivating C-OCL Editor plugin...");
  const perspectiveManager = context.services.get("ui.registry.perspectives");
  if (perspectiveManager) {
    perspectiveManager.registry.unregister("cocl-editor");
  }
  context.services.unregister("ui.cocl-editor.components");
  context.log.info("C-OCL Editor plugin deactivated");
}

export { CoclEditor2 as CoclEditor, CoclEditorTab2 as CoclEditorTab, activate, closeTabDocument, deactivate, openTabIds, requestFocus, setTabDocument, tabDocument };
//# sourceMappingURL=index.js.map
