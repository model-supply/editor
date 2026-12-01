const { ref, shallowRef, onUnmounted, computed, watch, nextTick } = __tsm__.require('vue');
const { defineComponent, openBlock, createBlock, Teleport, createElementBlock, withModifiers, createElementVNode, createCommentVNode, Fragment, withDirectives, isRef, vModelText, unref, toDisplayString, renderSlot, renderList, normalizeClass, createTextVNode } = __tsm__.require('vue');

const isSearching = ref(false);
const results = shallowRef([]);
const currentQuery = ref("");
const error = ref(null);
let searchAbortController = null;
let viewsService = null;
function setViewsService(service) {
  viewsService = service;
}
const LABEL_ATTRIBUTES = ["name", "id", "key", "title", "label"];
function getObjectLabel(obj) {
  try {
    const eClass = obj.eClass();
    const className = eClass.getName() || "Unknown";
    for (const attrName of LABEL_ATTRIBUTES) {
      const feature = eClass.getEStructuralFeature(attrName);
      if (feature) {
        const value = obj.eGet(feature);
        if (value !== void 0 && value !== null && value !== "") {
          return `${className}: ${value}`;
        }
      }
    }
    return className;
  } catch (e) {
    return "Unknown";
  }
}
function buildBreadcrumb(obj) {
  const breadcrumb = [];
  let current = obj;
  while (current !== null) {
    breadcrumb.unshift({
      object: current,
      label: getObjectLabel(current)
    });
    try {
      current = current.eContainer();
    } catch {
      current = null;
    }
  }
  return breadcrumb;
}
function createSnippet(value, matchStart, matchEnd, contextLength = 30) {
  const start = Math.max(0, matchStart - contextLength);
  const end = Math.min(value.length, matchEnd + contextLength);
  let snippet = value.substring(start, end);
  if (start > 0) snippet = "..." + snippet;
  if (end < value.length) snippet = snippet + "...";
  return snippet;
}
function valueToString(value) {
  if (value === null || value === void 0) return "";
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value)) {
    return value.map((v) => valueToString(v)).join(" ");
  }
  if (typeof value === "object" && typeof value.getLiteral === "function") {
    return value.getLiteral() ?? value.getName?.() ?? "";
  }
  if (typeof value === "object" && typeof value.eClass === "function") {
    return getObjectLabel(value);
  }
  if (typeof value === "object" && value.name) {
    return value.name;
  }
  return String(value);
}
function matchesClassFilter(obj, filters) {
  if (!filters.classes || filters.classes.length === 0) return true;
  const objClass = obj.eClass();
  const includeSubclasses = filters.includeSubclasses !== false;
  for (const filterClass of filters.classes) {
    const objClassName = objClass.getName();
    const filterClassName = filterClass.getName();
    if (objClassName === filterClassName) return true;
    if (objClass === filterClass) return true;
    if (includeSubclasses) {
      try {
        const superTypes = objClass.getEAllSuperTypes?.() || [];
        for (const superType of superTypes) {
          if (superType === filterClass) return true;
          if (superType.getName() === filterClassName) return true;
        }
      } catch {
      }
    }
  }
  return false;
}
function isDescendantOf(obj, ancestor) {
  let current = obj;
  while (current !== null) {
    if (current === ancestor) return true;
    try {
      current = current.eContainer();
    } catch {
      return false;
    }
  }
  return false;
}
function isVisibleInView(obj) {
  if (!viewsService) return true;
  try {
    return viewsService.isNodeVisible(obj);
  } catch {
    return true;
  }
}
function transformReferenceFilterExpression(expression) {
  return expression.replace(/\btarget\b/g, "self");
}
function expressionUsesSelf(expression) {
  return /\bself\b/.test(expression);
}
async function search(query, resource, options) {
  const hasClassFilter = options.filters?.classes && options.filters.classes.length > 0;
  if (!hasClassFilter && !options.allowEmptyQuery && (!query || query.length < 2)) {
    return [];
  }
  searchAbortController?.abort();
  searchAbortController = new AbortController();
  const signal = searchAbortController.signal;
  const hits = [];
  const lowerQuery = query.toLowerCase();
  const maxResults = options.maxResults ?? 100;
  const oclExpression = options.filters?.oclExpression;
  const problemsService = options.filters?.problemsService;
  const canEvaluateOcl = oclExpression && problemsService?.query;
  const expressionHasSelf = oclExpression ? expressionUsesSelf(oclExpression) : false;
  const transformedExpression = oclExpression ? transformReferenceFilterExpression(oclExpression) : null;
  const sourceObject = options.filters?.sourceObject;
  try {
    const objects = [];
    for (const root of resource.getContents()) {
      if (signal.aborted) return [];
      objects.push(root);
      const allContents = root.eAllContents?.();
      if (allContents) {
        for (const obj of allContents) {
          if (signal.aborted) return [];
          objects.push(obj);
        }
      }
    }
    for (const obj of objects) {
      if (signal.aborted) return [];
      if (hits.length >= maxResults) break;
      if (options.mode === "perspective" && !isVisibleInView(obj)) {
        continue;
      }
      if (options.filters?.classes?.length) {
        if (!matchesClassFilter(obj, options.filters)) continue;
      }
      if (options.filters?.containerScope) {
        if (!isDescendantOf(obj, options.filters.containerScope)) continue;
      }
      try {
        const eClass = obj.eClass();
        const features = eClass.getEAllStructuralFeatures?.() || [];
        if (!query || query.length === 0) {
          const label = getObjectLabel(obj);
          const nameFeature = eClass.getEStructuralFeature("name") || features[0];
          hits.push({
            object: obj,
            feature: nameFeature,
            value: label,
            snippet: label,
            matchStart: 0,
            matchEnd: 0,
            breadcrumb: buildBreadcrumb(obj),
            isFilteredByOcl: false,
            oclEvaluated: false
          });
          continue;
        }
        for (const feature of features) {
          if (signal.aborted) return [];
          if (hits.length >= maxResults) break;
          try {
            const value = obj.eGet(feature);
            const stringValue = valueToString(value);
            if (!stringValue) continue;
            const matchIndex = stringValue.toLowerCase().indexOf(lowerQuery);
            if (matchIndex >= 0) {
              hits.push({
                object: obj,
                feature,
                value: stringValue,
                snippet: createSnippet(stringValue, matchIndex, matchIndex + query.length),
                matchStart: matchIndex,
                matchEnd: matchIndex + query.length,
                breadcrumb: buildBreadcrumb(obj),
                isFilteredByOcl: false,
                oclEvaluated: false
              });
            }
          } catch {
          }
        }
      } catch {
      }
    }
    if (canEvaluateOcl && transformedExpression && !expressionHasSelf) {
      console.log("[Search] Applying OCL referenceFilter:", oclExpression);
      const processedObjects = /* @__PURE__ */ new Set();
      for (const hit of hits) {
        if (processedObjects.has(hit.object)) {
          const firstHit = hits.find((h) => h.object === hit.object && h.oclEvaluated);
          if (firstHit) {
            hit.isFilteredByOcl = firstHit.isFilteredByOcl;
            hit.oclFilterReason = firstHit.oclFilterReason;
            hit.oclEvaluated = true;
          }
          continue;
        }
        processedObjects.add(hit.object);
        try {
          const result = await problemsService.query(hit.object, transformedExpression);
          hit.oclEvaluated = true;
          if (result !== true) {
            hit.isFilteredByOcl = true;
            hit.oclFilterReason = `Filter: ${oclExpression}`;
          }
        } catch (e) {
          console.warn("[Search] OCL evaluation error for", getObjectLabel(hit.object), ":", e);
          hit.oclEvaluated = true;
          hit.oclFilterReason = `OCL Error: ${e.message}`;
        }
      }
    } else if (canEvaluateOcl && expressionHasSelf && sourceObject) {
      const verdicts = /* @__PURE__ */ new Map();
      for (const hit of hits) {
        if (!verdicts.has(hit.object)) {
          try {
            verdicts.set(hit.object, await problemsService.query(sourceObject, oclExpression, { target: hit.object }) === true);
          } catch (e) {
            verdicts.set(hit.object, e);
          }
        }
        const verdict = verdicts.get(hit.object);
        hit.oclEvaluated = true;
        if (verdict instanceof Error) {
          hit.oclFilterReason = `OCL Error: ${verdict.message}`;
        } else if (!verdict) {
          hit.isFilteredByOcl = true;
          hit.oclFilterReason = `Filter: ${oclExpression}`;
        }
      }
    } else if (canEvaluateOcl && expressionHasSelf) {
      console.warn("[Search] OCL referenceFilter uses both self and target, but no source object is known:", oclExpression);
      for (const hit of hits) {
        hit.oclEvaluated = false;
        hit.oclFilterReason = "Complex filter with self reference (not evaluated)";
      }
    }
    return hits;
  } catch (e) {
    if (e.name === "AbortError") {
      return [];
    }
    throw e;
  }
}
async function applyOclFilter(obj, expression, problemsService) {
  if (!expression || !problemsService?.query) {
    return { passes: true };
  }
  try {
    const result = await problemsService.query(obj, expression);
    return {
      passes: result === true,
      reason: result === true ? void 0 : `OCL: ${expression}`
    };
  } catch (e) {
    return {
      passes: true,
      // On error, show the object but with warning
      reason: `OCL Error: ${e.message}`
    };
  }
}
function useSearchService() {
  return {
    // State
    isSearching,
    results,
    currentQuery,
    error,
    // Functions
    search,
    getObjectLabel,
    buildBreadcrumb,
    createSnippet,
    applyOclFilter,
    setViewsService,
    // Cancel current search
    cancel: () => {
      searchAbortController?.abort();
    }
  };
}
function useSharedSearchService() {
  return useSearchService();
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
function hitToPickerItem(hit, query) {
  let snippetHtml;
  if (hit.snippet) {
    const q = query.toLowerCase();
    const lowerSnippet = hit.snippet.toLowerCase();
    const idx = lowerSnippet.indexOf(q);
    if (q && idx >= 0) {
      const before = hit.snippet.substring(0, idx);
      const match = hit.snippet.substring(idx, idx + q.length);
      const after = hit.snippet.substring(idx + q.length);
      snippetHtml = `${escapeHtml(before)}<mark>${escapeHtml(match)}</mark>${escapeHtml(after)}`;
    } else {
      snippetHtml = escapeHtml(hit.snippet);
    }
  }
  const breadcrumb = hit.breadcrumb?.length ? hit.breadcrumb.map((b) => b.label).join(" > ") : void 0;
  let icon = "pi pi-file";
  try {
    const eClass = hit.object.eClass();
    if (eClass.isAbstract()) icon = "pi pi-box";
  } catch {
  }
  const secondaryLabel = hit.feature ? hit.feature.getName() : void 0;
  return {
    key: hitKey(hit),
    label: hit.value || getObjectLabel(hit.object),
    secondaryLabel,
    icon,
    breadcrumb,
    snippetHtml,
    disabled: hit.isFilteredByOcl,
    disabledReason: hit.isFilteredByOcl ? hit.oclFilterReason || "OCL constraint not satisfied" : void 0,
    payload: hit
  };
}
function hitKey(hit) {
  try {
    const objId = hit.object.eGetId?.() || "";
    const featureName = hit.feature?.getName?.() || "";
    return `${objId}-${featureName}`;
  } catch {
    return `hit-${Math.random()}`;
  }
}
function buildFilters(opts) {
  const filters = {};
  if (opts.referenceOptions?.reference) {
    const refType = opts.referenceOptions.reference.getEReferenceType();
    if (refType) {
      filters.classes = [refType];
      filters.includeSubclasses = true;
    }
    if (opts.referenceOptions.oclConstraint) {
      filters.oclExpression = opts.referenceOptions.oclConstraint;
    }
    if (opts.referenceOptions.sourceObject) {
      filters.sourceObject = opts.referenceOptions.sourceObject;
    }
    if (opts.problemsService) {
      filters.problemsService = opts.problemsService;
    }
  }
  return filters;
}
function searchCandidates(candidates, query) {
  const q = query.toLowerCase();
  const items = [];
  for (const obj of candidates) {
    const featureName = getObjectLabel(obj);
    const container = obj.eContainer?.();
    const ownerName = container && typeof container.getName === "function" ? container.getName() : null;
    const label = ownerName ? `${featureName} (${ownerName})` : featureName;
    if (!q || label.toLowerCase().includes(q)) {
      items.push({
        key: `cand-${label}-${items.length}`,
        label,
        icon: "pi pi-file",
        breadcrumb: ownerName || void 0,
        payload: {
          object: obj,
          feature: null,
          value: label,
          snippet: label,
          matchStart: 0,
          matchEnd: 0,
          breadcrumb: ownerName ? [{ label: ownerName, eClass: container }] : [],
          isFilteredByOcl: false
        }
      });
    }
  }
  return items;
}
function createSearchDataSource(opts) {
  const searchService = useSearchService();
  const isRefOrBrowse = !!opts.referenceOptions || !!opts.browseMode;
  return {
    minQueryLength: isRefOrBrowse ? 0 : 2,
    async loadInitial() {
      if (!isRefOrBrowse) return [];
      if (opts.candidates) return searchCandidates(opts.candidates, "");
      const filters = buildFilters(opts);
      const hits = await searchService.search("", opts.resource, {
        mode: "global",
        filters,
        maxResults: 100,
        allowEmptyQuery: true
      });
      return hits.map((h) => hitToPickerItem(h, ""));
    },
    async search(query) {
      if (opts.candidates) return searchCandidates(opts.candidates, query);
      const filters = buildFilters(opts);
      const hits = await searchService.search(query, opts.resource, {
        mode: isRefOrBrowse ? "global" : "perspective",
        filters,
        maxResults: isRefOrBrowse ? 100 : 50,
        allowEmptyQuery: isRefOrBrowse
      });
      hits.sort((a, b) => {
        if (a.isFilteredByOcl && !b.isFilteredByOcl) return 1;
        if (!a.isFilteredByOcl && b.isFilteredByOcl) return -1;
        return 0;
      });
      return hits.map((h) => hitToPickerItem(h, query));
    }
  };
}

const _hoisted_1 = { class: "picker-header" };
const _hoisted_2 = ["placeholder"];
const _hoisted_3 = {
  key: 1,
  class: "picker-title"
};
const _hoisted_4 = {
  key: 0,
  class: "picker-toolbar"
};
const _hoisted_5 = {
  key: 0,
  class: "picker-state"
};
const _hoisted_6 = ["onClick"];
const _hoisted_7 = { class: "picker-group-label" };
const _hoisted_8 = { class: "picker-group-count" };
const _hoisted_9 = ["onClick", "onMouseenter"];
const _hoisted_10 = { class: "picker-item-label" };
const _hoisted_11 = {
  key: 0,
  class: "picker-item-tag"
};
const _hoisted_12 = {
  key: 1,
  class: "picker-item-secondary"
};
const _hoisted_13 = { class: "picker-flat-list" };
const _hoisted_14 = ["onClick", "onMouseenter"];
const _hoisted_15 = { class: "picker-item-main" };
const _hoisted_16 = { class: "picker-item-label" };
const _hoisted_17 = {
  key: 0,
  class: "picker-item-tag"
};
const _hoisted_18 = {
  key: 1,
  class: "picker-item-secondary"
};
const _hoisted_19 = ["innerHTML"];
const _hoisted_20 = {
  key: 1,
  class: "picker-item-breadcrumb"
};
const _hoisted_21 = {
  key: 2,
  class: "picker-item-warning"
};
const _hoisted_22 = {
  key: 1,
  class: "picker-footer"
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "PickerDialog",
  props: {
    visible: { type: Boolean },
    header: { default: "Select" },
    placeholder: { default: "Search..." },
    displayMode: { default: "flat" },
    dataSource: {},
    showSearch: { type: Boolean, default: true },
    showKeyboardHints: { type: Boolean, default: true }
  },
  emits: ["close", "select"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const searchQuery = ref("");
    const allItems = ref([]);
    const isLoading = ref(false);
    const selectedIndex = ref(0);
    const inputRef = ref(null);
    const resultsRef = ref(null);
    let debounceTimer = null;
    onUnmounted(() => {
      if (debounceTimer) clearTimeout(debounceTimer);
    });
    const groups = computed(() => {
      if (props.displayMode !== "grouped") return [];
      const map = /* @__PURE__ */ new Map();
      for (const item of allItems.value) {
        const gk = item.groupKey || "";
        let g = map.get(gk);
        if (!g) {
          g = {
            key: gk,
            label: item.groupLabel || gk,
            icon: item.groupIcon,
            items: [],
            expanded: true
          };
          map.set(gk, g);
        }
        g.items.push(item);
      }
      return Array.from(map.values());
    });
    const selectableItems = computed(() => {
      if (props.displayMode === "flat") return allItems.value;
      const result = [];
      for (const g of groups.value) {
        if (g.expanded) {
          result.push(...g.items);
        }
      }
      return result;
    });
    const minQueryLength = computed(() => props.dataSource.minQueryLength ?? 0);
    async function loadInitial() {
      isLoading.value = true;
      try {
        allItems.value = await props.dataSource.loadInitial();
      } catch (e) {
        console.error("[PickerDialog] loadInitial error:", e);
        allItems.value = [];
      } finally {
        isLoading.value = false;
      }
    }
    function onSearchInput() {
      if (debounceTimer) clearTimeout(debounceTimer);
      const query = searchQuery.value.trim();
      if (query.length < minQueryLength.value) {
        loadInitial();
        return;
      }
      debounceTimer = setTimeout(async () => {
        isLoading.value = true;
        selectedIndex.value = 0;
        try {
          allItems.value = await props.dataSource.search(query);
        } catch (e) {
          console.error("[PickerDialog] search error:", e);
          allItems.value = [];
        } finally {
          isLoading.value = false;
        }
      }, 150);
    }
    function handleKeydown(event) {
      const items = selectableItems.value;
      switch (event.key) {
        case "ArrowDown":
          event.preventDefault();
          if (items.length > 0) {
            selectedIndex.value = Math.min(selectedIndex.value + 1, items.length - 1);
            scrollToSelected();
          }
          break;
        case "ArrowUp":
          event.preventDefault();
          if (items.length > 0) {
            selectedIndex.value = Math.max(selectedIndex.value - 1, 0);
            scrollToSelected();
          }
          break;
        case "Enter":
          event.preventDefault();
          if (items.length > 0 && selectedIndex.value < items.length) {
            const item = items[selectedIndex.value];
            if (!item.disabled) selectItem(item);
          }
          break;
        case "Escape":
          event.preventDefault();
          close();
          break;
      }
    }
    function scrollToSelected() {
      nextTick(() => {
        const el = resultsRef.value?.querySelector(".picker-item.selected");
        el?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
    }
    function selectItem(item) {
      if (item.disabled) return;
      emit("select", item);
      close();
    }
    function close() {
      searchQuery.value = "";
      allItems.value = [];
      selectedIndex.value = 0;
      emit("close");
    }
    function toggleGroup(group) {
      group.expanded = !group.expanded;
      selectedIndex.value = Math.min(selectedIndex.value, selectableItems.value.length - 1);
    }
    function flatIndex(item) {
      return selectableItems.value.indexOf(item);
    }
    watch(() => props.visible, async (visible) => {
      if (visible) {
        await loadInitial();
        nextTick(() => inputRef.value?.focus());
      } else {
        searchQuery.value = "";
        allItems.value = [];
        selectedIndex.value = 0;
      }
    }, { immediate: true });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(Teleport, { to: "body" }, [
        __props.visible ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "picker-overlay",
          onClick: withModifiers(close, ["self"])
        }, [
          createElementVNode(
            "div",
            {
              class: "picker-dialog",
              onKeydown: handleKeydown
            },
            [
              createCommentVNode(" Header "),
              createElementVNode("div", _hoisted_1, [
                __props.showSearch ? (openBlock(), createElementBlock(
                  Fragment,
                  { key: 0 },
                  [
                    _cache[1] || (_cache[1] = createElementVNode(
                      "i",
                      { class: "pi pi-search picker-search-icon" },
                      null,
                      -1
                      /* CACHED */
                    )),
                    withDirectives(createElementVNode("input", {
                      ref_key: "inputRef",
                      ref: inputRef,
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(searchQuery) ? searchQuery.value = $event : null),
                      type: "text",
                      class: "picker-input",
                      placeholder: __props.placeholder,
                      onInput: onSearchInput
                    }, null, 40, _hoisted_2), [
                      [vModelText, unref(searchQuery)]
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : (openBlock(), createElementBlock(
                  "span",
                  _hoisted_3,
                  toDisplayString(__props.header),
                  1
                  /* TEXT */
                )),
                createElementVNode("button", {
                  class: "picker-close-btn",
                  onClick: close,
                  title: "Close (Escape)"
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
              createCommentVNode(" Toolbar slot "),
              _ctx.$slots.toolbar ? (openBlock(), createElementBlock("div", _hoisted_4, [
                renderSlot(_ctx.$slots, "toolbar", {}, void 0, true)
              ])) : createCommentVNode("v-if", true),
              createCommentVNode(" Results "),
              createElementVNode(
                "div",
                {
                  ref_key: "resultsRef",
                  ref: resultsRef,
                  class: "picker-results"
                },
                [
                  createCommentVNode(" Loading "),
                  unref(isLoading) ? (openBlock(), createElementBlock("div", _hoisted_5, [..._cache[3] || (_cache[3] = [
                    createElementVNode(
                      "i",
                      { class: "pi pi-spin pi-spinner" },
                      null,
                      -1
                      /* CACHED */
                    ),
                    createElementVNode(
                      "span",
                      null,
                      "Searching...",
                      -1
                      /* CACHED */
                    )
                  ])])) : unref(selectableItems).length === 0 ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 1 },
                    [
                      createCommentVNode(" Empty "),
                      _cache[4] || (_cache[4] = createElementVNode(
                        "div",
                        { class: "picker-state" },
                        [
                          createElementVNode("i", { class: "pi pi-inbox" }),
                          createElementVNode("span", null, "No results")
                        ],
                        -1
                        /* CACHED */
                      ))
                    ],
                    2112
                    /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
                  )) : __props.displayMode === "grouped" ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 2 },
                    [
                      createCommentVNode(" Grouped mode "),
                      (openBlock(true), createElementBlock(
                        Fragment,
                        null,
                        renderList(unref(groups), (group) => {
                          return openBlock(), createElementBlock("div", {
                            key: group.key,
                            class: "picker-group"
                          }, [
                            createElementVNode("div", {
                              class: "picker-group-header",
                              onClick: ($event) => toggleGroup(group)
                            }, [
                              createElementVNode(
                                "i",
                                {
                                  class: normalizeClass([group.expanded ? "pi pi-chevron-down" : "pi pi-chevron-right", "picker-group-toggle"])
                                },
                                null,
                                2
                                /* CLASS */
                              ),
                              group.icon ? (openBlock(), createElementBlock(
                                "i",
                                {
                                  key: 0,
                                  class: normalizeClass([group.icon, "picker-group-icon"])
                                },
                                null,
                                2
                                /* CLASS */
                              )) : createCommentVNode("v-if", true),
                              createElementVNode(
                                "span",
                                _hoisted_7,
                                toDisplayString(group.label),
                                1
                                /* TEXT */
                              ),
                              createElementVNode(
                                "span",
                                _hoisted_8,
                                toDisplayString(group.items.length),
                                1
                                /* TEXT */
                              )
                            ], 8, _hoisted_6),
                            group.expanded ? (openBlock(true), createElementBlock(
                              Fragment,
                              { key: 0 },
                              renderList(group.items, (item) => {
                                return openBlock(), createElementBlock("div", {
                                  key: item.key,
                                  class: normalizeClass(["picker-item", {
                                    selected: unref(selectedIndex) === flatIndex(item),
                                    disabled: item.disabled,
                                    italic: item.styleHints?.italic
                                  }]),
                                  onClick: ($event) => selectItem(item),
                                  onMouseenter: ($event) => selectedIndex.value = flatIndex(item)
                                }, [
                                  renderSlot(_ctx.$slots, "item", { item }, () => [
                                    createElementVNode(
                                      "i",
                                      {
                                        class: normalizeClass([item.icon, "picker-item-icon"])
                                      },
                                      null,
                                      2
                                      /* CLASS */
                                    ),
                                    createElementVNode(
                                      "span",
                                      _hoisted_10,
                                      toDisplayString(item.label),
                                      1
                                      /* TEXT */
                                    ),
                                    item.styleHints?.tag ? (openBlock(), createElementBlock(
                                      "span",
                                      _hoisted_11,
                                      toDisplayString(item.styleHints.tag),
                                      1
                                      /* TEXT */
                                    )) : createCommentVNode("v-if", true),
                                    item.secondaryLabel ? (openBlock(), createElementBlock(
                                      "span",
                                      _hoisted_12,
                                      toDisplayString(item.secondaryLabel),
                                      1
                                      /* TEXT */
                                    )) : createCommentVNode("v-if", true)
                                  ], true)
                                ], 42, _hoisted_9);
                              }),
                              128
                              /* KEYED_FRAGMENT */
                            )) : createCommentVNode("v-if", true)
                          ]);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ],
                    64
                    /* STABLE_FRAGMENT */
                  )) : (openBlock(), createElementBlock(
                    Fragment,
                    { key: 3 },
                    [
                      createCommentVNode(" Flat mode "),
                      createElementVNode("div", _hoisted_13, [
                        (openBlock(true), createElementBlock(
                          Fragment,
                          null,
                          renderList(unref(allItems), (item, index) => {
                            return openBlock(), createElementBlock("div", {
                              key: item.key,
                              class: normalizeClass(["picker-item", {
                                selected: unref(selectedIndex) === index,
                                disabled: item.disabled,
                                italic: item.styleHints?.italic
                              }]),
                              onClick: ($event) => selectItem(item),
                              onMouseenter: ($event) => selectedIndex.value = index
                            }, [
                              renderSlot(_ctx.$slots, "item", { item }, () => [
                                createElementVNode("div", _hoisted_15, [
                                  createElementVNode(
                                    "i",
                                    {
                                      class: normalizeClass([item.icon, "picker-item-icon"])
                                    },
                                    null,
                                    2
                                    /* CLASS */
                                  ),
                                  createElementVNode(
                                    "span",
                                    _hoisted_16,
                                    toDisplayString(item.label),
                                    1
                                    /* TEXT */
                                  ),
                                  item.styleHints?.tag ? (openBlock(), createElementBlock(
                                    "span",
                                    _hoisted_17,
                                    toDisplayString(item.styleHints.tag),
                                    1
                                    /* TEXT */
                                  )) : createCommentVNode("v-if", true),
                                  item.secondaryLabel ? (openBlock(), createElementBlock(
                                    "span",
                                    _hoisted_18,
                                    toDisplayString(item.secondaryLabel),
                                    1
                                    /* TEXT */
                                  )) : createCommentVNode("v-if", true)
                                ]),
                                item.snippetHtml ? (openBlock(), createElementBlock("div", {
                                  key: 0,
                                  class: "picker-item-snippet",
                                  innerHTML: item.snippetHtml
                                }, null, 8, _hoisted_19)) : createCommentVNode("v-if", true),
                                item.breadcrumb ? (openBlock(), createElementBlock("div", _hoisted_20, [
                                  _cache[5] || (_cache[5] = createElementVNode(
                                    "i",
                                    { class: "pi pi-sitemap" },
                                    null,
                                    -1
                                    /* CACHED */
                                  )),
                                  createTextVNode(
                                    " " + toDisplayString(item.breadcrumb),
                                    1
                                    /* TEXT */
                                  )
                                ])) : createCommentVNode("v-if", true),
                                item.disabled && item.disabledReason ? (openBlock(), createElementBlock("div", _hoisted_21, [
                                  _cache[6] || (_cache[6] = createElementVNode(
                                    "i",
                                    { class: "pi pi-exclamation-triangle" },
                                    null,
                                    -1
                                    /* CACHED */
                                  )),
                                  createTextVNode(
                                    " " + toDisplayString(item.disabledReason),
                                    1
                                    /* TEXT */
                                  )
                                ])) : createCommentVNode("v-if", true)
                              ], true)
                            ], 42, _hoisted_14);
                          }),
                          128
                          /* KEYED_FRAGMENT */
                        ))
                      ])
                    ],
                    64
                    /* STABLE_FRAGMENT */
                  ))
                ],
                512
                /* NEED_PATCH */
              ),
              createCommentVNode(" Footer "),
              __props.showKeyboardHints ? (openBlock(), createElementBlock("div", _hoisted_22, [..._cache[7] || (_cache[7] = [
                createElementVNode(
                  "span",
                  { class: "picker-hint" },
                  [
                    createElementVNode("kbd", null, "↑↓"),
                    createTextVNode(" Navigate")
                  ],
                  -1
                  /* CACHED */
                ),
                createElementVNode(
                  "span",
                  { class: "picker-hint" },
                  [
                    createElementVNode("kbd", null, "Enter"),
                    createTextVNode(" Select")
                  ],
                  -1
                  /* CACHED */
                ),
                createElementVNode(
                  "span",
                  { class: "picker-hint" },
                  [
                    createElementVNode("kbd", null, "Esc"),
                    createTextVNode(" Close")
                  ],
                  -1
                  /* CACHED */
                )
              ])])) : createCommentVNode("v-if", true)
            ],
            32
            /* NEED_HYDRATION */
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

const PickerDialog = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-825d6cb7"]]);

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "SearchDialog",
  props: {
    visible: { type: Boolean },
    resource: {},
    referenceOptions: {},
    availableClasses: {},
    problemsService: {},
    browseMode: { type: Boolean },
    candidates: {}
  },
  emits: ["close", "select", "navigate"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isReferenceMode = computed(() => !!props.referenceOptions);
    const placeholder = computed(() => {
      if (isReferenceMode.value) {
        return `Search ${props.referenceOptions?.reference.getName()}...`;
      }
      return "Search instances...";
    });
    const dataSource = computed(
      () => createSearchDataSource({
        resource: props.resource,
        referenceOptions: props.referenceOptions,
        problemsService: props.problemsService,
        browseMode: props.browseMode,
        candidates: props.candidates
      })
    );
    function onSelect(item) {
      const hit = item.payload;
      if (hit.isFilteredByOcl) return;
      emit("select", hit);
      if (!isReferenceMode.value) {
        emit("navigate", hit.object);
      }
    }
    function onClose() {
      emit("close");
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(PickerDialog, {
        visible: __props.visible,
        header: "Search",
        placeholder: unref(placeholder),
        "display-mode": "flat",
        "data-source": unref(dataSource),
        "show-search": true,
        "show-keyboard-hints": true,
        onClose,
        onSelect
      }, null, 8, ["visible", "placeholder", "data-source"]);
    };
  }
});

async function activate(context) {
  context.services.register("ui.search.components", { SearchDialog: _sfc_main, PickerDialog });
}
async function deactivate(context) {
  context.services.unregister("ui.search.components");
}

export { PickerDialog, _sfc_main as SearchDialog, activate, applyOclFilter, buildBreadcrumb, createSearchDataSource, createSnippet, deactivate, getObjectLabel, search, setViewsService, useSearchService, useSharedSearchService };
//# sourceMappingURL=index.js.map
