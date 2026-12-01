const { defineComponent, openBlock, createElementBlock, unref, toDisplayString } = __tsm__.require('vue');
const { computed, ref, watch, onBeforeUnmount } = __tsm__.require('vue');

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

const _hoisted_1 = { class: "pdf-viewer" };
const _hoisted_2 = {
  key: 0,
  class: "message"
};
const _hoisted_3 = {
  key: 1,
  class: "message"
};
const _hoisted_4 = ["src", "title"];
const _hoisted_5 = {
  key: 3,
  class: "message"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "PdfViewerTab",
  props: {
    tabId: {}
  },
  setup(__props) {
    const props = __props;
    const document = computed(() => tabDocument(props.tabId));
    const url = ref(null);
    const error = ref(null);
    function release() {
      if (url.value) URL.revokeObjectURL(url.value);
      url.value = null;
    }
    watch(document, async (doc) => {
      release();
      error.value = null;
      if (!doc) return;
      try {
        const handle = doc.fileEntry?.handle;
        const file = await handle?.getFile?.();
        if (!file) {
          error.value = "Die Datei lässt sich aus dieser Quelle nicht als PDF lesen (nur lokale Ordner).";
          return;
        }
        const blob = file.type === "application/pdf" ? file : new Blob([await file.arrayBuffer()], { type: "application/pdf" });
        url.value = URL.createObjectURL(blob);
      } catch (e) {
        error.value = `Die Datei konnte nicht gelesen werden: ${e instanceof Error ? e.message : String(e)}`;
      }
    }, { immediate: true });
    onBeforeUnmount(release);
    const fileName = computed(() => document.value?.filePath.split("/").pop() ?? "");
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        !unref(document) ? (openBlock(), createElementBlock("div", _hoisted_2, "Keine Datei für diesen Tab")) : unref(error) ? (openBlock(), createElementBlock(
          "div",
          _hoisted_3,
          toDisplayString(unref(error)),
          1
          /* TEXT */
        )) : unref(url) ? (openBlock(), createElementBlock("iframe", {
          key: 2,
          src: unref(url),
          title: unref(fileName)
        }, null, 8, _hoisted_4)) : (openBlock(), createElementBlock(
          "div",
          _hoisted_5,
          "Lade " + toDisplayString(unref(fileName)) + " …",
          1
          /* TEXT */
        ))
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

const PdfViewerTab = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-592759d7"]]);

async function activate(context) {
  context.services.register("ui.pdf-viewer.components", { PdfViewerTab });
  context.services.register("ui.pdf-viewer.composables", { setTabDocument, tabDocument, closeTabDocument, openTabIds });
  context.log.info("PDF Viewer plugin activated");
}
async function deactivate(context) {
  context.services.unregister("ui.pdf-viewer.components");
  context.services.unregister("ui.pdf-viewer.composables");
  context.log.info("PDF Viewer plugin deactivated");
}

export { PdfViewerTab, activate, closeTabDocument, deactivate, openTabIds, setTabDocument, tabDocument };
//# sourceMappingURL=index.js.map
