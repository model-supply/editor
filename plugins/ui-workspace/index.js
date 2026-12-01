const { defineComponent, openBlock, createElementBlock, createCommentVNode, unref, createElementVNode, toDisplayString, createVNode, Fragment, isRef, withCtx, withModifiers, normalizeClass } = __tsm__.require('vue');
const { computed, shallowRef, ref } = __tsm__.require('vue');
const { Button, Tree, ContextMenu } = __tsm__.require('primevue');
import { getFileState, StorageFactory, RepositoryState } from 'storage-core';

const workspaceCommandsEcore = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ecore:EPackage xmi:version=\"2.0\" xmlns:xmi=\"http://www.omg.org/XMI\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:ecore=\"http://www.eclipse.org/emf/2002/Ecore\" name=\"workspacecommands\" nsURI=\"http://gene/commands/workspace/1.0.0\"\n    nsPrefix=\"workspacecommands\">\n\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"WorkspaceCommands\"\n      eSuperTypes=\"command-model.ecore#//CommandInterface\">\n\n    <eOperations name=\"openWorkspace\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"workspace.openWorkspace\"/>\n        <details key=\"label\" value=\"Open Workspace\"/>\n        <details key=\"category\" value=\"FILE\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-folder-open\"/>\n      </eAnnotations>\n    </eOperations>\n\n    <eOperations name=\"saveWorkspace\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"workspace.saveWorkspace\"/>\n        <details key=\"label\" value=\"Save Workspace\"/>\n        <details key=\"category\" value=\"FILE\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-save\"/>\n        <details key=\"when\" value=\"hasWorkspace\"/>\n      </eAnnotations>\n    </eOperations>\n\n    <eOperations name=\"closeWorkspace\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"workspace.closeWorkspace\"/>\n        <details key=\"label\" value=\"Close Workspace\"/>\n        <details key=\"category\" value=\"FILE\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-times\"/>\n        <details key=\"when\" value=\"hasWorkspace\"/>\n      </eAnnotations>\n    </eOperations>\n\n  </eClassifiers>\n</ecore:EPackage>\n";

const FILE_ICONS = {
  // Code files
  "ts": "pi pi-file",
  "js": "pi pi-file",
  "vue": "pi pi-file",
  "tsx": "pi pi-file",
  "jsx": "pi pi-file",
  "json": "pi pi-file",
  "html": "pi pi-file",
  "css": "pi pi-file",
  "scss": "pi pi-file",
  // EMF files
  "ecore": "pi pi-sitemap",
  "xmi": "pi pi-database",
  "genconfig": "pi pi-cog",
  // Documents
  "md": "pi pi-file",
  "txt": "pi pi-file",
  "pdf": "pi pi-file-pdf",
  // Default
  "default": "pi pi-file"
};
function getFileIcon(filename) {
  const ext = filename.split(".").pop()?.toLowerCase() || "";
  return FILE_ICONS[ext] || FILE_ICONS["default"];
}
function getFileStateClass(state) {
  const stateValue = typeof state === "number" ? state : state;
  switch (stateValue) {
    case getFileState("NEW"):
      return "file-state-new";
    case getFileState("MODIFIED"):
      return "file-state-modified";
    case getFileState("DELETED"):
      return "file-state-deleted";
    default:
      return "";
  }
}
function entryToTreeNode(entry, repository, expandedFolders) {
  const isFolder = "children" in entry;
  if (isFolder) {
    const folder = entry;
    const isExpanded = expandedFolders.has(folder.path);
    return {
      key: `${repository.uri}:${folder.path}`,
      label: folder.name || "/",
      icon: isExpanded ? "pi pi-folder-open" : "pi pi-folder",
      data: {
        type: "folder",
        entry: folder,
        repository
      },
      children: folder.children.map(
        (child) => entryToTreeNode(child, repository, expandedFolders)
      ),
      leaf: false
    };
  } else {
    const file = entry;
    return {
      key: `${repository.uri}:${file.path}`,
      label: file.name,
      icon: getFileIcon(file.name),
      data: {
        type: "file",
        entry: file,
        repository
      },
      leaf: true,
      styleClass: getFileStateClass(file.state)
    };
  }
}
function repositoryToTreeNode(repository, expandedFolders) {
  const children = [];
  if (repository.root) {
    for (const child of repository.root.children) {
      children.push(entryToTreeNode(child, repository, expandedFolders));
    }
  }
  let icon = "pi pi-database";
  if ("provider" in repository) {
    icon = "pi pi-github";
  } else if ("databaseName" in repository) {
    icon = "pi pi-desktop";
  }
  return {
    key: repository.uri,
    label: repository.name,
    icon,
    data: {
      type: "repository",
      entry: repository,
      repository
    },
    children,
    leaf: false
  };
}
function useFileTree(repositories, expandedFolders, updateTrigger) {
  const treeNodes = computed(() => {
    updateTrigger.value;
    return repositories.value.map(
      (repo) => repositoryToTreeNode(repo, expandedFolders.value)
    );
  });
  function findNodeByKey(key) {
    function search(nodes) {
      for (const node of nodes) {
        if (node.key === key) return node;
        if (node.children) {
          const found = search(node.children);
          if (found) return found;
        }
      }
      return null;
    }
    return search(treeNodes.value);
  }
  const expandedKeys = computed(() => {
    updateTrigger.value;
    const keys = {};
    for (const repo of repositories.value) {
      keys[repo.uri] = true;
    }
    for (const path of expandedFolders.value) {
      for (const repo of repositories.value) {
        keys[`${repo.uri}:${path}`] = true;
      }
    }
    return keys;
  });
  return {
    treeNodes,
    expandedKeys,
    findNodeByKey
  };
}

let _storageRegistry = null;
function setStorageRegistry(registry) {
  _storageRegistry = registry;
}
const WORKSPACE_STORAGE_KEY = "gene-workspace-config";
function useWorkspace() {
  const factory = StorageFactory.eINSTANCE;
  const registry = _storageRegistry;
  const workspace = shallowRef(factory.createWorkspace());
  const selectedEntry = ref(null);
  const expandedFolders = ref(/* @__PURE__ */ new Set());
  const loading = ref(false);
  const error = ref(null);
  const initialized = ref(false);
  const updateTrigger = ref(0);
  function saveWorkspaceConfig() {
    const config = {
      name: workspace.value.name || "Default Workspace",
      repositories: workspace.value.repositories.map((repo) => {
        if ("databaseName" in repo) {
          const localRepo = repo;
          return {
            type: "local",
            name: repo.name,
            uri: repo.uri,
            databaseName: localRepo.databaseName
          };
        } else {
          const gitRepo = repo;
          return {
            type: "git",
            name: repo.name,
            uri: repo.uri,
            provider: gitRepo.provider,
            owner: gitRepo.owner,
            repo: gitRepo.repo,
            branch: gitRepo.branch
          };
        }
      })
    };
    localStorage.setItem(WORKSPACE_STORAGE_KEY, JSON.stringify(config));
  }
  async function loadWorkspaceConfig() {
    const stored = localStorage.getItem(WORKSPACE_STORAGE_KEY);
    if (!stored) return;
    try {
      const config = JSON.parse(stored);
      workspace.value.name = config.name;
      for (const repoConfig of config.repositories) {
        let repo;
        if (repoConfig.type === "local") {
          const localRepo = factory.createLocalRepository();
          localRepo.name = repoConfig.name;
          localRepo.uri = repoConfig.uri;
          localRepo.databaseName = repoConfig.databaseName || "";
          repo = localRepo;
        } else {
          const gitRepo = factory.createGitRepository();
          gitRepo.name = repoConfig.name;
          gitRepo.uri = repoConfig.uri;
          gitRepo.provider = repoConfig.provider || "github";
          gitRepo.owner = repoConfig.owner || "";
          gitRepo.repo = repoConfig.repo || "";
          gitRepo.branch = repoConfig.branch || "main";
          repo = gitRepo;
        }
        workspace.value.repositories.push(repo);
        try {
          await connectRepository(repo);
        } catch (e) {
          console.warn(`Failed to connect to ${repo.name}:`, e);
        }
      }
      if (workspace.value.repositories.length > 0) {
        workspace.value.activeRepository = workspace.value.repositories[0];
      }
      triggerUpdate();
    } catch (e) {
      console.error("Failed to load workspace config:", e);
    }
  }
  async function initialize() {
    if (initialized.value) return;
    initialized.value = true;
    loading.value = true;
    try {
      await loadWorkspaceConfig();
    } finally {
      loading.value = false;
    }
  }
  function triggerUpdate() {
    updateTrigger.value++;
  }
  const repositories = computed(() => {
    updateTrigger.value;
    return workspace.value.repositories || [];
  });
  const activeRepository = computed(() => {
    updateTrigger.value;
    return workspace.value.activeRepository;
  });
  function initWorkspace(name) {
    const ws = factory.createWorkspace();
    ws.name = name;
    workspace.value = ws;
    triggerUpdate();
  }
  async function addRepository(repository) {
    workspace.value.repositories.push(repository);
    if (!workspace.value.activeRepository) {
      workspace.value.activeRepository = repository;
    }
    saveWorkspaceConfig();
    triggerUpdate();
  }
  async function removeRepository(repository) {
    const adapter = registry.getAdapterFor(repository);
    if (adapter && repository.state === RepositoryState.CONNECTED) {
      await adapter.disconnect(repository);
    }
    const index = workspace.value.repositories.indexOf(repository);
    if (index >= 0) {
      workspace.value.repositories.splice(index, 1);
    }
    if (workspace.value.activeRepository === repository) {
      workspace.value.activeRepository = workspace.value.repositories[0] || void 0;
    }
    saveWorkspaceConfig();
    triggerUpdate();
  }
  async function connectRepository(repository, options) {
    const adapter = registry.getAdapterFor(repository);
    if (!adapter) {
      throw new Error(`No adapter found for repository: ${repository.uri}`);
    }
    loading.value = true;
    error.value = null;
    try {
      await adapter.connect(repository, options);
      triggerUpdate();
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Connection failed";
      throw e;
    } finally {
      loading.value = false;
    }
  }
  async function disconnectRepository(repository) {
    const adapter = registry.getAdapterFor(repository);
    if (adapter) {
      await adapter.disconnect(repository);
      triggerUpdate();
    }
  }
  function setActiveRepository(repository) {
    workspace.value.activeRepository = repository;
    triggerUpdate();
  }
  function selectEntry(entry) {
    selectedEntry.value = entry;
  }
  function toggleFolder(folder) {
    const path = folder.path;
    if (expandedFolders.value.has(path)) {
      expandedFolders.value.delete(path);
    } else {
      expandedFolders.value.add(path);
    }
    triggerUpdate();
  }
  function expandFolder(folder) {
    expandedFolders.value.add(folder.path);
    triggerUpdate();
  }
  function collapseFolder(folder) {
    expandedFolders.value.delete(folder.path);
    triggerUpdate();
  }
  function isFolderExpanded(folder) {
    return expandedFolders.value.has(folder.path);
  }
  async function loadFile(repository, file) {
    const adapter = registry.getAdapterFor(repository);
    if (!adapter) {
      throw new Error(`No adapter found for repository: ${repository.uri}`);
    }
    loading.value = true;
    try {
      const content = await adapter.read(repository, file);
      triggerUpdate();
      return content;
    } finally {
      loading.value = false;
    }
  }
  async function saveFile(repository, file, content) {
    const adapter = registry.getAdapterFor(repository);
    if (!adapter) {
      throw new Error(`No adapter found for repository: ${repository.uri}`);
    }
    loading.value = true;
    try {
      await adapter.write(repository, file, content);
      triggerUpdate();
    } finally {
      loading.value = false;
    }
  }
  async function createFile(repository, parent, name, content = "") {
    const adapter = registry.getAdapterFor(repository);
    if (!adapter) {
      throw new Error(`No adapter found for repository: ${repository.uri}`);
    }
    loading.value = true;
    try {
      const file = await adapter.createFile(repository, parent, name, content);
      triggerUpdate();
      return file;
    } finally {
      loading.value = false;
    }
  }
  async function createFolder(repository, parent, name) {
    const adapter = registry.getAdapterFor(repository);
    if (!adapter) {
      throw new Error(`No adapter found for repository: ${repository.uri}`);
    }
    loading.value = true;
    try {
      const folder = await adapter.createFolder(repository, parent, name);
      expandFolder(folder);
      triggerUpdate();
      return folder;
    } finally {
      loading.value = false;
    }
  }
  async function deleteEntry(repository, entry) {
    const adapter = registry.getAdapterFor(repository);
    if (!adapter) {
      throw new Error(`No adapter found for repository: ${repository.uri}`);
    }
    loading.value = true;
    try {
      await adapter.delete(repository, entry);
      if (selectedEntry.value === entry) {
        selectedEntry.value = null;
      }
      triggerUpdate();
    } finally {
      loading.value = false;
    }
  }
  async function syncRepository(repository) {
    const adapter = registry.getAdapterFor(repository);
    if (!adapter) {
      throw new Error(`No adapter found for repository: ${repository.uri}`);
    }
    loading.value = true;
    try {
      const result = await adapter.sync(repository);
      triggerUpdate();
      return result;
    } finally {
      loading.value = false;
    }
  }
  async function addLocalRepository(name) {
    const repo = factory.createLocalRepository();
    repo.name = name;
    repo.uri = `indexeddb://${name}`;
    repo.databaseName = `gene-repo-${name.toLowerCase().replace(/\s+/g, "-")}`;
    await addRepository(repo);
    await connectRepository(repo);
    return repo;
  }
  async function addGitRepository(name, provider, owner, repoName, token, branch) {
    const repo = factory.createGitRepository();
    repo.name = name;
    repo.uri = `git://${provider}/${owner}/${repoName}`;
    repo.provider = provider;
    repo.owner = owner;
    repo.repo = repoName;
    if (branch) repo.branch = branch;
    await addRepository(repo);
    await connectRepository(repo, token ? { token } : void 0);
    return repo;
  }
  async function readFile(repository, file) {
    return loadFile(repository, file);
  }
  return {
    // State
    workspace,
    repositories,
    activeRepository,
    selectedEntry,
    expandedFolders,
    loading,
    error,
    updateTrigger,
    // Workspace management
    initialize,
    initWorkspace,
    addRepository,
    removeRepository,
    setActiveRepository,
    addLocalRepository,
    addGitRepository,
    // Repository connection
    connectRepository,
    disconnectRepository,
    syncRepository,
    // Selection
    selectEntry,
    // Folder navigation
    toggleFolder,
    expandFolder,
    collapseFolder,
    isFolderExpanded,
    // File operations
    loadFile,
    saveFile,
    readFile,
    createFile,
    createFolder,
    deleteEntry,
    // Utils
    triggerUpdate
  };
}
let sharedWorkspace = null;
let initPromise = null;
function useSharedWorkspace() {
  if (!sharedWorkspace) {
    sharedWorkspace = useWorkspace();
    initPromise = sharedWorkspace.initialize();
  }
  return sharedWorkspace;
}
async function waitForWorkspaceInit() {
  if (initPromise) {
    await initPromise;
  }
}

const _hoisted_1 = { class: "workspace-explorer" };
const _hoisted_2 = {
  key: 0,
  class: "loading-indicator"
};
const _hoisted_3 = {
  key: 1,
  class: "error-message"
};
const _hoisted_4 = {
  key: 2,
  class: "empty-state"
};
const _hoisted_5 = ["onContextmenu"];
const _hoisted_6 = { class: "node-label" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "WorkspaceExplorer",
  emits: ["file-select", "file-open", "edit-instance", "add-repository"],
  setup(__props, { emit: __emit }) {
    const workspace = useSharedWorkspace();
    const { treeNodes, expandedKeys } = useFileTree(
      workspace.repositories,
      workspace.expandedFolders,
      workspace.updateTrigger
    );
    const selectedKey = ref(null);
    const contextMenuRef = ref(null);
    const contextMenuTarget = ref(null);
    const fileInputRef = ref(null);
    const uploadTarget = ref(null);
    const contextMenuItems = computed(() => {
      const target = contextMenuTarget.value;
      if (!target) return [];
      const items = [];
      switch (target.data.type) {
        case "repository":
          items.push(
            {
              label: "New File",
              icon: "pi pi-file-plus",
              command: () => handleNewFile(target)
            },
            {
              label: "New Folder",
              icon: "pi pi-folder-plus",
              command: () => handleNewFolder(target)
            },
            {
              label: "Upload Files",
              icon: "pi pi-upload",
              command: () => handleUpload(target)
            },
            { separator: true },
            {
              label: "Edit",
              icon: "pi pi-pencil",
              command: () => handleEditInstance(target)
            },
            {
              label: "Refresh",
              icon: "pi pi-refresh",
              command: () => handleRefresh(target)
            },
            {
              label: "Disconnect",
              icon: "pi pi-power-off",
              command: () => handleDisconnect(target)
            }
          );
          if ("provider" in target.data.entry) {
            items.splice(3, 0, {
              label: "Sync",
              icon: "pi pi-sync",
              command: () => handleSync(target)
            });
          }
          break;
        case "folder":
          items.push(
            {
              label: "New File",
              icon: "pi pi-file-plus",
              command: () => handleNewFile(target)
            },
            {
              label: "New Folder",
              icon: "pi pi-folder-plus",
              command: () => handleNewFolder(target)
            },
            {
              label: "Upload Files",
              icon: "pi pi-upload",
              command: () => handleUpload(target)
            },
            { separator: true },
            {
              label: "Delete",
              icon: "pi pi-trash",
              command: () => handleDelete(target)
            }
          );
          break;
        case "file":
          items.push(
            {
              label: "Open",
              icon: "pi pi-external-link",
              command: () => handleOpen(target)
            },
            { separator: true },
            {
              label: "Delete",
              icon: "pi pi-trash",
              command: () => handleDelete(target)
            }
          );
          break;
      }
      return items;
    });
    function handleNodeSelect(node) {
      selectedKey.value = node.key;
      workspace.selectEntry(node.data.entry);
      if (node.data.type === "file") {
        emit("file-select", {
          file: node.data.entry,
          repository: node.data.repository
        });
      }
    }
    function handleNodeExpand(node) {
      if (node.data.type === "folder") {
        workspace.expandFolder(node.data.entry);
      }
    }
    function handleNodeCollapse(node) {
      if (node.data.type === "folder") {
        workspace.collapseFolder(node.data.entry);
      }
    }
    function handleNodeContextMenu(event, node) {
      contextMenuTarget.value = node;
      contextMenuRef.value?.show(event);
    }
    async function handleNewFile(node) {
      const name = prompt("Enter file name:");
      if (!name) return;
      const repo = node.data.repository;
      const parent = node.data.type === "repository" ? repo.root : node.data.entry;
      await workspace.createFile(repo, parent, name);
    }
    async function handleNewFolder(node) {
      const name = prompt("Enter folder name:");
      if (!name) return;
      const repo = node.data.repository;
      const parent = node.data.type === "repository" ? repo.root : node.data.entry;
      await workspace.createFolder(repo, parent, name);
    }
    async function handleDelete(node) {
      const entry = node.data.entry;
      const confirmed = confirm(`Delete "${entry.name}"?`);
      if (!confirmed) return;
      await workspace.deleteEntry(node.data.repository, entry);
    }
    function handleOpen(node) {
      emit("file-open", {
        file: node.data.entry,
        repository: node.data.repository
      });
    }
    async function handleRefresh(node) {
      const repo = node.data.repository;
      await workspace.disconnectRepository(repo);
      await workspace.connectRepository(repo);
    }
    async function handleDisconnect(node) {
      const repo = node.data.repository;
      await workspace.disconnectRepository(repo);
    }
    async function handleSync(node) {
      const repo = node.data.repository;
      await workspace.syncRepository(repo);
    }
    function handleUpload(node) {
      uploadTarget.value = node;
      fileInputRef.value?.click();
    }
    async function handleFileInputChange(event) {
      const input = event.target;
      const files = input.files;
      if (!files || files.length === 0 || !uploadTarget.value) return;
      const node = uploadTarget.value;
      const repo = node.data.repository;
      const parent = node.data.type === "repository" ? repo.root : node.data.entry;
      for (const file of files) {
        const content = await readFileAsText(file);
        await workspace.createFile(repo, parent, file.name, content);
      }
      input.value = "";
      uploadTarget.value = null;
    }
    function readFileAsText(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);
        reader.readAsText(file);
      });
    }
    function getStatusIcon(repo) {
      switch (repo.state) {
        case RepositoryState.CONNECTED:
          return "pi pi-check-circle text-green-500";
        case RepositoryState.CONNECTING:
        case RepositoryState.SYNCING:
          return "pi pi-spin pi-spinner";
        case RepositoryState.ERROR:
          return "pi pi-exclamation-circle text-red-500";
        default:
          return "pi pi-circle text-gray-400";
      }
    }
    const emit = __emit;
    function handleEditInstance(node) {
      const entry = node.data.entry;
      emit("edit-instance", entry);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createCommentVNode(" Loading indicator "),
        unref(workspace).loading.value ? (openBlock(), createElementBlock("div", _hoisted_2, [..._cache[2] || (_cache[2] = [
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
            "Loading...",
            -1
            /* CACHED */
          )
        ])])) : createCommentVNode("v-if", true),
        createCommentVNode(" Error message "),
        unref(workspace).error.value ? (openBlock(), createElementBlock("div", _hoisted_3, [
          _cache[3] || (_cache[3] = createElementVNode(
            "i",
            { class: "pi pi-exclamation-triangle" },
            null,
            -1
            /* CACHED */
          )),
          createElementVNode(
            "span",
            null,
            toDisplayString(unref(workspace).error.value),
            1
            /* TEXT */
          )
        ])) : createCommentVNode("v-if", true),
        createCommentVNode(" Empty state "),
        unref(treeNodes).length === 0 ? (openBlock(), createElementBlock("div", _hoisted_4, [
          _cache[4] || (_cache[4] = createElementVNode(
            "i",
            { class: "pi pi-folder-open" },
            null,
            -1
            /* CACHED */
          )),
          _cache[5] || (_cache[5] = createElementVNode(
            "p",
            null,
            "No repositories",
            -1
            /* CACHED */
          )),
          createVNode(unref(Button), {
            label: "Add Repository",
            icon: "pi pi-plus",
            size: "small",
            onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("add-repository"))
          })
        ])) : (openBlock(), createElementBlock(
          Fragment,
          { key: 3 },
          [
            createCommentVNode(" File Tree "),
            createVNode(unref(Tree), {
              value: unref(treeNodes),
              expandedKeys: unref(expandedKeys),
              selectionMode: "single",
              selectionKeys: unref(selectedKey),
              "onUpdate:selectionKeys": _cache[1] || (_cache[1] = ($event) => isRef(selectedKey) ? selectedKey.value = $event : null),
              onNodeSelect: handleNodeSelect,
              onNodeExpand: handleNodeExpand,
              onNodeCollapse: handleNodeCollapse,
              class: "file-tree"
            }, {
              default: withCtx(({ node }) => [
                createElementVNode("div", {
                  class: "tree-node-content",
                  onContextmenu: withModifiers(($event) => handleNodeContextMenu($event, node), ["prevent"])
                }, [
                  createElementVNode(
                    "span",
                    _hoisted_6,
                    toDisplayString(node.label),
                    1
                    /* TEXT */
                  ),
                  node.data.type === "repository" ? (openBlock(), createElementBlock(
                    "i",
                    {
                      key: 0,
                      class: normalizeClass([getStatusIcon(node.data.entry), "status-icon"])
                    },
                    null,
                    2
                    /* CLASS */
                  )) : createCommentVNode("v-if", true)
                ], 40, _hoisted_5)
              ]),
              _: 1
              /* STABLE */
            }, 8, ["value", "expandedKeys", "selectionKeys"])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )),
        createCommentVNode(" Context Menu "),
        createVNode(unref(ContextMenu), {
          ref_key: "contextMenuRef",
          ref: contextMenuRef,
          model: unref(contextMenuItems)
        }, null, 8, ["model"]),
        createCommentVNode(" Hidden file input for uploads "),
        createElementVNode(
          "input",
          {
            ref_key: "fileInputRef",
            ref: fileInputRef,
            type: "file",
            multiple: "",
            style: { "display": "none" },
            onChange: handleFileInputChange
          },
          null,
          544
          /* NEED_HYDRATION, NEED_PATCH */
        )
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

const WorkspaceExplorer = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-85aa6297"]]);

async function activate(context) {
  context.log.info("Activating UI Workspace module...");
  const storageRegistry = context.services.getRequired("storage.registry");
  setStorageRegistry(storageRegistry);
  context.services.register("ui.workspace.components", {
    WorkspaceExplorer
  });
  context.services.register("ui.workspace.composables", {
    useWorkspace,
    useSharedWorkspace,
    waitForWorkspaceInit,
    useFileTree
  });
  const commandRegistry = context.services.get("gene.command.registry");
  const keybindingSvc = context.services.get("gene.keybindings");
  if (commandRegistry) {
    const cmds = commandRegistry.registerCommandsFromEcore(workspaceCommandsEcore, "ui-workspace");
    if (keybindingSvc) keybindingSvc.registerFromCommands(cmds);
    context.log.info("Workspace commands registered");
  }
  context.log.info("UI Workspace module activated");
}
async function deactivate(context) {
  context.log.info("Deactivating UI Workspace module...");
  context.services.unregister("ui.workspace.components");
  context.services.unregister("ui.workspace.composables");
  context.log.info("UI Workspace module deactivated");
}

export { WorkspaceExplorer, activate, deactivate, setStorageRegistry, useFileTree, useSharedWorkspace, useWorkspace, waitForWorkspaceInit };
//# sourceMappingURL=index.js.map
