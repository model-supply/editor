const { BasicEPackage, BasicEClass, BasicEAttribute, BasicEReference, BasicEObject, BasicEFactory } = __tsm__.require('@emfts/core');

class StoragePackage extends BasicEPackage {
  static eNAME = "storage";
  static eNS_URI = "https://eclipse.org/gene/storage";
  static eNS_PREFIX = "storage";
  // Singleton instance
  static _instance;
  static get eINSTANCE() {
    if (!this._instance) {
      this._instance = new StoragePackage();
      this._instance.init();
    }
    return this._instance;
  }
  /**
   * Literals for quick access to metaclasses and features
   */
  static Literals = {
    WORKSPACE: null,
    WORKSPACE__NAME: null,
    WORKSPACE__REPOSITORIES: null,
    WORKSPACE__ACTIVE_REPOSITORY: null,
    REPOSITORY: null,
    REPOSITORY__NAME: null,
    REPOSITORY__URI: null,
    REPOSITORY__STATE: null,
    REPOSITORY__ERROR_MESSAGE: null,
    REPOSITORY__ROOT: null,
    REPOSITORY__WORKSPACE: null,
    LOCAL_REPOSITORY: null,
    LOCAL_REPOSITORY__DATABASE_NAME: null,
    GIT_REPOSITORY: null,
    GIT_REPOSITORY__PROVIDER: null,
    GIT_REPOSITORY__OWNER: null,
    GIT_REPOSITORY__REPO: null,
    GIT_REPOSITORY__BASE_URL: null,
    GIT_REPOSITORY__TOKEN: null,
    GIT_REPOSITORY__CURRENT_BRANCH: null,
    GIT_REPOSITORY__BRANCHES: null,
    GIT_REPOSITORY__CURRENT_COMMIT: null,
    BRANCH: null,
    BRANCH__NAME: null,
    BRANCH__SHA: null,
    BRANCH__IS_DEFAULT: null,
    BRANCH__COMMITS: null,
    COMMIT: null,
    COMMIT__SHA: null,
    COMMIT__MESSAGE: null,
    COMMIT__AUTHOR: null,
    COMMIT__DATE: null,
    FILE_SYSTEM_ENTRY: null,
    FILE_SYSTEM_ENTRY__NAME: null,
    FILE_SYSTEM_ENTRY__PATH: null,
    FILE_SYSTEM_ENTRY__PARENT: null,
    FOLDER: null,
    FOLDER__CHILDREN: null,
    FOLDER__REPOSITORY: null,
    FILE: null,
    FILE__STATE: null,
    FILE__HASH: null,
    FILE__MIME_TYPE: null,
    FILE__SIZE: null,
    FILE__CONTENT: null
  };
  constructor() {
    super();
    this.setName(StoragePackage.eNAME);
    this.setNsURI(StoragePackage.eNS_URI);
    this.setNsPrefix(StoragePackage.eNS_PREFIX);
  }
  /**
   * Initialize package contents
   */
  init() {
    const workspaceClass = new BasicEClass();
    workspaceClass.setName("Workspace");
    workspaceClass.setAbstract(false);
    workspaceClass.setInterface(false);
    this.getEClassifiers().push(workspaceClass);
    StoragePackage.Literals.WORKSPACE = workspaceClass;
    const workspace_name = new BasicEAttribute();
    workspace_name.setName("name");
    workspace_name.setLowerBound(1);
    workspace_name.setUpperBound(1);
    workspaceClass.getEStructuralFeatures().push(workspace_name);
    StoragePackage.Literals.WORKSPACE__NAME = workspace_name;
    const workspace_repositories = new BasicEReference();
    workspace_repositories.setContainment(true);
    workspace_repositories.setName("repositories");
    workspace_repositories.setLowerBound(0);
    workspace_repositories.setUpperBound(-1);
    workspaceClass.getEStructuralFeatures().push(workspace_repositories);
    StoragePackage.Literals.WORKSPACE__REPOSITORIES = workspace_repositories;
    const workspace_activeRepository = new BasicEReference();
    workspace_activeRepository.setContainment(false);
    workspace_activeRepository.setName("activeRepository");
    workspace_activeRepository.setLowerBound(0);
    workspace_activeRepository.setUpperBound(1);
    workspaceClass.getEStructuralFeatures().push(workspace_activeRepository);
    StoragePackage.Literals.WORKSPACE__ACTIVE_REPOSITORY = workspace_activeRepository;
    const repositoryClass = new BasicEClass();
    repositoryClass.setName("Repository");
    repositoryClass.setAbstract(true);
    repositoryClass.setInterface(false);
    this.getEClassifiers().push(repositoryClass);
    StoragePackage.Literals.REPOSITORY = repositoryClass;
    const repository_name = new BasicEAttribute();
    repository_name.setName("name");
    repository_name.setLowerBound(1);
    repository_name.setUpperBound(1);
    repositoryClass.getEStructuralFeatures().push(repository_name);
    StoragePackage.Literals.REPOSITORY__NAME = repository_name;
    const repository_uri = new BasicEAttribute();
    repository_uri.setName("uri");
    repository_uri.setLowerBound(1);
    repository_uri.setUpperBound(1);
    repositoryClass.getEStructuralFeatures().push(repository_uri);
    StoragePackage.Literals.REPOSITORY__URI = repository_uri;
    const repository_state = new BasicEAttribute();
    repository_state.setName("state");
    repository_state.setLowerBound(0);
    repository_state.setUpperBound(1);
    repositoryClass.getEStructuralFeatures().push(repository_state);
    StoragePackage.Literals.REPOSITORY__STATE = repository_state;
    const repository_errorMessage = new BasicEAttribute();
    repository_errorMessage.setName("errorMessage");
    repository_errorMessage.setLowerBound(0);
    repository_errorMessage.setUpperBound(1);
    repositoryClass.getEStructuralFeatures().push(repository_errorMessage);
    StoragePackage.Literals.REPOSITORY__ERROR_MESSAGE = repository_errorMessage;
    const repository_root = new BasicEReference();
    repository_root.setContainment(true);
    repository_root.setName("root");
    repository_root.setLowerBound(0);
    repository_root.setUpperBound(1);
    repositoryClass.getEStructuralFeatures().push(repository_root);
    StoragePackage.Literals.REPOSITORY__ROOT = repository_root;
    const repository_workspace = new BasicEReference();
    repository_workspace.setContainment(false);
    repository_workspace.setName("workspace");
    repository_workspace.setLowerBound(0);
    repository_workspace.setUpperBound(1);
    repositoryClass.getEStructuralFeatures().push(repository_workspace);
    StoragePackage.Literals.REPOSITORY__WORKSPACE = repository_workspace;
    const localRepositoryClass = new BasicEClass();
    localRepositoryClass.setName("LocalRepository");
    localRepositoryClass.setAbstract(false);
    localRepositoryClass.setInterface(false);
    this.getEClassifiers().push(localRepositoryClass);
    StoragePackage.Literals.LOCAL_REPOSITORY = localRepositoryClass;
    const localRepository_databaseName = new BasicEAttribute();
    localRepository_databaseName.setName("databaseName");
    localRepository_databaseName.setLowerBound(0);
    localRepository_databaseName.setUpperBound(1);
    localRepositoryClass.getEStructuralFeatures().push(localRepository_databaseName);
    StoragePackage.Literals.LOCAL_REPOSITORY__DATABASE_NAME = localRepository_databaseName;
    const gitRepositoryClass = new BasicEClass();
    gitRepositoryClass.setName("GitRepository");
    gitRepositoryClass.setAbstract(false);
    gitRepositoryClass.setInterface(false);
    this.getEClassifiers().push(gitRepositoryClass);
    StoragePackage.Literals.GIT_REPOSITORY = gitRepositoryClass;
    const gitRepository_provider = new BasicEAttribute();
    gitRepository_provider.setName("provider");
    gitRepository_provider.setLowerBound(1);
    gitRepository_provider.setUpperBound(1);
    gitRepositoryClass.getEStructuralFeatures().push(gitRepository_provider);
    StoragePackage.Literals.GIT_REPOSITORY__PROVIDER = gitRepository_provider;
    const gitRepository_owner = new BasicEAttribute();
    gitRepository_owner.setName("owner");
    gitRepository_owner.setLowerBound(1);
    gitRepository_owner.setUpperBound(1);
    gitRepositoryClass.getEStructuralFeatures().push(gitRepository_owner);
    StoragePackage.Literals.GIT_REPOSITORY__OWNER = gitRepository_owner;
    const gitRepository_repo = new BasicEAttribute();
    gitRepository_repo.setName("repo");
    gitRepository_repo.setLowerBound(1);
    gitRepository_repo.setUpperBound(1);
    gitRepositoryClass.getEStructuralFeatures().push(gitRepository_repo);
    StoragePackage.Literals.GIT_REPOSITORY__REPO = gitRepository_repo;
    const gitRepository_baseUrl = new BasicEAttribute();
    gitRepository_baseUrl.setName("baseUrl");
    gitRepository_baseUrl.setLowerBound(0);
    gitRepository_baseUrl.setUpperBound(1);
    gitRepositoryClass.getEStructuralFeatures().push(gitRepository_baseUrl);
    StoragePackage.Literals.GIT_REPOSITORY__BASE_URL = gitRepository_baseUrl;
    const gitRepository_token = new BasicEAttribute();
    gitRepository_token.setName("token");
    gitRepository_token.setLowerBound(0);
    gitRepository_token.setUpperBound(1);
    gitRepositoryClass.getEStructuralFeatures().push(gitRepository_token);
    StoragePackage.Literals.GIT_REPOSITORY__TOKEN = gitRepository_token;
    const gitRepository_currentBranch = new BasicEReference();
    gitRepository_currentBranch.setContainment(false);
    gitRepository_currentBranch.setName("currentBranch");
    gitRepository_currentBranch.setLowerBound(0);
    gitRepository_currentBranch.setUpperBound(1);
    gitRepositoryClass.getEStructuralFeatures().push(gitRepository_currentBranch);
    StoragePackage.Literals.GIT_REPOSITORY__CURRENT_BRANCH = gitRepository_currentBranch;
    const gitRepository_branches = new BasicEReference();
    gitRepository_branches.setContainment(true);
    gitRepository_branches.setName("branches");
    gitRepository_branches.setLowerBound(0);
    gitRepository_branches.setUpperBound(-1);
    gitRepositoryClass.getEStructuralFeatures().push(gitRepository_branches);
    StoragePackage.Literals.GIT_REPOSITORY__BRANCHES = gitRepository_branches;
    const gitRepository_currentCommit = new BasicEReference();
    gitRepository_currentCommit.setContainment(false);
    gitRepository_currentCommit.setName("currentCommit");
    gitRepository_currentCommit.setLowerBound(0);
    gitRepository_currentCommit.setUpperBound(1);
    gitRepositoryClass.getEStructuralFeatures().push(gitRepository_currentCommit);
    StoragePackage.Literals.GIT_REPOSITORY__CURRENT_COMMIT = gitRepository_currentCommit;
    const branchClass = new BasicEClass();
    branchClass.setName("Branch");
    branchClass.setAbstract(false);
    branchClass.setInterface(false);
    this.getEClassifiers().push(branchClass);
    StoragePackage.Literals.BRANCH = branchClass;
    const branch_name = new BasicEAttribute();
    branch_name.setName("name");
    branch_name.setLowerBound(1);
    branch_name.setUpperBound(1);
    branchClass.getEStructuralFeatures().push(branch_name);
    StoragePackage.Literals.BRANCH__NAME = branch_name;
    const branch_sha = new BasicEAttribute();
    branch_sha.setName("sha");
    branch_sha.setLowerBound(0);
    branch_sha.setUpperBound(1);
    branchClass.getEStructuralFeatures().push(branch_sha);
    StoragePackage.Literals.BRANCH__SHA = branch_sha;
    const branch_isDefault = new BasicEAttribute();
    branch_isDefault.setName("isDefault");
    branch_isDefault.setLowerBound(0);
    branch_isDefault.setUpperBound(1);
    branchClass.getEStructuralFeatures().push(branch_isDefault);
    StoragePackage.Literals.BRANCH__IS_DEFAULT = branch_isDefault;
    const branch_commits = new BasicEReference();
    branch_commits.setContainment(true);
    branch_commits.setName("commits");
    branch_commits.setLowerBound(0);
    branch_commits.setUpperBound(-1);
    branchClass.getEStructuralFeatures().push(branch_commits);
    StoragePackage.Literals.BRANCH__COMMITS = branch_commits;
    const commitClass = new BasicEClass();
    commitClass.setName("Commit");
    commitClass.setAbstract(false);
    commitClass.setInterface(false);
    this.getEClassifiers().push(commitClass);
    StoragePackage.Literals.COMMIT = commitClass;
    const commit_sha = new BasicEAttribute();
    commit_sha.setName("sha");
    commit_sha.setLowerBound(1);
    commit_sha.setUpperBound(1);
    commitClass.getEStructuralFeatures().push(commit_sha);
    StoragePackage.Literals.COMMIT__SHA = commit_sha;
    const commit_message = new BasicEAttribute();
    commit_message.setName("message");
    commit_message.setLowerBound(0);
    commit_message.setUpperBound(1);
    commitClass.getEStructuralFeatures().push(commit_message);
    StoragePackage.Literals.COMMIT__MESSAGE = commit_message;
    const commit_author = new BasicEAttribute();
    commit_author.setName("author");
    commit_author.setLowerBound(0);
    commit_author.setUpperBound(1);
    commitClass.getEStructuralFeatures().push(commit_author);
    StoragePackage.Literals.COMMIT__AUTHOR = commit_author;
    const commit_date = new BasicEAttribute();
    commit_date.setName("date");
    commit_date.setLowerBound(0);
    commit_date.setUpperBound(1);
    commitClass.getEStructuralFeatures().push(commit_date);
    StoragePackage.Literals.COMMIT__DATE = commit_date;
    const fileSystemEntryClass = new BasicEClass();
    fileSystemEntryClass.setName("FileSystemEntry");
    fileSystemEntryClass.setAbstract(true);
    fileSystemEntryClass.setInterface(false);
    this.getEClassifiers().push(fileSystemEntryClass);
    StoragePackage.Literals.FILE_SYSTEM_ENTRY = fileSystemEntryClass;
    const fileSystemEntry_name = new BasicEAttribute();
    fileSystemEntry_name.setName("name");
    fileSystemEntry_name.setLowerBound(1);
    fileSystemEntry_name.setUpperBound(1);
    fileSystemEntryClass.getEStructuralFeatures().push(fileSystemEntry_name);
    StoragePackage.Literals.FILE_SYSTEM_ENTRY__NAME = fileSystemEntry_name;
    const fileSystemEntry_path = new BasicEAttribute();
    fileSystemEntry_path.setName("path");
    fileSystemEntry_path.setLowerBound(1);
    fileSystemEntry_path.setUpperBound(1);
    fileSystemEntryClass.getEStructuralFeatures().push(fileSystemEntry_path);
    StoragePackage.Literals.FILE_SYSTEM_ENTRY__PATH = fileSystemEntry_path;
    const fileSystemEntry_parent = new BasicEReference();
    fileSystemEntry_parent.setContainment(false);
    fileSystemEntry_parent.setName("parent");
    fileSystemEntry_parent.setLowerBound(0);
    fileSystemEntry_parent.setUpperBound(1);
    fileSystemEntryClass.getEStructuralFeatures().push(fileSystemEntry_parent);
    StoragePackage.Literals.FILE_SYSTEM_ENTRY__PARENT = fileSystemEntry_parent;
    const folderClass = new BasicEClass();
    folderClass.setName("Folder");
    folderClass.setAbstract(false);
    folderClass.setInterface(false);
    this.getEClassifiers().push(folderClass);
    StoragePackage.Literals.FOLDER = folderClass;
    const folder_children = new BasicEReference();
    folder_children.setContainment(true);
    folder_children.setName("children");
    folder_children.setLowerBound(0);
    folder_children.setUpperBound(-1);
    folderClass.getEStructuralFeatures().push(folder_children);
    StoragePackage.Literals.FOLDER__CHILDREN = folder_children;
    const folder_repository = new BasicEReference();
    folder_repository.setContainment(false);
    folder_repository.setName("repository");
    folder_repository.setLowerBound(0);
    folder_repository.setUpperBound(1);
    folderClass.getEStructuralFeatures().push(folder_repository);
    StoragePackage.Literals.FOLDER__REPOSITORY = folder_repository;
    const fileClass = new BasicEClass();
    fileClass.setName("File");
    fileClass.setAbstract(false);
    fileClass.setInterface(false);
    this.getEClassifiers().push(fileClass);
    StoragePackage.Literals.FILE = fileClass;
    const file_state = new BasicEAttribute();
    file_state.setName("state");
    file_state.setLowerBound(0);
    file_state.setUpperBound(1);
    fileClass.getEStructuralFeatures().push(file_state);
    StoragePackage.Literals.FILE__STATE = file_state;
    const file_hash = new BasicEAttribute();
    file_hash.setName("hash");
    file_hash.setLowerBound(0);
    file_hash.setUpperBound(1);
    fileClass.getEStructuralFeatures().push(file_hash);
    StoragePackage.Literals.FILE__HASH = file_hash;
    const file_mimeType = new BasicEAttribute();
    file_mimeType.setName("mimeType");
    file_mimeType.setLowerBound(0);
    file_mimeType.setUpperBound(1);
    fileClass.getEStructuralFeatures().push(file_mimeType);
    StoragePackage.Literals.FILE__MIME_TYPE = file_mimeType;
    const file_size = new BasicEAttribute();
    file_size.setName("size");
    file_size.setLowerBound(0);
    file_size.setUpperBound(1);
    fileClass.getEStructuralFeatures().push(file_size);
    StoragePackage.Literals.FILE__SIZE = file_size;
    const file_content = new BasicEAttribute();
    file_content.setName("content");
    file_content.setLowerBound(0);
    file_content.setUpperBound(1);
    fileClass.getEStructuralFeatures().push(file_content);
    StoragePackage.Literals.FILE__CONTENT = file_content;
  }
}

class WorkspaceImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAME = 0;
  static REPOSITORIES = 1;
  static ACTIVE_REPOSITORY = 2;
  // Private fields
  _name = "";
  _repositories = [];
  _activeRepository;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return StoragePackage.Literals.WORKSPACE;
  }
  // Getters and Setters
  get name() {
    return this._name;
  }
  set name(value) {
    const oldValue = this._name;
    this._name = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(WorkspaceImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => WorkspaceImpl.NAME,
        merge: () => false
      });
    }
  }
  get repositories() {
    return this._repositories;
  }
  set repositories(value) {
    const oldValue = this._repositories;
    this._repositories = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(WorkspaceImpl.REPOSITORIES),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => WorkspaceImpl.REPOSITORIES,
        merge: () => false
      });
    }
  }
  get activeRepository() {
    return this._activeRepository;
  }
  set activeRepository(value) {
    const oldValue = this._activeRepository;
    this._activeRepository = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(WorkspaceImpl.ACTIVE_REPOSITORY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => WorkspaceImpl.ACTIVE_REPOSITORY,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case WorkspaceImpl.NAME:
        return this.name;
      case WorkspaceImpl.REPOSITORIES:
        return this.repositories;
      case WorkspaceImpl.ACTIVE_REPOSITORY:
        return this.activeRepository;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case WorkspaceImpl.NAME:
        this.name = newValue;
        return;
      case WorkspaceImpl.REPOSITORIES:
        this.repositories = newValue;
        return;
      case WorkspaceImpl.ACTIVE_REPOSITORY:
        this.activeRepository = newValue;
        return;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case WorkspaceImpl.NAME:
        return this._name !== "";
      case WorkspaceImpl.REPOSITORIES:
        return this._repositories !== void 0 && this._repositories.length > 0;
      case WorkspaceImpl.ACTIVE_REPOSITORY:
        return this._activeRepository !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case WorkspaceImpl.NAME:
        this._name = "";
        return;
      case WorkspaceImpl.REPOSITORIES:
        this._repositories = [];
        return;
      case WorkspaceImpl.ACTIVE_REPOSITORY:
        this._activeRepository = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

var RepositoryState = /* @__PURE__ */ ((RepositoryState2) => {
  RepositoryState2[RepositoryState2["DISCONNECTED"] = 0] = "DISCONNECTED";
  RepositoryState2[RepositoryState2["CONNECTING"] = 1] = "CONNECTING";
  RepositoryState2[RepositoryState2["CONNECTED"] = 2] = "CONNECTED";
  RepositoryState2[RepositoryState2["SYNCING"] = 3] = "SYNCING";
  RepositoryState2[RepositoryState2["ERROR"] = 4] = "ERROR";
  return RepositoryState2;
})(RepositoryState || {});
function getRepositoryState(name) {
  return RepositoryState[name];
}
function getRepositoryStateByLiteral(literal) {
  if (literal === "DISCONNECTED") return 0 /* DISCONNECTED */;
  if (literal === "CONNECTING") return 1 /* CONNECTING */;
  if (literal === "CONNECTED") return 2 /* CONNECTED */;
  if (literal === "SYNCING") return 3 /* SYNCING */;
  if (literal === "ERROR") return 4 /* ERROR */;
  return void 0;
}

class RepositoryImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAME = 0;
  static URI = 1;
  static STATE = 2;
  static ERROR_MESSAGE = 3;
  static ROOT = 4;
  static WORKSPACE = 5;
  // Private fields
  _name = "";
  _uri = "";
  _state = RepositoryState.DISCONNECTED;
  _errorMessage;
  _root;
  _workspace;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return StoragePackage.Literals.REPOSITORY;
  }
  // Getters and Setters
  get name() {
    return this._name;
  }
  set name(value) {
    const oldValue = this._name;
    this._name = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RepositoryImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RepositoryImpl.NAME,
        merge: () => false
      });
    }
  }
  get uri() {
    return this._uri;
  }
  set uri(value) {
    const oldValue = this._uri;
    this._uri = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RepositoryImpl.URI),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RepositoryImpl.URI,
        merge: () => false
      });
    }
  }
  get state() {
    return this._state;
  }
  set state(value) {
    const oldValue = this._state;
    this._state = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RepositoryImpl.STATE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RepositoryImpl.STATE,
        merge: () => false
      });
    }
  }
  get errorMessage() {
    return this._errorMessage;
  }
  set errorMessage(value) {
    const oldValue = this._errorMessage;
    this._errorMessage = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RepositoryImpl.ERROR_MESSAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RepositoryImpl.ERROR_MESSAGE,
        merge: () => false
      });
    }
  }
  get root() {
    return this._root;
  }
  set root(value) {
    const oldValue = this._root;
    this._root = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RepositoryImpl.ROOT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RepositoryImpl.ROOT,
        merge: () => false
      });
    }
  }
  get workspace() {
    return this._workspace;
  }
  set workspace(value) {
    const oldValue = this._workspace;
    this._workspace = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RepositoryImpl.WORKSPACE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RepositoryImpl.WORKSPACE,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case RepositoryImpl.NAME:
        return this.name;
      case RepositoryImpl.URI:
        return this.uri;
      case RepositoryImpl.STATE:
        return this.state;
      case RepositoryImpl.ERROR_MESSAGE:
        return this.errorMessage;
      case RepositoryImpl.ROOT:
        return this.root;
      case RepositoryImpl.WORKSPACE:
        return this.workspace;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case RepositoryImpl.NAME:
        this.name = newValue;
        return;
      case RepositoryImpl.URI:
        this.uri = newValue;
        return;
      case RepositoryImpl.STATE:
        this.state = newValue;
        return;
      case RepositoryImpl.ERROR_MESSAGE:
        this.errorMessage = newValue;
        return;
      case RepositoryImpl.ROOT:
        this.root = newValue;
        return;
      case RepositoryImpl.WORKSPACE:
        this.workspace = newValue;
        return;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case RepositoryImpl.NAME:
        return this._name !== "";
      case RepositoryImpl.URI:
        return this._uri !== "";
      case RepositoryImpl.STATE:
        return this._state !== RepositoryState.DISCONNECTED;
      case RepositoryImpl.ERROR_MESSAGE:
        return this._errorMessage !== void 0;
      case RepositoryImpl.ROOT:
        return this._root !== void 0;
      case RepositoryImpl.WORKSPACE:
        return this._workspace !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case RepositoryImpl.NAME:
        this._name = "";
        return;
      case RepositoryImpl.URI:
        this._uri = "";
        return;
      case RepositoryImpl.STATE:
        this._state = RepositoryState.DISCONNECTED;
        return;
      case RepositoryImpl.ERROR_MESSAGE:
        this._errorMessage = void 0;
        return;
      case RepositoryImpl.ROOT:
        this._root = void 0;
        return;
      case RepositoryImpl.WORKSPACE:
        this._workspace = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class LocalRepositoryImpl extends RepositoryImpl {
  // Feature ID Constants (eLiterals)
  static DATABASE_NAME = 0;
  // Private fields
  _databaseName = "gene-workspace";
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return StoragePackage.Literals.LOCAL_REPOSITORY;
  }
  // Getters and Setters
  get databaseName() {
    return this._databaseName;
  }
  set databaseName(value) {
    const oldValue = this._databaseName;
    this._databaseName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LocalRepositoryImpl.DATABASE_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LocalRepositoryImpl.DATABASE_NAME,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case LocalRepositoryImpl.DATABASE_NAME:
        return this.databaseName;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case LocalRepositoryImpl.DATABASE_NAME:
        this.databaseName = newValue;
        return;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case LocalRepositoryImpl.DATABASE_NAME:
        return this._databaseName !== "gene-workspace";
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case LocalRepositoryImpl.DATABASE_NAME:
        this._databaseName = "gene-workspace";
        return;
      default:
        super.eUnset(feature);
    }
  }
}

var GitProvider = /* @__PURE__ */ ((GitProvider2) => {
  GitProvider2[GitProvider2["GITHUB"] = 0] = "GITHUB";
  GitProvider2[GitProvider2["GITEA"] = 1] = "GITEA";
  GitProvider2[GitProvider2["GITLAB"] = 2] = "GITLAB";
  return GitProvider2;
})(GitProvider || {});
function getGitProvider(name) {
  return GitProvider[name];
}
function getGitProviderByLiteral(literal) {
  if (literal === "GITHUB") return 0 /* GITHUB */;
  if (literal === "GITEA") return 1 /* GITEA */;
  if (literal === "GITLAB") return 2 /* GITLAB */;
  return void 0;
}

class GitRepositoryImpl extends RepositoryImpl {
  // Feature ID Constants (eLiterals)
  static PROVIDER = 0;
  static OWNER = 1;
  static REPO = 2;
  static BASE_URL = 3;
  static TOKEN = 4;
  static CURRENT_BRANCH = 5;
  static BRANCHES = 6;
  static CURRENT_COMMIT = 7;
  // Private fields
  _provider = GitProvider.GITHUB;
  _owner = "";
  _repo = "";
  _baseUrl;
  _token;
  _currentBranch;
  _branches = [];
  _currentCommit;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return StoragePackage.Literals.GIT_REPOSITORY;
  }
  // Getters and Setters
  get provider() {
    return this._provider;
  }
  set provider(value) {
    const oldValue = this._provider;
    this._provider = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(GitRepositoryImpl.PROVIDER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => GitRepositoryImpl.PROVIDER,
        merge: () => false
      });
    }
  }
  get owner() {
    return this._owner;
  }
  set owner(value) {
    const oldValue = this._owner;
    this._owner = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(GitRepositoryImpl.OWNER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => GitRepositoryImpl.OWNER,
        merge: () => false
      });
    }
  }
  get repo() {
    return this._repo;
  }
  set repo(value) {
    const oldValue = this._repo;
    this._repo = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(GitRepositoryImpl.REPO),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => GitRepositoryImpl.REPO,
        merge: () => false
      });
    }
  }
  get baseUrl() {
    return this._baseUrl;
  }
  set baseUrl(value) {
    const oldValue = this._baseUrl;
    this._baseUrl = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(GitRepositoryImpl.BASE_URL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => GitRepositoryImpl.BASE_URL,
        merge: () => false
      });
    }
  }
  get token() {
    return this._token;
  }
  set token(value) {
    const oldValue = this._token;
    this._token = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(GitRepositoryImpl.TOKEN),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => GitRepositoryImpl.TOKEN,
        merge: () => false
      });
    }
  }
  get currentBranch() {
    return this._currentBranch;
  }
  set currentBranch(value) {
    const oldValue = this._currentBranch;
    this._currentBranch = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(GitRepositoryImpl.CURRENT_BRANCH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => GitRepositoryImpl.CURRENT_BRANCH,
        merge: () => false
      });
    }
  }
  get branches() {
    return this._branches;
  }
  set branches(value) {
    const oldValue = this._branches;
    this._branches = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(GitRepositoryImpl.BRANCHES),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => GitRepositoryImpl.BRANCHES,
        merge: () => false
      });
    }
  }
  get currentCommit() {
    return this._currentCommit;
  }
  set currentCommit(value) {
    const oldValue = this._currentCommit;
    this._currentCommit = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(GitRepositoryImpl.CURRENT_COMMIT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => GitRepositoryImpl.CURRENT_COMMIT,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case GitRepositoryImpl.PROVIDER:
        return this.provider;
      case GitRepositoryImpl.OWNER:
        return this.owner;
      case GitRepositoryImpl.REPO:
        return this.repo;
      case GitRepositoryImpl.BASE_URL:
        return this.baseUrl;
      case GitRepositoryImpl.TOKEN:
        return this.token;
      case GitRepositoryImpl.CURRENT_BRANCH:
        return this.currentBranch;
      case GitRepositoryImpl.BRANCHES:
        return this.branches;
      case GitRepositoryImpl.CURRENT_COMMIT:
        return this.currentCommit;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case GitRepositoryImpl.PROVIDER:
        this.provider = newValue;
        return;
      case GitRepositoryImpl.OWNER:
        this.owner = newValue;
        return;
      case GitRepositoryImpl.REPO:
        this.repo = newValue;
        return;
      case GitRepositoryImpl.BASE_URL:
        this.baseUrl = newValue;
        return;
      case GitRepositoryImpl.TOKEN:
        this.token = newValue;
        return;
      case GitRepositoryImpl.CURRENT_BRANCH:
        this.currentBranch = newValue;
        return;
      case GitRepositoryImpl.BRANCHES:
        this.branches = newValue;
        return;
      case GitRepositoryImpl.CURRENT_COMMIT:
        this.currentCommit = newValue;
        return;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case GitRepositoryImpl.PROVIDER:
        return this._provider !== GitProvider.GITHUB;
      case GitRepositoryImpl.OWNER:
        return this._owner !== "";
      case GitRepositoryImpl.REPO:
        return this._repo !== "";
      case GitRepositoryImpl.BASE_URL:
        return this._baseUrl !== void 0;
      case GitRepositoryImpl.TOKEN:
        return this._token !== void 0;
      case GitRepositoryImpl.CURRENT_BRANCH:
        return this._currentBranch !== void 0;
      case GitRepositoryImpl.BRANCHES:
        return this._branches !== void 0 && this._branches.length > 0;
      case GitRepositoryImpl.CURRENT_COMMIT:
        return this._currentCommit !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case GitRepositoryImpl.PROVIDER:
        this._provider = GitProvider.GITHUB;
        return;
      case GitRepositoryImpl.OWNER:
        this._owner = "";
        return;
      case GitRepositoryImpl.REPO:
        this._repo = "";
        return;
      case GitRepositoryImpl.BASE_URL:
        this._baseUrl = void 0;
        return;
      case GitRepositoryImpl.TOKEN:
        this._token = void 0;
        return;
      case GitRepositoryImpl.CURRENT_BRANCH:
        this._currentBranch = void 0;
        return;
      case GitRepositoryImpl.BRANCHES:
        this._branches = [];
        return;
      case GitRepositoryImpl.CURRENT_COMMIT:
        this._currentCommit = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class BranchImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAME = 0;
  static SHA = 1;
  static IS_DEFAULT = 2;
  static COMMITS = 3;
  // Private fields
  _name = "";
  _sha;
  _isDefault;
  _commits = [];
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return StoragePackage.Literals.BRANCH;
  }
  // Getters and Setters
  get name() {
    return this._name;
  }
  set name(value) {
    const oldValue = this._name;
    this._name = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(BranchImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => BranchImpl.NAME,
        merge: () => false
      });
    }
  }
  get sha() {
    return this._sha;
  }
  set sha(value) {
    const oldValue = this._sha;
    this._sha = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(BranchImpl.SHA),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => BranchImpl.SHA,
        merge: () => false
      });
    }
  }
  get isDefault() {
    return this._isDefault;
  }
  set isDefault(value) {
    const oldValue = this._isDefault;
    this._isDefault = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(BranchImpl.IS_DEFAULT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => BranchImpl.IS_DEFAULT,
        merge: () => false
      });
    }
  }
  get commits() {
    return this._commits;
  }
  set commits(value) {
    const oldValue = this._commits;
    this._commits = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(BranchImpl.COMMITS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => BranchImpl.COMMITS,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case BranchImpl.NAME:
        return this.name;
      case BranchImpl.SHA:
        return this.sha;
      case BranchImpl.IS_DEFAULT:
        return this.isDefault;
      case BranchImpl.COMMITS:
        return this.commits;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case BranchImpl.NAME:
        this.name = newValue;
        return;
      case BranchImpl.SHA:
        this.sha = newValue;
        return;
      case BranchImpl.IS_DEFAULT:
        this.isDefault = newValue;
        return;
      case BranchImpl.COMMITS:
        this.commits = newValue;
        return;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case BranchImpl.NAME:
        return this._name !== "";
      case BranchImpl.SHA:
        return this._sha !== void 0;
      case BranchImpl.IS_DEFAULT:
        return this._isDefault !== void 0;
      case BranchImpl.COMMITS:
        return this._commits !== void 0 && this._commits.length > 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case BranchImpl.NAME:
        this._name = "";
        return;
      case BranchImpl.SHA:
        this._sha = void 0;
        return;
      case BranchImpl.IS_DEFAULT:
        this._isDefault = void 0;
        return;
      case BranchImpl.COMMITS:
        this._commits = [];
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class CommitImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static SHA = 0;
  static MESSAGE = 1;
  static AUTHOR = 2;
  static DATE = 3;
  // Private fields
  _sha = "";
  _message;
  _author;
  _date;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return StoragePackage.Literals.COMMIT;
  }
  // Getters and Setters
  get sha() {
    return this._sha;
  }
  set sha(value) {
    const oldValue = this._sha;
    this._sha = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(CommitImpl.SHA),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => CommitImpl.SHA,
        merge: () => false
      });
    }
  }
  get message() {
    return this._message;
  }
  set message(value) {
    const oldValue = this._message;
    this._message = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(CommitImpl.MESSAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => CommitImpl.MESSAGE,
        merge: () => false
      });
    }
  }
  get author() {
    return this._author;
  }
  set author(value) {
    const oldValue = this._author;
    this._author = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(CommitImpl.AUTHOR),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => CommitImpl.AUTHOR,
        merge: () => false
      });
    }
  }
  get date() {
    return this._date;
  }
  set date(value) {
    const oldValue = this._date;
    this._date = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(CommitImpl.DATE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => CommitImpl.DATE,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case CommitImpl.SHA:
        return this.sha;
      case CommitImpl.MESSAGE:
        return this.message;
      case CommitImpl.AUTHOR:
        return this.author;
      case CommitImpl.DATE:
        return this.date;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case CommitImpl.SHA:
        this.sha = newValue;
        return;
      case CommitImpl.MESSAGE:
        this.message = newValue;
        return;
      case CommitImpl.AUTHOR:
        this.author = newValue;
        return;
      case CommitImpl.DATE:
        this.date = newValue;
        return;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case CommitImpl.SHA:
        return this._sha !== "";
      case CommitImpl.MESSAGE:
        return this._message !== void 0;
      case CommitImpl.AUTHOR:
        return this._author !== void 0;
      case CommitImpl.DATE:
        return this._date !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case CommitImpl.SHA:
        this._sha = "";
        return;
      case CommitImpl.MESSAGE:
        this._message = void 0;
        return;
      case CommitImpl.AUTHOR:
        this._author = void 0;
        return;
      case CommitImpl.DATE:
        this._date = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class FileSystemEntryImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAME = 0;
  static PATH = 1;
  static PARENT = 2;
  // Private fields
  _name = "";
  _path = "";
  _parent;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return StoragePackage.Literals.FILE_SYSTEM_ENTRY;
  }
  // Getters and Setters
  get name() {
    return this._name;
  }
  set name(value) {
    const oldValue = this._name;
    this._name = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FileSystemEntryImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FileSystemEntryImpl.NAME,
        merge: () => false
      });
    }
  }
  get path() {
    return this._path;
  }
  set path(value) {
    const oldValue = this._path;
    this._path = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FileSystemEntryImpl.PATH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FileSystemEntryImpl.PATH,
        merge: () => false
      });
    }
  }
  get parent() {
    return this._parent;
  }
  set parent(value) {
    const oldValue = this._parent;
    this._parent = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FileSystemEntryImpl.PARENT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FileSystemEntryImpl.PARENT,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case FileSystemEntryImpl.NAME:
        return this.name;
      case FileSystemEntryImpl.PATH:
        return this.path;
      case FileSystemEntryImpl.PARENT:
        return this.parent;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case FileSystemEntryImpl.NAME:
        this.name = newValue;
        return;
      case FileSystemEntryImpl.PATH:
        this.path = newValue;
        return;
      case FileSystemEntryImpl.PARENT:
        this.parent = newValue;
        return;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case FileSystemEntryImpl.NAME:
        return this._name !== "";
      case FileSystemEntryImpl.PATH:
        return this._path !== "";
      case FileSystemEntryImpl.PARENT:
        return this._parent !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case FileSystemEntryImpl.NAME:
        this._name = "";
        return;
      case FileSystemEntryImpl.PATH:
        this._path = "";
        return;
      case FileSystemEntryImpl.PARENT:
        this._parent = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class FolderImpl extends FileSystemEntryImpl {
  // Feature ID Constants (eLiterals)
  static CHILDREN = 0;
  static REPOSITORY = 1;
  // Private fields
  _children = [];
  _repository;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return StoragePackage.Literals.FOLDER;
  }
  // Getters and Setters
  get children() {
    return this._children;
  }
  set children(value) {
    const oldValue = this._children;
    this._children = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FolderImpl.CHILDREN),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FolderImpl.CHILDREN,
        merge: () => false
      });
    }
  }
  get repository() {
    return this._repository;
  }
  set repository(value) {
    const oldValue = this._repository;
    this._repository = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FolderImpl.REPOSITORY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FolderImpl.REPOSITORY,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case FolderImpl.CHILDREN:
        return this.children;
      case FolderImpl.REPOSITORY:
        return this.repository;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case FolderImpl.CHILDREN:
        this.children = newValue;
        return;
      case FolderImpl.REPOSITORY:
        this.repository = newValue;
        return;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case FolderImpl.CHILDREN:
        return this._children !== void 0 && this._children.length > 0;
      case FolderImpl.REPOSITORY:
        return this._repository !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case FolderImpl.CHILDREN:
        this._children = [];
        return;
      case FolderImpl.REPOSITORY:
        this._repository = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

var FileState = /* @__PURE__ */ ((FileState2) => {
  FileState2[FileState2["NEW"] = 0] = "NEW";
  FileState2[FileState2["UNLOADED"] = 1] = "UNLOADED";
  FileState2[FileState2["LOADED"] = 2] = "LOADED";
  FileState2[FileState2["MODIFIED"] = 3] = "MODIFIED";
  FileState2[FileState2["DELETED"] = 4] = "DELETED";
  return FileState2;
})(FileState || {});
function getFileState(name) {
  return FileState[name];
}
function getFileStateByLiteral(literal) {
  if (literal === "NEW") return 0 /* NEW */;
  if (literal === "UNLOADED") return 1 /* UNLOADED */;
  if (literal === "LOADED") return 2 /* LOADED */;
  if (literal === "MODIFIED") return 3 /* MODIFIED */;
  if (literal === "DELETED") return 4 /* DELETED */;
  return void 0;
}

class FileImpl extends FileSystemEntryImpl {
  // Feature ID Constants (eLiterals)
  static STATE = 0;
  static HASH = 1;
  static MIME_TYPE = 2;
  static SIZE = 3;
  static CONTENT = 4;
  // Private fields
  _state = FileState.UNLOADED;
  _hash;
  _mimeType;
  _size;
  _content;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return StoragePackage.Literals.FILE;
  }
  // Getters and Setters
  get state() {
    return this._state;
  }
  set state(value) {
    const oldValue = this._state;
    this._state = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FileImpl.STATE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FileImpl.STATE,
        merge: () => false
      });
    }
  }
  get hash() {
    return this._hash;
  }
  set hash(value) {
    const oldValue = this._hash;
    this._hash = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FileImpl.HASH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FileImpl.HASH,
        merge: () => false
      });
    }
  }
  get mimeType() {
    return this._mimeType;
  }
  set mimeType(value) {
    const oldValue = this._mimeType;
    this._mimeType = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FileImpl.MIME_TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FileImpl.MIME_TYPE,
        merge: () => false
      });
    }
  }
  get size() {
    return this._size;
  }
  set size(value) {
    const oldValue = this._size;
    this._size = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FileImpl.SIZE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FileImpl.SIZE,
        merge: () => false
      });
    }
  }
  get content() {
    return this._content;
  }
  set content(value) {
    const oldValue = this._content;
    this._content = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FileImpl.CONTENT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FileImpl.CONTENT,
        merge: () => false
      });
    }
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case FileImpl.STATE:
        return this.state;
      case FileImpl.HASH:
        return this.hash;
      case FileImpl.MIME_TYPE:
        return this.mimeType;
      case FileImpl.SIZE:
        return this.size;
      case FileImpl.CONTENT:
        return this.content;
      default:
        return super.eGet(feature);
    }
  }
  /**
   * Sets the value of the given feature
   */
  eSet(feature, newValue) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case FileImpl.STATE:
        this.state = newValue;
        return;
      case FileImpl.HASH:
        this.hash = newValue;
        return;
      case FileImpl.MIME_TYPE:
        this.mimeType = newValue;
        return;
      case FileImpl.SIZE:
        this.size = newValue;
        return;
      case FileImpl.CONTENT:
        this.content = newValue;
        return;
      default:
        super.eSet(feature, newValue);
    }
  }
  /**
   * Returns whether the feature has been set
   */
  eIsSet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case FileImpl.STATE:
        return this._state !== FileState.UNLOADED;
      case FileImpl.HASH:
        return this._hash !== void 0;
      case FileImpl.MIME_TYPE:
        return this._mimeType !== void 0;
      case FileImpl.SIZE:
        return this._size !== void 0;
      case FileImpl.CONTENT:
        return this._content !== void 0;
      default:
        return super.eIsSet(feature);
    }
  }
  /**
   * Unsets the given feature
   */
  eUnset(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case FileImpl.STATE:
        this._state = FileState.UNLOADED;
        return;
      case FileImpl.HASH:
        this._hash = void 0;
        return;
      case FileImpl.MIME_TYPE:
        this._mimeType = void 0;
        return;
      case FileImpl.SIZE:
        this._size = void 0;
        return;
      case FileImpl.CONTENT:
        this._content = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class StorageFactory extends BasicEFactory {
  // Singleton instance
  static eINSTANCE = new StorageFactory();
  constructor() {
    super();
    this.setEPackage(StoragePackage.eINSTANCE);
  }
  /**
   * Create a new Workspace instance
   */
  createWorkspace() {
    return new WorkspaceImpl();
  }
  /**
   * Create a new LocalRepository instance
   */
  createLocalRepository() {
    return new LocalRepositoryImpl();
  }
  /**
   * Create a new GitRepository instance
   */
  createGitRepository() {
    return new GitRepositoryImpl();
  }
  /**
   * Create a new Branch instance
   */
  createBranch() {
    return new BranchImpl();
  }
  /**
   * Create a new Commit instance
   */
  createCommit() {
    return new CommitImpl();
  }
  /**
   * Create a new Folder instance
   */
  createFolder() {
    return new FolderImpl();
  }
  /**
   * Create a new File instance
   */
  createFile() {
    return new FileImpl();
  }
  /**
   * Create an instance of the given class
   */
  create(eClass) {
    switch (eClass.getName()) {
      case "Workspace":
        return this.createWorkspace();
      case "LocalRepository":
        return this.createLocalRepository();
      case "GitRepository":
        return this.createGitRepository();
      case "Branch":
        return this.createBranch();
      case "Commit":
        return this.createCommit();
      case "Folder":
        return this.createFolder();
      case "File":
        return this.createFile();
      default:
        throw new Error(`Unknown class: ${eClass.getName()}`);
    }
  }
}

export { BranchImpl, CommitImpl, FileImpl, FileState, FolderImpl, GitProvider, GitRepositoryImpl, LocalRepositoryImpl, RepositoryState, StorageFactory, StoragePackage, WorkspaceImpl, getFileState, getFileStateByLiteral, getGitProvider, getGitProviderByLiteral, getRepositoryState, getRepositoryStateByLiteral };
//# sourceMappingURL=index.js.map
