import { BaseStorageAdapter, RepositoryState, GitProvider, StorageFactory, getFileState } from 'storage-core';

class GitHubApi {
  owner;
  repo;
  token;
  baseUrl;
  constructor(owner, repo, options = {}) {
    this.owner = owner;
    this.repo = repo;
    this.token = options.token;
    this.baseUrl = options.baseUrl || "https://api.github.com";
  }
  /**
   * Set authentication token
   */
  setToken(token) {
    this.token = token;
  }
  /**
   * Make authenticated API request
   */
  async request(method, path, body) {
    const url = `${this.baseUrl}${path}`;
    const headers = {
      "Accept": "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28"
    };
    if (this.token) {
      headers["Authorization"] = `Bearer ${this.token}`;
    }
    if (body) {
      headers["Content-Type"] = "application/json";
    }
    const response = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : void 0
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(`GitHub API error: ${response.status} ${response.statusText} - ${error.message || ""}`);
    }
    return response.json();
  }
  // ==================== Branches ====================
  /**
   * List branches
   */
  async listBranches() {
    return this.request("GET", `/repos/${this.owner}/${this.repo}/branches`);
  }
  /**
   * Get default branch
   */
  async getDefaultBranch() {
    const repo = await this.request(
      "GET",
      `/repos/${this.owner}/${this.repo}`
    );
    return repo.default_branch;
  }
  /**
   * Get branch info
   */
  async getBranch(branch) {
    return this.request("GET", `/repos/${this.owner}/${this.repo}/branches/${branch}`);
  }
  // ==================== Commits ====================
  /**
   * List commits on a branch
   */
  async listCommits(branch, perPage = 30) {
    return this.request(
      "GET",
      `/repos/${this.owner}/${this.repo}/commits?sha=${branch}&per_page=${perPage}`
    );
  }
  /**
   * Get commit info
   */
  async getCommit(sha) {
    return this.request("GET", `/repos/${this.owner}/${this.repo}/commits/${sha}`);
  }
  // ==================== Trees ====================
  /**
   * Get tree (directory listing)
   */
  async getTree(sha, recursive = true) {
    const params = recursive ? "?recursive=1" : "";
    return this.request("GET", `/repos/${this.owner}/${this.repo}/git/trees/${sha}${params}`);
  }
  // ==================== Blobs (File Content) ====================
  /**
   * Get blob (file content)
   */
  async getBlob(sha) {
    return this.request("GET", `/repos/${this.owner}/${this.repo}/git/blobs/${sha}`);
  }
  /**
   * Create blob
   */
  async createBlob(content, encoding = "base64") {
    return this.request("POST", `/repos/${this.owner}/${this.repo}/git/blobs`, {
      content,
      encoding
    });
  }
  // ==================== File Operations ====================
  /**
   * Get file content (high-level)
   */
  async getContent(path, ref) {
    const params = ref ? `?ref=${ref}` : "";
    return this.request("GET", `/repos/${this.owner}/${this.repo}/contents/${path}${params}`);
  }
  /**
   * Create or update file (high-level)
   */
  async createOrUpdateFile(path, message, content, branch, sha) {
    return this.request("PUT", `/repos/${this.owner}/${this.repo}/contents/${path}`, {
      message,
      content: btoa(content),
      // Base64 encode
      branch,
      ...sha ? { sha } : {}
    });
  }
  /**
   * Delete file
   */
  async deleteFile(path, message, sha, branch) {
    return this.request("DELETE", `/repos/${this.owner}/${this.repo}/contents/${path}`, {
      message,
      sha,
      branch
    });
  }
  // ==================== Git Data API (Low-level) ====================
  /**
   * Create tree
   */
  async createTree(tree, baseTree) {
    return this.request("POST", `/repos/${this.owner}/${this.repo}/git/trees`, {
      tree,
      ...baseTree ? { base_tree: baseTree } : {}
    });
  }
  /**
   * Create commit
   */
  async createCommit(message, tree, parents) {
    return this.request("POST", `/repos/${this.owner}/${this.repo}/git/commits`, {
      message,
      tree,
      parents
    });
  }
  /**
   * Update reference (branch head)
   */
  async updateRef(ref, sha, force = false) {
    return this.request("PATCH", `/repos/${this.owner}/${this.repo}/git/refs/${ref}`, {
      sha,
      force
    });
  }
}

class GitAdapter extends BaseStorageAdapter {
  type = "git";
  displayName = "Git Repository";
  apis = /* @__PURE__ */ new Map();
  pendingChanges = /* @__PURE__ */ new Map();
  /**
   * Check if this adapter can handle the repository
   */
  canHandle(repository) {
    return "provider" in repository && "owner" in repository && "repo" in repository;
  }
  /**
   * Connect to Git repository
   */
  async connect(repository, options) {
    const gitRepo = repository;
    try {
      repository.state = RepositoryState.CONNECTING;
      const api = this.createApi(gitRepo, options?.token);
      this.apis.set(repository.uri, api);
      await this.loadBranches(gitRepo, api);
      if (!gitRepo.currentBranch && gitRepo.branches.length > 0) {
        const defaultBranchName = await api.getDefaultBranch();
        for (const branch of gitRepo.branches) {
          if (branch.name === defaultBranchName) {
            gitRepo.currentBranch = branch;
            break;
          }
        }
      }
      if (gitRepo.currentBranch) {
        await this.loadTree(gitRepo, api);
      }
      repository.state = RepositoryState.CONNECTED;
      repository.errorMessage = "";
    } catch (error) {
      repository.state = RepositoryState.ERROR;
      repository.errorMessage = error instanceof Error ? error.message : "Unknown error";
      throw error;
    }
  }
  /**
   * Create API client for provider
   */
  createApi(repo, token) {
    const providerValue = repo.provider;
    const isGitea = providerValue === GitProvider.GITEA;
    const options = {};
    if (token) options.token = token;
    if (isGitea && repo.baseUrl) {
      options.baseUrl = repo.baseUrl + "/api/v1";
    }
    return new GitHubApi(repo.owner, repo.repo, options);
  }
  /**
   * Load branches from API
   */
  async loadBranches(repo, api) {
    const factory = StorageFactory.eINSTANCE;
    const branches = await api.listBranches();
    repo.branches.length = 0;
    for (const b of branches) {
      const branch = factory.createBranch();
      branch.name = b.name;
      branch.sha = b.commit.sha;
      branch.isDefault = false;
      repo.branches.push(branch);
    }
  }
  /**
   * Load file tree from current branch
   */
  async loadTree(repo, api) {
    const factory = StorageFactory.eINSTANCE;
    if (!repo.currentBranch?.sha) {
      throw new Error("No branch selected");
    }
    const tree = await api.getTree(repo.currentBranch.sha, true);
    const root = factory.createFolder();
    root.name = "";
    root.path = "/";
    repo.root = root;
    const folders = /* @__PURE__ */ new Map();
    folders.set("/", root);
    for (const item of tree.tree) {
      if (item.type === "tree") {
        const folder = factory.createFolder();
        folder.name = this.getFileName(item.path);
        folder.path = "/" + item.path;
        folders.set(folder.path, folder);
      }
    }
    for (const item of tree.tree) {
      const parentPath = this.getParentPath("/" + item.path);
      const parent = folders.get(parentPath) || root;
      if (item.type === "tree") {
        const folder = folders.get("/" + item.path);
        parent.children.push(folder);
      } else if (item.type === "blob") {
        const file = factory.createFile();
        file.name = this.getFileName(item.path);
        file.path = "/" + item.path;
        file.hash = item.sha;
        file.size = item.size || 0;
        file.state = getFileState("UNLOADED");
        file.mimeType = this.guessMimeType(file.name);
        parent.children.push(file);
      }
    }
  }
  /**
   * Disconnect from Git repository
   */
  async disconnect(repository) {
    this.apis.delete(repository.uri);
    this.pendingChanges.delete(repository.uri);
    repository.state = RepositoryState.DISCONNECTED;
  }
  /**
   * List files in a folder (already loaded from tree)
   */
  async list(repository, folder) {
  }
  /**
   * Read file content
   */
  async read(repository, file) {
    const api = this.getApi(repository);
    if (!file.hash) {
      throw new Error(`File has no hash: ${file.path}`);
    }
    const blob = await api.getBlob(file.hash);
    const content = blob.encoding === "base64" ? atob(blob.content) : blob.content;
    file.content = content;
    file.state = getFileState("LOADED");
    return content;
  }
  /**
   * Write file content (stages for sync)
   */
  async write(repository, file, content) {
    file.content = content;
    file.state = getFileState("MODIFIED");
    this.stageChange(repository.uri, {
      type: file.hash ? "update" : "create",
      file,
      content
    });
  }
  /**
   * Delete file (stages for sync)
   */
  async delete(repository, entry) {
    if ("children" in entry) {
      for (const child of entry.children) {
        await this.delete(repository, child);
      }
    } else {
      const file = entry;
      file.state = getFileState("DELETED");
      this.stageChange(repository.uri, { type: "delete", file });
    }
    const parent = entry.parent;
    if (parent) {
      const index = parent.children.indexOf(entry);
      if (index >= 0) {
        parent.children.splice(index, 1);
      }
    }
  }
  /**
   * Create a new folder
   */
  async createFolder(repository, parent, name) {
    const factory = StorageFactory.eINSTANCE;
    const path = this.joinPath(parent.path, name);
    const folder = factory.createFolder();
    folder.name = name;
    folder.path = path;
    folder.parent = parent;
    parent.children.push(folder);
    return folder;
  }
  /**
   * Create a new file
   */
  async createFile(repository, parent, name, content = "") {
    const factory = StorageFactory.eINSTANCE;
    const path = this.joinPath(parent.path, name);
    const file = factory.createFile();
    file.name = name;
    file.path = path;
    file.content = content;
    file.mimeType = this.guessMimeType(name);
    file.size = new Blob([content]).size;
    file.state = getFileState("NEW");
    file.parent = parent;
    parent.children.push(file);
    this.stageChange(repository.uri, { type: "create", file, content });
    return file;
  }
  /**
   * Sync changes to remote
   */
  async sync(repository) {
    const gitRepo = repository;
    const api = this.getApi(repository);
    const changes = this.pendingChanges.get(repository.uri) || [];
    if (changes.length === 0) {
      return { success: true, created: [], updated: [], deleted: [], errors: [] };
    }
    const result = {
      success: true,
      created: [],
      updated: [],
      deleted: [],
      errors: []
    };
    try {
      repository.state = RepositoryState.SYNCING;
      if (!gitRepo.currentBranch?.sha) {
        throw new Error("No branch selected");
      }
      const branchName = gitRepo.currentBranch.name;
      const baseSha = gitRepo.currentBranch.sha;
      const treeChanges = [];
      for (const change of changes) {
        const path = change.file.path.startsWith("/") ? change.file.path.slice(1) : change.file.path;
        if (change.type === "delete") {
          treeChanges.push({
            path,
            mode: "100644",
            type: "blob",
            sha: null
            // null sha = delete
          });
          result.deleted.push(change.file);
        } else {
          const blob = await api.createBlob(btoa(change.content || ""), "base64");
          treeChanges.push({
            path,
            mode: "100644",
            type: "blob",
            sha: blob.sha
          });
          if (change.type === "create") {
            result.created.push(change.file);
          } else {
            result.updated.push(change.file);
          }
          change.file.hash = blob.sha;
          change.file.state = getFileState("LOADED");
        }
      }
      const newTree = await api.createTree(treeChanges, baseSha);
      const commitMessage = this.generateCommitMessage(changes);
      const newCommit = await api.createCommit(commitMessage, newTree.sha, [baseSha]);
      await api.updateRef(`heads/${branchName}`, newCommit.sha);
      gitRepo.currentBranch.sha = newCommit.sha;
      this.pendingChanges.delete(repository.uri);
      repository.state = RepositoryState.CONNECTED;
    } catch (error) {
      repository.state = RepositoryState.ERROR;
      repository.errorMessage = error instanceof Error ? error.message : "Sync failed";
      result.success = false;
      result.errors.push({
        file: changes[0]?.file,
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
    return result;
  }
  /**
   * Check if repository exists
   */
  async exists(repository) {
    try {
      const gitRepo = repository;
      const api = this.createApi(gitRepo);
      await api.getDefaultBranch();
      return true;
    } catch {
      return false;
    }
  }
  /**
   * Stage a change for sync
   */
  stageChange(uri, change) {
    const changes = this.pendingChanges.get(uri) || [];
    const existingIndex = changes.findIndex((c) => c.file.path === change.file.path);
    if (existingIndex >= 0) {
      changes.splice(existingIndex, 1);
    }
    changes.push(change);
    this.pendingChanges.set(uri, changes);
  }
  /**
   * Generate commit message from changes
   */
  generateCommitMessage(changes) {
    const created = changes.filter((c) => c.type === "create").length;
    const updated = changes.filter((c) => c.type === "update").length;
    const deleted = changes.filter((c) => c.type === "delete").length;
    const parts = [];
    if (created > 0) parts.push(`${created} file(s) created`);
    if (updated > 0) parts.push(`${updated} file(s) updated`);
    if (deleted > 0) parts.push(`${deleted} file(s) deleted`);
    return parts.join(", ") || "Update files";
  }
  /**
   * Get API client for repository
   */
  getApi(repository) {
    const api = this.apis.get(repository.uri);
    if (!api) {
      throw new Error(`Not connected to repository: ${repository.uri}`);
    }
    return api;
  }
  /**
   * Get parent path
   */
  getParentPath(path) {
    if (path === "/") return "/";
    const parts = path.split("/").filter(Boolean);
    parts.pop();
    return parts.length === 0 ? "/" : "/" + parts.join("/");
  }
  /**
   * Get file name from path
   */
  getFileName(path) {
    return path.split("/").pop() || "";
  }
  /**
   * Join path segments
   */
  joinPath(base, name) {
    if (base === "/") return "/" + name;
    return base + "/" + name;
  }
  /**
   * Guess MIME type from filename
   */
  guessMimeType(filename) {
    const ext = filename.split(".").pop()?.toLowerCase();
    const mimeTypes = {
      "ecore": "application/xml",
      "xmi": "application/xml",
      "xml": "application/xml",
      "json": "application/json",
      "ts": "text/typescript",
      "js": "text/javascript",
      "md": "text/markdown",
      "txt": "text/plain"
    };
    return mimeTypes[ext || ""] || "application/octet-stream";
  }
}

let adapter = null;
async function activate(context) {
  context.log.info("Activating Git Storage adapter...");
  const registry = context.services.getRequired("storage.registry");
  adapter = new GitAdapter();
  registry.register(adapter);
  context.services.register("storage.adapter.git", adapter);
  context.log.info("Git adapter registered");
}
async function deactivate(context) {
  context.log.info("Deactivating Git Storage adapter...");
  if (adapter) {
    const registry = context.services.get("storage.registry");
    if (registry) {
      registry.unregister(adapter.type);
    }
    context.services.unregister("storage.adapter.git");
    adapter = null;
  }
}

export { GitAdapter, GitHubApi, activate, deactivate };
//# sourceMappingURL=index.js.map
