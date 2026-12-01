const { defineComponent, openBlock, createElementBlock, normalizeStyle, unref, createCommentVNode, createElementVNode, toDisplayString, createTextVNode } = __tsm__.require('vue');
const { computed, ref, onMounted, onUnmounted, shallowRef } = __tsm__.require('vue');

const darkTheme = {
  declaration: "#808080",
  comment: "#6a9955",
  tag: "#569cd6",
  bracket: "#808080",
  attrName: "#9cdcfe",
  attrValue: "#ce9178",
  namespace: "#c586c0",
  nsValue: "#4ec9b0",
  xsiType: "#dcdcaa",
  typeValue: "#4ec9b0",
  truncated: "#6a9955",
  background: "#1e1e1e",
  foreground: "#d4d4d4",
  headerBackground: "#2d2d2d",
  headerText: "#858585"
};
const lightTheme = {
  declaration: "#808080",
  comment: "#008000",
  tag: "#800000",
  bracket: "#808080",
  attrName: "#ff0000",
  attrValue: "#0000ff",
  namespace: "#800080",
  nsValue: "#267f99",
  xsiType: "#795e26",
  typeValue: "#267f99",
  truncated: "#008000",
  background: "#ffffff",
  foreground: "#000000",
  headerBackground: "#f3f3f3",
  headerText: "#616161"
};
function getTheme(isDark) {
  return isDark ? darkTheme : lightTheme;
}

function useXmlHighlighter(options = {}) {
  const { maxLength = 5e3, isDark = true } = options;
  const theme = computed(() => getTheme(isDark));
  function getThemeCssVars(t) {
    return {
      "--xml-declaration": t.declaration,
      "--xml-comment": t.comment,
      "--xml-tag": t.tag,
      "--xml-bracket": t.bracket,
      "--xml-attr-name": t.attrName,
      "--xml-attr-value": t.attrValue,
      "--xml-namespace": t.namespace,
      "--xml-ns-value": t.nsValue,
      "--xml-xsi-type": t.xsiType,
      "--xml-type-value": t.typeValue,
      "--xml-truncated": t.truncated,
      "--xml-background": t.background,
      "--xml-foreground": t.foreground,
      "--xml-header-bg": t.headerBackground,
      "--xml-header-text": t.headerText
    };
  }
  function highlightXml(content) {
    if (!content) return "";
    let truncated = false;
    if (content.length > maxLength) {
      content = content.substring(0, maxLength);
      truncated = true;
    }
    const escaped = content.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    const highlighted = escaped.replace(
      /(&lt;\?xml[^?]*\?&gt;)/g,
      '<span class="xml-declaration">$1</span>'
    ).replace(
      /(&lt;!--[\s\S]*?--&gt;)/g,
      '<span class="xml-comment">$1</span>'
    ).replace(
      /(xmlns(?::[a-zA-Z0-9_-]+)?)(=)(&quot;[^&]*&quot;)/g,
      '<span class="xml-namespace">$1</span>$2<span class="xml-ns-value">$3</span>'
    ).replace(
      /(xsi:type)(=)(&quot;[^&]*&quot;)/g,
      '<span class="xml-xsi-type">$1</span>$2<span class="xml-type-value">$3</span>'
    ).replace(
      /\s([a-zA-Z_][a-zA-Z0-9_:-]*)(=)(&quot;[^&]*&quot;)/g,
      ' <span class="xml-attr-name">$1</span>$2<span class="xml-attr-value">$3</span>'
    ).replace(
      /(&lt;)([a-zA-Z_][a-zA-Z0-9_:-]*)([^&]*?)(\/&gt;)/g,
      '$1<span class="xml-tag">$2</span>$3<span class="xml-bracket">$4</span>'
    ).replace(
      /(&lt;)([a-zA-Z_][a-zA-Z0-9_:-]*)([^\/&]*?)(&gt;)/g,
      '$1<span class="xml-tag">$2</span>$3$4'
    ).replace(
      /(&lt;\/)([a-zA-Z_][a-zA-Z0-9_:-]*)(&gt;)/g,
      '$1<span class="xml-tag">$2</span>$3'
    ).replace(/(&lt;)/g, '<span class="xml-bracket">$1</span>').replace(/(&gt;)/g, '<span class="xml-bracket">$1</span>');
    if (truncated) {
      return highlighted + '\n<span class="xml-truncated">... (truncated)</span>';
    }
    return highlighted;
  }
  function parseXmiInfo(content, fileName) {
    const rootMatch = content.match(/<([a-zA-Z]+:)?([a-zA-Z]+)[\s>]/);
    const rootElement = rootMatch ? rootMatch[2] : "Unknown";
    const elementMatches = content.match(/<[a-zA-Z]/g);
    const elementCount = elementMatches ? elementMatches.length : 0;
    const nameMatch = content.match(/name="([^"]+)"/);
    const name = nameMatch ? nameMatch[1] : fileName.replace(/\.[^.]+$/, "");
    const nsMatches = content.matchAll(/xmlns(?::[a-zA-Z0-9_-]+)?="([^"]+)"/g);
    const namespaces = Array.from(nsMatches, (m) => m[1]);
    const isWorkspace = isWorkspaceXmi(content);
    return {
      name,
      rootElement,
      elementCount,
      fileSize: content.length,
      namespaces,
      isWorkspace
    };
  }
  function isWorkspaceXmi(content) {
    if (content.includes("<EditorConfig") || content.includes(":EditorConfig")) {
      return true;
    }
    if (content.includes("fennec/ts/generic/ui") || content.includes("fennecui")) {
      return true;
    }
    return false;
  }
  function formatFileSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  return {
    theme,
    getThemeCssVars,
    highlightXml,
    parseXmiInfo,
    isWorkspaceXmi,
    formatFileSize
  };
}

const _hoisted_1 = { class: "xmi-header" };
const _hoisted_2 = { class: "xmi-title" };
const _hoisted_3 = { class: "xmi-subtitle" };
const _hoisted_4 = { class: "xmi-meta" };
const _hoisted_5 = { class: "meta-item" };
const _hoisted_6 = { class: "meta-item" };
const _hoisted_7 = {
  key: 0,
  class: "meta-item"
};
const _hoisted_8 = { class: "xmi-code-container" };
const _hoisted_9 = { class: "code-header" };
const _hoisted_10 = { class: "file-size" };
const _hoisted_11 = ["innerHTML"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "XmiViewer",
  props: {
    content: {},
    fileName: {}
  },
  setup(__props) {
    const props = __props;
    const isDark = ref(true);
    function updateTheme() {
      isDark.value = document.documentElement.classList.contains("dark-theme");
    }
    onMounted(() => {
      updateTheme();
      const observer = new MutationObserver(updateTheme);
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"]
      });
      onUnmounted(() => observer.disconnect());
    });
    const { highlightXml, parseXmiInfo, formatFileSize, theme, getThemeCssVars } = useXmlHighlighter({
      maxLength: 8e3,
      isDark: isDark.value
    });
    const highlighterOptions = computed(() => ({
      maxLength: 8e3,
      isDark: isDark.value
    }));
    const currentHighlighter = computed(() => useXmlHighlighter(highlighterOptions.value));
    const fileInfo = computed(() => {
      if (!props.content) return null;
      return currentHighlighter.value.parseXmiInfo(props.content, props.fileName);
    });
    const highlightedContent = computed(() => {
      if (!props.content) return "";
      return currentHighlighter.value.highlightXml(props.content);
    });
    const themeVars = computed(() => {
      return currentHighlighter.value.getThemeCssVars(currentHighlighter.value.theme.value);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(
        "div",
        {
          class: "xmi-viewer",
          style: normalizeStyle(unref(themeVars))
        },
        [
          createCommentVNode(" Header with file info "),
          createElementVNode("div", _hoisted_1, [
            createElementVNode("div", _hoisted_2, [
              _cache[0] || (_cache[0] = createElementVNode(
                "i",
                { class: "pi pi-database" },
                null,
                -1
                /* CACHED */
              )),
              createElementVNode(
                "span",
                null,
                toDisplayString(unref(fileInfo)?.name || __props.fileName),
                1
                /* TEXT */
              )
            ]),
            createElementVNode(
              "div",
              _hoisted_3,
              toDisplayString(__props.fileName),
              1
              /* TEXT */
            ),
            createElementVNode("div", _hoisted_4, [
              createElementVNode("span", _hoisted_5, [
                _cache[1] || (_cache[1] = createElementVNode(
                  "i",
                  { class: "pi pi-tag" },
                  null,
                  -1
                  /* CACHED */
                )),
                createTextVNode(
                  " " + toDisplayString(unref(fileInfo)?.rootElement || "Unknown"),
                  1
                  /* TEXT */
                )
              ]),
              createElementVNode("span", _hoisted_6, [
                _cache[2] || (_cache[2] = createElementVNode(
                  "i",
                  { class: "pi pi-list" },
                  null,
                  -1
                  /* CACHED */
                )),
                createTextVNode(
                  " ~" + toDisplayString(unref(fileInfo)?.elementCount || 0) + " elements ",
                  1
                  /* TEXT */
                )
              ]),
              unref(fileInfo)?.namespaces.length ? (openBlock(), createElementBlock("span", _hoisted_7, [
                _cache[3] || (_cache[3] = createElementVNode(
                  "i",
                  { class: "pi pi-link" },
                  null,
                  -1
                  /* CACHED */
                )),
                createTextVNode(
                  " " + toDisplayString(unref(fileInfo).namespaces.length) + " namespace(s) ",
                  1
                  /* TEXT */
                )
              ])) : createCommentVNode("v-if", true)
            ])
          ]),
          createCommentVNode(" Code container "),
          createElementVNode("div", _hoisted_8, [
            createElementVNode("div", _hoisted_9, [
              _cache[4] || (_cache[4] = createElementVNode(
                "span",
                null,
                "XMI Content",
                -1
                /* CACHED */
              )),
              createElementVNode(
                "span",
                _hoisted_10,
                toDisplayString(unref(formatFileSize)(__props.content?.length || 0)),
                1
                /* TEXT */
              )
            ]),
            createElementVNode("pre", {
              class: "xmi-code",
              innerHTML: unref(highlightedContent)
            }, null, 8, _hoisted_11)
          ])
        ],
        4
        /* STYLE */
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

const XmiViewer = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-bcffb064"]]);

const viewers = shallowRef(/* @__PURE__ */ new Map());
const FILE_VIEWER_EXTENSION_POINT = "gene.file.viewer";
const XMI_EXTENSIONS = [".xmi", ".ecore", ".xml"];
function useFileViewerRegistry() {
  function registerViewer(contribution) {
    const newMap = new Map(viewers.value);
    newMap.set(contribution.id, contribution);
    viewers.value = newMap;
    console.log(`[FileViewerRegistry] Registered viewer: ${contribution.id} for extensions:`, contribution.extensions);
  }
  function unregisterViewer(id) {
    if (!viewers.value.has(id)) return false;
    const newMap = new Map(viewers.value);
    newMap.delete(id);
    viewers.value = newMap;
    console.log(`[FileViewerRegistry] Unregistered viewer: ${id}`);
    return true;
  }
  function getViewerForExtension(extension, content) {
    const ext = extension.toLowerCase();
    let bestMatch;
    let bestPriority = -Infinity;
    for (const viewer of viewers.value.values()) {
      if (!viewer.extensions.some((e) => e.toLowerCase() === ext)) {
        continue;
      }
      if (content && viewer.canHandle && !viewer.canHandle(content, ext)) {
        continue;
      }
      const priority = viewer.priority ?? 0;
      if (priority > bestPriority) {
        bestMatch = viewer;
        bestPriority = priority;
      }
    }
    return bestMatch;
  }
  const allViewers = computed(() => Array.from(viewers.value.values()));
  const supportedExtensions = computed(() => {
    const extensions = /* @__PURE__ */ new Set();
    for (const viewer of viewers.value.values()) {
      viewer.extensions.forEach((ext) => extensions.add(ext.toLowerCase()));
    }
    return Array.from(extensions);
  });
  function isExtensionSupported(extension) {
    const ext = extension.toLowerCase();
    for (const viewer of viewers.value.values()) {
      if (viewer.extensions.some((e) => e.toLowerCase() === ext)) {
        return true;
      }
    }
    return false;
  }
  function clear() {
    viewers.value = /* @__PURE__ */ new Map();
  }
  return {
    registerViewer,
    unregisterViewer,
    getViewerForExtension,
    allViewers,
    supportedExtensions,
    isExtensionSupported,
    clear
  };
}

const xmiViewerContribution = {
  id: "gene.viewer.xmi",
  name: "XMI Viewer",
  extensions: XMI_EXTENSIONS,
  priority: 10,
  component: XmiViewer,
  canHandle: (content, extension) => {
    if (content.includes("<EditorConfig") || content.includes(":EditorConfig")) {
      return false;
    }
    if (content.includes("fennec/ts/generic/ui") || content.includes("fennecui")) {
      return false;
    }
    return content.trim().startsWith("<?xml") || content.trim().startsWith("<");
  }
};
function registerXmiViewer() {
  const registry = useFileViewerRegistry();
  registry.registerViewer(xmiViewerContribution);
}
function unregisterXmiViewer() {
  const registry = useFileViewerRegistry();
  registry.unregisterViewer(xmiViewerContribution.id);
}
async function activate(context) {
  context.log.info("Activating XMI Viewer module...");
  registerXmiViewer();
  context.services.register("ui.xmi-viewer.component", XmiViewer);
  context.services.register("ui.xmi-viewer.registry", useFileViewerRegistry);
  context.log.info("XMI Viewer module activated");
}
async function deactivate(context) {
  context.log.info("Deactivating XMI Viewer module...");
  unregisterXmiViewer();
  context.services.unregister("ui.xmi-viewer.component");
  context.services.unregister("ui.xmi-viewer.registry");
  context.log.info("XMI Viewer module deactivated");
}

export { FILE_VIEWER_EXTENSION_POINT, XMI_EXTENSIONS, XmiViewer, activate, darkTheme, deactivate, getTheme, lightTheme, registerXmiViewer, unregisterXmiViewer, useFileViewerRegistry, useXmlHighlighter };
//# sourceMappingURL=index.js.map
