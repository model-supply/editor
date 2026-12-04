const { computed: computed$1, ref: ref$1, nextTick, shallowRef: shallowRef$1, inject, markRaw, onMounted, watchEffect, watch, defineComponent: defineComponent$1, h, toRaw: toRaw$1, createApp } = __tsm__.require('vue');
const { shallowRef, ref, computed, toRaw, triggerRef, defineComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createCommentVNode, normalizeClass, unref, Fragment, renderList, withModifiers, withDirectives, withKeys, isRef, vModelText, createTextVNode, createBlock, resolveDynamicComponent, withCtx, mergeProps, createVNode } = __tsm__.require('vue');
const { Dialog, InputText, Dropdown, Button, PrimeVue, Aura, Tooltip } = __tsm__.require('primevue');
const { BasicEObject, createBasicEList, createContainmentEList, BasicEFactory, BasicEPackage, EPackageRegistry, BasicEClass, BasicEAttribute, BasicEReference, BasicEEnum, BasicEEnumLiteral, BasicEAnnotation, getEcorePackage, BasicResourceSet, XMIResource, URI } = __tsm__.require('@emfts/core');
import { iconProviderRegistry, CUSTOM_ICONS_PROVIDER_ID, CustomIconProvider, loadFromEditorConfig, getSharedViews } from 'ui-instance-tree';
import { useSharedProblemsService, ProblemsPanel } from 'ui-problems-panel';
import { SearchDialog } from 'ui-search';
const { serviceId, bind, unbind, component } = __tsm__.require('@eclipse-daanse/tsm');
const { createRouter, createWebHistory } = __tsm__.require('vue-router');

class EditorConfigImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static ID = 0;
  static NAME = 1;
  static DESCRIPTION = 2;
  static CONFIG_FILE_EXTENSIONS = 3;
  static ENABLED = 4;
  static MODEL_SOURCES = 5;
  static MODEL_REPOSITORIES = 6;
  static INSTANCE_SOURCES = 7;
  static IMPORT_RULES = 8;
  static LOAD_PROFILES = 9;
  static EDITOR_BINDINGS = 10;
  static ICON_MAPPINGS = 11;
  static LABEL_RULES = 12;
  static HIGHLIGHT_RULES = 13;
  static DECORATOR_RULES = 14;
  static SORT_RULES = 15;
  static FEATURE_RULES = 16;
  static QUICK_ACTIONS = 17;
  static ACTIONS = 18;
  static EVENT_MAPPINGS = 19;
  static REFERENCE_SELECTION_RULES = 20;
  static STORAGE_LOCATION_RULES = 21;
  static NAMESPACE_MAPPINGS = 22;
  static UI_DEFAULTS = 23;
  static LAYOUT_CONFIG = 24;
  static TREE_VIEWS = 25;
  static ACTIVE_VIEW_ID = 26;
  static PACKAGE_RESOLVER_CHAIN = 27;
  static ATLAS_CONNECTIONS = 28;
  static CUSTOM_ICON_LIBRARIES = 29;
  static FIELD_RULES = 30;
  // Private fields
  _id;
  _name;
  _description;
  _configFileExtensions;
  _enabled = true;
  _modelSources;
  _modelRepositories;
  _instanceSources;
  _importRules;
  _loadProfiles;
  _editorBindings;
  _iconMappings;
  _labelRules;
  _highlightRules;
  _decoratorRules;
  _sortRules;
  _featureRules;
  _quickActions;
  _actions;
  _eventMappings;
  _referenceSelectionRules;
  _storageLocationRules;
  _namespaceMappings;
  _uiDefaults;
  _layoutConfig;
  _treeViews;
  _activeViewId;
  _packageResolverChain;
  _atlasConnections;
  _customIconLibraries;
  _fieldRules;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.EDITOR_CONFIG;
  }
  // Getters and Setters
  get id() {
    return this._id;
  }
  set id(value) {
    const oldValue = this._id;
    this._id = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EditorConfigImpl.ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EditorConfigImpl.ID,
        merge: () => false
      });
    }
  }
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
        getFeature: () => this.eClass().getEStructuralFeature(EditorConfigImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EditorConfigImpl.NAME,
        merge: () => false
      });
    }
  }
  get description() {
    return this._description;
  }
  set description(value) {
    const oldValue = this._description;
    this._description = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EditorConfigImpl.DESCRIPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EditorConfigImpl.DESCRIPTION,
        merge: () => false
      });
    }
  }
  get configFileExtensions() {
    if (!this._configFileExtensions) {
      this._configFileExtensions = createBasicEList(this, this.eClass().getEStructuralFeature("configFileExtensions"));
    }
    return this._configFileExtensions;
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(value) {
    const oldValue = this._enabled;
    this._enabled = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EditorConfigImpl.ENABLED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EditorConfigImpl.ENABLED,
        merge: () => false
      });
    }
  }
  get modelSources() {
    if (!this._modelSources) {
      this._modelSources = createContainmentEList(this, this.eClass().getEStructuralFeature("modelSources"));
    }
    return this._modelSources;
  }
  get modelRepositories() {
    if (!this._modelRepositories) {
      this._modelRepositories = createContainmentEList(this, this.eClass().getEStructuralFeature("modelRepositories"));
    }
    return this._modelRepositories;
  }
  get instanceSources() {
    if (!this._instanceSources) {
      this._instanceSources = createContainmentEList(this, this.eClass().getEStructuralFeature("instanceSources"));
    }
    return this._instanceSources;
  }
  get importRules() {
    if (!this._importRules) {
      this._importRules = createContainmentEList(this, this.eClass().getEStructuralFeature("importRules"));
    }
    return this._importRules;
  }
  get loadProfiles() {
    if (!this._loadProfiles) {
      this._loadProfiles = createContainmentEList(this, this.eClass().getEStructuralFeature("loadProfiles"));
    }
    return this._loadProfiles;
  }
  get editorBindings() {
    if (!this._editorBindings) {
      this._editorBindings = createContainmentEList(this, this.eClass().getEStructuralFeature("editorBindings"));
    }
    return this._editorBindings;
  }
  get iconMappings() {
    if (!this._iconMappings) {
      this._iconMappings = createContainmentEList(this, this.eClass().getEStructuralFeature("iconMappings"));
    }
    return this._iconMappings;
  }
  get labelRules() {
    if (!this._labelRules) {
      this._labelRules = createContainmentEList(this, this.eClass().getEStructuralFeature("labelRules"));
    }
    return this._labelRules;
  }
  get highlightRules() {
    if (!this._highlightRules) {
      this._highlightRules = createContainmentEList(this, this.eClass().getEStructuralFeature("highlightRules"));
    }
    return this._highlightRules;
  }
  get decoratorRules() {
    if (!this._decoratorRules) {
      this._decoratorRules = createContainmentEList(this, this.eClass().getEStructuralFeature("decoratorRules"));
    }
    return this._decoratorRules;
  }
  get sortRules() {
    if (!this._sortRules) {
      this._sortRules = createContainmentEList(this, this.eClass().getEStructuralFeature("sortRules"));
    }
    return this._sortRules;
  }
  get featureRules() {
    if (!this._featureRules) {
      this._featureRules = createContainmentEList(this, this.eClass().getEStructuralFeature("featureRules"));
    }
    return this._featureRules;
  }
  get quickActions() {
    if (!this._quickActions) {
      this._quickActions = createContainmentEList(this, this.eClass().getEStructuralFeature("quickActions"));
    }
    return this._quickActions;
  }
  get actions() {
    if (!this._actions) {
      this._actions = createContainmentEList(this, this.eClass().getEStructuralFeature("actions"));
    }
    return this._actions;
  }
  get eventMappings() {
    if (!this._eventMappings) {
      this._eventMappings = createContainmentEList(this, this.eClass().getEStructuralFeature("eventMappings"));
    }
    return this._eventMappings;
  }
  get referenceSelectionRules() {
    if (!this._referenceSelectionRules) {
      this._referenceSelectionRules = createContainmentEList(this, this.eClass().getEStructuralFeature("referenceSelectionRules"));
    }
    return this._referenceSelectionRules;
  }
  get storageLocationRules() {
    if (!this._storageLocationRules) {
      this._storageLocationRules = createContainmentEList(this, this.eClass().getEStructuralFeature("storageLocationRules"));
    }
    return this._storageLocationRules;
  }
  get namespaceMappings() {
    if (!this._namespaceMappings) {
      this._namespaceMappings = createContainmentEList(this, this.eClass().getEStructuralFeature("namespaceMappings"));
    }
    return this._namespaceMappings;
  }
  get uiDefaults() {
    return this._uiDefaults;
  }
  set uiDefaults(value) {
    const oldValue = this._uiDefaults;
    this._uiDefaults = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EditorConfigImpl.UI_DEFAULTS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EditorConfigImpl.UI_DEFAULTS,
        merge: () => false
      });
    }
  }
  get layoutConfig() {
    return this._layoutConfig;
  }
  set layoutConfig(value) {
    const oldValue = this._layoutConfig;
    this._layoutConfig = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EditorConfigImpl.LAYOUT_CONFIG),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EditorConfigImpl.LAYOUT_CONFIG,
        merge: () => false
      });
    }
  }
  get treeViews() {
    if (!this._treeViews) {
      this._treeViews = createContainmentEList(this, this.eClass().getEStructuralFeature("treeViews"));
    }
    return this._treeViews;
  }
  get activeViewId() {
    return this._activeViewId;
  }
  set activeViewId(value) {
    const oldValue = this._activeViewId;
    this._activeViewId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EditorConfigImpl.ACTIVE_VIEW_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EditorConfigImpl.ACTIVE_VIEW_ID,
        merge: () => false
      });
    }
  }
  get packageResolverChain() {
    return this._packageResolverChain;
  }
  set packageResolverChain(value) {
    const oldValue = this._packageResolverChain;
    this._packageResolverChain = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EditorConfigImpl.PACKAGE_RESOLVER_CHAIN),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EditorConfigImpl.PACKAGE_RESOLVER_CHAIN,
        merge: () => false
      });
    }
  }
  get atlasConnections() {
    if (!this._atlasConnections) {
      this._atlasConnections = createContainmentEList(this, this.eClass().getEStructuralFeature("atlasConnections"));
    }
    return this._atlasConnections;
  }
  get customIconLibraries() {
    if (!this._customIconLibraries) {
      this._customIconLibraries = createContainmentEList(this, this.eClass().getEStructuralFeature("customIconLibraries"));
    }
    return this._customIconLibraries;
  }
  get fieldRules() {
    if (!this._fieldRules) {
      this._fieldRules = createContainmentEList(this, this.eClass().getEStructuralFeature("fieldRules"));
    }
    return this._fieldRules;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case EditorConfigImpl.ID:
        return this.id;
      case EditorConfigImpl.NAME:
        return this.name;
      case EditorConfigImpl.DESCRIPTION:
        return this.description;
      case EditorConfigImpl.CONFIG_FILE_EXTENSIONS:
        return this.configFileExtensions;
      case EditorConfigImpl.ENABLED:
        return this.enabled;
      case EditorConfigImpl.MODEL_SOURCES:
        return this.modelSources;
      case EditorConfigImpl.MODEL_REPOSITORIES:
        return this.modelRepositories;
      case EditorConfigImpl.INSTANCE_SOURCES:
        return this.instanceSources;
      case EditorConfigImpl.IMPORT_RULES:
        return this.importRules;
      case EditorConfigImpl.LOAD_PROFILES:
        return this.loadProfiles;
      case EditorConfigImpl.EDITOR_BINDINGS:
        return this.editorBindings;
      case EditorConfigImpl.ICON_MAPPINGS:
        return this.iconMappings;
      case EditorConfigImpl.LABEL_RULES:
        return this.labelRules;
      case EditorConfigImpl.HIGHLIGHT_RULES:
        return this.highlightRules;
      case EditorConfigImpl.DECORATOR_RULES:
        return this.decoratorRules;
      case EditorConfigImpl.SORT_RULES:
        return this.sortRules;
      case EditorConfigImpl.FEATURE_RULES:
        return this.featureRules;
      case EditorConfigImpl.QUICK_ACTIONS:
        return this.quickActions;
      case EditorConfigImpl.ACTIONS:
        return this.actions;
      case EditorConfigImpl.EVENT_MAPPINGS:
        return this.eventMappings;
      case EditorConfigImpl.REFERENCE_SELECTION_RULES:
        return this.referenceSelectionRules;
      case EditorConfigImpl.STORAGE_LOCATION_RULES:
        return this.storageLocationRules;
      case EditorConfigImpl.NAMESPACE_MAPPINGS:
        return this.namespaceMappings;
      case EditorConfigImpl.UI_DEFAULTS:
        return this.uiDefaults;
      case EditorConfigImpl.LAYOUT_CONFIG:
        return this.layoutConfig;
      case EditorConfigImpl.TREE_VIEWS:
        return this.treeViews;
      case EditorConfigImpl.ACTIVE_VIEW_ID:
        return this.activeViewId;
      case EditorConfigImpl.PACKAGE_RESOLVER_CHAIN:
        return this.packageResolverChain;
      case EditorConfigImpl.ATLAS_CONNECTIONS:
        return this.atlasConnections;
      case EditorConfigImpl.CUSTOM_ICON_LIBRARIES:
        return this.customIconLibraries;
      case EditorConfigImpl.FIELD_RULES:
        return this.fieldRules;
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
      case EditorConfigImpl.ID:
        this.id = newValue;
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.DESCRIPTION:
        this.description = newValue;
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.CONFIG_FILE_EXTENSIONS:
        this.configFileExtensions.clear();
        this.configFileExtensions.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.ENABLED:
        this.enabled = newValue;
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.MODEL_SOURCES:
        this.modelSources.clear();
        this.modelSources.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.MODEL_REPOSITORIES:
        this.modelRepositories.clear();
        this.modelRepositories.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.INSTANCE_SOURCES:
        this.instanceSources.clear();
        this.instanceSources.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.IMPORT_RULES:
        this.importRules.clear();
        this.importRules.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.LOAD_PROFILES:
        this.loadProfiles.clear();
        this.loadProfiles.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.EDITOR_BINDINGS:
        this.editorBindings.clear();
        this.editorBindings.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.ICON_MAPPINGS:
        this.iconMappings.clear();
        this.iconMappings.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.LABEL_RULES:
        this.labelRules.clear();
        this.labelRules.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.HIGHLIGHT_RULES:
        this.highlightRules.clear();
        this.highlightRules.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.DECORATOR_RULES:
        this.decoratorRules.clear();
        this.decoratorRules.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.SORT_RULES:
        this.sortRules.clear();
        this.sortRules.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.FEATURE_RULES:
        this.featureRules.clear();
        this.featureRules.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.QUICK_ACTIONS:
        this.quickActions.clear();
        this.quickActions.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.ACTIONS:
        this.actions.clear();
        this.actions.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.EVENT_MAPPINGS:
        this.eventMappings.clear();
        this.eventMappings.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.REFERENCE_SELECTION_RULES:
        this.referenceSelectionRules.clear();
        this.referenceSelectionRules.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.STORAGE_LOCATION_RULES:
        this.storageLocationRules.clear();
        this.storageLocationRules.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.NAMESPACE_MAPPINGS:
        this.namespaceMappings.clear();
        this.namespaceMappings.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.UI_DEFAULTS:
        this.uiDefaults = newValue;
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.LAYOUT_CONFIG:
        this.layoutConfig = newValue;
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.TREE_VIEWS:
        this.treeViews.clear();
        this.treeViews.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.ACTIVE_VIEW_ID:
        this.activeViewId = newValue;
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.PACKAGE_RESOLVER_CHAIN:
        this.packageResolverChain = newValue;
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.ATLAS_CONNECTIONS:
        this.atlasConnections.clear();
        this.atlasConnections.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.CUSTOM_ICON_LIBRARIES:
        this.customIconLibraries.clear();
        this.customIconLibraries.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EditorConfigImpl.FIELD_RULES:
        this.fieldRules.clear();
        this.fieldRules.addAll(newValue);
        super.eSet(feature, newValue);
        break;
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
      case EditorConfigImpl.ID:
        return this._id !== void 0;
      case EditorConfigImpl.NAME:
        return this._name !== void 0;
      case EditorConfigImpl.DESCRIPTION:
        return this._description !== void 0;
      case EditorConfigImpl.CONFIG_FILE_EXTENSIONS:
        return this._configFileExtensions !== void 0 && !this._configFileExtensions.isEmpty();
      case EditorConfigImpl.ENABLED:
        return this._enabled !== true;
      case EditorConfigImpl.MODEL_SOURCES:
        return this._modelSources !== void 0 && !this._modelSources.isEmpty();
      case EditorConfigImpl.MODEL_REPOSITORIES:
        return this._modelRepositories !== void 0 && !this._modelRepositories.isEmpty();
      case EditorConfigImpl.INSTANCE_SOURCES:
        return this._instanceSources !== void 0 && !this._instanceSources.isEmpty();
      case EditorConfigImpl.IMPORT_RULES:
        return this._importRules !== void 0 && !this._importRules.isEmpty();
      case EditorConfigImpl.LOAD_PROFILES:
        return this._loadProfiles !== void 0 && !this._loadProfiles.isEmpty();
      case EditorConfigImpl.EDITOR_BINDINGS:
        return this._editorBindings !== void 0 && !this._editorBindings.isEmpty();
      case EditorConfigImpl.ICON_MAPPINGS:
        return this._iconMappings !== void 0 && !this._iconMappings.isEmpty();
      case EditorConfigImpl.LABEL_RULES:
        return this._labelRules !== void 0 && !this._labelRules.isEmpty();
      case EditorConfigImpl.HIGHLIGHT_RULES:
        return this._highlightRules !== void 0 && !this._highlightRules.isEmpty();
      case EditorConfigImpl.DECORATOR_RULES:
        return this._decoratorRules !== void 0 && !this._decoratorRules.isEmpty();
      case EditorConfigImpl.SORT_RULES:
        return this._sortRules !== void 0 && !this._sortRules.isEmpty();
      case EditorConfigImpl.FEATURE_RULES:
        return this._featureRules !== void 0 && !this._featureRules.isEmpty();
      case EditorConfigImpl.QUICK_ACTIONS:
        return this._quickActions !== void 0 && !this._quickActions.isEmpty();
      case EditorConfigImpl.ACTIONS:
        return this._actions !== void 0 && !this._actions.isEmpty();
      case EditorConfigImpl.EVENT_MAPPINGS:
        return this._eventMappings !== void 0 && !this._eventMappings.isEmpty();
      case EditorConfigImpl.REFERENCE_SELECTION_RULES:
        return this._referenceSelectionRules !== void 0 && !this._referenceSelectionRules.isEmpty();
      case EditorConfigImpl.STORAGE_LOCATION_RULES:
        return this._storageLocationRules !== void 0 && !this._storageLocationRules.isEmpty();
      case EditorConfigImpl.NAMESPACE_MAPPINGS:
        return this._namespaceMappings !== void 0 && !this._namespaceMappings.isEmpty();
      case EditorConfigImpl.UI_DEFAULTS:
        return this._uiDefaults !== void 0;
      case EditorConfigImpl.LAYOUT_CONFIG:
        return this._layoutConfig !== void 0;
      case EditorConfigImpl.TREE_VIEWS:
        return this._treeViews !== void 0 && !this._treeViews.isEmpty();
      case EditorConfigImpl.ACTIVE_VIEW_ID:
        return this._activeViewId !== void 0;
      case EditorConfigImpl.PACKAGE_RESOLVER_CHAIN:
        return this._packageResolverChain !== void 0;
      case EditorConfigImpl.ATLAS_CONNECTIONS:
        return this._atlasConnections !== void 0 && !this._atlasConnections.isEmpty();
      case EditorConfigImpl.CUSTOM_ICON_LIBRARIES:
        return this._customIconLibraries !== void 0 && !this._customIconLibraries.isEmpty();
      case EditorConfigImpl.FIELD_RULES:
        return this._fieldRules !== void 0 && !this._fieldRules.isEmpty();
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
      case EditorConfigImpl.ID:
        this._id = void 0;
        return;
      case EditorConfigImpl.NAME:
        this._name = void 0;
        return;
      case EditorConfigImpl.DESCRIPTION:
        this._description = void 0;
        return;
      case EditorConfigImpl.CONFIG_FILE_EXTENSIONS:
        if (this._configFileExtensions) this._configFileExtensions.clear();
        return;
      case EditorConfigImpl.ENABLED:
        this._enabled = true;
        return;
      case EditorConfigImpl.MODEL_SOURCES:
        if (this._modelSources) this._modelSources.clear();
        return;
      case EditorConfigImpl.MODEL_REPOSITORIES:
        if (this._modelRepositories) this._modelRepositories.clear();
        return;
      case EditorConfigImpl.INSTANCE_SOURCES:
        if (this._instanceSources) this._instanceSources.clear();
        return;
      case EditorConfigImpl.IMPORT_RULES:
        if (this._importRules) this._importRules.clear();
        return;
      case EditorConfigImpl.LOAD_PROFILES:
        if (this._loadProfiles) this._loadProfiles.clear();
        return;
      case EditorConfigImpl.EDITOR_BINDINGS:
        if (this._editorBindings) this._editorBindings.clear();
        return;
      case EditorConfigImpl.ICON_MAPPINGS:
        if (this._iconMappings) this._iconMappings.clear();
        return;
      case EditorConfigImpl.LABEL_RULES:
        if (this._labelRules) this._labelRules.clear();
        return;
      case EditorConfigImpl.HIGHLIGHT_RULES:
        if (this._highlightRules) this._highlightRules.clear();
        return;
      case EditorConfigImpl.DECORATOR_RULES:
        if (this._decoratorRules) this._decoratorRules.clear();
        return;
      case EditorConfigImpl.SORT_RULES:
        if (this._sortRules) this._sortRules.clear();
        return;
      case EditorConfigImpl.FEATURE_RULES:
        if (this._featureRules) this._featureRules.clear();
        return;
      case EditorConfigImpl.QUICK_ACTIONS:
        if (this._quickActions) this._quickActions.clear();
        return;
      case EditorConfigImpl.ACTIONS:
        if (this._actions) this._actions.clear();
        return;
      case EditorConfigImpl.EVENT_MAPPINGS:
        if (this._eventMappings) this._eventMappings.clear();
        return;
      case EditorConfigImpl.REFERENCE_SELECTION_RULES:
        if (this._referenceSelectionRules) this._referenceSelectionRules.clear();
        return;
      case EditorConfigImpl.STORAGE_LOCATION_RULES:
        if (this._storageLocationRules) this._storageLocationRules.clear();
        return;
      case EditorConfigImpl.NAMESPACE_MAPPINGS:
        if (this._namespaceMappings) this._namespaceMappings.clear();
        return;
      case EditorConfigImpl.UI_DEFAULTS:
        this._uiDefaults = void 0;
        return;
      case EditorConfigImpl.LAYOUT_CONFIG:
        this._layoutConfig = void 0;
        return;
      case EditorConfigImpl.TREE_VIEWS:
        if (this._treeViews) this._treeViews.clear();
        return;
      case EditorConfigImpl.ACTIVE_VIEW_ID:
        this._activeViewId = void 0;
        return;
      case EditorConfigImpl.PACKAGE_RESOLVER_CHAIN:
        this._packageResolverChain = void 0;
        return;
      case EditorConfigImpl.ATLAS_CONNECTIONS:
        if (this._atlasConnections) this._atlasConnections.clear();
        return;
      case EditorConfigImpl.CUSTOM_ICON_LIBRARIES:
        if (this._customIconLibraries) this._customIconLibraries.clear();
        return;
      case EditorConfigImpl.FIELD_RULES:
        if (this._fieldRules) this._fieldRules.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class CwmWorkspaceConfigImpl extends EditorConfigImpl {
  // Feature ID Constants (eLiterals)
  static ASPECTS = 31;
  // Private fields
  _aspects;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.CWM_WORKSPACE_CONFIG;
  }
  // Getters and Setters
  get aspects() {
    if (!this._aspects) {
      this._aspects = createBasicEList(this, this.eClass().getEStructuralFeature("aspects"));
    }
    return this._aspects;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case CwmWorkspaceConfigImpl.ASPECTS:
        return this.aspects;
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
      case CwmWorkspaceConfigImpl.ASPECTS:
        this.aspects.clear();
        this.aspects.addAll(newValue);
        super.eSet(feature, newValue);
        break;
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
      case CwmWorkspaceConfigImpl.ASPECTS:
        return this._aspects !== void 0 && !this._aspects.isEmpty();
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
      case CwmWorkspaceConfigImpl.ASPECTS:
        if (this._aspects) this._aspects.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class FieldRuleImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static CLASS_NS_URI = 0;
  static CLASS_NAME = 1;
  static ATTRIBUTE_NAME = 2;
  static INCLUDE_SUBCLASSES = 3;
  static SUGGESTIONS = 4;
  static UI_DEFAULT = 5;
  static BACKEND_DEFAULT = 6;
  static HIDDEN = 7;
  static HEAD = 8;
  static INSTANCE_SOURCE = 9;
  // Private fields
  _classNsUri;
  _className;
  _attributeName;
  _includeSubclasses = false;
  _suggestions;
  _uiDefault;
  _backendDefault;
  _hidden = false;
  _head = false;
  _instanceSource;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.FIELD_RULE;
  }
  // Getters and Setters
  get classNsUri() {
    return this._classNsUri;
  }
  set classNsUri(value) {
    const oldValue = this._classNsUri;
    this._classNsUri = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FieldRuleImpl.CLASS_NS_URI),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FieldRuleImpl.CLASS_NS_URI,
        merge: () => false
      });
    }
  }
  get className() {
    return this._className;
  }
  set className(value) {
    const oldValue = this._className;
    this._className = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FieldRuleImpl.CLASS_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FieldRuleImpl.CLASS_NAME,
        merge: () => false
      });
    }
  }
  get attributeName() {
    return this._attributeName;
  }
  set attributeName(value) {
    const oldValue = this._attributeName;
    this._attributeName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FieldRuleImpl.ATTRIBUTE_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FieldRuleImpl.ATTRIBUTE_NAME,
        merge: () => false
      });
    }
  }
  get includeSubclasses() {
    return this._includeSubclasses;
  }
  set includeSubclasses(value) {
    const oldValue = this._includeSubclasses;
    this._includeSubclasses = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FieldRuleImpl.INCLUDE_SUBCLASSES),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FieldRuleImpl.INCLUDE_SUBCLASSES,
        merge: () => false
      });
    }
  }
  get suggestions() {
    if (!this._suggestions) {
      this._suggestions = createBasicEList(this, this.eClass().getEStructuralFeature("suggestions"));
    }
    return this._suggestions;
  }
  get uiDefault() {
    return this._uiDefault;
  }
  set uiDefault(value) {
    const oldValue = this._uiDefault;
    this._uiDefault = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FieldRuleImpl.UI_DEFAULT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FieldRuleImpl.UI_DEFAULT,
        merge: () => false
      });
    }
  }
  get backendDefault() {
    return this._backendDefault;
  }
  set backendDefault(value) {
    const oldValue = this._backendDefault;
    this._backendDefault = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FieldRuleImpl.BACKEND_DEFAULT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FieldRuleImpl.BACKEND_DEFAULT,
        merge: () => false
      });
    }
  }
  get hidden() {
    return this._hidden;
  }
  set hidden(value) {
    const oldValue = this._hidden;
    this._hidden = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FieldRuleImpl.HIDDEN),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FieldRuleImpl.HIDDEN,
        merge: () => false
      });
    }
  }
  get head() {
    return this._head;
  }
  set head(value) {
    const oldValue = this._head;
    this._head = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FieldRuleImpl.HEAD),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FieldRuleImpl.HEAD,
        merge: () => false
      });
    }
  }
  get instanceSource() {
    return this._instanceSource;
  }
  set instanceSource(value) {
    const oldValue = this._instanceSource;
    this._instanceSource = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FieldRuleImpl.INSTANCE_SOURCE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FieldRuleImpl.INSTANCE_SOURCE,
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
      case FieldRuleImpl.CLASS_NS_URI:
        return this.classNsUri;
      case FieldRuleImpl.CLASS_NAME:
        return this.className;
      case FieldRuleImpl.ATTRIBUTE_NAME:
        return this.attributeName;
      case FieldRuleImpl.INCLUDE_SUBCLASSES:
        return this.includeSubclasses;
      case FieldRuleImpl.SUGGESTIONS:
        return this.suggestions;
      case FieldRuleImpl.UI_DEFAULT:
        return this.uiDefault;
      case FieldRuleImpl.BACKEND_DEFAULT:
        return this.backendDefault;
      case FieldRuleImpl.HIDDEN:
        return this.hidden;
      case FieldRuleImpl.HEAD:
        return this.head;
      case FieldRuleImpl.INSTANCE_SOURCE:
        return this.instanceSource;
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
      case FieldRuleImpl.CLASS_NS_URI:
        this.classNsUri = newValue;
        super.eSet(feature, newValue);
        break;
      case FieldRuleImpl.CLASS_NAME:
        this.className = newValue;
        super.eSet(feature, newValue);
        break;
      case FieldRuleImpl.ATTRIBUTE_NAME:
        this.attributeName = newValue;
        super.eSet(feature, newValue);
        break;
      case FieldRuleImpl.INCLUDE_SUBCLASSES:
        this.includeSubclasses = newValue;
        super.eSet(feature, newValue);
        break;
      case FieldRuleImpl.SUGGESTIONS:
        this.suggestions.clear();
        this.suggestions.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case FieldRuleImpl.UI_DEFAULT:
        this.uiDefault = newValue;
        super.eSet(feature, newValue);
        break;
      case FieldRuleImpl.BACKEND_DEFAULT:
        this.backendDefault = newValue;
        super.eSet(feature, newValue);
        break;
      case FieldRuleImpl.HIDDEN:
        this.hidden = newValue;
        super.eSet(feature, newValue);
        break;
      case FieldRuleImpl.HEAD:
        this.head = newValue;
        super.eSet(feature, newValue);
        break;
      case FieldRuleImpl.INSTANCE_SOURCE:
        this.instanceSource = newValue;
        super.eSet(feature, newValue);
        break;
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
      case FieldRuleImpl.CLASS_NS_URI:
        return this._classNsUri !== void 0;
      case FieldRuleImpl.CLASS_NAME:
        return this._className !== void 0;
      case FieldRuleImpl.ATTRIBUTE_NAME:
        return this._attributeName !== void 0;
      case FieldRuleImpl.INCLUDE_SUBCLASSES:
        return this._includeSubclasses !== false;
      case FieldRuleImpl.SUGGESTIONS:
        return this._suggestions !== void 0 && !this._suggestions.isEmpty();
      case FieldRuleImpl.UI_DEFAULT:
        return this._uiDefault !== void 0;
      case FieldRuleImpl.BACKEND_DEFAULT:
        return this._backendDefault !== void 0;
      case FieldRuleImpl.HIDDEN:
        return this._hidden !== false;
      case FieldRuleImpl.HEAD:
        return this._head !== false;
      case FieldRuleImpl.INSTANCE_SOURCE:
        return this._instanceSource !== void 0;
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
      case FieldRuleImpl.CLASS_NS_URI:
        this._classNsUri = void 0;
        return;
      case FieldRuleImpl.CLASS_NAME:
        this._className = void 0;
        return;
      case FieldRuleImpl.ATTRIBUTE_NAME:
        this._attributeName = void 0;
        return;
      case FieldRuleImpl.INCLUDE_SUBCLASSES:
        this._includeSubclasses = false;
        return;
      case FieldRuleImpl.SUGGESTIONS:
        if (this._suggestions) this._suggestions.clear();
        return;
      case FieldRuleImpl.UI_DEFAULT:
        this._uiDefault = void 0;
        return;
      case FieldRuleImpl.BACKEND_DEFAULT:
        this._backendDefault = void 0;
        return;
      case FieldRuleImpl.HIDDEN:
        this._hidden = false;
        return;
      case FieldRuleImpl.HEAD:
        this._head = false;
        return;
      case FieldRuleImpl.INSTANCE_SOURCE:
        this._instanceSource = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const ModelSourceKind = {
  ECORE: "ECORE",
  GENMODEL: "GENMODEL",
  XMI: "XMI",
  EMF_PACKAGE_CLASS: "EMF_PACKAGE_CLASS",
  CUSTOM: "CUSTOM"
};

const ResolutionStrategy = {
  RELATIVE_TO_CONFIG: "RELATIVE_TO_CONFIG",
  RELATIVE_TO_WORKSPACE: "RELATIVE_TO_WORKSPACE",
  ABSOLUTE_OR_URI: "ABSOLUTE_OR_URI"
};

class ModelSourceImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static ID = 0;
  static NAME = 1;
  static KIND = 2;
  static LOCATION = 3;
  static RESOLUTION = 4;
  static REGISTER_PACKAGES = 5;
  static ENABLED = 6;
  // Private fields
  _id;
  _name;
  _kind = ModelSourceKind.ECORE;
  _location;
  _resolution = ResolutionStrategy.RELATIVE_TO_CONFIG;
  _registerPackages = true;
  _enabled = true;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.MODEL_SOURCE;
  }
  // Getters and Setters
  get id() {
    return this._id;
  }
  set id(value) {
    const oldValue = this._id;
    this._id = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ModelSourceImpl.ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ModelSourceImpl.ID,
        merge: () => false
      });
    }
  }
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
        getFeature: () => this.eClass().getEStructuralFeature(ModelSourceImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ModelSourceImpl.NAME,
        merge: () => false
      });
    }
  }
  get kind() {
    return this._kind;
  }
  set kind(value) {
    const oldValue = this._kind;
    this._kind = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ModelSourceImpl.KIND),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ModelSourceImpl.KIND,
        merge: () => false
      });
    }
  }
  get location() {
    return this._location;
  }
  set location(value) {
    const oldValue = this._location;
    this._location = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ModelSourceImpl.LOCATION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ModelSourceImpl.LOCATION,
        merge: () => false
      });
    }
  }
  get resolution() {
    return this._resolution;
  }
  set resolution(value) {
    const oldValue = this._resolution;
    this._resolution = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ModelSourceImpl.RESOLUTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ModelSourceImpl.RESOLUTION,
        merge: () => false
      });
    }
  }
  get registerPackages() {
    return this._registerPackages;
  }
  set registerPackages(value) {
    const oldValue = this._registerPackages;
    this._registerPackages = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ModelSourceImpl.REGISTER_PACKAGES),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ModelSourceImpl.REGISTER_PACKAGES,
        merge: () => false
      });
    }
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(value) {
    const oldValue = this._enabled;
    this._enabled = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ModelSourceImpl.ENABLED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ModelSourceImpl.ENABLED,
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
      case ModelSourceImpl.ID:
        return this.id;
      case ModelSourceImpl.NAME:
        return this.name;
      case ModelSourceImpl.KIND:
        return this.kind;
      case ModelSourceImpl.LOCATION:
        return this.location;
      case ModelSourceImpl.RESOLUTION:
        return this.resolution;
      case ModelSourceImpl.REGISTER_PACKAGES:
        return this.registerPackages;
      case ModelSourceImpl.ENABLED:
        return this.enabled;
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
      case ModelSourceImpl.ID:
        this.id = newValue;
        super.eSet(feature, newValue);
        break;
      case ModelSourceImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case ModelSourceImpl.KIND:
        this.kind = newValue;
        super.eSet(feature, newValue);
        break;
      case ModelSourceImpl.LOCATION:
        this.location = newValue;
        super.eSet(feature, newValue);
        break;
      case ModelSourceImpl.RESOLUTION:
        this.resolution = newValue;
        super.eSet(feature, newValue);
        break;
      case ModelSourceImpl.REGISTER_PACKAGES:
        this.registerPackages = newValue;
        super.eSet(feature, newValue);
        break;
      case ModelSourceImpl.ENABLED:
        this.enabled = newValue;
        super.eSet(feature, newValue);
        break;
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
      case ModelSourceImpl.ID:
        return this._id !== void 0;
      case ModelSourceImpl.NAME:
        return this._name !== void 0;
      case ModelSourceImpl.KIND:
        return this._kind !== ModelSourceKind.ECORE;
      case ModelSourceImpl.LOCATION:
        return this._location !== void 0;
      case ModelSourceImpl.RESOLUTION:
        return this._resolution !== ResolutionStrategy.RELATIVE_TO_CONFIG;
      case ModelSourceImpl.REGISTER_PACKAGES:
        return this._registerPackages !== true;
      case ModelSourceImpl.ENABLED:
        return this._enabled !== true;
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
      case ModelSourceImpl.ID:
        this._id = void 0;
        return;
      case ModelSourceImpl.NAME:
        this._name = void 0;
        return;
      case ModelSourceImpl.KIND:
        this._kind = ModelSourceKind.ECORE;
        return;
      case ModelSourceImpl.LOCATION:
        this._location = void 0;
        return;
      case ModelSourceImpl.RESOLUTION:
        this._resolution = ResolutionStrategy.RELATIVE_TO_CONFIG;
        return;
      case ModelSourceImpl.REGISTER_PACKAGES:
        this._registerPackages = true;
        return;
      case ModelSourceImpl.ENABLED:
        this._enabled = true;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class InstanceSourceImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static ID = 0;
  static NAME = 1;
  static LOCATION = 2;
  static RESOLUTION = 3;
  static ENABLED = 4;
  // Private fields
  _id;
  _name;
  _location;
  _resolution = ResolutionStrategy.RELATIVE_TO_CONFIG;
  _enabled = true;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.INSTANCE_SOURCE;
  }
  // Getters and Setters
  get id() {
    return this._id;
  }
  set id(value) {
    const oldValue = this._id;
    this._id = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(InstanceSourceImpl.ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => InstanceSourceImpl.ID,
        merge: () => false
      });
    }
  }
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
        getFeature: () => this.eClass().getEStructuralFeature(InstanceSourceImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => InstanceSourceImpl.NAME,
        merge: () => false
      });
    }
  }
  get location() {
    return this._location;
  }
  set location(value) {
    const oldValue = this._location;
    this._location = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(InstanceSourceImpl.LOCATION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => InstanceSourceImpl.LOCATION,
        merge: () => false
      });
    }
  }
  get resolution() {
    return this._resolution;
  }
  set resolution(value) {
    const oldValue = this._resolution;
    this._resolution = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(InstanceSourceImpl.RESOLUTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => InstanceSourceImpl.RESOLUTION,
        merge: () => false
      });
    }
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(value) {
    const oldValue = this._enabled;
    this._enabled = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(InstanceSourceImpl.ENABLED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => InstanceSourceImpl.ENABLED,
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
      case InstanceSourceImpl.ID:
        return this.id;
      case InstanceSourceImpl.NAME:
        return this.name;
      case InstanceSourceImpl.LOCATION:
        return this.location;
      case InstanceSourceImpl.RESOLUTION:
        return this.resolution;
      case InstanceSourceImpl.ENABLED:
        return this.enabled;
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
      case InstanceSourceImpl.ID:
        this.id = newValue;
        super.eSet(feature, newValue);
        break;
      case InstanceSourceImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case InstanceSourceImpl.LOCATION:
        this.location = newValue;
        super.eSet(feature, newValue);
        break;
      case InstanceSourceImpl.RESOLUTION:
        this.resolution = newValue;
        super.eSet(feature, newValue);
        break;
      case InstanceSourceImpl.ENABLED:
        this.enabled = newValue;
        super.eSet(feature, newValue);
        break;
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
      case InstanceSourceImpl.ID:
        return this._id !== void 0;
      case InstanceSourceImpl.NAME:
        return this._name !== void 0;
      case InstanceSourceImpl.LOCATION:
        return this._location !== void 0;
      case InstanceSourceImpl.RESOLUTION:
        return this._resolution !== ResolutionStrategy.RELATIVE_TO_CONFIG;
      case InstanceSourceImpl.ENABLED:
        return this._enabled !== true;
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
      case InstanceSourceImpl.ID:
        this._id = void 0;
        return;
      case InstanceSourceImpl.NAME:
        this._name = void 0;
        return;
      case InstanceSourceImpl.LOCATION:
        this._location = void 0;
        return;
      case InstanceSourceImpl.RESOLUTION:
        this._resolution = ResolutionStrategy.RELATIVE_TO_CONFIG;
        return;
      case InstanceSourceImpl.ENABLED:
        this._enabled = true;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class ModelRepositoryImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static ID = 0;
  static NAME = 1;
  static BASE_LOCATION = 2;
  static RESOLUTION = 3;
  static RECURSIVE = 4;
  static ENABLED = 5;
  static PATTERNS = 6;
  static LOAD_PROFILE = 7;
  // Private fields
  _id;
  _name;
  _baseLocation;
  _resolution = ResolutionStrategy.RELATIVE_TO_CONFIG;
  _recursive = true;
  _enabled = true;
  _patterns;
  _loadProfile;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.MODEL_REPOSITORY;
  }
  // Getters and Setters
  get id() {
    return this._id;
  }
  set id(value) {
    const oldValue = this._id;
    this._id = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ModelRepositoryImpl.ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ModelRepositoryImpl.ID,
        merge: () => false
      });
    }
  }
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
        getFeature: () => this.eClass().getEStructuralFeature(ModelRepositoryImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ModelRepositoryImpl.NAME,
        merge: () => false
      });
    }
  }
  get baseLocation() {
    return this._baseLocation;
  }
  set baseLocation(value) {
    const oldValue = this._baseLocation;
    this._baseLocation = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ModelRepositoryImpl.BASE_LOCATION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ModelRepositoryImpl.BASE_LOCATION,
        merge: () => false
      });
    }
  }
  get resolution() {
    return this._resolution;
  }
  set resolution(value) {
    const oldValue = this._resolution;
    this._resolution = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ModelRepositoryImpl.RESOLUTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ModelRepositoryImpl.RESOLUTION,
        merge: () => false
      });
    }
  }
  get recursive() {
    return this._recursive;
  }
  set recursive(value) {
    const oldValue = this._recursive;
    this._recursive = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ModelRepositoryImpl.RECURSIVE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ModelRepositoryImpl.RECURSIVE,
        merge: () => false
      });
    }
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(value) {
    const oldValue = this._enabled;
    this._enabled = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ModelRepositoryImpl.ENABLED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ModelRepositoryImpl.ENABLED,
        merge: () => false
      });
    }
  }
  get patterns() {
    if (!this._patterns) {
      this._patterns = createContainmentEList(this, this.eClass().getEStructuralFeature("patterns"));
    }
    return this._patterns;
  }
  get loadProfile() {
    return this._loadProfile;
  }
  set loadProfile(value) {
    const oldValue = this._loadProfile;
    this._loadProfile = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ModelRepositoryImpl.LOAD_PROFILE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ModelRepositoryImpl.LOAD_PROFILE,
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
      case ModelRepositoryImpl.ID:
        return this.id;
      case ModelRepositoryImpl.NAME:
        return this.name;
      case ModelRepositoryImpl.BASE_LOCATION:
        return this.baseLocation;
      case ModelRepositoryImpl.RESOLUTION:
        return this.resolution;
      case ModelRepositoryImpl.RECURSIVE:
        return this.recursive;
      case ModelRepositoryImpl.ENABLED:
        return this.enabled;
      case ModelRepositoryImpl.PATTERNS:
        return this.patterns;
      case ModelRepositoryImpl.LOAD_PROFILE:
        return this.loadProfile;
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
      case ModelRepositoryImpl.ID:
        this.id = newValue;
        super.eSet(feature, newValue);
        break;
      case ModelRepositoryImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case ModelRepositoryImpl.BASE_LOCATION:
        this.baseLocation = newValue;
        super.eSet(feature, newValue);
        break;
      case ModelRepositoryImpl.RESOLUTION:
        this.resolution = newValue;
        super.eSet(feature, newValue);
        break;
      case ModelRepositoryImpl.RECURSIVE:
        this.recursive = newValue;
        super.eSet(feature, newValue);
        break;
      case ModelRepositoryImpl.ENABLED:
        this.enabled = newValue;
        super.eSet(feature, newValue);
        break;
      case ModelRepositoryImpl.PATTERNS:
        this.patterns.clear();
        this.patterns.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case ModelRepositoryImpl.LOAD_PROFILE:
        this.loadProfile = newValue;
        super.eSet(feature, newValue);
        break;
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
      case ModelRepositoryImpl.ID:
        return this._id !== void 0;
      case ModelRepositoryImpl.NAME:
        return this._name !== void 0;
      case ModelRepositoryImpl.BASE_LOCATION:
        return this._baseLocation !== void 0;
      case ModelRepositoryImpl.RESOLUTION:
        return this._resolution !== ResolutionStrategy.RELATIVE_TO_CONFIG;
      case ModelRepositoryImpl.RECURSIVE:
        return this._recursive !== true;
      case ModelRepositoryImpl.ENABLED:
        return this._enabled !== true;
      case ModelRepositoryImpl.PATTERNS:
        return this._patterns !== void 0 && !this._patterns.isEmpty();
      case ModelRepositoryImpl.LOAD_PROFILE:
        return this._loadProfile !== void 0;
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
      case ModelRepositoryImpl.ID:
        this._id = void 0;
        return;
      case ModelRepositoryImpl.NAME:
        this._name = void 0;
        return;
      case ModelRepositoryImpl.BASE_LOCATION:
        this._baseLocation = void 0;
        return;
      case ModelRepositoryImpl.RESOLUTION:
        this._resolution = ResolutionStrategy.RELATIVE_TO_CONFIG;
        return;
      case ModelRepositoryImpl.RECURSIVE:
        this._recursive = true;
        return;
      case ModelRepositoryImpl.ENABLED:
        this._enabled = true;
        return;
      case ModelRepositoryImpl.PATTERNS:
        if (this._patterns) this._patterns.clear();
        return;
      case ModelRepositoryImpl.LOAD_PROFILE:
        this._loadProfile = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class ImportRuleImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static ID = 0;
  static NAME = 1;
  static BASE_FOLDER = 2;
  static RECURSIVE = 3;
  static ORDER = 4;
  static ENABLED = 5;
  static PATTERNS = 6;
  static LOAD_PROFILE = 7;
  // Private fields
  _id;
  _name;
  _baseFolder;
  _recursive = true;
  _order = 0;
  _enabled = true;
  _patterns;
  _loadProfile;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.IMPORT_RULE;
  }
  // Getters and Setters
  get id() {
    return this._id;
  }
  set id(value) {
    const oldValue = this._id;
    this._id = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ImportRuleImpl.ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ImportRuleImpl.ID,
        merge: () => false
      });
    }
  }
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
        getFeature: () => this.eClass().getEStructuralFeature(ImportRuleImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ImportRuleImpl.NAME,
        merge: () => false
      });
    }
  }
  get baseFolder() {
    return this._baseFolder;
  }
  set baseFolder(value) {
    const oldValue = this._baseFolder;
    this._baseFolder = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ImportRuleImpl.BASE_FOLDER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ImportRuleImpl.BASE_FOLDER,
        merge: () => false
      });
    }
  }
  get recursive() {
    return this._recursive;
  }
  set recursive(value) {
    const oldValue = this._recursive;
    this._recursive = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ImportRuleImpl.RECURSIVE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ImportRuleImpl.RECURSIVE,
        merge: () => false
      });
    }
  }
  get order() {
    return this._order;
  }
  set order(value) {
    const oldValue = this._order;
    this._order = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ImportRuleImpl.ORDER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ImportRuleImpl.ORDER,
        merge: () => false
      });
    }
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(value) {
    const oldValue = this._enabled;
    this._enabled = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ImportRuleImpl.ENABLED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ImportRuleImpl.ENABLED,
        merge: () => false
      });
    }
  }
  get patterns() {
    if (!this._patterns) {
      this._patterns = createContainmentEList(this, this.eClass().getEStructuralFeature("patterns"));
    }
    return this._patterns;
  }
  get loadProfile() {
    return this._loadProfile;
  }
  set loadProfile(value) {
    const oldValue = this._loadProfile;
    this._loadProfile = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ImportRuleImpl.LOAD_PROFILE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ImportRuleImpl.LOAD_PROFILE,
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
      case ImportRuleImpl.ID:
        return this.id;
      case ImportRuleImpl.NAME:
        return this.name;
      case ImportRuleImpl.BASE_FOLDER:
        return this.baseFolder;
      case ImportRuleImpl.RECURSIVE:
        return this.recursive;
      case ImportRuleImpl.ORDER:
        return this.order;
      case ImportRuleImpl.ENABLED:
        return this.enabled;
      case ImportRuleImpl.PATTERNS:
        return this.patterns;
      case ImportRuleImpl.LOAD_PROFILE:
        return this.loadProfile;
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
      case ImportRuleImpl.ID:
        this.id = newValue;
        super.eSet(feature, newValue);
        break;
      case ImportRuleImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case ImportRuleImpl.BASE_FOLDER:
        this.baseFolder = newValue;
        super.eSet(feature, newValue);
        break;
      case ImportRuleImpl.RECURSIVE:
        this.recursive = newValue;
        super.eSet(feature, newValue);
        break;
      case ImportRuleImpl.ORDER:
        this.order = newValue;
        super.eSet(feature, newValue);
        break;
      case ImportRuleImpl.ENABLED:
        this.enabled = newValue;
        super.eSet(feature, newValue);
        break;
      case ImportRuleImpl.PATTERNS:
        this.patterns.clear();
        this.patterns.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case ImportRuleImpl.LOAD_PROFILE:
        this.loadProfile = newValue;
        super.eSet(feature, newValue);
        break;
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
      case ImportRuleImpl.ID:
        return this._id !== void 0;
      case ImportRuleImpl.NAME:
        return this._name !== void 0;
      case ImportRuleImpl.BASE_FOLDER:
        return this._baseFolder !== void 0;
      case ImportRuleImpl.RECURSIVE:
        return this._recursive !== true;
      case ImportRuleImpl.ORDER:
        return this._order !== 0;
      case ImportRuleImpl.ENABLED:
        return this._enabled !== true;
      case ImportRuleImpl.PATTERNS:
        return this._patterns !== void 0 && !this._patterns.isEmpty();
      case ImportRuleImpl.LOAD_PROFILE:
        return this._loadProfile !== void 0;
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
      case ImportRuleImpl.ID:
        this._id = void 0;
        return;
      case ImportRuleImpl.NAME:
        this._name = void 0;
        return;
      case ImportRuleImpl.BASE_FOLDER:
        this._baseFolder = void 0;
        return;
      case ImportRuleImpl.RECURSIVE:
        this._recursive = true;
        return;
      case ImportRuleImpl.ORDER:
        this._order = 0;
        return;
      case ImportRuleImpl.ENABLED:
        this._enabled = true;
        return;
      case ImportRuleImpl.PATTERNS:
        if (this._patterns) this._patterns.clear();
        return;
      case ImportRuleImpl.LOAD_PROFILE:
        this._loadProfile = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const PatternKind = {
  GLOB: "GLOB",
  REGEX: "REGEX",
  SUFFIX: "SUFFIX",
  PREFIX: "PREFIX"
};

class FilePatternImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static KIND = 0;
  static EXPRESSION = 1;
  static EXCLUDE = 2;
  // Private fields
  _kind = PatternKind.GLOB;
  _expression;
  _exclude = false;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.FILE_PATTERN;
  }
  // Getters and Setters
  get kind() {
    return this._kind;
  }
  set kind(value) {
    const oldValue = this._kind;
    this._kind = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FilePatternImpl.KIND),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FilePatternImpl.KIND,
        merge: () => false
      });
    }
  }
  get expression() {
    return this._expression;
  }
  set expression(value) {
    const oldValue = this._expression;
    this._expression = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FilePatternImpl.EXPRESSION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FilePatternImpl.EXPRESSION,
        merge: () => false
      });
    }
  }
  get exclude() {
    return this._exclude;
  }
  set exclude(value) {
    const oldValue = this._exclude;
    this._exclude = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FilePatternImpl.EXCLUDE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FilePatternImpl.EXCLUDE,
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
      case FilePatternImpl.KIND:
        return this.kind;
      case FilePatternImpl.EXPRESSION:
        return this.expression;
      case FilePatternImpl.EXCLUDE:
        return this.exclude;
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
      case FilePatternImpl.KIND:
        this.kind = newValue;
        super.eSet(feature, newValue);
        break;
      case FilePatternImpl.EXPRESSION:
        this.expression = newValue;
        super.eSet(feature, newValue);
        break;
      case FilePatternImpl.EXCLUDE:
        this.exclude = newValue;
        super.eSet(feature, newValue);
        break;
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
      case FilePatternImpl.KIND:
        return this._kind !== PatternKind.GLOB;
      case FilePatternImpl.EXPRESSION:
        return this._expression !== void 0;
      case FilePatternImpl.EXCLUDE:
        return this._exclude !== false;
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
      case FilePatternImpl.KIND:
        this._kind = PatternKind.GLOB;
        return;
      case FilePatternImpl.EXPRESSION:
        this._expression = void 0;
        return;
      case FilePatternImpl.EXCLUDE:
        this._exclude = false;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class LoadProfileImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static ID = 0;
  static NAME = 1;
  static RESOLVE_PROXIES = 2;
  static DEMAND_LOAD = 3;
  static ENCODING = 4;
  static OPTIONS = 5;
  // Private fields
  _id;
  _name;
  _resolveProxies = true;
  _demandLoad = true;
  _encoding = "UTF-8";
  _options;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.LOAD_PROFILE;
  }
  // Getters and Setters
  get id() {
    return this._id;
  }
  set id(value) {
    const oldValue = this._id;
    this._id = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LoadProfileImpl.ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LoadProfileImpl.ID,
        merge: () => false
      });
    }
  }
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
        getFeature: () => this.eClass().getEStructuralFeature(LoadProfileImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LoadProfileImpl.NAME,
        merge: () => false
      });
    }
  }
  get resolveProxies() {
    return this._resolveProxies;
  }
  set resolveProxies(value) {
    const oldValue = this._resolveProxies;
    this._resolveProxies = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LoadProfileImpl.RESOLVE_PROXIES),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LoadProfileImpl.RESOLVE_PROXIES,
        merge: () => false
      });
    }
  }
  get demandLoad() {
    return this._demandLoad;
  }
  set demandLoad(value) {
    const oldValue = this._demandLoad;
    this._demandLoad = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LoadProfileImpl.DEMAND_LOAD),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LoadProfileImpl.DEMAND_LOAD,
        merge: () => false
      });
    }
  }
  get encoding() {
    return this._encoding;
  }
  set encoding(value) {
    const oldValue = this._encoding;
    this._encoding = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LoadProfileImpl.ENCODING),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LoadProfileImpl.ENCODING,
        merge: () => false
      });
    }
  }
  get options() {
    if (!this._options) {
      this._options = createContainmentEList(this, this.eClass().getEStructuralFeature("options"));
    }
    return this._options;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case LoadProfileImpl.ID:
        return this.id;
      case LoadProfileImpl.NAME:
        return this.name;
      case LoadProfileImpl.RESOLVE_PROXIES:
        return this.resolveProxies;
      case LoadProfileImpl.DEMAND_LOAD:
        return this.demandLoad;
      case LoadProfileImpl.ENCODING:
        return this.encoding;
      case LoadProfileImpl.OPTIONS:
        return this.options;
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
      case LoadProfileImpl.ID:
        this.id = newValue;
        super.eSet(feature, newValue);
        break;
      case LoadProfileImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case LoadProfileImpl.RESOLVE_PROXIES:
        this.resolveProxies = newValue;
        super.eSet(feature, newValue);
        break;
      case LoadProfileImpl.DEMAND_LOAD:
        this.demandLoad = newValue;
        super.eSet(feature, newValue);
        break;
      case LoadProfileImpl.ENCODING:
        this.encoding = newValue;
        super.eSet(feature, newValue);
        break;
      case LoadProfileImpl.OPTIONS:
        this.options.clear();
        this.options.addAll(newValue);
        super.eSet(feature, newValue);
        break;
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
      case LoadProfileImpl.ID:
        return this._id !== void 0;
      case LoadProfileImpl.NAME:
        return this._name !== void 0;
      case LoadProfileImpl.RESOLVE_PROXIES:
        return this._resolveProxies !== true;
      case LoadProfileImpl.DEMAND_LOAD:
        return this._demandLoad !== true;
      case LoadProfileImpl.ENCODING:
        return this._encoding !== "UTF-8";
      case LoadProfileImpl.OPTIONS:
        return this._options !== void 0 && !this._options.isEmpty();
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
      case LoadProfileImpl.ID:
        this._id = void 0;
        return;
      case LoadProfileImpl.NAME:
        this._name = void 0;
        return;
      case LoadProfileImpl.RESOLVE_PROXIES:
        this._resolveProxies = true;
        return;
      case LoadProfileImpl.DEMAND_LOAD:
        this._demandLoad = true;
        return;
      case LoadProfileImpl.ENCODING:
        this._encoding = "UTF-8";
        return;
      case LoadProfileImpl.OPTIONS:
        if (this._options) this._options.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class KeyValueImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static KEY = 0;
  static VALUE = 1;
  // Private fields
  _key;
  _value;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.KEY_VALUE;
  }
  // Getters and Setters
  get key() {
    return this._key;
  }
  set key(value) {
    const oldValue = this._key;
    this._key = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(KeyValueImpl.KEY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => KeyValueImpl.KEY,
        merge: () => false
      });
    }
  }
  get value() {
    return this._value;
  }
  set value(value) {
    const oldValue = this._value;
    this._value = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(KeyValueImpl.VALUE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => KeyValueImpl.VALUE,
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
      case KeyValueImpl.KEY:
        return this.key;
      case KeyValueImpl.VALUE:
        return this.value;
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
      case KeyValueImpl.KEY:
        this.key = newValue;
        super.eSet(feature, newValue);
        break;
      case KeyValueImpl.VALUE:
        this.value = newValue;
        super.eSet(feature, newValue);
        break;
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
      case KeyValueImpl.KEY:
        return this._key !== void 0;
      case KeyValueImpl.VALUE:
        return this._value !== void 0;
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
      case KeyValueImpl.KEY:
        this._key = void 0;
        return;
      case KeyValueImpl.VALUE:
        this._value = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class EditorBindingImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static PATTERN = 0;
  static NS_U_R_I = 1;
  static EDITOR_ID = 2;
  static ENABLED = 3;
  // Private fields
  _pattern;
  _nsURI;
  _editorId;
  _enabled = true;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.EDITOR_BINDING;
  }
  // Getters and Setters
  get pattern() {
    return this._pattern;
  }
  set pattern(value) {
    const oldValue = this._pattern;
    this._pattern = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EditorBindingImpl.PATTERN),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EditorBindingImpl.PATTERN,
        merge: () => false
      });
    }
  }
  get nsURI() {
    return this._nsURI;
  }
  set nsURI(value) {
    const oldValue = this._nsURI;
    this._nsURI = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EditorBindingImpl.NS_U_R_I),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EditorBindingImpl.NS_U_R_I,
        merge: () => false
      });
    }
  }
  get editorId() {
    return this._editorId;
  }
  set editorId(value) {
    const oldValue = this._editorId;
    this._editorId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EditorBindingImpl.EDITOR_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EditorBindingImpl.EDITOR_ID,
        merge: () => false
      });
    }
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(value) {
    const oldValue = this._enabled;
    this._enabled = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EditorBindingImpl.ENABLED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EditorBindingImpl.ENABLED,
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
      case EditorBindingImpl.PATTERN:
        return this.pattern;
      case EditorBindingImpl.NS_U_R_I:
        return this.nsURI;
      case EditorBindingImpl.EDITOR_ID:
        return this.editorId;
      case EditorBindingImpl.ENABLED:
        return this.enabled;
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
      case EditorBindingImpl.PATTERN:
        this.pattern = newValue;
        super.eSet(feature, newValue);
        break;
      case EditorBindingImpl.NS_U_R_I:
        this.nsURI = newValue;
        super.eSet(feature, newValue);
        break;
      case EditorBindingImpl.EDITOR_ID:
        this.editorId = newValue;
        super.eSet(feature, newValue);
        break;
      case EditorBindingImpl.ENABLED:
        this.enabled = newValue;
        super.eSet(feature, newValue);
        break;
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
      case EditorBindingImpl.PATTERN:
        return this._pattern !== void 0;
      case EditorBindingImpl.NS_U_R_I:
        return this._nsURI !== void 0;
      case EditorBindingImpl.EDITOR_ID:
        return this._editorId !== void 0;
      case EditorBindingImpl.ENABLED:
        return this._enabled !== true;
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
      case EditorBindingImpl.PATTERN:
        this._pattern = void 0;
        return;
      case EditorBindingImpl.NS_U_R_I:
        this._nsURI = void 0;
        return;
      case EditorBindingImpl.EDITOR_ID:
        this._editorId = void 0;
        return;
      case EditorBindingImpl.ENABLED:
        this._enabled = true;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const MappingScope = {
  TYPE_ONLY: "TYPE_ONLY",
  TYPE_AND_SUBTYPES: "TYPE_AND_SUBTYPES"
};

class IconMappingImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static TARGET_TYPE_URI = 0;
  static SCOPE = 1;
  static PRIORITY = 2;
  static ICON = 3;
  // Private fields
  _targetTypeUri;
  _scope = MappingScope.TYPE_ONLY;
  _priority = 0;
  _icon;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.ICON_MAPPING;
  }
  // Getters and Setters
  get targetTypeUri() {
    return this._targetTypeUri;
  }
  set targetTypeUri(value) {
    const oldValue = this._targetTypeUri;
    this._targetTypeUri = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(IconMappingImpl.TARGET_TYPE_URI),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => IconMappingImpl.TARGET_TYPE_URI,
        merge: () => false
      });
    }
  }
  get scope() {
    return this._scope;
  }
  set scope(value) {
    const oldValue = this._scope;
    this._scope = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(IconMappingImpl.SCOPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => IconMappingImpl.SCOPE,
        merge: () => false
      });
    }
  }
  get priority() {
    return this._priority;
  }
  set priority(value) {
    const oldValue = this._priority;
    this._priority = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(IconMappingImpl.PRIORITY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => IconMappingImpl.PRIORITY,
        merge: () => false
      });
    }
  }
  get icon() {
    return this._icon;
  }
  set icon(value) {
    const oldValue = this._icon;
    this._icon = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(IconMappingImpl.ICON),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => IconMappingImpl.ICON,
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
      case IconMappingImpl.TARGET_TYPE_URI:
        return this.targetTypeUri;
      case IconMappingImpl.SCOPE:
        return this.scope;
      case IconMappingImpl.PRIORITY:
        return this.priority;
      case IconMappingImpl.ICON:
        return this.icon;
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
      case IconMappingImpl.TARGET_TYPE_URI:
        this.targetTypeUri = newValue;
        super.eSet(feature, newValue);
        break;
      case IconMappingImpl.SCOPE:
        this.scope = newValue;
        super.eSet(feature, newValue);
        break;
      case IconMappingImpl.PRIORITY:
        this.priority = newValue;
        super.eSet(feature, newValue);
        break;
      case IconMappingImpl.ICON:
        this.icon = newValue;
        super.eSet(feature, newValue);
        break;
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
      case IconMappingImpl.TARGET_TYPE_URI:
        return this._targetTypeUri !== void 0;
      case IconMappingImpl.SCOPE:
        return this._scope !== MappingScope.TYPE_ONLY;
      case IconMappingImpl.PRIORITY:
        return this._priority !== 0;
      case IconMappingImpl.ICON:
        return this._icon !== void 0;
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
      case IconMappingImpl.TARGET_TYPE_URI:
        this._targetTypeUri = void 0;
        return;
      case IconMappingImpl.SCOPE:
        this._scope = MappingScope.TYPE_ONLY;
        return;
      case IconMappingImpl.PRIORITY:
        this._priority = 0;
        return;
      case IconMappingImpl.ICON:
        this._icon = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class IconSpecImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  // Private fields
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.ICON_SPEC;
  }
  // Getters and Setters
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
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
      default:
        super.eUnset(feature);
    }
  }
}

class Utf8IconImpl extends IconSpecImpl {
  // Feature ID Constants (eLiterals)
  static GLYPH = 0;
  // Private fields
  _glyph;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.UTF8_ICON;
  }
  // Getters and Setters
  get glyph() {
    return this._glyph;
  }
  set glyph(value) {
    const oldValue = this._glyph;
    this._glyph = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(Utf8IconImpl.GLYPH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => Utf8IconImpl.GLYPH,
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
      case Utf8IconImpl.GLYPH:
        return this.glyph;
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
      case Utf8IconImpl.GLYPH:
        this.glyph = newValue;
        super.eSet(feature, newValue);
        break;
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
      case Utf8IconImpl.GLYPH:
        return this._glyph !== void 0;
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
      case Utf8IconImpl.GLYPH:
        this._glyph = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const IconLibrary = {
  MATERIAL_SYMBOLS: "MATERIAL_SYMBOLS",
  FONT_AWESOME: "FONT_AWESOME",
  LUCIDE: "LUCIDE",
  CUSTOM: "CUSTOM"
};

class LibraryIconImpl extends IconSpecImpl {
  // Feature ID Constants (eLiterals)
  static LIBRARY = 0;
  static NAME = 1;
  static VARIANT = 2;
  // Private fields
  _library = IconLibrary.MATERIAL_SYMBOLS;
  _name;
  _variant;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.LIBRARY_ICON;
  }
  // Getters and Setters
  get library() {
    return this._library;
  }
  set library(value) {
    const oldValue = this._library;
    this._library = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LibraryIconImpl.LIBRARY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LibraryIconImpl.LIBRARY,
        merge: () => false
      });
    }
  }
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
        getFeature: () => this.eClass().getEStructuralFeature(LibraryIconImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LibraryIconImpl.NAME,
        merge: () => false
      });
    }
  }
  get variant() {
    return this._variant;
  }
  set variant(value) {
    const oldValue = this._variant;
    this._variant = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LibraryIconImpl.VARIANT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LibraryIconImpl.VARIANT,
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
      case LibraryIconImpl.LIBRARY:
        return this.library;
      case LibraryIconImpl.NAME:
        return this.name;
      case LibraryIconImpl.VARIANT:
        return this.variant;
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
      case LibraryIconImpl.LIBRARY:
        this.library = newValue;
        super.eSet(feature, newValue);
        break;
      case LibraryIconImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case LibraryIconImpl.VARIANT:
        this.variant = newValue;
        super.eSet(feature, newValue);
        break;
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
      case LibraryIconImpl.LIBRARY:
        return this._library !== IconLibrary.MATERIAL_SYMBOLS;
      case LibraryIconImpl.NAME:
        return this._name !== void 0;
      case LibraryIconImpl.VARIANT:
        return this._variant !== void 0;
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
      case LibraryIconImpl.LIBRARY:
        this._library = IconLibrary.MATERIAL_SYMBOLS;
        return;
      case LibraryIconImpl.NAME:
        this._name = void 0;
        return;
      case LibraryIconImpl.VARIANT:
        this._variant = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const LabelMode = {
  ID: "ID",
  NAME: "NAME",
  TEMPLATE: "TEMPLATE",
  OCL: "OCL"
};

class LabelRuleImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static TARGET_TYPE_URI = 0;
  static SCOPE = 1;
  static MODE = 2;
  static PRIORITY = 3;
  static FALLBACK_MODE = 4;
  static TEMPLATE = 5;
  static OCL_EXPRESSION = 6;
  // Private fields
  _targetTypeUri;
  _scope = MappingScope.TYPE_ONLY;
  _mode = LabelMode.NAME;
  _priority = 0;
  _fallbackMode = LabelMode.NAME;
  _template;
  _oclExpression;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.LABEL_RULE;
  }
  // Getters and Setters
  get targetTypeUri() {
    return this._targetTypeUri;
  }
  set targetTypeUri(value) {
    const oldValue = this._targetTypeUri;
    this._targetTypeUri = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LabelRuleImpl.TARGET_TYPE_URI),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LabelRuleImpl.TARGET_TYPE_URI,
        merge: () => false
      });
    }
  }
  get scope() {
    return this._scope;
  }
  set scope(value) {
    const oldValue = this._scope;
    this._scope = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LabelRuleImpl.SCOPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LabelRuleImpl.SCOPE,
        merge: () => false
      });
    }
  }
  get mode() {
    return this._mode;
  }
  set mode(value) {
    const oldValue = this._mode;
    this._mode = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LabelRuleImpl.MODE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LabelRuleImpl.MODE,
        merge: () => false
      });
    }
  }
  get priority() {
    return this._priority;
  }
  set priority(value) {
    const oldValue = this._priority;
    this._priority = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LabelRuleImpl.PRIORITY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LabelRuleImpl.PRIORITY,
        merge: () => false
      });
    }
  }
  get fallbackMode() {
    return this._fallbackMode;
  }
  set fallbackMode(value) {
    const oldValue = this._fallbackMode;
    this._fallbackMode = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LabelRuleImpl.FALLBACK_MODE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LabelRuleImpl.FALLBACK_MODE,
        merge: () => false
      });
    }
  }
  get template() {
    return this._template;
  }
  set template(value) {
    const oldValue = this._template;
    this._template = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LabelRuleImpl.TEMPLATE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LabelRuleImpl.TEMPLATE,
        merge: () => false
      });
    }
  }
  get oclExpression() {
    return this._oclExpression;
  }
  set oclExpression(value) {
    const oldValue = this._oclExpression;
    this._oclExpression = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LabelRuleImpl.OCL_EXPRESSION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LabelRuleImpl.OCL_EXPRESSION,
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
      case LabelRuleImpl.TARGET_TYPE_URI:
        return this.targetTypeUri;
      case LabelRuleImpl.SCOPE:
        return this.scope;
      case LabelRuleImpl.MODE:
        return this.mode;
      case LabelRuleImpl.PRIORITY:
        return this.priority;
      case LabelRuleImpl.FALLBACK_MODE:
        return this.fallbackMode;
      case LabelRuleImpl.TEMPLATE:
        return this.template;
      case LabelRuleImpl.OCL_EXPRESSION:
        return this.oclExpression;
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
      case LabelRuleImpl.TARGET_TYPE_URI:
        this.targetTypeUri = newValue;
        super.eSet(feature, newValue);
        break;
      case LabelRuleImpl.SCOPE:
        this.scope = newValue;
        super.eSet(feature, newValue);
        break;
      case LabelRuleImpl.MODE:
        this.mode = newValue;
        super.eSet(feature, newValue);
        break;
      case LabelRuleImpl.PRIORITY:
        this.priority = newValue;
        super.eSet(feature, newValue);
        break;
      case LabelRuleImpl.FALLBACK_MODE:
        this.fallbackMode = newValue;
        super.eSet(feature, newValue);
        break;
      case LabelRuleImpl.TEMPLATE:
        this.template = newValue;
        super.eSet(feature, newValue);
        break;
      case LabelRuleImpl.OCL_EXPRESSION:
        this.oclExpression = newValue;
        super.eSet(feature, newValue);
        break;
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
      case LabelRuleImpl.TARGET_TYPE_URI:
        return this._targetTypeUri !== void 0;
      case LabelRuleImpl.SCOPE:
        return this._scope !== MappingScope.TYPE_ONLY;
      case LabelRuleImpl.MODE:
        return this._mode !== LabelMode.NAME;
      case LabelRuleImpl.PRIORITY:
        return this._priority !== 0;
      case LabelRuleImpl.FALLBACK_MODE:
        return this._fallbackMode !== LabelMode.NAME;
      case LabelRuleImpl.TEMPLATE:
        return this._template !== void 0;
      case LabelRuleImpl.OCL_EXPRESSION:
        return this._oclExpression !== void 0;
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
      case LabelRuleImpl.TARGET_TYPE_URI:
        this._targetTypeUri = void 0;
        return;
      case LabelRuleImpl.SCOPE:
        this._scope = MappingScope.TYPE_ONLY;
        return;
      case LabelRuleImpl.MODE:
        this._mode = LabelMode.NAME;
        return;
      case LabelRuleImpl.PRIORITY:
        this._priority = 0;
        return;
      case LabelRuleImpl.FALLBACK_MODE:
        this._fallbackMode = LabelMode.NAME;
        return;
      case LabelRuleImpl.TEMPLATE:
        this._template = void 0;
        return;
      case LabelRuleImpl.OCL_EXPRESSION:
        this._oclExpression = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class LabelTemplateImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static PATTERN = 0;
  static BINDINGS = 1;
  // Private fields
  _pattern;
  _bindings;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.LABEL_TEMPLATE;
  }
  // Getters and Setters
  get pattern() {
    return this._pattern;
  }
  set pattern(value) {
    const oldValue = this._pattern;
    this._pattern = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LabelTemplateImpl.PATTERN),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LabelTemplateImpl.PATTERN,
        merge: () => false
      });
    }
  }
  get bindings() {
    if (!this._bindings) {
      this._bindings = createContainmentEList(this, this.eClass().getEStructuralFeature("bindings"));
    }
    return this._bindings;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case LabelTemplateImpl.PATTERN:
        return this.pattern;
      case LabelTemplateImpl.BINDINGS:
        return this.bindings;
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
      case LabelTemplateImpl.PATTERN:
        this.pattern = newValue;
        super.eSet(feature, newValue);
        break;
      case LabelTemplateImpl.BINDINGS:
        this.bindings.clear();
        this.bindings.addAll(newValue);
        super.eSet(feature, newValue);
        break;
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
      case LabelTemplateImpl.PATTERN:
        return this._pattern !== void 0;
      case LabelTemplateImpl.BINDINGS:
        return this._bindings !== void 0 && !this._bindings.isEmpty();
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
      case LabelTemplateImpl.PATTERN:
        this._pattern = void 0;
        return;
      case LabelTemplateImpl.BINDINGS:
        if (this._bindings) this._bindings.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class AttributeBindingImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static PLACEHOLDER = 0;
  static FEATURE_NAME = 1;
  static FORMAT = 2;
  // Private fields
  _placeholder;
  _featureName;
  _format;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.ATTRIBUTE_BINDING;
  }
  // Getters and Setters
  get placeholder() {
    return this._placeholder;
  }
  set placeholder(value) {
    const oldValue = this._placeholder;
    this._placeholder = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AttributeBindingImpl.PLACEHOLDER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AttributeBindingImpl.PLACEHOLDER,
        merge: () => false
      });
    }
  }
  get featureName() {
    return this._featureName;
  }
  set featureName(value) {
    const oldValue = this._featureName;
    this._featureName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AttributeBindingImpl.FEATURE_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AttributeBindingImpl.FEATURE_NAME,
        merge: () => false
      });
    }
  }
  get format() {
    return this._format;
  }
  set format(value) {
    const oldValue = this._format;
    this._format = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AttributeBindingImpl.FORMAT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AttributeBindingImpl.FORMAT,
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
      case AttributeBindingImpl.PLACEHOLDER:
        return this.placeholder;
      case AttributeBindingImpl.FEATURE_NAME:
        return this.featureName;
      case AttributeBindingImpl.FORMAT:
        return this.format;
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
      case AttributeBindingImpl.PLACEHOLDER:
        this.placeholder = newValue;
        super.eSet(feature, newValue);
        break;
      case AttributeBindingImpl.FEATURE_NAME:
        this.featureName = newValue;
        super.eSet(feature, newValue);
        break;
      case AttributeBindingImpl.FORMAT:
        this.format = newValue;
        super.eSet(feature, newValue);
        break;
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
      case AttributeBindingImpl.PLACEHOLDER:
        return this._placeholder !== void 0;
      case AttributeBindingImpl.FEATURE_NAME:
        return this._featureName !== void 0;
      case AttributeBindingImpl.FORMAT:
        return this._format !== void 0;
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
      case AttributeBindingImpl.PLACEHOLDER:
        this._placeholder = void 0;
        return;
      case AttributeBindingImpl.FEATURE_NAME:
        this._featureName = void 0;
        return;
      case AttributeBindingImpl.FORMAT:
        this._format = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class HighlightRuleImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static TARGET_TYPE_URI = 0;
  static SCOPE = 1;
  static CONDITION = 2;
  static PRIORITY = 3;
  static STYLE = 4;
  // Private fields
  _targetTypeUri;
  _scope = MappingScope.TYPE_ONLY;
  _condition;
  _priority = 0;
  _style;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.HIGHLIGHT_RULE;
  }
  // Getters and Setters
  get targetTypeUri() {
    return this._targetTypeUri;
  }
  set targetTypeUri(value) {
    const oldValue = this._targetTypeUri;
    this._targetTypeUri = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(HighlightRuleImpl.TARGET_TYPE_URI),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => HighlightRuleImpl.TARGET_TYPE_URI,
        merge: () => false
      });
    }
  }
  get scope() {
    return this._scope;
  }
  set scope(value) {
    const oldValue = this._scope;
    this._scope = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(HighlightRuleImpl.SCOPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => HighlightRuleImpl.SCOPE,
        merge: () => false
      });
    }
  }
  get condition() {
    return this._condition;
  }
  set condition(value) {
    const oldValue = this._condition;
    this._condition = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(HighlightRuleImpl.CONDITION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => HighlightRuleImpl.CONDITION,
        merge: () => false
      });
    }
  }
  get priority() {
    return this._priority;
  }
  set priority(value) {
    const oldValue = this._priority;
    this._priority = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(HighlightRuleImpl.PRIORITY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => HighlightRuleImpl.PRIORITY,
        merge: () => false
      });
    }
  }
  get style() {
    return this._style;
  }
  set style(value) {
    const oldValue = this._style;
    this._style = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(HighlightRuleImpl.STYLE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => HighlightRuleImpl.STYLE,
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
      case HighlightRuleImpl.TARGET_TYPE_URI:
        return this.targetTypeUri;
      case HighlightRuleImpl.SCOPE:
        return this.scope;
      case HighlightRuleImpl.CONDITION:
        return this.condition;
      case HighlightRuleImpl.PRIORITY:
        return this.priority;
      case HighlightRuleImpl.STYLE:
        return this.style;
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
      case HighlightRuleImpl.TARGET_TYPE_URI:
        this.targetTypeUri = newValue;
        super.eSet(feature, newValue);
        break;
      case HighlightRuleImpl.SCOPE:
        this.scope = newValue;
        super.eSet(feature, newValue);
        break;
      case HighlightRuleImpl.CONDITION:
        this.condition = newValue;
        super.eSet(feature, newValue);
        break;
      case HighlightRuleImpl.PRIORITY:
        this.priority = newValue;
        super.eSet(feature, newValue);
        break;
      case HighlightRuleImpl.STYLE:
        this.style = newValue;
        super.eSet(feature, newValue);
        break;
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
      case HighlightRuleImpl.TARGET_TYPE_URI:
        return this._targetTypeUri !== void 0;
      case HighlightRuleImpl.SCOPE:
        return this._scope !== MappingScope.TYPE_ONLY;
      case HighlightRuleImpl.CONDITION:
        return this._condition !== void 0;
      case HighlightRuleImpl.PRIORITY:
        return this._priority !== 0;
      case HighlightRuleImpl.STYLE:
        return this._style !== void 0;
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
      case HighlightRuleImpl.TARGET_TYPE_URI:
        this._targetTypeUri = void 0;
        return;
      case HighlightRuleImpl.SCOPE:
        this._scope = MappingScope.TYPE_ONLY;
        return;
      case HighlightRuleImpl.CONDITION:
        this._condition = void 0;
        return;
      case HighlightRuleImpl.PRIORITY:
        this._priority = 0;
        return;
      case HighlightRuleImpl.STYLE:
        this._style = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const FontWeight = {
  NORMAL: "NORMAL",
  BOLD: "BOLD"
};

class StyleImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static FONT_WEIGHT = 0;
  static ITALIC = 1;
  static UNDERLINE = 2;
  static FOREGROUND = 3;
  static BACKGROUND = 4;
  static BADGE_TEXT = 5;
  static BADGE_ICON = 6;
  // Private fields
  _fontWeight = FontWeight.NORMAL;
  _italic = false;
  _underline = false;
  _foreground;
  _background;
  _badgeText;
  _badgeIcon;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.STYLE;
  }
  // Getters and Setters
  get fontWeight() {
    return this._fontWeight;
  }
  set fontWeight(value) {
    const oldValue = this._fontWeight;
    this._fontWeight = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StyleImpl.FONT_WEIGHT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StyleImpl.FONT_WEIGHT,
        merge: () => false
      });
    }
  }
  get italic() {
    return this._italic;
  }
  set italic(value) {
    const oldValue = this._italic;
    this._italic = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StyleImpl.ITALIC),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StyleImpl.ITALIC,
        merge: () => false
      });
    }
  }
  get underline() {
    return this._underline;
  }
  set underline(value) {
    const oldValue = this._underline;
    this._underline = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StyleImpl.UNDERLINE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StyleImpl.UNDERLINE,
        merge: () => false
      });
    }
  }
  get foreground() {
    return this._foreground;
  }
  set foreground(value) {
    const oldValue = this._foreground;
    this._foreground = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StyleImpl.FOREGROUND),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StyleImpl.FOREGROUND,
        merge: () => false
      });
    }
  }
  get background() {
    return this._background;
  }
  set background(value) {
    const oldValue = this._background;
    this._background = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StyleImpl.BACKGROUND),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StyleImpl.BACKGROUND,
        merge: () => false
      });
    }
  }
  get badgeText() {
    return this._badgeText;
  }
  set badgeText(value) {
    const oldValue = this._badgeText;
    this._badgeText = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StyleImpl.BADGE_TEXT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StyleImpl.BADGE_TEXT,
        merge: () => false
      });
    }
  }
  get badgeIcon() {
    return this._badgeIcon;
  }
  set badgeIcon(value) {
    const oldValue = this._badgeIcon;
    this._badgeIcon = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StyleImpl.BADGE_ICON),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StyleImpl.BADGE_ICON,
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
      case StyleImpl.FONT_WEIGHT:
        return this.fontWeight;
      case StyleImpl.ITALIC:
        return this.italic;
      case StyleImpl.UNDERLINE:
        return this.underline;
      case StyleImpl.FOREGROUND:
        return this.foreground;
      case StyleImpl.BACKGROUND:
        return this.background;
      case StyleImpl.BADGE_TEXT:
        return this.badgeText;
      case StyleImpl.BADGE_ICON:
        return this.badgeIcon;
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
      case StyleImpl.FONT_WEIGHT:
        this.fontWeight = newValue;
        super.eSet(feature, newValue);
        break;
      case StyleImpl.ITALIC:
        this.italic = newValue;
        super.eSet(feature, newValue);
        break;
      case StyleImpl.UNDERLINE:
        this.underline = newValue;
        super.eSet(feature, newValue);
        break;
      case StyleImpl.FOREGROUND:
        this.foreground = newValue;
        super.eSet(feature, newValue);
        break;
      case StyleImpl.BACKGROUND:
        this.background = newValue;
        super.eSet(feature, newValue);
        break;
      case StyleImpl.BADGE_TEXT:
        this.badgeText = newValue;
        super.eSet(feature, newValue);
        break;
      case StyleImpl.BADGE_ICON:
        this.badgeIcon = newValue;
        super.eSet(feature, newValue);
        break;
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
      case StyleImpl.FONT_WEIGHT:
        return this._fontWeight !== FontWeight.NORMAL;
      case StyleImpl.ITALIC:
        return this._italic !== false;
      case StyleImpl.UNDERLINE:
        return this._underline !== false;
      case StyleImpl.FOREGROUND:
        return this._foreground !== void 0;
      case StyleImpl.BACKGROUND:
        return this._background !== void 0;
      case StyleImpl.BADGE_TEXT:
        return this._badgeText !== void 0;
      case StyleImpl.BADGE_ICON:
        return this._badgeIcon !== void 0;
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
      case StyleImpl.FONT_WEIGHT:
        this._fontWeight = FontWeight.NORMAL;
        return;
      case StyleImpl.ITALIC:
        this._italic = false;
        return;
      case StyleImpl.UNDERLINE:
        this._underline = false;
        return;
      case StyleImpl.FOREGROUND:
        this._foreground = void 0;
        return;
      case StyleImpl.BACKGROUND:
        this._background = void 0;
        return;
      case StyleImpl.BADGE_TEXT:
        this._badgeText = void 0;
        return;
      case StyleImpl.BADGE_ICON:
        this._badgeIcon = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class DecoratorRuleImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static ID = 0;
  static NAME = 1;
  static TARGET_TYPE_URI = 2;
  static SCOPE = 3;
  static CONDITION = 4;
  static PRIORITY = 5;
  static ENABLED = 6;
  static BADGE_TEXT = 7;
  static BADGE_ICON = 8;
  static OVERLAY_STYLE = 9;
  // Private fields
  _id;
  _name;
  _targetTypeUri;
  _scope = MappingScope.TYPE_AND_SUBTYPES;
  _condition;
  _priority = 0;
  _enabled = true;
  _badgeText;
  _badgeIcon;
  _overlayStyle;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.DECORATOR_RULE;
  }
  // Getters and Setters
  get id() {
    return this._id;
  }
  set id(value) {
    const oldValue = this._id;
    this._id = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DecoratorRuleImpl.ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DecoratorRuleImpl.ID,
        merge: () => false
      });
    }
  }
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
        getFeature: () => this.eClass().getEStructuralFeature(DecoratorRuleImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DecoratorRuleImpl.NAME,
        merge: () => false
      });
    }
  }
  get targetTypeUri() {
    return this._targetTypeUri;
  }
  set targetTypeUri(value) {
    const oldValue = this._targetTypeUri;
    this._targetTypeUri = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DecoratorRuleImpl.TARGET_TYPE_URI),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DecoratorRuleImpl.TARGET_TYPE_URI,
        merge: () => false
      });
    }
  }
  get scope() {
    return this._scope;
  }
  set scope(value) {
    const oldValue = this._scope;
    this._scope = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DecoratorRuleImpl.SCOPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DecoratorRuleImpl.SCOPE,
        merge: () => false
      });
    }
  }
  get condition() {
    return this._condition;
  }
  set condition(value) {
    const oldValue = this._condition;
    this._condition = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DecoratorRuleImpl.CONDITION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DecoratorRuleImpl.CONDITION,
        merge: () => false
      });
    }
  }
  get priority() {
    return this._priority;
  }
  set priority(value) {
    const oldValue = this._priority;
    this._priority = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DecoratorRuleImpl.PRIORITY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DecoratorRuleImpl.PRIORITY,
        merge: () => false
      });
    }
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(value) {
    const oldValue = this._enabled;
    this._enabled = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DecoratorRuleImpl.ENABLED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DecoratorRuleImpl.ENABLED,
        merge: () => false
      });
    }
  }
  get badgeText() {
    return this._badgeText;
  }
  set badgeText(value) {
    const oldValue = this._badgeText;
    this._badgeText = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DecoratorRuleImpl.BADGE_TEXT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DecoratorRuleImpl.BADGE_TEXT,
        merge: () => false
      });
    }
  }
  get badgeIcon() {
    return this._badgeIcon;
  }
  set badgeIcon(value) {
    const oldValue = this._badgeIcon;
    this._badgeIcon = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DecoratorRuleImpl.BADGE_ICON),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DecoratorRuleImpl.BADGE_ICON,
        merge: () => false
      });
    }
  }
  get overlayStyle() {
    return this._overlayStyle;
  }
  set overlayStyle(value) {
    const oldValue = this._overlayStyle;
    this._overlayStyle = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DecoratorRuleImpl.OVERLAY_STYLE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DecoratorRuleImpl.OVERLAY_STYLE,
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
      case DecoratorRuleImpl.ID:
        return this.id;
      case DecoratorRuleImpl.NAME:
        return this.name;
      case DecoratorRuleImpl.TARGET_TYPE_URI:
        return this.targetTypeUri;
      case DecoratorRuleImpl.SCOPE:
        return this.scope;
      case DecoratorRuleImpl.CONDITION:
        return this.condition;
      case DecoratorRuleImpl.PRIORITY:
        return this.priority;
      case DecoratorRuleImpl.ENABLED:
        return this.enabled;
      case DecoratorRuleImpl.BADGE_TEXT:
        return this.badgeText;
      case DecoratorRuleImpl.BADGE_ICON:
        return this.badgeIcon;
      case DecoratorRuleImpl.OVERLAY_STYLE:
        return this.overlayStyle;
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
      case DecoratorRuleImpl.ID:
        this.id = newValue;
        super.eSet(feature, newValue);
        break;
      case DecoratorRuleImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case DecoratorRuleImpl.TARGET_TYPE_URI:
        this.targetTypeUri = newValue;
        super.eSet(feature, newValue);
        break;
      case DecoratorRuleImpl.SCOPE:
        this.scope = newValue;
        super.eSet(feature, newValue);
        break;
      case DecoratorRuleImpl.CONDITION:
        this.condition = newValue;
        super.eSet(feature, newValue);
        break;
      case DecoratorRuleImpl.PRIORITY:
        this.priority = newValue;
        super.eSet(feature, newValue);
        break;
      case DecoratorRuleImpl.ENABLED:
        this.enabled = newValue;
        super.eSet(feature, newValue);
        break;
      case DecoratorRuleImpl.BADGE_TEXT:
        this.badgeText = newValue;
        super.eSet(feature, newValue);
        break;
      case DecoratorRuleImpl.BADGE_ICON:
        this.badgeIcon = newValue;
        super.eSet(feature, newValue);
        break;
      case DecoratorRuleImpl.OVERLAY_STYLE:
        this.overlayStyle = newValue;
        super.eSet(feature, newValue);
        break;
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
      case DecoratorRuleImpl.ID:
        return this._id !== void 0;
      case DecoratorRuleImpl.NAME:
        return this._name !== void 0;
      case DecoratorRuleImpl.TARGET_TYPE_URI:
        return this._targetTypeUri !== void 0;
      case DecoratorRuleImpl.SCOPE:
        return this._scope !== MappingScope.TYPE_AND_SUBTYPES;
      case DecoratorRuleImpl.CONDITION:
        return this._condition !== void 0;
      case DecoratorRuleImpl.PRIORITY:
        return this._priority !== 0;
      case DecoratorRuleImpl.ENABLED:
        return this._enabled !== true;
      case DecoratorRuleImpl.BADGE_TEXT:
        return this._badgeText !== void 0;
      case DecoratorRuleImpl.BADGE_ICON:
        return this._badgeIcon !== void 0;
      case DecoratorRuleImpl.OVERLAY_STYLE:
        return this._overlayStyle !== void 0;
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
      case DecoratorRuleImpl.ID:
        this._id = void 0;
        return;
      case DecoratorRuleImpl.NAME:
        this._name = void 0;
        return;
      case DecoratorRuleImpl.TARGET_TYPE_URI:
        this._targetTypeUri = void 0;
        return;
      case DecoratorRuleImpl.SCOPE:
        this._scope = MappingScope.TYPE_AND_SUBTYPES;
        return;
      case DecoratorRuleImpl.CONDITION:
        this._condition = void 0;
        return;
      case DecoratorRuleImpl.PRIORITY:
        this._priority = 0;
        return;
      case DecoratorRuleImpl.ENABLED:
        this._enabled = true;
        return;
      case DecoratorRuleImpl.BADGE_TEXT:
        this._badgeText = void 0;
        return;
      case DecoratorRuleImpl.BADGE_ICON:
        this._badgeIcon = void 0;
        return;
      case DecoratorRuleImpl.OVERLAY_STYLE:
        this._overlayStyle = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class SortRuleImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static OWNER_TYPE_URI = 0;
  static SCOPE = 1;
  static CONTAINMENT_FEATURE = 2;
  static PRIORITY = 3;
  static KEYS = 4;
  // Private fields
  _ownerTypeUri;
  _scope = MappingScope.TYPE_ONLY;
  _containmentFeature;
  _priority = 0;
  _keys;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.SORT_RULE;
  }
  // Getters and Setters
  get ownerTypeUri() {
    return this._ownerTypeUri;
  }
  set ownerTypeUri(value) {
    const oldValue = this._ownerTypeUri;
    this._ownerTypeUri = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(SortRuleImpl.OWNER_TYPE_URI),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => SortRuleImpl.OWNER_TYPE_URI,
        merge: () => false
      });
    }
  }
  get scope() {
    return this._scope;
  }
  set scope(value) {
    const oldValue = this._scope;
    this._scope = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(SortRuleImpl.SCOPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => SortRuleImpl.SCOPE,
        merge: () => false
      });
    }
  }
  get containmentFeature() {
    return this._containmentFeature;
  }
  set containmentFeature(value) {
    const oldValue = this._containmentFeature;
    this._containmentFeature = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(SortRuleImpl.CONTAINMENT_FEATURE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => SortRuleImpl.CONTAINMENT_FEATURE,
        merge: () => false
      });
    }
  }
  get priority() {
    return this._priority;
  }
  set priority(value) {
    const oldValue = this._priority;
    this._priority = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(SortRuleImpl.PRIORITY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => SortRuleImpl.PRIORITY,
        merge: () => false
      });
    }
  }
  get keys() {
    if (!this._keys) {
      this._keys = createContainmentEList(this, this.eClass().getEStructuralFeature("keys"));
    }
    return this._keys;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case SortRuleImpl.OWNER_TYPE_URI:
        return this.ownerTypeUri;
      case SortRuleImpl.SCOPE:
        return this.scope;
      case SortRuleImpl.CONTAINMENT_FEATURE:
        return this.containmentFeature;
      case SortRuleImpl.PRIORITY:
        return this.priority;
      case SortRuleImpl.KEYS:
        return this.keys;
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
      case SortRuleImpl.OWNER_TYPE_URI:
        this.ownerTypeUri = newValue;
        super.eSet(feature, newValue);
        break;
      case SortRuleImpl.SCOPE:
        this.scope = newValue;
        super.eSet(feature, newValue);
        break;
      case SortRuleImpl.CONTAINMENT_FEATURE:
        this.containmentFeature = newValue;
        super.eSet(feature, newValue);
        break;
      case SortRuleImpl.PRIORITY:
        this.priority = newValue;
        super.eSet(feature, newValue);
        break;
      case SortRuleImpl.KEYS:
        this.keys.clear();
        this.keys.addAll(newValue);
        super.eSet(feature, newValue);
        break;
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
      case SortRuleImpl.OWNER_TYPE_URI:
        return this._ownerTypeUri !== void 0;
      case SortRuleImpl.SCOPE:
        return this._scope !== MappingScope.TYPE_ONLY;
      case SortRuleImpl.CONTAINMENT_FEATURE:
        return this._containmentFeature !== void 0;
      case SortRuleImpl.PRIORITY:
        return this._priority !== 0;
      case SortRuleImpl.KEYS:
        return this._keys !== void 0 && !this._keys.isEmpty();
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
      case SortRuleImpl.OWNER_TYPE_URI:
        this._ownerTypeUri = void 0;
        return;
      case SortRuleImpl.SCOPE:
        this._scope = MappingScope.TYPE_ONLY;
        return;
      case SortRuleImpl.CONTAINMENT_FEATURE:
        this._containmentFeature = void 0;
        return;
      case SortRuleImpl.PRIORITY:
        this._priority = 0;
        return;
      case SortRuleImpl.KEYS:
        if (this._keys) this._keys.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const SortDirection = {
  ASC: "ASC",
  DESC: "DESC"
};

class SortKeyImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static FEATURE_NAME = 0;
  static DIRECTION = 1;
  static CASE_INSENSITIVE = 2;
  static NULLS_LAST = 3;
  // Private fields
  _featureName;
  _direction = SortDirection.ASC;
  _caseInsensitive = true;
  _nullsLast = true;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.SORT_KEY;
  }
  // Getters and Setters
  get featureName() {
    return this._featureName;
  }
  set featureName(value) {
    const oldValue = this._featureName;
    this._featureName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(SortKeyImpl.FEATURE_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => SortKeyImpl.FEATURE_NAME,
        merge: () => false
      });
    }
  }
  get direction() {
    return this._direction;
  }
  set direction(value) {
    const oldValue = this._direction;
    this._direction = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(SortKeyImpl.DIRECTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => SortKeyImpl.DIRECTION,
        merge: () => false
      });
    }
  }
  get caseInsensitive() {
    return this._caseInsensitive;
  }
  set caseInsensitive(value) {
    const oldValue = this._caseInsensitive;
    this._caseInsensitive = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(SortKeyImpl.CASE_INSENSITIVE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => SortKeyImpl.CASE_INSENSITIVE,
        merge: () => false
      });
    }
  }
  get nullsLast() {
    return this._nullsLast;
  }
  set nullsLast(value) {
    const oldValue = this._nullsLast;
    this._nullsLast = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(SortKeyImpl.NULLS_LAST),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => SortKeyImpl.NULLS_LAST,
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
      case SortKeyImpl.FEATURE_NAME:
        return this.featureName;
      case SortKeyImpl.DIRECTION:
        return this.direction;
      case SortKeyImpl.CASE_INSENSITIVE:
        return this.caseInsensitive;
      case SortKeyImpl.NULLS_LAST:
        return this.nullsLast;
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
      case SortKeyImpl.FEATURE_NAME:
        this.featureName = newValue;
        super.eSet(feature, newValue);
        break;
      case SortKeyImpl.DIRECTION:
        this.direction = newValue;
        super.eSet(feature, newValue);
        break;
      case SortKeyImpl.CASE_INSENSITIVE:
        this.caseInsensitive = newValue;
        super.eSet(feature, newValue);
        break;
      case SortKeyImpl.NULLS_LAST:
        this.nullsLast = newValue;
        super.eSet(feature, newValue);
        break;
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
      case SortKeyImpl.FEATURE_NAME:
        return this._featureName !== void 0;
      case SortKeyImpl.DIRECTION:
        return this._direction !== SortDirection.ASC;
      case SortKeyImpl.CASE_INSENSITIVE:
        return this._caseInsensitive !== true;
      case SortKeyImpl.NULLS_LAST:
        return this._nullsLast !== true;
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
      case SortKeyImpl.FEATURE_NAME:
        this._featureName = void 0;
        return;
      case SortKeyImpl.DIRECTION:
        this._direction = SortDirection.ASC;
        return;
      case SortKeyImpl.CASE_INSENSITIVE:
        this._caseInsensitive = true;
        return;
      case SortKeyImpl.NULLS_LAST:
        this._nullsLast = true;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const Visibility = {
  DEFAULT: "DEFAULT",
  VISIBLE: "VISIBLE",
  HIDDEN: "HIDDEN"
};

class FeatureRuleImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static TARGET_TYPE_URI = 0;
  static SCOPE = 1;
  static FEATURE_NAME = 2;
  static VISIBILITY = 3;
  static READ_ONLY = 4;
  static GROUP = 5;
  static ORDER = 6;
  static CONDITION = 7;
  static PRIORITY = 8;
  // Private fields
  _targetTypeUri;
  _scope = MappingScope.TYPE_ONLY;
  _featureName;
  _visibility = Visibility.DEFAULT;
  _readOnly = false;
  _group;
  _order = 0;
  _condition;
  _priority = 0;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.FEATURE_RULE;
  }
  // Getters and Setters
  get targetTypeUri() {
    return this._targetTypeUri;
  }
  set targetTypeUri(value) {
    const oldValue = this._targetTypeUri;
    this._targetTypeUri = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FeatureRuleImpl.TARGET_TYPE_URI),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FeatureRuleImpl.TARGET_TYPE_URI,
        merge: () => false
      });
    }
  }
  get scope() {
    return this._scope;
  }
  set scope(value) {
    const oldValue = this._scope;
    this._scope = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FeatureRuleImpl.SCOPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FeatureRuleImpl.SCOPE,
        merge: () => false
      });
    }
  }
  get featureName() {
    return this._featureName;
  }
  set featureName(value) {
    const oldValue = this._featureName;
    this._featureName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FeatureRuleImpl.FEATURE_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FeatureRuleImpl.FEATURE_NAME,
        merge: () => false
      });
    }
  }
  get visibility() {
    return this._visibility;
  }
  set visibility(value) {
    const oldValue = this._visibility;
    this._visibility = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FeatureRuleImpl.VISIBILITY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FeatureRuleImpl.VISIBILITY,
        merge: () => false
      });
    }
  }
  get readOnly() {
    return this._readOnly;
  }
  set readOnly(value) {
    const oldValue = this._readOnly;
    this._readOnly = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FeatureRuleImpl.READ_ONLY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FeatureRuleImpl.READ_ONLY,
        merge: () => false
      });
    }
  }
  get group() {
    return this._group;
  }
  set group(value) {
    const oldValue = this._group;
    this._group = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FeatureRuleImpl.GROUP),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FeatureRuleImpl.GROUP,
        merge: () => false
      });
    }
  }
  get order() {
    return this._order;
  }
  set order(value) {
    const oldValue = this._order;
    this._order = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FeatureRuleImpl.ORDER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FeatureRuleImpl.ORDER,
        merge: () => false
      });
    }
  }
  get condition() {
    return this._condition;
  }
  set condition(value) {
    const oldValue = this._condition;
    this._condition = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FeatureRuleImpl.CONDITION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FeatureRuleImpl.CONDITION,
        merge: () => false
      });
    }
  }
  get priority() {
    return this._priority;
  }
  set priority(value) {
    const oldValue = this._priority;
    this._priority = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FeatureRuleImpl.PRIORITY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FeatureRuleImpl.PRIORITY,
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
      case FeatureRuleImpl.TARGET_TYPE_URI:
        return this.targetTypeUri;
      case FeatureRuleImpl.SCOPE:
        return this.scope;
      case FeatureRuleImpl.FEATURE_NAME:
        return this.featureName;
      case FeatureRuleImpl.VISIBILITY:
        return this.visibility;
      case FeatureRuleImpl.READ_ONLY:
        return this.readOnly;
      case FeatureRuleImpl.GROUP:
        return this.group;
      case FeatureRuleImpl.ORDER:
        return this.order;
      case FeatureRuleImpl.CONDITION:
        return this.condition;
      case FeatureRuleImpl.PRIORITY:
        return this.priority;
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
      case FeatureRuleImpl.TARGET_TYPE_URI:
        this.targetTypeUri = newValue;
        super.eSet(feature, newValue);
        break;
      case FeatureRuleImpl.SCOPE:
        this.scope = newValue;
        super.eSet(feature, newValue);
        break;
      case FeatureRuleImpl.FEATURE_NAME:
        this.featureName = newValue;
        super.eSet(feature, newValue);
        break;
      case FeatureRuleImpl.VISIBILITY:
        this.visibility = newValue;
        super.eSet(feature, newValue);
        break;
      case FeatureRuleImpl.READ_ONLY:
        this.readOnly = newValue;
        super.eSet(feature, newValue);
        break;
      case FeatureRuleImpl.GROUP:
        this.group = newValue;
        super.eSet(feature, newValue);
        break;
      case FeatureRuleImpl.ORDER:
        this.order = newValue;
        super.eSet(feature, newValue);
        break;
      case FeatureRuleImpl.CONDITION:
        this.condition = newValue;
        super.eSet(feature, newValue);
        break;
      case FeatureRuleImpl.PRIORITY:
        this.priority = newValue;
        super.eSet(feature, newValue);
        break;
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
      case FeatureRuleImpl.TARGET_TYPE_URI:
        return this._targetTypeUri !== void 0;
      case FeatureRuleImpl.SCOPE:
        return this._scope !== MappingScope.TYPE_ONLY;
      case FeatureRuleImpl.FEATURE_NAME:
        return this._featureName !== void 0;
      case FeatureRuleImpl.VISIBILITY:
        return this._visibility !== Visibility.DEFAULT;
      case FeatureRuleImpl.READ_ONLY:
        return this._readOnly !== false;
      case FeatureRuleImpl.GROUP:
        return this._group !== void 0;
      case FeatureRuleImpl.ORDER:
        return this._order !== 0;
      case FeatureRuleImpl.CONDITION:
        return this._condition !== void 0;
      case FeatureRuleImpl.PRIORITY:
        return this._priority !== 0;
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
      case FeatureRuleImpl.TARGET_TYPE_URI:
        this._targetTypeUri = void 0;
        return;
      case FeatureRuleImpl.SCOPE:
        this._scope = MappingScope.TYPE_ONLY;
        return;
      case FeatureRuleImpl.FEATURE_NAME:
        this._featureName = void 0;
        return;
      case FeatureRuleImpl.VISIBILITY:
        this._visibility = Visibility.DEFAULT;
        return;
      case FeatureRuleImpl.READ_ONLY:
        this._readOnly = false;
        return;
      case FeatureRuleImpl.GROUP:
        this._group = void 0;
        return;
      case FeatureRuleImpl.ORDER:
        this._order = 0;
        return;
      case FeatureRuleImpl.CONDITION:
        this._condition = void 0;
        return;
      case FeatureRuleImpl.PRIORITY:
        this._priority = 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const ActionType = {
  QUERY: "QUERY",
  VALIDATION: "VALIDATION",
  DOCUMENTATION: "DOCUMENTATION",
  TRANSFORMATION: "TRANSFORMATION",
  CUSTOM: "CUSTOM"
};

const ActionScope = {
  OBJECT: "OBJECT",
  EDITOR: "EDITOR",
  BOTH: "BOTH"
};

class AbstractActionImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static ACTION_ID = 0;
  static LABEL = 1;
  static DESCRIPTION = 2;
  static ICON = 3;
  static ACTION_TYPE = 4;
  static ACTION_SCOPE = 5;
  static TARGET_TYPE_URI = 6;
  static TARGET_SCOPE = 7;
  static PERSPECTIVE_IDS = 8;
  static AVAILABLE_WHEN = 9;
  static ENABLED_WHEN = 10;
  static ORDER = 11;
  static ENABLED = 12;
  static INPUT_SPEC = 13;
  static PARAMETERS = 14;
  static RETURN_TYPES = 15;
  static MENU_GROUP = 16;
  static MENU_ORDER = 17;
  static KEYBINDING = 18;
  // Private fields
  _actionId;
  _label;
  _description;
  _icon;
  _actionType = ActionType.CUSTOM;
  _actionScope = ActionScope.OBJECT;
  _targetTypeUri;
  _targetScope = MappingScope.TYPE_AND_SUBTYPES;
  _perspectiveIds;
  _availableWhen;
  _enabledWhen;
  _order = 0;
  _enabled = true;
  _inputSpec;
  _parameters;
  _returnTypes;
  _menuGroup;
  _menuOrder = 0;
  _keybinding;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.ABSTRACT_ACTION;
  }
  // Getters and Setters
  get actionId() {
    return this._actionId;
  }
  set actionId(value) {
    const oldValue = this._actionId;
    this._actionId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AbstractActionImpl.ACTION_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AbstractActionImpl.ACTION_ID,
        merge: () => false
      });
    }
  }
  get label() {
    return this._label;
  }
  set label(value) {
    const oldValue = this._label;
    this._label = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AbstractActionImpl.LABEL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AbstractActionImpl.LABEL,
        merge: () => false
      });
    }
  }
  get description() {
    return this._description;
  }
  set description(value) {
    const oldValue = this._description;
    this._description = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AbstractActionImpl.DESCRIPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AbstractActionImpl.DESCRIPTION,
        merge: () => false
      });
    }
  }
  get icon() {
    return this._icon;
  }
  set icon(value) {
    const oldValue = this._icon;
    this._icon = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AbstractActionImpl.ICON),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AbstractActionImpl.ICON,
        merge: () => false
      });
    }
  }
  get actionType() {
    return this._actionType;
  }
  set actionType(value) {
    const oldValue = this._actionType;
    this._actionType = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AbstractActionImpl.ACTION_TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AbstractActionImpl.ACTION_TYPE,
        merge: () => false
      });
    }
  }
  get actionScope() {
    return this._actionScope;
  }
  set actionScope(value) {
    const oldValue = this._actionScope;
    this._actionScope = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AbstractActionImpl.ACTION_SCOPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AbstractActionImpl.ACTION_SCOPE,
        merge: () => false
      });
    }
  }
  get targetTypeUri() {
    return this._targetTypeUri;
  }
  set targetTypeUri(value) {
    const oldValue = this._targetTypeUri;
    this._targetTypeUri = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AbstractActionImpl.TARGET_TYPE_URI),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AbstractActionImpl.TARGET_TYPE_URI,
        merge: () => false
      });
    }
  }
  get targetScope() {
    return this._targetScope;
  }
  set targetScope(value) {
    const oldValue = this._targetScope;
    this._targetScope = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AbstractActionImpl.TARGET_SCOPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AbstractActionImpl.TARGET_SCOPE,
        merge: () => false
      });
    }
  }
  get perspectiveIds() {
    if (!this._perspectiveIds) {
      this._perspectiveIds = createBasicEList(this, this.eClass().getEStructuralFeature("perspectiveIds"));
    }
    return this._perspectiveIds;
  }
  get availableWhen() {
    return this._availableWhen;
  }
  set availableWhen(value) {
    const oldValue = this._availableWhen;
    this._availableWhen = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AbstractActionImpl.AVAILABLE_WHEN),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AbstractActionImpl.AVAILABLE_WHEN,
        merge: () => false
      });
    }
  }
  get enabledWhen() {
    return this._enabledWhen;
  }
  set enabledWhen(value) {
    const oldValue = this._enabledWhen;
    this._enabledWhen = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AbstractActionImpl.ENABLED_WHEN),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AbstractActionImpl.ENABLED_WHEN,
        merge: () => false
      });
    }
  }
  get order() {
    return this._order;
  }
  set order(value) {
    const oldValue = this._order;
    this._order = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AbstractActionImpl.ORDER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AbstractActionImpl.ORDER,
        merge: () => false
      });
    }
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(value) {
    const oldValue = this._enabled;
    this._enabled = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AbstractActionImpl.ENABLED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AbstractActionImpl.ENABLED,
        merge: () => false
      });
    }
  }
  get inputSpec() {
    return this._inputSpec;
  }
  set inputSpec(value) {
    const oldValue = this._inputSpec;
    this._inputSpec = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AbstractActionImpl.INPUT_SPEC),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AbstractActionImpl.INPUT_SPEC,
        merge: () => false
      });
    }
  }
  get parameters() {
    if (!this._parameters) {
      this._parameters = createContainmentEList(this, this.eClass().getEStructuralFeature("parameters"));
    }
    return this._parameters;
  }
  get returnTypes() {
    if (!this._returnTypes) {
      this._returnTypes = createBasicEList(this, this.eClass().getEStructuralFeature("returnTypes"));
    }
    return this._returnTypes;
  }
  get menuGroup() {
    return this._menuGroup;
  }
  set menuGroup(value) {
    const oldValue = this._menuGroup;
    this._menuGroup = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AbstractActionImpl.MENU_GROUP),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AbstractActionImpl.MENU_GROUP,
        merge: () => false
      });
    }
  }
  get menuOrder() {
    return this._menuOrder;
  }
  set menuOrder(value) {
    const oldValue = this._menuOrder;
    this._menuOrder = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AbstractActionImpl.MENU_ORDER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AbstractActionImpl.MENU_ORDER,
        merge: () => false
      });
    }
  }
  get keybinding() {
    return this._keybinding;
  }
  set keybinding(value) {
    const oldValue = this._keybinding;
    this._keybinding = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AbstractActionImpl.KEYBINDING),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AbstractActionImpl.KEYBINDING,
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
      case AbstractActionImpl.ACTION_ID:
        return this.actionId;
      case AbstractActionImpl.LABEL:
        return this.label;
      case AbstractActionImpl.DESCRIPTION:
        return this.description;
      case AbstractActionImpl.ICON:
        return this.icon;
      case AbstractActionImpl.ACTION_TYPE:
        return this.actionType;
      case AbstractActionImpl.ACTION_SCOPE:
        return this.actionScope;
      case AbstractActionImpl.TARGET_TYPE_URI:
        return this.targetTypeUri;
      case AbstractActionImpl.TARGET_SCOPE:
        return this.targetScope;
      case AbstractActionImpl.PERSPECTIVE_IDS:
        return this.perspectiveIds;
      case AbstractActionImpl.AVAILABLE_WHEN:
        return this.availableWhen;
      case AbstractActionImpl.ENABLED_WHEN:
        return this.enabledWhen;
      case AbstractActionImpl.ORDER:
        return this.order;
      case AbstractActionImpl.ENABLED:
        return this.enabled;
      case AbstractActionImpl.INPUT_SPEC:
        return this.inputSpec;
      case AbstractActionImpl.PARAMETERS:
        return this.parameters;
      case AbstractActionImpl.RETURN_TYPES:
        return this.returnTypes;
      case AbstractActionImpl.MENU_GROUP:
        return this.menuGroup;
      case AbstractActionImpl.MENU_ORDER:
        return this.menuOrder;
      case AbstractActionImpl.KEYBINDING:
        return this.keybinding;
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
      case AbstractActionImpl.ACTION_ID:
        this.actionId = newValue;
        super.eSet(feature, newValue);
        break;
      case AbstractActionImpl.LABEL:
        this.label = newValue;
        super.eSet(feature, newValue);
        break;
      case AbstractActionImpl.DESCRIPTION:
        this.description = newValue;
        super.eSet(feature, newValue);
        break;
      case AbstractActionImpl.ICON:
        this.icon = newValue;
        super.eSet(feature, newValue);
        break;
      case AbstractActionImpl.ACTION_TYPE:
        this.actionType = newValue;
        super.eSet(feature, newValue);
        break;
      case AbstractActionImpl.ACTION_SCOPE:
        this.actionScope = newValue;
        super.eSet(feature, newValue);
        break;
      case AbstractActionImpl.TARGET_TYPE_URI:
        this.targetTypeUri = newValue;
        super.eSet(feature, newValue);
        break;
      case AbstractActionImpl.TARGET_SCOPE:
        this.targetScope = newValue;
        super.eSet(feature, newValue);
        break;
      case AbstractActionImpl.PERSPECTIVE_IDS:
        this.perspectiveIds.clear();
        this.perspectiveIds.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case AbstractActionImpl.AVAILABLE_WHEN:
        this.availableWhen = newValue;
        super.eSet(feature, newValue);
        break;
      case AbstractActionImpl.ENABLED_WHEN:
        this.enabledWhen = newValue;
        super.eSet(feature, newValue);
        break;
      case AbstractActionImpl.ORDER:
        this.order = newValue;
        super.eSet(feature, newValue);
        break;
      case AbstractActionImpl.ENABLED:
        this.enabled = newValue;
        super.eSet(feature, newValue);
        break;
      case AbstractActionImpl.INPUT_SPEC:
        this.inputSpec = newValue;
        super.eSet(feature, newValue);
        break;
      case AbstractActionImpl.PARAMETERS:
        this.parameters.clear();
        this.parameters.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case AbstractActionImpl.RETURN_TYPES:
        this.returnTypes.clear();
        this.returnTypes.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case AbstractActionImpl.MENU_GROUP:
        this.menuGroup = newValue;
        super.eSet(feature, newValue);
        break;
      case AbstractActionImpl.MENU_ORDER:
        this.menuOrder = newValue;
        super.eSet(feature, newValue);
        break;
      case AbstractActionImpl.KEYBINDING:
        this.keybinding = newValue;
        super.eSet(feature, newValue);
        break;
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
      case AbstractActionImpl.ACTION_ID:
        return this._actionId !== void 0;
      case AbstractActionImpl.LABEL:
        return this._label !== void 0;
      case AbstractActionImpl.DESCRIPTION:
        return this._description !== void 0;
      case AbstractActionImpl.ICON:
        return this._icon !== void 0;
      case AbstractActionImpl.ACTION_TYPE:
        return this._actionType !== ActionType.CUSTOM;
      case AbstractActionImpl.ACTION_SCOPE:
        return this._actionScope !== ActionScope.OBJECT;
      case AbstractActionImpl.TARGET_TYPE_URI:
        return this._targetTypeUri !== void 0;
      case AbstractActionImpl.TARGET_SCOPE:
        return this._targetScope !== MappingScope.TYPE_AND_SUBTYPES;
      case AbstractActionImpl.PERSPECTIVE_IDS:
        return this._perspectiveIds !== void 0 && !this._perspectiveIds.isEmpty();
      case AbstractActionImpl.AVAILABLE_WHEN:
        return this._availableWhen !== void 0;
      case AbstractActionImpl.ENABLED_WHEN:
        return this._enabledWhen !== void 0;
      case AbstractActionImpl.ORDER:
        return this._order !== 0;
      case AbstractActionImpl.ENABLED:
        return this._enabled !== true;
      case AbstractActionImpl.INPUT_SPEC:
        return this._inputSpec !== void 0;
      case AbstractActionImpl.PARAMETERS:
        return this._parameters !== void 0 && !this._parameters.isEmpty();
      case AbstractActionImpl.RETURN_TYPES:
        return this._returnTypes !== void 0 && !this._returnTypes.isEmpty();
      case AbstractActionImpl.MENU_GROUP:
        return this._menuGroup !== void 0;
      case AbstractActionImpl.MENU_ORDER:
        return this._menuOrder !== 0;
      case AbstractActionImpl.KEYBINDING:
        return this._keybinding !== void 0;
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
      case AbstractActionImpl.ACTION_ID:
        this._actionId = void 0;
        return;
      case AbstractActionImpl.LABEL:
        this._label = void 0;
        return;
      case AbstractActionImpl.DESCRIPTION:
        this._description = void 0;
        return;
      case AbstractActionImpl.ICON:
        this._icon = void 0;
        return;
      case AbstractActionImpl.ACTION_TYPE:
        this._actionType = ActionType.CUSTOM;
        return;
      case AbstractActionImpl.ACTION_SCOPE:
        this._actionScope = ActionScope.OBJECT;
        return;
      case AbstractActionImpl.TARGET_TYPE_URI:
        this._targetTypeUri = void 0;
        return;
      case AbstractActionImpl.TARGET_SCOPE:
        this._targetScope = MappingScope.TYPE_AND_SUBTYPES;
        return;
      case AbstractActionImpl.PERSPECTIVE_IDS:
        if (this._perspectiveIds) this._perspectiveIds.clear();
        return;
      case AbstractActionImpl.AVAILABLE_WHEN:
        this._availableWhen = void 0;
        return;
      case AbstractActionImpl.ENABLED_WHEN:
        this._enabledWhen = void 0;
        return;
      case AbstractActionImpl.ORDER:
        this._order = 0;
        return;
      case AbstractActionImpl.ENABLED:
        this._enabled = true;
        return;
      case AbstractActionImpl.INPUT_SPEC:
        this._inputSpec = void 0;
        return;
      case AbstractActionImpl.PARAMETERS:
        if (this._parameters) this._parameters.clear();
        return;
      case AbstractActionImpl.RETURN_TYPES:
        if (this._returnTypes) this._returnTypes.clear();
        return;
      case AbstractActionImpl.MENU_GROUP:
        this._menuGroup = void 0;
        return;
      case AbstractActionImpl.MENU_ORDER:
        this._menuOrder = 0;
        return;
      case AbstractActionImpl.KEYBINDING:
        this._keybinding = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class QuickActionImpl extends AbstractActionImpl {
  // Feature ID Constants (eLiterals)
  // Private fields
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.QUICK_ACTION;
  }
  // Getters and Setters
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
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
      default:
        super.eUnset(feature);
    }
  }
}

const ExecutionEnvironment = {
  MAIN_THREAD: "MAIN_THREAD",
  WEB_WORKER: "WEB_WORKER"
};

class InternalActionImpl extends AbstractActionImpl {
  // Feature ID Constants (eLiterals)
  static HANDLER_ID = 19;
  static EXECUTION_ENVIRONMENT = 20;
  static TIMEOUT_MS = 21;
  // Private fields
  _handlerId;
  _executionEnvironment = ExecutionEnvironment.MAIN_THREAD;
  _timeoutMs = 3e4;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.INTERNAL_ACTION;
  }
  // Getters and Setters
  get handlerId() {
    return this._handlerId;
  }
  set handlerId(value) {
    const oldValue = this._handlerId;
    this._handlerId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(InternalActionImpl.HANDLER_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => InternalActionImpl.HANDLER_ID,
        merge: () => false
      });
    }
  }
  get executionEnvironment() {
    return this._executionEnvironment;
  }
  set executionEnvironment(value) {
    const oldValue = this._executionEnvironment;
    this._executionEnvironment = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(InternalActionImpl.EXECUTION_ENVIRONMENT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => InternalActionImpl.EXECUTION_ENVIRONMENT,
        merge: () => false
      });
    }
  }
  get timeoutMs() {
    return this._timeoutMs;
  }
  set timeoutMs(value) {
    const oldValue = this._timeoutMs;
    this._timeoutMs = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(InternalActionImpl.TIMEOUT_MS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => InternalActionImpl.TIMEOUT_MS,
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
      case InternalActionImpl.HANDLER_ID:
        return this.handlerId;
      case InternalActionImpl.EXECUTION_ENVIRONMENT:
        return this.executionEnvironment;
      case InternalActionImpl.TIMEOUT_MS:
        return this.timeoutMs;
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
      case InternalActionImpl.HANDLER_ID:
        this.handlerId = newValue;
        super.eSet(feature, newValue);
        break;
      case InternalActionImpl.EXECUTION_ENVIRONMENT:
        this.executionEnvironment = newValue;
        super.eSet(feature, newValue);
        break;
      case InternalActionImpl.TIMEOUT_MS:
        this.timeoutMs = newValue;
        super.eSet(feature, newValue);
        break;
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
      case InternalActionImpl.HANDLER_ID:
        return this._handlerId !== void 0;
      case InternalActionImpl.EXECUTION_ENVIRONMENT:
        return this._executionEnvironment !== ExecutionEnvironment.MAIN_THREAD;
      case InternalActionImpl.TIMEOUT_MS:
        return this._timeoutMs !== 3e4;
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
      case InternalActionImpl.HANDLER_ID:
        this._handlerId = void 0;
        return;
      case InternalActionImpl.EXECUTION_ENVIRONMENT:
        this._executionEnvironment = ExecutionEnvironment.MAIN_THREAD;
        return;
      case InternalActionImpl.TIMEOUT_MS:
        this._timeoutMs = 3e4;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const HttpMethod = {
  GET: "GET",
  POST: "POST",
  PUT: "PUT",
  PATCH: "PATCH",
  DELETE: "DELETE"
};

const SerializationType = {
  QUERY_PARAMS: "QUERY_PARAMS",
  JSON_BODY: "JSON_BODY",
  XMI_BODY: "XMI_BODY",
  MULTIPART: "MULTIPART"
};

const ExecutionMode = {
  SYNC: "SYNC",
  ASYNC: "ASYNC"
};

class RemoteActionImpl extends AbstractActionImpl {
  // Feature ID Constants (eLiterals)
  static ENDPOINT_URL = 19;
  static HTTP_METHOD = 20;
  static SERIALIZATION = 21;
  static CONTENT_TYPE = 22;
  static AUTH_CONFIG = 23;
  static CONNECTION_TIMEOUT_MS = 24;
  static READ_TIMEOUT_MS = 25;
  static RETRY_CONFIG = 26;
  static EXECUTION_MODE = 27;
  static ASYNC_CONFIG = 28;
  static RESPONSE_MAPPING = 29;
  // Private fields
  _endpointUrl;
  _httpMethod = HttpMethod.POST;
  _serialization = SerializationType.JSON_BODY;
  _contentType = "application/json";
  _authConfig;
  _connectionTimeoutMs = 1e4;
  _readTimeoutMs = 3e4;
  _retryConfig;
  _executionMode = ExecutionMode.SYNC;
  _asyncConfig;
  _responseMapping;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.REMOTE_ACTION;
  }
  // Getters and Setters
  get endpointUrl() {
    return this._endpointUrl;
  }
  set endpointUrl(value) {
    const oldValue = this._endpointUrl;
    this._endpointUrl = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RemoteActionImpl.ENDPOINT_URL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RemoteActionImpl.ENDPOINT_URL,
        merge: () => false
      });
    }
  }
  get httpMethod() {
    return this._httpMethod;
  }
  set httpMethod(value) {
    const oldValue = this._httpMethod;
    this._httpMethod = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RemoteActionImpl.HTTP_METHOD),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RemoteActionImpl.HTTP_METHOD,
        merge: () => false
      });
    }
  }
  get serialization() {
    return this._serialization;
  }
  set serialization(value) {
    const oldValue = this._serialization;
    this._serialization = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RemoteActionImpl.SERIALIZATION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RemoteActionImpl.SERIALIZATION,
        merge: () => false
      });
    }
  }
  get contentType() {
    return this._contentType;
  }
  set contentType(value) {
    const oldValue = this._contentType;
    this._contentType = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RemoteActionImpl.CONTENT_TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RemoteActionImpl.CONTENT_TYPE,
        merge: () => false
      });
    }
  }
  get authConfig() {
    return this._authConfig;
  }
  set authConfig(value) {
    const oldValue = this._authConfig;
    this._authConfig = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RemoteActionImpl.AUTH_CONFIG),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RemoteActionImpl.AUTH_CONFIG,
        merge: () => false
      });
    }
  }
  get connectionTimeoutMs() {
    return this._connectionTimeoutMs;
  }
  set connectionTimeoutMs(value) {
    const oldValue = this._connectionTimeoutMs;
    this._connectionTimeoutMs = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RemoteActionImpl.CONNECTION_TIMEOUT_MS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RemoteActionImpl.CONNECTION_TIMEOUT_MS,
        merge: () => false
      });
    }
  }
  get readTimeoutMs() {
    return this._readTimeoutMs;
  }
  set readTimeoutMs(value) {
    const oldValue = this._readTimeoutMs;
    this._readTimeoutMs = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RemoteActionImpl.READ_TIMEOUT_MS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RemoteActionImpl.READ_TIMEOUT_MS,
        merge: () => false
      });
    }
  }
  get retryConfig() {
    return this._retryConfig;
  }
  set retryConfig(value) {
    const oldValue = this._retryConfig;
    this._retryConfig = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RemoteActionImpl.RETRY_CONFIG),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RemoteActionImpl.RETRY_CONFIG,
        merge: () => false
      });
    }
  }
  get executionMode() {
    return this._executionMode;
  }
  set executionMode(value) {
    const oldValue = this._executionMode;
    this._executionMode = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RemoteActionImpl.EXECUTION_MODE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RemoteActionImpl.EXECUTION_MODE,
        merge: () => false
      });
    }
  }
  get asyncConfig() {
    return this._asyncConfig;
  }
  set asyncConfig(value) {
    const oldValue = this._asyncConfig;
    this._asyncConfig = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RemoteActionImpl.ASYNC_CONFIG),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RemoteActionImpl.ASYNC_CONFIG,
        merge: () => false
      });
    }
  }
  get responseMapping() {
    return this._responseMapping;
  }
  set responseMapping(value) {
    const oldValue = this._responseMapping;
    this._responseMapping = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RemoteActionImpl.RESPONSE_MAPPING),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RemoteActionImpl.RESPONSE_MAPPING,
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
      case RemoteActionImpl.ENDPOINT_URL:
        return this.endpointUrl;
      case RemoteActionImpl.HTTP_METHOD:
        return this.httpMethod;
      case RemoteActionImpl.SERIALIZATION:
        return this.serialization;
      case RemoteActionImpl.CONTENT_TYPE:
        return this.contentType;
      case RemoteActionImpl.AUTH_CONFIG:
        return this.authConfig;
      case RemoteActionImpl.CONNECTION_TIMEOUT_MS:
        return this.connectionTimeoutMs;
      case RemoteActionImpl.READ_TIMEOUT_MS:
        return this.readTimeoutMs;
      case RemoteActionImpl.RETRY_CONFIG:
        return this.retryConfig;
      case RemoteActionImpl.EXECUTION_MODE:
        return this.executionMode;
      case RemoteActionImpl.ASYNC_CONFIG:
        return this.asyncConfig;
      case RemoteActionImpl.RESPONSE_MAPPING:
        return this.responseMapping;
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
      case RemoteActionImpl.ENDPOINT_URL:
        this.endpointUrl = newValue;
        super.eSet(feature, newValue);
        break;
      case RemoteActionImpl.HTTP_METHOD:
        this.httpMethod = newValue;
        super.eSet(feature, newValue);
        break;
      case RemoteActionImpl.SERIALIZATION:
        this.serialization = newValue;
        super.eSet(feature, newValue);
        break;
      case RemoteActionImpl.CONTENT_TYPE:
        this.contentType = newValue;
        super.eSet(feature, newValue);
        break;
      case RemoteActionImpl.AUTH_CONFIG:
        this.authConfig = newValue;
        super.eSet(feature, newValue);
        break;
      case RemoteActionImpl.CONNECTION_TIMEOUT_MS:
        this.connectionTimeoutMs = newValue;
        super.eSet(feature, newValue);
        break;
      case RemoteActionImpl.READ_TIMEOUT_MS:
        this.readTimeoutMs = newValue;
        super.eSet(feature, newValue);
        break;
      case RemoteActionImpl.RETRY_CONFIG:
        this.retryConfig = newValue;
        super.eSet(feature, newValue);
        break;
      case RemoteActionImpl.EXECUTION_MODE:
        this.executionMode = newValue;
        super.eSet(feature, newValue);
        break;
      case RemoteActionImpl.ASYNC_CONFIG:
        this.asyncConfig = newValue;
        super.eSet(feature, newValue);
        break;
      case RemoteActionImpl.RESPONSE_MAPPING:
        this.responseMapping = newValue;
        super.eSet(feature, newValue);
        break;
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
      case RemoteActionImpl.ENDPOINT_URL:
        return this._endpointUrl !== void 0;
      case RemoteActionImpl.HTTP_METHOD:
        return this._httpMethod !== HttpMethod.POST;
      case RemoteActionImpl.SERIALIZATION:
        return this._serialization !== SerializationType.JSON_BODY;
      case RemoteActionImpl.CONTENT_TYPE:
        return this._contentType !== "application/json";
      case RemoteActionImpl.AUTH_CONFIG:
        return this._authConfig !== void 0;
      case RemoteActionImpl.CONNECTION_TIMEOUT_MS:
        return this._connectionTimeoutMs !== 1e4;
      case RemoteActionImpl.READ_TIMEOUT_MS:
        return this._readTimeoutMs !== 3e4;
      case RemoteActionImpl.RETRY_CONFIG:
        return this._retryConfig !== void 0;
      case RemoteActionImpl.EXECUTION_MODE:
        return this._executionMode !== ExecutionMode.SYNC;
      case RemoteActionImpl.ASYNC_CONFIG:
        return this._asyncConfig !== void 0;
      case RemoteActionImpl.RESPONSE_MAPPING:
        return this._responseMapping !== void 0;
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
      case RemoteActionImpl.ENDPOINT_URL:
        this._endpointUrl = void 0;
        return;
      case RemoteActionImpl.HTTP_METHOD:
        this._httpMethod = HttpMethod.POST;
        return;
      case RemoteActionImpl.SERIALIZATION:
        this._serialization = SerializationType.JSON_BODY;
        return;
      case RemoteActionImpl.CONTENT_TYPE:
        this._contentType = "application/json";
        return;
      case RemoteActionImpl.AUTH_CONFIG:
        this._authConfig = void 0;
        return;
      case RemoteActionImpl.CONNECTION_TIMEOUT_MS:
        this._connectionTimeoutMs = 1e4;
        return;
      case RemoteActionImpl.READ_TIMEOUT_MS:
        this._readTimeoutMs = 3e4;
        return;
      case RemoteActionImpl.RETRY_CONFIG:
        this._retryConfig = void 0;
        return;
      case RemoteActionImpl.EXECUTION_MODE:
        this._executionMode = ExecutionMode.SYNC;
        return;
      case RemoteActionImpl.ASYNC_CONFIG:
        this._asyncConfig = void 0;
        return;
      case RemoteActionImpl.RESPONSE_MAPPING:
        this._responseMapping = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const ParameterType = {
  STRING: "STRING",
  NUMBER: "NUMBER",
  BOOLEAN: "BOOLEAN",
  DATE: "DATE",
  ENUM: "ENUM",
  FILE: "FILE",
  ECLASS_REF: "ECLASS_REF",
  EOBJECT_REF: "EOBJECT_REF"
};

class ActionParameterImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAME = 0;
  static DISPLAY_NAME = 1;
  static DESCRIPTION = 2;
  static TYPE = 3;
  static REQUIRED = 4;
  static DEFAULT_VALUE = 5;
  static ENUM_VALUES = 6;
  static VALIDATION_EXPRESSION = 7;
  // Private fields
  _name;
  _displayName;
  _description;
  _type = ParameterType.STRING;
  _required = false;
  _defaultValue;
  _enumValues;
  _validationExpression;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.ACTION_PARAMETER;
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
        getFeature: () => this.eClass().getEStructuralFeature(ActionParameterImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ActionParameterImpl.NAME,
        merge: () => false
      });
    }
  }
  get displayName() {
    return this._displayName;
  }
  set displayName(value) {
    const oldValue = this._displayName;
    this._displayName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ActionParameterImpl.DISPLAY_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ActionParameterImpl.DISPLAY_NAME,
        merge: () => false
      });
    }
  }
  get description() {
    return this._description;
  }
  set description(value) {
    const oldValue = this._description;
    this._description = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ActionParameterImpl.DESCRIPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ActionParameterImpl.DESCRIPTION,
        merge: () => false
      });
    }
  }
  get type() {
    return this._type;
  }
  set type(value) {
    const oldValue = this._type;
    this._type = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ActionParameterImpl.TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ActionParameterImpl.TYPE,
        merge: () => false
      });
    }
  }
  get required() {
    return this._required;
  }
  set required(value) {
    const oldValue = this._required;
    this._required = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ActionParameterImpl.REQUIRED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ActionParameterImpl.REQUIRED,
        merge: () => false
      });
    }
  }
  get defaultValue() {
    return this._defaultValue;
  }
  set defaultValue(value) {
    const oldValue = this._defaultValue;
    this._defaultValue = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ActionParameterImpl.DEFAULT_VALUE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ActionParameterImpl.DEFAULT_VALUE,
        merge: () => false
      });
    }
  }
  get enumValues() {
    if (!this._enumValues) {
      this._enumValues = createBasicEList(this, this.eClass().getEStructuralFeature("enumValues"));
    }
    return this._enumValues;
  }
  get validationExpression() {
    return this._validationExpression;
  }
  set validationExpression(value) {
    const oldValue = this._validationExpression;
    this._validationExpression = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ActionParameterImpl.VALIDATION_EXPRESSION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ActionParameterImpl.VALIDATION_EXPRESSION,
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
      case ActionParameterImpl.NAME:
        return this.name;
      case ActionParameterImpl.DISPLAY_NAME:
        return this.displayName;
      case ActionParameterImpl.DESCRIPTION:
        return this.description;
      case ActionParameterImpl.TYPE:
        return this.type;
      case ActionParameterImpl.REQUIRED:
        return this.required;
      case ActionParameterImpl.DEFAULT_VALUE:
        return this.defaultValue;
      case ActionParameterImpl.ENUM_VALUES:
        return this.enumValues;
      case ActionParameterImpl.VALIDATION_EXPRESSION:
        return this.validationExpression;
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
      case ActionParameterImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case ActionParameterImpl.DISPLAY_NAME:
        this.displayName = newValue;
        super.eSet(feature, newValue);
        break;
      case ActionParameterImpl.DESCRIPTION:
        this.description = newValue;
        super.eSet(feature, newValue);
        break;
      case ActionParameterImpl.TYPE:
        this.type = newValue;
        super.eSet(feature, newValue);
        break;
      case ActionParameterImpl.REQUIRED:
        this.required = newValue;
        super.eSet(feature, newValue);
        break;
      case ActionParameterImpl.DEFAULT_VALUE:
        this.defaultValue = newValue;
        super.eSet(feature, newValue);
        break;
      case ActionParameterImpl.ENUM_VALUES:
        this.enumValues.clear();
        this.enumValues.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case ActionParameterImpl.VALIDATION_EXPRESSION:
        this.validationExpression = newValue;
        super.eSet(feature, newValue);
        break;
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
      case ActionParameterImpl.NAME:
        return this._name !== void 0;
      case ActionParameterImpl.DISPLAY_NAME:
        return this._displayName !== void 0;
      case ActionParameterImpl.DESCRIPTION:
        return this._description !== void 0;
      case ActionParameterImpl.TYPE:
        return this._type !== ParameterType.STRING;
      case ActionParameterImpl.REQUIRED:
        return this._required !== false;
      case ActionParameterImpl.DEFAULT_VALUE:
        return this._defaultValue !== void 0;
      case ActionParameterImpl.ENUM_VALUES:
        return this._enumValues !== void 0 && !this._enumValues.isEmpty();
      case ActionParameterImpl.VALIDATION_EXPRESSION:
        return this._validationExpression !== void 0;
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
      case ActionParameterImpl.NAME:
        this._name = void 0;
        return;
      case ActionParameterImpl.DISPLAY_NAME:
        this._displayName = void 0;
        return;
      case ActionParameterImpl.DESCRIPTION:
        this._description = void 0;
        return;
      case ActionParameterImpl.TYPE:
        this._type = ParameterType.STRING;
        return;
      case ActionParameterImpl.REQUIRED:
        this._required = false;
        return;
      case ActionParameterImpl.DEFAULT_VALUE:
        this._defaultValue = void 0;
        return;
      case ActionParameterImpl.ENUM_VALUES:
        if (this._enumValues) this._enumValues.clear();
        return;
      case ActionParameterImpl.VALIDATION_EXPRESSION:
        this._validationExpression = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class InputSpecificationImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static INCLUDE_SELECTION = 0;
  static INCLUDE_SCHEMA = 1;
  static SCHEMA_SCOPE = 2;
  static OCL_FILTERS = 3;
  // Private fields
  _includeSelection = true;
  _includeSchema = false;
  _schemaScope = "REFERENCED";
  _oclFilters;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.INPUT_SPECIFICATION;
  }
  // Getters and Setters
  get includeSelection() {
    return this._includeSelection;
  }
  set includeSelection(value) {
    const oldValue = this._includeSelection;
    this._includeSelection = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(InputSpecificationImpl.INCLUDE_SELECTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => InputSpecificationImpl.INCLUDE_SELECTION,
        merge: () => false
      });
    }
  }
  get includeSchema() {
    return this._includeSchema;
  }
  set includeSchema(value) {
    const oldValue = this._includeSchema;
    this._includeSchema = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(InputSpecificationImpl.INCLUDE_SCHEMA),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => InputSpecificationImpl.INCLUDE_SCHEMA,
        merge: () => false
      });
    }
  }
  get schemaScope() {
    return this._schemaScope;
  }
  set schemaScope(value) {
    const oldValue = this._schemaScope;
    this._schemaScope = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(InputSpecificationImpl.SCHEMA_SCOPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => InputSpecificationImpl.SCHEMA_SCOPE,
        merge: () => false
      });
    }
  }
  get oclFilters() {
    if (!this._oclFilters) {
      this._oclFilters = createContainmentEList(this, this.eClass().getEStructuralFeature("oclFilters"));
    }
    return this._oclFilters;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case InputSpecificationImpl.INCLUDE_SELECTION:
        return this.includeSelection;
      case InputSpecificationImpl.INCLUDE_SCHEMA:
        return this.includeSchema;
      case InputSpecificationImpl.SCHEMA_SCOPE:
        return this.schemaScope;
      case InputSpecificationImpl.OCL_FILTERS:
        return this.oclFilters;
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
      case InputSpecificationImpl.INCLUDE_SELECTION:
        this.includeSelection = newValue;
        super.eSet(feature, newValue);
        break;
      case InputSpecificationImpl.INCLUDE_SCHEMA:
        this.includeSchema = newValue;
        super.eSet(feature, newValue);
        break;
      case InputSpecificationImpl.SCHEMA_SCOPE:
        this.schemaScope = newValue;
        super.eSet(feature, newValue);
        break;
      case InputSpecificationImpl.OCL_FILTERS:
        this.oclFilters.clear();
        this.oclFilters.addAll(newValue);
        super.eSet(feature, newValue);
        break;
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
      case InputSpecificationImpl.INCLUDE_SELECTION:
        return this._includeSelection !== true;
      case InputSpecificationImpl.INCLUDE_SCHEMA:
        return this._includeSchema !== false;
      case InputSpecificationImpl.SCHEMA_SCOPE:
        return this._schemaScope !== "REFERENCED";
      case InputSpecificationImpl.OCL_FILTERS:
        return this._oclFilters !== void 0 && !this._oclFilters.isEmpty();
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
      case InputSpecificationImpl.INCLUDE_SELECTION:
        this._includeSelection = true;
        return;
      case InputSpecificationImpl.INCLUDE_SCHEMA:
        this._includeSchema = false;
        return;
      case InputSpecificationImpl.SCHEMA_SCOPE:
        this._schemaScope = "REFERENCED";
        return;
      case InputSpecificationImpl.OCL_FILTERS:
        if (this._oclFilters) this._oclFilters.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class OclFilterImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static EXPRESSION = 0;
  static SCOPE = 1;
  static ALIAS = 2;
  // Private fields
  _expression;
  _scope = "RESOURCE";
  _alias;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.OCL_FILTER;
  }
  // Getters and Setters
  get expression() {
    return this._expression;
  }
  set expression(value) {
    const oldValue = this._expression;
    this._expression = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(OclFilterImpl.EXPRESSION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => OclFilterImpl.EXPRESSION,
        merge: () => false
      });
    }
  }
  get scope() {
    return this._scope;
  }
  set scope(value) {
    const oldValue = this._scope;
    this._scope = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(OclFilterImpl.SCOPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => OclFilterImpl.SCOPE,
        merge: () => false
      });
    }
  }
  get alias() {
    return this._alias;
  }
  set alias(value) {
    const oldValue = this._alias;
    this._alias = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(OclFilterImpl.ALIAS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => OclFilterImpl.ALIAS,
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
      case OclFilterImpl.EXPRESSION:
        return this.expression;
      case OclFilterImpl.SCOPE:
        return this.scope;
      case OclFilterImpl.ALIAS:
        return this.alias;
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
      case OclFilterImpl.EXPRESSION:
        this.expression = newValue;
        super.eSet(feature, newValue);
        break;
      case OclFilterImpl.SCOPE:
        this.scope = newValue;
        super.eSet(feature, newValue);
        break;
      case OclFilterImpl.ALIAS:
        this.alias = newValue;
        super.eSet(feature, newValue);
        break;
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
      case OclFilterImpl.EXPRESSION:
        return this._expression !== void 0;
      case OclFilterImpl.SCOPE:
        return this._scope !== "RESOURCE";
      case OclFilterImpl.ALIAS:
        return this._alias !== void 0;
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
      case OclFilterImpl.EXPRESSION:
        this._expression = void 0;
        return;
      case OclFilterImpl.SCOPE:
        this._scope = "RESOURCE";
        return;
      case OclFilterImpl.ALIAS:
        this._alias = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const AuthType = {
  NONE: "NONE",
  BASIC: "BASIC",
  BEARER: "BEARER",
  API_KEY: "API_KEY",
  OAUTH2: "OAUTH2"
};

class AuthConfigurationImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static AUTH_TYPE = 0;
  static CREDENTIAL_REF = 1;
  static TOKEN_ENDPOINT = 2;
  static API_KEY_HEADER = 3;
  static AUTHORIZATION_ENDPOINT = 4;
  static CLIENT_ID = 5;
  static SCOPES = 6;
  static LOGOUT_ENDPOINT = 7;
  // Private fields
  _authType = AuthType.NONE;
  _credentialRef;
  _tokenEndpoint;
  _apiKeyHeader = "X-API-Key";
  _authorizationEndpoint;
  _clientId;
  _scopes = "openid profile email";
  _logoutEndpoint;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.AUTH_CONFIGURATION;
  }
  // Getters and Setters
  get authType() {
    return this._authType;
  }
  set authType(value) {
    const oldValue = this._authType;
    this._authType = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AuthConfigurationImpl.AUTH_TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AuthConfigurationImpl.AUTH_TYPE,
        merge: () => false
      });
    }
  }
  get credentialRef() {
    return this._credentialRef;
  }
  set credentialRef(value) {
    const oldValue = this._credentialRef;
    this._credentialRef = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AuthConfigurationImpl.CREDENTIAL_REF),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AuthConfigurationImpl.CREDENTIAL_REF,
        merge: () => false
      });
    }
  }
  get tokenEndpoint() {
    return this._tokenEndpoint;
  }
  set tokenEndpoint(value) {
    const oldValue = this._tokenEndpoint;
    this._tokenEndpoint = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AuthConfigurationImpl.TOKEN_ENDPOINT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AuthConfigurationImpl.TOKEN_ENDPOINT,
        merge: () => false
      });
    }
  }
  get apiKeyHeader() {
    return this._apiKeyHeader;
  }
  set apiKeyHeader(value) {
    const oldValue = this._apiKeyHeader;
    this._apiKeyHeader = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AuthConfigurationImpl.API_KEY_HEADER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AuthConfigurationImpl.API_KEY_HEADER,
        merge: () => false
      });
    }
  }
  get authorizationEndpoint() {
    return this._authorizationEndpoint;
  }
  set authorizationEndpoint(value) {
    const oldValue = this._authorizationEndpoint;
    this._authorizationEndpoint = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AuthConfigurationImpl.AUTHORIZATION_ENDPOINT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AuthConfigurationImpl.AUTHORIZATION_ENDPOINT,
        merge: () => false
      });
    }
  }
  get clientId() {
    return this._clientId;
  }
  set clientId(value) {
    const oldValue = this._clientId;
    this._clientId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AuthConfigurationImpl.CLIENT_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AuthConfigurationImpl.CLIENT_ID,
        merge: () => false
      });
    }
  }
  get scopes() {
    return this._scopes;
  }
  set scopes(value) {
    const oldValue = this._scopes;
    this._scopes = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AuthConfigurationImpl.SCOPES),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AuthConfigurationImpl.SCOPES,
        merge: () => false
      });
    }
  }
  get logoutEndpoint() {
    return this._logoutEndpoint;
  }
  set logoutEndpoint(value) {
    const oldValue = this._logoutEndpoint;
    this._logoutEndpoint = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AuthConfigurationImpl.LOGOUT_ENDPOINT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AuthConfigurationImpl.LOGOUT_ENDPOINT,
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
      case AuthConfigurationImpl.AUTH_TYPE:
        return this.authType;
      case AuthConfigurationImpl.CREDENTIAL_REF:
        return this.credentialRef;
      case AuthConfigurationImpl.TOKEN_ENDPOINT:
        return this.tokenEndpoint;
      case AuthConfigurationImpl.API_KEY_HEADER:
        return this.apiKeyHeader;
      case AuthConfigurationImpl.AUTHORIZATION_ENDPOINT:
        return this.authorizationEndpoint;
      case AuthConfigurationImpl.CLIENT_ID:
        return this.clientId;
      case AuthConfigurationImpl.SCOPES:
        return this.scopes;
      case AuthConfigurationImpl.LOGOUT_ENDPOINT:
        return this.logoutEndpoint;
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
      case AuthConfigurationImpl.AUTH_TYPE:
        this.authType = newValue;
        super.eSet(feature, newValue);
        break;
      case AuthConfigurationImpl.CREDENTIAL_REF:
        this.credentialRef = newValue;
        super.eSet(feature, newValue);
        break;
      case AuthConfigurationImpl.TOKEN_ENDPOINT:
        this.tokenEndpoint = newValue;
        super.eSet(feature, newValue);
        break;
      case AuthConfigurationImpl.API_KEY_HEADER:
        this.apiKeyHeader = newValue;
        super.eSet(feature, newValue);
        break;
      case AuthConfigurationImpl.AUTHORIZATION_ENDPOINT:
        this.authorizationEndpoint = newValue;
        super.eSet(feature, newValue);
        break;
      case AuthConfigurationImpl.CLIENT_ID:
        this.clientId = newValue;
        super.eSet(feature, newValue);
        break;
      case AuthConfigurationImpl.SCOPES:
        this.scopes = newValue;
        super.eSet(feature, newValue);
        break;
      case AuthConfigurationImpl.LOGOUT_ENDPOINT:
        this.logoutEndpoint = newValue;
        super.eSet(feature, newValue);
        break;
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
      case AuthConfigurationImpl.AUTH_TYPE:
        return this._authType !== AuthType.NONE;
      case AuthConfigurationImpl.CREDENTIAL_REF:
        return this._credentialRef !== void 0;
      case AuthConfigurationImpl.TOKEN_ENDPOINT:
        return this._tokenEndpoint !== void 0;
      case AuthConfigurationImpl.API_KEY_HEADER:
        return this._apiKeyHeader !== "X-API-Key";
      case AuthConfigurationImpl.AUTHORIZATION_ENDPOINT:
        return this._authorizationEndpoint !== void 0;
      case AuthConfigurationImpl.CLIENT_ID:
        return this._clientId !== void 0;
      case AuthConfigurationImpl.SCOPES:
        return this._scopes !== "openid profile email";
      case AuthConfigurationImpl.LOGOUT_ENDPOINT:
        return this._logoutEndpoint !== void 0;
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
      case AuthConfigurationImpl.AUTH_TYPE:
        this._authType = AuthType.NONE;
        return;
      case AuthConfigurationImpl.CREDENTIAL_REF:
        this._credentialRef = void 0;
        return;
      case AuthConfigurationImpl.TOKEN_ENDPOINT:
        this._tokenEndpoint = void 0;
        return;
      case AuthConfigurationImpl.API_KEY_HEADER:
        this._apiKeyHeader = "X-API-Key";
        return;
      case AuthConfigurationImpl.AUTHORIZATION_ENDPOINT:
        this._authorizationEndpoint = void 0;
        return;
      case AuthConfigurationImpl.CLIENT_ID:
        this._clientId = void 0;
        return;
      case AuthConfigurationImpl.SCOPES:
        this._scopes = "openid profile email";
        return;
      case AuthConfigurationImpl.LOGOUT_ENDPOINT:
        this._logoutEndpoint = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class RetryConfigurationImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static MAX_RETRIES = 0;
  static RETRY_DELAY_MS = 1;
  static BACKOFF_MULTIPLIER = 2;
  static RETRY_ON_STATUS = 3;
  // Private fields
  _maxRetries = 3;
  _retryDelayMs = 1e3;
  _backoffMultiplier = 2;
  _retryOnStatus;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.RETRY_CONFIGURATION;
  }
  // Getters and Setters
  get maxRetries() {
    return this._maxRetries;
  }
  set maxRetries(value) {
    const oldValue = this._maxRetries;
    this._maxRetries = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RetryConfigurationImpl.MAX_RETRIES),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RetryConfigurationImpl.MAX_RETRIES,
        merge: () => false
      });
    }
  }
  get retryDelayMs() {
    return this._retryDelayMs;
  }
  set retryDelayMs(value) {
    const oldValue = this._retryDelayMs;
    this._retryDelayMs = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RetryConfigurationImpl.RETRY_DELAY_MS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RetryConfigurationImpl.RETRY_DELAY_MS,
        merge: () => false
      });
    }
  }
  get backoffMultiplier() {
    return this._backoffMultiplier;
  }
  set backoffMultiplier(value) {
    const oldValue = this._backoffMultiplier;
    this._backoffMultiplier = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RetryConfigurationImpl.BACKOFF_MULTIPLIER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RetryConfigurationImpl.BACKOFF_MULTIPLIER,
        merge: () => false
      });
    }
  }
  get retryOnStatus() {
    if (!this._retryOnStatus) {
      this._retryOnStatus = createBasicEList(this, this.eClass().getEStructuralFeature("retryOnStatus"));
    }
    return this._retryOnStatus;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case RetryConfigurationImpl.MAX_RETRIES:
        return this.maxRetries;
      case RetryConfigurationImpl.RETRY_DELAY_MS:
        return this.retryDelayMs;
      case RetryConfigurationImpl.BACKOFF_MULTIPLIER:
        return this.backoffMultiplier;
      case RetryConfigurationImpl.RETRY_ON_STATUS:
        return this.retryOnStatus;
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
      case RetryConfigurationImpl.MAX_RETRIES:
        this.maxRetries = newValue;
        super.eSet(feature, newValue);
        break;
      case RetryConfigurationImpl.RETRY_DELAY_MS:
        this.retryDelayMs = newValue;
        super.eSet(feature, newValue);
        break;
      case RetryConfigurationImpl.BACKOFF_MULTIPLIER:
        this.backoffMultiplier = newValue;
        super.eSet(feature, newValue);
        break;
      case RetryConfigurationImpl.RETRY_ON_STATUS:
        this.retryOnStatus.clear();
        this.retryOnStatus.addAll(newValue);
        super.eSet(feature, newValue);
        break;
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
      case RetryConfigurationImpl.MAX_RETRIES:
        return this._maxRetries !== 3;
      case RetryConfigurationImpl.RETRY_DELAY_MS:
        return this._retryDelayMs !== 1e3;
      case RetryConfigurationImpl.BACKOFF_MULTIPLIER:
        return this._backoffMultiplier !== 2;
      case RetryConfigurationImpl.RETRY_ON_STATUS:
        return this._retryOnStatus !== void 0 && !this._retryOnStatus.isEmpty();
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
      case RetryConfigurationImpl.MAX_RETRIES:
        this._maxRetries = 3;
        return;
      case RetryConfigurationImpl.RETRY_DELAY_MS:
        this._retryDelayMs = 1e3;
        return;
      case RetryConfigurationImpl.BACKOFF_MULTIPLIER:
        this._backoffMultiplier = 2;
        return;
      case RetryConfigurationImpl.RETRY_ON_STATUS:
        if (this._retryOnStatus) this._retryOnStatus.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class AsyncConfigurationImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static STATUS_ENDPOINT = 0;
  static RESULT_ENDPOINT = 1;
  static CANCEL_ENDPOINT = 2;
  static POLL_INTERVAL_MS = 3;
  static MAX_POLL_ATTEMPTS = 4;
  static TIMEOUT_MS = 5;
  // Private fields
  _statusEndpoint;
  _resultEndpoint;
  _cancelEndpoint;
  _pollIntervalMs = 2e3;
  _maxPollAttempts = 150;
  _timeoutMs = 3e5;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.ASYNC_CONFIGURATION;
  }
  // Getters and Setters
  get statusEndpoint() {
    return this._statusEndpoint;
  }
  set statusEndpoint(value) {
    const oldValue = this._statusEndpoint;
    this._statusEndpoint = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AsyncConfigurationImpl.STATUS_ENDPOINT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AsyncConfigurationImpl.STATUS_ENDPOINT,
        merge: () => false
      });
    }
  }
  get resultEndpoint() {
    return this._resultEndpoint;
  }
  set resultEndpoint(value) {
    const oldValue = this._resultEndpoint;
    this._resultEndpoint = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AsyncConfigurationImpl.RESULT_ENDPOINT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AsyncConfigurationImpl.RESULT_ENDPOINT,
        merge: () => false
      });
    }
  }
  get cancelEndpoint() {
    return this._cancelEndpoint;
  }
  set cancelEndpoint(value) {
    const oldValue = this._cancelEndpoint;
    this._cancelEndpoint = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AsyncConfigurationImpl.CANCEL_ENDPOINT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AsyncConfigurationImpl.CANCEL_ENDPOINT,
        merge: () => false
      });
    }
  }
  get pollIntervalMs() {
    return this._pollIntervalMs;
  }
  set pollIntervalMs(value) {
    const oldValue = this._pollIntervalMs;
    this._pollIntervalMs = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AsyncConfigurationImpl.POLL_INTERVAL_MS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AsyncConfigurationImpl.POLL_INTERVAL_MS,
        merge: () => false
      });
    }
  }
  get maxPollAttempts() {
    return this._maxPollAttempts;
  }
  set maxPollAttempts(value) {
    const oldValue = this._maxPollAttempts;
    this._maxPollAttempts = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AsyncConfigurationImpl.MAX_POLL_ATTEMPTS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AsyncConfigurationImpl.MAX_POLL_ATTEMPTS,
        merge: () => false
      });
    }
  }
  get timeoutMs() {
    return this._timeoutMs;
  }
  set timeoutMs(value) {
    const oldValue = this._timeoutMs;
    this._timeoutMs = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AsyncConfigurationImpl.TIMEOUT_MS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AsyncConfigurationImpl.TIMEOUT_MS,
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
      case AsyncConfigurationImpl.STATUS_ENDPOINT:
        return this.statusEndpoint;
      case AsyncConfigurationImpl.RESULT_ENDPOINT:
        return this.resultEndpoint;
      case AsyncConfigurationImpl.CANCEL_ENDPOINT:
        return this.cancelEndpoint;
      case AsyncConfigurationImpl.POLL_INTERVAL_MS:
        return this.pollIntervalMs;
      case AsyncConfigurationImpl.MAX_POLL_ATTEMPTS:
        return this.maxPollAttempts;
      case AsyncConfigurationImpl.TIMEOUT_MS:
        return this.timeoutMs;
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
      case AsyncConfigurationImpl.STATUS_ENDPOINT:
        this.statusEndpoint = newValue;
        super.eSet(feature, newValue);
        break;
      case AsyncConfigurationImpl.RESULT_ENDPOINT:
        this.resultEndpoint = newValue;
        super.eSet(feature, newValue);
        break;
      case AsyncConfigurationImpl.CANCEL_ENDPOINT:
        this.cancelEndpoint = newValue;
        super.eSet(feature, newValue);
        break;
      case AsyncConfigurationImpl.POLL_INTERVAL_MS:
        this.pollIntervalMs = newValue;
        super.eSet(feature, newValue);
        break;
      case AsyncConfigurationImpl.MAX_POLL_ATTEMPTS:
        this.maxPollAttempts = newValue;
        super.eSet(feature, newValue);
        break;
      case AsyncConfigurationImpl.TIMEOUT_MS:
        this.timeoutMs = newValue;
        super.eSet(feature, newValue);
        break;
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
      case AsyncConfigurationImpl.STATUS_ENDPOINT:
        return this._statusEndpoint !== void 0;
      case AsyncConfigurationImpl.RESULT_ENDPOINT:
        return this._resultEndpoint !== void 0;
      case AsyncConfigurationImpl.CANCEL_ENDPOINT:
        return this._cancelEndpoint !== void 0;
      case AsyncConfigurationImpl.POLL_INTERVAL_MS:
        return this._pollIntervalMs !== 2e3;
      case AsyncConfigurationImpl.MAX_POLL_ATTEMPTS:
        return this._maxPollAttempts !== 150;
      case AsyncConfigurationImpl.TIMEOUT_MS:
        return this._timeoutMs !== 3e5;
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
      case AsyncConfigurationImpl.STATUS_ENDPOINT:
        this._statusEndpoint = void 0;
        return;
      case AsyncConfigurationImpl.RESULT_ENDPOINT:
        this._resultEndpoint = void 0;
        return;
      case AsyncConfigurationImpl.CANCEL_ENDPOINT:
        this._cancelEndpoint = void 0;
        return;
      case AsyncConfigurationImpl.POLL_INTERVAL_MS:
        this._pollIntervalMs = 2e3;
        return;
      case AsyncConfigurationImpl.MAX_POLL_ATTEMPTS:
        this._maxPollAttempts = 150;
        return;
      case AsyncConfigurationImpl.TIMEOUT_MS:
        this._timeoutMs = 3e5;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class ResponseMappingImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static STATUS_PATH = 0;
  static DATA_PATH = 1;
  static ERROR_PATH = 2;
  static ARTIFACT_MAPPINGS = 3;
  // Private fields
  _statusPath;
  _dataPath;
  _errorPath;
  _artifactMappings;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.RESPONSE_MAPPING;
  }
  // Getters and Setters
  get statusPath() {
    return this._statusPath;
  }
  set statusPath(value) {
    const oldValue = this._statusPath;
    this._statusPath = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ResponseMappingImpl.STATUS_PATH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ResponseMappingImpl.STATUS_PATH,
        merge: () => false
      });
    }
  }
  get dataPath() {
    return this._dataPath;
  }
  set dataPath(value) {
    const oldValue = this._dataPath;
    this._dataPath = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ResponseMappingImpl.DATA_PATH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ResponseMappingImpl.DATA_PATH,
        merge: () => false
      });
    }
  }
  get errorPath() {
    return this._errorPath;
  }
  set errorPath(value) {
    const oldValue = this._errorPath;
    this._errorPath = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ResponseMappingImpl.ERROR_PATH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ResponseMappingImpl.ERROR_PATH,
        merge: () => false
      });
    }
  }
  get artifactMappings() {
    if (!this._artifactMappings) {
      this._artifactMappings = createContainmentEList(this, this.eClass().getEStructuralFeature("artifactMappings"));
    }
    return this._artifactMappings;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case ResponseMappingImpl.STATUS_PATH:
        return this.statusPath;
      case ResponseMappingImpl.DATA_PATH:
        return this.dataPath;
      case ResponseMappingImpl.ERROR_PATH:
        return this.errorPath;
      case ResponseMappingImpl.ARTIFACT_MAPPINGS:
        return this.artifactMappings;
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
      case ResponseMappingImpl.STATUS_PATH:
        this.statusPath = newValue;
        super.eSet(feature, newValue);
        break;
      case ResponseMappingImpl.DATA_PATH:
        this.dataPath = newValue;
        super.eSet(feature, newValue);
        break;
      case ResponseMappingImpl.ERROR_PATH:
        this.errorPath = newValue;
        super.eSet(feature, newValue);
        break;
      case ResponseMappingImpl.ARTIFACT_MAPPINGS:
        this.artifactMappings.clear();
        this.artifactMappings.addAll(newValue);
        super.eSet(feature, newValue);
        break;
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
      case ResponseMappingImpl.STATUS_PATH:
        return this._statusPath !== void 0;
      case ResponseMappingImpl.DATA_PATH:
        return this._dataPath !== void 0;
      case ResponseMappingImpl.ERROR_PATH:
        return this._errorPath !== void 0;
      case ResponseMappingImpl.ARTIFACT_MAPPINGS:
        return this._artifactMappings !== void 0 && !this._artifactMappings.isEmpty();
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
      case ResponseMappingImpl.STATUS_PATH:
        this._statusPath = void 0;
        return;
      case ResponseMappingImpl.DATA_PATH:
        this._dataPath = void 0;
        return;
      case ResponseMappingImpl.ERROR_PATH:
        this._errorPath = void 0;
        return;
      case ResponseMappingImpl.ARTIFACT_MAPPINGS:
        if (this._artifactMappings) this._artifactMappings.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const ReturnType = {
  FILE: "FILE",
  VALIDATION_MESSAGES: "VALIDATION_MESSAGES",
  MARKDOWN: "MARKDOWN",
  XMI: "XMI",
  JSON: "JSON",
  HTML: "HTML",
  IMAGE: "IMAGE"
};

const FileHandling = {
  DOWNLOAD: "DOWNLOAD",
  WORKSPACE_SAVE: "WORKSPACE_SAVE",
  OPEN: "OPEN",
  AUTO: "AUTO"
};

const XmiImportMode = {
  NEW_RESOURCE: "NEW_RESOURCE",
  REPLACE_RESOURCE: "REPLACE_RESOURCE",
  MERGE_INTO_EXISTING: "MERGE_INTO_EXISTING"
};

class ArtifactMappingImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static RETURN_TYPE = 0;
  static SOURCE_PATH = 1;
  static FILE_HANDLING = 2;
  static XMI_IMPORT_MODE = 3;
  // Private fields
  _returnType = ReturnType.FILE;
  _sourcePath;
  _fileHandling = FileHandling.AUTO;
  _xmiImportMode = XmiImportMode.NEW_RESOURCE;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.ARTIFACT_MAPPING;
  }
  // Getters and Setters
  get returnType() {
    return this._returnType;
  }
  set returnType(value) {
    const oldValue = this._returnType;
    this._returnType = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ArtifactMappingImpl.RETURN_TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ArtifactMappingImpl.RETURN_TYPE,
        merge: () => false
      });
    }
  }
  get sourcePath() {
    return this._sourcePath;
  }
  set sourcePath(value) {
    const oldValue = this._sourcePath;
    this._sourcePath = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ArtifactMappingImpl.SOURCE_PATH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ArtifactMappingImpl.SOURCE_PATH,
        merge: () => false
      });
    }
  }
  get fileHandling() {
    return this._fileHandling;
  }
  set fileHandling(value) {
    const oldValue = this._fileHandling;
    this._fileHandling = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ArtifactMappingImpl.FILE_HANDLING),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ArtifactMappingImpl.FILE_HANDLING,
        merge: () => false
      });
    }
  }
  get xmiImportMode() {
    return this._xmiImportMode;
  }
  set xmiImportMode(value) {
    const oldValue = this._xmiImportMode;
    this._xmiImportMode = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ArtifactMappingImpl.XMI_IMPORT_MODE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ArtifactMappingImpl.XMI_IMPORT_MODE,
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
      case ArtifactMappingImpl.RETURN_TYPE:
        return this.returnType;
      case ArtifactMappingImpl.SOURCE_PATH:
        return this.sourcePath;
      case ArtifactMappingImpl.FILE_HANDLING:
        return this.fileHandling;
      case ArtifactMappingImpl.XMI_IMPORT_MODE:
        return this.xmiImportMode;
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
      case ArtifactMappingImpl.RETURN_TYPE:
        this.returnType = newValue;
        super.eSet(feature, newValue);
        break;
      case ArtifactMappingImpl.SOURCE_PATH:
        this.sourcePath = newValue;
        super.eSet(feature, newValue);
        break;
      case ArtifactMappingImpl.FILE_HANDLING:
        this.fileHandling = newValue;
        super.eSet(feature, newValue);
        break;
      case ArtifactMappingImpl.XMI_IMPORT_MODE:
        this.xmiImportMode = newValue;
        super.eSet(feature, newValue);
        break;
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
      case ArtifactMappingImpl.RETURN_TYPE:
        return this._returnType !== ReturnType.FILE;
      case ArtifactMappingImpl.SOURCE_PATH:
        return this._sourcePath !== void 0;
      case ArtifactMappingImpl.FILE_HANDLING:
        return this._fileHandling !== FileHandling.AUTO;
      case ArtifactMappingImpl.XMI_IMPORT_MODE:
        return this._xmiImportMode !== XmiImportMode.NEW_RESOURCE;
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
      case ArtifactMappingImpl.RETURN_TYPE:
        this._returnType = ReturnType.FILE;
        return;
      case ArtifactMappingImpl.SOURCE_PATH:
        this._sourcePath = void 0;
        return;
      case ArtifactMappingImpl.FILE_HANDLING:
        this._fileHandling = FileHandling.AUTO;
        return;
      case ArtifactMappingImpl.XMI_IMPORT_MODE:
        this._xmiImportMode = XmiImportMode.NEW_RESOURCE;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const ExecuteMode = {
  ALL: "ALL",
  FIRST_MATCH: "FIRST_MATCH",
  SEQUENTIAL: "SEQUENTIAL"
};

class EventActionMappingImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAME = 0;
  static DESCRIPTION = 1;
  static ENABLED = 2;
  static ORDER = 3;
  static EVENT = 4;
  static CONDITION = 5;
  static ACTION_REFS = 6;
  static PARAMETER_OVERRIDES = 7;
  static DEBOUNCE_MS = 8;
  static EXECUTE_MODE = 9;
  // Private fields
  _name;
  _description;
  _enabled = true;
  _order = 0;
  _event;
  _condition;
  _actionRefs;
  _parameterOverrides;
  _debounceMs = 0;
  _executeMode = ExecuteMode.ALL;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.EVENT_ACTION_MAPPING;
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
        getFeature: () => this.eClass().getEStructuralFeature(EventActionMappingImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EventActionMappingImpl.NAME,
        merge: () => false
      });
    }
  }
  get description() {
    return this._description;
  }
  set description(value) {
    const oldValue = this._description;
    this._description = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EventActionMappingImpl.DESCRIPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EventActionMappingImpl.DESCRIPTION,
        merge: () => false
      });
    }
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(value) {
    const oldValue = this._enabled;
    this._enabled = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EventActionMappingImpl.ENABLED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EventActionMappingImpl.ENABLED,
        merge: () => false
      });
    }
  }
  get order() {
    return this._order;
  }
  set order(value) {
    const oldValue = this._order;
    this._order = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EventActionMappingImpl.ORDER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EventActionMappingImpl.ORDER,
        merge: () => false
      });
    }
  }
  get event() {
    return this._event;
  }
  set event(value) {
    const oldValue = this._event;
    this._event = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EventActionMappingImpl.EVENT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EventActionMappingImpl.EVENT,
        merge: () => false
      });
    }
  }
  get condition() {
    return this._condition;
  }
  set condition(value) {
    const oldValue = this._condition;
    this._condition = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EventActionMappingImpl.CONDITION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EventActionMappingImpl.CONDITION,
        merge: () => false
      });
    }
  }
  get actionRefs() {
    if (!this._actionRefs) {
      this._actionRefs = createBasicEList(this, this.eClass().getEStructuralFeature("actionRefs"));
    }
    return this._actionRefs;
  }
  get parameterOverrides() {
    if (!this._parameterOverrides) {
      this._parameterOverrides = createContainmentEList(this, this.eClass().getEStructuralFeature("parameterOverrides"));
    }
    return this._parameterOverrides;
  }
  get debounceMs() {
    return this._debounceMs;
  }
  set debounceMs(value) {
    const oldValue = this._debounceMs;
    this._debounceMs = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EventActionMappingImpl.DEBOUNCE_MS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EventActionMappingImpl.DEBOUNCE_MS,
        merge: () => false
      });
    }
  }
  get executeMode() {
    return this._executeMode;
  }
  set executeMode(value) {
    const oldValue = this._executeMode;
    this._executeMode = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EventActionMappingImpl.EXECUTE_MODE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EventActionMappingImpl.EXECUTE_MODE,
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
      case EventActionMappingImpl.NAME:
        return this.name;
      case EventActionMappingImpl.DESCRIPTION:
        return this.description;
      case EventActionMappingImpl.ENABLED:
        return this.enabled;
      case EventActionMappingImpl.ORDER:
        return this.order;
      case EventActionMappingImpl.EVENT:
        return this.event;
      case EventActionMappingImpl.CONDITION:
        return this.condition;
      case EventActionMappingImpl.ACTION_REFS:
        return this.actionRefs;
      case EventActionMappingImpl.PARAMETER_OVERRIDES:
        return this.parameterOverrides;
      case EventActionMappingImpl.DEBOUNCE_MS:
        return this.debounceMs;
      case EventActionMappingImpl.EXECUTE_MODE:
        return this.executeMode;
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
      case EventActionMappingImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case EventActionMappingImpl.DESCRIPTION:
        this.description = newValue;
        super.eSet(feature, newValue);
        break;
      case EventActionMappingImpl.ENABLED:
        this.enabled = newValue;
        super.eSet(feature, newValue);
        break;
      case EventActionMappingImpl.ORDER:
        this.order = newValue;
        super.eSet(feature, newValue);
        break;
      case EventActionMappingImpl.EVENT:
        this.event = newValue;
        super.eSet(feature, newValue);
        break;
      case EventActionMappingImpl.CONDITION:
        this.condition = newValue;
        super.eSet(feature, newValue);
        break;
      case EventActionMappingImpl.ACTION_REFS:
        this.actionRefs.clear();
        this.actionRefs.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EventActionMappingImpl.PARAMETER_OVERRIDES:
        this.parameterOverrides.clear();
        this.parameterOverrides.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case EventActionMappingImpl.DEBOUNCE_MS:
        this.debounceMs = newValue;
        super.eSet(feature, newValue);
        break;
      case EventActionMappingImpl.EXECUTE_MODE:
        this.executeMode = newValue;
        super.eSet(feature, newValue);
        break;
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
      case EventActionMappingImpl.NAME:
        return this._name !== void 0;
      case EventActionMappingImpl.DESCRIPTION:
        return this._description !== void 0;
      case EventActionMappingImpl.ENABLED:
        return this._enabled !== true;
      case EventActionMappingImpl.ORDER:
        return this._order !== 0;
      case EventActionMappingImpl.EVENT:
        return this._event !== void 0;
      case EventActionMappingImpl.CONDITION:
        return this._condition !== void 0;
      case EventActionMappingImpl.ACTION_REFS:
        return this._actionRefs !== void 0 && !this._actionRefs.isEmpty();
      case EventActionMappingImpl.PARAMETER_OVERRIDES:
        return this._parameterOverrides !== void 0 && !this._parameterOverrides.isEmpty();
      case EventActionMappingImpl.DEBOUNCE_MS:
        return this._debounceMs !== 0;
      case EventActionMappingImpl.EXECUTE_MODE:
        return this._executeMode !== ExecuteMode.ALL;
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
      case EventActionMappingImpl.NAME:
        this._name = void 0;
        return;
      case EventActionMappingImpl.DESCRIPTION:
        this._description = void 0;
        return;
      case EventActionMappingImpl.ENABLED:
        this._enabled = true;
        return;
      case EventActionMappingImpl.ORDER:
        this._order = 0;
        return;
      case EventActionMappingImpl.EVENT:
        this._event = void 0;
        return;
      case EventActionMappingImpl.CONDITION:
        this._condition = void 0;
        return;
      case EventActionMappingImpl.ACTION_REFS:
        if (this._actionRefs) this._actionRefs.clear();
        return;
      case EventActionMappingImpl.PARAMETER_OVERRIDES:
        if (this._parameterOverrides) this._parameterOverrides.clear();
        return;
      case EventActionMappingImpl.DEBOUNCE_MS:
        this._debounceMs = 0;
        return;
      case EventActionMappingImpl.EXECUTE_MODE:
        this._executeMode = ExecuteMode.ALL;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class ParameterOverrideImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static PARAMETER_NAME = 0;
  static VALUE_EXPRESSION = 1;
  // Private fields
  _parameterName;
  _valueExpression;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.PARAMETER_OVERRIDE;
  }
  // Getters and Setters
  get parameterName() {
    return this._parameterName;
  }
  set parameterName(value) {
    const oldValue = this._parameterName;
    this._parameterName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ParameterOverrideImpl.PARAMETER_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ParameterOverrideImpl.PARAMETER_NAME,
        merge: () => false
      });
    }
  }
  get valueExpression() {
    return this._valueExpression;
  }
  set valueExpression(value) {
    const oldValue = this._valueExpression;
    this._valueExpression = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ParameterOverrideImpl.VALUE_EXPRESSION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ParameterOverrideImpl.VALUE_EXPRESSION,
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
      case ParameterOverrideImpl.PARAMETER_NAME:
        return this.parameterName;
      case ParameterOverrideImpl.VALUE_EXPRESSION:
        return this.valueExpression;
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
      case ParameterOverrideImpl.PARAMETER_NAME:
        this.parameterName = newValue;
        super.eSet(feature, newValue);
        break;
      case ParameterOverrideImpl.VALUE_EXPRESSION:
        this.valueExpression = newValue;
        super.eSet(feature, newValue);
        break;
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
      case ParameterOverrideImpl.PARAMETER_NAME:
        return this._parameterName !== void 0;
      case ParameterOverrideImpl.VALUE_EXPRESSION:
        return this._valueExpression !== void 0;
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
      case ParameterOverrideImpl.PARAMETER_NAME:
        this._parameterName = void 0;
        return;
      case ParameterOverrideImpl.VALUE_EXPRESSION:
        this._valueExpression = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const LifecycleEventType = {
  WORKSPACE_OPENED: "WORKSPACE_OPENED",
  WORKSPACE_CLOSED: "WORKSPACE_CLOSED",
  PERSPECTIVE_CHANGED: "PERSPECTIVE_CHANGED",
  FILE_SAVED: "FILE_SAVED",
  FILE_OPENED: "FILE_OPENED",
  MODEL_LOADED: "MODEL_LOADED",
  MODEL_UNLOADED: "MODEL_UNLOADED",
  VALIDATION_COMPLETED: "VALIDATION_COMPLETED",
  EDITOR_ACTIVATED: "EDITOR_ACTIVATED",
  EDITOR_DEACTIVATED: "EDITOR_DEACTIVATED"
};

class EventSpecImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  // Private fields
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.EVENT_SPEC;
  }
  // Getters and Setters
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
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
      default:
        super.eUnset(feature);
    }
  }
}

class LifecycleEventImpl extends EventSpecImpl {
  // Feature ID Constants (eLiterals)
  static EVENT_TYPE = 0;
  // Private fields
  _eventType = LifecycleEventType.WORKSPACE_OPENED;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.LIFECYCLE_EVENT;
  }
  // Getters and Setters
  get eventType() {
    return this._eventType;
  }
  set eventType(value) {
    const oldValue = this._eventType;
    this._eventType = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LifecycleEventImpl.EVENT_TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LifecycleEventImpl.EVENT_TYPE,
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
      case LifecycleEventImpl.EVENT_TYPE:
        return this.eventType;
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
      case LifecycleEventImpl.EVENT_TYPE:
        this.eventType = newValue;
        super.eSet(feature, newValue);
        break;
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
      case LifecycleEventImpl.EVENT_TYPE:
        return this._eventType !== LifecycleEventType.WORKSPACE_OPENED;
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
      case LifecycleEventImpl.EVENT_TYPE:
        this._eventType = LifecycleEventType.WORKSPACE_OPENED;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const DomainChangeType = {
  CREATE: "CREATE",
  DELETE: "DELETE",
  SET: "SET",
  ADD: "ADD",
  REMOVE: "REMOVE",
  MOVE: "MOVE"
};

class DomainEventImpl extends EventSpecImpl {
  // Feature ID Constants (eLiterals)
  static CHANGE_TYPE = 0;
  static FEATURE_NAME = 1;
  static TARGET_TYPE_URI = 2;
  static TARGET_SCOPE = 3;
  // Private fields
  _changeType = DomainChangeType.CREATE;
  _featureName;
  _targetTypeUri;
  _targetScope = MappingScope.TYPE_AND_SUBTYPES;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.DOMAIN_EVENT;
  }
  // Getters and Setters
  get changeType() {
    return this._changeType;
  }
  set changeType(value) {
    const oldValue = this._changeType;
    this._changeType = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DomainEventImpl.CHANGE_TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DomainEventImpl.CHANGE_TYPE,
        merge: () => false
      });
    }
  }
  get featureName() {
    return this._featureName;
  }
  set featureName(value) {
    const oldValue = this._featureName;
    this._featureName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DomainEventImpl.FEATURE_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DomainEventImpl.FEATURE_NAME,
        merge: () => false
      });
    }
  }
  get targetTypeUri() {
    return this._targetTypeUri;
  }
  set targetTypeUri(value) {
    const oldValue = this._targetTypeUri;
    this._targetTypeUri = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DomainEventImpl.TARGET_TYPE_URI),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DomainEventImpl.TARGET_TYPE_URI,
        merge: () => false
      });
    }
  }
  get targetScope() {
    return this._targetScope;
  }
  set targetScope(value) {
    const oldValue = this._targetScope;
    this._targetScope = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DomainEventImpl.TARGET_SCOPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DomainEventImpl.TARGET_SCOPE,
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
      case DomainEventImpl.CHANGE_TYPE:
        return this.changeType;
      case DomainEventImpl.FEATURE_NAME:
        return this.featureName;
      case DomainEventImpl.TARGET_TYPE_URI:
        return this.targetTypeUri;
      case DomainEventImpl.TARGET_SCOPE:
        return this.targetScope;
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
      case DomainEventImpl.CHANGE_TYPE:
        this.changeType = newValue;
        super.eSet(feature, newValue);
        break;
      case DomainEventImpl.FEATURE_NAME:
        this.featureName = newValue;
        super.eSet(feature, newValue);
        break;
      case DomainEventImpl.TARGET_TYPE_URI:
        this.targetTypeUri = newValue;
        super.eSet(feature, newValue);
        break;
      case DomainEventImpl.TARGET_SCOPE:
        this.targetScope = newValue;
        super.eSet(feature, newValue);
        break;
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
      case DomainEventImpl.CHANGE_TYPE:
        return this._changeType !== DomainChangeType.CREATE;
      case DomainEventImpl.FEATURE_NAME:
        return this._featureName !== void 0;
      case DomainEventImpl.TARGET_TYPE_URI:
        return this._targetTypeUri !== void 0;
      case DomainEventImpl.TARGET_SCOPE:
        return this._targetScope !== MappingScope.TYPE_AND_SUBTYPES;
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
      case DomainEventImpl.CHANGE_TYPE:
        this._changeType = DomainChangeType.CREATE;
        return;
      case DomainEventImpl.FEATURE_NAME:
        this._featureName = void 0;
        return;
      case DomainEventImpl.TARGET_TYPE_URI:
        this._targetTypeUri = void 0;
        return;
      case DomainEventImpl.TARGET_SCOPE:
        this._targetScope = MappingScope.TYPE_AND_SUBTYPES;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class CustomEventImpl extends EventSpecImpl {
  // Feature ID Constants (eLiterals)
  static EVENT_ID = 0;
  static SOURCE_MODULE_ID = 1;
  // Private fields
  _eventId;
  _sourceModuleId;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.CUSTOM_EVENT;
  }
  // Getters and Setters
  get eventId() {
    return this._eventId;
  }
  set eventId(value) {
    const oldValue = this._eventId;
    this._eventId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(CustomEventImpl.EVENT_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => CustomEventImpl.EVENT_ID,
        merge: () => false
      });
    }
  }
  get sourceModuleId() {
    return this._sourceModuleId;
  }
  set sourceModuleId(value) {
    const oldValue = this._sourceModuleId;
    this._sourceModuleId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(CustomEventImpl.SOURCE_MODULE_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => CustomEventImpl.SOURCE_MODULE_ID,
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
      case CustomEventImpl.EVENT_ID:
        return this.eventId;
      case CustomEventImpl.SOURCE_MODULE_ID:
        return this.sourceModuleId;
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
      case CustomEventImpl.EVENT_ID:
        this.eventId = newValue;
        super.eSet(feature, newValue);
        break;
      case CustomEventImpl.SOURCE_MODULE_ID:
        this.sourceModuleId = newValue;
        super.eSet(feature, newValue);
        break;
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
      case CustomEventImpl.EVENT_ID:
        return this._eventId !== void 0;
      case CustomEventImpl.SOURCE_MODULE_ID:
        return this._sourceModuleId !== void 0;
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
      case CustomEventImpl.EVENT_ID:
        this._eventId = void 0;
        return;
      case CustomEventImpl.SOURCE_MODULE_ID:
        this._sourceModuleId = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const SelectionMode = {
  DEFAULT_ALL: "DEFAULT_ALL",
  FILTERED_ONLY: "FILTERED_ONLY"
};

class ReferenceSelectionRuleImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static OWNER_TYPE_URI = 0;
  static OWNER_SCOPE = 1;
  static REFERENCE_FEATURE = 2;
  static MODE = 3;
  static CONDITION = 4;
  static PRIORITY = 5;
  static ENABLED = 6;
  static FILTER = 7;
  static PRESENTATION = 8;
  // Private fields
  _ownerTypeUri;
  _ownerScope = MappingScope.TYPE_ONLY;
  _referenceFeature;
  _mode = SelectionMode.DEFAULT_ALL;
  _condition;
  _priority = 0;
  _enabled = true;
  _filter;
  _presentation;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.REFERENCE_SELECTION_RULE;
  }
  // Getters and Setters
  get ownerTypeUri() {
    return this._ownerTypeUri;
  }
  set ownerTypeUri(value) {
    const oldValue = this._ownerTypeUri;
    this._ownerTypeUri = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ReferenceSelectionRuleImpl.OWNER_TYPE_URI),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ReferenceSelectionRuleImpl.OWNER_TYPE_URI,
        merge: () => false
      });
    }
  }
  get ownerScope() {
    return this._ownerScope;
  }
  set ownerScope(value) {
    const oldValue = this._ownerScope;
    this._ownerScope = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ReferenceSelectionRuleImpl.OWNER_SCOPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ReferenceSelectionRuleImpl.OWNER_SCOPE,
        merge: () => false
      });
    }
  }
  get referenceFeature() {
    return this._referenceFeature;
  }
  set referenceFeature(value) {
    const oldValue = this._referenceFeature;
    this._referenceFeature = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ReferenceSelectionRuleImpl.REFERENCE_FEATURE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ReferenceSelectionRuleImpl.REFERENCE_FEATURE,
        merge: () => false
      });
    }
  }
  get mode() {
    return this._mode;
  }
  set mode(value) {
    const oldValue = this._mode;
    this._mode = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ReferenceSelectionRuleImpl.MODE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ReferenceSelectionRuleImpl.MODE,
        merge: () => false
      });
    }
  }
  get condition() {
    return this._condition;
  }
  set condition(value) {
    const oldValue = this._condition;
    this._condition = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ReferenceSelectionRuleImpl.CONDITION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ReferenceSelectionRuleImpl.CONDITION,
        merge: () => false
      });
    }
  }
  get priority() {
    return this._priority;
  }
  set priority(value) {
    const oldValue = this._priority;
    this._priority = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ReferenceSelectionRuleImpl.PRIORITY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ReferenceSelectionRuleImpl.PRIORITY,
        merge: () => false
      });
    }
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(value) {
    const oldValue = this._enabled;
    this._enabled = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ReferenceSelectionRuleImpl.ENABLED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ReferenceSelectionRuleImpl.ENABLED,
        merge: () => false
      });
    }
  }
  get filter() {
    return this._filter;
  }
  set filter(value) {
    const oldValue = this._filter;
    this._filter = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ReferenceSelectionRuleImpl.FILTER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ReferenceSelectionRuleImpl.FILTER,
        merge: () => false
      });
    }
  }
  get presentation() {
    return this._presentation;
  }
  set presentation(value) {
    const oldValue = this._presentation;
    this._presentation = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ReferenceSelectionRuleImpl.PRESENTATION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ReferenceSelectionRuleImpl.PRESENTATION,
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
      case ReferenceSelectionRuleImpl.OWNER_TYPE_URI:
        return this.ownerTypeUri;
      case ReferenceSelectionRuleImpl.OWNER_SCOPE:
        return this.ownerScope;
      case ReferenceSelectionRuleImpl.REFERENCE_FEATURE:
        return this.referenceFeature;
      case ReferenceSelectionRuleImpl.MODE:
        return this.mode;
      case ReferenceSelectionRuleImpl.CONDITION:
        return this.condition;
      case ReferenceSelectionRuleImpl.PRIORITY:
        return this.priority;
      case ReferenceSelectionRuleImpl.ENABLED:
        return this.enabled;
      case ReferenceSelectionRuleImpl.FILTER:
        return this.filter;
      case ReferenceSelectionRuleImpl.PRESENTATION:
        return this.presentation;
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
      case ReferenceSelectionRuleImpl.OWNER_TYPE_URI:
        this.ownerTypeUri = newValue;
        super.eSet(feature, newValue);
        break;
      case ReferenceSelectionRuleImpl.OWNER_SCOPE:
        this.ownerScope = newValue;
        super.eSet(feature, newValue);
        break;
      case ReferenceSelectionRuleImpl.REFERENCE_FEATURE:
        this.referenceFeature = newValue;
        super.eSet(feature, newValue);
        break;
      case ReferenceSelectionRuleImpl.MODE:
        this.mode = newValue;
        super.eSet(feature, newValue);
        break;
      case ReferenceSelectionRuleImpl.CONDITION:
        this.condition = newValue;
        super.eSet(feature, newValue);
        break;
      case ReferenceSelectionRuleImpl.PRIORITY:
        this.priority = newValue;
        super.eSet(feature, newValue);
        break;
      case ReferenceSelectionRuleImpl.ENABLED:
        this.enabled = newValue;
        super.eSet(feature, newValue);
        break;
      case ReferenceSelectionRuleImpl.FILTER:
        this.filter = newValue;
        super.eSet(feature, newValue);
        break;
      case ReferenceSelectionRuleImpl.PRESENTATION:
        this.presentation = newValue;
        super.eSet(feature, newValue);
        break;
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
      case ReferenceSelectionRuleImpl.OWNER_TYPE_URI:
        return this._ownerTypeUri !== void 0;
      case ReferenceSelectionRuleImpl.OWNER_SCOPE:
        return this._ownerScope !== MappingScope.TYPE_ONLY;
      case ReferenceSelectionRuleImpl.REFERENCE_FEATURE:
        return this._referenceFeature !== void 0;
      case ReferenceSelectionRuleImpl.MODE:
        return this._mode !== SelectionMode.DEFAULT_ALL;
      case ReferenceSelectionRuleImpl.CONDITION:
        return this._condition !== void 0;
      case ReferenceSelectionRuleImpl.PRIORITY:
        return this._priority !== 0;
      case ReferenceSelectionRuleImpl.ENABLED:
        return this._enabled !== true;
      case ReferenceSelectionRuleImpl.FILTER:
        return this._filter !== void 0;
      case ReferenceSelectionRuleImpl.PRESENTATION:
        return this._presentation !== void 0;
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
      case ReferenceSelectionRuleImpl.OWNER_TYPE_URI:
        this._ownerTypeUri = void 0;
        return;
      case ReferenceSelectionRuleImpl.OWNER_SCOPE:
        this._ownerScope = MappingScope.TYPE_ONLY;
        return;
      case ReferenceSelectionRuleImpl.REFERENCE_FEATURE:
        this._referenceFeature = void 0;
        return;
      case ReferenceSelectionRuleImpl.MODE:
        this._mode = SelectionMode.DEFAULT_ALL;
        return;
      case ReferenceSelectionRuleImpl.CONDITION:
        this._condition = void 0;
        return;
      case ReferenceSelectionRuleImpl.PRIORITY:
        this._priority = 0;
        return;
      case ReferenceSelectionRuleImpl.ENABLED:
        this._enabled = true;
        return;
      case ReferenceSelectionRuleImpl.FILTER:
        this._filter = void 0;
        return;
      case ReferenceSelectionRuleImpl.PRESENTATION:
        this._presentation = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class CandidateFilterImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static FILTER_EXPRESSION = 0;
  static LANGUAGE = 1;
  static EXPLANATION = 2;
  // Private fields
  _filterExpression;
  _language = "OCL";
  _explanation;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.CANDIDATE_FILTER;
  }
  // Getters and Setters
  get filterExpression() {
    return this._filterExpression;
  }
  set filterExpression(value) {
    const oldValue = this._filterExpression;
    this._filterExpression = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(CandidateFilterImpl.FILTER_EXPRESSION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => CandidateFilterImpl.FILTER_EXPRESSION,
        merge: () => false
      });
    }
  }
  get language() {
    return this._language;
  }
  set language(value) {
    const oldValue = this._language;
    this._language = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(CandidateFilterImpl.LANGUAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => CandidateFilterImpl.LANGUAGE,
        merge: () => false
      });
    }
  }
  get explanation() {
    return this._explanation;
  }
  set explanation(value) {
    const oldValue = this._explanation;
    this._explanation = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(CandidateFilterImpl.EXPLANATION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => CandidateFilterImpl.EXPLANATION,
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
      case CandidateFilterImpl.FILTER_EXPRESSION:
        return this.filterExpression;
      case CandidateFilterImpl.LANGUAGE:
        return this.language;
      case CandidateFilterImpl.EXPLANATION:
        return this.explanation;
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
      case CandidateFilterImpl.FILTER_EXPRESSION:
        this.filterExpression = newValue;
        super.eSet(feature, newValue);
        break;
      case CandidateFilterImpl.LANGUAGE:
        this.language = newValue;
        super.eSet(feature, newValue);
        break;
      case CandidateFilterImpl.EXPLANATION:
        this.explanation = newValue;
        super.eSet(feature, newValue);
        break;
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
      case CandidateFilterImpl.FILTER_EXPRESSION:
        return this._filterExpression !== void 0;
      case CandidateFilterImpl.LANGUAGE:
        return this._language !== "OCL";
      case CandidateFilterImpl.EXPLANATION:
        return this._explanation !== void 0;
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
      case CandidateFilterImpl.FILTER_EXPRESSION:
        this._filterExpression = void 0;
        return;
      case CandidateFilterImpl.LANGUAGE:
        this._language = "OCL";
        return;
      case CandidateFilterImpl.EXPLANATION:
        this._explanation = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class CandidatePresentationImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static LABEL_EXPRESSION = 0;
  static LANGUAGE = 1;
  static SORT_KEYS = 2;
  // Private fields
  _labelExpression;
  _language = "OCL";
  _sortKeys;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.CANDIDATE_PRESENTATION;
  }
  // Getters and Setters
  get labelExpression() {
    return this._labelExpression;
  }
  set labelExpression(value) {
    const oldValue = this._labelExpression;
    this._labelExpression = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(CandidatePresentationImpl.LABEL_EXPRESSION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => CandidatePresentationImpl.LABEL_EXPRESSION,
        merge: () => false
      });
    }
  }
  get language() {
    return this._language;
  }
  set language(value) {
    const oldValue = this._language;
    this._language = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(CandidatePresentationImpl.LANGUAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => CandidatePresentationImpl.LANGUAGE,
        merge: () => false
      });
    }
  }
  get sortKeys() {
    if (!this._sortKeys) {
      this._sortKeys = createContainmentEList(this, this.eClass().getEStructuralFeature("sortKeys"));
    }
    return this._sortKeys;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case CandidatePresentationImpl.LABEL_EXPRESSION:
        return this.labelExpression;
      case CandidatePresentationImpl.LANGUAGE:
        return this.language;
      case CandidatePresentationImpl.SORT_KEYS:
        return this.sortKeys;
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
      case CandidatePresentationImpl.LABEL_EXPRESSION:
        this.labelExpression = newValue;
        super.eSet(feature, newValue);
        break;
      case CandidatePresentationImpl.LANGUAGE:
        this.language = newValue;
        super.eSet(feature, newValue);
        break;
      case CandidatePresentationImpl.SORT_KEYS:
        this.sortKeys.clear();
        this.sortKeys.addAll(newValue);
        super.eSet(feature, newValue);
        break;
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
      case CandidatePresentationImpl.LABEL_EXPRESSION:
        return this._labelExpression !== void 0;
      case CandidatePresentationImpl.LANGUAGE:
        return this._language !== "OCL";
      case CandidatePresentationImpl.SORT_KEYS:
        return this._sortKeys !== void 0 && !this._sortKeys.isEmpty();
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
      case CandidatePresentationImpl.LABEL_EXPRESSION:
        this._labelExpression = void 0;
        return;
      case CandidatePresentationImpl.LANGUAGE:
        this._language = "OCL";
        return;
      case CandidatePresentationImpl.SORT_KEYS:
        if (this._sortKeys) this._sortKeys.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class StorageLocationRuleImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static TARGET_TYPE_URI = 0;
  static SCOPE = 1;
  static FOLDER_PATH = 2;
  static FILE_NAME_PATTERN = 3;
  static CREATE_FOLDER = 4;
  static SEPARATE_FILE = 5;
  static CONDITION = 6;
  static PRIORITY = 7;
  static ENABLED = 8;
  static PATH_BINDINGS = 9;
  // Private fields
  _targetTypeUri;
  _scope = MappingScope.TYPE_ONLY;
  _folderPath;
  _fileNamePattern;
  _createFolder = true;
  _separateFile = false;
  _condition;
  _priority = 0;
  _enabled = true;
  _pathBindings;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.STORAGE_LOCATION_RULE;
  }
  // Getters and Setters
  get targetTypeUri() {
    return this._targetTypeUri;
  }
  set targetTypeUri(value) {
    const oldValue = this._targetTypeUri;
    this._targetTypeUri = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StorageLocationRuleImpl.TARGET_TYPE_URI),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StorageLocationRuleImpl.TARGET_TYPE_URI,
        merge: () => false
      });
    }
  }
  get scope() {
    return this._scope;
  }
  set scope(value) {
    const oldValue = this._scope;
    this._scope = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StorageLocationRuleImpl.SCOPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StorageLocationRuleImpl.SCOPE,
        merge: () => false
      });
    }
  }
  get folderPath() {
    return this._folderPath;
  }
  set folderPath(value) {
    const oldValue = this._folderPath;
    this._folderPath = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StorageLocationRuleImpl.FOLDER_PATH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StorageLocationRuleImpl.FOLDER_PATH,
        merge: () => false
      });
    }
  }
  get fileNamePattern() {
    return this._fileNamePattern;
  }
  set fileNamePattern(value) {
    const oldValue = this._fileNamePattern;
    this._fileNamePattern = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StorageLocationRuleImpl.FILE_NAME_PATTERN),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StorageLocationRuleImpl.FILE_NAME_PATTERN,
        merge: () => false
      });
    }
  }
  get createFolder() {
    return this._createFolder;
  }
  set createFolder(value) {
    const oldValue = this._createFolder;
    this._createFolder = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StorageLocationRuleImpl.CREATE_FOLDER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StorageLocationRuleImpl.CREATE_FOLDER,
        merge: () => false
      });
    }
  }
  get separateFile() {
    return this._separateFile;
  }
  set separateFile(value) {
    const oldValue = this._separateFile;
    this._separateFile = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StorageLocationRuleImpl.SEPARATE_FILE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StorageLocationRuleImpl.SEPARATE_FILE,
        merge: () => false
      });
    }
  }
  get condition() {
    return this._condition;
  }
  set condition(value) {
    const oldValue = this._condition;
    this._condition = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StorageLocationRuleImpl.CONDITION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StorageLocationRuleImpl.CONDITION,
        merge: () => false
      });
    }
  }
  get priority() {
    return this._priority;
  }
  set priority(value) {
    const oldValue = this._priority;
    this._priority = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StorageLocationRuleImpl.PRIORITY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StorageLocationRuleImpl.PRIORITY,
        merge: () => false
      });
    }
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(value) {
    const oldValue = this._enabled;
    this._enabled = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StorageLocationRuleImpl.ENABLED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StorageLocationRuleImpl.ENABLED,
        merge: () => false
      });
    }
  }
  get pathBindings() {
    if (!this._pathBindings) {
      this._pathBindings = createContainmentEList(this, this.eClass().getEStructuralFeature("pathBindings"));
    }
    return this._pathBindings;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case StorageLocationRuleImpl.TARGET_TYPE_URI:
        return this.targetTypeUri;
      case StorageLocationRuleImpl.SCOPE:
        return this.scope;
      case StorageLocationRuleImpl.FOLDER_PATH:
        return this.folderPath;
      case StorageLocationRuleImpl.FILE_NAME_PATTERN:
        return this.fileNamePattern;
      case StorageLocationRuleImpl.CREATE_FOLDER:
        return this.createFolder;
      case StorageLocationRuleImpl.SEPARATE_FILE:
        return this.separateFile;
      case StorageLocationRuleImpl.CONDITION:
        return this.condition;
      case StorageLocationRuleImpl.PRIORITY:
        return this.priority;
      case StorageLocationRuleImpl.ENABLED:
        return this.enabled;
      case StorageLocationRuleImpl.PATH_BINDINGS:
        return this.pathBindings;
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
      case StorageLocationRuleImpl.TARGET_TYPE_URI:
        this.targetTypeUri = newValue;
        super.eSet(feature, newValue);
        break;
      case StorageLocationRuleImpl.SCOPE:
        this.scope = newValue;
        super.eSet(feature, newValue);
        break;
      case StorageLocationRuleImpl.FOLDER_PATH:
        this.folderPath = newValue;
        super.eSet(feature, newValue);
        break;
      case StorageLocationRuleImpl.FILE_NAME_PATTERN:
        this.fileNamePattern = newValue;
        super.eSet(feature, newValue);
        break;
      case StorageLocationRuleImpl.CREATE_FOLDER:
        this.createFolder = newValue;
        super.eSet(feature, newValue);
        break;
      case StorageLocationRuleImpl.SEPARATE_FILE:
        this.separateFile = newValue;
        super.eSet(feature, newValue);
        break;
      case StorageLocationRuleImpl.CONDITION:
        this.condition = newValue;
        super.eSet(feature, newValue);
        break;
      case StorageLocationRuleImpl.PRIORITY:
        this.priority = newValue;
        super.eSet(feature, newValue);
        break;
      case StorageLocationRuleImpl.ENABLED:
        this.enabled = newValue;
        super.eSet(feature, newValue);
        break;
      case StorageLocationRuleImpl.PATH_BINDINGS:
        this.pathBindings.clear();
        this.pathBindings.addAll(newValue);
        super.eSet(feature, newValue);
        break;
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
      case StorageLocationRuleImpl.TARGET_TYPE_URI:
        return this._targetTypeUri !== void 0;
      case StorageLocationRuleImpl.SCOPE:
        return this._scope !== MappingScope.TYPE_ONLY;
      case StorageLocationRuleImpl.FOLDER_PATH:
        return this._folderPath !== void 0;
      case StorageLocationRuleImpl.FILE_NAME_PATTERN:
        return this._fileNamePattern !== void 0;
      case StorageLocationRuleImpl.CREATE_FOLDER:
        return this._createFolder !== true;
      case StorageLocationRuleImpl.SEPARATE_FILE:
        return this._separateFile !== false;
      case StorageLocationRuleImpl.CONDITION:
        return this._condition !== void 0;
      case StorageLocationRuleImpl.PRIORITY:
        return this._priority !== 0;
      case StorageLocationRuleImpl.ENABLED:
        return this._enabled !== true;
      case StorageLocationRuleImpl.PATH_BINDINGS:
        return this._pathBindings !== void 0 && !this._pathBindings.isEmpty();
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
      case StorageLocationRuleImpl.TARGET_TYPE_URI:
        this._targetTypeUri = void 0;
        return;
      case StorageLocationRuleImpl.SCOPE:
        this._scope = MappingScope.TYPE_ONLY;
        return;
      case StorageLocationRuleImpl.FOLDER_PATH:
        this._folderPath = void 0;
        return;
      case StorageLocationRuleImpl.FILE_NAME_PATTERN:
        this._fileNamePattern = void 0;
        return;
      case StorageLocationRuleImpl.CREATE_FOLDER:
        this._createFolder = true;
        return;
      case StorageLocationRuleImpl.SEPARATE_FILE:
        this._separateFile = false;
        return;
      case StorageLocationRuleImpl.CONDITION:
        this._condition = void 0;
        return;
      case StorageLocationRuleImpl.PRIORITY:
        this._priority = 0;
        return;
      case StorageLocationRuleImpl.ENABLED:
        this._enabled = true;
        return;
      case StorageLocationRuleImpl.PATH_BINDINGS:
        if (this._pathBindings) this._pathBindings.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class NamespaceMappingImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NS_URI = 0;
  static PACKAGE_CLASS = 1;
  static GEN_MODEL_URI = 2;
  // Private fields
  _nsUri;
  _packageClass;
  _genModelUri;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.NAMESPACE_MAPPING;
  }
  // Getters and Setters
  get nsUri() {
    return this._nsUri;
  }
  set nsUri(value) {
    const oldValue = this._nsUri;
    this._nsUri = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(NamespaceMappingImpl.NS_URI),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => NamespaceMappingImpl.NS_URI,
        merge: () => false
      });
    }
  }
  get packageClass() {
    return this._packageClass;
  }
  set packageClass(value) {
    const oldValue = this._packageClass;
    this._packageClass = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(NamespaceMappingImpl.PACKAGE_CLASS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => NamespaceMappingImpl.PACKAGE_CLASS,
        merge: () => false
      });
    }
  }
  get genModelUri() {
    return this._genModelUri;
  }
  set genModelUri(value) {
    const oldValue = this._genModelUri;
    this._genModelUri = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(NamespaceMappingImpl.GEN_MODEL_URI),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => NamespaceMappingImpl.GEN_MODEL_URI,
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
      case NamespaceMappingImpl.NS_URI:
        return this.nsUri;
      case NamespaceMappingImpl.PACKAGE_CLASS:
        return this.packageClass;
      case NamespaceMappingImpl.GEN_MODEL_URI:
        return this.genModelUri;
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
      case NamespaceMappingImpl.NS_URI:
        this.nsUri = newValue;
        super.eSet(feature, newValue);
        break;
      case NamespaceMappingImpl.PACKAGE_CLASS:
        this.packageClass = newValue;
        super.eSet(feature, newValue);
        break;
      case NamespaceMappingImpl.GEN_MODEL_URI:
        this.genModelUri = newValue;
        super.eSet(feature, newValue);
        break;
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
      case NamespaceMappingImpl.NS_URI:
        return this._nsUri !== void 0;
      case NamespaceMappingImpl.PACKAGE_CLASS:
        return this._packageClass !== void 0;
      case NamespaceMappingImpl.GEN_MODEL_URI:
        return this._genModelUri !== void 0;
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
      case NamespaceMappingImpl.NS_URI:
        this._nsUri = void 0;
        return;
      case NamespaceMappingImpl.PACKAGE_CLASS:
        this._packageClass = void 0;
        return;
      case NamespaceMappingImpl.GEN_MODEL_URI:
        this._genModelUri = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class LayoutConfigImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static PRIMARY_SIDEBAR_WIDTH = 0;
  static SECONDARY_SIDEBAR_WIDTH = 1;
  static PANEL_AREA_HEIGHT = 2;
  static PRIMARY_SIDEBAR_VISIBLE = 3;
  static SECONDARY_SIDEBAR_VISIBLE = 4;
  static PANEL_AREA_VISIBLE = 5;
  static ACTIVITY_BAR_VISIBLE = 6;
  static STATUS_BAR_VISIBLE = 7;
  static ACTIVE_ACTIVITY_ID = 8;
  static PANEL_POSITIONS = 9;
  static OPEN_EDITORS = 10;
  // Private fields
  _primarySidebarWidth = 260;
  _secondarySidebarWidth = 300;
  _panelAreaHeight = 200;
  _primarySidebarVisible = true;
  _secondarySidebarVisible = true;
  _panelAreaVisible = false;
  _activityBarVisible = true;
  _statusBarVisible = true;
  _activeActivityId;
  _panelPositions;
  _openEditors;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.LAYOUT_CONFIG;
  }
  // Getters and Setters
  get primarySidebarWidth() {
    return this._primarySidebarWidth;
  }
  set primarySidebarWidth(value) {
    const oldValue = this._primarySidebarWidth;
    this._primarySidebarWidth = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LayoutConfigImpl.PRIMARY_SIDEBAR_WIDTH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LayoutConfigImpl.PRIMARY_SIDEBAR_WIDTH,
        merge: () => false
      });
    }
  }
  get secondarySidebarWidth() {
    return this._secondarySidebarWidth;
  }
  set secondarySidebarWidth(value) {
    const oldValue = this._secondarySidebarWidth;
    this._secondarySidebarWidth = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LayoutConfigImpl.SECONDARY_SIDEBAR_WIDTH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LayoutConfigImpl.SECONDARY_SIDEBAR_WIDTH,
        merge: () => false
      });
    }
  }
  get panelAreaHeight() {
    return this._panelAreaHeight;
  }
  set panelAreaHeight(value) {
    const oldValue = this._panelAreaHeight;
    this._panelAreaHeight = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LayoutConfigImpl.PANEL_AREA_HEIGHT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LayoutConfigImpl.PANEL_AREA_HEIGHT,
        merge: () => false
      });
    }
  }
  get primarySidebarVisible() {
    return this._primarySidebarVisible;
  }
  set primarySidebarVisible(value) {
    const oldValue = this._primarySidebarVisible;
    this._primarySidebarVisible = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LayoutConfigImpl.PRIMARY_SIDEBAR_VISIBLE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LayoutConfigImpl.PRIMARY_SIDEBAR_VISIBLE,
        merge: () => false
      });
    }
  }
  get secondarySidebarVisible() {
    return this._secondarySidebarVisible;
  }
  set secondarySidebarVisible(value) {
    const oldValue = this._secondarySidebarVisible;
    this._secondarySidebarVisible = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LayoutConfigImpl.SECONDARY_SIDEBAR_VISIBLE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LayoutConfigImpl.SECONDARY_SIDEBAR_VISIBLE,
        merge: () => false
      });
    }
  }
  get panelAreaVisible() {
    return this._panelAreaVisible;
  }
  set panelAreaVisible(value) {
    const oldValue = this._panelAreaVisible;
    this._panelAreaVisible = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LayoutConfigImpl.PANEL_AREA_VISIBLE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LayoutConfigImpl.PANEL_AREA_VISIBLE,
        merge: () => false
      });
    }
  }
  get activityBarVisible() {
    return this._activityBarVisible;
  }
  set activityBarVisible(value) {
    const oldValue = this._activityBarVisible;
    this._activityBarVisible = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LayoutConfigImpl.ACTIVITY_BAR_VISIBLE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LayoutConfigImpl.ACTIVITY_BAR_VISIBLE,
        merge: () => false
      });
    }
  }
  get statusBarVisible() {
    return this._statusBarVisible;
  }
  set statusBarVisible(value) {
    const oldValue = this._statusBarVisible;
    this._statusBarVisible = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LayoutConfigImpl.STATUS_BAR_VISIBLE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LayoutConfigImpl.STATUS_BAR_VISIBLE,
        merge: () => false
      });
    }
  }
  get activeActivityId() {
    return this._activeActivityId;
  }
  set activeActivityId(value) {
    const oldValue = this._activeActivityId;
    this._activeActivityId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LayoutConfigImpl.ACTIVE_ACTIVITY_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LayoutConfigImpl.ACTIVE_ACTIVITY_ID,
        merge: () => false
      });
    }
  }
  get panelPositions() {
    if (!this._panelPositions) {
      this._panelPositions = createContainmentEList(this, this.eClass().getEStructuralFeature("panelPositions"));
    }
    return this._panelPositions;
  }
  get openEditors() {
    if (!this._openEditors) {
      this._openEditors = createContainmentEList(this, this.eClass().getEStructuralFeature("openEditors"));
    }
    return this._openEditors;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case LayoutConfigImpl.PRIMARY_SIDEBAR_WIDTH:
        return this.primarySidebarWidth;
      case LayoutConfigImpl.SECONDARY_SIDEBAR_WIDTH:
        return this.secondarySidebarWidth;
      case LayoutConfigImpl.PANEL_AREA_HEIGHT:
        return this.panelAreaHeight;
      case LayoutConfigImpl.PRIMARY_SIDEBAR_VISIBLE:
        return this.primarySidebarVisible;
      case LayoutConfigImpl.SECONDARY_SIDEBAR_VISIBLE:
        return this.secondarySidebarVisible;
      case LayoutConfigImpl.PANEL_AREA_VISIBLE:
        return this.panelAreaVisible;
      case LayoutConfigImpl.ACTIVITY_BAR_VISIBLE:
        return this.activityBarVisible;
      case LayoutConfigImpl.STATUS_BAR_VISIBLE:
        return this.statusBarVisible;
      case LayoutConfigImpl.ACTIVE_ACTIVITY_ID:
        return this.activeActivityId;
      case LayoutConfigImpl.PANEL_POSITIONS:
        return this.panelPositions;
      case LayoutConfigImpl.OPEN_EDITORS:
        return this.openEditors;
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
      case LayoutConfigImpl.PRIMARY_SIDEBAR_WIDTH:
        this.primarySidebarWidth = newValue;
        super.eSet(feature, newValue);
        break;
      case LayoutConfigImpl.SECONDARY_SIDEBAR_WIDTH:
        this.secondarySidebarWidth = newValue;
        super.eSet(feature, newValue);
        break;
      case LayoutConfigImpl.PANEL_AREA_HEIGHT:
        this.panelAreaHeight = newValue;
        super.eSet(feature, newValue);
        break;
      case LayoutConfigImpl.PRIMARY_SIDEBAR_VISIBLE:
        this.primarySidebarVisible = newValue;
        super.eSet(feature, newValue);
        break;
      case LayoutConfigImpl.SECONDARY_SIDEBAR_VISIBLE:
        this.secondarySidebarVisible = newValue;
        super.eSet(feature, newValue);
        break;
      case LayoutConfigImpl.PANEL_AREA_VISIBLE:
        this.panelAreaVisible = newValue;
        super.eSet(feature, newValue);
        break;
      case LayoutConfigImpl.ACTIVITY_BAR_VISIBLE:
        this.activityBarVisible = newValue;
        super.eSet(feature, newValue);
        break;
      case LayoutConfigImpl.STATUS_BAR_VISIBLE:
        this.statusBarVisible = newValue;
        super.eSet(feature, newValue);
        break;
      case LayoutConfigImpl.ACTIVE_ACTIVITY_ID:
        this.activeActivityId = newValue;
        super.eSet(feature, newValue);
        break;
      case LayoutConfigImpl.PANEL_POSITIONS:
        this.panelPositions.clear();
        this.panelPositions.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case LayoutConfigImpl.OPEN_EDITORS:
        this.openEditors.clear();
        this.openEditors.addAll(newValue);
        super.eSet(feature, newValue);
        break;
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
      case LayoutConfigImpl.PRIMARY_SIDEBAR_WIDTH:
        return this._primarySidebarWidth !== 260;
      case LayoutConfigImpl.SECONDARY_SIDEBAR_WIDTH:
        return this._secondarySidebarWidth !== 300;
      case LayoutConfigImpl.PANEL_AREA_HEIGHT:
        return this._panelAreaHeight !== 200;
      case LayoutConfigImpl.PRIMARY_SIDEBAR_VISIBLE:
        return this._primarySidebarVisible !== true;
      case LayoutConfigImpl.SECONDARY_SIDEBAR_VISIBLE:
        return this._secondarySidebarVisible !== true;
      case LayoutConfigImpl.PANEL_AREA_VISIBLE:
        return this._panelAreaVisible !== false;
      case LayoutConfigImpl.ACTIVITY_BAR_VISIBLE:
        return this._activityBarVisible !== true;
      case LayoutConfigImpl.STATUS_BAR_VISIBLE:
        return this._statusBarVisible !== true;
      case LayoutConfigImpl.ACTIVE_ACTIVITY_ID:
        return this._activeActivityId !== void 0;
      case LayoutConfigImpl.PANEL_POSITIONS:
        return this._panelPositions !== void 0 && !this._panelPositions.isEmpty();
      case LayoutConfigImpl.OPEN_EDITORS:
        return this._openEditors !== void 0 && !this._openEditors.isEmpty();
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
      case LayoutConfigImpl.PRIMARY_SIDEBAR_WIDTH:
        this._primarySidebarWidth = 260;
        return;
      case LayoutConfigImpl.SECONDARY_SIDEBAR_WIDTH:
        this._secondarySidebarWidth = 300;
        return;
      case LayoutConfigImpl.PANEL_AREA_HEIGHT:
        this._panelAreaHeight = 200;
        return;
      case LayoutConfigImpl.PRIMARY_SIDEBAR_VISIBLE:
        this._primarySidebarVisible = true;
        return;
      case LayoutConfigImpl.SECONDARY_SIDEBAR_VISIBLE:
        this._secondarySidebarVisible = true;
        return;
      case LayoutConfigImpl.PANEL_AREA_VISIBLE:
        this._panelAreaVisible = false;
        return;
      case LayoutConfigImpl.ACTIVITY_BAR_VISIBLE:
        this._activityBarVisible = true;
        return;
      case LayoutConfigImpl.STATUS_BAR_VISIBLE:
        this._statusBarVisible = true;
        return;
      case LayoutConfigImpl.ACTIVE_ACTIVITY_ID:
        this._activeActivityId = void 0;
        return;
      case LayoutConfigImpl.PANEL_POSITIONS:
        if (this._panelPositions) this._panelPositions.clear();
        return;
      case LayoutConfigImpl.OPEN_EDITORS:
        if (this._openEditors) this._openEditors.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class OpenEditorImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static FILE_PATH = 0;
  static EDITOR_ID = 1;
  static ACTIVE = 2;
  // Private fields
  _filePath;
  _editorId;
  _active = false;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.OPEN_EDITOR;
  }
  // Getters and Setters
  get filePath() {
    return this._filePath;
  }
  set filePath(value) {
    const oldValue = this._filePath;
    this._filePath = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(OpenEditorImpl.FILE_PATH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => OpenEditorImpl.FILE_PATH,
        merge: () => false
      });
    }
  }
  get editorId() {
    return this._editorId;
  }
  set editorId(value) {
    const oldValue = this._editorId;
    this._editorId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(OpenEditorImpl.EDITOR_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => OpenEditorImpl.EDITOR_ID,
        merge: () => false
      });
    }
  }
  get active() {
    return this._active;
  }
  set active(value) {
    const oldValue = this._active;
    this._active = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(OpenEditorImpl.ACTIVE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => OpenEditorImpl.ACTIVE,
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
      case OpenEditorImpl.FILE_PATH:
        return this.filePath;
      case OpenEditorImpl.EDITOR_ID:
        return this.editorId;
      case OpenEditorImpl.ACTIVE:
        return this.active;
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
      case OpenEditorImpl.FILE_PATH:
        this.filePath = newValue;
        super.eSet(feature, newValue);
        break;
      case OpenEditorImpl.EDITOR_ID:
        this.editorId = newValue;
        super.eSet(feature, newValue);
        break;
      case OpenEditorImpl.ACTIVE:
        this.active = newValue;
        super.eSet(feature, newValue);
        break;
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
      case OpenEditorImpl.FILE_PATH:
        return this._filePath !== void 0;
      case OpenEditorImpl.EDITOR_ID:
        return this._editorId !== void 0;
      case OpenEditorImpl.ACTIVE:
        return this._active !== false;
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
      case OpenEditorImpl.FILE_PATH:
        this._filePath = void 0;
        return;
      case OpenEditorImpl.EDITOR_ID:
        this._editorId = void 0;
        return;
      case OpenEditorImpl.ACTIVE:
        this._active = false;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const PanelLocation = {
  PRIMARY: "PRIMARY",
  SECONDARY: "SECONDARY",
  BOTTOM: "BOTTOM"
};

class PanelPositionImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static PANEL_ID = 0;
  static LOCATION = 1;
  static ORDER = 2;
  // Private fields
  _panelId;
  _location = PanelLocation.PRIMARY;
  _order = 0;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.PANEL_POSITION;
  }
  // Getters and Setters
  get panelId() {
    return this._panelId;
  }
  set panelId(value) {
    const oldValue = this._panelId;
    this._panelId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(PanelPositionImpl.PANEL_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => PanelPositionImpl.PANEL_ID,
        merge: () => false
      });
    }
  }
  get location() {
    return this._location;
  }
  set location(value) {
    const oldValue = this._location;
    this._location = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(PanelPositionImpl.LOCATION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => PanelPositionImpl.LOCATION,
        merge: () => false
      });
    }
  }
  get order() {
    return this._order;
  }
  set order(value) {
    const oldValue = this._order;
    this._order = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(PanelPositionImpl.ORDER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => PanelPositionImpl.ORDER,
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
      case PanelPositionImpl.PANEL_ID:
        return this.panelId;
      case PanelPositionImpl.LOCATION:
        return this.location;
      case PanelPositionImpl.ORDER:
        return this.order;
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
      case PanelPositionImpl.PANEL_ID:
        this.panelId = newValue;
        super.eSet(feature, newValue);
        break;
      case PanelPositionImpl.LOCATION:
        this.location = newValue;
        super.eSet(feature, newValue);
        break;
      case PanelPositionImpl.ORDER:
        this.order = newValue;
        super.eSet(feature, newValue);
        break;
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
      case PanelPositionImpl.PANEL_ID:
        return this._panelId !== void 0;
      case PanelPositionImpl.LOCATION:
        return this._location !== PanelLocation.PRIMARY;
      case PanelPositionImpl.ORDER:
        return this._order !== 0;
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
      case PanelPositionImpl.PANEL_ID:
        this._panelId = void 0;
        return;
      case PanelPositionImpl.LOCATION:
        this._location = PanelLocation.PRIMARY;
        return;
      case PanelPositionImpl.ORDER:
        this._order = 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class UiDefaultsImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static DEFAULT_LABEL_MODE = 0;
  static SHOW_QUALIFIED_NAMES = 1;
  static UNKNOWN_TYPE_LABEL = 2;
  static UNKNOWN_TYPE_ICON = 3;
  // Private fields
  _defaultLabelMode = LabelMode.NAME;
  _showQualifiedNames = false;
  _unknownTypeLabel = "<unnamed>";
  _unknownTypeIcon;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.UI_DEFAULTS;
  }
  // Getters and Setters
  get defaultLabelMode() {
    return this._defaultLabelMode;
  }
  set defaultLabelMode(value) {
    const oldValue = this._defaultLabelMode;
    this._defaultLabelMode = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(UiDefaultsImpl.DEFAULT_LABEL_MODE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => UiDefaultsImpl.DEFAULT_LABEL_MODE,
        merge: () => false
      });
    }
  }
  get showQualifiedNames() {
    return this._showQualifiedNames;
  }
  set showQualifiedNames(value) {
    const oldValue = this._showQualifiedNames;
    this._showQualifiedNames = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(UiDefaultsImpl.SHOW_QUALIFIED_NAMES),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => UiDefaultsImpl.SHOW_QUALIFIED_NAMES,
        merge: () => false
      });
    }
  }
  get unknownTypeLabel() {
    return this._unknownTypeLabel;
  }
  set unknownTypeLabel(value) {
    const oldValue = this._unknownTypeLabel;
    this._unknownTypeLabel = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(UiDefaultsImpl.UNKNOWN_TYPE_LABEL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => UiDefaultsImpl.UNKNOWN_TYPE_LABEL,
        merge: () => false
      });
    }
  }
  get unknownTypeIcon() {
    return this._unknownTypeIcon;
  }
  set unknownTypeIcon(value) {
    const oldValue = this._unknownTypeIcon;
    this._unknownTypeIcon = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(UiDefaultsImpl.UNKNOWN_TYPE_ICON),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => UiDefaultsImpl.UNKNOWN_TYPE_ICON,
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
      case UiDefaultsImpl.DEFAULT_LABEL_MODE:
        return this.defaultLabelMode;
      case UiDefaultsImpl.SHOW_QUALIFIED_NAMES:
        return this.showQualifiedNames;
      case UiDefaultsImpl.UNKNOWN_TYPE_LABEL:
        return this.unknownTypeLabel;
      case UiDefaultsImpl.UNKNOWN_TYPE_ICON:
        return this.unknownTypeIcon;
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
      case UiDefaultsImpl.DEFAULT_LABEL_MODE:
        this.defaultLabelMode = newValue;
        super.eSet(feature, newValue);
        break;
      case UiDefaultsImpl.SHOW_QUALIFIED_NAMES:
        this.showQualifiedNames = newValue;
        super.eSet(feature, newValue);
        break;
      case UiDefaultsImpl.UNKNOWN_TYPE_LABEL:
        this.unknownTypeLabel = newValue;
        super.eSet(feature, newValue);
        break;
      case UiDefaultsImpl.UNKNOWN_TYPE_ICON:
        this.unknownTypeIcon = newValue;
        super.eSet(feature, newValue);
        break;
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
      case UiDefaultsImpl.DEFAULT_LABEL_MODE:
        return this._defaultLabelMode !== LabelMode.NAME;
      case UiDefaultsImpl.SHOW_QUALIFIED_NAMES:
        return this._showQualifiedNames !== false;
      case UiDefaultsImpl.UNKNOWN_TYPE_LABEL:
        return this._unknownTypeLabel !== "<unnamed>";
      case UiDefaultsImpl.UNKNOWN_TYPE_ICON:
        return this._unknownTypeIcon !== void 0;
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
      case UiDefaultsImpl.DEFAULT_LABEL_MODE:
        this._defaultLabelMode = LabelMode.NAME;
        return;
      case UiDefaultsImpl.SHOW_QUALIFIED_NAMES:
        this._showQualifiedNames = false;
        return;
      case UiDefaultsImpl.UNKNOWN_TYPE_LABEL:
        this._unknownTypeLabel = "<unnamed>";
        return;
      case UiDefaultsImpl.UNKNOWN_TYPE_ICON:
        this._unknownTypeIcon = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class TreeViewImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static ID = 0;
  static NAME = 1;
  static DESCRIPTION = 2;
  static ENABLED = 3;
  static FILTERS = 4;
  static SHOW_IN_ACTIVITY_BAR = 5;
  static PERSPECTIVE_ICON = 6;
  static PERSPECTIVE_ORDER = 7;
  // Private fields
  _id;
  _name;
  _description;
  _enabled = true;
  _filters;
  _showInActivityBar = false;
  _perspectiveIcon;
  _perspectiveOrder = 100;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.TREE_VIEW;
  }
  // Getters and Setters
  get id() {
    return this._id;
  }
  set id(value) {
    const oldValue = this._id;
    this._id = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(TreeViewImpl.ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => TreeViewImpl.ID,
        merge: () => false
      });
    }
  }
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
        getFeature: () => this.eClass().getEStructuralFeature(TreeViewImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => TreeViewImpl.NAME,
        merge: () => false
      });
    }
  }
  get description() {
    return this._description;
  }
  set description(value) {
    const oldValue = this._description;
    this._description = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(TreeViewImpl.DESCRIPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => TreeViewImpl.DESCRIPTION,
        merge: () => false
      });
    }
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(value) {
    const oldValue = this._enabled;
    this._enabled = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(TreeViewImpl.ENABLED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => TreeViewImpl.ENABLED,
        merge: () => false
      });
    }
  }
  get filters() {
    if (!this._filters) {
      this._filters = createContainmentEList(this, this.eClass().getEStructuralFeature("filters"));
    }
    return this._filters;
  }
  get showInActivityBar() {
    return this._showInActivityBar;
  }
  set showInActivityBar(value) {
    const oldValue = this._showInActivityBar;
    this._showInActivityBar = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(TreeViewImpl.SHOW_IN_ACTIVITY_BAR),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => TreeViewImpl.SHOW_IN_ACTIVITY_BAR,
        merge: () => false
      });
    }
  }
  get perspectiveIcon() {
    return this._perspectiveIcon;
  }
  set perspectiveIcon(value) {
    const oldValue = this._perspectiveIcon;
    this._perspectiveIcon = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(TreeViewImpl.PERSPECTIVE_ICON),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => TreeViewImpl.PERSPECTIVE_ICON,
        merge: () => false
      });
    }
  }
  get perspectiveOrder() {
    return this._perspectiveOrder;
  }
  set perspectiveOrder(value) {
    const oldValue = this._perspectiveOrder;
    this._perspectiveOrder = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(TreeViewImpl.PERSPECTIVE_ORDER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => TreeViewImpl.PERSPECTIVE_ORDER,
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
      case TreeViewImpl.ID:
        return this.id;
      case TreeViewImpl.NAME:
        return this.name;
      case TreeViewImpl.DESCRIPTION:
        return this.description;
      case TreeViewImpl.ENABLED:
        return this.enabled;
      case TreeViewImpl.FILTERS:
        return this.filters;
      case TreeViewImpl.SHOW_IN_ACTIVITY_BAR:
        return this.showInActivityBar;
      case TreeViewImpl.PERSPECTIVE_ICON:
        return this.perspectiveIcon;
      case TreeViewImpl.PERSPECTIVE_ORDER:
        return this.perspectiveOrder;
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
      case TreeViewImpl.ID:
        this.id = newValue;
        super.eSet(feature, newValue);
        break;
      case TreeViewImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case TreeViewImpl.DESCRIPTION:
        this.description = newValue;
        super.eSet(feature, newValue);
        break;
      case TreeViewImpl.ENABLED:
        this.enabled = newValue;
        super.eSet(feature, newValue);
        break;
      case TreeViewImpl.FILTERS:
        this.filters.clear();
        this.filters.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case TreeViewImpl.SHOW_IN_ACTIVITY_BAR:
        this.showInActivityBar = newValue;
        super.eSet(feature, newValue);
        break;
      case TreeViewImpl.PERSPECTIVE_ICON:
        this.perspectiveIcon = newValue;
        super.eSet(feature, newValue);
        break;
      case TreeViewImpl.PERSPECTIVE_ORDER:
        this.perspectiveOrder = newValue;
        super.eSet(feature, newValue);
        break;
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
      case TreeViewImpl.ID:
        return this._id !== void 0;
      case TreeViewImpl.NAME:
        return this._name !== void 0;
      case TreeViewImpl.DESCRIPTION:
        return this._description !== void 0;
      case TreeViewImpl.ENABLED:
        return this._enabled !== true;
      case TreeViewImpl.FILTERS:
        return this._filters !== void 0 && !this._filters.isEmpty();
      case TreeViewImpl.SHOW_IN_ACTIVITY_BAR:
        return this._showInActivityBar !== false;
      case TreeViewImpl.PERSPECTIVE_ICON:
        return this._perspectiveIcon !== void 0;
      case TreeViewImpl.PERSPECTIVE_ORDER:
        return this._perspectiveOrder !== 100;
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
      case TreeViewImpl.ID:
        this._id = void 0;
        return;
      case TreeViewImpl.NAME:
        this._name = void 0;
        return;
      case TreeViewImpl.DESCRIPTION:
        this._description = void 0;
        return;
      case TreeViewImpl.ENABLED:
        this._enabled = true;
        return;
      case TreeViewImpl.FILTERS:
        if (this._filters) this._filters.clear();
        return;
      case TreeViewImpl.SHOW_IN_ACTIVITY_BAR:
        this._showInActivityBar = false;
        return;
      case TreeViewImpl.PERSPECTIVE_ICON:
        this._perspectiveIcon = void 0;
        return;
      case TreeViewImpl.PERSPECTIVE_ORDER:
        this._perspectiveOrder = 100;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const FilterType = {
  ECLASS_TYPE: "ECLASS_TYPE",
  ELEMENT: "ELEMENT"
};

class TreeFilterImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static FILTER_TYPE = 0;
  static TARGET_TYPE_URI = 1;
  static SCOPE = 2;
  static ELEMENT_URI = 3;
  static HIDDEN = 4;
  // Private fields
  _filterType = FilterType.ECLASS_TYPE;
  _targetTypeUri;
  _scope = MappingScope.TYPE_ONLY;
  _elementUri;
  _hidden = true;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.TREE_FILTER;
  }
  // Getters and Setters
  get filterType() {
    return this._filterType;
  }
  set filterType(value) {
    const oldValue = this._filterType;
    this._filterType = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(TreeFilterImpl.FILTER_TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => TreeFilterImpl.FILTER_TYPE,
        merge: () => false
      });
    }
  }
  get targetTypeUri() {
    return this._targetTypeUri;
  }
  set targetTypeUri(value) {
    const oldValue = this._targetTypeUri;
    this._targetTypeUri = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(TreeFilterImpl.TARGET_TYPE_URI),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => TreeFilterImpl.TARGET_TYPE_URI,
        merge: () => false
      });
    }
  }
  get scope() {
    return this._scope;
  }
  set scope(value) {
    const oldValue = this._scope;
    this._scope = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(TreeFilterImpl.SCOPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => TreeFilterImpl.SCOPE,
        merge: () => false
      });
    }
  }
  get elementUri() {
    return this._elementUri;
  }
  set elementUri(value) {
    const oldValue = this._elementUri;
    this._elementUri = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(TreeFilterImpl.ELEMENT_URI),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => TreeFilterImpl.ELEMENT_URI,
        merge: () => false
      });
    }
  }
  get hidden() {
    return this._hidden;
  }
  set hidden(value) {
    const oldValue = this._hidden;
    this._hidden = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(TreeFilterImpl.HIDDEN),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => TreeFilterImpl.HIDDEN,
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
      case TreeFilterImpl.FILTER_TYPE:
        return this.filterType;
      case TreeFilterImpl.TARGET_TYPE_URI:
        return this.targetTypeUri;
      case TreeFilterImpl.SCOPE:
        return this.scope;
      case TreeFilterImpl.ELEMENT_URI:
        return this.elementUri;
      case TreeFilterImpl.HIDDEN:
        return this.hidden;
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
      case TreeFilterImpl.FILTER_TYPE:
        this.filterType = newValue;
        super.eSet(feature, newValue);
        break;
      case TreeFilterImpl.TARGET_TYPE_URI:
        this.targetTypeUri = newValue;
        super.eSet(feature, newValue);
        break;
      case TreeFilterImpl.SCOPE:
        this.scope = newValue;
        super.eSet(feature, newValue);
        break;
      case TreeFilterImpl.ELEMENT_URI:
        this.elementUri = newValue;
        super.eSet(feature, newValue);
        break;
      case TreeFilterImpl.HIDDEN:
        this.hidden = newValue;
        super.eSet(feature, newValue);
        break;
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
      case TreeFilterImpl.FILTER_TYPE:
        return this._filterType !== FilterType.ECLASS_TYPE;
      case TreeFilterImpl.TARGET_TYPE_URI:
        return this._targetTypeUri !== void 0;
      case TreeFilterImpl.SCOPE:
        return this._scope !== MappingScope.TYPE_ONLY;
      case TreeFilterImpl.ELEMENT_URI:
        return this._elementUri !== void 0;
      case TreeFilterImpl.HIDDEN:
        return this._hidden !== true;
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
      case TreeFilterImpl.FILTER_TYPE:
        this._filterType = FilterType.ECLASS_TYPE;
        return;
      case TreeFilterImpl.TARGET_TYPE_URI:
        this._targetTypeUri = void 0;
        return;
      case TreeFilterImpl.SCOPE:
        this._scope = MappingScope.TYPE_ONLY;
        return;
      case TreeFilterImpl.ELEMENT_URI:
        this._elementUri = void 0;
        return;
      case TreeFilterImpl.HIDDEN:
        this._hidden = true;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class PackageResolverChainImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static AUTO_RESOLVE_REFERENCES = 0;
  static MAX_RESOLUTION_DEPTH = 1;
  static RESOLVERS = 2;
  // Private fields
  _autoResolveReferences = true;
  _maxResolutionDepth = -1;
  _resolvers;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.PACKAGE_RESOLVER_CHAIN;
  }
  // Getters and Setters
  get autoResolveReferences() {
    return this._autoResolveReferences;
  }
  set autoResolveReferences(value) {
    const oldValue = this._autoResolveReferences;
    this._autoResolveReferences = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(PackageResolverChainImpl.AUTO_RESOLVE_REFERENCES),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => PackageResolverChainImpl.AUTO_RESOLVE_REFERENCES,
        merge: () => false
      });
    }
  }
  get maxResolutionDepth() {
    return this._maxResolutionDepth;
  }
  set maxResolutionDepth(value) {
    const oldValue = this._maxResolutionDepth;
    this._maxResolutionDepth = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(PackageResolverChainImpl.MAX_RESOLUTION_DEPTH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => PackageResolverChainImpl.MAX_RESOLUTION_DEPTH,
        merge: () => false
      });
    }
  }
  get resolvers() {
    if (!this._resolvers) {
      this._resolvers = createContainmentEList(this, this.eClass().getEStructuralFeature("resolvers"));
    }
    return this._resolvers;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case PackageResolverChainImpl.AUTO_RESOLVE_REFERENCES:
        return this.autoResolveReferences;
      case PackageResolverChainImpl.MAX_RESOLUTION_DEPTH:
        return this.maxResolutionDepth;
      case PackageResolverChainImpl.RESOLVERS:
        return this.resolvers;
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
      case PackageResolverChainImpl.AUTO_RESOLVE_REFERENCES:
        this.autoResolveReferences = newValue;
        super.eSet(feature, newValue);
        break;
      case PackageResolverChainImpl.MAX_RESOLUTION_DEPTH:
        this.maxResolutionDepth = newValue;
        super.eSet(feature, newValue);
        break;
      case PackageResolverChainImpl.RESOLVERS:
        this.resolvers.clear();
        this.resolvers.addAll(newValue);
        super.eSet(feature, newValue);
        break;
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
      case PackageResolverChainImpl.AUTO_RESOLVE_REFERENCES:
        return this._autoResolveReferences !== true;
      case PackageResolverChainImpl.MAX_RESOLUTION_DEPTH:
        return this._maxResolutionDepth !== -1;
      case PackageResolverChainImpl.RESOLVERS:
        return this._resolvers !== void 0 && !this._resolvers.isEmpty();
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
      case PackageResolverChainImpl.AUTO_RESOLVE_REFERENCES:
        this._autoResolveReferences = true;
        return;
      case PackageResolverChainImpl.MAX_RESOLUTION_DEPTH:
        this._maxResolutionDepth = -1;
        return;
      case PackageResolverChainImpl.RESOLVERS:
        if (this._resolvers) this._resolvers.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const PackageResolverKind = {
  LOCAL: "LOCAL",
  MODEL_ATLAS: "MODEL_ATLAS"
};

class PackageResolverImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAME = 0;
  static KIND = 1;
  static ENABLED = 2;
  static BASE_URL = 3;
  static SCOPE_NAME = 4;
  static STAGE = 5;
  static TOKEN = 6;
  // Private fields
  _name;
  _kind = PackageResolverKind.LOCAL;
  _enabled = true;
  _baseUrl;
  _scopeName;
  _stage = "release";
  _token;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.PACKAGE_RESOLVER;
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
        getFeature: () => this.eClass().getEStructuralFeature(PackageResolverImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => PackageResolverImpl.NAME,
        merge: () => false
      });
    }
  }
  get kind() {
    return this._kind;
  }
  set kind(value) {
    const oldValue = this._kind;
    this._kind = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(PackageResolverImpl.KIND),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => PackageResolverImpl.KIND,
        merge: () => false
      });
    }
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(value) {
    const oldValue = this._enabled;
    this._enabled = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(PackageResolverImpl.ENABLED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => PackageResolverImpl.ENABLED,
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
        getFeature: () => this.eClass().getEStructuralFeature(PackageResolverImpl.BASE_URL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => PackageResolverImpl.BASE_URL,
        merge: () => false
      });
    }
  }
  get scopeName() {
    return this._scopeName;
  }
  set scopeName(value) {
    const oldValue = this._scopeName;
    this._scopeName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(PackageResolverImpl.SCOPE_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => PackageResolverImpl.SCOPE_NAME,
        merge: () => false
      });
    }
  }
  get stage() {
    return this._stage;
  }
  set stage(value) {
    const oldValue = this._stage;
    this._stage = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(PackageResolverImpl.STAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => PackageResolverImpl.STAGE,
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
        getFeature: () => this.eClass().getEStructuralFeature(PackageResolverImpl.TOKEN),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => PackageResolverImpl.TOKEN,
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
      case PackageResolverImpl.NAME:
        return this.name;
      case PackageResolverImpl.KIND:
        return this.kind;
      case PackageResolverImpl.ENABLED:
        return this.enabled;
      case PackageResolverImpl.BASE_URL:
        return this.baseUrl;
      case PackageResolverImpl.SCOPE_NAME:
        return this.scopeName;
      case PackageResolverImpl.STAGE:
        return this.stage;
      case PackageResolverImpl.TOKEN:
        return this.token;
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
      case PackageResolverImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case PackageResolverImpl.KIND:
        this.kind = newValue;
        super.eSet(feature, newValue);
        break;
      case PackageResolverImpl.ENABLED:
        this.enabled = newValue;
        super.eSet(feature, newValue);
        break;
      case PackageResolverImpl.BASE_URL:
        this.baseUrl = newValue;
        super.eSet(feature, newValue);
        break;
      case PackageResolverImpl.SCOPE_NAME:
        this.scopeName = newValue;
        super.eSet(feature, newValue);
        break;
      case PackageResolverImpl.STAGE:
        this.stage = newValue;
        super.eSet(feature, newValue);
        break;
      case PackageResolverImpl.TOKEN:
        this.token = newValue;
        super.eSet(feature, newValue);
        break;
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
      case PackageResolverImpl.NAME:
        return this._name !== void 0;
      case PackageResolverImpl.KIND:
        return this._kind !== PackageResolverKind.LOCAL;
      case PackageResolverImpl.ENABLED:
        return this._enabled !== true;
      case PackageResolverImpl.BASE_URL:
        return this._baseUrl !== void 0;
      case PackageResolverImpl.SCOPE_NAME:
        return this._scopeName !== void 0;
      case PackageResolverImpl.STAGE:
        return this._stage !== "release";
      case PackageResolverImpl.TOKEN:
        return this._token !== void 0;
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
      case PackageResolverImpl.NAME:
        this._name = void 0;
        return;
      case PackageResolverImpl.KIND:
        this._kind = PackageResolverKind.LOCAL;
        return;
      case PackageResolverImpl.ENABLED:
        this._enabled = true;
        return;
      case PackageResolverImpl.BASE_URL:
        this._baseUrl = void 0;
        return;
      case PackageResolverImpl.SCOPE_NAME:
        this._scopeName = void 0;
        return;
      case PackageResolverImpl.STAGE:
        this._stage = "release";
        return;
      case PackageResolverImpl.TOKEN:
        this._token = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class AtlasConnectionImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAME = 0;
  static BASE_URL = 1;
  static SCOPE_NAME = 2;
  static TOKEN = 3;
  static AUTH_KIND = 4;
  static USER = 5;
  static AUTO_CONNECT = 6;
  static ENABLED = 7;
  // Private fields
  _name;
  _baseUrl;
  _scopeName;
  _token;
  _authKind;
  _user;
  _autoConnect = true;
  _enabled = true;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.ATLAS_CONNECTION;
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
        getFeature: () => this.eClass().getEStructuralFeature(AtlasConnectionImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AtlasConnectionImpl.NAME,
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
        getFeature: () => this.eClass().getEStructuralFeature(AtlasConnectionImpl.BASE_URL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AtlasConnectionImpl.BASE_URL,
        merge: () => false
      });
    }
  }
  get scopeName() {
    return this._scopeName;
  }
  set scopeName(value) {
    const oldValue = this._scopeName;
    this._scopeName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AtlasConnectionImpl.SCOPE_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AtlasConnectionImpl.SCOPE_NAME,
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
        getFeature: () => this.eClass().getEStructuralFeature(AtlasConnectionImpl.TOKEN),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AtlasConnectionImpl.TOKEN,
        merge: () => false
      });
    }
  }
  get authKind() {
    return this._authKind;
  }
  set authKind(value) {
    const oldValue = this._authKind;
    this._authKind = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AtlasConnectionImpl.AUTH_KIND),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AtlasConnectionImpl.AUTH_KIND,
        merge: () => false
      });
    }
  }
  get user() {
    return this._user;
  }
  set user(value) {
    const oldValue = this._user;
    this._user = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AtlasConnectionImpl.USER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AtlasConnectionImpl.USER,
        merge: () => false
      });
    }
  }
  get autoConnect() {
    return this._autoConnect;
  }
  set autoConnect(value) {
    const oldValue = this._autoConnect;
    this._autoConnect = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AtlasConnectionImpl.AUTO_CONNECT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AtlasConnectionImpl.AUTO_CONNECT,
        merge: () => false
      });
    }
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(value) {
    const oldValue = this._enabled;
    this._enabled = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AtlasConnectionImpl.ENABLED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AtlasConnectionImpl.ENABLED,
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
      case AtlasConnectionImpl.NAME:
        return this.name;
      case AtlasConnectionImpl.BASE_URL:
        return this.baseUrl;
      case AtlasConnectionImpl.SCOPE_NAME:
        return this.scopeName;
      case AtlasConnectionImpl.TOKEN:
        return this.token;
      case AtlasConnectionImpl.AUTH_KIND:
        return this.authKind;
      case AtlasConnectionImpl.USER:
        return this.user;
      case AtlasConnectionImpl.AUTO_CONNECT:
        return this.autoConnect;
      case AtlasConnectionImpl.ENABLED:
        return this.enabled;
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
      case AtlasConnectionImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case AtlasConnectionImpl.BASE_URL:
        this.baseUrl = newValue;
        super.eSet(feature, newValue);
        break;
      case AtlasConnectionImpl.SCOPE_NAME:
        this.scopeName = newValue;
        super.eSet(feature, newValue);
        break;
      case AtlasConnectionImpl.TOKEN:
        this.token = newValue;
        super.eSet(feature, newValue);
        break;
      case AtlasConnectionImpl.AUTH_KIND:
        this.authKind = newValue;
        super.eSet(feature, newValue);
        break;
      case AtlasConnectionImpl.USER:
        this.user = newValue;
        super.eSet(feature, newValue);
        break;
      case AtlasConnectionImpl.AUTO_CONNECT:
        this.autoConnect = newValue;
        super.eSet(feature, newValue);
        break;
      case AtlasConnectionImpl.ENABLED:
        this.enabled = newValue;
        super.eSet(feature, newValue);
        break;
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
      case AtlasConnectionImpl.NAME:
        return this._name !== void 0;
      case AtlasConnectionImpl.BASE_URL:
        return this._baseUrl !== void 0;
      case AtlasConnectionImpl.SCOPE_NAME:
        return this._scopeName !== void 0;
      case AtlasConnectionImpl.TOKEN:
        return this._token !== void 0;
      case AtlasConnectionImpl.AUTH_KIND:
        return this._authKind !== void 0;
      case AtlasConnectionImpl.USER:
        return this._user !== void 0;
      case AtlasConnectionImpl.AUTO_CONNECT:
        return this._autoConnect !== true;
      case AtlasConnectionImpl.ENABLED:
        return this._enabled !== true;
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
      case AtlasConnectionImpl.NAME:
        this._name = void 0;
        return;
      case AtlasConnectionImpl.BASE_URL:
        this._baseUrl = void 0;
        return;
      case AtlasConnectionImpl.SCOPE_NAME:
        this._scopeName = void 0;
        return;
      case AtlasConnectionImpl.TOKEN:
        this._token = void 0;
        return;
      case AtlasConnectionImpl.AUTH_KIND:
        this._authKind = void 0;
        return;
      case AtlasConnectionImpl.USER:
        this._user = void 0;
        return;
      case AtlasConnectionImpl.AUTO_CONNECT:
        this._autoConnect = true;
        return;
      case AtlasConnectionImpl.ENABLED:
        this._enabled = true;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class CustomIconDefinitionImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static ID = 0;
  static LABEL = 1;
  static CATEGORY = 2;
  static DATA_URL = 3;
  static KEYWORDS = 4;
  // Private fields
  _id;
  _label;
  _category;
  _dataUrl;
  _keywords;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return FennecuiPackage.Literals.CUSTOM_ICON_DEFINITION;
  }
  // Getters and Setters
  get id() {
    return this._id;
  }
  set id(value) {
    const oldValue = this._id;
    this._id = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(CustomIconDefinitionImpl.ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => CustomIconDefinitionImpl.ID,
        merge: () => false
      });
    }
  }
  get label() {
    return this._label;
  }
  set label(value) {
    const oldValue = this._label;
    this._label = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(CustomIconDefinitionImpl.LABEL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => CustomIconDefinitionImpl.LABEL,
        merge: () => false
      });
    }
  }
  get category() {
    return this._category;
  }
  set category(value) {
    const oldValue = this._category;
    this._category = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(CustomIconDefinitionImpl.CATEGORY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => CustomIconDefinitionImpl.CATEGORY,
        merge: () => false
      });
    }
  }
  get dataUrl() {
    return this._dataUrl;
  }
  set dataUrl(value) {
    const oldValue = this._dataUrl;
    this._dataUrl = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(CustomIconDefinitionImpl.DATA_URL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => CustomIconDefinitionImpl.DATA_URL,
        merge: () => false
      });
    }
  }
  get keywords() {
    return this._keywords;
  }
  set keywords(value) {
    const oldValue = this._keywords;
    this._keywords = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(CustomIconDefinitionImpl.KEYWORDS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => CustomIconDefinitionImpl.KEYWORDS,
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
      case CustomIconDefinitionImpl.ID:
        return this.id;
      case CustomIconDefinitionImpl.LABEL:
        return this.label;
      case CustomIconDefinitionImpl.CATEGORY:
        return this.category;
      case CustomIconDefinitionImpl.DATA_URL:
        return this.dataUrl;
      case CustomIconDefinitionImpl.KEYWORDS:
        return this.keywords;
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
      case CustomIconDefinitionImpl.ID:
        this.id = newValue;
        super.eSet(feature, newValue);
        break;
      case CustomIconDefinitionImpl.LABEL:
        this.label = newValue;
        super.eSet(feature, newValue);
        break;
      case CustomIconDefinitionImpl.CATEGORY:
        this.category = newValue;
        super.eSet(feature, newValue);
        break;
      case CustomIconDefinitionImpl.DATA_URL:
        this.dataUrl = newValue;
        super.eSet(feature, newValue);
        break;
      case CustomIconDefinitionImpl.KEYWORDS:
        this.keywords = newValue;
        super.eSet(feature, newValue);
        break;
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
      case CustomIconDefinitionImpl.ID:
        return this._id !== void 0;
      case CustomIconDefinitionImpl.LABEL:
        return this._label !== void 0;
      case CustomIconDefinitionImpl.CATEGORY:
        return this._category !== void 0;
      case CustomIconDefinitionImpl.DATA_URL:
        return this._dataUrl !== void 0;
      case CustomIconDefinitionImpl.KEYWORDS:
        return this._keywords !== void 0;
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
      case CustomIconDefinitionImpl.ID:
        this._id = void 0;
        return;
      case CustomIconDefinitionImpl.LABEL:
        this._label = void 0;
        return;
      case CustomIconDefinitionImpl.CATEGORY:
        this._category = void 0;
        return;
      case CustomIconDefinitionImpl.DATA_URL:
        this._dataUrl = void 0;
        return;
      case CustomIconDefinitionImpl.KEYWORDS:
        this._keywords = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class FennecuiFactory extends BasicEFactory {
  // Lazy singleton instance
  static _instance;
  static get eINSTANCE() {
    if (!this._instance) {
      this._instance = new FennecuiFactory();
    }
    return this._instance;
  }
  constructor() {
    super();
    this.setEPackage(FennecuiPackage.eINSTANCE);
  }
  /**
   * Create a new EditorConfig instance
   */
  createEditorConfig() {
    return new EditorConfigImpl();
  }
  /**
   * Create a new CwmWorkspaceConfig instance
   */
  createCwmWorkspaceConfig() {
    return new CwmWorkspaceConfigImpl();
  }
  /**
   * Create a new FieldRule instance
   */
  createFieldRule() {
    return new FieldRuleImpl();
  }
  /**
   * Create a new ModelSource instance
   */
  createModelSource() {
    return new ModelSourceImpl();
  }
  /**
   * Create a new InstanceSource instance
   */
  createInstanceSource() {
    return new InstanceSourceImpl();
  }
  /**
   * Create a new ModelRepository instance
   */
  createModelRepository() {
    return new ModelRepositoryImpl();
  }
  /**
   * Create a new ImportRule instance
   */
  createImportRule() {
    return new ImportRuleImpl();
  }
  /**
   * Create a new FilePattern instance
   */
  createFilePattern() {
    return new FilePatternImpl();
  }
  /**
   * Create a new LoadProfile instance
   */
  createLoadProfile() {
    return new LoadProfileImpl();
  }
  /**
   * Create a new KeyValue instance
   */
  createKeyValue() {
    return new KeyValueImpl();
  }
  /**
   * Create a new EditorBinding instance
   */
  createEditorBinding() {
    return new EditorBindingImpl();
  }
  /**
   * Create a new IconMapping instance
   */
  createIconMapping() {
    return new IconMappingImpl();
  }
  /**
   * Create a new Utf8Icon instance
   */
  createUtf8Icon() {
    return new Utf8IconImpl();
  }
  /**
   * Create a new LibraryIcon instance
   */
  createLibraryIcon() {
    return new LibraryIconImpl();
  }
  /**
   * Create a new LabelRule instance
   */
  createLabelRule() {
    return new LabelRuleImpl();
  }
  /**
   * Create a new LabelTemplate instance
   */
  createLabelTemplate() {
    return new LabelTemplateImpl();
  }
  /**
   * Create a new AttributeBinding instance
   */
  createAttributeBinding() {
    return new AttributeBindingImpl();
  }
  /**
   * Create a new HighlightRule instance
   */
  createHighlightRule() {
    return new HighlightRuleImpl();
  }
  /**
   * Create a new Style instance
   */
  createStyle() {
    return new StyleImpl();
  }
  /**
   * Create a new DecoratorRule instance
   */
  createDecoratorRule() {
    return new DecoratorRuleImpl();
  }
  /**
   * Create a new SortRule instance
   */
  createSortRule() {
    return new SortRuleImpl();
  }
  /**
   * Create a new SortKey instance
   */
  createSortKey() {
    return new SortKeyImpl();
  }
  /**
   * Create a new FeatureRule instance
   */
  createFeatureRule() {
    return new FeatureRuleImpl();
  }
  /**
   * Create a new QuickAction instance
   */
  createQuickAction() {
    return new QuickActionImpl();
  }
  /**
   * Create a new InternalAction instance
   */
  createInternalAction() {
    return new InternalActionImpl();
  }
  /**
   * Create a new RemoteAction instance
   */
  createRemoteAction() {
    return new RemoteActionImpl();
  }
  /**
   * Create a new ActionParameter instance
   */
  createActionParameter() {
    return new ActionParameterImpl();
  }
  /**
   * Create a new InputSpecification instance
   */
  createInputSpecification() {
    return new InputSpecificationImpl();
  }
  /**
   * Create a new OclFilter instance
   */
  createOclFilter() {
    return new OclFilterImpl();
  }
  /**
   * Create a new AuthConfiguration instance
   */
  createAuthConfiguration() {
    return new AuthConfigurationImpl();
  }
  /**
   * Create a new RetryConfiguration instance
   */
  createRetryConfiguration() {
    return new RetryConfigurationImpl();
  }
  /**
   * Create a new AsyncConfiguration instance
   */
  createAsyncConfiguration() {
    return new AsyncConfigurationImpl();
  }
  /**
   * Create a new ResponseMapping instance
   */
  createResponseMapping() {
    return new ResponseMappingImpl();
  }
  /**
   * Create a new ArtifactMapping instance
   */
  createArtifactMapping() {
    return new ArtifactMappingImpl();
  }
  /**
   * Create a new EventActionMapping instance
   */
  createEventActionMapping() {
    return new EventActionMappingImpl();
  }
  /**
   * Create a new ParameterOverride instance
   */
  createParameterOverride() {
    return new ParameterOverrideImpl();
  }
  /**
   * Create a new LifecycleEvent instance
   */
  createLifecycleEvent() {
    return new LifecycleEventImpl();
  }
  /**
   * Create a new DomainEvent instance
   */
  createDomainEvent() {
    return new DomainEventImpl();
  }
  /**
   * Create a new CustomEvent instance
   */
  createCustomEvent() {
    return new CustomEventImpl();
  }
  /**
   * Create a new ReferenceSelectionRule instance
   */
  createReferenceSelectionRule() {
    return new ReferenceSelectionRuleImpl();
  }
  /**
   * Create a new CandidateFilter instance
   */
  createCandidateFilter() {
    return new CandidateFilterImpl();
  }
  /**
   * Create a new CandidatePresentation instance
   */
  createCandidatePresentation() {
    return new CandidatePresentationImpl();
  }
  /**
   * Create a new StorageLocationRule instance
   */
  createStorageLocationRule() {
    return new StorageLocationRuleImpl();
  }
  /**
   * Create a new NamespaceMapping instance
   */
  createNamespaceMapping() {
    return new NamespaceMappingImpl();
  }
  /**
   * Create a new LayoutConfig instance
   */
  createLayoutConfig() {
    return new LayoutConfigImpl();
  }
  /**
   * Create a new OpenEditor instance
   */
  createOpenEditor() {
    return new OpenEditorImpl();
  }
  /**
   * Create a new PanelPosition instance
   */
  createPanelPosition() {
    return new PanelPositionImpl();
  }
  /**
   * Create a new UiDefaults instance
   */
  createUiDefaults() {
    return new UiDefaultsImpl();
  }
  /**
   * Create a new TreeView instance
   */
  createTreeView() {
    return new TreeViewImpl();
  }
  /**
   * Create a new TreeFilter instance
   */
  createTreeFilter() {
    return new TreeFilterImpl();
  }
  /**
   * Create a new PackageResolverChain instance
   */
  createPackageResolverChain() {
    return new PackageResolverChainImpl();
  }
  /**
   * Create a new PackageResolver instance
   */
  createPackageResolver() {
    return new PackageResolverImpl();
  }
  /**
   * Create a new AtlasConnection instance
   */
  createAtlasConnection() {
    return new AtlasConnectionImpl();
  }
  /**
   * Create a new CustomIconDefinition instance
   */
  createCustomIconDefinition() {
    return new CustomIconDefinitionImpl();
  }
  /**
   * Create an instance of the given class
   */
  create(eClass) {
    switch (eClass.getName()) {
      case "EditorConfig":
        return this.createEditorConfig();
      case "CwmWorkspaceConfig":
        return this.createCwmWorkspaceConfig();
      case "FieldRule":
        return this.createFieldRule();
      case "ModelSource":
        return this.createModelSource();
      case "InstanceSource":
        return this.createInstanceSource();
      case "ModelRepository":
        return this.createModelRepository();
      case "ImportRule":
        return this.createImportRule();
      case "FilePattern":
        return this.createFilePattern();
      case "LoadProfile":
        return this.createLoadProfile();
      case "KeyValue":
        return this.createKeyValue();
      case "EditorBinding":
        return this.createEditorBinding();
      case "IconMapping":
        return this.createIconMapping();
      case "Utf8Icon":
        return this.createUtf8Icon();
      case "LibraryIcon":
        return this.createLibraryIcon();
      case "LabelRule":
        return this.createLabelRule();
      case "LabelTemplate":
        return this.createLabelTemplate();
      case "AttributeBinding":
        return this.createAttributeBinding();
      case "HighlightRule":
        return this.createHighlightRule();
      case "Style":
        return this.createStyle();
      case "DecoratorRule":
        return this.createDecoratorRule();
      case "SortRule":
        return this.createSortRule();
      case "SortKey":
        return this.createSortKey();
      case "FeatureRule":
        return this.createFeatureRule();
      case "QuickAction":
        return this.createQuickAction();
      case "InternalAction":
        return this.createInternalAction();
      case "RemoteAction":
        return this.createRemoteAction();
      case "ActionParameter":
        return this.createActionParameter();
      case "InputSpecification":
        return this.createInputSpecification();
      case "OclFilter":
        return this.createOclFilter();
      case "AuthConfiguration":
        return this.createAuthConfiguration();
      case "RetryConfiguration":
        return this.createRetryConfiguration();
      case "AsyncConfiguration":
        return this.createAsyncConfiguration();
      case "ResponseMapping":
        return this.createResponseMapping();
      case "ArtifactMapping":
        return this.createArtifactMapping();
      case "EventActionMapping":
        return this.createEventActionMapping();
      case "ParameterOverride":
        return this.createParameterOverride();
      case "LifecycleEvent":
        return this.createLifecycleEvent();
      case "DomainEvent":
        return this.createDomainEvent();
      case "CustomEvent":
        return this.createCustomEvent();
      case "ReferenceSelectionRule":
        return this.createReferenceSelectionRule();
      case "CandidateFilter":
        return this.createCandidateFilter();
      case "CandidatePresentation":
        return this.createCandidatePresentation();
      case "StorageLocationRule":
        return this.createStorageLocationRule();
      case "NamespaceMapping":
        return this.createNamespaceMapping();
      case "LayoutConfig":
        return this.createLayoutConfig();
      case "OpenEditor":
        return this.createOpenEditor();
      case "PanelPosition":
        return this.createPanelPosition();
      case "UiDefaults":
        return this.createUiDefaults();
      case "TreeView":
        return this.createTreeView();
      case "TreeFilter":
        return this.createTreeFilter();
      case "PackageResolverChain":
        return this.createPackageResolverChain();
      case "PackageResolver":
        return this.createPackageResolver();
      case "AtlasConnection":
        return this.createAtlasConnection();
      case "CustomIconDefinition":
        return this.createCustomIconDefinition();
      default:
        throw new Error(`Unknown class: ${eClass.getName()}`);
    }
  }
}

class FennecuiPackage extends BasicEPackage {
  static eNAME = "fennecui";
  static eNS_URI = "https://eclipse.org/fennec/ts/generic/ui";
  static eNS_PREFIX = "fennecui";
  // Singleton instance
  static _instance;
  static get eINSTANCE() {
    if (!this._instance) {
      this._instance = new FennecuiPackage();
      this._instance.init();
    }
    return this._instance;
  }
  /**
   * Literals for quick access to metaclasses and features
   */
  static Literals = {
    EDITOR_CONFIG: null,
    EDITOR_CONFIG__ID: null,
    EDITOR_CONFIG__NAME: null,
    EDITOR_CONFIG__DESCRIPTION: null,
    EDITOR_CONFIG__CONFIG_FILE_EXTENSIONS: null,
    EDITOR_CONFIG__ENABLED: null,
    EDITOR_CONFIG__MODEL_SOURCES: null,
    EDITOR_CONFIG__MODEL_REPOSITORIES: null,
    EDITOR_CONFIG__INSTANCE_SOURCES: null,
    EDITOR_CONFIG__IMPORT_RULES: null,
    EDITOR_CONFIG__LOAD_PROFILES: null,
    EDITOR_CONFIG__EDITOR_BINDINGS: null,
    EDITOR_CONFIG__ICON_MAPPINGS: null,
    EDITOR_CONFIG__LABEL_RULES: null,
    EDITOR_CONFIG__HIGHLIGHT_RULES: null,
    EDITOR_CONFIG__DECORATOR_RULES: null,
    EDITOR_CONFIG__SORT_RULES: null,
    EDITOR_CONFIG__FEATURE_RULES: null,
    EDITOR_CONFIG__QUICK_ACTIONS: null,
    EDITOR_CONFIG__ACTIONS: null,
    EDITOR_CONFIG__EVENT_MAPPINGS: null,
    EDITOR_CONFIG__REFERENCE_SELECTION_RULES: null,
    EDITOR_CONFIG__STORAGE_LOCATION_RULES: null,
    EDITOR_CONFIG__NAMESPACE_MAPPINGS: null,
    EDITOR_CONFIG__UI_DEFAULTS: null,
    EDITOR_CONFIG__LAYOUT_CONFIG: null,
    EDITOR_CONFIG__TREE_VIEWS: null,
    EDITOR_CONFIG__ACTIVE_VIEW_ID: null,
    EDITOR_CONFIG__PACKAGE_RESOLVER_CHAIN: null,
    EDITOR_CONFIG__ATLAS_CONNECTIONS: null,
    EDITOR_CONFIG__CUSTOM_ICON_LIBRARIES: null,
    EDITOR_CONFIG__FIELD_RULES: null,
    CWM_WORKSPACE_CONFIG: null,
    CWM_WORKSPACE_CONFIG__ASPECTS: null,
    FIELD_RULE: null,
    FIELD_RULE__CLASS_NS_URI: null,
    FIELD_RULE__CLASS_NAME: null,
    FIELD_RULE__ATTRIBUTE_NAME: null,
    FIELD_RULE__INCLUDE_SUBCLASSES: null,
    FIELD_RULE__SUGGESTIONS: null,
    FIELD_RULE__UI_DEFAULT: null,
    FIELD_RULE__BACKEND_DEFAULT: null,
    FIELD_RULE__HIDDEN: null,
    FIELD_RULE__HEAD: null,
    FIELD_RULE__INSTANCE_SOURCE: null,
    MODEL_SOURCE: null,
    MODEL_SOURCE__ID: null,
    MODEL_SOURCE__NAME: null,
    MODEL_SOURCE__KIND: null,
    MODEL_SOURCE__LOCATION: null,
    MODEL_SOURCE__RESOLUTION: null,
    MODEL_SOURCE__REGISTER_PACKAGES: null,
    MODEL_SOURCE__ENABLED: null,
    INSTANCE_SOURCE: null,
    INSTANCE_SOURCE__ID: null,
    INSTANCE_SOURCE__NAME: null,
    INSTANCE_SOURCE__LOCATION: null,
    INSTANCE_SOURCE__RESOLUTION: null,
    INSTANCE_SOURCE__ENABLED: null,
    MODEL_REPOSITORY: null,
    MODEL_REPOSITORY__ID: null,
    MODEL_REPOSITORY__NAME: null,
    MODEL_REPOSITORY__BASE_LOCATION: null,
    MODEL_REPOSITORY__RESOLUTION: null,
    MODEL_REPOSITORY__RECURSIVE: null,
    MODEL_REPOSITORY__ENABLED: null,
    MODEL_REPOSITORY__PATTERNS: null,
    MODEL_REPOSITORY__LOAD_PROFILE: null,
    IMPORT_RULE: null,
    IMPORT_RULE__ID: null,
    IMPORT_RULE__NAME: null,
    IMPORT_RULE__BASE_FOLDER: null,
    IMPORT_RULE__RECURSIVE: null,
    IMPORT_RULE__ORDER: null,
    IMPORT_RULE__ENABLED: null,
    IMPORT_RULE__PATTERNS: null,
    IMPORT_RULE__LOAD_PROFILE: null,
    FILE_PATTERN: null,
    FILE_PATTERN__KIND: null,
    FILE_PATTERN__EXPRESSION: null,
    FILE_PATTERN__EXCLUDE: null,
    LOAD_PROFILE: null,
    LOAD_PROFILE__ID: null,
    LOAD_PROFILE__NAME: null,
    LOAD_PROFILE__RESOLVE_PROXIES: null,
    LOAD_PROFILE__DEMAND_LOAD: null,
    LOAD_PROFILE__ENCODING: null,
    LOAD_PROFILE__OPTIONS: null,
    KEY_VALUE: null,
    KEY_VALUE__KEY: null,
    KEY_VALUE__VALUE: null,
    EDITOR_BINDING: null,
    EDITOR_BINDING__PATTERN: null,
    EDITOR_BINDING__NS_U_R_I: null,
    EDITOR_BINDING__EDITOR_ID: null,
    EDITOR_BINDING__ENABLED: null,
    ICON_MAPPING: null,
    ICON_MAPPING__TARGET_TYPE_URI: null,
    ICON_MAPPING__SCOPE: null,
    ICON_MAPPING__PRIORITY: null,
    ICON_MAPPING__ICON: null,
    ICON_SPEC: null,
    UTF8_ICON: null,
    UTF8_ICON__GLYPH: null,
    LIBRARY_ICON: null,
    LIBRARY_ICON__LIBRARY: null,
    LIBRARY_ICON__NAME: null,
    LIBRARY_ICON__VARIANT: null,
    LABEL_RULE: null,
    LABEL_RULE__TARGET_TYPE_URI: null,
    LABEL_RULE__SCOPE: null,
    LABEL_RULE__MODE: null,
    LABEL_RULE__PRIORITY: null,
    LABEL_RULE__FALLBACK_MODE: null,
    LABEL_RULE__TEMPLATE: null,
    LABEL_RULE__OCL_EXPRESSION: null,
    LABEL_TEMPLATE: null,
    LABEL_TEMPLATE__PATTERN: null,
    LABEL_TEMPLATE__BINDINGS: null,
    ATTRIBUTE_BINDING: null,
    ATTRIBUTE_BINDING__PLACEHOLDER: null,
    ATTRIBUTE_BINDING__FEATURE_NAME: null,
    ATTRIBUTE_BINDING__FORMAT: null,
    HIGHLIGHT_RULE: null,
    HIGHLIGHT_RULE__TARGET_TYPE_URI: null,
    HIGHLIGHT_RULE__SCOPE: null,
    HIGHLIGHT_RULE__CONDITION: null,
    HIGHLIGHT_RULE__PRIORITY: null,
    HIGHLIGHT_RULE__STYLE: null,
    STYLE: null,
    STYLE__FONT_WEIGHT: null,
    STYLE__ITALIC: null,
    STYLE__UNDERLINE: null,
    STYLE__FOREGROUND: null,
    STYLE__BACKGROUND: null,
    STYLE__BADGE_TEXT: null,
    STYLE__BADGE_ICON: null,
    DECORATOR_RULE: null,
    DECORATOR_RULE__ID: null,
    DECORATOR_RULE__NAME: null,
    DECORATOR_RULE__TARGET_TYPE_URI: null,
    DECORATOR_RULE__SCOPE: null,
    DECORATOR_RULE__CONDITION: null,
    DECORATOR_RULE__PRIORITY: null,
    DECORATOR_RULE__ENABLED: null,
    DECORATOR_RULE__BADGE_TEXT: null,
    DECORATOR_RULE__BADGE_ICON: null,
    DECORATOR_RULE__OVERLAY_STYLE: null,
    SORT_RULE: null,
    SORT_RULE__OWNER_TYPE_URI: null,
    SORT_RULE__SCOPE: null,
    SORT_RULE__CONTAINMENT_FEATURE: null,
    SORT_RULE__PRIORITY: null,
    SORT_RULE__KEYS: null,
    SORT_KEY: null,
    SORT_KEY__FEATURE_NAME: null,
    SORT_KEY__DIRECTION: null,
    SORT_KEY__CASE_INSENSITIVE: null,
    SORT_KEY__NULLS_LAST: null,
    FEATURE_RULE: null,
    FEATURE_RULE__TARGET_TYPE_URI: null,
    FEATURE_RULE__SCOPE: null,
    FEATURE_RULE__FEATURE_NAME: null,
    FEATURE_RULE__VISIBILITY: null,
    FEATURE_RULE__READ_ONLY: null,
    FEATURE_RULE__GROUP: null,
    FEATURE_RULE__ORDER: null,
    FEATURE_RULE__CONDITION: null,
    FEATURE_RULE__PRIORITY: null,
    ABSTRACT_ACTION: null,
    ABSTRACT_ACTION__ACTION_ID: null,
    ABSTRACT_ACTION__LABEL: null,
    ABSTRACT_ACTION__DESCRIPTION: null,
    ABSTRACT_ACTION__ICON: null,
    ABSTRACT_ACTION__ACTION_TYPE: null,
    ABSTRACT_ACTION__ACTION_SCOPE: null,
    ABSTRACT_ACTION__TARGET_TYPE_URI: null,
    ABSTRACT_ACTION__TARGET_SCOPE: null,
    ABSTRACT_ACTION__PERSPECTIVE_IDS: null,
    ABSTRACT_ACTION__AVAILABLE_WHEN: null,
    ABSTRACT_ACTION__ENABLED_WHEN: null,
    ABSTRACT_ACTION__ORDER: null,
    ABSTRACT_ACTION__ENABLED: null,
    ABSTRACT_ACTION__INPUT_SPEC: null,
    ABSTRACT_ACTION__PARAMETERS: null,
    ABSTRACT_ACTION__RETURN_TYPES: null,
    ABSTRACT_ACTION__MENU_GROUP: null,
    ABSTRACT_ACTION__MENU_ORDER: null,
    ABSTRACT_ACTION__KEYBINDING: null,
    QUICK_ACTION: null,
    INTERNAL_ACTION: null,
    INTERNAL_ACTION__HANDLER_ID: null,
    INTERNAL_ACTION__EXECUTION_ENVIRONMENT: null,
    INTERNAL_ACTION__TIMEOUT_MS: null,
    REMOTE_ACTION: null,
    REMOTE_ACTION__ENDPOINT_URL: null,
    REMOTE_ACTION__HTTP_METHOD: null,
    REMOTE_ACTION__SERIALIZATION: null,
    REMOTE_ACTION__CONTENT_TYPE: null,
    REMOTE_ACTION__AUTH_CONFIG: null,
    REMOTE_ACTION__CONNECTION_TIMEOUT_MS: null,
    REMOTE_ACTION__READ_TIMEOUT_MS: null,
    REMOTE_ACTION__RETRY_CONFIG: null,
    REMOTE_ACTION__EXECUTION_MODE: null,
    REMOTE_ACTION__ASYNC_CONFIG: null,
    REMOTE_ACTION__RESPONSE_MAPPING: null,
    ACTION_PARAMETER: null,
    ACTION_PARAMETER__NAME: null,
    ACTION_PARAMETER__DISPLAY_NAME: null,
    ACTION_PARAMETER__DESCRIPTION: null,
    ACTION_PARAMETER__TYPE: null,
    ACTION_PARAMETER__REQUIRED: null,
    ACTION_PARAMETER__DEFAULT_VALUE: null,
    ACTION_PARAMETER__ENUM_VALUES: null,
    ACTION_PARAMETER__VALIDATION_EXPRESSION: null,
    INPUT_SPECIFICATION: null,
    INPUT_SPECIFICATION__INCLUDE_SELECTION: null,
    INPUT_SPECIFICATION__INCLUDE_SCHEMA: null,
    INPUT_SPECIFICATION__SCHEMA_SCOPE: null,
    INPUT_SPECIFICATION__OCL_FILTERS: null,
    OCL_FILTER: null,
    OCL_FILTER__EXPRESSION: null,
    OCL_FILTER__SCOPE: null,
    OCL_FILTER__ALIAS: null,
    AUTH_CONFIGURATION: null,
    AUTH_CONFIGURATION__AUTH_TYPE: null,
    AUTH_CONFIGURATION__CREDENTIAL_REF: null,
    AUTH_CONFIGURATION__TOKEN_ENDPOINT: null,
    AUTH_CONFIGURATION__API_KEY_HEADER: null,
    AUTH_CONFIGURATION__AUTHORIZATION_ENDPOINT: null,
    AUTH_CONFIGURATION__CLIENT_ID: null,
    AUTH_CONFIGURATION__SCOPES: null,
    AUTH_CONFIGURATION__LOGOUT_ENDPOINT: null,
    RETRY_CONFIGURATION: null,
    RETRY_CONFIGURATION__MAX_RETRIES: null,
    RETRY_CONFIGURATION__RETRY_DELAY_MS: null,
    RETRY_CONFIGURATION__BACKOFF_MULTIPLIER: null,
    RETRY_CONFIGURATION__RETRY_ON_STATUS: null,
    ASYNC_CONFIGURATION: null,
    ASYNC_CONFIGURATION__STATUS_ENDPOINT: null,
    ASYNC_CONFIGURATION__RESULT_ENDPOINT: null,
    ASYNC_CONFIGURATION__CANCEL_ENDPOINT: null,
    ASYNC_CONFIGURATION__POLL_INTERVAL_MS: null,
    ASYNC_CONFIGURATION__MAX_POLL_ATTEMPTS: null,
    ASYNC_CONFIGURATION__TIMEOUT_MS: null,
    RESPONSE_MAPPING: null,
    RESPONSE_MAPPING__STATUS_PATH: null,
    RESPONSE_MAPPING__DATA_PATH: null,
    RESPONSE_MAPPING__ERROR_PATH: null,
    RESPONSE_MAPPING__ARTIFACT_MAPPINGS: null,
    ARTIFACT_MAPPING: null,
    ARTIFACT_MAPPING__RETURN_TYPE: null,
    ARTIFACT_MAPPING__SOURCE_PATH: null,
    ARTIFACT_MAPPING__FILE_HANDLING: null,
    ARTIFACT_MAPPING__XMI_IMPORT_MODE: null,
    EVENT_ACTION_MAPPING: null,
    EVENT_ACTION_MAPPING__NAME: null,
    EVENT_ACTION_MAPPING__DESCRIPTION: null,
    EVENT_ACTION_MAPPING__ENABLED: null,
    EVENT_ACTION_MAPPING__ORDER: null,
    EVENT_ACTION_MAPPING__EVENT: null,
    EVENT_ACTION_MAPPING__CONDITION: null,
    EVENT_ACTION_MAPPING__ACTION_REFS: null,
    EVENT_ACTION_MAPPING__PARAMETER_OVERRIDES: null,
    EVENT_ACTION_MAPPING__DEBOUNCE_MS: null,
    EVENT_ACTION_MAPPING__EXECUTE_MODE: null,
    PARAMETER_OVERRIDE: null,
    PARAMETER_OVERRIDE__PARAMETER_NAME: null,
    PARAMETER_OVERRIDE__VALUE_EXPRESSION: null,
    EVENT_SPEC: null,
    LIFECYCLE_EVENT: null,
    LIFECYCLE_EVENT__EVENT_TYPE: null,
    DOMAIN_EVENT: null,
    DOMAIN_EVENT__CHANGE_TYPE: null,
    DOMAIN_EVENT__FEATURE_NAME: null,
    DOMAIN_EVENT__TARGET_TYPE_URI: null,
    DOMAIN_EVENT__TARGET_SCOPE: null,
    CUSTOM_EVENT: null,
    CUSTOM_EVENT__EVENT_ID: null,
    CUSTOM_EVENT__SOURCE_MODULE_ID: null,
    REFERENCE_SELECTION_RULE: null,
    REFERENCE_SELECTION_RULE__OWNER_TYPE_URI: null,
    REFERENCE_SELECTION_RULE__OWNER_SCOPE: null,
    REFERENCE_SELECTION_RULE__REFERENCE_FEATURE: null,
    REFERENCE_SELECTION_RULE__MODE: null,
    REFERENCE_SELECTION_RULE__CONDITION: null,
    REFERENCE_SELECTION_RULE__PRIORITY: null,
    REFERENCE_SELECTION_RULE__ENABLED: null,
    REFERENCE_SELECTION_RULE__FILTER: null,
    REFERENCE_SELECTION_RULE__PRESENTATION: null,
    CANDIDATE_FILTER: null,
    CANDIDATE_FILTER__FILTER_EXPRESSION: null,
    CANDIDATE_FILTER__LANGUAGE: null,
    CANDIDATE_FILTER__EXPLANATION: null,
    CANDIDATE_PRESENTATION: null,
    CANDIDATE_PRESENTATION__LABEL_EXPRESSION: null,
    CANDIDATE_PRESENTATION__LANGUAGE: null,
    CANDIDATE_PRESENTATION__SORT_KEYS: null,
    STORAGE_LOCATION_RULE: null,
    STORAGE_LOCATION_RULE__TARGET_TYPE_URI: null,
    STORAGE_LOCATION_RULE__SCOPE: null,
    STORAGE_LOCATION_RULE__FOLDER_PATH: null,
    STORAGE_LOCATION_RULE__FILE_NAME_PATTERN: null,
    STORAGE_LOCATION_RULE__CREATE_FOLDER: null,
    STORAGE_LOCATION_RULE__SEPARATE_FILE: null,
    STORAGE_LOCATION_RULE__CONDITION: null,
    STORAGE_LOCATION_RULE__PRIORITY: null,
    STORAGE_LOCATION_RULE__ENABLED: null,
    STORAGE_LOCATION_RULE__PATH_BINDINGS: null,
    NAMESPACE_MAPPING: null,
    NAMESPACE_MAPPING__NS_URI: null,
    NAMESPACE_MAPPING__PACKAGE_CLASS: null,
    NAMESPACE_MAPPING__GEN_MODEL_URI: null,
    LAYOUT_CONFIG: null,
    LAYOUT_CONFIG__PRIMARY_SIDEBAR_WIDTH: null,
    LAYOUT_CONFIG__SECONDARY_SIDEBAR_WIDTH: null,
    LAYOUT_CONFIG__PANEL_AREA_HEIGHT: null,
    LAYOUT_CONFIG__PRIMARY_SIDEBAR_VISIBLE: null,
    LAYOUT_CONFIG__SECONDARY_SIDEBAR_VISIBLE: null,
    LAYOUT_CONFIG__PANEL_AREA_VISIBLE: null,
    LAYOUT_CONFIG__ACTIVITY_BAR_VISIBLE: null,
    LAYOUT_CONFIG__STATUS_BAR_VISIBLE: null,
    LAYOUT_CONFIG__ACTIVE_ACTIVITY_ID: null,
    LAYOUT_CONFIG__PANEL_POSITIONS: null,
    LAYOUT_CONFIG__OPEN_EDITORS: null,
    OPEN_EDITOR: null,
    OPEN_EDITOR__FILE_PATH: null,
    OPEN_EDITOR__EDITOR_ID: null,
    OPEN_EDITOR__ACTIVE: null,
    PANEL_POSITION: null,
    PANEL_POSITION__PANEL_ID: null,
    PANEL_POSITION__LOCATION: null,
    PANEL_POSITION__ORDER: null,
    UI_DEFAULTS: null,
    UI_DEFAULTS__DEFAULT_LABEL_MODE: null,
    UI_DEFAULTS__SHOW_QUALIFIED_NAMES: null,
    UI_DEFAULTS__UNKNOWN_TYPE_LABEL: null,
    UI_DEFAULTS__UNKNOWN_TYPE_ICON: null,
    TREE_VIEW: null,
    TREE_VIEW__ID: null,
    TREE_VIEW__NAME: null,
    TREE_VIEW__DESCRIPTION: null,
    TREE_VIEW__ENABLED: null,
    TREE_VIEW__FILTERS: null,
    TREE_VIEW__SHOW_IN_ACTIVITY_BAR: null,
    TREE_VIEW__PERSPECTIVE_ICON: null,
    TREE_VIEW__PERSPECTIVE_ORDER: null,
    TREE_FILTER: null,
    TREE_FILTER__FILTER_TYPE: null,
    TREE_FILTER__TARGET_TYPE_URI: null,
    TREE_FILTER__SCOPE: null,
    TREE_FILTER__ELEMENT_URI: null,
    TREE_FILTER__HIDDEN: null,
    PACKAGE_RESOLVER_CHAIN: null,
    PACKAGE_RESOLVER_CHAIN__AUTO_RESOLVE_REFERENCES: null,
    PACKAGE_RESOLVER_CHAIN__MAX_RESOLUTION_DEPTH: null,
    PACKAGE_RESOLVER_CHAIN__RESOLVERS: null,
    PACKAGE_RESOLVER: null,
    PACKAGE_RESOLVER__NAME: null,
    PACKAGE_RESOLVER__KIND: null,
    PACKAGE_RESOLVER__ENABLED: null,
    PACKAGE_RESOLVER__BASE_URL: null,
    PACKAGE_RESOLVER__SCOPE_NAME: null,
    PACKAGE_RESOLVER__STAGE: null,
    PACKAGE_RESOLVER__TOKEN: null,
    ATLAS_CONNECTION: null,
    ATLAS_CONNECTION__NAME: null,
    ATLAS_CONNECTION__BASE_URL: null,
    ATLAS_CONNECTION__SCOPE_NAME: null,
    ATLAS_CONNECTION__TOKEN: null,
    ATLAS_CONNECTION__AUTH_KIND: null,
    ATLAS_CONNECTION__USER: null,
    ATLAS_CONNECTION__AUTO_CONNECT: null,
    ATLAS_CONNECTION__ENABLED: null,
    CUSTOM_ICON_DEFINITION: null,
    CUSTOM_ICON_DEFINITION__ID: null,
    CUSTOM_ICON_DEFINITION__LABEL: null,
    CUSTOM_ICON_DEFINITION__CATEGORY: null,
    CUSTOM_ICON_DEFINITION__DATA_URL: null,
    CUSTOM_ICON_DEFINITION__KEYWORDS: null,
    PATTERN_KIND: null,
    ICON_LIBRARY: null,
    LABEL_MODE: null,
    MAPPING_SCOPE: null,
    FILTER_TYPE: null,
    FONT_WEIGHT: null,
    SORT_DIRECTION: null,
    VISIBILITY: null,
    ACTION_SCOPE: null,
    ACTION_TYPE: null,
    HTTP_METHOD: null,
    SERIALIZATION_TYPE: null,
    AUTH_TYPE: null,
    EXECUTION_MODE: null,
    PARAMETER_TYPE: null,
    RETURN_TYPE: null,
    FILE_HANDLING: null,
    XMI_IMPORT_MODE: null,
    EXECUTION_ENVIRONMENT: null,
    LIFECYCLE_EVENT_TYPE: null,
    DOMAIN_CHANGE_TYPE: null,
    EXECUTE_MODE: null,
    MODEL_SOURCE_KIND: null,
    RESOLUTION_STRATEGY: null,
    SELECTION_MODE: null,
    PANEL_LOCATION: null,
    PACKAGE_RESOLVER_KIND: null
  };
  constructor() {
    super();
    this.setName(FennecuiPackage.eNAME);
    this.setNsURI(FennecuiPackage.eNS_URI);
    this.setNsPrefix(FennecuiPackage.eNS_PREFIX);
  }
  /**
   * Initialize package contents
   */
  init() {
    EPackageRegistry.INSTANCE.set(FennecuiPackage.eNS_URI, this);
    this.setEFactoryInstance(FennecuiFactory.eINSTANCE);
    const editorConfigClass = new BasicEClass();
    editorConfigClass.setName("EditorConfig");
    editorConfigClass.setAbstract(false);
    editorConfigClass.setInterface(false);
    this.getEClassifiers().push(editorConfigClass);
    editorConfigClass.setEPackage(this);
    FennecuiPackage.Literals.EDITOR_CONFIG = editorConfigClass;
    const editorConfig_id = new BasicEAttribute();
    editorConfig_id.setName("id");
    editorConfig_id.setLowerBound(0);
    editorConfig_id.setUpperBound(1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_id);
    FennecuiPackage.Literals.EDITOR_CONFIG__ID = editorConfig_id;
    const editorConfig_name = new BasicEAttribute();
    editorConfig_name.setName("name");
    editorConfig_name.setLowerBound(0);
    editorConfig_name.setUpperBound(1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_name);
    FennecuiPackage.Literals.EDITOR_CONFIG__NAME = editorConfig_name;
    const editorConfig_description = new BasicEAttribute();
    editorConfig_description.setName("description");
    editorConfig_description.setLowerBound(0);
    editorConfig_description.setUpperBound(1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_description);
    FennecuiPackage.Literals.EDITOR_CONFIG__DESCRIPTION = editorConfig_description;
    const editorConfig_configFileExtensions = new BasicEAttribute();
    editorConfig_configFileExtensions.setName("configFileExtensions");
    editorConfig_configFileExtensions.setLowerBound(0);
    editorConfig_configFileExtensions.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_configFileExtensions);
    FennecuiPackage.Literals.EDITOR_CONFIG__CONFIG_FILE_EXTENSIONS = editorConfig_configFileExtensions;
    const editorConfig_enabled = new BasicEAttribute();
    editorConfig_enabled.setName("enabled");
    editorConfig_enabled.setLowerBound(0);
    editorConfig_enabled.setUpperBound(1);
    editorConfig_enabled.setDefaultValueLiteral("true");
    editorConfigClass.getEStructuralFeatures().push(editorConfig_enabled);
    FennecuiPackage.Literals.EDITOR_CONFIG__ENABLED = editorConfig_enabled;
    const editorConfig_modelSources = new BasicEReference();
    editorConfig_modelSources.setContainment(true);
    editorConfig_modelSources.setName("modelSources");
    editorConfig_modelSources.setLowerBound(0);
    editorConfig_modelSources.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_modelSources);
    FennecuiPackage.Literals.EDITOR_CONFIG__MODEL_SOURCES = editorConfig_modelSources;
    const editorConfig_modelRepositories = new BasicEReference();
    editorConfig_modelRepositories.setContainment(true);
    editorConfig_modelRepositories.setName("modelRepositories");
    editorConfig_modelRepositories.setLowerBound(0);
    editorConfig_modelRepositories.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_modelRepositories);
    FennecuiPackage.Literals.EDITOR_CONFIG__MODEL_REPOSITORIES = editorConfig_modelRepositories;
    const editorConfig_instanceSources = new BasicEReference();
    editorConfig_instanceSources.setContainment(true);
    editorConfig_instanceSources.setName("instanceSources");
    editorConfig_instanceSources.setLowerBound(0);
    editorConfig_instanceSources.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_instanceSources);
    FennecuiPackage.Literals.EDITOR_CONFIG__INSTANCE_SOURCES = editorConfig_instanceSources;
    const editorConfig_importRules = new BasicEReference();
    editorConfig_importRules.setContainment(true);
    editorConfig_importRules.setName("importRules");
    editorConfig_importRules.setLowerBound(0);
    editorConfig_importRules.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_importRules);
    FennecuiPackage.Literals.EDITOR_CONFIG__IMPORT_RULES = editorConfig_importRules;
    const editorConfig_loadProfiles = new BasicEReference();
    editorConfig_loadProfiles.setContainment(true);
    editorConfig_loadProfiles.setName("loadProfiles");
    editorConfig_loadProfiles.setLowerBound(0);
    editorConfig_loadProfiles.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_loadProfiles);
    FennecuiPackage.Literals.EDITOR_CONFIG__LOAD_PROFILES = editorConfig_loadProfiles;
    const editorConfig_editorBindings = new BasicEReference();
    editorConfig_editorBindings.setContainment(true);
    editorConfig_editorBindings.setName("editorBindings");
    editorConfig_editorBindings.setLowerBound(0);
    editorConfig_editorBindings.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_editorBindings);
    FennecuiPackage.Literals.EDITOR_CONFIG__EDITOR_BINDINGS = editorConfig_editorBindings;
    const editorConfig_iconMappings = new BasicEReference();
    editorConfig_iconMappings.setContainment(true);
    editorConfig_iconMappings.setName("iconMappings");
    editorConfig_iconMappings.setLowerBound(0);
    editorConfig_iconMappings.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_iconMappings);
    FennecuiPackage.Literals.EDITOR_CONFIG__ICON_MAPPINGS = editorConfig_iconMappings;
    const editorConfig_labelRules = new BasicEReference();
    editorConfig_labelRules.setContainment(true);
    editorConfig_labelRules.setName("labelRules");
    editorConfig_labelRules.setLowerBound(0);
    editorConfig_labelRules.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_labelRules);
    FennecuiPackage.Literals.EDITOR_CONFIG__LABEL_RULES = editorConfig_labelRules;
    const editorConfig_highlightRules = new BasicEReference();
    editorConfig_highlightRules.setContainment(true);
    editorConfig_highlightRules.setName("highlightRules");
    editorConfig_highlightRules.setLowerBound(0);
    editorConfig_highlightRules.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_highlightRules);
    FennecuiPackage.Literals.EDITOR_CONFIG__HIGHLIGHT_RULES = editorConfig_highlightRules;
    const editorConfig_decoratorRules = new BasicEReference();
    editorConfig_decoratorRules.setContainment(true);
    editorConfig_decoratorRules.setName("decoratorRules");
    editorConfig_decoratorRules.setLowerBound(0);
    editorConfig_decoratorRules.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_decoratorRules);
    FennecuiPackage.Literals.EDITOR_CONFIG__DECORATOR_RULES = editorConfig_decoratorRules;
    const editorConfig_sortRules = new BasicEReference();
    editorConfig_sortRules.setContainment(true);
    editorConfig_sortRules.setName("sortRules");
    editorConfig_sortRules.setLowerBound(0);
    editorConfig_sortRules.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_sortRules);
    FennecuiPackage.Literals.EDITOR_CONFIG__SORT_RULES = editorConfig_sortRules;
    const editorConfig_featureRules = new BasicEReference();
    editorConfig_featureRules.setContainment(true);
    editorConfig_featureRules.setName("featureRules");
    editorConfig_featureRules.setLowerBound(0);
    editorConfig_featureRules.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_featureRules);
    FennecuiPackage.Literals.EDITOR_CONFIG__FEATURE_RULES = editorConfig_featureRules;
    const editorConfig_quickActions = new BasicEReference();
    editorConfig_quickActions.setContainment(true);
    editorConfig_quickActions.setName("quickActions");
    editorConfig_quickActions.setLowerBound(0);
    editorConfig_quickActions.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_quickActions);
    FennecuiPackage.Literals.EDITOR_CONFIG__QUICK_ACTIONS = editorConfig_quickActions;
    const editorConfig_actions = new BasicEReference();
    editorConfig_actions.setContainment(true);
    editorConfig_actions.setName("actions");
    editorConfig_actions.setLowerBound(0);
    editorConfig_actions.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_actions);
    FennecuiPackage.Literals.EDITOR_CONFIG__ACTIONS = editorConfig_actions;
    const editorConfig_eventMappings = new BasicEReference();
    editorConfig_eventMappings.setContainment(true);
    editorConfig_eventMappings.setName("eventMappings");
    editorConfig_eventMappings.setLowerBound(0);
    editorConfig_eventMappings.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_eventMappings);
    FennecuiPackage.Literals.EDITOR_CONFIG__EVENT_MAPPINGS = editorConfig_eventMappings;
    const editorConfig_referenceSelectionRules = new BasicEReference();
    editorConfig_referenceSelectionRules.setContainment(true);
    editorConfig_referenceSelectionRules.setName("referenceSelectionRules");
    editorConfig_referenceSelectionRules.setLowerBound(0);
    editorConfig_referenceSelectionRules.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_referenceSelectionRules);
    FennecuiPackage.Literals.EDITOR_CONFIG__REFERENCE_SELECTION_RULES = editorConfig_referenceSelectionRules;
    const editorConfig_storageLocationRules = new BasicEReference();
    editorConfig_storageLocationRules.setContainment(true);
    editorConfig_storageLocationRules.setName("storageLocationRules");
    editorConfig_storageLocationRules.setLowerBound(0);
    editorConfig_storageLocationRules.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_storageLocationRules);
    FennecuiPackage.Literals.EDITOR_CONFIG__STORAGE_LOCATION_RULES = editorConfig_storageLocationRules;
    const editorConfig_namespaceMappings = new BasicEReference();
    editorConfig_namespaceMappings.setContainment(true);
    editorConfig_namespaceMappings.setName("namespaceMappings");
    editorConfig_namespaceMappings.setLowerBound(0);
    editorConfig_namespaceMappings.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_namespaceMappings);
    FennecuiPackage.Literals.EDITOR_CONFIG__NAMESPACE_MAPPINGS = editorConfig_namespaceMappings;
    const editorConfig_uiDefaults = new BasicEReference();
    editorConfig_uiDefaults.setContainment(true);
    editorConfig_uiDefaults.setName("uiDefaults");
    editorConfig_uiDefaults.setLowerBound(0);
    editorConfig_uiDefaults.setUpperBound(1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_uiDefaults);
    FennecuiPackage.Literals.EDITOR_CONFIG__UI_DEFAULTS = editorConfig_uiDefaults;
    const editorConfig_layoutConfig = new BasicEReference();
    editorConfig_layoutConfig.setContainment(true);
    editorConfig_layoutConfig.setName("layoutConfig");
    editorConfig_layoutConfig.setLowerBound(0);
    editorConfig_layoutConfig.setUpperBound(1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_layoutConfig);
    FennecuiPackage.Literals.EDITOR_CONFIG__LAYOUT_CONFIG = editorConfig_layoutConfig;
    const editorConfig_treeViews = new BasicEReference();
    editorConfig_treeViews.setContainment(true);
    editorConfig_treeViews.setName("treeViews");
    editorConfig_treeViews.setLowerBound(0);
    editorConfig_treeViews.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_treeViews);
    FennecuiPackage.Literals.EDITOR_CONFIG__TREE_VIEWS = editorConfig_treeViews;
    const editorConfig_activeViewId = new BasicEAttribute();
    editorConfig_activeViewId.setName("activeViewId");
    editorConfig_activeViewId.setLowerBound(0);
    editorConfig_activeViewId.setUpperBound(1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_activeViewId);
    FennecuiPackage.Literals.EDITOR_CONFIG__ACTIVE_VIEW_ID = editorConfig_activeViewId;
    const editorConfig_packageResolverChain = new BasicEReference();
    editorConfig_packageResolverChain.setContainment(true);
    editorConfig_packageResolverChain.setName("packageResolverChain");
    editorConfig_packageResolverChain.setLowerBound(0);
    editorConfig_packageResolverChain.setUpperBound(1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_packageResolverChain);
    FennecuiPackage.Literals.EDITOR_CONFIG__PACKAGE_RESOLVER_CHAIN = editorConfig_packageResolverChain;
    const editorConfig_atlasConnections = new BasicEReference();
    editorConfig_atlasConnections.setContainment(true);
    editorConfig_atlasConnections.setName("atlasConnections");
    editorConfig_atlasConnections.setLowerBound(0);
    editorConfig_atlasConnections.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_atlasConnections);
    FennecuiPackage.Literals.EDITOR_CONFIG__ATLAS_CONNECTIONS = editorConfig_atlasConnections;
    const editorConfig_customIconLibraries = new BasicEReference();
    editorConfig_customIconLibraries.setContainment(true);
    editorConfig_customIconLibraries.setName("customIconLibraries");
    editorConfig_customIconLibraries.setLowerBound(0);
    editorConfig_customIconLibraries.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_customIconLibraries);
    FennecuiPackage.Literals.EDITOR_CONFIG__CUSTOM_ICON_LIBRARIES = editorConfig_customIconLibraries;
    const editorConfig_fieldRules = new BasicEReference();
    editorConfig_fieldRules.setContainment(true);
    editorConfig_fieldRules.setName("fieldRules");
    editorConfig_fieldRules.setLowerBound(0);
    editorConfig_fieldRules.setUpperBound(-1);
    editorConfigClass.getEStructuralFeatures().push(editorConfig_fieldRules);
    FennecuiPackage.Literals.EDITOR_CONFIG__FIELD_RULES = editorConfig_fieldRules;
    const cwmWorkspaceConfigClass = new BasicEClass();
    cwmWorkspaceConfigClass.setName("CwmWorkspaceConfig");
    cwmWorkspaceConfigClass.setAbstract(false);
    cwmWorkspaceConfigClass.setInterface(false);
    this.getEClassifiers().push(cwmWorkspaceConfigClass);
    cwmWorkspaceConfigClass.setEPackage(this);
    FennecuiPackage.Literals.CWM_WORKSPACE_CONFIG = cwmWorkspaceConfigClass;
    const cwmWorkspaceConfig_aspects = new BasicEAttribute();
    cwmWorkspaceConfig_aspects.setName("aspects");
    cwmWorkspaceConfig_aspects.setLowerBound(0);
    cwmWorkspaceConfig_aspects.setUpperBound(-1);
    cwmWorkspaceConfigClass.getEStructuralFeatures().push(cwmWorkspaceConfig_aspects);
    FennecuiPackage.Literals.CWM_WORKSPACE_CONFIG__ASPECTS = cwmWorkspaceConfig_aspects;
    const fieldRuleClass = new BasicEClass();
    fieldRuleClass.setName("FieldRule");
    fieldRuleClass.setAbstract(false);
    fieldRuleClass.setInterface(false);
    this.getEClassifiers().push(fieldRuleClass);
    fieldRuleClass.setEPackage(this);
    FennecuiPackage.Literals.FIELD_RULE = fieldRuleClass;
    const fieldRule_classNsUri = new BasicEAttribute();
    fieldRule_classNsUri.setName("classNsUri");
    fieldRule_classNsUri.setLowerBound(0);
    fieldRule_classNsUri.setUpperBound(1);
    fieldRuleClass.getEStructuralFeatures().push(fieldRule_classNsUri);
    FennecuiPackage.Literals.FIELD_RULE__CLASS_NS_URI = fieldRule_classNsUri;
    const fieldRule_className = new BasicEAttribute();
    fieldRule_className.setName("className");
    fieldRule_className.setLowerBound(0);
    fieldRule_className.setUpperBound(1);
    fieldRuleClass.getEStructuralFeatures().push(fieldRule_className);
    FennecuiPackage.Literals.FIELD_RULE__CLASS_NAME = fieldRule_className;
    const fieldRule_attributeName = new BasicEAttribute();
    fieldRule_attributeName.setName("attributeName");
    fieldRule_attributeName.setLowerBound(0);
    fieldRule_attributeName.setUpperBound(1);
    fieldRuleClass.getEStructuralFeatures().push(fieldRule_attributeName);
    FennecuiPackage.Literals.FIELD_RULE__ATTRIBUTE_NAME = fieldRule_attributeName;
    const fieldRule_includeSubclasses = new BasicEAttribute();
    fieldRule_includeSubclasses.setName("includeSubclasses");
    fieldRule_includeSubclasses.setLowerBound(0);
    fieldRule_includeSubclasses.setUpperBound(1);
    fieldRuleClass.getEStructuralFeatures().push(fieldRule_includeSubclasses);
    FennecuiPackage.Literals.FIELD_RULE__INCLUDE_SUBCLASSES = fieldRule_includeSubclasses;
    const fieldRule_suggestions = new BasicEAttribute();
    fieldRule_suggestions.setName("suggestions");
    fieldRule_suggestions.setLowerBound(0);
    fieldRule_suggestions.setUpperBound(-1);
    fieldRuleClass.getEStructuralFeatures().push(fieldRule_suggestions);
    FennecuiPackage.Literals.FIELD_RULE__SUGGESTIONS = fieldRule_suggestions;
    const fieldRule_uiDefault = new BasicEAttribute();
    fieldRule_uiDefault.setName("uiDefault");
    fieldRule_uiDefault.setLowerBound(0);
    fieldRule_uiDefault.setUpperBound(1);
    fieldRuleClass.getEStructuralFeatures().push(fieldRule_uiDefault);
    FennecuiPackage.Literals.FIELD_RULE__UI_DEFAULT = fieldRule_uiDefault;
    const fieldRule_backendDefault = new BasicEAttribute();
    fieldRule_backendDefault.setName("backendDefault");
    fieldRule_backendDefault.setLowerBound(0);
    fieldRule_backendDefault.setUpperBound(1);
    fieldRuleClass.getEStructuralFeatures().push(fieldRule_backendDefault);
    FennecuiPackage.Literals.FIELD_RULE__BACKEND_DEFAULT = fieldRule_backendDefault;
    const fieldRule_hidden = new BasicEAttribute();
    fieldRule_hidden.setName("hidden");
    fieldRule_hidden.setLowerBound(0);
    fieldRule_hidden.setUpperBound(1);
    fieldRuleClass.getEStructuralFeatures().push(fieldRule_hidden);
    FennecuiPackage.Literals.FIELD_RULE__HIDDEN = fieldRule_hidden;
    const fieldRule_head = new BasicEAttribute();
    fieldRule_head.setName("head");
    fieldRule_head.setLowerBound(0);
    fieldRule_head.setUpperBound(1);
    fieldRuleClass.getEStructuralFeatures().push(fieldRule_head);
    FennecuiPackage.Literals.FIELD_RULE__HEAD = fieldRule_head;
    const fieldRule_instanceSource = new BasicEReference();
    fieldRule_instanceSource.setContainment(false);
    fieldRule_instanceSource.setName("instanceSource");
    fieldRule_instanceSource.setLowerBound(0);
    fieldRule_instanceSource.setUpperBound(1);
    fieldRuleClass.getEStructuralFeatures().push(fieldRule_instanceSource);
    FennecuiPackage.Literals.FIELD_RULE__INSTANCE_SOURCE = fieldRule_instanceSource;
    const modelSourceClass = new BasicEClass();
    modelSourceClass.setName("ModelSource");
    modelSourceClass.setAbstract(false);
    modelSourceClass.setInterface(false);
    this.getEClassifiers().push(modelSourceClass);
    modelSourceClass.setEPackage(this);
    FennecuiPackage.Literals.MODEL_SOURCE = modelSourceClass;
    const modelSource_id = new BasicEAttribute();
    modelSource_id.setName("id");
    modelSource_id.setLowerBound(0);
    modelSource_id.setUpperBound(1);
    modelSourceClass.getEStructuralFeatures().push(modelSource_id);
    FennecuiPackage.Literals.MODEL_SOURCE__ID = modelSource_id;
    const modelSource_name = new BasicEAttribute();
    modelSource_name.setName("name");
    modelSource_name.setLowerBound(0);
    modelSource_name.setUpperBound(1);
    modelSourceClass.getEStructuralFeatures().push(modelSource_name);
    FennecuiPackage.Literals.MODEL_SOURCE__NAME = modelSource_name;
    const modelSource_kind = new BasicEAttribute();
    modelSource_kind.setName("kind");
    modelSource_kind.setLowerBound(0);
    modelSource_kind.setUpperBound(1);
    modelSourceClass.getEStructuralFeatures().push(modelSource_kind);
    FennecuiPackage.Literals.MODEL_SOURCE__KIND = modelSource_kind;
    const modelSource_location = new BasicEAttribute();
    modelSource_location.setName("location");
    modelSource_location.setLowerBound(0);
    modelSource_location.setUpperBound(1);
    modelSourceClass.getEStructuralFeatures().push(modelSource_location);
    FennecuiPackage.Literals.MODEL_SOURCE__LOCATION = modelSource_location;
    const modelSource_resolution = new BasicEAttribute();
    modelSource_resolution.setName("resolution");
    modelSource_resolution.setLowerBound(0);
    modelSource_resolution.setUpperBound(1);
    modelSource_resolution.setDefaultValueLiteral("RELATIVE_TO_CONFIG");
    modelSourceClass.getEStructuralFeatures().push(modelSource_resolution);
    FennecuiPackage.Literals.MODEL_SOURCE__RESOLUTION = modelSource_resolution;
    const modelSource_registerPackages = new BasicEAttribute();
    modelSource_registerPackages.setName("registerPackages");
    modelSource_registerPackages.setLowerBound(0);
    modelSource_registerPackages.setUpperBound(1);
    modelSource_registerPackages.setDefaultValueLiteral("true");
    modelSourceClass.getEStructuralFeatures().push(modelSource_registerPackages);
    FennecuiPackage.Literals.MODEL_SOURCE__REGISTER_PACKAGES = modelSource_registerPackages;
    const modelSource_enabled = new BasicEAttribute();
    modelSource_enabled.setName("enabled");
    modelSource_enabled.setLowerBound(0);
    modelSource_enabled.setUpperBound(1);
    modelSource_enabled.setDefaultValueLiteral("true");
    modelSourceClass.getEStructuralFeatures().push(modelSource_enabled);
    FennecuiPackage.Literals.MODEL_SOURCE__ENABLED = modelSource_enabled;
    const instanceSourceClass = new BasicEClass();
    instanceSourceClass.setName("InstanceSource");
    instanceSourceClass.setAbstract(false);
    instanceSourceClass.setInterface(false);
    this.getEClassifiers().push(instanceSourceClass);
    instanceSourceClass.setEPackage(this);
    FennecuiPackage.Literals.INSTANCE_SOURCE = instanceSourceClass;
    const instanceSource_id = new BasicEAttribute();
    instanceSource_id.setName("id");
    instanceSource_id.setLowerBound(0);
    instanceSource_id.setUpperBound(1);
    instanceSourceClass.getEStructuralFeatures().push(instanceSource_id);
    FennecuiPackage.Literals.INSTANCE_SOURCE__ID = instanceSource_id;
    const instanceSource_name = new BasicEAttribute();
    instanceSource_name.setName("name");
    instanceSource_name.setLowerBound(0);
    instanceSource_name.setUpperBound(1);
    instanceSourceClass.getEStructuralFeatures().push(instanceSource_name);
    FennecuiPackage.Literals.INSTANCE_SOURCE__NAME = instanceSource_name;
    const instanceSource_location = new BasicEAttribute();
    instanceSource_location.setName("location");
    instanceSource_location.setLowerBound(0);
    instanceSource_location.setUpperBound(1);
    instanceSourceClass.getEStructuralFeatures().push(instanceSource_location);
    FennecuiPackage.Literals.INSTANCE_SOURCE__LOCATION = instanceSource_location;
    const instanceSource_resolution = new BasicEAttribute();
    instanceSource_resolution.setName("resolution");
    instanceSource_resolution.setLowerBound(0);
    instanceSource_resolution.setUpperBound(1);
    instanceSource_resolution.setDefaultValueLiteral("RELATIVE_TO_CONFIG");
    instanceSourceClass.getEStructuralFeatures().push(instanceSource_resolution);
    FennecuiPackage.Literals.INSTANCE_SOURCE__RESOLUTION = instanceSource_resolution;
    const instanceSource_enabled = new BasicEAttribute();
    instanceSource_enabled.setName("enabled");
    instanceSource_enabled.setLowerBound(0);
    instanceSource_enabled.setUpperBound(1);
    instanceSource_enabled.setDefaultValueLiteral("true");
    instanceSourceClass.getEStructuralFeatures().push(instanceSource_enabled);
    FennecuiPackage.Literals.INSTANCE_SOURCE__ENABLED = instanceSource_enabled;
    const modelRepositoryClass = new BasicEClass();
    modelRepositoryClass.setName("ModelRepository");
    modelRepositoryClass.setAbstract(false);
    modelRepositoryClass.setInterface(false);
    this.getEClassifiers().push(modelRepositoryClass);
    modelRepositoryClass.setEPackage(this);
    FennecuiPackage.Literals.MODEL_REPOSITORY = modelRepositoryClass;
    const modelRepository_id = new BasicEAttribute();
    modelRepository_id.setName("id");
    modelRepository_id.setLowerBound(0);
    modelRepository_id.setUpperBound(1);
    modelRepositoryClass.getEStructuralFeatures().push(modelRepository_id);
    FennecuiPackage.Literals.MODEL_REPOSITORY__ID = modelRepository_id;
    const modelRepository_name = new BasicEAttribute();
    modelRepository_name.setName("name");
    modelRepository_name.setLowerBound(0);
    modelRepository_name.setUpperBound(1);
    modelRepositoryClass.getEStructuralFeatures().push(modelRepository_name);
    FennecuiPackage.Literals.MODEL_REPOSITORY__NAME = modelRepository_name;
    const modelRepository_baseLocation = new BasicEAttribute();
    modelRepository_baseLocation.setName("baseLocation");
    modelRepository_baseLocation.setLowerBound(0);
    modelRepository_baseLocation.setUpperBound(1);
    modelRepositoryClass.getEStructuralFeatures().push(modelRepository_baseLocation);
    FennecuiPackage.Literals.MODEL_REPOSITORY__BASE_LOCATION = modelRepository_baseLocation;
    const modelRepository_resolution = new BasicEAttribute();
    modelRepository_resolution.setName("resolution");
    modelRepository_resolution.setLowerBound(0);
    modelRepository_resolution.setUpperBound(1);
    modelRepository_resolution.setDefaultValueLiteral("RELATIVE_TO_CONFIG");
    modelRepositoryClass.getEStructuralFeatures().push(modelRepository_resolution);
    FennecuiPackage.Literals.MODEL_REPOSITORY__RESOLUTION = modelRepository_resolution;
    const modelRepository_recursive = new BasicEAttribute();
    modelRepository_recursive.setName("recursive");
    modelRepository_recursive.setLowerBound(0);
    modelRepository_recursive.setUpperBound(1);
    modelRepository_recursive.setDefaultValueLiteral("true");
    modelRepositoryClass.getEStructuralFeatures().push(modelRepository_recursive);
    FennecuiPackage.Literals.MODEL_REPOSITORY__RECURSIVE = modelRepository_recursive;
    const modelRepository_enabled = new BasicEAttribute();
    modelRepository_enabled.setName("enabled");
    modelRepository_enabled.setLowerBound(0);
    modelRepository_enabled.setUpperBound(1);
    modelRepository_enabled.setDefaultValueLiteral("true");
    modelRepositoryClass.getEStructuralFeatures().push(modelRepository_enabled);
    FennecuiPackage.Literals.MODEL_REPOSITORY__ENABLED = modelRepository_enabled;
    const modelRepository_patterns = new BasicEReference();
    modelRepository_patterns.setContainment(true);
    modelRepository_patterns.setName("patterns");
    modelRepository_patterns.setLowerBound(1);
    modelRepository_patterns.setUpperBound(-1);
    modelRepositoryClass.getEStructuralFeatures().push(modelRepository_patterns);
    FennecuiPackage.Literals.MODEL_REPOSITORY__PATTERNS = modelRepository_patterns;
    const modelRepository_loadProfile = new BasicEReference();
    modelRepository_loadProfile.setContainment(false);
    modelRepository_loadProfile.setName("loadProfile");
    modelRepository_loadProfile.setLowerBound(0);
    modelRepository_loadProfile.setUpperBound(1);
    modelRepositoryClass.getEStructuralFeatures().push(modelRepository_loadProfile);
    FennecuiPackage.Literals.MODEL_REPOSITORY__LOAD_PROFILE = modelRepository_loadProfile;
    const importRuleClass = new BasicEClass();
    importRuleClass.setName("ImportRule");
    importRuleClass.setAbstract(false);
    importRuleClass.setInterface(false);
    this.getEClassifiers().push(importRuleClass);
    importRuleClass.setEPackage(this);
    FennecuiPackage.Literals.IMPORT_RULE = importRuleClass;
    const importRule_id = new BasicEAttribute();
    importRule_id.setName("id");
    importRule_id.setLowerBound(0);
    importRule_id.setUpperBound(1);
    importRuleClass.getEStructuralFeatures().push(importRule_id);
    FennecuiPackage.Literals.IMPORT_RULE__ID = importRule_id;
    const importRule_name = new BasicEAttribute();
    importRule_name.setName("name");
    importRule_name.setLowerBound(0);
    importRule_name.setUpperBound(1);
    importRuleClass.getEStructuralFeatures().push(importRule_name);
    FennecuiPackage.Literals.IMPORT_RULE__NAME = importRule_name;
    const importRule_baseFolder = new BasicEAttribute();
    importRule_baseFolder.setName("baseFolder");
    importRule_baseFolder.setLowerBound(0);
    importRule_baseFolder.setUpperBound(1);
    importRuleClass.getEStructuralFeatures().push(importRule_baseFolder);
    FennecuiPackage.Literals.IMPORT_RULE__BASE_FOLDER = importRule_baseFolder;
    const importRule_recursive = new BasicEAttribute();
    importRule_recursive.setName("recursive");
    importRule_recursive.setLowerBound(0);
    importRule_recursive.setUpperBound(1);
    importRule_recursive.setDefaultValueLiteral("true");
    importRuleClass.getEStructuralFeatures().push(importRule_recursive);
    FennecuiPackage.Literals.IMPORT_RULE__RECURSIVE = importRule_recursive;
    const importRule_order = new BasicEAttribute();
    importRule_order.setName("order");
    importRule_order.setLowerBound(0);
    importRule_order.setUpperBound(1);
    importRule_order.setDefaultValueLiteral("0");
    importRuleClass.getEStructuralFeatures().push(importRule_order);
    FennecuiPackage.Literals.IMPORT_RULE__ORDER = importRule_order;
    const importRule_enabled = new BasicEAttribute();
    importRule_enabled.setName("enabled");
    importRule_enabled.setLowerBound(0);
    importRule_enabled.setUpperBound(1);
    importRule_enabled.setDefaultValueLiteral("true");
    importRuleClass.getEStructuralFeatures().push(importRule_enabled);
    FennecuiPackage.Literals.IMPORT_RULE__ENABLED = importRule_enabled;
    const importRule_patterns = new BasicEReference();
    importRule_patterns.setContainment(true);
    importRule_patterns.setName("patterns");
    importRule_patterns.setLowerBound(1);
    importRule_patterns.setUpperBound(-1);
    importRuleClass.getEStructuralFeatures().push(importRule_patterns);
    FennecuiPackage.Literals.IMPORT_RULE__PATTERNS = importRule_patterns;
    const importRule_loadProfile = new BasicEReference();
    importRule_loadProfile.setContainment(false);
    importRule_loadProfile.setName("loadProfile");
    importRule_loadProfile.setLowerBound(0);
    importRule_loadProfile.setUpperBound(1);
    importRuleClass.getEStructuralFeatures().push(importRule_loadProfile);
    FennecuiPackage.Literals.IMPORT_RULE__LOAD_PROFILE = importRule_loadProfile;
    const filePatternClass = new BasicEClass();
    filePatternClass.setName("FilePattern");
    filePatternClass.setAbstract(false);
    filePatternClass.setInterface(false);
    this.getEClassifiers().push(filePatternClass);
    filePatternClass.setEPackage(this);
    FennecuiPackage.Literals.FILE_PATTERN = filePatternClass;
    const filePattern_kind = new BasicEAttribute();
    filePattern_kind.setName("kind");
    filePattern_kind.setLowerBound(0);
    filePattern_kind.setUpperBound(1);
    filePattern_kind.setDefaultValueLiteral("GLOB");
    filePatternClass.getEStructuralFeatures().push(filePattern_kind);
    FennecuiPackage.Literals.FILE_PATTERN__KIND = filePattern_kind;
    const filePattern_expression = new BasicEAttribute();
    filePattern_expression.setName("expression");
    filePattern_expression.setLowerBound(0);
    filePattern_expression.setUpperBound(1);
    filePatternClass.getEStructuralFeatures().push(filePattern_expression);
    FennecuiPackage.Literals.FILE_PATTERN__EXPRESSION = filePattern_expression;
    const filePattern_exclude = new BasicEAttribute();
    filePattern_exclude.setName("exclude");
    filePattern_exclude.setLowerBound(0);
    filePattern_exclude.setUpperBound(1);
    filePattern_exclude.setDefaultValueLiteral("false");
    filePatternClass.getEStructuralFeatures().push(filePattern_exclude);
    FennecuiPackage.Literals.FILE_PATTERN__EXCLUDE = filePattern_exclude;
    const loadProfileClass = new BasicEClass();
    loadProfileClass.setName("LoadProfile");
    loadProfileClass.setAbstract(false);
    loadProfileClass.setInterface(false);
    this.getEClassifiers().push(loadProfileClass);
    loadProfileClass.setEPackage(this);
    FennecuiPackage.Literals.LOAD_PROFILE = loadProfileClass;
    const loadProfile_id = new BasicEAttribute();
    loadProfile_id.setName("id");
    loadProfile_id.setLowerBound(0);
    loadProfile_id.setUpperBound(1);
    loadProfileClass.getEStructuralFeatures().push(loadProfile_id);
    FennecuiPackage.Literals.LOAD_PROFILE__ID = loadProfile_id;
    const loadProfile_name = new BasicEAttribute();
    loadProfile_name.setName("name");
    loadProfile_name.setLowerBound(0);
    loadProfile_name.setUpperBound(1);
    loadProfileClass.getEStructuralFeatures().push(loadProfile_name);
    FennecuiPackage.Literals.LOAD_PROFILE__NAME = loadProfile_name;
    const loadProfile_resolveProxies = new BasicEAttribute();
    loadProfile_resolveProxies.setName("resolveProxies");
    loadProfile_resolveProxies.setLowerBound(0);
    loadProfile_resolveProxies.setUpperBound(1);
    loadProfile_resolveProxies.setDefaultValueLiteral("true");
    loadProfileClass.getEStructuralFeatures().push(loadProfile_resolveProxies);
    FennecuiPackage.Literals.LOAD_PROFILE__RESOLVE_PROXIES = loadProfile_resolveProxies;
    const loadProfile_demandLoad = new BasicEAttribute();
    loadProfile_demandLoad.setName("demandLoad");
    loadProfile_demandLoad.setLowerBound(0);
    loadProfile_demandLoad.setUpperBound(1);
    loadProfile_demandLoad.setDefaultValueLiteral("true");
    loadProfileClass.getEStructuralFeatures().push(loadProfile_demandLoad);
    FennecuiPackage.Literals.LOAD_PROFILE__DEMAND_LOAD = loadProfile_demandLoad;
    const loadProfile_encoding = new BasicEAttribute();
    loadProfile_encoding.setName("encoding");
    loadProfile_encoding.setLowerBound(0);
    loadProfile_encoding.setUpperBound(1);
    loadProfile_encoding.setDefaultValueLiteral("UTF-8");
    loadProfileClass.getEStructuralFeatures().push(loadProfile_encoding);
    FennecuiPackage.Literals.LOAD_PROFILE__ENCODING = loadProfile_encoding;
    const loadProfile_options = new BasicEReference();
    loadProfile_options.setContainment(true);
    loadProfile_options.setName("options");
    loadProfile_options.setLowerBound(0);
    loadProfile_options.setUpperBound(-1);
    loadProfileClass.getEStructuralFeatures().push(loadProfile_options);
    FennecuiPackage.Literals.LOAD_PROFILE__OPTIONS = loadProfile_options;
    const keyValueClass = new BasicEClass();
    keyValueClass.setName("KeyValue");
    keyValueClass.setAbstract(false);
    keyValueClass.setInterface(false);
    this.getEClassifiers().push(keyValueClass);
    keyValueClass.setEPackage(this);
    FennecuiPackage.Literals.KEY_VALUE = keyValueClass;
    const keyValue_key = new BasicEAttribute();
    keyValue_key.setName("key");
    keyValue_key.setLowerBound(0);
    keyValue_key.setUpperBound(1);
    keyValueClass.getEStructuralFeatures().push(keyValue_key);
    FennecuiPackage.Literals.KEY_VALUE__KEY = keyValue_key;
    const keyValue_value = new BasicEAttribute();
    keyValue_value.setName("value");
    keyValue_value.setLowerBound(0);
    keyValue_value.setUpperBound(1);
    keyValueClass.getEStructuralFeatures().push(keyValue_value);
    FennecuiPackage.Literals.KEY_VALUE__VALUE = keyValue_value;
    const editorBindingClass = new BasicEClass();
    editorBindingClass.setName("EditorBinding");
    editorBindingClass.setAbstract(false);
    editorBindingClass.setInterface(false);
    this.getEClassifiers().push(editorBindingClass);
    editorBindingClass.setEPackage(this);
    FennecuiPackage.Literals.EDITOR_BINDING = editorBindingClass;
    const editorBinding_pattern = new BasicEAttribute();
    editorBinding_pattern.setName("pattern");
    editorBinding_pattern.setLowerBound(0);
    editorBinding_pattern.setUpperBound(1);
    editorBindingClass.getEStructuralFeatures().push(editorBinding_pattern);
    FennecuiPackage.Literals.EDITOR_BINDING__PATTERN = editorBinding_pattern;
    const editorBinding_nsURI = new BasicEAttribute();
    editorBinding_nsURI.setName("nsURI");
    editorBinding_nsURI.setLowerBound(0);
    editorBinding_nsURI.setUpperBound(1);
    editorBindingClass.getEStructuralFeatures().push(editorBinding_nsURI);
    FennecuiPackage.Literals.EDITOR_BINDING__NS_U_R_I = editorBinding_nsURI;
    const editorBinding_editorId = new BasicEAttribute();
    editorBinding_editorId.setName("editorId");
    editorBinding_editorId.setLowerBound(1);
    editorBinding_editorId.setUpperBound(1);
    editorBindingClass.getEStructuralFeatures().push(editorBinding_editorId);
    FennecuiPackage.Literals.EDITOR_BINDING__EDITOR_ID = editorBinding_editorId;
    const editorBinding_enabled = new BasicEAttribute();
    editorBinding_enabled.setName("enabled");
    editorBinding_enabled.setLowerBound(0);
    editorBinding_enabled.setUpperBound(1);
    editorBinding_enabled.setDefaultValueLiteral("true");
    editorBindingClass.getEStructuralFeatures().push(editorBinding_enabled);
    FennecuiPackage.Literals.EDITOR_BINDING__ENABLED = editorBinding_enabled;
    const iconMappingClass = new BasicEClass();
    iconMappingClass.setName("IconMapping");
    iconMappingClass.setAbstract(false);
    iconMappingClass.setInterface(false);
    this.getEClassifiers().push(iconMappingClass);
    iconMappingClass.setEPackage(this);
    FennecuiPackage.Literals.ICON_MAPPING = iconMappingClass;
    const iconMapping_targetTypeUri = new BasicEAttribute();
    iconMapping_targetTypeUri.setName("targetTypeUri");
    iconMapping_targetTypeUri.setLowerBound(0);
    iconMapping_targetTypeUri.setUpperBound(1);
    iconMappingClass.getEStructuralFeatures().push(iconMapping_targetTypeUri);
    FennecuiPackage.Literals.ICON_MAPPING__TARGET_TYPE_URI = iconMapping_targetTypeUri;
    const iconMapping_scope = new BasicEAttribute();
    iconMapping_scope.setName("scope");
    iconMapping_scope.setLowerBound(0);
    iconMapping_scope.setUpperBound(1);
    iconMapping_scope.setDefaultValueLiteral("TYPE_ONLY");
    iconMappingClass.getEStructuralFeatures().push(iconMapping_scope);
    FennecuiPackage.Literals.ICON_MAPPING__SCOPE = iconMapping_scope;
    const iconMapping_priority = new BasicEAttribute();
    iconMapping_priority.setName("priority");
    iconMapping_priority.setLowerBound(0);
    iconMapping_priority.setUpperBound(1);
    iconMapping_priority.setDefaultValueLiteral("0");
    iconMappingClass.getEStructuralFeatures().push(iconMapping_priority);
    FennecuiPackage.Literals.ICON_MAPPING__PRIORITY = iconMapping_priority;
    const iconMapping_icon = new BasicEReference();
    iconMapping_icon.setContainment(true);
    iconMapping_icon.setName("icon");
    iconMapping_icon.setLowerBound(1);
    iconMapping_icon.setUpperBound(1);
    iconMappingClass.getEStructuralFeatures().push(iconMapping_icon);
    FennecuiPackage.Literals.ICON_MAPPING__ICON = iconMapping_icon;
    const iconSpecClass = new BasicEClass();
    iconSpecClass.setName("IconSpec");
    iconSpecClass.setAbstract(true);
    iconSpecClass.setInterface(false);
    this.getEClassifiers().push(iconSpecClass);
    iconSpecClass.setEPackage(this);
    FennecuiPackage.Literals.ICON_SPEC = iconSpecClass;
    const utf8IconClass = new BasicEClass();
    utf8IconClass.setName("Utf8Icon");
    utf8IconClass.setAbstract(false);
    utf8IconClass.setInterface(false);
    this.getEClassifiers().push(utf8IconClass);
    utf8IconClass.setEPackage(this);
    FennecuiPackage.Literals.UTF8_ICON = utf8IconClass;
    const utf8Icon_glyph = new BasicEAttribute();
    utf8Icon_glyph.setName("glyph");
    utf8Icon_glyph.setLowerBound(0);
    utf8Icon_glyph.setUpperBound(1);
    utf8IconClass.getEStructuralFeatures().push(utf8Icon_glyph);
    FennecuiPackage.Literals.UTF8_ICON__GLYPH = utf8Icon_glyph;
    const libraryIconClass = new BasicEClass();
    libraryIconClass.setName("LibraryIcon");
    libraryIconClass.setAbstract(false);
    libraryIconClass.setInterface(false);
    this.getEClassifiers().push(libraryIconClass);
    libraryIconClass.setEPackage(this);
    FennecuiPackage.Literals.LIBRARY_ICON = libraryIconClass;
    const libraryIcon_library = new BasicEAttribute();
    libraryIcon_library.setName("library");
    libraryIcon_library.setLowerBound(0);
    libraryIcon_library.setUpperBound(1);
    libraryIconClass.getEStructuralFeatures().push(libraryIcon_library);
    FennecuiPackage.Literals.LIBRARY_ICON__LIBRARY = libraryIcon_library;
    const libraryIcon_name = new BasicEAttribute();
    libraryIcon_name.setName("name");
    libraryIcon_name.setLowerBound(0);
    libraryIcon_name.setUpperBound(1);
    libraryIconClass.getEStructuralFeatures().push(libraryIcon_name);
    FennecuiPackage.Literals.LIBRARY_ICON__NAME = libraryIcon_name;
    const libraryIcon_variant = new BasicEAttribute();
    libraryIcon_variant.setName("variant");
    libraryIcon_variant.setLowerBound(0);
    libraryIcon_variant.setUpperBound(1);
    libraryIconClass.getEStructuralFeatures().push(libraryIcon_variant);
    FennecuiPackage.Literals.LIBRARY_ICON__VARIANT = libraryIcon_variant;
    const labelRuleClass = new BasicEClass();
    labelRuleClass.setName("LabelRule");
    labelRuleClass.setAbstract(false);
    labelRuleClass.setInterface(false);
    this.getEClassifiers().push(labelRuleClass);
    labelRuleClass.setEPackage(this);
    FennecuiPackage.Literals.LABEL_RULE = labelRuleClass;
    const labelRule_targetTypeUri = new BasicEAttribute();
    labelRule_targetTypeUri.setName("targetTypeUri");
    labelRule_targetTypeUri.setLowerBound(0);
    labelRule_targetTypeUri.setUpperBound(1);
    labelRuleClass.getEStructuralFeatures().push(labelRule_targetTypeUri);
    FennecuiPackage.Literals.LABEL_RULE__TARGET_TYPE_URI = labelRule_targetTypeUri;
    const labelRule_scope = new BasicEAttribute();
    labelRule_scope.setName("scope");
    labelRule_scope.setLowerBound(0);
    labelRule_scope.setUpperBound(1);
    labelRule_scope.setDefaultValueLiteral("TYPE_ONLY");
    labelRuleClass.getEStructuralFeatures().push(labelRule_scope);
    FennecuiPackage.Literals.LABEL_RULE__SCOPE = labelRule_scope;
    const labelRule_mode = new BasicEAttribute();
    labelRule_mode.setName("mode");
    labelRule_mode.setLowerBound(0);
    labelRule_mode.setUpperBound(1);
    labelRule_mode.setDefaultValueLiteral("NAME");
    labelRuleClass.getEStructuralFeatures().push(labelRule_mode);
    FennecuiPackage.Literals.LABEL_RULE__MODE = labelRule_mode;
    const labelRule_priority = new BasicEAttribute();
    labelRule_priority.setName("priority");
    labelRule_priority.setLowerBound(0);
    labelRule_priority.setUpperBound(1);
    labelRule_priority.setDefaultValueLiteral("0");
    labelRuleClass.getEStructuralFeatures().push(labelRule_priority);
    FennecuiPackage.Literals.LABEL_RULE__PRIORITY = labelRule_priority;
    const labelRule_fallbackMode = new BasicEAttribute();
    labelRule_fallbackMode.setName("fallbackMode");
    labelRule_fallbackMode.setLowerBound(0);
    labelRule_fallbackMode.setUpperBound(1);
    labelRule_fallbackMode.setDefaultValueLiteral("NAME");
    labelRuleClass.getEStructuralFeatures().push(labelRule_fallbackMode);
    FennecuiPackage.Literals.LABEL_RULE__FALLBACK_MODE = labelRule_fallbackMode;
    const labelRule_template = new BasicEReference();
    labelRule_template.setContainment(true);
    labelRule_template.setName("template");
    labelRule_template.setLowerBound(0);
    labelRule_template.setUpperBound(1);
    labelRuleClass.getEStructuralFeatures().push(labelRule_template);
    FennecuiPackage.Literals.LABEL_RULE__TEMPLATE = labelRule_template;
    const labelRule_oclExpression = new BasicEAttribute();
    labelRule_oclExpression.setName("oclExpression");
    labelRule_oclExpression.setLowerBound(0);
    labelRule_oclExpression.setUpperBound(1);
    labelRuleClass.getEStructuralFeatures().push(labelRule_oclExpression);
    FennecuiPackage.Literals.LABEL_RULE__OCL_EXPRESSION = labelRule_oclExpression;
    const labelTemplateClass = new BasicEClass();
    labelTemplateClass.setName("LabelTemplate");
    labelTemplateClass.setAbstract(false);
    labelTemplateClass.setInterface(false);
    this.getEClassifiers().push(labelTemplateClass);
    labelTemplateClass.setEPackage(this);
    FennecuiPackage.Literals.LABEL_TEMPLATE = labelTemplateClass;
    const labelTemplate_pattern = new BasicEAttribute();
    labelTemplate_pattern.setName("pattern");
    labelTemplate_pattern.setLowerBound(0);
    labelTemplate_pattern.setUpperBound(1);
    labelTemplateClass.getEStructuralFeatures().push(labelTemplate_pattern);
    FennecuiPackage.Literals.LABEL_TEMPLATE__PATTERN = labelTemplate_pattern;
    const labelTemplate_bindings = new BasicEReference();
    labelTemplate_bindings.setContainment(true);
    labelTemplate_bindings.setName("bindings");
    labelTemplate_bindings.setLowerBound(0);
    labelTemplate_bindings.setUpperBound(-1);
    labelTemplateClass.getEStructuralFeatures().push(labelTemplate_bindings);
    FennecuiPackage.Literals.LABEL_TEMPLATE__BINDINGS = labelTemplate_bindings;
    const attributeBindingClass = new BasicEClass();
    attributeBindingClass.setName("AttributeBinding");
    attributeBindingClass.setAbstract(false);
    attributeBindingClass.setInterface(false);
    this.getEClassifiers().push(attributeBindingClass);
    attributeBindingClass.setEPackage(this);
    FennecuiPackage.Literals.ATTRIBUTE_BINDING = attributeBindingClass;
    const attributeBinding_placeholder = new BasicEAttribute();
    attributeBinding_placeholder.setName("placeholder");
    attributeBinding_placeholder.setLowerBound(0);
    attributeBinding_placeholder.setUpperBound(1);
    attributeBindingClass.getEStructuralFeatures().push(attributeBinding_placeholder);
    FennecuiPackage.Literals.ATTRIBUTE_BINDING__PLACEHOLDER = attributeBinding_placeholder;
    const attributeBinding_featureName = new BasicEAttribute();
    attributeBinding_featureName.setName("featureName");
    attributeBinding_featureName.setLowerBound(0);
    attributeBinding_featureName.setUpperBound(1);
    attributeBindingClass.getEStructuralFeatures().push(attributeBinding_featureName);
    FennecuiPackage.Literals.ATTRIBUTE_BINDING__FEATURE_NAME = attributeBinding_featureName;
    const attributeBinding_format = new BasicEAttribute();
    attributeBinding_format.setName("format");
    attributeBinding_format.setLowerBound(0);
    attributeBinding_format.setUpperBound(1);
    attributeBindingClass.getEStructuralFeatures().push(attributeBinding_format);
    FennecuiPackage.Literals.ATTRIBUTE_BINDING__FORMAT = attributeBinding_format;
    const highlightRuleClass = new BasicEClass();
    highlightRuleClass.setName("HighlightRule");
    highlightRuleClass.setAbstract(false);
    highlightRuleClass.setInterface(false);
    this.getEClassifiers().push(highlightRuleClass);
    highlightRuleClass.setEPackage(this);
    FennecuiPackage.Literals.HIGHLIGHT_RULE = highlightRuleClass;
    const highlightRule_targetTypeUri = new BasicEAttribute();
    highlightRule_targetTypeUri.setName("targetTypeUri");
    highlightRule_targetTypeUri.setLowerBound(0);
    highlightRule_targetTypeUri.setUpperBound(1);
    highlightRuleClass.getEStructuralFeatures().push(highlightRule_targetTypeUri);
    FennecuiPackage.Literals.HIGHLIGHT_RULE__TARGET_TYPE_URI = highlightRule_targetTypeUri;
    const highlightRule_scope = new BasicEAttribute();
    highlightRule_scope.setName("scope");
    highlightRule_scope.setLowerBound(0);
    highlightRule_scope.setUpperBound(1);
    highlightRule_scope.setDefaultValueLiteral("TYPE_ONLY");
    highlightRuleClass.getEStructuralFeatures().push(highlightRule_scope);
    FennecuiPackage.Literals.HIGHLIGHT_RULE__SCOPE = highlightRule_scope;
    const highlightRule_condition = new BasicEAttribute();
    highlightRule_condition.setName("condition");
    highlightRule_condition.setLowerBound(0);
    highlightRule_condition.setUpperBound(1);
    highlightRuleClass.getEStructuralFeatures().push(highlightRule_condition);
    FennecuiPackage.Literals.HIGHLIGHT_RULE__CONDITION = highlightRule_condition;
    const highlightRule_priority = new BasicEAttribute();
    highlightRule_priority.setName("priority");
    highlightRule_priority.setLowerBound(0);
    highlightRule_priority.setUpperBound(1);
    highlightRule_priority.setDefaultValueLiteral("0");
    highlightRuleClass.getEStructuralFeatures().push(highlightRule_priority);
    FennecuiPackage.Literals.HIGHLIGHT_RULE__PRIORITY = highlightRule_priority;
    const highlightRule_style = new BasicEReference();
    highlightRule_style.setContainment(true);
    highlightRule_style.setName("style");
    highlightRule_style.setLowerBound(1);
    highlightRule_style.setUpperBound(1);
    highlightRuleClass.getEStructuralFeatures().push(highlightRule_style);
    FennecuiPackage.Literals.HIGHLIGHT_RULE__STYLE = highlightRule_style;
    const styleClass = new BasicEClass();
    styleClass.setName("Style");
    styleClass.setAbstract(false);
    styleClass.setInterface(false);
    this.getEClassifiers().push(styleClass);
    styleClass.setEPackage(this);
    FennecuiPackage.Literals.STYLE = styleClass;
    const style_fontWeight = new BasicEAttribute();
    style_fontWeight.setName("fontWeight");
    style_fontWeight.setLowerBound(0);
    style_fontWeight.setUpperBound(1);
    style_fontWeight.setDefaultValueLiteral("NORMAL");
    styleClass.getEStructuralFeatures().push(style_fontWeight);
    FennecuiPackage.Literals.STYLE__FONT_WEIGHT = style_fontWeight;
    const style_italic = new BasicEAttribute();
    style_italic.setName("italic");
    style_italic.setLowerBound(0);
    style_italic.setUpperBound(1);
    style_italic.setDefaultValueLiteral("false");
    styleClass.getEStructuralFeatures().push(style_italic);
    FennecuiPackage.Literals.STYLE__ITALIC = style_italic;
    const style_underline = new BasicEAttribute();
    style_underline.setName("underline");
    style_underline.setLowerBound(0);
    style_underline.setUpperBound(1);
    style_underline.setDefaultValueLiteral("false");
    styleClass.getEStructuralFeatures().push(style_underline);
    FennecuiPackage.Literals.STYLE__UNDERLINE = style_underline;
    const style_foreground = new BasicEAttribute();
    style_foreground.setName("foreground");
    style_foreground.setLowerBound(0);
    style_foreground.setUpperBound(1);
    styleClass.getEStructuralFeatures().push(style_foreground);
    FennecuiPackage.Literals.STYLE__FOREGROUND = style_foreground;
    const style_background = new BasicEAttribute();
    style_background.setName("background");
    style_background.setLowerBound(0);
    style_background.setUpperBound(1);
    styleClass.getEStructuralFeatures().push(style_background);
    FennecuiPackage.Literals.STYLE__BACKGROUND = style_background;
    const style_badgeText = new BasicEAttribute();
    style_badgeText.setName("badgeText");
    style_badgeText.setLowerBound(0);
    style_badgeText.setUpperBound(1);
    styleClass.getEStructuralFeatures().push(style_badgeText);
    FennecuiPackage.Literals.STYLE__BADGE_TEXT = style_badgeText;
    const style_badgeIcon = new BasicEReference();
    style_badgeIcon.setContainment(true);
    style_badgeIcon.setName("badgeIcon");
    style_badgeIcon.setLowerBound(0);
    style_badgeIcon.setUpperBound(1);
    styleClass.getEStructuralFeatures().push(style_badgeIcon);
    FennecuiPackage.Literals.STYLE__BADGE_ICON = style_badgeIcon;
    const decoratorRuleClass = new BasicEClass();
    decoratorRuleClass.setName("DecoratorRule");
    decoratorRuleClass.setAbstract(false);
    decoratorRuleClass.setInterface(false);
    this.getEClassifiers().push(decoratorRuleClass);
    decoratorRuleClass.setEPackage(this);
    FennecuiPackage.Literals.DECORATOR_RULE = decoratorRuleClass;
    const decoratorRule_id = new BasicEAttribute();
    decoratorRule_id.setName("id");
    decoratorRule_id.setLowerBound(0);
    decoratorRule_id.setUpperBound(1);
    decoratorRuleClass.getEStructuralFeatures().push(decoratorRule_id);
    FennecuiPackage.Literals.DECORATOR_RULE__ID = decoratorRule_id;
    const decoratorRule_name = new BasicEAttribute();
    decoratorRule_name.setName("name");
    decoratorRule_name.setLowerBound(0);
    decoratorRule_name.setUpperBound(1);
    decoratorRuleClass.getEStructuralFeatures().push(decoratorRule_name);
    FennecuiPackage.Literals.DECORATOR_RULE__NAME = decoratorRule_name;
    const decoratorRule_targetTypeUri = new BasicEAttribute();
    decoratorRule_targetTypeUri.setName("targetTypeUri");
    decoratorRule_targetTypeUri.setLowerBound(0);
    decoratorRule_targetTypeUri.setUpperBound(1);
    decoratorRuleClass.getEStructuralFeatures().push(decoratorRule_targetTypeUri);
    FennecuiPackage.Literals.DECORATOR_RULE__TARGET_TYPE_URI = decoratorRule_targetTypeUri;
    const decoratorRule_scope = new BasicEAttribute();
    decoratorRule_scope.setName("scope");
    decoratorRule_scope.setLowerBound(0);
    decoratorRule_scope.setUpperBound(1);
    decoratorRule_scope.setDefaultValueLiteral("TYPE_AND_SUBTYPES");
    decoratorRuleClass.getEStructuralFeatures().push(decoratorRule_scope);
    FennecuiPackage.Literals.DECORATOR_RULE__SCOPE = decoratorRule_scope;
    const decoratorRule_condition = new BasicEAttribute();
    decoratorRule_condition.setName("condition");
    decoratorRule_condition.setLowerBound(0);
    decoratorRule_condition.setUpperBound(1);
    decoratorRuleClass.getEStructuralFeatures().push(decoratorRule_condition);
    FennecuiPackage.Literals.DECORATOR_RULE__CONDITION = decoratorRule_condition;
    const decoratorRule_priority = new BasicEAttribute();
    decoratorRule_priority.setName("priority");
    decoratorRule_priority.setLowerBound(0);
    decoratorRule_priority.setUpperBound(1);
    decoratorRule_priority.setDefaultValueLiteral("0");
    decoratorRuleClass.getEStructuralFeatures().push(decoratorRule_priority);
    FennecuiPackage.Literals.DECORATOR_RULE__PRIORITY = decoratorRule_priority;
    const decoratorRule_enabled = new BasicEAttribute();
    decoratorRule_enabled.setName("enabled");
    decoratorRule_enabled.setLowerBound(0);
    decoratorRule_enabled.setUpperBound(1);
    decoratorRule_enabled.setDefaultValueLiteral("true");
    decoratorRuleClass.getEStructuralFeatures().push(decoratorRule_enabled);
    FennecuiPackage.Literals.DECORATOR_RULE__ENABLED = decoratorRule_enabled;
    const decoratorRule_badgeText = new BasicEAttribute();
    decoratorRule_badgeText.setName("badgeText");
    decoratorRule_badgeText.setLowerBound(0);
    decoratorRule_badgeText.setUpperBound(1);
    decoratorRuleClass.getEStructuralFeatures().push(decoratorRule_badgeText);
    FennecuiPackage.Literals.DECORATOR_RULE__BADGE_TEXT = decoratorRule_badgeText;
    const decoratorRule_badgeIcon = new BasicEReference();
    decoratorRule_badgeIcon.setContainment(true);
    decoratorRule_badgeIcon.setName("badgeIcon");
    decoratorRule_badgeIcon.setLowerBound(0);
    decoratorRule_badgeIcon.setUpperBound(1);
    decoratorRuleClass.getEStructuralFeatures().push(decoratorRule_badgeIcon);
    FennecuiPackage.Literals.DECORATOR_RULE__BADGE_ICON = decoratorRule_badgeIcon;
    const decoratorRule_overlayStyle = new BasicEReference();
    decoratorRule_overlayStyle.setContainment(true);
    decoratorRule_overlayStyle.setName("overlayStyle");
    decoratorRule_overlayStyle.setLowerBound(0);
    decoratorRule_overlayStyle.setUpperBound(1);
    decoratorRuleClass.getEStructuralFeatures().push(decoratorRule_overlayStyle);
    FennecuiPackage.Literals.DECORATOR_RULE__OVERLAY_STYLE = decoratorRule_overlayStyle;
    const sortRuleClass = new BasicEClass();
    sortRuleClass.setName("SortRule");
    sortRuleClass.setAbstract(false);
    sortRuleClass.setInterface(false);
    this.getEClassifiers().push(sortRuleClass);
    sortRuleClass.setEPackage(this);
    FennecuiPackage.Literals.SORT_RULE = sortRuleClass;
    const sortRule_ownerTypeUri = new BasicEAttribute();
    sortRule_ownerTypeUri.setName("ownerTypeUri");
    sortRule_ownerTypeUri.setLowerBound(0);
    sortRule_ownerTypeUri.setUpperBound(1);
    sortRuleClass.getEStructuralFeatures().push(sortRule_ownerTypeUri);
    FennecuiPackage.Literals.SORT_RULE__OWNER_TYPE_URI = sortRule_ownerTypeUri;
    const sortRule_scope = new BasicEAttribute();
    sortRule_scope.setName("scope");
    sortRule_scope.setLowerBound(0);
    sortRule_scope.setUpperBound(1);
    sortRule_scope.setDefaultValueLiteral("TYPE_ONLY");
    sortRuleClass.getEStructuralFeatures().push(sortRule_scope);
    FennecuiPackage.Literals.SORT_RULE__SCOPE = sortRule_scope;
    const sortRule_containmentFeature = new BasicEAttribute();
    sortRule_containmentFeature.setName("containmentFeature");
    sortRule_containmentFeature.setLowerBound(0);
    sortRule_containmentFeature.setUpperBound(1);
    sortRuleClass.getEStructuralFeatures().push(sortRule_containmentFeature);
    FennecuiPackage.Literals.SORT_RULE__CONTAINMENT_FEATURE = sortRule_containmentFeature;
    const sortRule_priority = new BasicEAttribute();
    sortRule_priority.setName("priority");
    sortRule_priority.setLowerBound(0);
    sortRule_priority.setUpperBound(1);
    sortRule_priority.setDefaultValueLiteral("0");
    sortRuleClass.getEStructuralFeatures().push(sortRule_priority);
    FennecuiPackage.Literals.SORT_RULE__PRIORITY = sortRule_priority;
    const sortRule_keys = new BasicEReference();
    sortRule_keys.setContainment(true);
    sortRule_keys.setName("keys");
    sortRule_keys.setLowerBound(1);
    sortRule_keys.setUpperBound(-1);
    sortRuleClass.getEStructuralFeatures().push(sortRule_keys);
    FennecuiPackage.Literals.SORT_RULE__KEYS = sortRule_keys;
    const sortKeyClass = new BasicEClass();
    sortKeyClass.setName("SortKey");
    sortKeyClass.setAbstract(false);
    sortKeyClass.setInterface(false);
    this.getEClassifiers().push(sortKeyClass);
    sortKeyClass.setEPackage(this);
    FennecuiPackage.Literals.SORT_KEY = sortKeyClass;
    const sortKey_featureName = new BasicEAttribute();
    sortKey_featureName.setName("featureName");
    sortKey_featureName.setLowerBound(0);
    sortKey_featureName.setUpperBound(1);
    sortKeyClass.getEStructuralFeatures().push(sortKey_featureName);
    FennecuiPackage.Literals.SORT_KEY__FEATURE_NAME = sortKey_featureName;
    const sortKey_direction = new BasicEAttribute();
    sortKey_direction.setName("direction");
    sortKey_direction.setLowerBound(0);
    sortKey_direction.setUpperBound(1);
    sortKey_direction.setDefaultValueLiteral("ASC");
    sortKeyClass.getEStructuralFeatures().push(sortKey_direction);
    FennecuiPackage.Literals.SORT_KEY__DIRECTION = sortKey_direction;
    const sortKey_caseInsensitive = new BasicEAttribute();
    sortKey_caseInsensitive.setName("caseInsensitive");
    sortKey_caseInsensitive.setLowerBound(0);
    sortKey_caseInsensitive.setUpperBound(1);
    sortKey_caseInsensitive.setDefaultValueLiteral("true");
    sortKeyClass.getEStructuralFeatures().push(sortKey_caseInsensitive);
    FennecuiPackage.Literals.SORT_KEY__CASE_INSENSITIVE = sortKey_caseInsensitive;
    const sortKey_nullsLast = new BasicEAttribute();
    sortKey_nullsLast.setName("nullsLast");
    sortKey_nullsLast.setLowerBound(0);
    sortKey_nullsLast.setUpperBound(1);
    sortKey_nullsLast.setDefaultValueLiteral("true");
    sortKeyClass.getEStructuralFeatures().push(sortKey_nullsLast);
    FennecuiPackage.Literals.SORT_KEY__NULLS_LAST = sortKey_nullsLast;
    const featureRuleClass = new BasicEClass();
    featureRuleClass.setName("FeatureRule");
    featureRuleClass.setAbstract(false);
    featureRuleClass.setInterface(false);
    this.getEClassifiers().push(featureRuleClass);
    featureRuleClass.setEPackage(this);
    FennecuiPackage.Literals.FEATURE_RULE = featureRuleClass;
    const featureRule_targetTypeUri = new BasicEAttribute();
    featureRule_targetTypeUri.setName("targetTypeUri");
    featureRule_targetTypeUri.setLowerBound(0);
    featureRule_targetTypeUri.setUpperBound(1);
    featureRuleClass.getEStructuralFeatures().push(featureRule_targetTypeUri);
    FennecuiPackage.Literals.FEATURE_RULE__TARGET_TYPE_URI = featureRule_targetTypeUri;
    const featureRule_scope = new BasicEAttribute();
    featureRule_scope.setName("scope");
    featureRule_scope.setLowerBound(0);
    featureRule_scope.setUpperBound(1);
    featureRule_scope.setDefaultValueLiteral("TYPE_ONLY");
    featureRuleClass.getEStructuralFeatures().push(featureRule_scope);
    FennecuiPackage.Literals.FEATURE_RULE__SCOPE = featureRule_scope;
    const featureRule_featureName = new BasicEAttribute();
    featureRule_featureName.setName("featureName");
    featureRule_featureName.setLowerBound(0);
    featureRule_featureName.setUpperBound(1);
    featureRuleClass.getEStructuralFeatures().push(featureRule_featureName);
    FennecuiPackage.Literals.FEATURE_RULE__FEATURE_NAME = featureRule_featureName;
    const featureRule_visibility = new BasicEAttribute();
    featureRule_visibility.setName("visibility");
    featureRule_visibility.setLowerBound(0);
    featureRule_visibility.setUpperBound(1);
    featureRule_visibility.setDefaultValueLiteral("DEFAULT");
    featureRuleClass.getEStructuralFeatures().push(featureRule_visibility);
    FennecuiPackage.Literals.FEATURE_RULE__VISIBILITY = featureRule_visibility;
    const featureRule_readOnly = new BasicEAttribute();
    featureRule_readOnly.setName("readOnly");
    featureRule_readOnly.setLowerBound(0);
    featureRule_readOnly.setUpperBound(1);
    featureRule_readOnly.setDefaultValueLiteral("false");
    featureRuleClass.getEStructuralFeatures().push(featureRule_readOnly);
    FennecuiPackage.Literals.FEATURE_RULE__READ_ONLY = featureRule_readOnly;
    const featureRule_group = new BasicEAttribute();
    featureRule_group.setName("group");
    featureRule_group.setLowerBound(0);
    featureRule_group.setUpperBound(1);
    featureRuleClass.getEStructuralFeatures().push(featureRule_group);
    FennecuiPackage.Literals.FEATURE_RULE__GROUP = featureRule_group;
    const featureRule_order = new BasicEAttribute();
    featureRule_order.setName("order");
    featureRule_order.setLowerBound(0);
    featureRule_order.setUpperBound(1);
    featureRule_order.setDefaultValueLiteral("0");
    featureRuleClass.getEStructuralFeatures().push(featureRule_order);
    FennecuiPackage.Literals.FEATURE_RULE__ORDER = featureRule_order;
    const featureRule_condition = new BasicEAttribute();
    featureRule_condition.setName("condition");
    featureRule_condition.setLowerBound(0);
    featureRule_condition.setUpperBound(1);
    featureRuleClass.getEStructuralFeatures().push(featureRule_condition);
    FennecuiPackage.Literals.FEATURE_RULE__CONDITION = featureRule_condition;
    const featureRule_priority = new BasicEAttribute();
    featureRule_priority.setName("priority");
    featureRule_priority.setLowerBound(0);
    featureRule_priority.setUpperBound(1);
    featureRule_priority.setDefaultValueLiteral("0");
    featureRuleClass.getEStructuralFeatures().push(featureRule_priority);
    FennecuiPackage.Literals.FEATURE_RULE__PRIORITY = featureRule_priority;
    const abstractActionClass = new BasicEClass();
    abstractActionClass.setName("AbstractAction");
    abstractActionClass.setAbstract(true);
    abstractActionClass.setInterface(false);
    this.getEClassifiers().push(abstractActionClass);
    abstractActionClass.setEPackage(this);
    FennecuiPackage.Literals.ABSTRACT_ACTION = abstractActionClass;
    const abstractAction_actionId = new BasicEAttribute();
    abstractAction_actionId.setName("actionId");
    abstractAction_actionId.setLowerBound(0);
    abstractAction_actionId.setUpperBound(1);
    abstractActionClass.getEStructuralFeatures().push(abstractAction_actionId);
    FennecuiPackage.Literals.ABSTRACT_ACTION__ACTION_ID = abstractAction_actionId;
    const abstractAction_label = new BasicEAttribute();
    abstractAction_label.setName("label");
    abstractAction_label.setLowerBound(0);
    abstractAction_label.setUpperBound(1);
    abstractActionClass.getEStructuralFeatures().push(abstractAction_label);
    FennecuiPackage.Literals.ABSTRACT_ACTION__LABEL = abstractAction_label;
    const abstractAction_description = new BasicEAttribute();
    abstractAction_description.setName("description");
    abstractAction_description.setLowerBound(0);
    abstractAction_description.setUpperBound(1);
    abstractActionClass.getEStructuralFeatures().push(abstractAction_description);
    FennecuiPackage.Literals.ABSTRACT_ACTION__DESCRIPTION = abstractAction_description;
    const abstractAction_icon = new BasicEReference();
    abstractAction_icon.setContainment(true);
    abstractAction_icon.setName("icon");
    abstractAction_icon.setLowerBound(0);
    abstractAction_icon.setUpperBound(1);
    abstractActionClass.getEStructuralFeatures().push(abstractAction_icon);
    FennecuiPackage.Literals.ABSTRACT_ACTION__ICON = abstractAction_icon;
    const abstractAction_actionType = new BasicEAttribute();
    abstractAction_actionType.setName("actionType");
    abstractAction_actionType.setLowerBound(0);
    abstractAction_actionType.setUpperBound(1);
    abstractAction_actionType.setDefaultValueLiteral("CUSTOM");
    abstractActionClass.getEStructuralFeatures().push(abstractAction_actionType);
    FennecuiPackage.Literals.ABSTRACT_ACTION__ACTION_TYPE = abstractAction_actionType;
    const abstractAction_actionScope = new BasicEAttribute();
    abstractAction_actionScope.setName("actionScope");
    abstractAction_actionScope.setLowerBound(0);
    abstractAction_actionScope.setUpperBound(1);
    abstractAction_actionScope.setDefaultValueLiteral("OBJECT");
    abstractActionClass.getEStructuralFeatures().push(abstractAction_actionScope);
    FennecuiPackage.Literals.ABSTRACT_ACTION__ACTION_SCOPE = abstractAction_actionScope;
    const abstractAction_targetTypeUri = new BasicEAttribute();
    abstractAction_targetTypeUri.setName("targetTypeUri");
    abstractAction_targetTypeUri.setLowerBound(0);
    abstractAction_targetTypeUri.setUpperBound(1);
    abstractActionClass.getEStructuralFeatures().push(abstractAction_targetTypeUri);
    FennecuiPackage.Literals.ABSTRACT_ACTION__TARGET_TYPE_URI = abstractAction_targetTypeUri;
    const abstractAction_targetScope = new BasicEAttribute();
    abstractAction_targetScope.setName("targetScope");
    abstractAction_targetScope.setLowerBound(0);
    abstractAction_targetScope.setUpperBound(1);
    abstractAction_targetScope.setDefaultValueLiteral("TYPE_AND_SUBTYPES");
    abstractActionClass.getEStructuralFeatures().push(abstractAction_targetScope);
    FennecuiPackage.Literals.ABSTRACT_ACTION__TARGET_SCOPE = abstractAction_targetScope;
    const abstractAction_perspectiveIds = new BasicEAttribute();
    abstractAction_perspectiveIds.setName("perspectiveIds");
    abstractAction_perspectiveIds.setLowerBound(0);
    abstractAction_perspectiveIds.setUpperBound(-1);
    abstractActionClass.getEStructuralFeatures().push(abstractAction_perspectiveIds);
    FennecuiPackage.Literals.ABSTRACT_ACTION__PERSPECTIVE_IDS = abstractAction_perspectiveIds;
    const abstractAction_availableWhen = new BasicEAttribute();
    abstractAction_availableWhen.setName("availableWhen");
    abstractAction_availableWhen.setLowerBound(0);
    abstractAction_availableWhen.setUpperBound(1);
    abstractActionClass.getEStructuralFeatures().push(abstractAction_availableWhen);
    FennecuiPackage.Literals.ABSTRACT_ACTION__AVAILABLE_WHEN = abstractAction_availableWhen;
    const abstractAction_enabledWhen = new BasicEAttribute();
    abstractAction_enabledWhen.setName("enabledWhen");
    abstractAction_enabledWhen.setLowerBound(0);
    abstractAction_enabledWhen.setUpperBound(1);
    abstractActionClass.getEStructuralFeatures().push(abstractAction_enabledWhen);
    FennecuiPackage.Literals.ABSTRACT_ACTION__ENABLED_WHEN = abstractAction_enabledWhen;
    const abstractAction_order = new BasicEAttribute();
    abstractAction_order.setName("order");
    abstractAction_order.setLowerBound(0);
    abstractAction_order.setUpperBound(1);
    abstractAction_order.setDefaultValueLiteral("0");
    abstractActionClass.getEStructuralFeatures().push(abstractAction_order);
    FennecuiPackage.Literals.ABSTRACT_ACTION__ORDER = abstractAction_order;
    const abstractAction_enabled = new BasicEAttribute();
    abstractAction_enabled.setName("enabled");
    abstractAction_enabled.setLowerBound(0);
    abstractAction_enabled.setUpperBound(1);
    abstractAction_enabled.setDefaultValueLiteral("true");
    abstractActionClass.getEStructuralFeatures().push(abstractAction_enabled);
    FennecuiPackage.Literals.ABSTRACT_ACTION__ENABLED = abstractAction_enabled;
    const abstractAction_inputSpec = new BasicEReference();
    abstractAction_inputSpec.setContainment(true);
    abstractAction_inputSpec.setName("inputSpec");
    abstractAction_inputSpec.setLowerBound(0);
    abstractAction_inputSpec.setUpperBound(1);
    abstractActionClass.getEStructuralFeatures().push(abstractAction_inputSpec);
    FennecuiPackage.Literals.ABSTRACT_ACTION__INPUT_SPEC = abstractAction_inputSpec;
    const abstractAction_parameters = new BasicEReference();
    abstractAction_parameters.setContainment(true);
    abstractAction_parameters.setName("parameters");
    abstractAction_parameters.setLowerBound(0);
    abstractAction_parameters.setUpperBound(-1);
    abstractActionClass.getEStructuralFeatures().push(abstractAction_parameters);
    FennecuiPackage.Literals.ABSTRACT_ACTION__PARAMETERS = abstractAction_parameters;
    const abstractAction_returnTypes = new BasicEAttribute();
    abstractAction_returnTypes.setName("returnTypes");
    abstractAction_returnTypes.setLowerBound(0);
    abstractAction_returnTypes.setUpperBound(-1);
    abstractActionClass.getEStructuralFeatures().push(abstractAction_returnTypes);
    FennecuiPackage.Literals.ABSTRACT_ACTION__RETURN_TYPES = abstractAction_returnTypes;
    const abstractAction_menuGroup = new BasicEAttribute();
    abstractAction_menuGroup.setName("menuGroup");
    abstractAction_menuGroup.setLowerBound(0);
    abstractAction_menuGroup.setUpperBound(1);
    abstractActionClass.getEStructuralFeatures().push(abstractAction_menuGroup);
    FennecuiPackage.Literals.ABSTRACT_ACTION__MENU_GROUP = abstractAction_menuGroup;
    const abstractAction_menuOrder = new BasicEAttribute();
    abstractAction_menuOrder.setName("menuOrder");
    abstractAction_menuOrder.setLowerBound(0);
    abstractAction_menuOrder.setUpperBound(1);
    abstractAction_menuOrder.setDefaultValueLiteral("0");
    abstractActionClass.getEStructuralFeatures().push(abstractAction_menuOrder);
    FennecuiPackage.Literals.ABSTRACT_ACTION__MENU_ORDER = abstractAction_menuOrder;
    const abstractAction_keybinding = new BasicEAttribute();
    abstractAction_keybinding.setName("keybinding");
    abstractAction_keybinding.setLowerBound(0);
    abstractAction_keybinding.setUpperBound(1);
    abstractActionClass.getEStructuralFeatures().push(abstractAction_keybinding);
    FennecuiPackage.Literals.ABSTRACT_ACTION__KEYBINDING = abstractAction_keybinding;
    const quickActionClass = new BasicEClass();
    quickActionClass.setName("QuickAction");
    quickActionClass.setAbstract(false);
    quickActionClass.setInterface(false);
    this.getEClassifiers().push(quickActionClass);
    quickActionClass.setEPackage(this);
    FennecuiPackage.Literals.QUICK_ACTION = quickActionClass;
    const internalActionClass = new BasicEClass();
    internalActionClass.setName("InternalAction");
    internalActionClass.setAbstract(false);
    internalActionClass.setInterface(false);
    this.getEClassifiers().push(internalActionClass);
    internalActionClass.setEPackage(this);
    FennecuiPackage.Literals.INTERNAL_ACTION = internalActionClass;
    const internalAction_handlerId = new BasicEAttribute();
    internalAction_handlerId.setName("handlerId");
    internalAction_handlerId.setLowerBound(0);
    internalAction_handlerId.setUpperBound(1);
    internalActionClass.getEStructuralFeatures().push(internalAction_handlerId);
    FennecuiPackage.Literals.INTERNAL_ACTION__HANDLER_ID = internalAction_handlerId;
    const internalAction_executionEnvironment = new BasicEAttribute();
    internalAction_executionEnvironment.setName("executionEnvironment");
    internalAction_executionEnvironment.setLowerBound(0);
    internalAction_executionEnvironment.setUpperBound(1);
    internalAction_executionEnvironment.setDefaultValueLiteral("MAIN_THREAD");
    internalActionClass.getEStructuralFeatures().push(internalAction_executionEnvironment);
    FennecuiPackage.Literals.INTERNAL_ACTION__EXECUTION_ENVIRONMENT = internalAction_executionEnvironment;
    const internalAction_timeoutMs = new BasicEAttribute();
    internalAction_timeoutMs.setName("timeoutMs");
    internalAction_timeoutMs.setLowerBound(0);
    internalAction_timeoutMs.setUpperBound(1);
    internalAction_timeoutMs.setDefaultValueLiteral("30000");
    internalActionClass.getEStructuralFeatures().push(internalAction_timeoutMs);
    FennecuiPackage.Literals.INTERNAL_ACTION__TIMEOUT_MS = internalAction_timeoutMs;
    const remoteActionClass = new BasicEClass();
    remoteActionClass.setName("RemoteAction");
    remoteActionClass.setAbstract(false);
    remoteActionClass.setInterface(false);
    this.getEClassifiers().push(remoteActionClass);
    remoteActionClass.setEPackage(this);
    FennecuiPackage.Literals.REMOTE_ACTION = remoteActionClass;
    const remoteAction_endpointUrl = new BasicEAttribute();
    remoteAction_endpointUrl.setName("endpointUrl");
    remoteAction_endpointUrl.setLowerBound(0);
    remoteAction_endpointUrl.setUpperBound(1);
    remoteActionClass.getEStructuralFeatures().push(remoteAction_endpointUrl);
    FennecuiPackage.Literals.REMOTE_ACTION__ENDPOINT_URL = remoteAction_endpointUrl;
    const remoteAction_httpMethod = new BasicEAttribute();
    remoteAction_httpMethod.setName("httpMethod");
    remoteAction_httpMethod.setLowerBound(0);
    remoteAction_httpMethod.setUpperBound(1);
    remoteAction_httpMethod.setDefaultValueLiteral("POST");
    remoteActionClass.getEStructuralFeatures().push(remoteAction_httpMethod);
    FennecuiPackage.Literals.REMOTE_ACTION__HTTP_METHOD = remoteAction_httpMethod;
    const remoteAction_serialization = new BasicEAttribute();
    remoteAction_serialization.setName("serialization");
    remoteAction_serialization.setLowerBound(0);
    remoteAction_serialization.setUpperBound(1);
    remoteAction_serialization.setDefaultValueLiteral("JSON_BODY");
    remoteActionClass.getEStructuralFeatures().push(remoteAction_serialization);
    FennecuiPackage.Literals.REMOTE_ACTION__SERIALIZATION = remoteAction_serialization;
    const remoteAction_contentType = new BasicEAttribute();
    remoteAction_contentType.setName("contentType");
    remoteAction_contentType.setLowerBound(0);
    remoteAction_contentType.setUpperBound(1);
    remoteAction_contentType.setDefaultValueLiteral("application/json");
    remoteActionClass.getEStructuralFeatures().push(remoteAction_contentType);
    FennecuiPackage.Literals.REMOTE_ACTION__CONTENT_TYPE = remoteAction_contentType;
    const remoteAction_authConfig = new BasicEReference();
    remoteAction_authConfig.setContainment(true);
    remoteAction_authConfig.setName("authConfig");
    remoteAction_authConfig.setLowerBound(0);
    remoteAction_authConfig.setUpperBound(1);
    remoteActionClass.getEStructuralFeatures().push(remoteAction_authConfig);
    FennecuiPackage.Literals.REMOTE_ACTION__AUTH_CONFIG = remoteAction_authConfig;
    const remoteAction_connectionTimeoutMs = new BasicEAttribute();
    remoteAction_connectionTimeoutMs.setName("connectionTimeoutMs");
    remoteAction_connectionTimeoutMs.setLowerBound(0);
    remoteAction_connectionTimeoutMs.setUpperBound(1);
    remoteAction_connectionTimeoutMs.setDefaultValueLiteral("10000");
    remoteActionClass.getEStructuralFeatures().push(remoteAction_connectionTimeoutMs);
    FennecuiPackage.Literals.REMOTE_ACTION__CONNECTION_TIMEOUT_MS = remoteAction_connectionTimeoutMs;
    const remoteAction_readTimeoutMs = new BasicEAttribute();
    remoteAction_readTimeoutMs.setName("readTimeoutMs");
    remoteAction_readTimeoutMs.setLowerBound(0);
    remoteAction_readTimeoutMs.setUpperBound(1);
    remoteAction_readTimeoutMs.setDefaultValueLiteral("30000");
    remoteActionClass.getEStructuralFeatures().push(remoteAction_readTimeoutMs);
    FennecuiPackage.Literals.REMOTE_ACTION__READ_TIMEOUT_MS = remoteAction_readTimeoutMs;
    const remoteAction_retryConfig = new BasicEReference();
    remoteAction_retryConfig.setContainment(true);
    remoteAction_retryConfig.setName("retryConfig");
    remoteAction_retryConfig.setLowerBound(0);
    remoteAction_retryConfig.setUpperBound(1);
    remoteActionClass.getEStructuralFeatures().push(remoteAction_retryConfig);
    FennecuiPackage.Literals.REMOTE_ACTION__RETRY_CONFIG = remoteAction_retryConfig;
    const remoteAction_executionMode = new BasicEAttribute();
    remoteAction_executionMode.setName("executionMode");
    remoteAction_executionMode.setLowerBound(0);
    remoteAction_executionMode.setUpperBound(1);
    remoteAction_executionMode.setDefaultValueLiteral("SYNC");
    remoteActionClass.getEStructuralFeatures().push(remoteAction_executionMode);
    FennecuiPackage.Literals.REMOTE_ACTION__EXECUTION_MODE = remoteAction_executionMode;
    const remoteAction_asyncConfig = new BasicEReference();
    remoteAction_asyncConfig.setContainment(true);
    remoteAction_asyncConfig.setName("asyncConfig");
    remoteAction_asyncConfig.setLowerBound(0);
    remoteAction_asyncConfig.setUpperBound(1);
    remoteActionClass.getEStructuralFeatures().push(remoteAction_asyncConfig);
    FennecuiPackage.Literals.REMOTE_ACTION__ASYNC_CONFIG = remoteAction_asyncConfig;
    const remoteAction_responseMapping = new BasicEReference();
    remoteAction_responseMapping.setContainment(true);
    remoteAction_responseMapping.setName("responseMapping");
    remoteAction_responseMapping.setLowerBound(0);
    remoteAction_responseMapping.setUpperBound(1);
    remoteActionClass.getEStructuralFeatures().push(remoteAction_responseMapping);
    FennecuiPackage.Literals.REMOTE_ACTION__RESPONSE_MAPPING = remoteAction_responseMapping;
    const actionParameterClass = new BasicEClass();
    actionParameterClass.setName("ActionParameter");
    actionParameterClass.setAbstract(false);
    actionParameterClass.setInterface(false);
    this.getEClassifiers().push(actionParameterClass);
    actionParameterClass.setEPackage(this);
    FennecuiPackage.Literals.ACTION_PARAMETER = actionParameterClass;
    const actionParameter_name = new BasicEAttribute();
    actionParameter_name.setName("name");
    actionParameter_name.setLowerBound(0);
    actionParameter_name.setUpperBound(1);
    actionParameterClass.getEStructuralFeatures().push(actionParameter_name);
    FennecuiPackage.Literals.ACTION_PARAMETER__NAME = actionParameter_name;
    const actionParameter_displayName = new BasicEAttribute();
    actionParameter_displayName.setName("displayName");
    actionParameter_displayName.setLowerBound(0);
    actionParameter_displayName.setUpperBound(1);
    actionParameterClass.getEStructuralFeatures().push(actionParameter_displayName);
    FennecuiPackage.Literals.ACTION_PARAMETER__DISPLAY_NAME = actionParameter_displayName;
    const actionParameter_description = new BasicEAttribute();
    actionParameter_description.setName("description");
    actionParameter_description.setLowerBound(0);
    actionParameter_description.setUpperBound(1);
    actionParameterClass.getEStructuralFeatures().push(actionParameter_description);
    FennecuiPackage.Literals.ACTION_PARAMETER__DESCRIPTION = actionParameter_description;
    const actionParameter_type = new BasicEAttribute();
    actionParameter_type.setName("type");
    actionParameter_type.setLowerBound(0);
    actionParameter_type.setUpperBound(1);
    actionParameter_type.setDefaultValueLiteral("STRING");
    actionParameterClass.getEStructuralFeatures().push(actionParameter_type);
    FennecuiPackage.Literals.ACTION_PARAMETER__TYPE = actionParameter_type;
    const actionParameter_required = new BasicEAttribute();
    actionParameter_required.setName("required");
    actionParameter_required.setLowerBound(0);
    actionParameter_required.setUpperBound(1);
    actionParameter_required.setDefaultValueLiteral("false");
    actionParameterClass.getEStructuralFeatures().push(actionParameter_required);
    FennecuiPackage.Literals.ACTION_PARAMETER__REQUIRED = actionParameter_required;
    const actionParameter_defaultValue = new BasicEAttribute();
    actionParameter_defaultValue.setName("defaultValue");
    actionParameter_defaultValue.setLowerBound(0);
    actionParameter_defaultValue.setUpperBound(1);
    actionParameterClass.getEStructuralFeatures().push(actionParameter_defaultValue);
    FennecuiPackage.Literals.ACTION_PARAMETER__DEFAULT_VALUE = actionParameter_defaultValue;
    const actionParameter_enumValues = new BasicEAttribute();
    actionParameter_enumValues.setName("enumValues");
    actionParameter_enumValues.setLowerBound(0);
    actionParameter_enumValues.setUpperBound(-1);
    actionParameterClass.getEStructuralFeatures().push(actionParameter_enumValues);
    FennecuiPackage.Literals.ACTION_PARAMETER__ENUM_VALUES = actionParameter_enumValues;
    const actionParameter_validationExpression = new BasicEAttribute();
    actionParameter_validationExpression.setName("validationExpression");
    actionParameter_validationExpression.setLowerBound(0);
    actionParameter_validationExpression.setUpperBound(1);
    actionParameterClass.getEStructuralFeatures().push(actionParameter_validationExpression);
    FennecuiPackage.Literals.ACTION_PARAMETER__VALIDATION_EXPRESSION = actionParameter_validationExpression;
    const inputSpecificationClass = new BasicEClass();
    inputSpecificationClass.setName("InputSpecification");
    inputSpecificationClass.setAbstract(false);
    inputSpecificationClass.setInterface(false);
    this.getEClassifiers().push(inputSpecificationClass);
    inputSpecificationClass.setEPackage(this);
    FennecuiPackage.Literals.INPUT_SPECIFICATION = inputSpecificationClass;
    const inputSpecification_includeSelection = new BasicEAttribute();
    inputSpecification_includeSelection.setName("includeSelection");
    inputSpecification_includeSelection.setLowerBound(0);
    inputSpecification_includeSelection.setUpperBound(1);
    inputSpecification_includeSelection.setDefaultValueLiteral("true");
    inputSpecificationClass.getEStructuralFeatures().push(inputSpecification_includeSelection);
    FennecuiPackage.Literals.INPUT_SPECIFICATION__INCLUDE_SELECTION = inputSpecification_includeSelection;
    const inputSpecification_includeSchema = new BasicEAttribute();
    inputSpecification_includeSchema.setName("includeSchema");
    inputSpecification_includeSchema.setLowerBound(0);
    inputSpecification_includeSchema.setUpperBound(1);
    inputSpecification_includeSchema.setDefaultValueLiteral("false");
    inputSpecificationClass.getEStructuralFeatures().push(inputSpecification_includeSchema);
    FennecuiPackage.Literals.INPUT_SPECIFICATION__INCLUDE_SCHEMA = inputSpecification_includeSchema;
    const inputSpecification_schemaScope = new BasicEAttribute();
    inputSpecification_schemaScope.setName("schemaScope");
    inputSpecification_schemaScope.setLowerBound(0);
    inputSpecification_schemaScope.setUpperBound(1);
    inputSpecification_schemaScope.setDefaultValueLiteral("REFERENCED");
    inputSpecificationClass.getEStructuralFeatures().push(inputSpecification_schemaScope);
    FennecuiPackage.Literals.INPUT_SPECIFICATION__SCHEMA_SCOPE = inputSpecification_schemaScope;
    const inputSpecification_oclFilters = new BasicEReference();
    inputSpecification_oclFilters.setContainment(true);
    inputSpecification_oclFilters.setName("oclFilters");
    inputSpecification_oclFilters.setLowerBound(0);
    inputSpecification_oclFilters.setUpperBound(-1);
    inputSpecificationClass.getEStructuralFeatures().push(inputSpecification_oclFilters);
    FennecuiPackage.Literals.INPUT_SPECIFICATION__OCL_FILTERS = inputSpecification_oclFilters;
    const oclFilterClass = new BasicEClass();
    oclFilterClass.setName("OclFilter");
    oclFilterClass.setAbstract(false);
    oclFilterClass.setInterface(false);
    this.getEClassifiers().push(oclFilterClass);
    oclFilterClass.setEPackage(this);
    FennecuiPackage.Literals.OCL_FILTER = oclFilterClass;
    const oclFilter_expression = new BasicEAttribute();
    oclFilter_expression.setName("expression");
    oclFilter_expression.setLowerBound(0);
    oclFilter_expression.setUpperBound(1);
    oclFilterClass.getEStructuralFeatures().push(oclFilter_expression);
    FennecuiPackage.Literals.OCL_FILTER__EXPRESSION = oclFilter_expression;
    const oclFilter_scope = new BasicEAttribute();
    oclFilter_scope.setName("scope");
    oclFilter_scope.setLowerBound(0);
    oclFilter_scope.setUpperBound(1);
    oclFilter_scope.setDefaultValueLiteral("RESOURCE");
    oclFilterClass.getEStructuralFeatures().push(oclFilter_scope);
    FennecuiPackage.Literals.OCL_FILTER__SCOPE = oclFilter_scope;
    const oclFilter_alias = new BasicEAttribute();
    oclFilter_alias.setName("alias");
    oclFilter_alias.setLowerBound(0);
    oclFilter_alias.setUpperBound(1);
    oclFilterClass.getEStructuralFeatures().push(oclFilter_alias);
    FennecuiPackage.Literals.OCL_FILTER__ALIAS = oclFilter_alias;
    const authConfigurationClass = new BasicEClass();
    authConfigurationClass.setName("AuthConfiguration");
    authConfigurationClass.setAbstract(false);
    authConfigurationClass.setInterface(false);
    this.getEClassifiers().push(authConfigurationClass);
    authConfigurationClass.setEPackage(this);
    FennecuiPackage.Literals.AUTH_CONFIGURATION = authConfigurationClass;
    const authConfiguration_authType = new BasicEAttribute();
    authConfiguration_authType.setName("authType");
    authConfiguration_authType.setLowerBound(0);
    authConfiguration_authType.setUpperBound(1);
    authConfiguration_authType.setDefaultValueLiteral("NONE");
    authConfigurationClass.getEStructuralFeatures().push(authConfiguration_authType);
    FennecuiPackage.Literals.AUTH_CONFIGURATION__AUTH_TYPE = authConfiguration_authType;
    const authConfiguration_credentialRef = new BasicEAttribute();
    authConfiguration_credentialRef.setName("credentialRef");
    authConfiguration_credentialRef.setLowerBound(0);
    authConfiguration_credentialRef.setUpperBound(1);
    authConfigurationClass.getEStructuralFeatures().push(authConfiguration_credentialRef);
    FennecuiPackage.Literals.AUTH_CONFIGURATION__CREDENTIAL_REF = authConfiguration_credentialRef;
    const authConfiguration_tokenEndpoint = new BasicEAttribute();
    authConfiguration_tokenEndpoint.setName("tokenEndpoint");
    authConfiguration_tokenEndpoint.setLowerBound(0);
    authConfiguration_tokenEndpoint.setUpperBound(1);
    authConfigurationClass.getEStructuralFeatures().push(authConfiguration_tokenEndpoint);
    FennecuiPackage.Literals.AUTH_CONFIGURATION__TOKEN_ENDPOINT = authConfiguration_tokenEndpoint;
    const authConfiguration_apiKeyHeader = new BasicEAttribute();
    authConfiguration_apiKeyHeader.setName("apiKeyHeader");
    authConfiguration_apiKeyHeader.setLowerBound(0);
    authConfiguration_apiKeyHeader.setUpperBound(1);
    authConfiguration_apiKeyHeader.setDefaultValueLiteral("X-API-Key");
    authConfigurationClass.getEStructuralFeatures().push(authConfiguration_apiKeyHeader);
    FennecuiPackage.Literals.AUTH_CONFIGURATION__API_KEY_HEADER = authConfiguration_apiKeyHeader;
    const authConfiguration_authorizationEndpoint = new BasicEAttribute();
    authConfiguration_authorizationEndpoint.setName("authorizationEndpoint");
    authConfiguration_authorizationEndpoint.setLowerBound(0);
    authConfiguration_authorizationEndpoint.setUpperBound(1);
    authConfigurationClass.getEStructuralFeatures().push(authConfiguration_authorizationEndpoint);
    FennecuiPackage.Literals.AUTH_CONFIGURATION__AUTHORIZATION_ENDPOINT = authConfiguration_authorizationEndpoint;
    const authConfiguration_clientId = new BasicEAttribute();
    authConfiguration_clientId.setName("clientId");
    authConfiguration_clientId.setLowerBound(0);
    authConfiguration_clientId.setUpperBound(1);
    authConfigurationClass.getEStructuralFeatures().push(authConfiguration_clientId);
    FennecuiPackage.Literals.AUTH_CONFIGURATION__CLIENT_ID = authConfiguration_clientId;
    const authConfiguration_scopes = new BasicEAttribute();
    authConfiguration_scopes.setName("scopes");
    authConfiguration_scopes.setLowerBound(0);
    authConfiguration_scopes.setUpperBound(1);
    authConfiguration_scopes.setDefaultValueLiteral("openid profile email");
    authConfigurationClass.getEStructuralFeatures().push(authConfiguration_scopes);
    FennecuiPackage.Literals.AUTH_CONFIGURATION__SCOPES = authConfiguration_scopes;
    const authConfiguration_logoutEndpoint = new BasicEAttribute();
    authConfiguration_logoutEndpoint.setName("logoutEndpoint");
    authConfiguration_logoutEndpoint.setLowerBound(0);
    authConfiguration_logoutEndpoint.setUpperBound(1);
    authConfigurationClass.getEStructuralFeatures().push(authConfiguration_logoutEndpoint);
    FennecuiPackage.Literals.AUTH_CONFIGURATION__LOGOUT_ENDPOINT = authConfiguration_logoutEndpoint;
    const retryConfigurationClass = new BasicEClass();
    retryConfigurationClass.setName("RetryConfiguration");
    retryConfigurationClass.setAbstract(false);
    retryConfigurationClass.setInterface(false);
    this.getEClassifiers().push(retryConfigurationClass);
    retryConfigurationClass.setEPackage(this);
    FennecuiPackage.Literals.RETRY_CONFIGURATION = retryConfigurationClass;
    const retryConfiguration_maxRetries = new BasicEAttribute();
    retryConfiguration_maxRetries.setName("maxRetries");
    retryConfiguration_maxRetries.setLowerBound(0);
    retryConfiguration_maxRetries.setUpperBound(1);
    retryConfiguration_maxRetries.setDefaultValueLiteral("3");
    retryConfigurationClass.getEStructuralFeatures().push(retryConfiguration_maxRetries);
    FennecuiPackage.Literals.RETRY_CONFIGURATION__MAX_RETRIES = retryConfiguration_maxRetries;
    const retryConfiguration_retryDelayMs = new BasicEAttribute();
    retryConfiguration_retryDelayMs.setName("retryDelayMs");
    retryConfiguration_retryDelayMs.setLowerBound(0);
    retryConfiguration_retryDelayMs.setUpperBound(1);
    retryConfiguration_retryDelayMs.setDefaultValueLiteral("1000");
    retryConfigurationClass.getEStructuralFeatures().push(retryConfiguration_retryDelayMs);
    FennecuiPackage.Literals.RETRY_CONFIGURATION__RETRY_DELAY_MS = retryConfiguration_retryDelayMs;
    const retryConfiguration_backoffMultiplier = new BasicEAttribute();
    retryConfiguration_backoffMultiplier.setName("backoffMultiplier");
    retryConfiguration_backoffMultiplier.setLowerBound(0);
    retryConfiguration_backoffMultiplier.setUpperBound(1);
    retryConfiguration_backoffMultiplier.setDefaultValueLiteral("2.0");
    retryConfigurationClass.getEStructuralFeatures().push(retryConfiguration_backoffMultiplier);
    FennecuiPackage.Literals.RETRY_CONFIGURATION__BACKOFF_MULTIPLIER = retryConfiguration_backoffMultiplier;
    const retryConfiguration_retryOnStatus = new BasicEAttribute();
    retryConfiguration_retryOnStatus.setName("retryOnStatus");
    retryConfiguration_retryOnStatus.setLowerBound(0);
    retryConfiguration_retryOnStatus.setUpperBound(-1);
    retryConfigurationClass.getEStructuralFeatures().push(retryConfiguration_retryOnStatus);
    FennecuiPackage.Literals.RETRY_CONFIGURATION__RETRY_ON_STATUS = retryConfiguration_retryOnStatus;
    const asyncConfigurationClass = new BasicEClass();
    asyncConfigurationClass.setName("AsyncConfiguration");
    asyncConfigurationClass.setAbstract(false);
    asyncConfigurationClass.setInterface(false);
    this.getEClassifiers().push(asyncConfigurationClass);
    asyncConfigurationClass.setEPackage(this);
    FennecuiPackage.Literals.ASYNC_CONFIGURATION = asyncConfigurationClass;
    const asyncConfiguration_statusEndpoint = new BasicEAttribute();
    asyncConfiguration_statusEndpoint.setName("statusEndpoint");
    asyncConfiguration_statusEndpoint.setLowerBound(0);
    asyncConfiguration_statusEndpoint.setUpperBound(1);
    asyncConfigurationClass.getEStructuralFeatures().push(asyncConfiguration_statusEndpoint);
    FennecuiPackage.Literals.ASYNC_CONFIGURATION__STATUS_ENDPOINT = asyncConfiguration_statusEndpoint;
    const asyncConfiguration_resultEndpoint = new BasicEAttribute();
    asyncConfiguration_resultEndpoint.setName("resultEndpoint");
    asyncConfiguration_resultEndpoint.setLowerBound(0);
    asyncConfiguration_resultEndpoint.setUpperBound(1);
    asyncConfigurationClass.getEStructuralFeatures().push(asyncConfiguration_resultEndpoint);
    FennecuiPackage.Literals.ASYNC_CONFIGURATION__RESULT_ENDPOINT = asyncConfiguration_resultEndpoint;
    const asyncConfiguration_cancelEndpoint = new BasicEAttribute();
    asyncConfiguration_cancelEndpoint.setName("cancelEndpoint");
    asyncConfiguration_cancelEndpoint.setLowerBound(0);
    asyncConfiguration_cancelEndpoint.setUpperBound(1);
    asyncConfigurationClass.getEStructuralFeatures().push(asyncConfiguration_cancelEndpoint);
    FennecuiPackage.Literals.ASYNC_CONFIGURATION__CANCEL_ENDPOINT = asyncConfiguration_cancelEndpoint;
    const asyncConfiguration_pollIntervalMs = new BasicEAttribute();
    asyncConfiguration_pollIntervalMs.setName("pollIntervalMs");
    asyncConfiguration_pollIntervalMs.setLowerBound(0);
    asyncConfiguration_pollIntervalMs.setUpperBound(1);
    asyncConfiguration_pollIntervalMs.setDefaultValueLiteral("2000");
    asyncConfigurationClass.getEStructuralFeatures().push(asyncConfiguration_pollIntervalMs);
    FennecuiPackage.Literals.ASYNC_CONFIGURATION__POLL_INTERVAL_MS = asyncConfiguration_pollIntervalMs;
    const asyncConfiguration_maxPollAttempts = new BasicEAttribute();
    asyncConfiguration_maxPollAttempts.setName("maxPollAttempts");
    asyncConfiguration_maxPollAttempts.setLowerBound(0);
    asyncConfiguration_maxPollAttempts.setUpperBound(1);
    asyncConfiguration_maxPollAttempts.setDefaultValueLiteral("150");
    asyncConfigurationClass.getEStructuralFeatures().push(asyncConfiguration_maxPollAttempts);
    FennecuiPackage.Literals.ASYNC_CONFIGURATION__MAX_POLL_ATTEMPTS = asyncConfiguration_maxPollAttempts;
    const asyncConfiguration_timeoutMs = new BasicEAttribute();
    asyncConfiguration_timeoutMs.setName("timeoutMs");
    asyncConfiguration_timeoutMs.setLowerBound(0);
    asyncConfiguration_timeoutMs.setUpperBound(1);
    asyncConfiguration_timeoutMs.setDefaultValueLiteral("300000");
    asyncConfigurationClass.getEStructuralFeatures().push(asyncConfiguration_timeoutMs);
    FennecuiPackage.Literals.ASYNC_CONFIGURATION__TIMEOUT_MS = asyncConfiguration_timeoutMs;
    const responseMappingClass = new BasicEClass();
    responseMappingClass.setName("ResponseMapping");
    responseMappingClass.setAbstract(false);
    responseMappingClass.setInterface(false);
    this.getEClassifiers().push(responseMappingClass);
    responseMappingClass.setEPackage(this);
    FennecuiPackage.Literals.RESPONSE_MAPPING = responseMappingClass;
    const responseMapping_statusPath = new BasicEAttribute();
    responseMapping_statusPath.setName("statusPath");
    responseMapping_statusPath.setLowerBound(0);
    responseMapping_statusPath.setUpperBound(1);
    responseMappingClass.getEStructuralFeatures().push(responseMapping_statusPath);
    FennecuiPackage.Literals.RESPONSE_MAPPING__STATUS_PATH = responseMapping_statusPath;
    const responseMapping_dataPath = new BasicEAttribute();
    responseMapping_dataPath.setName("dataPath");
    responseMapping_dataPath.setLowerBound(0);
    responseMapping_dataPath.setUpperBound(1);
    responseMappingClass.getEStructuralFeatures().push(responseMapping_dataPath);
    FennecuiPackage.Literals.RESPONSE_MAPPING__DATA_PATH = responseMapping_dataPath;
    const responseMapping_errorPath = new BasicEAttribute();
    responseMapping_errorPath.setName("errorPath");
    responseMapping_errorPath.setLowerBound(0);
    responseMapping_errorPath.setUpperBound(1);
    responseMappingClass.getEStructuralFeatures().push(responseMapping_errorPath);
    FennecuiPackage.Literals.RESPONSE_MAPPING__ERROR_PATH = responseMapping_errorPath;
    const responseMapping_artifactMappings = new BasicEReference();
    responseMapping_artifactMappings.setContainment(true);
    responseMapping_artifactMappings.setName("artifactMappings");
    responseMapping_artifactMappings.setLowerBound(0);
    responseMapping_artifactMappings.setUpperBound(-1);
    responseMappingClass.getEStructuralFeatures().push(responseMapping_artifactMappings);
    FennecuiPackage.Literals.RESPONSE_MAPPING__ARTIFACT_MAPPINGS = responseMapping_artifactMappings;
    const artifactMappingClass = new BasicEClass();
    artifactMappingClass.setName("ArtifactMapping");
    artifactMappingClass.setAbstract(false);
    artifactMappingClass.setInterface(false);
    this.getEClassifiers().push(artifactMappingClass);
    artifactMappingClass.setEPackage(this);
    FennecuiPackage.Literals.ARTIFACT_MAPPING = artifactMappingClass;
    const artifactMapping_returnType = new BasicEAttribute();
    artifactMapping_returnType.setName("returnType");
    artifactMapping_returnType.setLowerBound(0);
    artifactMapping_returnType.setUpperBound(1);
    artifactMappingClass.getEStructuralFeatures().push(artifactMapping_returnType);
    FennecuiPackage.Literals.ARTIFACT_MAPPING__RETURN_TYPE = artifactMapping_returnType;
    const artifactMapping_sourcePath = new BasicEAttribute();
    artifactMapping_sourcePath.setName("sourcePath");
    artifactMapping_sourcePath.setLowerBound(0);
    artifactMapping_sourcePath.setUpperBound(1);
    artifactMappingClass.getEStructuralFeatures().push(artifactMapping_sourcePath);
    FennecuiPackage.Literals.ARTIFACT_MAPPING__SOURCE_PATH = artifactMapping_sourcePath;
    const artifactMapping_fileHandling = new BasicEAttribute();
    artifactMapping_fileHandling.setName("fileHandling");
    artifactMapping_fileHandling.setLowerBound(0);
    artifactMapping_fileHandling.setUpperBound(1);
    artifactMapping_fileHandling.setDefaultValueLiteral("AUTO");
    artifactMappingClass.getEStructuralFeatures().push(artifactMapping_fileHandling);
    FennecuiPackage.Literals.ARTIFACT_MAPPING__FILE_HANDLING = artifactMapping_fileHandling;
    const artifactMapping_xmiImportMode = new BasicEAttribute();
    artifactMapping_xmiImportMode.setName("xmiImportMode");
    artifactMapping_xmiImportMode.setLowerBound(0);
    artifactMapping_xmiImportMode.setUpperBound(1);
    artifactMapping_xmiImportMode.setDefaultValueLiteral("NEW_RESOURCE");
    artifactMappingClass.getEStructuralFeatures().push(artifactMapping_xmiImportMode);
    FennecuiPackage.Literals.ARTIFACT_MAPPING__XMI_IMPORT_MODE = artifactMapping_xmiImportMode;
    const eventActionMappingClass = new BasicEClass();
    eventActionMappingClass.setName("EventActionMapping");
    eventActionMappingClass.setAbstract(false);
    eventActionMappingClass.setInterface(false);
    this.getEClassifiers().push(eventActionMappingClass);
    eventActionMappingClass.setEPackage(this);
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING = eventActionMappingClass;
    const eventActionMapping_name = new BasicEAttribute();
    eventActionMapping_name.setName("name");
    eventActionMapping_name.setLowerBound(0);
    eventActionMapping_name.setUpperBound(1);
    eventActionMappingClass.getEStructuralFeatures().push(eventActionMapping_name);
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__NAME = eventActionMapping_name;
    const eventActionMapping_description = new BasicEAttribute();
    eventActionMapping_description.setName("description");
    eventActionMapping_description.setLowerBound(0);
    eventActionMapping_description.setUpperBound(1);
    eventActionMappingClass.getEStructuralFeatures().push(eventActionMapping_description);
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__DESCRIPTION = eventActionMapping_description;
    const eventActionMapping_enabled = new BasicEAttribute();
    eventActionMapping_enabled.setName("enabled");
    eventActionMapping_enabled.setLowerBound(0);
    eventActionMapping_enabled.setUpperBound(1);
    eventActionMapping_enabled.setDefaultValueLiteral("true");
    eventActionMappingClass.getEStructuralFeatures().push(eventActionMapping_enabled);
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__ENABLED = eventActionMapping_enabled;
    const eventActionMapping_order = new BasicEAttribute();
    eventActionMapping_order.setName("order");
    eventActionMapping_order.setLowerBound(0);
    eventActionMapping_order.setUpperBound(1);
    eventActionMapping_order.setDefaultValueLiteral("0");
    eventActionMappingClass.getEStructuralFeatures().push(eventActionMapping_order);
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__ORDER = eventActionMapping_order;
    const eventActionMapping_event = new BasicEReference();
    eventActionMapping_event.setContainment(true);
    eventActionMapping_event.setName("event");
    eventActionMapping_event.setLowerBound(1);
    eventActionMapping_event.setUpperBound(1);
    eventActionMappingClass.getEStructuralFeatures().push(eventActionMapping_event);
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__EVENT = eventActionMapping_event;
    const eventActionMapping_condition = new BasicEAttribute();
    eventActionMapping_condition.setName("condition");
    eventActionMapping_condition.setLowerBound(0);
    eventActionMapping_condition.setUpperBound(1);
    eventActionMappingClass.getEStructuralFeatures().push(eventActionMapping_condition);
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__CONDITION = eventActionMapping_condition;
    const eventActionMapping_actionRefs = new BasicEAttribute();
    eventActionMapping_actionRefs.setName("actionRefs");
    eventActionMapping_actionRefs.setLowerBound(1);
    eventActionMapping_actionRefs.setUpperBound(-1);
    eventActionMappingClass.getEStructuralFeatures().push(eventActionMapping_actionRefs);
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__ACTION_REFS = eventActionMapping_actionRefs;
    const eventActionMapping_parameterOverrides = new BasicEReference();
    eventActionMapping_parameterOverrides.setContainment(true);
    eventActionMapping_parameterOverrides.setName("parameterOverrides");
    eventActionMapping_parameterOverrides.setLowerBound(0);
    eventActionMapping_parameterOverrides.setUpperBound(-1);
    eventActionMappingClass.getEStructuralFeatures().push(eventActionMapping_parameterOverrides);
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__PARAMETER_OVERRIDES = eventActionMapping_parameterOverrides;
    const eventActionMapping_debounceMs = new BasicEAttribute();
    eventActionMapping_debounceMs.setName("debounceMs");
    eventActionMapping_debounceMs.setLowerBound(0);
    eventActionMapping_debounceMs.setUpperBound(1);
    eventActionMapping_debounceMs.setDefaultValueLiteral("0");
    eventActionMappingClass.getEStructuralFeatures().push(eventActionMapping_debounceMs);
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__DEBOUNCE_MS = eventActionMapping_debounceMs;
    const eventActionMapping_executeMode = new BasicEAttribute();
    eventActionMapping_executeMode.setName("executeMode");
    eventActionMapping_executeMode.setLowerBound(0);
    eventActionMapping_executeMode.setUpperBound(1);
    eventActionMapping_executeMode.setDefaultValueLiteral("ALL");
    eventActionMappingClass.getEStructuralFeatures().push(eventActionMapping_executeMode);
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__EXECUTE_MODE = eventActionMapping_executeMode;
    const parameterOverrideClass = new BasicEClass();
    parameterOverrideClass.setName("ParameterOverride");
    parameterOverrideClass.setAbstract(false);
    parameterOverrideClass.setInterface(false);
    this.getEClassifiers().push(parameterOverrideClass);
    parameterOverrideClass.setEPackage(this);
    FennecuiPackage.Literals.PARAMETER_OVERRIDE = parameterOverrideClass;
    const parameterOverride_parameterName = new BasicEAttribute();
    parameterOverride_parameterName.setName("parameterName");
    parameterOverride_parameterName.setLowerBound(0);
    parameterOverride_parameterName.setUpperBound(1);
    parameterOverrideClass.getEStructuralFeatures().push(parameterOverride_parameterName);
    FennecuiPackage.Literals.PARAMETER_OVERRIDE__PARAMETER_NAME = parameterOverride_parameterName;
    const parameterOverride_valueExpression = new BasicEAttribute();
    parameterOverride_valueExpression.setName("valueExpression");
    parameterOverride_valueExpression.setLowerBound(0);
    parameterOverride_valueExpression.setUpperBound(1);
    parameterOverrideClass.getEStructuralFeatures().push(parameterOverride_valueExpression);
    FennecuiPackage.Literals.PARAMETER_OVERRIDE__VALUE_EXPRESSION = parameterOverride_valueExpression;
    const eventSpecClass = new BasicEClass();
    eventSpecClass.setName("EventSpec");
    eventSpecClass.setAbstract(true);
    eventSpecClass.setInterface(false);
    this.getEClassifiers().push(eventSpecClass);
    eventSpecClass.setEPackage(this);
    FennecuiPackage.Literals.EVENT_SPEC = eventSpecClass;
    const lifecycleEventClass = new BasicEClass();
    lifecycleEventClass.setName("LifecycleEvent");
    lifecycleEventClass.setAbstract(false);
    lifecycleEventClass.setInterface(false);
    this.getEClassifiers().push(lifecycleEventClass);
    lifecycleEventClass.setEPackage(this);
    FennecuiPackage.Literals.LIFECYCLE_EVENT = lifecycleEventClass;
    const lifecycleEvent_eventType = new BasicEAttribute();
    lifecycleEvent_eventType.setName("eventType");
    lifecycleEvent_eventType.setLowerBound(0);
    lifecycleEvent_eventType.setUpperBound(1);
    lifecycleEventClass.getEStructuralFeatures().push(lifecycleEvent_eventType);
    FennecuiPackage.Literals.LIFECYCLE_EVENT__EVENT_TYPE = lifecycleEvent_eventType;
    const domainEventClass = new BasicEClass();
    domainEventClass.setName("DomainEvent");
    domainEventClass.setAbstract(false);
    domainEventClass.setInterface(false);
    this.getEClassifiers().push(domainEventClass);
    domainEventClass.setEPackage(this);
    FennecuiPackage.Literals.DOMAIN_EVENT = domainEventClass;
    const domainEvent_changeType = new BasicEAttribute();
    domainEvent_changeType.setName("changeType");
    domainEvent_changeType.setLowerBound(0);
    domainEvent_changeType.setUpperBound(1);
    domainEventClass.getEStructuralFeatures().push(domainEvent_changeType);
    FennecuiPackage.Literals.DOMAIN_EVENT__CHANGE_TYPE = domainEvent_changeType;
    const domainEvent_featureName = new BasicEAttribute();
    domainEvent_featureName.setName("featureName");
    domainEvent_featureName.setLowerBound(0);
    domainEvent_featureName.setUpperBound(1);
    domainEventClass.getEStructuralFeatures().push(domainEvent_featureName);
    FennecuiPackage.Literals.DOMAIN_EVENT__FEATURE_NAME = domainEvent_featureName;
    const domainEvent_targetTypeUri = new BasicEAttribute();
    domainEvent_targetTypeUri.setName("targetTypeUri");
    domainEvent_targetTypeUri.setLowerBound(0);
    domainEvent_targetTypeUri.setUpperBound(1);
    domainEventClass.getEStructuralFeatures().push(domainEvent_targetTypeUri);
    FennecuiPackage.Literals.DOMAIN_EVENT__TARGET_TYPE_URI = domainEvent_targetTypeUri;
    const domainEvent_targetScope = new BasicEAttribute();
    domainEvent_targetScope.setName("targetScope");
    domainEvent_targetScope.setLowerBound(0);
    domainEvent_targetScope.setUpperBound(1);
    domainEvent_targetScope.setDefaultValueLiteral("TYPE_AND_SUBTYPES");
    domainEventClass.getEStructuralFeatures().push(domainEvent_targetScope);
    FennecuiPackage.Literals.DOMAIN_EVENT__TARGET_SCOPE = domainEvent_targetScope;
    const customEventClass = new BasicEClass();
    customEventClass.setName("CustomEvent");
    customEventClass.setAbstract(false);
    customEventClass.setInterface(false);
    this.getEClassifiers().push(customEventClass);
    customEventClass.setEPackage(this);
    FennecuiPackage.Literals.CUSTOM_EVENT = customEventClass;
    const customEvent_eventId = new BasicEAttribute();
    customEvent_eventId.setName("eventId");
    customEvent_eventId.setLowerBound(0);
    customEvent_eventId.setUpperBound(1);
    customEventClass.getEStructuralFeatures().push(customEvent_eventId);
    FennecuiPackage.Literals.CUSTOM_EVENT__EVENT_ID = customEvent_eventId;
    const customEvent_sourceModuleId = new BasicEAttribute();
    customEvent_sourceModuleId.setName("sourceModuleId");
    customEvent_sourceModuleId.setLowerBound(0);
    customEvent_sourceModuleId.setUpperBound(1);
    customEventClass.getEStructuralFeatures().push(customEvent_sourceModuleId);
    FennecuiPackage.Literals.CUSTOM_EVENT__SOURCE_MODULE_ID = customEvent_sourceModuleId;
    const referenceSelectionRuleClass = new BasicEClass();
    referenceSelectionRuleClass.setName("ReferenceSelectionRule");
    referenceSelectionRuleClass.setAbstract(false);
    referenceSelectionRuleClass.setInterface(false);
    this.getEClassifiers().push(referenceSelectionRuleClass);
    referenceSelectionRuleClass.setEPackage(this);
    FennecuiPackage.Literals.REFERENCE_SELECTION_RULE = referenceSelectionRuleClass;
    const referenceSelectionRule_ownerTypeUri = new BasicEAttribute();
    referenceSelectionRule_ownerTypeUri.setName("ownerTypeUri");
    referenceSelectionRule_ownerTypeUri.setLowerBound(0);
    referenceSelectionRule_ownerTypeUri.setUpperBound(1);
    referenceSelectionRuleClass.getEStructuralFeatures().push(referenceSelectionRule_ownerTypeUri);
    FennecuiPackage.Literals.REFERENCE_SELECTION_RULE__OWNER_TYPE_URI = referenceSelectionRule_ownerTypeUri;
    const referenceSelectionRule_ownerScope = new BasicEAttribute();
    referenceSelectionRule_ownerScope.setName("ownerScope");
    referenceSelectionRule_ownerScope.setLowerBound(0);
    referenceSelectionRule_ownerScope.setUpperBound(1);
    referenceSelectionRule_ownerScope.setDefaultValueLiteral("TYPE_ONLY");
    referenceSelectionRuleClass.getEStructuralFeatures().push(referenceSelectionRule_ownerScope);
    FennecuiPackage.Literals.REFERENCE_SELECTION_RULE__OWNER_SCOPE = referenceSelectionRule_ownerScope;
    const referenceSelectionRule_referenceFeature = new BasicEAttribute();
    referenceSelectionRule_referenceFeature.setName("referenceFeature");
    referenceSelectionRule_referenceFeature.setLowerBound(0);
    referenceSelectionRule_referenceFeature.setUpperBound(1);
    referenceSelectionRuleClass.getEStructuralFeatures().push(referenceSelectionRule_referenceFeature);
    FennecuiPackage.Literals.REFERENCE_SELECTION_RULE__REFERENCE_FEATURE = referenceSelectionRule_referenceFeature;
    const referenceSelectionRule_mode = new BasicEAttribute();
    referenceSelectionRule_mode.setName("mode");
    referenceSelectionRule_mode.setLowerBound(0);
    referenceSelectionRule_mode.setUpperBound(1);
    referenceSelectionRule_mode.setDefaultValueLiteral("DEFAULT_ALL");
    referenceSelectionRuleClass.getEStructuralFeatures().push(referenceSelectionRule_mode);
    FennecuiPackage.Literals.REFERENCE_SELECTION_RULE__MODE = referenceSelectionRule_mode;
    const referenceSelectionRule_condition = new BasicEAttribute();
    referenceSelectionRule_condition.setName("condition");
    referenceSelectionRule_condition.setLowerBound(0);
    referenceSelectionRule_condition.setUpperBound(1);
    referenceSelectionRuleClass.getEStructuralFeatures().push(referenceSelectionRule_condition);
    FennecuiPackage.Literals.REFERENCE_SELECTION_RULE__CONDITION = referenceSelectionRule_condition;
    const referenceSelectionRule_priority = new BasicEAttribute();
    referenceSelectionRule_priority.setName("priority");
    referenceSelectionRule_priority.setLowerBound(0);
    referenceSelectionRule_priority.setUpperBound(1);
    referenceSelectionRule_priority.setDefaultValueLiteral("0");
    referenceSelectionRuleClass.getEStructuralFeatures().push(referenceSelectionRule_priority);
    FennecuiPackage.Literals.REFERENCE_SELECTION_RULE__PRIORITY = referenceSelectionRule_priority;
    const referenceSelectionRule_enabled = new BasicEAttribute();
    referenceSelectionRule_enabled.setName("enabled");
    referenceSelectionRule_enabled.setLowerBound(0);
    referenceSelectionRule_enabled.setUpperBound(1);
    referenceSelectionRule_enabled.setDefaultValueLiteral("true");
    referenceSelectionRuleClass.getEStructuralFeatures().push(referenceSelectionRule_enabled);
    FennecuiPackage.Literals.REFERENCE_SELECTION_RULE__ENABLED = referenceSelectionRule_enabled;
    const referenceSelectionRule_filter = new BasicEReference();
    referenceSelectionRule_filter.setContainment(true);
    referenceSelectionRule_filter.setName("filter");
    referenceSelectionRule_filter.setLowerBound(1);
    referenceSelectionRule_filter.setUpperBound(1);
    referenceSelectionRuleClass.getEStructuralFeatures().push(referenceSelectionRule_filter);
    FennecuiPackage.Literals.REFERENCE_SELECTION_RULE__FILTER = referenceSelectionRule_filter;
    const referenceSelectionRule_presentation = new BasicEReference();
    referenceSelectionRule_presentation.setContainment(true);
    referenceSelectionRule_presentation.setName("presentation");
    referenceSelectionRule_presentation.setLowerBound(0);
    referenceSelectionRule_presentation.setUpperBound(1);
    referenceSelectionRuleClass.getEStructuralFeatures().push(referenceSelectionRule_presentation);
    FennecuiPackage.Literals.REFERENCE_SELECTION_RULE__PRESENTATION = referenceSelectionRule_presentation;
    const candidateFilterClass = new BasicEClass();
    candidateFilterClass.setName("CandidateFilter");
    candidateFilterClass.setAbstract(false);
    candidateFilterClass.setInterface(false);
    this.getEClassifiers().push(candidateFilterClass);
    candidateFilterClass.setEPackage(this);
    FennecuiPackage.Literals.CANDIDATE_FILTER = candidateFilterClass;
    const candidateFilter_filterExpression = new BasicEAttribute();
    candidateFilter_filterExpression.setName("filterExpression");
    candidateFilter_filterExpression.setLowerBound(0);
    candidateFilter_filterExpression.setUpperBound(1);
    candidateFilterClass.getEStructuralFeatures().push(candidateFilter_filterExpression);
    FennecuiPackage.Literals.CANDIDATE_FILTER__FILTER_EXPRESSION = candidateFilter_filterExpression;
    const candidateFilter_language = new BasicEAttribute();
    candidateFilter_language.setName("language");
    candidateFilter_language.setLowerBound(0);
    candidateFilter_language.setUpperBound(1);
    candidateFilter_language.setDefaultValueLiteral("OCL");
    candidateFilterClass.getEStructuralFeatures().push(candidateFilter_language);
    FennecuiPackage.Literals.CANDIDATE_FILTER__LANGUAGE = candidateFilter_language;
    const candidateFilter_explanation = new BasicEAttribute();
    candidateFilter_explanation.setName("explanation");
    candidateFilter_explanation.setLowerBound(0);
    candidateFilter_explanation.setUpperBound(1);
    candidateFilterClass.getEStructuralFeatures().push(candidateFilter_explanation);
    FennecuiPackage.Literals.CANDIDATE_FILTER__EXPLANATION = candidateFilter_explanation;
    const candidatePresentationClass = new BasicEClass();
    candidatePresentationClass.setName("CandidatePresentation");
    candidatePresentationClass.setAbstract(false);
    candidatePresentationClass.setInterface(false);
    this.getEClassifiers().push(candidatePresentationClass);
    candidatePresentationClass.setEPackage(this);
    FennecuiPackage.Literals.CANDIDATE_PRESENTATION = candidatePresentationClass;
    const candidatePresentation_labelExpression = new BasicEAttribute();
    candidatePresentation_labelExpression.setName("labelExpression");
    candidatePresentation_labelExpression.setLowerBound(0);
    candidatePresentation_labelExpression.setUpperBound(1);
    candidatePresentationClass.getEStructuralFeatures().push(candidatePresentation_labelExpression);
    FennecuiPackage.Literals.CANDIDATE_PRESENTATION__LABEL_EXPRESSION = candidatePresentation_labelExpression;
    const candidatePresentation_language = new BasicEAttribute();
    candidatePresentation_language.setName("language");
    candidatePresentation_language.setLowerBound(0);
    candidatePresentation_language.setUpperBound(1);
    candidatePresentation_language.setDefaultValueLiteral("OCL");
    candidatePresentationClass.getEStructuralFeatures().push(candidatePresentation_language);
    FennecuiPackage.Literals.CANDIDATE_PRESENTATION__LANGUAGE = candidatePresentation_language;
    const candidatePresentation_sortKeys = new BasicEReference();
    candidatePresentation_sortKeys.setContainment(true);
    candidatePresentation_sortKeys.setName("sortKeys");
    candidatePresentation_sortKeys.setLowerBound(0);
    candidatePresentation_sortKeys.setUpperBound(-1);
    candidatePresentationClass.getEStructuralFeatures().push(candidatePresentation_sortKeys);
    FennecuiPackage.Literals.CANDIDATE_PRESENTATION__SORT_KEYS = candidatePresentation_sortKeys;
    const storageLocationRuleClass = new BasicEClass();
    storageLocationRuleClass.setName("StorageLocationRule");
    storageLocationRuleClass.setAbstract(false);
    storageLocationRuleClass.setInterface(false);
    this.getEClassifiers().push(storageLocationRuleClass);
    storageLocationRuleClass.setEPackage(this);
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE = storageLocationRuleClass;
    const storageLocationRule_targetTypeUri = new BasicEAttribute();
    storageLocationRule_targetTypeUri.setName("targetTypeUri");
    storageLocationRule_targetTypeUri.setLowerBound(0);
    storageLocationRule_targetTypeUri.setUpperBound(1);
    storageLocationRuleClass.getEStructuralFeatures().push(storageLocationRule_targetTypeUri);
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__TARGET_TYPE_URI = storageLocationRule_targetTypeUri;
    const storageLocationRule_scope = new BasicEAttribute();
    storageLocationRule_scope.setName("scope");
    storageLocationRule_scope.setLowerBound(0);
    storageLocationRule_scope.setUpperBound(1);
    storageLocationRule_scope.setDefaultValueLiteral("TYPE_ONLY");
    storageLocationRuleClass.getEStructuralFeatures().push(storageLocationRule_scope);
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__SCOPE = storageLocationRule_scope;
    const storageLocationRule_folderPath = new BasicEAttribute();
    storageLocationRule_folderPath.setName("folderPath");
    storageLocationRule_folderPath.setLowerBound(0);
    storageLocationRule_folderPath.setUpperBound(1);
    storageLocationRuleClass.getEStructuralFeatures().push(storageLocationRule_folderPath);
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__FOLDER_PATH = storageLocationRule_folderPath;
    const storageLocationRule_fileNamePattern = new BasicEAttribute();
    storageLocationRule_fileNamePattern.setName("fileNamePattern");
    storageLocationRule_fileNamePattern.setLowerBound(0);
    storageLocationRule_fileNamePattern.setUpperBound(1);
    storageLocationRuleClass.getEStructuralFeatures().push(storageLocationRule_fileNamePattern);
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__FILE_NAME_PATTERN = storageLocationRule_fileNamePattern;
    const storageLocationRule_createFolder = new BasicEAttribute();
    storageLocationRule_createFolder.setName("createFolder");
    storageLocationRule_createFolder.setLowerBound(0);
    storageLocationRule_createFolder.setUpperBound(1);
    storageLocationRule_createFolder.setDefaultValueLiteral("true");
    storageLocationRuleClass.getEStructuralFeatures().push(storageLocationRule_createFolder);
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__CREATE_FOLDER = storageLocationRule_createFolder;
    const storageLocationRule_separateFile = new BasicEAttribute();
    storageLocationRule_separateFile.setName("separateFile");
    storageLocationRule_separateFile.setLowerBound(0);
    storageLocationRule_separateFile.setUpperBound(1);
    storageLocationRule_separateFile.setDefaultValueLiteral("false");
    storageLocationRuleClass.getEStructuralFeatures().push(storageLocationRule_separateFile);
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__SEPARATE_FILE = storageLocationRule_separateFile;
    const storageLocationRule_condition = new BasicEAttribute();
    storageLocationRule_condition.setName("condition");
    storageLocationRule_condition.setLowerBound(0);
    storageLocationRule_condition.setUpperBound(1);
    storageLocationRuleClass.getEStructuralFeatures().push(storageLocationRule_condition);
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__CONDITION = storageLocationRule_condition;
    const storageLocationRule_priority = new BasicEAttribute();
    storageLocationRule_priority.setName("priority");
    storageLocationRule_priority.setLowerBound(0);
    storageLocationRule_priority.setUpperBound(1);
    storageLocationRule_priority.setDefaultValueLiteral("0");
    storageLocationRuleClass.getEStructuralFeatures().push(storageLocationRule_priority);
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__PRIORITY = storageLocationRule_priority;
    const storageLocationRule_enabled = new BasicEAttribute();
    storageLocationRule_enabled.setName("enabled");
    storageLocationRule_enabled.setLowerBound(0);
    storageLocationRule_enabled.setUpperBound(1);
    storageLocationRule_enabled.setDefaultValueLiteral("true");
    storageLocationRuleClass.getEStructuralFeatures().push(storageLocationRule_enabled);
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__ENABLED = storageLocationRule_enabled;
    const storageLocationRule_pathBindings = new BasicEReference();
    storageLocationRule_pathBindings.setContainment(true);
    storageLocationRule_pathBindings.setName("pathBindings");
    storageLocationRule_pathBindings.setLowerBound(0);
    storageLocationRule_pathBindings.setUpperBound(-1);
    storageLocationRuleClass.getEStructuralFeatures().push(storageLocationRule_pathBindings);
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__PATH_BINDINGS = storageLocationRule_pathBindings;
    const namespaceMappingClass = new BasicEClass();
    namespaceMappingClass.setName("NamespaceMapping");
    namespaceMappingClass.setAbstract(false);
    namespaceMappingClass.setInterface(false);
    this.getEClassifiers().push(namespaceMappingClass);
    namespaceMappingClass.setEPackage(this);
    FennecuiPackage.Literals.NAMESPACE_MAPPING = namespaceMappingClass;
    const namespaceMapping_nsUri = new BasicEAttribute();
    namespaceMapping_nsUri.setName("nsUri");
    namespaceMapping_nsUri.setLowerBound(0);
    namespaceMapping_nsUri.setUpperBound(1);
    namespaceMappingClass.getEStructuralFeatures().push(namespaceMapping_nsUri);
    FennecuiPackage.Literals.NAMESPACE_MAPPING__NS_URI = namespaceMapping_nsUri;
    const namespaceMapping_packageClass = new BasicEAttribute();
    namespaceMapping_packageClass.setName("packageClass");
    namespaceMapping_packageClass.setLowerBound(0);
    namespaceMapping_packageClass.setUpperBound(1);
    namespaceMappingClass.getEStructuralFeatures().push(namespaceMapping_packageClass);
    FennecuiPackage.Literals.NAMESPACE_MAPPING__PACKAGE_CLASS = namespaceMapping_packageClass;
    const namespaceMapping_genModelUri = new BasicEAttribute();
    namespaceMapping_genModelUri.setName("genModelUri");
    namespaceMapping_genModelUri.setLowerBound(0);
    namespaceMapping_genModelUri.setUpperBound(1);
    namespaceMappingClass.getEStructuralFeatures().push(namespaceMapping_genModelUri);
    FennecuiPackage.Literals.NAMESPACE_MAPPING__GEN_MODEL_URI = namespaceMapping_genModelUri;
    const layoutConfigClass = new BasicEClass();
    layoutConfigClass.setName("LayoutConfig");
    layoutConfigClass.setAbstract(false);
    layoutConfigClass.setInterface(false);
    this.getEClassifiers().push(layoutConfigClass);
    layoutConfigClass.setEPackage(this);
    FennecuiPackage.Literals.LAYOUT_CONFIG = layoutConfigClass;
    const layoutConfig_primarySidebarWidth = new BasicEAttribute();
    layoutConfig_primarySidebarWidth.setName("primarySidebarWidth");
    layoutConfig_primarySidebarWidth.setLowerBound(0);
    layoutConfig_primarySidebarWidth.setUpperBound(1);
    layoutConfig_primarySidebarWidth.setDefaultValueLiteral("260");
    layoutConfigClass.getEStructuralFeatures().push(layoutConfig_primarySidebarWidth);
    FennecuiPackage.Literals.LAYOUT_CONFIG__PRIMARY_SIDEBAR_WIDTH = layoutConfig_primarySidebarWidth;
    const layoutConfig_secondarySidebarWidth = new BasicEAttribute();
    layoutConfig_secondarySidebarWidth.setName("secondarySidebarWidth");
    layoutConfig_secondarySidebarWidth.setLowerBound(0);
    layoutConfig_secondarySidebarWidth.setUpperBound(1);
    layoutConfig_secondarySidebarWidth.setDefaultValueLiteral("300");
    layoutConfigClass.getEStructuralFeatures().push(layoutConfig_secondarySidebarWidth);
    FennecuiPackage.Literals.LAYOUT_CONFIG__SECONDARY_SIDEBAR_WIDTH = layoutConfig_secondarySidebarWidth;
    const layoutConfig_panelAreaHeight = new BasicEAttribute();
    layoutConfig_panelAreaHeight.setName("panelAreaHeight");
    layoutConfig_panelAreaHeight.setLowerBound(0);
    layoutConfig_panelAreaHeight.setUpperBound(1);
    layoutConfig_panelAreaHeight.setDefaultValueLiteral("200");
    layoutConfigClass.getEStructuralFeatures().push(layoutConfig_panelAreaHeight);
    FennecuiPackage.Literals.LAYOUT_CONFIG__PANEL_AREA_HEIGHT = layoutConfig_panelAreaHeight;
    const layoutConfig_primarySidebarVisible = new BasicEAttribute();
    layoutConfig_primarySidebarVisible.setName("primarySidebarVisible");
    layoutConfig_primarySidebarVisible.setLowerBound(0);
    layoutConfig_primarySidebarVisible.setUpperBound(1);
    layoutConfig_primarySidebarVisible.setDefaultValueLiteral("true");
    layoutConfigClass.getEStructuralFeatures().push(layoutConfig_primarySidebarVisible);
    FennecuiPackage.Literals.LAYOUT_CONFIG__PRIMARY_SIDEBAR_VISIBLE = layoutConfig_primarySidebarVisible;
    const layoutConfig_secondarySidebarVisible = new BasicEAttribute();
    layoutConfig_secondarySidebarVisible.setName("secondarySidebarVisible");
    layoutConfig_secondarySidebarVisible.setLowerBound(0);
    layoutConfig_secondarySidebarVisible.setUpperBound(1);
    layoutConfig_secondarySidebarVisible.setDefaultValueLiteral("true");
    layoutConfigClass.getEStructuralFeatures().push(layoutConfig_secondarySidebarVisible);
    FennecuiPackage.Literals.LAYOUT_CONFIG__SECONDARY_SIDEBAR_VISIBLE = layoutConfig_secondarySidebarVisible;
    const layoutConfig_panelAreaVisible = new BasicEAttribute();
    layoutConfig_panelAreaVisible.setName("panelAreaVisible");
    layoutConfig_panelAreaVisible.setLowerBound(0);
    layoutConfig_panelAreaVisible.setUpperBound(1);
    layoutConfig_panelAreaVisible.setDefaultValueLiteral("false");
    layoutConfigClass.getEStructuralFeatures().push(layoutConfig_panelAreaVisible);
    FennecuiPackage.Literals.LAYOUT_CONFIG__PANEL_AREA_VISIBLE = layoutConfig_panelAreaVisible;
    const layoutConfig_activityBarVisible = new BasicEAttribute();
    layoutConfig_activityBarVisible.setName("activityBarVisible");
    layoutConfig_activityBarVisible.setLowerBound(0);
    layoutConfig_activityBarVisible.setUpperBound(1);
    layoutConfig_activityBarVisible.setDefaultValueLiteral("true");
    layoutConfigClass.getEStructuralFeatures().push(layoutConfig_activityBarVisible);
    FennecuiPackage.Literals.LAYOUT_CONFIG__ACTIVITY_BAR_VISIBLE = layoutConfig_activityBarVisible;
    const layoutConfig_statusBarVisible = new BasicEAttribute();
    layoutConfig_statusBarVisible.setName("statusBarVisible");
    layoutConfig_statusBarVisible.setLowerBound(0);
    layoutConfig_statusBarVisible.setUpperBound(1);
    layoutConfig_statusBarVisible.setDefaultValueLiteral("true");
    layoutConfigClass.getEStructuralFeatures().push(layoutConfig_statusBarVisible);
    FennecuiPackage.Literals.LAYOUT_CONFIG__STATUS_BAR_VISIBLE = layoutConfig_statusBarVisible;
    const layoutConfig_activeActivityId = new BasicEAttribute();
    layoutConfig_activeActivityId.setName("activeActivityId");
    layoutConfig_activeActivityId.setLowerBound(0);
    layoutConfig_activeActivityId.setUpperBound(1);
    layoutConfigClass.getEStructuralFeatures().push(layoutConfig_activeActivityId);
    FennecuiPackage.Literals.LAYOUT_CONFIG__ACTIVE_ACTIVITY_ID = layoutConfig_activeActivityId;
    const layoutConfig_panelPositions = new BasicEReference();
    layoutConfig_panelPositions.setContainment(true);
    layoutConfig_panelPositions.setName("panelPositions");
    layoutConfig_panelPositions.setLowerBound(0);
    layoutConfig_panelPositions.setUpperBound(-1);
    layoutConfigClass.getEStructuralFeatures().push(layoutConfig_panelPositions);
    FennecuiPackage.Literals.LAYOUT_CONFIG__PANEL_POSITIONS = layoutConfig_panelPositions;
    const layoutConfig_openEditors = new BasicEReference();
    layoutConfig_openEditors.setContainment(true);
    layoutConfig_openEditors.setName("openEditors");
    layoutConfig_openEditors.setLowerBound(0);
    layoutConfig_openEditors.setUpperBound(-1);
    layoutConfigClass.getEStructuralFeatures().push(layoutConfig_openEditors);
    FennecuiPackage.Literals.LAYOUT_CONFIG__OPEN_EDITORS = layoutConfig_openEditors;
    const openEditorClass = new BasicEClass();
    openEditorClass.setName("OpenEditor");
    openEditorClass.setAbstract(false);
    openEditorClass.setInterface(false);
    this.getEClassifiers().push(openEditorClass);
    openEditorClass.setEPackage(this);
    FennecuiPackage.Literals.OPEN_EDITOR = openEditorClass;
    const openEditor_filePath = new BasicEAttribute();
    openEditor_filePath.setName("filePath");
    openEditor_filePath.setLowerBound(1);
    openEditor_filePath.setUpperBound(1);
    openEditorClass.getEStructuralFeatures().push(openEditor_filePath);
    FennecuiPackage.Literals.OPEN_EDITOR__FILE_PATH = openEditor_filePath;
    const openEditor_editorId = new BasicEAttribute();
    openEditor_editorId.setName("editorId");
    openEditor_editorId.setLowerBound(1);
    openEditor_editorId.setUpperBound(1);
    openEditorClass.getEStructuralFeatures().push(openEditor_editorId);
    FennecuiPackage.Literals.OPEN_EDITOR__EDITOR_ID = openEditor_editorId;
    const openEditor_active = new BasicEAttribute();
    openEditor_active.setName("active");
    openEditor_active.setLowerBound(0);
    openEditor_active.setUpperBound(1);
    openEditor_active.setDefaultValueLiteral("false");
    openEditorClass.getEStructuralFeatures().push(openEditor_active);
    FennecuiPackage.Literals.OPEN_EDITOR__ACTIVE = openEditor_active;
    const panelPositionClass = new BasicEClass();
    panelPositionClass.setName("PanelPosition");
    panelPositionClass.setAbstract(false);
    panelPositionClass.setInterface(false);
    this.getEClassifiers().push(panelPositionClass);
    panelPositionClass.setEPackage(this);
    FennecuiPackage.Literals.PANEL_POSITION = panelPositionClass;
    const panelPosition_panelId = new BasicEAttribute();
    panelPosition_panelId.setName("panelId");
    panelPosition_panelId.setLowerBound(0);
    panelPosition_panelId.setUpperBound(1);
    panelPositionClass.getEStructuralFeatures().push(panelPosition_panelId);
    FennecuiPackage.Literals.PANEL_POSITION__PANEL_ID = panelPosition_panelId;
    const panelPosition_location = new BasicEAttribute();
    panelPosition_location.setName("location");
    panelPosition_location.setLowerBound(0);
    panelPosition_location.setUpperBound(1);
    panelPosition_location.setDefaultValueLiteral("PRIMARY");
    panelPositionClass.getEStructuralFeatures().push(panelPosition_location);
    FennecuiPackage.Literals.PANEL_POSITION__LOCATION = panelPosition_location;
    const panelPosition_order = new BasicEAttribute();
    panelPosition_order.setName("order");
    panelPosition_order.setLowerBound(0);
    panelPosition_order.setUpperBound(1);
    panelPosition_order.setDefaultValueLiteral("0");
    panelPositionClass.getEStructuralFeatures().push(panelPosition_order);
    FennecuiPackage.Literals.PANEL_POSITION__ORDER = panelPosition_order;
    const uiDefaultsClass = new BasicEClass();
    uiDefaultsClass.setName("UiDefaults");
    uiDefaultsClass.setAbstract(false);
    uiDefaultsClass.setInterface(false);
    this.getEClassifiers().push(uiDefaultsClass);
    uiDefaultsClass.setEPackage(this);
    FennecuiPackage.Literals.UI_DEFAULTS = uiDefaultsClass;
    const uiDefaults_defaultLabelMode = new BasicEAttribute();
    uiDefaults_defaultLabelMode.setName("defaultLabelMode");
    uiDefaults_defaultLabelMode.setLowerBound(0);
    uiDefaults_defaultLabelMode.setUpperBound(1);
    uiDefaults_defaultLabelMode.setDefaultValueLiteral("NAME");
    uiDefaultsClass.getEStructuralFeatures().push(uiDefaults_defaultLabelMode);
    FennecuiPackage.Literals.UI_DEFAULTS__DEFAULT_LABEL_MODE = uiDefaults_defaultLabelMode;
    const uiDefaults_showQualifiedNames = new BasicEAttribute();
    uiDefaults_showQualifiedNames.setName("showQualifiedNames");
    uiDefaults_showQualifiedNames.setLowerBound(0);
    uiDefaults_showQualifiedNames.setUpperBound(1);
    uiDefaults_showQualifiedNames.setDefaultValueLiteral("false");
    uiDefaultsClass.getEStructuralFeatures().push(uiDefaults_showQualifiedNames);
    FennecuiPackage.Literals.UI_DEFAULTS__SHOW_QUALIFIED_NAMES = uiDefaults_showQualifiedNames;
    const uiDefaults_unknownTypeLabel = new BasicEAttribute();
    uiDefaults_unknownTypeLabel.setName("unknownTypeLabel");
    uiDefaults_unknownTypeLabel.setLowerBound(0);
    uiDefaults_unknownTypeLabel.setUpperBound(1);
    uiDefaults_unknownTypeLabel.setDefaultValueLiteral("<unnamed>");
    uiDefaultsClass.getEStructuralFeatures().push(uiDefaults_unknownTypeLabel);
    FennecuiPackage.Literals.UI_DEFAULTS__UNKNOWN_TYPE_LABEL = uiDefaults_unknownTypeLabel;
    const uiDefaults_unknownTypeIcon = new BasicEReference();
    uiDefaults_unknownTypeIcon.setContainment(true);
    uiDefaults_unknownTypeIcon.setName("unknownTypeIcon");
    uiDefaults_unknownTypeIcon.setLowerBound(0);
    uiDefaults_unknownTypeIcon.setUpperBound(1);
    uiDefaultsClass.getEStructuralFeatures().push(uiDefaults_unknownTypeIcon);
    FennecuiPackage.Literals.UI_DEFAULTS__UNKNOWN_TYPE_ICON = uiDefaults_unknownTypeIcon;
    const treeViewClass = new BasicEClass();
    treeViewClass.setName("TreeView");
    treeViewClass.setAbstract(false);
    treeViewClass.setInterface(false);
    this.getEClassifiers().push(treeViewClass);
    treeViewClass.setEPackage(this);
    FennecuiPackage.Literals.TREE_VIEW = treeViewClass;
    const treeView_id = new BasicEAttribute();
    treeView_id.setName("id");
    treeView_id.setLowerBound(0);
    treeView_id.setUpperBound(1);
    treeViewClass.getEStructuralFeatures().push(treeView_id);
    FennecuiPackage.Literals.TREE_VIEW__ID = treeView_id;
    const treeView_name = new BasicEAttribute();
    treeView_name.setName("name");
    treeView_name.setLowerBound(0);
    treeView_name.setUpperBound(1);
    treeViewClass.getEStructuralFeatures().push(treeView_name);
    FennecuiPackage.Literals.TREE_VIEW__NAME = treeView_name;
    const treeView_description = new BasicEAttribute();
    treeView_description.setName("description");
    treeView_description.setLowerBound(0);
    treeView_description.setUpperBound(1);
    treeViewClass.getEStructuralFeatures().push(treeView_description);
    FennecuiPackage.Literals.TREE_VIEW__DESCRIPTION = treeView_description;
    const treeView_enabled = new BasicEAttribute();
    treeView_enabled.setName("enabled");
    treeView_enabled.setLowerBound(0);
    treeView_enabled.setUpperBound(1);
    treeView_enabled.setDefaultValueLiteral("true");
    treeViewClass.getEStructuralFeatures().push(treeView_enabled);
    FennecuiPackage.Literals.TREE_VIEW__ENABLED = treeView_enabled;
    const treeView_filters = new BasicEReference();
    treeView_filters.setContainment(true);
    treeView_filters.setName("filters");
    treeView_filters.setLowerBound(0);
    treeView_filters.setUpperBound(-1);
    treeViewClass.getEStructuralFeatures().push(treeView_filters);
    FennecuiPackage.Literals.TREE_VIEW__FILTERS = treeView_filters;
    const treeView_showInActivityBar = new BasicEAttribute();
    treeView_showInActivityBar.setName("showInActivityBar");
    treeView_showInActivityBar.setLowerBound(0);
    treeView_showInActivityBar.setUpperBound(1);
    treeView_showInActivityBar.setDefaultValueLiteral("false");
    treeViewClass.getEStructuralFeatures().push(treeView_showInActivityBar);
    FennecuiPackage.Literals.TREE_VIEW__SHOW_IN_ACTIVITY_BAR = treeView_showInActivityBar;
    const treeView_perspectiveIcon = new BasicEAttribute();
    treeView_perspectiveIcon.setName("perspectiveIcon");
    treeView_perspectiveIcon.setLowerBound(0);
    treeView_perspectiveIcon.setUpperBound(1);
    treeViewClass.getEStructuralFeatures().push(treeView_perspectiveIcon);
    FennecuiPackage.Literals.TREE_VIEW__PERSPECTIVE_ICON = treeView_perspectiveIcon;
    const treeView_perspectiveOrder = new BasicEAttribute();
    treeView_perspectiveOrder.setName("perspectiveOrder");
    treeView_perspectiveOrder.setLowerBound(0);
    treeView_perspectiveOrder.setUpperBound(1);
    treeView_perspectiveOrder.setDefaultValueLiteral("100");
    treeViewClass.getEStructuralFeatures().push(treeView_perspectiveOrder);
    FennecuiPackage.Literals.TREE_VIEW__PERSPECTIVE_ORDER = treeView_perspectiveOrder;
    const treeFilterClass = new BasicEClass();
    treeFilterClass.setName("TreeFilter");
    treeFilterClass.setAbstract(false);
    treeFilterClass.setInterface(false);
    this.getEClassifiers().push(treeFilterClass);
    treeFilterClass.setEPackage(this);
    FennecuiPackage.Literals.TREE_FILTER = treeFilterClass;
    const treeFilter_filterType = new BasicEAttribute();
    treeFilter_filterType.setName("filterType");
    treeFilter_filterType.setLowerBound(0);
    treeFilter_filterType.setUpperBound(1);
    treeFilterClass.getEStructuralFeatures().push(treeFilter_filterType);
    FennecuiPackage.Literals.TREE_FILTER__FILTER_TYPE = treeFilter_filterType;
    const treeFilter_targetTypeUri = new BasicEAttribute();
    treeFilter_targetTypeUri.setName("targetTypeUri");
    treeFilter_targetTypeUri.setLowerBound(0);
    treeFilter_targetTypeUri.setUpperBound(1);
    treeFilterClass.getEStructuralFeatures().push(treeFilter_targetTypeUri);
    FennecuiPackage.Literals.TREE_FILTER__TARGET_TYPE_URI = treeFilter_targetTypeUri;
    const treeFilter_scope = new BasicEAttribute();
    treeFilter_scope.setName("scope");
    treeFilter_scope.setLowerBound(0);
    treeFilter_scope.setUpperBound(1);
    treeFilter_scope.setDefaultValueLiteral("TYPE_ONLY");
    treeFilterClass.getEStructuralFeatures().push(treeFilter_scope);
    FennecuiPackage.Literals.TREE_FILTER__SCOPE = treeFilter_scope;
    const treeFilter_elementUri = new BasicEAttribute();
    treeFilter_elementUri.setName("elementUri");
    treeFilter_elementUri.setLowerBound(0);
    treeFilter_elementUri.setUpperBound(1);
    treeFilterClass.getEStructuralFeatures().push(treeFilter_elementUri);
    FennecuiPackage.Literals.TREE_FILTER__ELEMENT_URI = treeFilter_elementUri;
    const treeFilter_hidden = new BasicEAttribute();
    treeFilter_hidden.setName("hidden");
    treeFilter_hidden.setLowerBound(0);
    treeFilter_hidden.setUpperBound(1);
    treeFilter_hidden.setDefaultValueLiteral("true");
    treeFilterClass.getEStructuralFeatures().push(treeFilter_hidden);
    FennecuiPackage.Literals.TREE_FILTER__HIDDEN = treeFilter_hidden;
    const packageResolverChainClass = new BasicEClass();
    packageResolverChainClass.setName("PackageResolverChain");
    packageResolverChainClass.setAbstract(false);
    packageResolverChainClass.setInterface(false);
    this.getEClassifiers().push(packageResolverChainClass);
    packageResolverChainClass.setEPackage(this);
    FennecuiPackage.Literals.PACKAGE_RESOLVER_CHAIN = packageResolverChainClass;
    const packageResolverChain_autoResolveReferences = new BasicEAttribute();
    packageResolverChain_autoResolveReferences.setName("autoResolveReferences");
    packageResolverChain_autoResolveReferences.setLowerBound(0);
    packageResolverChain_autoResolveReferences.setUpperBound(1);
    packageResolverChain_autoResolveReferences.setDefaultValueLiteral("true");
    packageResolverChainClass.getEStructuralFeatures().push(packageResolverChain_autoResolveReferences);
    FennecuiPackage.Literals.PACKAGE_RESOLVER_CHAIN__AUTO_RESOLVE_REFERENCES = packageResolverChain_autoResolveReferences;
    const packageResolverChain_maxResolutionDepth = new BasicEAttribute();
    packageResolverChain_maxResolutionDepth.setName("maxResolutionDepth");
    packageResolverChain_maxResolutionDepth.setLowerBound(0);
    packageResolverChain_maxResolutionDepth.setUpperBound(1);
    packageResolverChain_maxResolutionDepth.setDefaultValueLiteral("-1");
    packageResolverChainClass.getEStructuralFeatures().push(packageResolverChain_maxResolutionDepth);
    FennecuiPackage.Literals.PACKAGE_RESOLVER_CHAIN__MAX_RESOLUTION_DEPTH = packageResolverChain_maxResolutionDepth;
    const packageResolverChain_resolvers = new BasicEReference();
    packageResolverChain_resolvers.setContainment(true);
    packageResolverChain_resolvers.setName("resolvers");
    packageResolverChain_resolvers.setLowerBound(0);
    packageResolverChain_resolvers.setUpperBound(-1);
    packageResolverChainClass.getEStructuralFeatures().push(packageResolverChain_resolvers);
    FennecuiPackage.Literals.PACKAGE_RESOLVER_CHAIN__RESOLVERS = packageResolverChain_resolvers;
    const packageResolverClass = new BasicEClass();
    packageResolverClass.setName("PackageResolver");
    packageResolverClass.setAbstract(false);
    packageResolverClass.setInterface(false);
    this.getEClassifiers().push(packageResolverClass);
    packageResolverClass.setEPackage(this);
    FennecuiPackage.Literals.PACKAGE_RESOLVER = packageResolverClass;
    const packageResolver_name = new BasicEAttribute();
    packageResolver_name.setName("name");
    packageResolver_name.setLowerBound(0);
    packageResolver_name.setUpperBound(1);
    packageResolverClass.getEStructuralFeatures().push(packageResolver_name);
    FennecuiPackage.Literals.PACKAGE_RESOLVER__NAME = packageResolver_name;
    const packageResolver_kind = new BasicEAttribute();
    packageResolver_kind.setName("kind");
    packageResolver_kind.setLowerBound(0);
    packageResolver_kind.setUpperBound(1);
    packageResolverClass.getEStructuralFeatures().push(packageResolver_kind);
    FennecuiPackage.Literals.PACKAGE_RESOLVER__KIND = packageResolver_kind;
    const packageResolver_enabled = new BasicEAttribute();
    packageResolver_enabled.setName("enabled");
    packageResolver_enabled.setLowerBound(0);
    packageResolver_enabled.setUpperBound(1);
    packageResolver_enabled.setDefaultValueLiteral("true");
    packageResolverClass.getEStructuralFeatures().push(packageResolver_enabled);
    FennecuiPackage.Literals.PACKAGE_RESOLVER__ENABLED = packageResolver_enabled;
    const packageResolver_baseUrl = new BasicEAttribute();
    packageResolver_baseUrl.setName("baseUrl");
    packageResolver_baseUrl.setLowerBound(0);
    packageResolver_baseUrl.setUpperBound(1);
    packageResolverClass.getEStructuralFeatures().push(packageResolver_baseUrl);
    FennecuiPackage.Literals.PACKAGE_RESOLVER__BASE_URL = packageResolver_baseUrl;
    const packageResolver_scopeName = new BasicEAttribute();
    packageResolver_scopeName.setName("scopeName");
    packageResolver_scopeName.setLowerBound(0);
    packageResolver_scopeName.setUpperBound(1);
    packageResolverClass.getEStructuralFeatures().push(packageResolver_scopeName);
    FennecuiPackage.Literals.PACKAGE_RESOLVER__SCOPE_NAME = packageResolver_scopeName;
    const packageResolver_stage = new BasicEAttribute();
    packageResolver_stage.setName("stage");
    packageResolver_stage.setLowerBound(0);
    packageResolver_stage.setUpperBound(1);
    packageResolver_stage.setDefaultValueLiteral("release");
    packageResolverClass.getEStructuralFeatures().push(packageResolver_stage);
    FennecuiPackage.Literals.PACKAGE_RESOLVER__STAGE = packageResolver_stage;
    const packageResolver_token = new BasicEAttribute();
    packageResolver_token.setName("token");
    packageResolver_token.setLowerBound(0);
    packageResolver_token.setUpperBound(1);
    packageResolverClass.getEStructuralFeatures().push(packageResolver_token);
    FennecuiPackage.Literals.PACKAGE_RESOLVER__TOKEN = packageResolver_token;
    const atlasConnectionClass = new BasicEClass();
    atlasConnectionClass.setName("AtlasConnection");
    atlasConnectionClass.setAbstract(false);
    atlasConnectionClass.setInterface(false);
    this.getEClassifiers().push(atlasConnectionClass);
    atlasConnectionClass.setEPackage(this);
    FennecuiPackage.Literals.ATLAS_CONNECTION = atlasConnectionClass;
    const atlasConnection_name = new BasicEAttribute();
    atlasConnection_name.setName("name");
    atlasConnection_name.setLowerBound(0);
    atlasConnection_name.setUpperBound(1);
    atlasConnectionClass.getEStructuralFeatures().push(atlasConnection_name);
    FennecuiPackage.Literals.ATLAS_CONNECTION__NAME = atlasConnection_name;
    const atlasConnection_baseUrl = new BasicEAttribute();
    atlasConnection_baseUrl.setName("baseUrl");
    atlasConnection_baseUrl.setLowerBound(1);
    atlasConnection_baseUrl.setUpperBound(1);
    atlasConnectionClass.getEStructuralFeatures().push(atlasConnection_baseUrl);
    FennecuiPackage.Literals.ATLAS_CONNECTION__BASE_URL = atlasConnection_baseUrl;
    const atlasConnection_scopeName = new BasicEAttribute();
    atlasConnection_scopeName.setName("scopeName");
    atlasConnection_scopeName.setLowerBound(1);
    atlasConnection_scopeName.setUpperBound(1);
    atlasConnectionClass.getEStructuralFeatures().push(atlasConnection_scopeName);
    FennecuiPackage.Literals.ATLAS_CONNECTION__SCOPE_NAME = atlasConnection_scopeName;
    const atlasConnection_token = new BasicEAttribute();
    atlasConnection_token.setName("token");
    atlasConnection_token.setLowerBound(0);
    atlasConnection_token.setUpperBound(1);
    atlasConnectionClass.getEStructuralFeatures().push(atlasConnection_token);
    FennecuiPackage.Literals.ATLAS_CONNECTION__TOKEN = atlasConnection_token;
    const atlasConnection_authKind = new BasicEAttribute();
    atlasConnection_authKind.setName("authKind");
    atlasConnection_authKind.setLowerBound(0);
    atlasConnection_authKind.setUpperBound(1);
    atlasConnectionClass.getEStructuralFeatures().push(atlasConnection_authKind);
    FennecuiPackage.Literals.ATLAS_CONNECTION__AUTH_KIND = atlasConnection_authKind;
    const atlasConnection_user = new BasicEAttribute();
    atlasConnection_user.setName("user");
    atlasConnection_user.setLowerBound(0);
    atlasConnection_user.setUpperBound(1);
    atlasConnectionClass.getEStructuralFeatures().push(atlasConnection_user);
    FennecuiPackage.Literals.ATLAS_CONNECTION__USER = atlasConnection_user;
    const atlasConnection_autoConnect = new BasicEAttribute();
    atlasConnection_autoConnect.setName("autoConnect");
    atlasConnection_autoConnect.setLowerBound(0);
    atlasConnection_autoConnect.setUpperBound(1);
    atlasConnection_autoConnect.setDefaultValueLiteral("true");
    atlasConnectionClass.getEStructuralFeatures().push(atlasConnection_autoConnect);
    FennecuiPackage.Literals.ATLAS_CONNECTION__AUTO_CONNECT = atlasConnection_autoConnect;
    const atlasConnection_enabled = new BasicEAttribute();
    atlasConnection_enabled.setName("enabled");
    atlasConnection_enabled.setLowerBound(0);
    atlasConnection_enabled.setUpperBound(1);
    atlasConnection_enabled.setDefaultValueLiteral("true");
    atlasConnectionClass.getEStructuralFeatures().push(atlasConnection_enabled);
    FennecuiPackage.Literals.ATLAS_CONNECTION__ENABLED = atlasConnection_enabled;
    const customIconDefinitionClass = new BasicEClass();
    customIconDefinitionClass.setName("CustomIconDefinition");
    customIconDefinitionClass.setAbstract(false);
    customIconDefinitionClass.setInterface(false);
    this.getEClassifiers().push(customIconDefinitionClass);
    customIconDefinitionClass.setEPackage(this);
    FennecuiPackage.Literals.CUSTOM_ICON_DEFINITION = customIconDefinitionClass;
    const customIconDefinition_id = new BasicEAttribute();
    customIconDefinition_id.setName("id");
    customIconDefinition_id.setLowerBound(1);
    customIconDefinition_id.setUpperBound(1);
    customIconDefinitionClass.getEStructuralFeatures().push(customIconDefinition_id);
    FennecuiPackage.Literals.CUSTOM_ICON_DEFINITION__ID = customIconDefinition_id;
    const customIconDefinition_label = new BasicEAttribute();
    customIconDefinition_label.setName("label");
    customIconDefinition_label.setLowerBound(0);
    customIconDefinition_label.setUpperBound(1);
    customIconDefinitionClass.getEStructuralFeatures().push(customIconDefinition_label);
    FennecuiPackage.Literals.CUSTOM_ICON_DEFINITION__LABEL = customIconDefinition_label;
    const customIconDefinition_category = new BasicEAttribute();
    customIconDefinition_category.setName("category");
    customIconDefinition_category.setLowerBound(0);
    customIconDefinition_category.setUpperBound(1);
    customIconDefinitionClass.getEStructuralFeatures().push(customIconDefinition_category);
    FennecuiPackage.Literals.CUSTOM_ICON_DEFINITION__CATEGORY = customIconDefinition_category;
    const customIconDefinition_dataUrl = new BasicEAttribute();
    customIconDefinition_dataUrl.setName("dataUrl");
    customIconDefinition_dataUrl.setLowerBound(0);
    customIconDefinition_dataUrl.setUpperBound(1);
    customIconDefinitionClass.getEStructuralFeatures().push(customIconDefinition_dataUrl);
    FennecuiPackage.Literals.CUSTOM_ICON_DEFINITION__DATA_URL = customIconDefinition_dataUrl;
    const customIconDefinition_keywords = new BasicEAttribute();
    customIconDefinition_keywords.setName("keywords");
    customIconDefinition_keywords.setLowerBound(0);
    customIconDefinition_keywords.setUpperBound(1);
    customIconDefinitionClass.getEStructuralFeatures().push(customIconDefinition_keywords);
    FennecuiPackage.Literals.CUSTOM_ICON_DEFINITION__KEYWORDS = customIconDefinition_keywords;
    const patternKindEnumType = new BasicEEnum();
    patternKindEnumType.setName("PatternKind");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("GLOB");
      literal.setValue(0);
      literal.setLiteral("GLOB");
      literal.setInstance(PatternKind.GLOB);
      patternKindEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("REGEX");
      literal.setValue(1);
      literal.setLiteral("REGEX");
      literal.setInstance(PatternKind.REGEX);
      patternKindEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("SUFFIX");
      literal.setValue(2);
      literal.setLiteral("SUFFIX");
      literal.setInstance(PatternKind.SUFFIX);
      patternKindEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("PREFIX");
      literal.setValue(3);
      literal.setLiteral("PREFIX");
      literal.setInstance(PatternKind.PREFIX);
      patternKindEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Kind of file pattern used for resource discovery.");
      patternKindEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.PATTERN_KIND = patternKindEnumType;
    this.getEClassifiers().push(patternKindEnumType);
    const iconLibraryEnumType = new BasicEEnum();
    iconLibraryEnumType.setName("IconLibrary");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("MATERIAL_SYMBOLS");
      literal.setValue(0);
      literal.setLiteral("MATERIAL_SYMBOLS");
      literal.setInstance(IconLibrary.MATERIAL_SYMBOLS);
      iconLibraryEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("FONT_AWESOME");
      literal.setValue(1);
      literal.setLiteral("FONT_AWESOME");
      literal.setInstance(IconLibrary.FONT_AWESOME);
      iconLibraryEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("LUCIDE");
      literal.setValue(2);
      literal.setLiteral("LUCIDE");
      literal.setInstance(IconLibrary.LUCIDE);
      iconLibraryEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("CUSTOM");
      literal.setValue(3);
      literal.setLiteral("CUSTOM");
      literal.setInstance(IconLibrary.CUSTOM);
      iconLibraryEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Known icon libraries for UI rendering.");
      iconLibraryEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.ICON_LIBRARY = iconLibraryEnumType;
    this.getEClassifiers().push(iconLibraryEnumType);
    const labelModeEnumType = new BasicEEnum();
    labelModeEnumType.setName("LabelMode");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("ID");
      literal.setValue(0);
      literal.setLiteral("ID");
      literal.setInstance(LabelMode.ID);
      labelModeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("NAME");
      literal.setValue(1);
      literal.setLiteral("NAME");
      literal.setInstance(LabelMode.NAME);
      labelModeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("TEMPLATE");
      literal.setValue(2);
      literal.setLiteral("TEMPLATE");
      literal.setInstance(LabelMode.TEMPLATE);
      labelModeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("OCL");
      literal.setValue(3);
      literal.setLiteral("OCL");
      literal.setInstance(LabelMode.OCL);
      labelModeEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Strategy for computing object labels in the UI.");
      labelModeEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.LABEL_MODE = labelModeEnumType;
    this.getEClassifiers().push(labelModeEnumType);
    const mappingScopeEnumType = new BasicEEnum();
    mappingScopeEnumType.setName("MappingScope");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("TYPE_ONLY");
      literal.setValue(0);
      literal.setLiteral("TYPE_ONLY");
      literal.setInstance(MappingScope.TYPE_ONLY);
      mappingScopeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("TYPE_AND_SUBTYPES");
      literal.setValue(1);
      literal.setLiteral("TYPE_AND_SUBTYPES");
      literal.setInstance(MappingScope.TYPE_AND_SUBTYPES);
      mappingScopeEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Scope for type-based rules: exact type or including subtypes.");
      mappingScopeEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.MAPPING_SCOPE = mappingScopeEnumType;
    this.getEClassifiers().push(mappingScopeEnumType);
    const filterTypeEnumType = new BasicEEnum();
    filterTypeEnumType.setName("FilterType");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("ECLASS_TYPE");
      literal.setValue(0);
      literal.setLiteral("ECLASS_TYPE");
      literal.setInstance(FilterType.ECLASS_TYPE);
      filterTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("ELEMENT");
      literal.setValue(1);
      literal.setLiteral("ELEMENT");
      literal.setInstance(FilterType.ELEMENT);
      filterTypeEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Type of tree view filter.");
      filterTypeEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.FILTER_TYPE = filterTypeEnumType;
    this.getEClassifiers().push(filterTypeEnumType);
    const fontWeightEnumType = new BasicEEnum();
    fontWeightEnumType.setName("FontWeight");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("NORMAL");
      literal.setValue(0);
      literal.setLiteral("NORMAL");
      literal.setInstance(FontWeight.NORMAL);
      fontWeightEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("BOLD");
      literal.setValue(1);
      literal.setLiteral("BOLD");
      literal.setInstance(FontWeight.BOLD);
      fontWeightEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Font weight for text styling.");
      fontWeightEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.FONT_WEIGHT = fontWeightEnumType;
    this.getEClassifiers().push(fontWeightEnumType);
    const sortDirectionEnumType = new BasicEEnum();
    sortDirectionEnumType.setName("SortDirection");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("ASC");
      literal.setValue(0);
      literal.setLiteral("ASC");
      literal.setInstance(SortDirection.ASC);
      sortDirectionEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("DESC");
      literal.setValue(1);
      literal.setLiteral("DESC");
      literal.setInstance(SortDirection.DESC);
      sortDirectionEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Direction for sorting operations.");
      sortDirectionEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.SORT_DIRECTION = sortDirectionEnumType;
    this.getEClassifiers().push(sortDirectionEnumType);
    const visibilityEnumType = new BasicEEnum();
    visibilityEnumType.setName("Visibility");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("DEFAULT");
      literal.setValue(0);
      literal.setLiteral("DEFAULT");
      literal.setInstance(Visibility.DEFAULT);
      visibilityEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("VISIBLE");
      literal.setValue(1);
      literal.setLiteral("VISIBLE");
      literal.setInstance(Visibility.VISIBLE);
      visibilityEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("HIDDEN");
      literal.setValue(2);
      literal.setLiteral("HIDDEN");
      literal.setInstance(Visibility.HIDDEN);
      visibilityEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Visibility state for inspector features.");
      visibilityEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.VISIBILITY = visibilityEnumType;
    this.getEClassifiers().push(visibilityEnumType);
    const actionScopeEnumType = new BasicEEnum();
    actionScopeEnumType.setName("ActionScope");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("OBJECT");
      literal.setValue(0);
      literal.setLiteral("OBJECT");
      literal.setInstance(ActionScope.OBJECT);
      actionScopeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("EDITOR");
      literal.setValue(1);
      literal.setLiteral("EDITOR");
      literal.setInstance(ActionScope.EDITOR);
      actionScopeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("BOTH");
      literal.setValue(2);
      literal.setLiteral("BOTH");
      literal.setInstance(ActionScope.BOTH);
      actionScopeEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Context where a quick action is available.");
      actionScopeEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.ACTION_SCOPE = actionScopeEnumType;
    this.getEClassifiers().push(actionScopeEnumType);
    const actionTypeEnumType = new BasicEEnum();
    actionTypeEnumType.setName("ActionType");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("QUERY");
      literal.setValue(0);
      literal.setLiteral("QUERY");
      literal.setInstance(ActionType.QUERY);
      actionTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("VALIDATION");
      literal.setValue(1);
      literal.setLiteral("VALIDATION");
      literal.setInstance(ActionType.VALIDATION);
      actionTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("DOCUMENTATION");
      literal.setValue(2);
      literal.setLiteral("DOCUMENTATION");
      literal.setInstance(ActionType.DOCUMENTATION);
      actionTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("TRANSFORMATION");
      literal.setValue(3);
      literal.setLiteral("TRANSFORMATION");
      literal.setInstance(ActionType.TRANSFORMATION);
      actionTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("CUSTOM");
      literal.setValue(4);
      literal.setLiteral("CUSTOM");
      literal.setInstance(ActionType.CUSTOM);
      actionTypeEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Classification of action purpose.");
      actionTypeEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.ACTION_TYPE = actionTypeEnumType;
    this.getEClassifiers().push(actionTypeEnumType);
    const httpMethodEnumType = new BasicEEnum();
    httpMethodEnumType.setName("HttpMethod");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("GET");
      literal.setValue(0);
      literal.setLiteral("GET");
      literal.setInstance(HttpMethod.GET);
      httpMethodEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("POST");
      literal.setValue(1);
      literal.setLiteral("POST");
      literal.setInstance(HttpMethod.POST);
      httpMethodEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("PUT");
      literal.setValue(2);
      literal.setLiteral("PUT");
      literal.setInstance(HttpMethod.PUT);
      httpMethodEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("PATCH");
      literal.setValue(3);
      literal.setLiteral("PATCH");
      literal.setInstance(HttpMethod.PATCH);
      httpMethodEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("DELETE");
      literal.setValue(4);
      literal.setLiteral("DELETE");
      literal.setInstance(HttpMethod.DELETE);
      httpMethodEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "HTTP method for remote action endpoints.");
      httpMethodEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.HTTP_METHOD = httpMethodEnumType;
    this.getEClassifiers().push(httpMethodEnumType);
    const serializationTypeEnumType = new BasicEEnum();
    serializationTypeEnumType.setName("SerializationType");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("QUERY_PARAMS");
      literal.setValue(0);
      literal.setLiteral("QUERY_PARAMS");
      literal.setInstance(SerializationType.QUERY_PARAMS);
      serializationTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("JSON_BODY");
      literal.setValue(1);
      literal.setLiteral("JSON_BODY");
      literal.setInstance(SerializationType.JSON_BODY);
      serializationTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("XMI_BODY");
      literal.setValue(2);
      literal.setLiteral("XMI_BODY");
      literal.setInstance(SerializationType.XMI_BODY);
      serializationTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("MULTIPART");
      literal.setValue(3);
      literal.setLiteral("MULTIPART");
      literal.setInstance(SerializationType.MULTIPART);
      serializationTypeEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "How action input data is serialized for remote transport.");
      serializationTypeEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.SERIALIZATION_TYPE = serializationTypeEnumType;
    this.getEClassifiers().push(serializationTypeEnumType);
    const authTypeEnumType = new BasicEEnum();
    authTypeEnumType.setName("AuthType");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("NONE");
      literal.setValue(0);
      literal.setLiteral("NONE");
      literal.setInstance(AuthType.NONE);
      authTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("BASIC");
      literal.setValue(1);
      literal.setLiteral("BASIC");
      literal.setInstance(AuthType.BASIC);
      authTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("BEARER");
      literal.setValue(2);
      literal.setLiteral("BEARER");
      literal.setInstance(AuthType.BEARER);
      authTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("API_KEY");
      literal.setValue(3);
      literal.setLiteral("API_KEY");
      literal.setInstance(AuthType.API_KEY);
      authTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("OAUTH2");
      literal.setValue(4);
      literal.setLiteral("OAUTH2");
      literal.setInstance(AuthType.OAUTH2);
      authTypeEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Authentication method for remote action endpoints.");
      authTypeEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.AUTH_TYPE = authTypeEnumType;
    this.getEClassifiers().push(authTypeEnumType);
    const executionModeEnumType = new BasicEEnum();
    executionModeEnumType.setName("ExecutionMode");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("SYNC");
      literal.setValue(0);
      literal.setLiteral("SYNC");
      literal.setInstance(ExecutionMode.SYNC);
      executionModeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("ASYNC");
      literal.setValue(1);
      literal.setLiteral("ASYNC");
      literal.setInstance(ExecutionMode.ASYNC);
      executionModeEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Whether a remote action is executed synchronously or asynchronously.");
      executionModeEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.EXECUTION_MODE = executionModeEnumType;
    this.getEClassifiers().push(executionModeEnumType);
    const parameterTypeEnumType = new BasicEEnum();
    parameterTypeEnumType.setName("ParameterType");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("STRING");
      literal.setValue(0);
      literal.setLiteral("STRING");
      literal.setInstance(ParameterType.STRING);
      parameterTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("NUMBER");
      literal.setValue(1);
      literal.setLiteral("NUMBER");
      literal.setInstance(ParameterType.NUMBER);
      parameterTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("BOOLEAN");
      literal.setValue(2);
      literal.setLiteral("BOOLEAN");
      literal.setInstance(ParameterType.BOOLEAN);
      parameterTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("DATE");
      literal.setValue(3);
      literal.setLiteral("DATE");
      literal.setInstance(ParameterType.DATE);
      parameterTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("ENUM");
      literal.setValue(4);
      literal.setLiteral("ENUM");
      literal.setInstance(ParameterType.ENUM);
      parameterTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("FILE");
      literal.setValue(5);
      literal.setLiteral("FILE");
      literal.setInstance(ParameterType.FILE);
      parameterTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("ECLASS_REF");
      literal.setValue(6);
      literal.setLiteral("ECLASS_REF");
      literal.setInstance(ParameterType.ECLASS_REF);
      parameterTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("EOBJECT_REF");
      literal.setValue(7);
      literal.setLiteral("EOBJECT_REF");
      literal.setInstance(ParameterType.EOBJECT_REF);
      parameterTypeEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Data type of an action parameter.");
      parameterTypeEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.PARAMETER_TYPE = parameterTypeEnumType;
    this.getEClassifiers().push(parameterTypeEnumType);
    const returnTypeEnumType = new BasicEEnum();
    returnTypeEnumType.setName("ReturnType");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("FILE");
      literal.setValue(0);
      literal.setLiteral("FILE");
      literal.setInstance(ReturnType.FILE);
      returnTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("VALIDATION_MESSAGES");
      literal.setValue(1);
      literal.setLiteral("VALIDATION_MESSAGES");
      literal.setInstance(ReturnType.VALIDATION_MESSAGES);
      returnTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("MARKDOWN");
      literal.setValue(2);
      literal.setLiteral("MARKDOWN");
      literal.setInstance(ReturnType.MARKDOWN);
      returnTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("XMI");
      literal.setValue(3);
      literal.setLiteral("XMI");
      literal.setInstance(ReturnType.XMI);
      returnTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("JSON");
      literal.setValue(4);
      literal.setLiteral("JSON");
      literal.setInstance(ReturnType.JSON);
      returnTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("HTML");
      literal.setValue(5);
      literal.setLiteral("HTML");
      literal.setInstance(ReturnType.HTML);
      returnTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("IMAGE");
      literal.setValue(6);
      literal.setLiteral("IMAGE");
      literal.setInstance(ReturnType.IMAGE);
      returnTypeEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Type of artifact returned by an action.");
      returnTypeEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.RETURN_TYPE = returnTypeEnumType;
    this.getEClassifiers().push(returnTypeEnumType);
    const fileHandlingEnumType = new BasicEEnum();
    fileHandlingEnumType.setName("FileHandling");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("DOWNLOAD");
      literal.setValue(0);
      literal.setLiteral("DOWNLOAD");
      literal.setInstance(FileHandling.DOWNLOAD);
      fileHandlingEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("WORKSPACE_SAVE");
      literal.setValue(1);
      literal.setLiteral("WORKSPACE_SAVE");
      literal.setInstance(FileHandling.WORKSPACE_SAVE);
      fileHandlingEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("OPEN");
      literal.setValue(2);
      literal.setLiteral("OPEN");
      literal.setInstance(FileHandling.OPEN);
      fileHandlingEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("AUTO");
      literal.setValue(3);
      literal.setLiteral("AUTO");
      literal.setInstance(FileHandling.AUTO);
      fileHandlingEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "How a file artifact should be handled after action execution.");
      fileHandlingEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.FILE_HANDLING = fileHandlingEnumType;
    this.getEClassifiers().push(fileHandlingEnumType);
    const xmiImportModeEnumType = new BasicEEnum();
    xmiImportModeEnumType.setName("XmiImportMode");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("NEW_RESOURCE");
      literal.setValue(0);
      literal.setLiteral("NEW_RESOURCE");
      literal.setInstance(XmiImportMode.NEW_RESOURCE);
      xmiImportModeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("REPLACE_RESOURCE");
      literal.setValue(1);
      literal.setLiteral("REPLACE_RESOURCE");
      literal.setInstance(XmiImportMode.REPLACE_RESOURCE);
      xmiImportModeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("MERGE_INTO_EXISTING");
      literal.setValue(2);
      literal.setLiteral("MERGE_INTO_EXISTING");
      literal.setInstance(XmiImportMode.MERGE_INTO_EXISTING);
      xmiImportModeEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "How XMI result artifacts are imported into the working resource set.");
      xmiImportModeEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.XMI_IMPORT_MODE = xmiImportModeEnumType;
    this.getEClassifiers().push(xmiImportModeEnumType);
    const executionEnvironmentEnumType = new BasicEEnum();
    executionEnvironmentEnumType.setName("ExecutionEnvironment");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("MAIN_THREAD");
      literal.setValue(0);
      literal.setLiteral("MAIN_THREAD");
      literal.setInstance(ExecutionEnvironment.MAIN_THREAD);
      executionEnvironmentEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("WEB_WORKER");
      literal.setValue(1);
      literal.setLiteral("WEB_WORKER");
      literal.setInstance(ExecutionEnvironment.WEB_WORKER);
      executionEnvironmentEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Execution environment for internal action handlers.");
      executionEnvironmentEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.EXECUTION_ENVIRONMENT = executionEnvironmentEnumType;
    this.getEClassifiers().push(executionEnvironmentEnumType);
    const lifecycleEventTypeEnumType = new BasicEEnum();
    lifecycleEventTypeEnumType.setName("LifecycleEventType");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("WORKSPACE_OPENED");
      literal.setValue(0);
      literal.setLiteral("WORKSPACE_OPENED");
      literal.setInstance(LifecycleEventType.WORKSPACE_OPENED);
      lifecycleEventTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("WORKSPACE_CLOSED");
      literal.setValue(1);
      literal.setLiteral("WORKSPACE_CLOSED");
      literal.setInstance(LifecycleEventType.WORKSPACE_CLOSED);
      lifecycleEventTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("PERSPECTIVE_CHANGED");
      literal.setValue(2);
      literal.setLiteral("PERSPECTIVE_CHANGED");
      literal.setInstance(LifecycleEventType.PERSPECTIVE_CHANGED);
      lifecycleEventTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("FILE_SAVED");
      literal.setValue(3);
      literal.setLiteral("FILE_SAVED");
      literal.setInstance(LifecycleEventType.FILE_SAVED);
      lifecycleEventTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("FILE_OPENED");
      literal.setValue(4);
      literal.setLiteral("FILE_OPENED");
      literal.setInstance(LifecycleEventType.FILE_OPENED);
      lifecycleEventTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("MODEL_LOADED");
      literal.setValue(5);
      literal.setLiteral("MODEL_LOADED");
      literal.setInstance(LifecycleEventType.MODEL_LOADED);
      lifecycleEventTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("MODEL_UNLOADED");
      literal.setValue(6);
      literal.setLiteral("MODEL_UNLOADED");
      literal.setInstance(LifecycleEventType.MODEL_UNLOADED);
      lifecycleEventTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("VALIDATION_COMPLETED");
      literal.setValue(7);
      literal.setLiteral("VALIDATION_COMPLETED");
      literal.setInstance(LifecycleEventType.VALIDATION_COMPLETED);
      lifecycleEventTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("EDITOR_ACTIVATED");
      literal.setValue(8);
      literal.setLiteral("EDITOR_ACTIVATED");
      literal.setInstance(LifecycleEventType.EDITOR_ACTIVATED);
      lifecycleEventTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("EDITOR_DEACTIVATED");
      literal.setValue(9);
      literal.setLiteral("EDITOR_DEACTIVATED");
      literal.setInstance(LifecycleEventType.EDITOR_DEACTIVATED);
      lifecycleEventTypeEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Application lifecycle events that can trigger actions.");
      lifecycleEventTypeEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.LIFECYCLE_EVENT_TYPE = lifecycleEventTypeEnumType;
    this.getEClassifiers().push(lifecycleEventTypeEnumType);
    const domainChangeTypeEnumType = new BasicEEnum();
    domainChangeTypeEnumType.setName("DomainChangeType");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("CREATE");
      literal.setValue(0);
      literal.setLiteral("CREATE");
      literal.setInstance(DomainChangeType.CREATE);
      domainChangeTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("DELETE");
      literal.setValue(1);
      literal.setLiteral("DELETE");
      literal.setInstance(DomainChangeType.DELETE);
      domainChangeTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("SET");
      literal.setValue(2);
      literal.setLiteral("SET");
      literal.setInstance(DomainChangeType.SET);
      domainChangeTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("ADD");
      literal.setValue(3);
      literal.setLiteral("ADD");
      literal.setInstance(DomainChangeType.ADD);
      domainChangeTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("REMOVE");
      literal.setValue(4);
      literal.setLiteral("REMOVE");
      literal.setInstance(DomainChangeType.REMOVE);
      domainChangeTypeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("MOVE");
      literal.setValue(5);
      literal.setLiteral("MOVE");
      literal.setInstance(DomainChangeType.MOVE);
      domainChangeTypeEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Type of domain model change that can trigger actions.");
      domainChangeTypeEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.DOMAIN_CHANGE_TYPE = domainChangeTypeEnumType;
    this.getEClassifiers().push(domainChangeTypeEnumType);
    const executeModeEnumType = new BasicEEnum();
    executeModeEnumType.setName("ExecuteMode");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("ALL");
      literal.setValue(0);
      literal.setLiteral("ALL");
      literal.setInstance(ExecuteMode.ALL);
      executeModeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("FIRST_MATCH");
      literal.setValue(1);
      literal.setLiteral("FIRST_MATCH");
      literal.setInstance(ExecuteMode.FIRST_MATCH);
      executeModeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("SEQUENTIAL");
      literal.setValue(2);
      literal.setLiteral("SEQUENTIAL");
      literal.setInstance(ExecuteMode.SEQUENTIAL);
      executeModeEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "How multiple actions in an event mapping are executed.");
      executeModeEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.EXECUTE_MODE = executeModeEnumType;
    this.getEClassifiers().push(executeModeEnumType);
    const modelSourceKindEnumType = new BasicEEnum();
    modelSourceKindEnumType.setName("ModelSourceKind");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("ECORE");
      literal.setValue(0);
      literal.setLiteral("ECORE");
      literal.setInstance(ModelSourceKind.ECORE);
      modelSourceKindEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("GENMODEL");
      literal.setValue(1);
      literal.setLiteral("GENMODEL");
      literal.setInstance(ModelSourceKind.GENMODEL);
      modelSourceKindEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("XMI");
      literal.setValue(2);
      literal.setLiteral("XMI");
      literal.setInstance(ModelSourceKind.XMI);
      modelSourceKindEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("EMF_PACKAGE_CLASS");
      literal.setValue(3);
      literal.setLiteral("EMF_PACKAGE_CLASS");
      literal.setInstance(ModelSourceKind.EMF_PACKAGE_CLASS);
      modelSourceKindEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("CUSTOM");
      literal.setValue(4);
      literal.setLiteral("CUSTOM");
      literal.setInstance(ModelSourceKind.CUSTOM);
      modelSourceKindEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Kind of model source for bootstrapping the editor's internal model factory.");
      modelSourceKindEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.MODEL_SOURCE_KIND = modelSourceKindEnumType;
    this.getEClassifiers().push(modelSourceKindEnumType);
    const resolutionStrategyEnumType = new BasicEEnum();
    resolutionStrategyEnumType.setName("ResolutionStrategy");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("RELATIVE_TO_CONFIG");
      literal.setValue(0);
      literal.setLiteral("RELATIVE_TO_CONFIG");
      literal.setInstance(ResolutionStrategy.RELATIVE_TO_CONFIG);
      resolutionStrategyEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("RELATIVE_TO_WORKSPACE");
      literal.setValue(1);
      literal.setLiteral("RELATIVE_TO_WORKSPACE");
      literal.setInstance(ResolutionStrategy.RELATIVE_TO_WORKSPACE);
      resolutionStrategyEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("ABSOLUTE_OR_URI");
      literal.setValue(2);
      literal.setLiteral("ABSOLUTE_OR_URI");
      literal.setInstance(ResolutionStrategy.ABSOLUTE_OR_URI);
      resolutionStrategyEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Strategy for resolving relative paths and URIs.");
      resolutionStrategyEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.RESOLUTION_STRATEGY = resolutionStrategyEnumType;
    this.getEClassifiers().push(resolutionStrategyEnumType);
    const selectionModeEnumType = new BasicEEnum();
    selectionModeEnumType.setName("SelectionMode");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("DEFAULT_ALL");
      literal.setValue(0);
      literal.setLiteral("DEFAULT_ALL");
      literal.setInstance(SelectionMode.DEFAULT_ALL);
      selectionModeEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("FILTERED_ONLY");
      literal.setValue(1);
      literal.setLiteral("FILTERED_ONLY");
      literal.setInstance(SelectionMode.FILTERED_ONLY);
      selectionModeEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Mode for candidate selection when setting references.");
      selectionModeEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.SELECTION_MODE = selectionModeEnumType;
    this.getEClassifiers().push(selectionModeEnumType);
    const panelLocationEnumType = new BasicEEnum();
    panelLocationEnumType.setName("PanelLocation");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("PRIMARY");
      literal.setValue(0);
      literal.setLiteral("PRIMARY");
      literal.setInstance(PanelLocation.PRIMARY);
      panelLocationEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("SECONDARY");
      literal.setValue(1);
      literal.setLiteral("SECONDARY");
      literal.setInstance(PanelLocation.SECONDARY);
      panelLocationEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("BOTTOM");
      literal.setValue(2);
      literal.setLiteral("BOTTOM");
      literal.setInstance(PanelLocation.BOTTOM);
      panelLocationEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Available locations for panels in the layout.");
      panelLocationEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.PANEL_LOCATION = panelLocationEnumType;
    this.getEClassifiers().push(panelLocationEnumType);
    const packageResolverKindEnumType = new BasicEEnum();
    packageResolverKindEnumType.setName("PackageResolverKind");
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("LOCAL");
      literal.setValue(0);
      literal.setLiteral("LOCAL");
      literal.setInstance(PackageResolverKind.LOCAL);
      packageResolverKindEnumType.addLiteral(literal);
    }
    {
      const literal = new BasicEEnumLiteral();
      literal.setName("MODEL_ATLAS");
      literal.setValue(1);
      literal.setLiteral("MODEL_ATLAS");
      literal.setInstance(PackageResolverKind.MODEL_ATLAS);
      packageResolverKindEnumType.addLiteral(literal);
    }
    {
      const annotation = new BasicEAnnotation();
      annotation.setSource("http://www.eclipse.org/emf/2002/GenModel");
      annotation.getDetails().putByKey("documentation", "Kind of package resolver for cascaded EPackage resolution.");
      packageResolverKindEnumType.getEAnnotations().push(annotation);
    }
    FennecuiPackage.Literals.PACKAGE_RESOLVER_KIND = packageResolverKindEnumType;
    this.getEClassifiers().push(packageResolverKindEnumType);
    FennecuiPackage.Literals.CWM_WORKSPACE_CONFIG.getESuperTypes().push(FennecuiPackage.Literals.EDITOR_CONFIG);
    FennecuiPackage.Literals.UTF8_ICON.getESuperTypes().push(FennecuiPackage.Literals.ICON_SPEC);
    FennecuiPackage.Literals.LIBRARY_ICON.getESuperTypes().push(FennecuiPackage.Literals.ICON_SPEC);
    FennecuiPackage.Literals.QUICK_ACTION.getESuperTypes().push(FennecuiPackage.Literals.ABSTRACT_ACTION);
    FennecuiPackage.Literals.INTERNAL_ACTION.getESuperTypes().push(FennecuiPackage.Literals.ABSTRACT_ACTION);
    FennecuiPackage.Literals.REMOTE_ACTION.getESuperTypes().push(FennecuiPackage.Literals.ABSTRACT_ACTION);
    FennecuiPackage.Literals.LIFECYCLE_EVENT.getESuperTypes().push(FennecuiPackage.Literals.EVENT_SPEC);
    FennecuiPackage.Literals.DOMAIN_EVENT.getESuperTypes().push(FennecuiPackage.Literals.EVENT_SPEC);
    FennecuiPackage.Literals.CUSTOM_EVENT.getESuperTypes().push(FennecuiPackage.Literals.EVENT_SPEC);
    FennecuiPackage.Literals.EDITOR_CONFIG__ID.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.EDITOR_CONFIG__NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.EDITOR_CONFIG__DESCRIPTION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.EDITOR_CONFIG__CONFIG_FILE_EXTENSIONS.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.EDITOR_CONFIG__ENABLED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.EDITOR_CONFIG__MODEL_SOURCES.setEType(FennecuiPackage.Literals.MODEL_SOURCE);
    FennecuiPackage.Literals.EDITOR_CONFIG__MODEL_REPOSITORIES.setEType(FennecuiPackage.Literals.MODEL_REPOSITORY);
    FennecuiPackage.Literals.EDITOR_CONFIG__INSTANCE_SOURCES.setEType(FennecuiPackage.Literals.INSTANCE_SOURCE);
    FennecuiPackage.Literals.EDITOR_CONFIG__IMPORT_RULES.setEType(FennecuiPackage.Literals.IMPORT_RULE);
    FennecuiPackage.Literals.EDITOR_CONFIG__LOAD_PROFILES.setEType(FennecuiPackage.Literals.LOAD_PROFILE);
    FennecuiPackage.Literals.EDITOR_CONFIG__EDITOR_BINDINGS.setEType(FennecuiPackage.Literals.EDITOR_BINDING);
    FennecuiPackage.Literals.EDITOR_CONFIG__ICON_MAPPINGS.setEType(FennecuiPackage.Literals.ICON_MAPPING);
    FennecuiPackage.Literals.EDITOR_CONFIG__LABEL_RULES.setEType(FennecuiPackage.Literals.LABEL_RULE);
    FennecuiPackage.Literals.EDITOR_CONFIG__HIGHLIGHT_RULES.setEType(FennecuiPackage.Literals.HIGHLIGHT_RULE);
    FennecuiPackage.Literals.EDITOR_CONFIG__DECORATOR_RULES.setEType(FennecuiPackage.Literals.DECORATOR_RULE);
    FennecuiPackage.Literals.EDITOR_CONFIG__SORT_RULES.setEType(FennecuiPackage.Literals.SORT_RULE);
    FennecuiPackage.Literals.EDITOR_CONFIG__FEATURE_RULES.setEType(FennecuiPackage.Literals.FEATURE_RULE);
    FennecuiPackage.Literals.EDITOR_CONFIG__QUICK_ACTIONS.setEType(FennecuiPackage.Literals.QUICK_ACTION);
    FennecuiPackage.Literals.EDITOR_CONFIG__ACTIONS.setEType(FennecuiPackage.Literals.ABSTRACT_ACTION);
    FennecuiPackage.Literals.EDITOR_CONFIG__EVENT_MAPPINGS.setEType(FennecuiPackage.Literals.EVENT_ACTION_MAPPING);
    FennecuiPackage.Literals.EDITOR_CONFIG__REFERENCE_SELECTION_RULES.setEType(FennecuiPackage.Literals.REFERENCE_SELECTION_RULE);
    FennecuiPackage.Literals.EDITOR_CONFIG__STORAGE_LOCATION_RULES.setEType(FennecuiPackage.Literals.STORAGE_LOCATION_RULE);
    FennecuiPackage.Literals.EDITOR_CONFIG__NAMESPACE_MAPPINGS.setEType(FennecuiPackage.Literals.NAMESPACE_MAPPING);
    FennecuiPackage.Literals.EDITOR_CONFIG__UI_DEFAULTS.setEType(FennecuiPackage.Literals.UI_DEFAULTS);
    FennecuiPackage.Literals.EDITOR_CONFIG__LAYOUT_CONFIG.setEType(FennecuiPackage.Literals.LAYOUT_CONFIG);
    FennecuiPackage.Literals.EDITOR_CONFIG__TREE_VIEWS.setEType(FennecuiPackage.Literals.TREE_VIEW);
    FennecuiPackage.Literals.EDITOR_CONFIG__ACTIVE_VIEW_ID.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.EDITOR_CONFIG__PACKAGE_RESOLVER_CHAIN.setEType(FennecuiPackage.Literals.PACKAGE_RESOLVER_CHAIN);
    FennecuiPackage.Literals.EDITOR_CONFIG__ATLAS_CONNECTIONS.setEType(FennecuiPackage.Literals.ATLAS_CONNECTION);
    FennecuiPackage.Literals.EDITOR_CONFIG__CUSTOM_ICON_LIBRARIES.setEType(FennecuiPackage.Literals.CUSTOM_ICON_DEFINITION);
    FennecuiPackage.Literals.EDITOR_CONFIG__FIELD_RULES.setEType(FennecuiPackage.Literals.FIELD_RULE);
    FennecuiPackage.Literals.CWM_WORKSPACE_CONFIG__ASPECTS.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.FIELD_RULE__CLASS_NS_URI.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.FIELD_RULE__CLASS_NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.FIELD_RULE__ATTRIBUTE_NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.FIELD_RULE__INCLUDE_SUBCLASSES.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.FIELD_RULE__SUGGESTIONS.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.FIELD_RULE__UI_DEFAULT.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.FIELD_RULE__BACKEND_DEFAULT.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.FIELD_RULE__HIDDEN.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.FIELD_RULE__HEAD.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.FIELD_RULE__INSTANCE_SOURCE.setEType(FennecuiPackage.Literals.INSTANCE_SOURCE);
    FennecuiPackage.Literals.MODEL_SOURCE__ID.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.MODEL_SOURCE__NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.MODEL_SOURCE__KIND.setEType(FennecuiPackage.Literals.MODEL_SOURCE_KIND);
    FennecuiPackage.Literals.MODEL_SOURCE__LOCATION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.MODEL_SOURCE__RESOLUTION.setEType(FennecuiPackage.Literals.RESOLUTION_STRATEGY);
    FennecuiPackage.Literals.MODEL_SOURCE__REGISTER_PACKAGES.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.MODEL_SOURCE__ENABLED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.INSTANCE_SOURCE__ID.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.INSTANCE_SOURCE__NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.INSTANCE_SOURCE__LOCATION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.INSTANCE_SOURCE__RESOLUTION.setEType(FennecuiPackage.Literals.RESOLUTION_STRATEGY);
    FennecuiPackage.Literals.INSTANCE_SOURCE__ENABLED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.MODEL_REPOSITORY__ID.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.MODEL_REPOSITORY__NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.MODEL_REPOSITORY__BASE_LOCATION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.MODEL_REPOSITORY__RESOLUTION.setEType(FennecuiPackage.Literals.RESOLUTION_STRATEGY);
    FennecuiPackage.Literals.MODEL_REPOSITORY__RECURSIVE.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.MODEL_REPOSITORY__ENABLED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.MODEL_REPOSITORY__PATTERNS.setEType(FennecuiPackage.Literals.FILE_PATTERN);
    FennecuiPackage.Literals.MODEL_REPOSITORY__LOAD_PROFILE.setEType(FennecuiPackage.Literals.LOAD_PROFILE);
    FennecuiPackage.Literals.IMPORT_RULE__ID.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.IMPORT_RULE__NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.IMPORT_RULE__BASE_FOLDER.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.IMPORT_RULE__RECURSIVE.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.IMPORT_RULE__ORDER.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.IMPORT_RULE__ENABLED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.IMPORT_RULE__PATTERNS.setEType(FennecuiPackage.Literals.FILE_PATTERN);
    FennecuiPackage.Literals.IMPORT_RULE__LOAD_PROFILE.setEType(FennecuiPackage.Literals.LOAD_PROFILE);
    FennecuiPackage.Literals.FILE_PATTERN__KIND.setEType(FennecuiPackage.Literals.PATTERN_KIND);
    FennecuiPackage.Literals.FILE_PATTERN__EXPRESSION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.FILE_PATTERN__EXCLUDE.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.LOAD_PROFILE__ID.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.LOAD_PROFILE__NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.LOAD_PROFILE__RESOLVE_PROXIES.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.LOAD_PROFILE__DEMAND_LOAD.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.LOAD_PROFILE__ENCODING.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.LOAD_PROFILE__OPTIONS.setEType(FennecuiPackage.Literals.KEY_VALUE);
    FennecuiPackage.Literals.KEY_VALUE__KEY.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.KEY_VALUE__VALUE.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.EDITOR_BINDING__PATTERN.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.EDITOR_BINDING__NS_U_R_I.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.EDITOR_BINDING__EDITOR_ID.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.EDITOR_BINDING__ENABLED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.ICON_MAPPING__TARGET_TYPE_URI.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ICON_MAPPING__SCOPE.setEType(FennecuiPackage.Literals.MAPPING_SCOPE);
    FennecuiPackage.Literals.ICON_MAPPING__PRIORITY.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.ICON_MAPPING__ICON.setEType(FennecuiPackage.Literals.ICON_SPEC);
    FennecuiPackage.Literals.UTF8_ICON__GLYPH.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.LIBRARY_ICON__LIBRARY.setEType(FennecuiPackage.Literals.ICON_LIBRARY);
    FennecuiPackage.Literals.LIBRARY_ICON__NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.LIBRARY_ICON__VARIANT.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.LABEL_RULE__TARGET_TYPE_URI.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.LABEL_RULE__SCOPE.setEType(FennecuiPackage.Literals.MAPPING_SCOPE);
    FennecuiPackage.Literals.LABEL_RULE__MODE.setEType(FennecuiPackage.Literals.LABEL_MODE);
    FennecuiPackage.Literals.LABEL_RULE__PRIORITY.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.LABEL_RULE__FALLBACK_MODE.setEType(FennecuiPackage.Literals.LABEL_MODE);
    FennecuiPackage.Literals.LABEL_RULE__TEMPLATE.setEType(FennecuiPackage.Literals.LABEL_TEMPLATE);
    FennecuiPackage.Literals.LABEL_RULE__OCL_EXPRESSION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.LABEL_TEMPLATE__PATTERN.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.LABEL_TEMPLATE__BINDINGS.setEType(FennecuiPackage.Literals.ATTRIBUTE_BINDING);
    FennecuiPackage.Literals.ATTRIBUTE_BINDING__PLACEHOLDER.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ATTRIBUTE_BINDING__FEATURE_NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ATTRIBUTE_BINDING__FORMAT.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.HIGHLIGHT_RULE__TARGET_TYPE_URI.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.HIGHLIGHT_RULE__SCOPE.setEType(FennecuiPackage.Literals.MAPPING_SCOPE);
    FennecuiPackage.Literals.HIGHLIGHT_RULE__CONDITION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.HIGHLIGHT_RULE__PRIORITY.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.HIGHLIGHT_RULE__STYLE.setEType(FennecuiPackage.Literals.STYLE);
    FennecuiPackage.Literals.STYLE__FONT_WEIGHT.setEType(FennecuiPackage.Literals.FONT_WEIGHT);
    FennecuiPackage.Literals.STYLE__ITALIC.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.STYLE__UNDERLINE.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.STYLE__FOREGROUND.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.STYLE__BACKGROUND.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.STYLE__BADGE_TEXT.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.STYLE__BADGE_ICON.setEType(FennecuiPackage.Literals.ICON_SPEC);
    FennecuiPackage.Literals.DECORATOR_RULE__ID.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.DECORATOR_RULE__NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.DECORATOR_RULE__TARGET_TYPE_URI.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.DECORATOR_RULE__SCOPE.setEType(FennecuiPackage.Literals.MAPPING_SCOPE);
    FennecuiPackage.Literals.DECORATOR_RULE__CONDITION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.DECORATOR_RULE__PRIORITY.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.DECORATOR_RULE__ENABLED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.DECORATOR_RULE__BADGE_TEXT.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.DECORATOR_RULE__BADGE_ICON.setEType(FennecuiPackage.Literals.ICON_SPEC);
    FennecuiPackage.Literals.DECORATOR_RULE__OVERLAY_STYLE.setEType(FennecuiPackage.Literals.STYLE);
    FennecuiPackage.Literals.SORT_RULE__OWNER_TYPE_URI.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.SORT_RULE__SCOPE.setEType(FennecuiPackage.Literals.MAPPING_SCOPE);
    FennecuiPackage.Literals.SORT_RULE__CONTAINMENT_FEATURE.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.SORT_RULE__PRIORITY.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.SORT_RULE__KEYS.setEType(FennecuiPackage.Literals.SORT_KEY);
    FennecuiPackage.Literals.SORT_KEY__FEATURE_NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.SORT_KEY__DIRECTION.setEType(FennecuiPackage.Literals.SORT_DIRECTION);
    FennecuiPackage.Literals.SORT_KEY__CASE_INSENSITIVE.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.SORT_KEY__NULLS_LAST.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.FEATURE_RULE__TARGET_TYPE_URI.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.FEATURE_RULE__SCOPE.setEType(FennecuiPackage.Literals.MAPPING_SCOPE);
    FennecuiPackage.Literals.FEATURE_RULE__FEATURE_NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.FEATURE_RULE__VISIBILITY.setEType(FennecuiPackage.Literals.VISIBILITY);
    FennecuiPackage.Literals.FEATURE_RULE__READ_ONLY.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.FEATURE_RULE__GROUP.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.FEATURE_RULE__ORDER.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.FEATURE_RULE__CONDITION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.FEATURE_RULE__PRIORITY.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.ABSTRACT_ACTION__ACTION_ID.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ABSTRACT_ACTION__LABEL.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ABSTRACT_ACTION__DESCRIPTION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ABSTRACT_ACTION__ICON.setEType(FennecuiPackage.Literals.ICON_SPEC);
    FennecuiPackage.Literals.ABSTRACT_ACTION__ACTION_TYPE.setEType(FennecuiPackage.Literals.ACTION_TYPE);
    FennecuiPackage.Literals.ABSTRACT_ACTION__ACTION_SCOPE.setEType(FennecuiPackage.Literals.ACTION_SCOPE);
    FennecuiPackage.Literals.ABSTRACT_ACTION__TARGET_TYPE_URI.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ABSTRACT_ACTION__TARGET_SCOPE.setEType(FennecuiPackage.Literals.MAPPING_SCOPE);
    FennecuiPackage.Literals.ABSTRACT_ACTION__PERSPECTIVE_IDS.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ABSTRACT_ACTION__AVAILABLE_WHEN.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ABSTRACT_ACTION__ENABLED_WHEN.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ABSTRACT_ACTION__ORDER.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.ABSTRACT_ACTION__ENABLED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.ABSTRACT_ACTION__INPUT_SPEC.setEType(FennecuiPackage.Literals.INPUT_SPECIFICATION);
    FennecuiPackage.Literals.ABSTRACT_ACTION__PARAMETERS.setEType(FennecuiPackage.Literals.ACTION_PARAMETER);
    FennecuiPackage.Literals.ABSTRACT_ACTION__RETURN_TYPES.setEType(FennecuiPackage.Literals.RETURN_TYPE);
    FennecuiPackage.Literals.ABSTRACT_ACTION__MENU_GROUP.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ABSTRACT_ACTION__MENU_ORDER.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.ABSTRACT_ACTION__KEYBINDING.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.INTERNAL_ACTION__HANDLER_ID.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.INTERNAL_ACTION__EXECUTION_ENVIRONMENT.setEType(FennecuiPackage.Literals.EXECUTION_ENVIRONMENT);
    FennecuiPackage.Literals.INTERNAL_ACTION__TIMEOUT_MS.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.REMOTE_ACTION__ENDPOINT_URL.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.REMOTE_ACTION__HTTP_METHOD.setEType(FennecuiPackage.Literals.HTTP_METHOD);
    FennecuiPackage.Literals.REMOTE_ACTION__SERIALIZATION.setEType(FennecuiPackage.Literals.SERIALIZATION_TYPE);
    FennecuiPackage.Literals.REMOTE_ACTION__CONTENT_TYPE.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.REMOTE_ACTION__AUTH_CONFIG.setEType(FennecuiPackage.Literals.AUTH_CONFIGURATION);
    FennecuiPackage.Literals.REMOTE_ACTION__CONNECTION_TIMEOUT_MS.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.REMOTE_ACTION__READ_TIMEOUT_MS.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.REMOTE_ACTION__RETRY_CONFIG.setEType(FennecuiPackage.Literals.RETRY_CONFIGURATION);
    FennecuiPackage.Literals.REMOTE_ACTION__EXECUTION_MODE.setEType(FennecuiPackage.Literals.EXECUTION_MODE);
    FennecuiPackage.Literals.REMOTE_ACTION__ASYNC_CONFIG.setEType(FennecuiPackage.Literals.ASYNC_CONFIGURATION);
    FennecuiPackage.Literals.REMOTE_ACTION__RESPONSE_MAPPING.setEType(FennecuiPackage.Literals.RESPONSE_MAPPING);
    FennecuiPackage.Literals.ACTION_PARAMETER__NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ACTION_PARAMETER__DISPLAY_NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ACTION_PARAMETER__DESCRIPTION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ACTION_PARAMETER__TYPE.setEType(FennecuiPackage.Literals.PARAMETER_TYPE);
    FennecuiPackage.Literals.ACTION_PARAMETER__REQUIRED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.ACTION_PARAMETER__DEFAULT_VALUE.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ACTION_PARAMETER__ENUM_VALUES.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ACTION_PARAMETER__VALIDATION_EXPRESSION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.INPUT_SPECIFICATION__INCLUDE_SELECTION.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.INPUT_SPECIFICATION__INCLUDE_SCHEMA.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.INPUT_SPECIFICATION__SCHEMA_SCOPE.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.INPUT_SPECIFICATION__OCL_FILTERS.setEType(FennecuiPackage.Literals.OCL_FILTER);
    FennecuiPackage.Literals.OCL_FILTER__EXPRESSION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.OCL_FILTER__SCOPE.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.OCL_FILTER__ALIAS.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.AUTH_CONFIGURATION__AUTH_TYPE.setEType(FennecuiPackage.Literals.AUTH_TYPE);
    FennecuiPackage.Literals.AUTH_CONFIGURATION__CREDENTIAL_REF.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.AUTH_CONFIGURATION__TOKEN_ENDPOINT.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.AUTH_CONFIGURATION__API_KEY_HEADER.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.AUTH_CONFIGURATION__AUTHORIZATION_ENDPOINT.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.AUTH_CONFIGURATION__CLIENT_ID.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.AUTH_CONFIGURATION__SCOPES.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.AUTH_CONFIGURATION__LOGOUT_ENDPOINT.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.RETRY_CONFIGURATION__MAX_RETRIES.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.RETRY_CONFIGURATION__RETRY_DELAY_MS.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.RETRY_CONFIGURATION__BACKOFF_MULTIPLIER.setEType(getEcorePackage().getEClassifier("EDouble"));
    FennecuiPackage.Literals.RETRY_CONFIGURATION__RETRY_ON_STATUS.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.ASYNC_CONFIGURATION__STATUS_ENDPOINT.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ASYNC_CONFIGURATION__RESULT_ENDPOINT.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ASYNC_CONFIGURATION__CANCEL_ENDPOINT.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ASYNC_CONFIGURATION__POLL_INTERVAL_MS.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.ASYNC_CONFIGURATION__MAX_POLL_ATTEMPTS.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.ASYNC_CONFIGURATION__TIMEOUT_MS.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.RESPONSE_MAPPING__STATUS_PATH.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.RESPONSE_MAPPING__DATA_PATH.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.RESPONSE_MAPPING__ERROR_PATH.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.RESPONSE_MAPPING__ARTIFACT_MAPPINGS.setEType(FennecuiPackage.Literals.ARTIFACT_MAPPING);
    FennecuiPackage.Literals.ARTIFACT_MAPPING__RETURN_TYPE.setEType(FennecuiPackage.Literals.RETURN_TYPE);
    FennecuiPackage.Literals.ARTIFACT_MAPPING__SOURCE_PATH.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ARTIFACT_MAPPING__FILE_HANDLING.setEType(FennecuiPackage.Literals.FILE_HANDLING);
    FennecuiPackage.Literals.ARTIFACT_MAPPING__XMI_IMPORT_MODE.setEType(FennecuiPackage.Literals.XMI_IMPORT_MODE);
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__DESCRIPTION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__ENABLED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__ORDER.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__EVENT.setEType(FennecuiPackage.Literals.EVENT_SPEC);
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__CONDITION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__ACTION_REFS.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__PARAMETER_OVERRIDES.setEType(FennecuiPackage.Literals.PARAMETER_OVERRIDE);
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__DEBOUNCE_MS.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.EVENT_ACTION_MAPPING__EXECUTE_MODE.setEType(FennecuiPackage.Literals.EXECUTE_MODE);
    FennecuiPackage.Literals.PARAMETER_OVERRIDE__PARAMETER_NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.PARAMETER_OVERRIDE__VALUE_EXPRESSION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.LIFECYCLE_EVENT__EVENT_TYPE.setEType(FennecuiPackage.Literals.LIFECYCLE_EVENT_TYPE);
    FennecuiPackage.Literals.DOMAIN_EVENT__CHANGE_TYPE.setEType(FennecuiPackage.Literals.DOMAIN_CHANGE_TYPE);
    FennecuiPackage.Literals.DOMAIN_EVENT__FEATURE_NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.DOMAIN_EVENT__TARGET_TYPE_URI.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.DOMAIN_EVENT__TARGET_SCOPE.setEType(FennecuiPackage.Literals.MAPPING_SCOPE);
    FennecuiPackage.Literals.CUSTOM_EVENT__EVENT_ID.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.CUSTOM_EVENT__SOURCE_MODULE_ID.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.REFERENCE_SELECTION_RULE__OWNER_TYPE_URI.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.REFERENCE_SELECTION_RULE__OWNER_SCOPE.setEType(FennecuiPackage.Literals.MAPPING_SCOPE);
    FennecuiPackage.Literals.REFERENCE_SELECTION_RULE__REFERENCE_FEATURE.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.REFERENCE_SELECTION_RULE__MODE.setEType(FennecuiPackage.Literals.SELECTION_MODE);
    FennecuiPackage.Literals.REFERENCE_SELECTION_RULE__CONDITION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.REFERENCE_SELECTION_RULE__PRIORITY.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.REFERENCE_SELECTION_RULE__ENABLED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.REFERENCE_SELECTION_RULE__FILTER.setEType(FennecuiPackage.Literals.CANDIDATE_FILTER);
    FennecuiPackage.Literals.REFERENCE_SELECTION_RULE__PRESENTATION.setEType(FennecuiPackage.Literals.CANDIDATE_PRESENTATION);
    FennecuiPackage.Literals.CANDIDATE_FILTER__FILTER_EXPRESSION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.CANDIDATE_FILTER__LANGUAGE.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.CANDIDATE_FILTER__EXPLANATION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.CANDIDATE_PRESENTATION__LABEL_EXPRESSION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.CANDIDATE_PRESENTATION__LANGUAGE.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.CANDIDATE_PRESENTATION__SORT_KEYS.setEType(FennecuiPackage.Literals.SORT_KEY);
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__TARGET_TYPE_URI.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__SCOPE.setEType(FennecuiPackage.Literals.MAPPING_SCOPE);
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__FOLDER_PATH.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__FILE_NAME_PATTERN.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__CREATE_FOLDER.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__SEPARATE_FILE.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__CONDITION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__PRIORITY.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__ENABLED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.STORAGE_LOCATION_RULE__PATH_BINDINGS.setEType(FennecuiPackage.Literals.ATTRIBUTE_BINDING);
    FennecuiPackage.Literals.NAMESPACE_MAPPING__NS_URI.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.NAMESPACE_MAPPING__PACKAGE_CLASS.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.NAMESPACE_MAPPING__GEN_MODEL_URI.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.LAYOUT_CONFIG__PRIMARY_SIDEBAR_WIDTH.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.LAYOUT_CONFIG__SECONDARY_SIDEBAR_WIDTH.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.LAYOUT_CONFIG__PANEL_AREA_HEIGHT.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.LAYOUT_CONFIG__PRIMARY_SIDEBAR_VISIBLE.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.LAYOUT_CONFIG__SECONDARY_SIDEBAR_VISIBLE.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.LAYOUT_CONFIG__PANEL_AREA_VISIBLE.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.LAYOUT_CONFIG__ACTIVITY_BAR_VISIBLE.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.LAYOUT_CONFIG__STATUS_BAR_VISIBLE.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.LAYOUT_CONFIG__ACTIVE_ACTIVITY_ID.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.LAYOUT_CONFIG__PANEL_POSITIONS.setEType(FennecuiPackage.Literals.PANEL_POSITION);
    FennecuiPackage.Literals.LAYOUT_CONFIG__OPEN_EDITORS.setEType(FennecuiPackage.Literals.OPEN_EDITOR);
    FennecuiPackage.Literals.OPEN_EDITOR__FILE_PATH.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.OPEN_EDITOR__EDITOR_ID.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.OPEN_EDITOR__ACTIVE.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.PANEL_POSITION__PANEL_ID.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.PANEL_POSITION__LOCATION.setEType(FennecuiPackage.Literals.PANEL_LOCATION);
    FennecuiPackage.Literals.PANEL_POSITION__ORDER.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.UI_DEFAULTS__DEFAULT_LABEL_MODE.setEType(FennecuiPackage.Literals.LABEL_MODE);
    FennecuiPackage.Literals.UI_DEFAULTS__SHOW_QUALIFIED_NAMES.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.UI_DEFAULTS__UNKNOWN_TYPE_LABEL.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.UI_DEFAULTS__UNKNOWN_TYPE_ICON.setEType(FennecuiPackage.Literals.UTF8_ICON);
    FennecuiPackage.Literals.TREE_VIEW__ID.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.TREE_VIEW__NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.TREE_VIEW__DESCRIPTION.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.TREE_VIEW__ENABLED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.TREE_VIEW__FILTERS.setEType(FennecuiPackage.Literals.TREE_FILTER);
    FennecuiPackage.Literals.TREE_VIEW__SHOW_IN_ACTIVITY_BAR.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.TREE_VIEW__PERSPECTIVE_ICON.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.TREE_VIEW__PERSPECTIVE_ORDER.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.TREE_FILTER__FILTER_TYPE.setEType(FennecuiPackage.Literals.FILTER_TYPE);
    FennecuiPackage.Literals.TREE_FILTER__TARGET_TYPE_URI.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.TREE_FILTER__SCOPE.setEType(FennecuiPackage.Literals.MAPPING_SCOPE);
    FennecuiPackage.Literals.TREE_FILTER__ELEMENT_URI.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.TREE_FILTER__HIDDEN.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.PACKAGE_RESOLVER_CHAIN__AUTO_RESOLVE_REFERENCES.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.PACKAGE_RESOLVER_CHAIN__MAX_RESOLUTION_DEPTH.setEType(getEcorePackage().getEClassifier("EInt"));
    FennecuiPackage.Literals.PACKAGE_RESOLVER_CHAIN__RESOLVERS.setEType(FennecuiPackage.Literals.PACKAGE_RESOLVER);
    FennecuiPackage.Literals.PACKAGE_RESOLVER__NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.PACKAGE_RESOLVER__KIND.setEType(FennecuiPackage.Literals.PACKAGE_RESOLVER_KIND);
    FennecuiPackage.Literals.PACKAGE_RESOLVER__ENABLED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.PACKAGE_RESOLVER__BASE_URL.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.PACKAGE_RESOLVER__SCOPE_NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.PACKAGE_RESOLVER__STAGE.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.PACKAGE_RESOLVER__TOKEN.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ATLAS_CONNECTION__NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ATLAS_CONNECTION__BASE_URL.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ATLAS_CONNECTION__SCOPE_NAME.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ATLAS_CONNECTION__TOKEN.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ATLAS_CONNECTION__AUTH_KIND.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ATLAS_CONNECTION__USER.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.ATLAS_CONNECTION__AUTO_CONNECT.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.ATLAS_CONNECTION__ENABLED.setEType(getEcorePackage().getEClassifier("EBoolean"));
    FennecuiPackage.Literals.CUSTOM_ICON_DEFINITION__ID.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.CUSTOM_ICON_DEFINITION__LABEL.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.CUSTOM_ICON_DEFINITION__CATEGORY.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.CUSTOM_ICON_DEFINITION__DATA_URL.setEType(getEcorePackage().getEClassifier("EString"));
    FennecuiPackage.Literals.CUSTOM_ICON_DEFINITION__KEYWORDS.setEType(getEcorePackage().getEClassifier("EString"));
  }
}

const DEFAULT_WORKSPACE_FILENAME = "workspace.fennecui";
function useEditorConfig() {
  const factory = FennecuiFactory.eINSTANCE;
  const resourceSet = new BasicResourceSet();
  const nsURI = FennecuiPackage.eINSTANCE.getNsURI();
  if (nsURI) {
    EPackageRegistry.INSTANCE.set(nsURI, FennecuiPackage.eINSTANCE);
  }
  const resource = shallowRef(null);
  const editorConfig = shallowRef(null);
  const initialized = ref(false);
  const loading = ref(false);
  const dirty = ref(false);
  const aspectsVersion = ref(0);
  const workspaceFilePath = ref(null);
  const workspaceRepository = ref(null);
  const workspaceFileEntry = ref(null);
  const customIconLibraries = computed(() => {
    if (!editorConfig.value) return [];
    const config = toRaw(editorConfig.value);
    let libs = config.customIconLibraries;
    if (libs === void 0 && typeof config.eGet === "function") {
      const eClass = config.eClass();
      const feature = eClass.getEStructuralFeature("customIconLibraries");
      if (feature) {
        libs = config.eGet(feature);
      }
    }
    if (libs && typeof libs.toArray === "function") {
      return libs.toArray();
    }
    return libs || [];
  });
  const iconMappings = computed(() => {
    if (!editorConfig.value) return [];
    const config = toRaw(editorConfig.value);
    let mappings = config.iconMappings;
    if (mappings === void 0 && typeof config.eGet === "function") {
      const eClass = config.eClass();
      const iconMappingsFeature = eClass.getEStructuralFeature("iconMappings");
      if (iconMappingsFeature) {
        mappings = config.eGet(iconMappingsFeature);
      }
    }
    if (mappings && typeof mappings.toArray === "function") {
      return mappings.toArray();
    }
    return mappings || [];
  });
  const modelSources = computed(() => {
    if (!editorConfig.value) return [];
    const config = toRaw(editorConfig.value);
    let sources = config.modelSources;
    if (sources === void 0 && typeof config.eGet === "function") {
      const eClass = config.eClass();
      const modelSourcesFeature = eClass.getEStructuralFeature("modelSources");
      if (modelSourcesFeature) {
        sources = config.eGet(modelSourcesFeature);
      }
    }
    if (sources && typeof sources.toArray === "function") {
      return sources.toArray();
    }
    return sources || [];
  });
  const editorBindings = computed(() => {
    if (!editorConfig.value) return [];
    const config = toRaw(editorConfig.value);
    let bindings = config.editorBindings;
    if (bindings === void 0 && typeof config.eGet === "function") {
      const feature = config.eClass().getEStructuralFeature("editorBindings");
      if (feature) bindings = config.eGet(feature);
    }
    const liste = bindings?.toArray?.() ?? bindings ?? [];
    const lesen = (eintrag, name) => {
      const direkt = eintrag?.[name];
      if (direkt !== void 0) return direkt || void 0;
      const feature = eintrag?.eClass?.()?.getEStructuralFeature?.(name);
      const wert = feature ? eintrag.eGet(feature) : void 0;
      return wert ? String(wert) : void 0;
    };
    return liste.map((eintrag) => ({
      pattern: lesen(eintrag, "pattern"),
      nsURI: lesen(eintrag, "nsURI"),
      editorId: lesen(eintrag, "editorId") ?? ""
    })).filter((z) => !!z.editorId);
  });
  const instanceSources = computed(() => {
    if (!editorConfig.value) return [];
    const config = toRaw(editorConfig.value);
    let sources = config.instanceSources;
    if (sources === void 0 && typeof config.eGet === "function") {
      const eClass = config.eClass();
      const instanceSourcesFeature = eClass.getEStructuralFeature("instanceSources");
      if (instanceSourcesFeature) {
        sources = config.eGet(instanceSourcesFeature);
      }
    }
    if (sources && typeof sources.toArray === "function") {
      return sources.toArray();
    }
    return sources || [];
  });
  const layoutConfig = computed(() => {
    if (!editorConfig.value) return null;
    const config = toRaw(editorConfig.value);
    let layout = config.layoutConfig;
    if (layout === void 0 && typeof config.eGet === "function") {
      const eClass = config.eClass();
      const layoutConfigFeature = eClass.getEStructuralFeature("layoutConfig");
      if (layoutConfigFeature) {
        layout = config.eGet(layoutConfigFeature);
      }
    }
    return layout;
  });
  const treeViews = computed(() => {
    if (!editorConfig.value) return [];
    const config = toRaw(editorConfig.value);
    let views = config.treeViews;
    if (views === void 0 && typeof config.eGet === "function") {
      const eClass = config.eClass();
      const treeViewsFeature = eClass.getEStructuralFeature("treeViews");
      if (treeViewsFeature) {
        views = config.eGet(treeViewsFeature);
      }
    }
    if (views && typeof views.toArray === "function") {
      return views.toArray();
    }
    return views || [];
  });
  const activeViewId = computed(() => {
    if (!editorConfig.value) return null;
    const config = toRaw(editorConfig.value);
    let viewId = config.activeViewId;
    if (viewId === void 0 && typeof config.eGet === "function") {
      const eClass = config.eClass();
      const activeViewIdFeature = eClass.getEStructuralFeature("activeViewId");
      if (activeViewIdFeature) {
        viewId = config.eGet(activeViewIdFeature);
      }
    }
    return viewId || null;
  });
  const packageResolverChain = computed(() => {
    if (!editorConfig.value) return null;
    const config = toRaw(editorConfig.value);
    let chain = config.packageResolverChain;
    if (chain === void 0 && typeof config.eGet === "function") {
      const eClass = config.eClass();
      const chainFeature = eClass.getEStructuralFeature("packageResolverChain");
      if (chainFeature) {
        chain = config.eGet(chainFeature);
      }
    }
    return chain;
  });
  function getOrCreatePackageResolverChain() {
    if (!editorConfig.value) {
      throw new Error("No EditorConfig loaded");
    }
    const existing = packageResolverChain.value;
    if (existing) return existing;
    const chain = factory.createPackageResolverChain();
    const config = toRaw(editorConfig.value);
    if (typeof config.eSet === "function") {
      const eClass = config.eClass();
      const feature = eClass.getEStructuralFeature("packageResolverChain");
      if (feature) {
        config.eSet(feature, chain);
      }
    } else {
      config.packageResolverChain = chain;
    }
    triggerRef(editorConfig);
    dirty.value = true;
    return chain;
  }
  function addPackageResolver(options) {
    const chain = getOrCreatePackageResolverChain();
    const resolver = factory.createPackageResolver();
    resolver.name = options.name;
    resolver.kind = options.kind;
    resolver.enabled = options.enabled ?? true;
    if (options.baseUrl) resolver.baseUrl = options.baseUrl;
    if (options.scopeName) resolver.scopeName = options.scopeName;
    if (options.stage) resolver.stage = options.stage;
    if (options.token) resolver.token = options.token;
    const rawChain = toRaw(chain);
    if (typeof rawChain.eGet === "function") {
      const eClass = rawChain.eClass();
      const resolversFeature = eClass.getEStructuralFeature("resolvers");
      if (resolversFeature) {
        const list = rawChain.eGet(resolversFeature);
        if (list && typeof list.push === "function") {
          list.push(resolver);
        } else if (Array.isArray(rawChain.resolvers)) {
          rawChain.resolvers.push(resolver);
        }
      }
    } else if (Array.isArray(rawChain.resolvers)) {
      rawChain.resolvers.push(resolver);
    }
    triggerRef(editorConfig);
    dirty.value = true;
    return resolver;
  }
  function removePackageResolver(index) {
    const chain = packageResolverChain.value;
    if (!chain) return;
    const rawChain = toRaw(chain);
    const resolvers = rawChain.resolvers;
    if (resolvers && typeof resolvers.splice === "function" && index >= 0 && index < resolvers.length) {
      resolvers.splice(index, 1);
      triggerRef(editorConfig);
      dirty.value = true;
    }
  }
  async function loadFromString(xmiContent, filePath, fileEntry) {
    loading.value = true;
    try {
      const uri = URI.createURI(filePath);
      const res = new XMIResource(uri);
      resourceSet.getResources().push(res);
      res.setResourceSet(resourceSet);
      await res.loadFromString(xmiContent);
      resource.value = res;
      const contents = res.getContents();
      if (contents.length > 0) {
        editorConfig.value = isCwmWorkspacePath(filePath) ? asCwmWorkspaceConfig(res, contents.get(0)) : contents.get(0);
        console.log("[EditorConfig] Loaded from file:", filePath, "iconMappings:", editorConfig.value.iconMappings?.length || 0);
      } else {
        createNewConfig(filePath);
      }
      workspaceFilePath.value = filePath;
      workspaceFileEntry.value = fileEntry || null;
      initialized.value = true;
      dirty.value = false;
      initializeTreeViewsIfNeeded();
      if (editorConfig.value) {
        loadFromEditorConfig(editorConfig.value);
        loadCustomIconsIntoRegistry();
      }
      loadTreeViewsIntoComposable();
    } catch (error) {
      console.error("[EditorConfig] Failed to load:", error);
      createNewConfig(filePath);
    } finally {
      loading.value = false;
    }
  }
  function initializeTreeViewsIfNeeded() {
    if (!editorConfig.value) return;
    const rawConfig = toRaw(editorConfig.value);
    const eClass = rawConfig.eClass?.();
    const treeViewsFeature = eClass?.getEStructuralFeature("treeViews");
    if (typeof rawConfig.eGet === "function" && treeViewsFeature) {
      const viewsList = rawConfig.eGet(treeViewsFeature);
      console.log("[EditorConfig] initializeTreeViewsIfNeeded - list type:", viewsList?.constructor?.name, "length:", viewsList?.length ?? viewsList?.size?.());
    } else {
      if (!rawConfig.treeViews) {
        rawConfig.treeViews = [];
        console.log("[EditorConfig] initializeTreeViewsIfNeeded - initialized via direct assignment");
      }
    }
  }
  function loadTreeViewsIntoComposable() {
    try {
      const sharedViews = getSharedViews();
      if (sharedViews) {
        const viewsData = getTreeViewsForComposable();
        sharedViews.fromJSON(viewsData);
        console.log("[EditorConfig] Loaded", viewsData.views.length, "tree views into composable");
      }
    } catch (error) {
      console.warn("[EditorConfig] Failed to load tree views into composable:", error);
    }
  }
  function setFileEntry(entry) {
    workspaceFileEntry.value = entry;
  }
  async function loadFromRepository(repository, file, readFileFn) {
    workspaceRepository.value = repository;
    const content = await readFileFn(repository, file);
    await loadFromString(content, file.path);
  }
  function createNewConfig(filePath) {
    const uri = URI.createURI(filePath || DEFAULT_WORKSPACE_FILENAME);
    const res = new XMIResource(uri);
    resourceSet.getResources().push(res);
    res.setResourceSet(resourceSet);
    const config = isCwmWorkspacePath(filePath) ? factory.createCwmWorkspaceConfig() : factory.createEditorConfig();
    config.name = "Workspace Configuration";
    config.enabled = true;
    res.getContents().push(config);
    resource.value = res;
    editorConfig.value = config;
    workspaceFilePath.value = filePath || null;
    initialized.value = true;
    dirty.value = true;
    console.log("[EditorConfig] Created new config");
  }
  function syncTreeViewsBeforeSave() {
    try {
      const sharedViews = getSharedViews();
      if (sharedViews) {
        const viewsData = sharedViews.toJSON();
        console.log("[EditorConfig] syncTreeViewsBeforeSave - Views data to sync:", viewsData.views.length, "views, activeViewId:", viewsData.activeViewId);
        if (viewsData.views.length > 0) {
          console.log("[EditorConfig] First view:", viewsData.views[0].name, "with", viewsData.views[0].filters.length, "filters");
        }
        initializeTreeViewsIfNeeded();
        syncTreeViewsFromComposable(viewsData);
        console.log("[EditorConfig] Synced", viewsData.views.length, "tree views before save");
        const rawConfig = toRaw(editorConfig.value);
        let actualList = rawConfig.treeViews;
        if (actualList === void 0 && typeof rawConfig.eGet === "function") {
          const eClass = rawConfig.eClass();
          const feature = eClass?.getEStructuralFeature("treeViews");
          if (feature) {
            actualList = rawConfig.eGet(feature);
          }
        }
        console.log("[EditorConfig] treeViews after sync - actual list length:", actualList?.length ?? "undefined");
      } else {
        console.log("[EditorConfig] syncTreeViewsBeforeSave - no shared views instance");
      }
    } catch (error) {
      console.warn("[EditorConfig] Failed to sync tree views before save:", error);
    }
  }
  async function saveToString() {
    if (!resource.value || !editorConfig.value) {
      throw new Error("No EditorConfig to save");
    }
    syncTreeViewsBeforeSave();
    syncOpenEditorsBeforeSave();
    const rawConfig = toRaw(editorConfig.value);
    const eClass = rawConfig.eClass();
    let mappings = rawConfig.iconMappings;
    if (mappings === void 0 && typeof rawConfig.eGet === "function") {
      const iconMappingsFeature = eClass.getEStructuralFeature("iconMappings");
      if (iconMappingsFeature) {
        mappings = rawConfig.eGet(iconMappingsFeature);
      }
    }
    console.log("[EditorConfig] saveToString - iconMappings:", mappings, "length:", mappings?.length ?? mappings?.data?.length);
    let modelSourcesList = rawConfig.modelSources;
    const modelSourcesFeature = eClass?.getEStructuralFeature("modelSources");
    if (modelSourcesList === void 0 && typeof rawConfig.eGet === "function" && modelSourcesFeature) {
      modelSourcesList = rawConfig.eGet(modelSourcesFeature);
    }
    console.log("[EditorConfig] saveToString - modelSources:", modelSourcesList, "length:", modelSourcesList?.length ?? modelSourcesList?.data?.length ?? 0);
    let treeViewsList = rawConfig.treeViews;
    const treeViewsFeature = eClass?.getEStructuralFeature("treeViews");
    if (treeViewsList === void 0 && typeof rawConfig.eGet === "function" && treeViewsFeature) {
      treeViewsList = rawConfig.eGet(treeViewsFeature);
    }
    console.log("[EditorConfig] saveToString - treeViews:", treeViewsList, "length:", treeViewsList?.length ?? treeViewsList?.data?.length ?? 0);
    if (treeViewsList && treeViewsList.length > 0) {
      for (let i = 0; i < treeViewsList.length; i++) {
        const view = treeViewsList[i];
        console.log(
          "[EditorConfig] saveToString - treeView[" + i + "]:",
          view?.name || view?._name,
          "eContainer:",
          view?.eContainer?.(),
          "eContainingFeature:",
          view?.eContainingFeature?.()?.getName?.()
        );
      }
    }
    if (typeof rawConfig.eIsSet === "function" && treeViewsFeature) {
      console.log("[EditorConfig] saveToString - eIsSet(treeViews):", rawConfig.eIsSet(treeViewsFeature));
    }
    const rawResource = toRaw(resource.value);
    const xmiContent = await rawResource.saveToString();
    console.log("[EditorConfig] XMI content length:", xmiContent.length);
    console.log("[EditorConfig] XMI contains treeViews?:", xmiContent.includes("treeViews"));
    console.log("[EditorConfig] XMI content preview:", xmiContent.substring(0, 1e3));
    return xmiContent;
  }
  async function saveToRepository(saveFileFn) {
    if (!workspaceRepository.value || !workspaceFilePath.value) {
      throw new Error("No repository or file path set");
    }
    const content = await saveToString();
    const file = { path: workspaceFilePath.value };
    await saveFileFn(workspaceRepository.value, file, content);
    dirty.value = false;
    console.log("[EditorConfig] Saved to repository:", workspaceFilePath.value);
  }
  async function saveToFileSystem(writeFileFn) {
    if (!workspaceFileEntry.value) {
      throw new Error("No file entry set for saving");
    }
    const content = await saveToString();
    await writeFileFn(workspaceFileEntry.value, content);
    dirty.value = false;
    console.log("[EditorConfig] Saved to file system:", workspaceFilePath.value);
  }
  function markDirty() {
    dirty.value = true;
  }
  function addIconMapping(targetTypeUri, iconName, options) {
    if (!editorConfig.value) {
      throw new Error("EditorConfig not initialized");
    }
    const mapping = factory.createIconMapping();
    mapping.targetTypeUri = targetTypeUri;
    mapping.scope = options?.scope ?? 0;
    mapping.priority = options?.priority ?? 50;
    const icon = factory.createLibraryIcon();
    icon.library = options?.library ?? 1;
    icon.name = iconName;
    if (options?.variant) {
      icon.variant = options.variant;
    }
    mapping.icon = icon;
    const rawConfig = toRaw(editorConfig.value);
    let mappings = rawConfig.iconMappings;
    if (mappings === void 0 && typeof rawConfig.eGet === "function") {
      const eClass = rawConfig.eClass();
      const iconMappingsFeature = eClass.getEStructuralFeature("iconMappings");
      if (iconMappingsFeature) {
        mappings = rawConfig.eGet(iconMappingsFeature);
      }
    }
    if (mappings && typeof mappings.add === "function") {
      mappings.add(mapping);
    } else if (mappings && typeof mappings.push === "function") {
      mappings.push(mapping);
    } else {
      console.error("[EditorConfig] Cannot add to iconMappings - no add/push method, mappings:", mappings);
    }
    dirty.value = true;
    triggerRef(editorConfig);
    loadFromEditorConfig(rawConfig);
    console.log("[EditorConfig] Added icon mapping:", targetTypeUri, "->", iconName);
    return mapping;
  }
  function removeIconMapping(mapping) {
    if (!editorConfig.value) return false;
    const rawConfig = toRaw(editorConfig.value);
    let mappings = rawConfig.iconMappings;
    if (mappings === void 0 && typeof rawConfig.eGet === "function") {
      const eClass = rawConfig.eClass();
      const iconMappingsFeature = eClass.getEStructuralFeature("iconMappings");
      if (iconMappingsFeature) {
        mappings = rawConfig.eGet(iconMappingsFeature);
      }
    }
    if (mappings && typeof mappings.remove === "function") {
      mappings.remove(mapping);
    } else if (mappings) {
      const index = mappings.indexOf(mapping);
      if (index >= 0) {
        mappings.splice(index, 1);
      }
    }
    dirty.value = true;
    triggerRef(editorConfig);
    loadFromEditorConfig(rawConfig);
    console.log("[EditorConfig] Removed icon mapping");
    return true;
  }
  function clearIconMappings() {
    if (!editorConfig.value) return;
    const rawConfig = toRaw(editorConfig.value);
    let mappings = rawConfig.iconMappings;
    if (mappings === void 0 && typeof rawConfig.eGet === "function") {
      const eClass = rawConfig.eClass();
      const iconMappingsFeature = eClass.getEStructuralFeature("iconMappings");
      if (iconMappingsFeature) {
        mappings = rawConfig.eGet(iconMappingsFeature);
      }
    }
    if (mappings && typeof mappings.clear === "function") {
      mappings.clear();
    } else if (mappings) {
      mappings.length = 0;
    }
    dirty.value = true;
    triggerRef(editorConfig);
    loadFromEditorConfig(rawConfig);
    console.log("[EditorConfig] Cleared all icon mappings");
  }
  function loadCustomIconsIntoRegistry() {
    const icons = customIconLibraries.value.map((e) => {
      const raw = toRaw(e);
      return {
        id: getFeatureValue(raw, "id") || "",
        label: getFeatureValue(raw, "label") || "",
        category: getFeatureValue(raw, "category") || "custom",
        dataUrl: getFeatureValue(raw, "dataUrl") || "",
        keywords: getFeatureValue(raw, "keywords") || ""
      };
    });
    iconProviderRegistry.unregister(CUSTOM_ICONS_PROVIDER_ID);
    if (icons.length > 0) {
      const iconsRef = ref(icons);
      const provider = new CustomIconProvider(iconsRef);
      iconProviderRegistry.register(provider);
      console.log("[EditorConfig] Registered CustomIconProvider with", icons.length, "icons");
    }
  }
  function addCustomIcon(options) {
    if (!editorConfig.value) {
      console.error("[EditorConfig] EditorConfig not initialized");
      return null;
    }
    const iconDef = factory.createCustomIconDefinition();
    const rawIcon = toRaw(iconDef);
    setFeatureValue(rawIcon, "id", options.id);
    setFeatureValue(rawIcon, "label", options.label || options.id);
    setFeatureValue(rawIcon, "category", options.category || "custom");
    setFeatureValue(rawIcon, "dataUrl", options.dataUrl);
    setFeatureValue(rawIcon, "keywords", options.keywords || "");
    const rawConfig = toRaw(editorConfig.value);
    let libs = rawConfig.customIconLibraries;
    if (libs === void 0 && typeof rawConfig.eGet === "function") {
      const eClass = rawConfig.eClass();
      const feature = eClass.getEStructuralFeature("customIconLibraries");
      if (feature) {
        libs = rawConfig.eGet(feature);
      }
    }
    if (libs && typeof libs.add === "function") {
      libs.add(iconDef);
    } else if (libs && typeof libs.push === "function") {
      libs.push(iconDef);
    } else {
      console.error("[EditorConfig] Cannot add to customIconLibraries");
      return null;
    }
    dirty.value = true;
    triggerRef(editorConfig);
    loadCustomIconsIntoRegistry();
    console.log("[EditorConfig] Added custom icon:", options.id);
    return iconDef;
  }
  function removeCustomIcon(icon) {
    if (!editorConfig.value) return false;
    const rawConfig = toRaw(editorConfig.value);
    let libs = rawConfig.customIconLibraries;
    if (libs === void 0 && typeof rawConfig.eGet === "function") {
      const eClass = rawConfig.eClass();
      const feature = eClass.getEStructuralFeature("customIconLibraries");
      if (feature) {
        libs = rawConfig.eGet(feature);
      }
    }
    if (libs && typeof libs.remove === "function") {
      libs.remove(icon);
    } else if (libs) {
      const index = libs.indexOf(icon);
      if (index >= 0) libs.splice(index, 1);
    }
    dirty.value = true;
    triggerRef(editorConfig);
    loadCustomIconsIntoRegistry();
    console.log("[EditorConfig] Removed custom icon");
    return true;
  }
  function getFeatureValue(obj, featureName) {
    if (obj[featureName] !== void 0) {
      return obj[featureName];
    }
    if (typeof obj.eGet === "function") {
      const eClass = obj.eClass();
      const feature = eClass?.getEStructuralFeature(featureName);
      if (feature) {
        return obj.eGet(feature);
      }
    }
    return void 0;
  }
  function isCwmWorkspacePath(path) {
    return /\.cws$/i.test(path ?? "");
  }
  function asCwmWorkspaceConfig(res, root) {
    const old = toRaw(root);
    const cwmClass = FennecuiPackage.Literals.CWM_WORKSPACE_CONFIG;
    if (!old?.eClass || old.eClass() === cwmClass || old.eClass() !== FennecuiPackage.Literals.EDITOR_CONFIG) return root;
    const config = factory.createCwmWorkspaceConfig();
    for (const feature of old.eClass().getEAllStructuralFeatures()) {
      if (feature.isDerived?.() || feature.isTransient?.() || !feature.isChangeable?.() || !old.eIsSet(feature)) continue;
      const value = old.eGet(feature);
      if (feature.isMany()) {
        const items = [...value?.toArray?.() ?? value ?? []];
        if (typeof value?.clear === "function") value.clear();
        const target = config.eGet(feature);
        for (const item of items) target.add(item);
      } else {
        config.eSet(feature, value);
      }
    }
    const contents = res.getContents();
    contents.set?.(0, config) ?? (contents.removeAt?.(0), contents.add?.(0, config));
    return config;
  }
  function projectAspects() {
    const config = toRaw(editorConfig.value);
    if (!config || config.eClass?.() !== FennecuiPackage.Literals.CWM_WORKSPACE_CONFIG) return null;
    return [...config.aspects?.toArray?.() ?? config.aspects ?? []].map(String);
  }
  function setProjectAspects(ids) {
    const config = toRaw(editorConfig.value);
    if (!config || config.eClass?.() !== FennecuiPackage.Literals.CWM_WORKSPACE_CONFIG) return false;
    const list = config.aspects;
    list.clear();
    for (const id of ids) list.add(id);
    dirty.value = true;
    aspectsVersion.value++;
    return true;
  }
  function merkeEditorWahl(zuordnung) {
    if (!editorConfig.value || !zuordnung.editorId) return false;
    if (!zuordnung.pattern && !zuordnung.nsURI) return false;
    const rawConfig = toRaw(editorConfig.value);
    const feature = rawConfig.eClass?.()?.getEStructuralFeature?.("editorBindings");
    const liste = feature ? rawConfig.eGet(feature) : rawConfig.editorBindings;
    if (!liste) return false;
    const lesen = (eintrag, name) => {
      const direkt = eintrag?.[name];
      if (direkt !== void 0) return direkt;
      const f = eintrag?.eClass?.()?.getEStructuralFeature?.(name);
      return f ? eintrag.eGet(f) : void 0;
    };
    const schreiben = (eintrag, name, wert) => {
      const f = eintrag?.eClass?.()?.getEStructuralFeature?.(name);
      if (f) eintrag.eSet(f, wert);
      else eintrag[name] = wert;
    };
    const vorhanden = (liste.toArray?.() ?? liste ?? []).find(
      (e) => zuordnung.pattern && lesen(e, "pattern") === zuordnung.pattern || zuordnung.nsURI && !lesen(e, "pattern") && lesen(e, "nsURI") === zuordnung.nsURI
    );
    if (vorhanden) {
      if (lesen(vorhanden, "editorId") === zuordnung.editorId) return false;
      schreiben(vorhanden, "editorId", zuordnung.editorId);
      dirty.value = true;
      return true;
    }
    const bindingKlasse = feature?.getEType?.();
    const neu = bindingKlasse ? toRaw(editorConfig.value).eClass().getEPackage().getEFactoryInstance().create(bindingKlasse) : null;
    if (!neu) return false;
    if (zuordnung.pattern) schreiben(neu, "pattern", zuordnung.pattern);
    if (zuordnung.nsURI) schreiben(neu, "nsURI", zuordnung.nsURI);
    schreiben(neu, "editorId", zuordnung.editorId);
    if (typeof liste.add === "function") liste.add(neu);
    else if (typeof liste.push === "function") liste.push(neu);
    else return false;
    dirty.value = true;
    return true;
  }
  function addModelSource(location, name, options) {
    console.log("[EditorConfig] addModelSource called:", location, name, options);
    if (!editorConfig.value) {
      console.error("[EditorConfig] EditorConfig not initialized");
      return null;
    }
    const existing = findModelSourceByLocation(location);
    if (existing) {
      console.log("[EditorConfig] Model source already exists:", location);
      return existing;
    }
    const modelSource = factory.createModelSource();
    modelSource.location = location;
    modelSource.name = name || location.split("/").pop() || location;
    modelSource.registerPackages = options?.registerPackages ?? true;
    modelSource.enabled = options?.enabled ?? true;
    console.log("[EditorConfig] Created modelSource:", modelSource.location, modelSource.name);
    const rawConfig = toRaw(editorConfig.value);
    let sources = rawConfig.modelSources;
    console.log("[EditorConfig] rawConfig.modelSources:", sources, "type:", typeof sources);
    if (sources === void 0 && typeof rawConfig.eGet === "function") {
      const eClass = rawConfig.eClass();
      const modelSourcesFeature = eClass.getEStructuralFeature("modelSources");
      console.log("[EditorConfig] Using eGet, modelSourcesFeature:", modelSourcesFeature?.getName?.());
      if (modelSourcesFeature) {
        sources = rawConfig.eGet(modelSourcesFeature);
        console.log("[EditorConfig] Got sources via eGet:", sources, "length:", sources?.length ?? sources?.data?.length);
      }
    }
    if (sources && typeof sources.add === "function") {
      console.log("[EditorConfig] Adding via sources.add()");
      sources.add(modelSource);
      console.log("[EditorConfig] After add, sources length:", sources.length ?? sources.data?.length);
    } else if (sources && typeof sources.push === "function") {
      console.log("[EditorConfig] Adding via sources.push()");
      sources.push(modelSource);
    } else {
      console.error("[EditorConfig] Cannot add to modelSources - no add/push method, sources:", sources);
      return null;
    }
    dirty.value = true;
    triggerRef(editorConfig);
    const allSources = modelSources.value;
    console.log("[EditorConfig] Added model source:", location, "- total modelSources now:", allSources.length);
    return modelSource;
  }
  function removeModelSource(modelSource) {
    if (!editorConfig.value) return false;
    const rawConfig = toRaw(editorConfig.value);
    let sources = rawConfig.modelSources;
    if (sources === void 0 && typeof rawConfig.eGet === "function") {
      const eClass = rawConfig.eClass();
      const modelSourcesFeature = eClass.getEStructuralFeature("modelSources");
      if (modelSourcesFeature) {
        sources = rawConfig.eGet(modelSourcesFeature);
      }
    }
    if (sources && typeof sources.remove === "function") {
      sources.remove(modelSource);
    } else if (sources) {
      const index = sources.indexOf(modelSource);
      if (index >= 0) {
        sources.splice(index, 1);
      }
    }
    dirty.value = true;
    triggerRef(editorConfig);
    console.log("[EditorConfig] Removed model source");
    return true;
  }
  function findModelSourceByLocation(location) {
    for (const source of modelSources.value) {
      const loc = getFeatureValue(source, "location");
      if (loc === location) {
        return source;
      }
    }
    return null;
  }
  function clearModelSources() {
    if (!editorConfig.value) return;
    const rawConfig = toRaw(editorConfig.value);
    let sources = rawConfig.modelSources;
    if (sources === void 0 && typeof rawConfig.eGet === "function") {
      const eClass = rawConfig.eClass();
      const modelSourcesFeature = eClass.getEStructuralFeature("modelSources");
      if (modelSourcesFeature) {
        sources = rawConfig.eGet(modelSourcesFeature);
      }
    }
    if (sources && typeof sources.clear === "function") {
      sources.clear();
    } else if (sources) {
      sources.length = 0;
    }
    dirty.value = true;
    triggerRef(editorConfig);
    console.log("[EditorConfig] Cleared all model sources");
  }
  function addInstanceSource(location, name, options) {
    if (!editorConfig.value) {
      console.error("[EditorConfig] EditorConfig not initialized");
      return null;
    }
    const existing = findInstanceSourceByLocation(location);
    if (existing) {
      console.log("[EditorConfig] Instance source already exists:", location);
      return existing;
    }
    const instanceSource = factory.createInstanceSource();
    instanceSource.location = location;
    instanceSource.name = name || location.split("/").pop() || location;
    instanceSource.resolution = options?.resolution ?? 0;
    instanceSource.enabled = options?.enabled ?? true;
    const rawConfig = toRaw(editorConfig.value);
    let sources = rawConfig.instanceSources;
    if (sources === void 0 && typeof rawConfig.eGet === "function") {
      const eClass = rawConfig.eClass();
      const instanceSourcesFeature = eClass.getEStructuralFeature("instanceSources");
      if (instanceSourcesFeature) {
        sources = rawConfig.eGet(instanceSourcesFeature);
      }
    }
    if (sources && typeof sources.add === "function") {
      sources.add(instanceSource);
    } else if (sources && typeof sources.push === "function") {
      sources.push(instanceSource);
    } else {
      console.error("[EditorConfig] Cannot add to instanceSources - no add/push method");
      return null;
    }
    dirty.value = true;
    triggerRef(editorConfig);
    console.log("[EditorConfig] Added instance source:", location);
    return instanceSource;
  }
  function removeInstanceSource(instanceSource) {
    if (!editorConfig.value) return false;
    const rawConfig = toRaw(editorConfig.value);
    let sources = rawConfig.instanceSources;
    if (sources === void 0 && typeof rawConfig.eGet === "function") {
      const eClass = rawConfig.eClass();
      const instanceSourcesFeature = eClass.getEStructuralFeature("instanceSources");
      if (instanceSourcesFeature) {
        sources = rawConfig.eGet(instanceSourcesFeature);
      }
    }
    if (sources && typeof sources.remove === "function") {
      sources.remove(instanceSource);
    } else if (sources) {
      const index = sources.indexOf(instanceSource);
      if (index >= 0) {
        sources.splice(index, 1);
      }
    }
    dirty.value = true;
    triggerRef(editorConfig);
    console.log("[EditorConfig] Removed instance source");
    return true;
  }
  function findInstanceSourceByLocation(location) {
    for (const source of instanceSources.value) {
      const loc = getFeatureValue(source, "location");
      if (loc === location) {
        return source;
      }
    }
    return null;
  }
  function clearInstanceSources() {
    if (!editorConfig.value) return;
    const rawConfig = toRaw(editorConfig.value);
    let sources = rawConfig.instanceSources;
    if (sources === void 0 && typeof rawConfig.eGet === "function") {
      const eClass = rawConfig.eClass();
      const instanceSourcesFeature = eClass.getEStructuralFeature("instanceSources");
      if (instanceSourcesFeature) {
        sources = rawConfig.eGet(instanceSourcesFeature);
      }
    }
    if (sources && typeof sources.clear === "function") {
      sources.clear();
    } else if (sources) {
      sources.length = 0;
    }
    dirty.value = true;
    triggerRef(editorConfig);
    console.log("[EditorConfig] Cleared all instance sources");
  }
  function setFeatureValue(obj, featureName, value) {
    if (obj[featureName] !== void 0 || !(typeof obj.eGet === "function")) {
      obj[featureName] = value;
    } else {
      const eClass = obj.eClass();
      const feature = eClass?.getEStructuralFeature(featureName);
      if (feature && typeof obj.eSet === "function") {
        obj.eSet(feature, value);
      }
    }
  }
  function getOrCreateLayoutConfig() {
    if (!editorConfig.value) {
      throw new Error("EditorConfig not initialized");
    }
    const rawConfig = toRaw(editorConfig.value);
    let layout = layoutConfig.value;
    if (!layout) {
      layout = factory.createLayoutConfig();
      if (rawConfig.layoutConfig !== void 0 || !(typeof rawConfig.eSet === "function")) {
        rawConfig.layoutConfig = layout;
      } else {
        const eClass = rawConfig.eClass();
        const layoutConfigFeature = eClass.getEStructuralFeature("layoutConfig");
        if (layoutConfigFeature) {
          rawConfig.eSet(layoutConfigFeature, layout);
        }
      }
      dirty.value = true;
      triggerRef(editorConfig);
      console.log("[EditorConfig] Created new LayoutConfig");
    }
    return layout;
  }
  function updateLayoutConfig(dimensions, visibility, activeActivityId, panelPositions) {
    const layout = getOrCreateLayoutConfig();
    const rawLayout = toRaw(layout);
    if (dimensions.primarySidebarWidth !== void 0) {
      setFeatureValue(rawLayout, "primarySidebarWidth", dimensions.primarySidebarWidth);
    }
    if (dimensions.secondarySidebarWidth !== void 0) {
      setFeatureValue(rawLayout, "secondarySidebarWidth", dimensions.secondarySidebarWidth);
    }
    if (dimensions.panelAreaHeight !== void 0) {
      setFeatureValue(rawLayout, "panelAreaHeight", dimensions.panelAreaHeight);
    }
    if (visibility.primarySidebar !== void 0) {
      setFeatureValue(rawLayout, "primarySidebarVisible", visibility.primarySidebar);
    }
    if (visibility.secondarySidebar !== void 0) {
      setFeatureValue(rawLayout, "secondarySidebarVisible", visibility.secondarySidebar);
    }
    if (visibility.panelArea !== void 0) {
      setFeatureValue(rawLayout, "panelAreaVisible", visibility.panelArea);
    }
    if (visibility.activityBar !== void 0) {
      setFeatureValue(rawLayout, "activityBarVisible", visibility.activityBar);
    }
    if (visibility.statusBar !== void 0) {
      setFeatureValue(rawLayout, "statusBarVisible", visibility.statusBar);
    }
    if (activeActivityId !== void 0) {
      setFeatureValue(rawLayout, "activeActivityId", activeActivityId || "");
    }
    if (panelPositions !== void 0) {
      updatePanelPositions(rawLayout, panelPositions);
    }
    dirty.value = true;
    triggerRef(editorConfig);
    console.log("[EditorConfig] Updated layout config");
  }
  function updatePanelPositions(rawLayout, positions) {
    const positionsList = getFeatureValue(rawLayout, "panelPositions");
    if (positionsList && typeof positionsList.clear === "function") {
      positionsList.clear();
    } else if (positionsList && Array.isArray(positionsList)) {
      positionsList.length = 0;
    }
    for (const pos of positions) {
      const panelPosition = factory.createPanelPosition();
      setFeatureValue(panelPosition, "panelId", pos.panelId);
      const locationValue = pos.location === "primary" ? 0 : pos.location === "secondary" ? 1 : 2;
      setFeatureValue(panelPosition, "location", locationValue);
      setFeatureValue(panelPosition, "order", pos.order);
      if (positionsList && typeof positionsList.add === "function") {
        positionsList.add(panelPosition);
      } else if (positionsList && typeof positionsList.push === "function") {
        positionsList.push(panelPosition);
      }
    }
  }
  let openEditorsSource = null;
  function setOpenEditorsSource(source) {
    openEditorsSource = source;
  }
  function getOpenEditors() {
    const layout = layoutConfig.value;
    if (!layout) return [];
    const list = getFeatureValue(toRaw(layout), "openEditors");
    const entries = list?.toArray?.() ?? (list ? Array.from(list) : []);
    return entries.map((entry) => ({
      filePath: String(getFeatureValue(entry, "filePath") ?? ""),
      editorId: String(getFeatureValue(entry, "editorId") ?? ""),
      active: getFeatureValue(entry, "active") === true || getFeatureValue(entry, "active") === "true"
    })).filter((entry) => !!entry.filePath && !!entry.editorId);
  }
  function syncOpenEditorsBeforeSave() {
    if (!openEditorsSource || !editorConfig.value) return;
    try {
      const rawLayout = toRaw(getOrCreateLayoutConfig());
      const list = getFeatureValue(rawLayout, "openEditors");
      if (!list) return;
      if (typeof list.clear === "function") list.clear();
      else if (Array.isArray(list)) list.length = 0;
      for (const state of openEditorsSource()) {
        const entry = factory.createOpenEditor();
        setFeatureValue(entry, "filePath", state.filePath);
        setFeatureValue(entry, "editorId", state.editorId);
        setFeatureValue(entry, "active", state.active);
        if (typeof list.add === "function") list.add(entry);
        else list.push(entry);
      }
    } catch (e) {
      console.warn("[EditorConfig] Could not record the open editors:", e);
    }
  }
  function getLayoutValues() {
    const layout = layoutConfig.value;
    if (!layout) return null;
    const rawLayout = toRaw(layout);
    const panelPositions = [];
    const positionsList = getFeatureValue(rawLayout, "panelPositions");
    if (positionsList) {
      const positions = typeof positionsList.toArray === "function" ? positionsList.toArray() : positionsList;
      for (const pos of positions) {
        const rawPos = toRaw(pos);
        const panelId = getFeatureValue(rawPos, "panelId");
        const locationValue = getFeatureValue(rawPos, "location") ?? 0;
        const order = getFeatureValue(rawPos, "order") ?? 0;
        const location = locationValue === 0 ? "primary" : locationValue === 1 ? "secondary" : "bottom";
        if (panelId) {
          panelPositions.push({ panelId, location, order });
        }
      }
    }
    return {
      dimensions: {
        primarySidebarWidth: getFeatureValue(rawLayout, "primarySidebarWidth") ?? 260,
        secondarySidebarWidth: getFeatureValue(rawLayout, "secondarySidebarWidth") ?? 300,
        panelAreaHeight: getFeatureValue(rawLayout, "panelAreaHeight") ?? 200
      },
      visibility: {
        primarySidebar: getFeatureValue(rawLayout, "primarySidebarVisible") ?? true,
        secondarySidebar: getFeatureValue(rawLayout, "secondarySidebarVisible") ?? true,
        panelArea: getFeatureValue(rawLayout, "panelAreaVisible") ?? false,
        activityBar: getFeatureValue(rawLayout, "activityBarVisible") ?? true,
        statusBar: getFeatureValue(rawLayout, "statusBarVisible") ?? true
      },
      activeActivityId: getFeatureValue(rawLayout, "activeActivityId") || null,
      panelPositions
    };
  }
  function setActiveViewId(viewId) {
    if (!editorConfig.value) return;
    const rawConfig = toRaw(editorConfig.value);
    setFeatureValue(rawConfig, "activeViewId", viewId || "");
    dirty.value = true;
    triggerRef(editorConfig);
    console.log("[EditorConfig] Set active view ID:", viewId);
  }
  function addTreeView(viewState) {
    if (!editorConfig.value) {
      console.error("[EditorConfig] EditorConfig not initialized");
      return null;
    }
    const treeView = factory.createTreeView();
    setFeatureValue(treeView, "id", viewState.id);
    setFeatureValue(treeView, "name", viewState.name);
    if (viewState.description) {
      setFeatureValue(treeView, "description", viewState.description);
    }
    setFeatureValue(treeView, "enabled", viewState.enabled);
    if (viewState.showInActivityBar !== void 0) {
      setFeatureValue(treeView, "showInActivityBar", viewState.showInActivityBar);
    }
    if (viewState.perspectiveIcon) {
      setFeatureValue(treeView, "perspectiveIcon", viewState.perspectiveIcon);
    }
    if (viewState.perspectiveOrder !== void 0) {
      setFeatureValue(treeView, "perspectiveOrder", viewState.perspectiveOrder);
    }
    const rawTreeView = toRaw(treeView);
    const tvEClass = rawTreeView.eClass?.();
    const filtersFeature = tvEClass?.getEStructuralFeature("filters");
    let filtersList = null;
    if (typeof rawTreeView.eGet === "function" && filtersFeature) {
      filtersList = rawTreeView.eGet(filtersFeature);
    }
    if (!filtersList) {
      filtersList = rawTreeView.filters;
    }
    for (const filterState of viewState.filters) {
      const filter = factory.createTreeFilter();
      const filterTypeValue = filterState.filterType === "ECLASS_TYPE" ? 0 : 1;
      setFeatureValue(filter, "filterType", filterTypeValue);
      if (filterState.targetTypeUri) {
        setFeatureValue(filter, "targetTypeUri", filterState.targetTypeUri);
      }
      if (filterState.scope) {
        const scopeValue = filterState.scope === "TYPE_ONLY" ? 0 : 1;
        setFeatureValue(filter, "scope", scopeValue);
      }
      if (filterState.elementUri) {
        setFeatureValue(filter, "elementUri", filterState.elementUri);
      }
      setFeatureValue(filter, "hidden", filterState.hidden);
      if (filtersList && typeof filtersList.add === "function") {
        filtersList.add(filter);
      } else if (filtersList && typeof filtersList.push === "function") {
        filtersList.push(filter);
      }
    }
    console.log("[EditorConfig] Added TreeView with", viewState.filters.length, "filters via EList");
    const rawConfig = toRaw(editorConfig.value);
    const eClass = rawConfig.eClass?.();
    const treeViewsFeature = eClass?.getEStructuralFeature("treeViews");
    let viewsList;
    if (typeof rawConfig.eGet === "function" && treeViewsFeature) {
      viewsList = rawConfig.eGet(treeViewsFeature);
      console.log("[EditorConfig] addTreeView - got viewsList via eGet:", viewsList?.constructor?.name, "length:", viewsList?.length ?? viewsList?.size?.());
    } else {
      viewsList = rawConfig.treeViews;
      if (!viewsList) {
        rawConfig.treeViews = [];
        viewsList = rawConfig.treeViews;
      }
      console.log("[EditorConfig] addTreeView - got viewsList via property:", viewsList?.constructor?.name);
    }
    if (viewsList && typeof viewsList.add === "function") {
      viewsList.add(treeView);
      console.log("[EditorConfig] Added treeView via EList.add(), list length now:", viewsList.length ?? viewsList.size?.());
    } else if (viewsList && typeof viewsList.push === "function") {
      viewsList.push(treeView);
      console.log("[EditorConfig] Added treeView via push(), list length now:", viewsList.length);
    } else {
      console.error("[EditorConfig] Cannot add to treeViews - viewsList:", viewsList, "type:", typeof viewsList);
      return null;
    }
    const container = treeView.eContainer?.();
    console.log("[EditorConfig] TreeView container after add:", container ? "set" : "NOT SET");
    dirty.value = true;
    triggerRef(editorConfig);
    console.log("[EditorConfig] Added tree view:", viewState.name);
    return treeView;
  }
  function removeTreeView(viewId) {
    if (!editorConfig.value) return false;
    const rawConfig = toRaw(editorConfig.value);
    let viewsList = rawConfig.treeViews;
    if (viewsList === void 0 && typeof rawConfig.eGet === "function") {
      const eClass = rawConfig.eClass();
      const treeViewsFeature = eClass.getEStructuralFeature("treeViews");
      if (treeViewsFeature) {
        viewsList = rawConfig.eGet(treeViewsFeature);
      }
    }
    if (!viewsList) return false;
    const views = typeof viewsList.toArray === "function" ? viewsList.toArray() : viewsList;
    let viewToRemove = null;
    for (const view of views) {
      const id = getFeatureValue(toRaw(view), "id");
      if (id === viewId) {
        viewToRemove = view;
        break;
      }
    }
    if (!viewToRemove) return false;
    if (typeof viewsList.remove === "function") {
      viewsList.remove(viewToRemove);
    } else if (Array.isArray(viewsList)) {
      const index = viewsList.indexOf(viewToRemove);
      if (index >= 0) {
        viewsList.splice(index, 1);
      }
    }
    if (activeViewId.value === viewId) {
      setActiveViewId(null);
    }
    dirty.value = true;
    triggerRef(editorConfig);
    console.log("[EditorConfig] Removed tree view:", viewId);
    return true;
  }
  function clearTreeViews() {
    if (!editorConfig.value) return;
    const rawConfig = toRaw(editorConfig.value);
    const eClass = rawConfig.eClass?.();
    const treeViewsFeature = eClass?.getEStructuralFeature("treeViews");
    let viewsList;
    if (typeof rawConfig.eGet === "function" && treeViewsFeature) {
      viewsList = rawConfig.eGet(treeViewsFeature);
    } else {
      viewsList = rawConfig.treeViews;
    }
    console.log("[EditorConfig] clearTreeViews - list type:", viewsList?.constructor?.name, "length:", viewsList?.length ?? viewsList?.size?.());
    if (viewsList && typeof viewsList.clear === "function") {
      viewsList.clear();
      console.log("[EditorConfig] Cleared via EList.clear()");
    } else if (viewsList && Array.isArray(viewsList)) {
      viewsList.length = 0;
      console.log("[EditorConfig] Cleared via array.length = 0");
    }
    setActiveViewId(null);
    dirty.value = true;
    triggerRef(editorConfig);
    console.log("[EditorConfig] Cleared all tree views");
  }
  function syncTreeViewsFromComposable(viewsData) {
    if (!editorConfig.value) {
      console.warn("[EditorConfig] syncTreeViewsFromComposable - no editorConfig");
      return;
    }
    console.log("[EditorConfig] syncTreeViewsFromComposable - starting with", viewsData.views.length, "views to sync");
    clearTreeViews();
    let addedCount = 0;
    for (const viewState of viewsData.views) {
      console.log("[EditorConfig] syncTreeViewsFromComposable - adding view:", viewState.name, "with", viewState.filters.length, "filters");
      const result = addTreeView(viewState);
      if (result) {
        addedCount++;
      } else {
        console.error("[EditorConfig] syncTreeViewsFromComposable - failed to add view:", viewState.name);
      }
    }
    if (viewsData.activeViewId) {
      setActiveViewId(viewsData.activeViewId);
    }
    console.log("[EditorConfig] syncTreeViewsFromComposable - completed, added", addedCount, "of", viewsData.views.length, "views");
  }
  function getTreeViewsForComposable() {
    const result = {
      views: [],
      activeViewId: activeViewId.value
    };
    for (const view of treeViews.value) {
      const rawView = toRaw(view);
      const viewState = {
        id: getFeatureValue(rawView, "id") || "",
        name: getFeatureValue(rawView, "name") || "",
        description: getFeatureValue(rawView, "description"),
        enabled: getFeatureValue(rawView, "enabled") ?? true,
        filters: [],
        // Perspective configuration
        showInActivityBar: getFeatureValue(rawView, "showInActivityBar") ?? false,
        perspectiveIcon: getFeatureValue(rawView, "perspectiveIcon"),
        perspectiveOrder: getFeatureValue(rawView, "perspectiveOrder") ?? 100
      };
      const filtersList = getFeatureValue(rawView, "filters");
      if (filtersList) {
        const filters = typeof filtersList.toArray === "function" ? filtersList.toArray() : filtersList;
        for (const filter of filters) {
          const rawFilter = toRaw(filter);
          const filterTypeValue = getFeatureValue(rawFilter, "filterType");
          const filterType = filterTypeValue === 1 ? "ELEMENT" : "ECLASS_TYPE";
          const scopeValue = getFeatureValue(rawFilter, "scope");
          const scope = scopeValue === 1 ? "TYPE_AND_SUBTYPES" : "TYPE_ONLY";
          viewState.filters.push({
            filterType,
            targetTypeUri: getFeatureValue(rawFilter, "targetTypeUri"),
            scope,
            elementUri: getFeatureValue(rawFilter, "elementUri"),
            // Strict boolean conversion (XMI may return string "false"/"true")
            hidden: (() => {
              const v = getFeatureValue(rawFilter, "hidden");
              return v === true || v === "true";
            })()
          });
        }
      }
      result.views.push(viewState);
    }
    return result;
  }
  function reset() {
    resource.value = null;
    editorConfig.value = null;
    workspaceFilePath.value = null;
    workspaceRepository.value = null;
    workspaceFileEntry.value = null;
    initialized.value = false;
    dirty.value = false;
  }
  return {
    // State
    editorConfig,
    customIconLibraries,
    iconMappings,
    modelSources,
    editorBindings,
    instanceSources,
    layoutConfig,
    treeViews,
    activeViewId,
    packageResolverChain,
    initialized,
    loading,
    dirty,
    workspaceFilePath,
    workspaceRepository,
    workspaceFileEntry,
    // Methods
    loadFromString,
    loadFromRepository,
    createNewConfig,
    saveToString,
    saveToRepository,
    saveToFileSystem,
    setFileEntry,
    markDirty,
    reset,
    projectAspects,
    setProjectAspects,
    aspectsVersion,
    // Icon mapping methods
    addIconMapping,
    removeIconMapping,
    clearIconMappings,
    // Custom icon library methods
    addCustomIcon,
    removeCustomIcon,
    loadCustomIconsIntoRegistry,
    // Model source methods
    merkeEditorWahl,
    addModelSource,
    removeModelSource,
    findModelSourceByLocation,
    clearModelSources,
    // Instance source methods
    addInstanceSource,
    removeInstanceSource,
    findInstanceSourceByLocation,
    clearInstanceSources,
    // Layout config methods
    getOrCreateLayoutConfig,
    updateLayoutConfig,
    getLayoutValues,
    // Open file tabs
    setOpenEditorsSource,
    getOpenEditors,
    // Tree views methods
    setActiveViewId,
    addTreeView,
    removeTreeView,
    clearTreeViews,
    syncTreeViewsFromComposable,
    getTreeViewsForComposable,
    // Package resolver chain methods
    getOrCreatePackageResolverChain,
    addPackageResolver,
    removePackageResolver
  };
}
let sharedInstance = null;
function useSharedEditorConfig() {
  if (!sharedInstance) {
    console.log("[EditorConfig] Creating new shared instance");
    sharedInstance = useEditorConfig();
    sharedInstance.createNewConfig();
    console.log("[EditorConfig] Created default in-memory config, initialized:", sharedInstance.initialized.value);
  }
  return sharedInstance;
}
async function parseEditorConfig(xmiContent, filePath) {
  useSharedEditorConfig();
  const rs = new BasicResourceSet();
  const res = new XMIResource(URI.createURI(filePath));
  rs.getResources().push(res);
  res.setResourceSet(rs);
  await res.loadFromString(xmiContent);
  const contents = res.getContents();
  return contents.length > 0 ? contents.get(0) : null;
}
function getGlobalEditorConfig() {
  return sharedInstance;
}

const CONSTRAINT_EXTENSIONS = [".c-ocl", ".cocl"];
function isConstraintFile(entry) {
  const name = entry.name.toLowerCase();
  return !entry.isDirectory && CONSTRAINT_EXTENSIONS.some((ext) => name.endsWith(ext));
}
function folderOf(path) {
  const cut = path.lastIndexOf("/");
  return cut < 0 ? "" : path.slice(0, cut);
}
function entriesIn(tree, folder) {
  if (!folder) return tree;
  for (const entry of tree) {
    if (!entry.isDirectory) continue;
    if (entry.path === folder) return entry.children ?? [];
    if (folder.startsWith(entry.path + "/")) return entriesIn(entry.children ?? [], folder);
  }
  return [];
}
function constraintFilesBeside(workspacePath, tree) {
  return entriesIn(tree, folderOf(workspacePath)).filter(isConstraintFile).sort((a, b) => a.name.localeCompare(b.name));
}
async function loadConstraintFilesBeside(workspacePath, tree, io) {
  const loaded = [];
  for (const entry of constraintFilesBeside(workspacePath, tree)) {
    try {
      const content = await io.read(entry);
      if (content && await io.load(content, entry.path)) loaded.push(entry.path);
    } catch (e) {
      console.warn("[Workspace] Constraint file could not be loaded:", entry.path, e);
    }
  }
  return loaded;
}

function readFeature(obj, name) {
  const o = obj;
  if (!o) return void 0;
  if (o[name] !== void 0) return o[name];
  const feature = o.eClass?.()?.getEStructuralFeature?.(name);
  return feature && typeof o.eGet === "function" ? o.eGet(feature) : void 0;
}
function isEnabled(obj) {
  const value = readFeature(obj, "enabled");
  return !(value === false || value === "false");
}
function text(obj, name) {
  const value = readFeature(obj, name);
  return value === void 0 || value === null ? "" : String(value);
}
function fileName(location) {
  return location.split("/").pop() || location;
}
function modelEntry(source, index, input) {
  const location = text(source, "location");
  const entry = {
    key: `model:${index}:${location}`,
    label: text(source, "name") || fileName(location),
    location,
    status: "not-loaded",
    source
  };
  const packageName = input.loadedModels.get(location);
  if (!isEnabled(source)) entry.status = "disabled";
  else if (packageName !== void 0) {
    entry.status = "loaded";
    entry.detail = packageName;
  } else {
    const note = input.describeLocation?.(location);
    if (note) entry.detail = note;
    else if (!input.fileExists(location, "model")) entry.status = "missing";
  }
  return entry;
}
function instanceEntry(source, index, input) {
  const location = text(source, "location") || text(source, "path");
  const entry = {
    key: `instance:${index}:${location}`,
    label: fileName(location),
    location,
    status: "not-loaded",
    source
  };
  if (!isEnabled(source)) entry.status = "disabled";
  else if (input.openInstances.has(location)) entry.status = "loaded";
  else if (!input.fileExists(location, "instance")) entry.status = "missing";
  return entry;
}
function resolverEntry(source, index) {
  const kind = text(source, "kind");
  const scopeName = text(source, "scopeName");
  return {
    key: `resolver:${index}`,
    label: text(source, "name") || kind || `Resolver ${index + 1}`,
    location: text(source, "baseUrl"),
    status: isEnabled(source) ? "loaded" : "disabled",
    detail: [kind, scopeName].filter(Boolean).join(" · ") || void 0,
    source
  };
}
function sectionOf(section, input) {
  let entries = [];
  try {
    entries = section.entries(input.config, input.live ?? false);
  } catch (e) {
    console.warn(`[Workspace] Section ${section.id} failed:`, e);
  }
  return {
    id: section.id,
    title: section.title,
    icon: section.icon,
    emptyText: section.emptyText,
    entries,
    actions: (entry) => input.live && section.actions ? section.actions(entry) : []
  };
}
function buildWorkspaceOverview(input) {
  return {
    models: input.modelSources.map((s, i) => modelEntry(s, i, input)),
    instances: input.instanceSources.map((s, i) => instanceEntry(s, i, input)),
    constraints: input.constraintFiles.map((path) => ({
      key: `constraints:${path}`,
      label: fileName(path),
      location: path,
      status: input.loadedConstraints.has(path) ? "loaded" : "not-loaded"
    })),
    resolvers: input.resolvers.map((s, i) => resolverEntry(s, i)).filter((e) => !input.resolverKinds || input.resolverKinds.has(text(e.source, "kind") || "LOCAL")),
    sections: [...input.sections ?? []].sort((a, b) => (a.order ?? 100) - (b.order ?? 100)).map((section) => sectionOf(section, input))
  };
}
function addableFiles(files, extensions, declared) {
  const taken = new Set(declared.map((e) => e.location));
  return files.filter((f) => extensions.some((ext) => f.name.toLowerCase().endsWith(ext))).filter((f) => !taken.has(f.path)).sort((a, b) => a.path.localeCompare(b.path));
}

function collectOpenEditors(tabs, activeTabId, binding) {
  const states = [];
  for (const tab of tabs) {
    const editorId = binding.editorIdOf(tab.id);
    const filePath = binding.filePathOf(tab.id);
    if (!editorId || !filePath) continue;
    states.push({ filePath, editorId, active: tab.id === activeTabId });
  }
  return states;
}
async function restoreOpenEditors(states, io) {
  const failed = [];
  for (const state of states) {
    if (io.isOpen(state)) continue;
    try {
      if (!await io.open(state)) failed.push(state.filePath);
    } catch (e) {
      console.warn("[Workspace] Reopening failed:", state.filePath, e);
      failed.push(state.filePath);
    }
  }
  const active = states.find((state) => state.active && !failed.includes(state.filePath));
  if (active) io.activate(active);
  return failed;
}

function message(e) {
  return e instanceof Error ? e.message : String(e);
}
async function addModels(items, deps) {
  const result = { added: [], skipped: [], failed: [] };
  const seen = /* @__PURE__ */ new Set();
  const pending = [];
  for (const item of items) {
    const path = item.entry.path;
    if (seen.has(path) || deps.isDeclared(path)) result.skipped.push(path);
    else pending.push(item);
    seen.add(path);
  }
  const loaded = [];
  for (const [index, item] of pending.entries()) {
    deps.onProgress?.(index + 1, pending.length, item.entry.name);
    try {
      const model = await deps.load(item.content, item.entry.path);
      if (model) loaded.push({ item, model });
      else result.failed.push({ path: item.entry.path, error: "Modell konnte nicht geladen werden" });
    } catch (e) {
      result.failed.push({ path: item.entry.path, error: message(e) });
    }
  }
  for (const { item, model } of loaded) {
    if (model.ePackage) {
      try {
        await deps.register(model.ePackage);
      } catch (e) {
        console.warn("[addModels] OCL registration failed:", item.entry.path, e);
      }
    }
    deps.declare(item.entry.path, model.name);
    result.added.push(item.entry.path);
  }
  if (result.added.length > 0) {
    await deps.save();
    const sourceIds = [...new Set(loaded.map(({ item }) => item.entry.sourceId).filter((id) => !!id))];
    await deps.reloadInstances(sourceIds);
  }
  return result;
}

const _hoisted_1$1 = {
  class: "ws-editor",
  "data-testid": "gene.WorkspaceEditor"
};
const _hoisted_2$1 = { class: "ws-head" };
const _hoisted_3$1 = { class: "ws-head-text" };
const _hoisted_4$1 = { class: "ws-head-name" };
const _hoisted_5$1 = { class: "ws-head-path" };
const _hoisted_6$1 = {
  key: 0,
  class: "ws-preview-tag"
};
const _hoisted_7$1 = ["disabled", "title"];
const _hoisted_8$1 = {
  key: 0,
  class: "ws-notice",
  role: "alert",
  "data-testid": "gene.WorkspaceEditor.Notice"
};
const _hoisted_9$1 = { class: "ws-sections" };
const _hoisted_10$1 = ["data-testid"];
const _hoisted_11$1 = { class: "ws-section-head" };
const _hoisted_12$1 = { class: "ws-section-title" };
const _hoisted_13$1 = { class: "ws-count" };
const _hoisted_14$1 = ["title", "data-testid", "onClick"];
const _hoisted_15$1 = {
  key: 0,
  class: "ws-adding"
};
const _hoisted_16$1 = ["data-testid", "onClick"];
const _hoisted_17$1 = ["placeholder", "data-testid"];
const _hoisted_18$1 = ["disabled"];
const _hoisted_19$1 = {
  key: 0,
  class: "ws-adding-sep"
};
const _hoisted_20$1 = ["onClick"];
const _hoisted_21$1 = {
  key: 1,
  class: "ws-empty"
};
const _hoisted_22$1 = {
  key: 1,
  class: "ws-list"
};
const _hoisted_23$1 = ["title"];
const _hoisted_24$1 = { class: "ws-row-text" };
const _hoisted_25$1 = { class: "ws-row-label" };
const _hoisted_26$1 = { class: "ws-row-sub" };
const _hoisted_27$1 = ["data-testid"];
const _hoisted_28$1 = ["disabled", "onClick"];
const _hoisted_29$1 = ["onClick"];
const _hoisted_30$1 = {
  key: 2,
  class: "ws-empty"
};
const _hoisted_31 = {
  key: 0,
  class: "ws-section",
  "data-testid": "gene.WorkspaceEditor.constraints"
};
const _hoisted_32 = { class: "ws-section-head" };
const _hoisted_33 = { class: "ws-count" };
const _hoisted_34 = {
  key: 0,
  class: "ws-list"
};
const _hoisted_35 = { class: "ws-row-text" };
const _hoisted_36 = { class: "ws-row-label" };
const _hoisted_37 = { class: "ws-row-sub" };
const _hoisted_38 = ["onClick"];
const _hoisted_39 = {
  key: 1,
  class: "ws-empty"
};
const _hoisted_40 = ["data-testid"];
const _hoisted_41 = { class: "ws-section-head" };
const _hoisted_42 = { class: "ws-section-title" };
const _hoisted_43 = { class: "ws-count" };
const _hoisted_44 = {
  key: 0,
  class: "ws-list"
};
const _hoisted_45 = { class: "ws-row-text" };
const _hoisted_46 = { class: "ws-row-label" };
const _hoisted_47 = { class: "ws-row-sub" };
const _hoisted_48 = ["title", "disabled", "data-testid", "onClick"];
const _hoisted_49 = {
  key: 1,
  class: "ws-empty"
};
const _hoisted_50 = {
  key: 1,
  class: "ws-section",
  "data-testid": "gene.WorkspaceEditor.resolvers"
};
const _hoisted_51 = { class: "ws-section-head" };
const _hoisted_52 = { class: "ws-count" };
const _hoisted_53 = {
  key: 0,
  class: "ws-list"
};
const _hoisted_54 = { class: "ws-row-text" };
const _hoisted_55 = { class: "ws-row-label" };
const _hoisted_56 = { class: "ws-row-sub" };
const _hoisted_57 = {
  key: 1,
  class: "ws-empty"
};
const _hoisted_58 = {
  key: 0,
  class: "ws-panels"
};
const _hoisted_59 = ["data-testid"];
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "WorkspaceEditor",
  props: {
    name: {},
    path: {},
    dirty: { type: Boolean },
    overview: {},
    addableModels: {},
    addableInstances: {},
    readonly: { type: Boolean },
    templates: {},
    notice: {},
    panels: {},
    fileTags: { type: Function }
  },
  emits: ["save", "open", "remove", "add", "action", "settings", "openWorkspace", "close", "create"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const STATUS_LABEL = {
      loaded: "geladen",
      "not-loaded": "nicht geladen",
      missing: "nicht gefunden",
      disabled: "deaktiviert",
      connected: "verbunden",
      connecting: "verbindet …",
      disconnected: "getrennt",
      error: "Fehler"
    };
    const isCwm = computed$1(() => /\.cws$/i.test(props.path));
    const splitView = computed$1(() => !!props.panels?.length);
    const fileSections = computed$1(() => [
      ...isCwm.value ? [] : [{ kind: "model", title: "Modelle", icon: "pi pi-sitemap", entries: props.overview.models, empty: "Keine Modelle eingetragen." }],
      // In a CWM workspace its files are the resources
      isCwm.value ? { kind: "instance", title: "Ressourcen", icon: "pi pi-file", entries: props.overview.instances, empty: "Keine Ressourcen eingetragen." } : { kind: "instance", title: "Instanzen", icon: "pi pi-file", entries: props.overview.instances, empty: "Keine Instanzdateien eingetragen." }
    ]);
    const adding = ref$1(null);
    function toggleAdding(kind) {
      adding.value = adding.value === kind ? null : kind;
      creating.value = null;
    }
    const creating = ref$1(null);
    const newName = ref$1("");
    function startCreating(templateId) {
      creating.value = templateId;
      newName.value = "";
    }
    function create() {
      const name = newName.value.trim();
      if (!creating.value || !name) return;
      emit("create", creating.value, name);
      creating.value = null;
      adding.value = null;
    }
    function add(kind, file) {
      adding.value = null;
      emit("add", kind, file);
    }
    function showsStatus(status) {
      return !props.readonly || status === "missing" || status === "disabled";
    }
    function addable(kind) {
      return kind === "model" ? props.addableModels : props.addableInstances;
    }
    function isRemote(location) {
      return /^[a-z][a-z0-9+.-]*:\/\//i.test(location);
    }
    function tone(status) {
      if (props.readonly) return status === "missing" ? "bad" : status === "disabled" ? "off" : "plain";
      if (status === "loaded" || status === "connected") return "ok";
      if (status === "missing" || status === "error") return "bad";
      if (status === "disabled") return "off";
      return "idle";
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createElementVNode("header", _hoisted_2$1, [
          _cache[11] || (_cache[11] = createElementVNode(
            "i",
            { class: "pi pi-box ws-head-icon" },
            null,
            -1
            /* CACHED */
          )),
          createElementVNode("div", _hoisted_3$1, [
            createElementVNode(
              "span",
              _hoisted_4$1,
              toDisplayString(__props.name),
              1
              /* TEXT */
            ),
            createElementVNode(
              "span",
              _hoisted_5$1,
              toDisplayString(__props.path),
              1
              /* TEXT */
            )
          ]),
          __props.readonly ? (openBlock(), createElementBlock("span", _hoisted_6$1, "Vorschau")) : createCommentVNode("v-if", true),
          __props.readonly ? (openBlock(), createElementBlock("button", {
            key: 1,
            class: "ws-btn ws-btn--primary",
            "data-testid": "gene.WorkspaceEditor.OpenWorkspace",
            onClick: _cache[0] || (_cache[0] = ($event) => emit("openWorkspace"))
          }, [..._cache[7] || (_cache[7] = [
            createElementVNode(
              "i",
              { class: "pi pi-folder-open" },
              null,
              -1
              /* CACHED */
            ),
            createElementVNode(
              "span",
              null,
              "Workspace öffnen",
              -1
              /* CACHED */
            )
          ])])) : createCommentVNode("v-if", true),
          !__props.readonly ? (openBlock(), createElementBlock("button", {
            key: 2,
            class: normalizeClass(["ws-btn", { "ws-btn--primary": __props.dirty }]),
            disabled: !__props.dirty,
            title: __props.dirty ? "Workspace speichern" : "Keine ungespeicherten Änderungen",
            "data-testid": "gene.WorkspaceEditor.Save",
            onClick: _cache[1] || (_cache[1] = ($event) => emit("save"))
          }, [
            _cache[8] || (_cache[8] = createElementVNode(
              "i",
              { class: "pi pi-save" },
              null,
              -1
              /* CACHED */
            )),
            createElementVNode(
              "span",
              null,
              toDisplayString(__props.dirty ? "Speichern" : "Gespeichert"),
              1
              /* TEXT */
            )
          ], 10, _hoisted_7$1)) : createCommentVNode("v-if", true),
          !__props.readonly ? (openBlock(), createElementBlock("button", {
            key: 3,
            class: "ws-btn",
            title: "Darstellung, Aktionen, Storage …",
            onClick: _cache[2] || (_cache[2] = ($event) => emit("settings", "icons"))
          }, [..._cache[9] || (_cache[9] = [
            createElementVNode(
              "i",
              { class: "pi pi-cog" },
              null,
              -1
              /* CACHED */
            ),
            createElementVNode(
              "span",
              null,
              "Einstellungen",
              -1
              /* CACHED */
            )
          ])])) : createCommentVNode("v-if", true),
          !__props.readonly ? (openBlock(), createElementBlock("button", {
            key: 4,
            class: "ws-btn",
            title: "Workspace schließen und zur Startansicht zurückkehren",
            "data-testid": "gene.WorkspaceEditor.Close",
            onClick: _cache[3] || (_cache[3] = ($event) => emit("close"))
          }, [..._cache[10] || (_cache[10] = [
            createElementVNode(
              "i",
              { class: "pi pi-sign-out" },
              null,
              -1
              /* CACHED */
            ),
            createElementVNode(
              "span",
              null,
              "Workspace schließen",
              -1
              /* CACHED */
            )
          ])])) : createCommentVNode("v-if", true)
        ]),
        __props.notice ? (openBlock(), createElementBlock("p", _hoisted_8$1, [
          _cache[12] || (_cache[12] = createElementVNode(
            "i",
            { class: "pi pi-exclamation-triangle" },
            null,
            -1
            /* CACHED */
          )),
          createElementVNode(
            "span",
            null,
            toDisplayString(__props.notice),
            1
            /* TEXT */
          )
        ])) : createCommentVNode("v-if", true),
        createElementVNode(
          "div",
          {
            class: normalizeClass(["ws-body", { "ws-body--split": unref(splitView) }])
          },
          [
            createElementVNode("div", _hoisted_9$1, [
              createCommentVNode(" Models (EMF only) and instances: declared in the workspace file, can be added and removed "),
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(unref(fileSections), (section) => {
                  return openBlock(), createElementBlock("section", {
                    key: section.kind,
                    class: "ws-section",
                    "data-testid": `gene.WorkspaceEditor.${section.kind}`
                  }, [
                    createElementVNode("div", _hoisted_11$1, [
                      createElementVNode(
                        "i",
                        {
                          class: normalizeClass(section.icon)
                        },
                        null,
                        2
                        /* CLASS */
                      ),
                      createElementVNode(
                        "span",
                        _hoisted_12$1,
                        toDisplayString(section.title),
                        1
                        /* TEXT */
                      ),
                      createElementVNode(
                        "span",
                        _hoisted_13$1,
                        toDisplayString(section.entries.length),
                        1
                        /* TEXT */
                      ),
                      !__props.readonly ? (openBlock(), createElementBlock("button", {
                        key: 0,
                        class: "ws-icon-btn ws-section-add",
                        title: `${section.title} hinzufügen`,
                        "data-testid": `gene.WorkspaceEditor.${section.kind}.Add`,
                        onClick: ($event) => toggleAdding(section.kind)
                      }, [..._cache[13] || (_cache[13] = [
                        createElementVNode(
                          "i",
                          { class: "pi pi-plus" },
                          null,
                          -1
                          /* CACHED */
                        )
                      ])], 8, _hoisted_14$1)) : createCommentVNode("v-if", true)
                    ]),
                    unref(adding) === section.kind ? (openBlock(), createElementBlock("div", _hoisted_15$1, [
                      section.kind === "instance" ? (openBlock(), createElementBlock(
                        Fragment,
                        { key: 0 },
                        [
                          (openBlock(true), createElementBlock(
                            Fragment,
                            null,
                            renderList(__props.templates ?? [], (template) => {
                              return openBlock(), createElementBlock(
                                Fragment,
                                {
                                  key: template.id
                                },
                                [
                                  unref(creating) !== template.id ? (openBlock(), createElementBlock("button", {
                                    key: 0,
                                    class: "ws-adding-item ws-adding-new",
                                    "data-testid": `gene.WorkspaceEditor.instance.New.${template.id}`,
                                    onClick: ($event) => startCreating(template.id)
                                  }, [
                                    createElementVNode(
                                      "i",
                                      {
                                        class: normalizeClass(template.icon)
                                      },
                                      null,
                                      2
                                      /* CLASS */
                                    ),
                                    createElementVNode(
                                      "span",
                                      null,
                                      toDisplayString(template.label) + " …",
                                      1
                                      /* TEXT */
                                    )
                                  ], 8, _hoisted_16$1)) : (openBlock(), createElementBlock(
                                    "form",
                                    {
                                      key: 1,
                                      class: "ws-new-form",
                                      onSubmit: withModifiers(create, ["prevent"])
                                    },
                                    [
                                      createElementVNode(
                                        "i",
                                        {
                                          class: normalizeClass(template.icon)
                                        },
                                        null,
                                        2
                                        /* CLASS */
                                      ),
                                      withDirectives(createElementVNode("input", {
                                        "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => isRef(newName) ? newName.value = $event : null),
                                        class: "ws-new-input",
                                        placeholder: `Name für ${template.label}`,
                                        "data-testid": `gene.WorkspaceEditor.instance.New.${template.id}.Name`,
                                        autofocus: "",
                                        onKeydown: _cache[5] || (_cache[5] = withKeys(($event) => creating.value = null, ["esc"]))
                                      }, null, 40, _hoisted_17$1), [
                                        [vModelText, unref(newName)]
                                      ]),
                                      createElementVNode("button", {
                                        type: "submit",
                                        class: "ws-btn ws-btn--primary",
                                        disabled: !unref(newName).trim()
                                      }, "Anlegen", 8, _hoisted_18$1)
                                    ],
                                    32
                                    /* NEED_HYDRATION */
                                  ))
                                ],
                                64
                                /* STABLE_FRAGMENT */
                              );
                            }),
                            128
                            /* KEYED_FRAGMENT */
                          )),
                          __props.templates?.length ? (openBlock(), createElementBlock("hr", _hoisted_19$1)) : createCommentVNode("v-if", true)
                        ],
                        64
                        /* STABLE_FRAGMENT */
                      )) : createCommentVNode("v-if", true),
                      (openBlock(true), createElementBlock(
                        Fragment,
                        null,
                        renderList(addable(section.kind), (file) => {
                          return openBlock(), createElementBlock("button", {
                            key: file.path,
                            class: "ws-adding-item",
                            onClick: ($event) => add(section.kind, file)
                          }, [
                            _cache[14] || (_cache[14] = createElementVNode(
                              "i",
                              { class: "pi pi-plus-circle" },
                              null,
                              -1
                              /* CACHED */
                            )),
                            createElementVNode(
                              "span",
                              null,
                              toDisplayString(file.path),
                              1
                              /* TEXT */
                            )
                          ], 8, _hoisted_20$1);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      )),
                      addable(section.kind).length === 0 ? (openBlock(), createElementBlock("p", _hoisted_21$1, " Keine weiteren passenden Dateien in dieser Quelle. ")) : createCommentVNode("v-if", true)
                    ])) : createCommentVNode("v-if", true),
                    section.entries.length ? (openBlock(), createElementBlock("ul", _hoisted_22$1, [
                      (openBlock(true), createElementBlock(
                        Fragment,
                        null,
                        renderList(section.entries, (entry) => {
                          return openBlock(), createElementBlock("li", {
                            key: entry.key,
                            class: "ws-row"
                          }, [
                            createElementVNode("span", {
                              class: normalizeClass(["ws-dot", `ws-dot--${tone(entry.status)}`]),
                              title: STATUS_LABEL[entry.status]
                            }, null, 10, _hoisted_23$1),
                            createElementVNode("div", _hoisted_24$1, [
                              createElementVNode(
                                "span",
                                _hoisted_25$1,
                                toDisplayString(entry.label),
                                1
                                /* TEXT */
                              ),
                              createElementVNode("span", _hoisted_26$1, [
                                createTextVNode(
                                  toDisplayString(entry.location),
                                  1
                                  /* TEXT */
                                ),
                                entry.detail ? (openBlock(), createElementBlock(
                                  Fragment,
                                  { key: 0 },
                                  [
                                    createTextVNode(
                                      " · " + toDisplayString(entry.detail),
                                      1
                                      /* TEXT */
                                    )
                                  ],
                                  64
                                  /* STABLE_FRAGMENT */
                                )) : createCommentVNode("v-if", true)
                              ]),
                              __props.fileTags?.(section.kind, entry).length ? (openBlock(), createElementBlock("span", {
                                key: 0,
                                class: "ws-tags",
                                "data-testid": `gene.WorkspaceEditor.${section.kind}.Tags@${entry.label}`
                              }, [
                                (openBlock(true), createElementBlock(
                                  Fragment,
                                  null,
                                  renderList(__props.fileTags(section.kind, entry), (tag) => {
                                    return openBlock(), createBlock(resolveDynamicComponent(tag.open ? "button" : "span"), {
                                      key: tag.label,
                                      type: tag.open ? "button" : void 0,
                                      class: normalizeClass(["ws-tag", { "ws-tag--action": !!tag.open }]),
                                      title: tag.title,
                                      "data-testid": `gene.WorkspaceEditor.Tag@${tag.label}`,
                                      onClick: ($event) => tag.open?.()
                                    }, {
                                      default: withCtx(() => [
                                        tag.icon ? (openBlock(), createElementBlock(
                                          "i",
                                          {
                                            key: 0,
                                            class: normalizeClass(tag.icon)
                                          },
                                          null,
                                          2
                                          /* CLASS */
                                        )) : createCommentVNode("v-if", true),
                                        createTextVNode(
                                          toDisplayString(tag.label),
                                          1
                                          /* TEXT */
                                        )
                                      ]),
                                      _: 2
                                      /* DYNAMIC */
                                    }, 1032, ["type", "class", "title", "data-testid", "onClick"]);
                                  }),
                                  128
                                  /* KEYED_FRAGMENT */
                                ))
                              ], 8, _hoisted_27$1)) : createCommentVNode("v-if", true)
                            ]),
                            showsStatus(entry.status) ? (openBlock(), createElementBlock(
                              "span",
                              {
                                key: 0,
                                class: normalizeClass(["ws-status", `ws-status--${tone(entry.status)}`])
                              },
                              toDisplayString(STATUS_LABEL[entry.status]),
                              3
                              /* TEXT, CLASS */
                            )) : createCommentVNode("v-if", true),
                            !__props.readonly ? (openBlock(), createElementBlock("button", {
                              key: 1,
                              class: "ws-icon-btn",
                              title: "Öffnen",
                              disabled: entry.status === "missing" || isRemote(entry.location),
                              onClick: ($event) => emit("open", section.kind, entry)
                            }, [..._cache[15] || (_cache[15] = [
                              createElementVNode(
                                "i",
                                { class: "pi pi-external-link" },
                                null,
                                -1
                                /* CACHED */
                              )
                            ])], 8, _hoisted_28$1)) : createCommentVNode("v-if", true),
                            !__props.readonly ? (openBlock(), createElementBlock("button", {
                              key: 2,
                              class: "ws-icon-btn ws-icon-btn--danger",
                              title: "Aus dem Workspace entfernen",
                              onClick: ($event) => emit("remove", section.kind, entry)
                            }, [..._cache[16] || (_cache[16] = [
                              createElementVNode(
                                "i",
                                { class: "pi pi-trash" },
                                null,
                                -1
                                /* CACHED */
                              )
                            ])], 8, _hoisted_29$1)) : createCommentVNode("v-if", true)
                          ]);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ])) : (openBlock(), createElementBlock(
                      "p",
                      _hoisted_30$1,
                      toDisplayString(section.empty),
                      1
                      /* TEXT */
                    ))
                  ], 8, _hoisted_10$1);
                }),
                128
                /* KEYED_FRAGMENT */
              )),
              createCommentVNode(" Constraint files: those beside the .wsp - a CWM workspace has none "),
              !unref(isCwm) ? (openBlock(), createElementBlock("section", _hoisted_31, [
                createElementVNode("div", _hoisted_32, [
                  _cache[17] || (_cache[17] = createElementVNode(
                    "i",
                    { class: "pi pi-check-square" },
                    null,
                    -1
                    /* CACHED */
                  )),
                  _cache[18] || (_cache[18] = createElementVNode(
                    "span",
                    { class: "ws-section-title" },
                    "Constraints",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "span",
                    _hoisted_33,
                    toDisplayString(__props.overview.constraints.length),
                    1
                    /* TEXT */
                  )
                ]),
                __props.overview.constraints.length ? (openBlock(), createElementBlock("ul", _hoisted_34, [
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(__props.overview.constraints, (entry) => {
                      return openBlock(), createElementBlock("li", {
                        key: entry.key,
                        class: "ws-row"
                      }, [
                        createElementVNode(
                          "span",
                          {
                            class: normalizeClass(["ws-dot", `ws-dot--${tone(entry.status)}`])
                          },
                          null,
                          2
                          /* CLASS */
                        ),
                        createElementVNode("div", _hoisted_35, [
                          createElementVNode(
                            "span",
                            _hoisted_36,
                            toDisplayString(entry.label),
                            1
                            /* TEXT */
                          ),
                          createElementVNode(
                            "span",
                            _hoisted_37,
                            toDisplayString(entry.location),
                            1
                            /* TEXT */
                          )
                        ]),
                        showsStatus(entry.status) ? (openBlock(), createElementBlock(
                          "span",
                          {
                            key: 0,
                            class: normalizeClass(["ws-status", `ws-status--${tone(entry.status)}`])
                          },
                          toDisplayString(STATUS_LABEL[entry.status]),
                          3
                          /* TEXT, CLASS */
                        )) : createCommentVNode("v-if", true),
                        !__props.readonly ? (openBlock(), createElementBlock("button", {
                          key: 1,
                          class: "ws-icon-btn",
                          title: "Öffnen",
                          onClick: ($event) => emit("open", "constraints", entry)
                        }, [..._cache[19] || (_cache[19] = [
                          createElementVNode(
                            "i",
                            { class: "pi pi-external-link" },
                            null,
                            -1
                            /* CACHED */
                          )
                        ])], 8, _hoisted_38)) : createCommentVNode("v-if", true)
                      ]);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ])) : (openBlock(), createElementBlock("p", _hoisted_39, "Keine .c-ocl-Dateien neben der Workspace-Datei."))
              ])) : createCommentVNode("v-if", true),
              createCommentVNode(" Contributed sections (gene.workspace.sections) "),
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(__props.overview.sections, (section) => {
                  return openBlock(), createElementBlock("section", {
                    key: section.id,
                    class: "ws-section",
                    "data-testid": `gene.WorkspaceEditor.${section.id}`
                  }, [
                    createElementVNode("div", _hoisted_41, [
                      createElementVNode(
                        "i",
                        {
                          class: normalizeClass(section.icon)
                        },
                        null,
                        2
                        /* CLASS */
                      ),
                      createElementVNode(
                        "span",
                        _hoisted_42,
                        toDisplayString(section.title),
                        1
                        /* TEXT */
                      ),
                      createElementVNode(
                        "span",
                        _hoisted_43,
                        toDisplayString(section.entries.length),
                        1
                        /* TEXT */
                      )
                    ]),
                    section.entries.length ? (openBlock(), createElementBlock("ul", _hoisted_44, [
                      (openBlock(true), createElementBlock(
                        Fragment,
                        null,
                        renderList(section.entries, (entry) => {
                          return openBlock(), createElementBlock("li", {
                            key: entry.key,
                            class: "ws-row"
                          }, [
                            createElementVNode(
                              "span",
                              {
                                class: normalizeClass(["ws-dot", `ws-dot--${tone(entry.status)}`])
                              },
                              null,
                              2
                              /* CLASS */
                            ),
                            createElementVNode("div", _hoisted_45, [
                              createElementVNode(
                                "span",
                                _hoisted_46,
                                toDisplayString(entry.label),
                                1
                                /* TEXT */
                              ),
                              createElementVNode("span", _hoisted_47, [
                                createTextVNode(
                                  toDisplayString(entry.location),
                                  1
                                  /* TEXT */
                                ),
                                entry.detail ? (openBlock(), createElementBlock(
                                  Fragment,
                                  { key: 0 },
                                  [
                                    createTextVNode(
                                      " · " + toDisplayString(entry.detail),
                                      1
                                      /* TEXT */
                                    )
                                  ],
                                  64
                                  /* STABLE_FRAGMENT */
                                )) : createCommentVNode("v-if", true)
                              ])
                            ]),
                            showsStatus(entry.status) ? (openBlock(), createElementBlock(
                              "span",
                              {
                                key: 0,
                                class: normalizeClass(["ws-status", `ws-status--${tone(entry.status)}`])
                              },
                              toDisplayString(STATUS_LABEL[entry.status]),
                              3
                              /* TEXT, CLASS */
                            )) : createCommentVNode("v-if", true),
                            !__props.readonly ? (openBlock(true), createElementBlock(
                              Fragment,
                              { key: 1 },
                              renderList(section.actions(entry), (action) => {
                                return openBlock(), createElementBlock("button", {
                                  key: action.id,
                                  class: "ws-icon-btn",
                                  title: action.title,
                                  disabled: action.disabled,
                                  "data-testid": `gene.WorkspaceEditor.${section.id}.${action.id}`,
                                  onClick: ($event) => emit("action", action)
                                }, [
                                  createElementVNode(
                                    "i",
                                    {
                                      class: normalizeClass(action.icon)
                                    },
                                    null,
                                    2
                                    /* CLASS */
                                  )
                                ], 8, _hoisted_48);
                              }),
                              128
                              /* KEYED_FRAGMENT */
                            )) : createCommentVNode("v-if", true)
                          ]);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ])) : (openBlock(), createElementBlock(
                      "p",
                      _hoisted_49,
                      toDisplayString(section.emptyText),
                      1
                      /* TEXT */
                    ))
                  ], 8, _hoisted_40);
                }),
                128
                /* KEYED_FRAGMENT */
              )),
              createCommentVNode(" Resolvers: edited in the settings dialog "),
              createCommentVNode(" Package resolvers find metamodels: a CWM workspace has its metamodels from the UI "),
              !unref(isCwm) ? (openBlock(), createElementBlock("section", _hoisted_50, [
                createElementVNode("div", _hoisted_51, [
                  _cache[21] || (_cache[21] = createElementVNode(
                    "i",
                    { class: "pi pi-link" },
                    null,
                    -1
                    /* CACHED */
                  )),
                  _cache[22] || (_cache[22] = createElementVNode(
                    "span",
                    { class: "ws-section-title" },
                    "Package-Resolver",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "span",
                    _hoisted_52,
                    toDisplayString(__props.overview.resolvers.length),
                    1
                    /* TEXT */
                  ),
                  !__props.readonly ? (openBlock(), createElementBlock("button", {
                    key: 0,
                    class: "ws-icon-btn ws-section-add",
                    title: "Resolver bearbeiten",
                    onClick: _cache[6] || (_cache[6] = ($event) => emit("settings", "resolvers"))
                  }, [..._cache[20] || (_cache[20] = [
                    createElementVNode(
                      "i",
                      { class: "pi pi-pencil" },
                      null,
                      -1
                      /* CACHED */
                    )
                  ])])) : createCommentVNode("v-if", true)
                ]),
                __props.overview.resolvers.length ? (openBlock(), createElementBlock("ul", _hoisted_53, [
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(__props.overview.resolvers, (entry) => {
                      return openBlock(), createElementBlock("li", {
                        key: entry.key,
                        class: "ws-row"
                      }, [
                        createElementVNode(
                          "span",
                          {
                            class: normalizeClass(["ws-dot", `ws-dot--${tone(entry.status)}`])
                          },
                          null,
                          2
                          /* CLASS */
                        ),
                        createElementVNode("div", _hoisted_54, [
                          createElementVNode(
                            "span",
                            _hoisted_55,
                            toDisplayString(entry.label),
                            1
                            /* TEXT */
                          ),
                          createElementVNode("span", _hoisted_56, [
                            createTextVNode(
                              toDisplayString(entry.detail),
                              1
                              /* TEXT */
                            ),
                            entry.location ? (openBlock(), createElementBlock(
                              Fragment,
                              { key: 0 },
                              [
                                createTextVNode(
                                  " · " + toDisplayString(entry.location),
                                  1
                                  /* TEXT */
                                )
                              ],
                              64
                              /* STABLE_FRAGMENT */
                            )) : createCommentVNode("v-if", true)
                          ])
                        ])
                      ]);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ])) : (openBlock(), createElementBlock("p", _hoisted_57, "Keine Resolver - Modelle werden nur aus den eingetragenen Dateien geladen."))
              ])) : createCommentVNode("v-if", true)
            ]),
            createCommentVNode(" Contributed panels (gene.workspace.panels): the overview of all resources, beside the files "),
            __props.panels?.length ? (openBlock(), createElementBlock("div", _hoisted_58, [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(__props.panels, (panel) => {
                  return openBlock(), createElementBlock("div", {
                    key: panel.id,
                    class: "ws-panel",
                    "data-testid": `gene.WorkspaceEditor.Panel.${panel.id}`
                  }, [
                    (openBlock(), createBlock(
                      resolveDynamicComponent(panel.component),
                      mergeProps({ ref_for: true }, panel.props),
                      null,
                      16
                      /* FULL_PROPS */
                    ))
                  ], 8, _hoisted_59);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])) : createCommentVNode("v-if", true)
          ],
          2
          /* CLASS */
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

const WorkspaceEditor = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-04c109a2"]]);

async function mayLeaveWorkspace(current) {
  const unsavedFiles = current.unsavedFiles ?? [];
  if (!current.loaded || !current.dirty && unsavedFiles.length === 0) return true;
  const choice = await current.ask(current.name, unsavedFiles);
  if (choice === "cancel") return false;
  if (choice === "discard") return true;
  try {
    await current.save();
    return true;
  } catch (e) {
    console.error("[Workspace] Saving before the switch failed - staying:", e);
    return false;
  }
}
const WORKSPACE_PREVIEW_TAB = "workspace-preview";
function workspaceTabs(tabs, isFileTab) {
  return tabs.filter((tab) => tab.closable !== false && tab.id !== WORKSPACE_PREVIEW_TAB && isFileTab(tab.id));
}
function unloadWorkspace(parts) {
  const steps = [
    ["tabs", () => {
      for (const id of parts.tabIds) parts.closeTab(id);
    }],
    ["instances", parts.clearInstances],
    ["models", parts.unloadModels],
    ["ocl", parts.resetOcl],
    ["atlas", parts.disconnectAtlas]
  ];
  for (const [name, step] of steps) {
    try {
      step();
    } catch (e) {
      console.error(`[Workspace] Unloading ${name} failed:`, e);
    }
  }
}
function openDecision(currentPath, nextPath) {
  if (!currentPath) return "open";
  return currentPath === nextPath ? "same" : "ask";
}

const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()));
function createEditorLoading(frame = nextFrame) {
  const active = ref$1(false);
  const name = ref$1("");
  let running = 0;
  async function run(fileName, work) {
    running++;
    name.value = fileName ?? "";
    active.value = true;
    try {
      await frame();
      await frame();
      const result = await work();
      await nextTick();
      await frame();
      return result;
    } finally {
      running--;
      if (running === 0) active.value = false;
    }
  }
  return { active, name, run };
}

function registered(nsURI) {
  const candidate = EPackageRegistry.INSTANCE.get(nsURI);
  return !!candidate && typeof candidate.getEClassifiers === "function";
}
function nsUriOf(ecoreXml) {
  return ecoreXml.match(/<ecore:EPackage[^>]*?\bnsURI="([^"]+)"/)?.[1];
}
function walk(entries, out) {
  for (const e of entries ?? []) {
    if (e.isDirectory || e.children) walk(e.children, out);
    else out.push(e);
  }
  return out;
}
function nsUrisDeclaredIn(xml) {
  const skip = /* @__PURE__ */ new Set(["http://www.omg.org/XMI", "http://www.w3.org/2001/XMLSchema-instance", "http://www.eclipse.org/emf/2002/Ecore"]);
  const head = xml.slice(0, 2e4);
  const found = /* @__PURE__ */ new Set();
  for (const m of head.matchAll(/xmlns:[\w.-]+="([^"]+)"/g)) if (!skip.has(m[1])) found.add(m[1]);
  return [...found];
}
function createMetamodelResolver(deps) {
  async function fromWorkspace(wanted, searched, resolved) {
    const fs = deps.fileSystem();
    const mb = deps.modelBrowser();
    if (!fs?.filesBySource || !mb?.loadEcoreFile || wanted.size === 0) return;
    const sourceId = deps.workspaceSourceId();
    const sources = (fs.sources?.value ?? []).filter((s) => !sourceId || s.id === sourceId);
    for (const source of sources) {
      const ecores = walk(fs.filesBySource.get(source.id), []).filter((e) => String(e.name ?? e.path ?? "").toLowerCase().endsWith(".ecore"));
      if (ecores.length === 0) continue;
      searched.push(`Workspace ${source.name ?? source.id}`);
      for (const entry of ecores) {
        if (wanted.size === 0) return;
        let content;
        try {
          content = await fs.readTextFile(entry);
        } catch {
          continue;
        }
        const nsURI = nsUriOf(content);
        if (!nsURI || !wanted.has(nsURI)) continue;
        await mb.loadEcoreFile(content, entry.path);
        if (registered(nsURI)) {
          resolved.push(nsURI);
          wanted.delete(nsURI);
        }
      }
    }
  }
  async function fromSources(wanted, searched, resolved, entry) {
    const mb = deps.modelBrowser();
    if (!mb?.loadEcoreFile) return;
    for (const source of deps.sources?.() ?? []) {
      if (wanted.size === 0) return;
      let result;
      try {
        result = await source.fetch([...wanted], entry);
      } catch (e) {
        console.warn(`[MetamodelResolver] Quelle ${source.id} fehlgeschlagen:`, e);
        continue;
      }
      searched.push(...result.searched);
      for (const [nsURI, content] of result.found) {
        if (!registered(nsURI)) await mb.loadEcoreFile(content, `${source.id}:${nsURI}`);
        if (wanted.has(nsURI) && registered(nsURI)) {
          resolved.push(nsURI);
          wanted.delete(nsURI);
        }
      }
      for (const nsURI of [...wanted]) {
        if (registered(nsURI)) {
          resolved.push(nsURI);
          wanted.delete(nsURI);
        }
      }
    }
  }
  return {
    async resolve(nsURIs, entry) {
      const searched = [];
      const resolved = [];
      const wanted = new Set(nsURIs.filter((ns) => !registered(ns)));
      for (const ns of nsURIs) if (!wanted.has(ns)) resolved.push(ns);
      try {
        await fromWorkspace(wanted, searched, resolved);
        await fromSources(wanted, searched, resolved, entry);
      } catch (e) {
        console.warn("[MetamodelResolver] Aufloesung abgebrochen:", e);
      }
      return { resolved, missing: [...wanted], searched };
    }
  };
}

function nsURIsOf(ePackage, out) {
  const ns = ePackage?.getNsURI?.();
  if (ns) out.add(ns);
  for (const sub of ePackage?.getESubpackages?.() ?? []) nsURIsOf(sub, out);
}
function locationVariants(location, workspacePath) {
  const folder = workspacePath && workspacePath.includes("/") ? workspacePath.slice(0, workspacePath.lastIndexOf("/")) : "";
  const beside = !location.startsWith("/") && folder ? `${folder}/${location}` : location;
  return [.../* @__PURE__ */ new Set([beside, location, location.replace(/^\//, "")])];
}
function catalogNsURIs(catalogs) {
  return new Set(catalogs.flatMap((c) => c.models.flatMap((m) => [m.nsURI, ...m.subNsURIs ?? []])));
}
function createProjectMetamodels(deps) {
  const catalog = shallowRef$1(/* @__PURE__ */ new Set());
  let reading = null;
  async function readCatalogs() {
    if (!reading) {
      reading = (async () => {
        const catalogs = await Promise.all(deps.sources().map((s) => s.catalog?.().catch(() => null) ?? Promise.resolve(null)));
        const found = catalogNsURIs(catalogs.filter((c) => !!c));
        const before = catalog.value;
        if (found.size !== before.size || [...found].some((ns) => !before.has(ns))) catalog.value = found;
        return found;
      })().finally(() => {
        reading = null;
      });
    }
    return reading;
  }
  function emfNsURIs() {
    const files = new Set(deps.modelLocations().flatMap((l) => locationVariants(l, deps.workspacePath())));
    const out = /* @__PURE__ */ new Set();
    for (const p of deps.registryPackages()) {
      if (p.sourceFile && files.has(p.sourceFile)) {
        out.add(p.nsURI);
        nsURIsOf(p.ePackage, out);
      }
    }
    return out;
  }
  return {
    nsURIs() {
      const kind = deps.workspaceKind();
      if (kind === "cwm") {
        if (catalog.value.size === 0) void readCatalogs();
        return catalog.value.size > 0 ? catalog.value : null;
      }
      if (kind === "emf") {
        const set = emfNsURIs();
        return set.size > 0 ? set : null;
      }
      return null;
    },
    async ensureLoaded() {
      if (deps.workspaceKind() !== "cwm") return;
      const nsURIs = await readCatalogs();
      if (nsURIs.size > 0) await deps.resolve([...nsURIs]);
    }
  };
}

let _instance = null;
function registerWorkspaceActions(service, tsm) {
  _instance = service;
  if (tsm) {
    tsm.registerService("gene.workspace.actions", service);
  }
}
function getWorkspaceActions() {
  return _instance;
}

function createEditorFront({ editorArtById }) {
  const editorIdByTab = /* @__PURE__ */ new Map();
  const filePathByTab = /* @__PURE__ */ new Map();
  let front = null;
  return {
    bindTab(tabId, editorId, filePath) {
      editorIdByTab.set(tabId, editorId);
      if (filePath) filePathByTab.set(tabId, filePath);
    },
    releaseTab(tabId) {
      editorIdByTab.delete(tabId);
      filePathByTab.delete(tabId);
      if (front === tabId) front = null;
    },
    setFrontTab(tabId) {
      front = tabId ?? null;
    },
    frontTabId() {
      return front;
    },
    editorIdOf(tabId) {
      return editorIdByTab.get(tabId);
    },
    filePathOf(tabId) {
      return filePathByTab.get(tabId);
    },
    frontArt() {
      const editorId = front === null ? void 0 : editorIdByTab.get(front);
      return editorId === void 0 ? void 0 : editorArtById(editorId);
    },
    frontFilePath() {
      return front === null ? null : filePathByTab.get(front) ?? null;
    }
  };
}

async function prepareMetamodelConverter(entry, sources, install) {
  if (!install) return { searched: [], note: "Instanzbaum bietet keinen URIConverter-Haken" };
  for (const source of sources) {
    if (!source.converterFor) continue;
    const found = await source.converterFor(entry);
    if (!found) continue;
    install(found.converter);
    return { searched: found.searched };
  }
  return { searched: [], note: "keine Fundstelle fuer fehlende Metamodelle" };
}

function registerUsedModels(resource, deps) {
  const register = deps.modelBrowserComposables?.registerLoadedPackage;
  const registry = deps.modelBrowserComposables?.useSharedModelRegistry?.();
  if (!register || !registry) return [];
  const known = new Set(registry.allPackages.value.map((p) => p.nsURI));
  const registered = [];
  for (const ePackage of packagesOf(resource)) {
    const nsURI = ePackage.getNsURI?.();
    if (!nsURI || known.has(nsURI)) continue;
    try {
      register(ePackage, nsURI);
      known.add(nsURI);
      registered.push(nsURI);
    } catch (e) {
      console.warn("[UsedModels] Metamodell nicht als Modell registrierbar:", nsURI, e);
    }
  }
  return registered;
}
function packagesOf(resource) {
  const contents = resource?.getContents?.();
  if (!contents) return [];
  const found = /* @__PURE__ */ new Map();
  const visit = (obj) => {
    const ePackage = obj?.eClass?.()?.getEPackage?.();
    const nsURI = ePackage?.getNsURI?.();
    if (nsURI && !found.has(nsURI)) found.set(nsURI, ePackage);
    for (const child of obj?.eContents?.() ?? []) visit(child);
  };
  for (const root of contents) visit(root);
  return [...found.values()];
}

function createContributionRegistry(keyOf) {
  const items = shallowRef$1([]);
  const unregister = (key) => {
    items.value = items.value.filter((i) => keyOf(i) !== key);
  };
  return {
    items,
    register(item) {
      const key = keyOf(item);
      items.value = [...items.value.filter((i) => keyOf(i) !== key), item];
      return () => {
        if (items.value.includes(item)) unregister(key);
      };
    },
    unregister
  };
}

const metamodelSources = createContributionRegistry((s) => s.id);
const workspaceSections = createContributionRegistry((s) => s.id);
const instanceTemplates = createContributionRegistry((t) => t.id);
const workspacePanels = createContributionRegistry((p) => p.id);
const workspaceFileTags = createContributionRegistry((t) => t.id);

const EDITOR_ART = serviceId("gene.editor.art");

const METAMODEL_SOURCES = serviceId("gene.metamodel.sources");
const WORKSPACE_SECTIONS = serviceId("gene.workspace.sections");
const RESOLVER_KINDS = serviceId("gene.resolver.kinds");
serviceId("gene.filesystem.providers");
const INSTANCE_TEMPLATES = serviceId("gene.workspace.instanceTemplates");
const WORKSPACE_PANELS = serviceId("gene.workspace.panels");
const WORKSPACE_FILE_TAGS = serviceId("gene.workspace.fileTags");
const WORKSPACE_NEW_RESOURCE = serviceId("gene.workspace.newResource");

const PROJECT_METAMODELS = serviceId("gene.workspace.metamodels");

const _hoisted_1 = { class: "dialog-content" };
const _hoisted_2 = { class: "field" };
const _hoisted_3 = { class: "field" };
const _hoisted_4 = { class: "save-confirm-body" };
const _hoisted_5 = { class: "save-confirm-text" };
const _hoisted_6 = { class: "save-confirm-lead" };
const _hoisted_7 = { class: "save-confirm-hint" };
const _hoisted_8 = { class: "save-confirm-body" };
const _hoisted_9 = { class: "save-confirm-text" };
const _hoisted_10 = { class: "save-confirm-files" };
const _hoisted_11 = { class: "save-confirm-body" };
const _hoisted_12 = { class: "save-confirm-text" };
const _hoisted_13 = { class: "save-confirm-lead" };
const _hoisted_14 = {
  class: "save-confirm-files",
  "data-testid": "gene.LeaveWorkspaceDialog.Files"
};
const _hoisted_15 = {
  key: 1,
  class: "save-confirm-hint"
};
const _hoisted_16 = { class: "save-confirm-body" };
const _hoisted_17 = { class: "save-confirm-text" };
const _hoisted_18 = { class: "save-confirm-lead" };
const _hoisted_19 = { class: "save-confirm-body" };
const _hoisted_20 = { class: "save-confirm-text" };
const _hoisted_21 = { class: "save-confirm-lead" };
const _hoisted_22 = { class: "save-confirm-body" };
const _hoisted_23 = { class: "save-confirm-text" };
const _hoisted_24 = { class: "save-confirm-lead" };
const _hoisted_25 = { class: "save-confirm-hint" };
const _hoisted_26 = {
  key: 7,
  class: "loading-overlay",
  role: "status",
  "aria-live": "polite",
  "data-testid": "gene.LoadingOverlay"
};
const _hoisted_27 = { class: "loading-content" };
const _hoisted_28 = { class: "loading-text" };
const _hoisted_29 = { class: "loading-title" };
const _hoisted_30 = ["title"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "App",
  setup(__props) {
    const OCL_SOURCES = ["http://www.eclipse.org/fennec/m2x/ocl/1.0", "http://www.eclipse.org/emf/2002/Ecore/OCL", "http://www.eclipse.org/OCL/Pivot"];
    function isOclSource(s) {
      return !!s && OCL_SOURCES.includes(s);
    }
    const problemsService = useSharedProblemsService();
    const tsm = inject("tsm");
    const GeneLayout = shallowRef$1(null);
    const layoutStateService = shallowRef$1(null);
    const perspectiveService = shallowRef$1(null);
    const perspectiveManager = shallowRef$1(null);
    const fileExplorerComponents = shallowRef$1(null);
    const modelBrowserComponents = shallowRef$1(null);
    const instanceTreeComponents = shallowRef$1(null);
    const propertiesPanelComponents = shallowRef$1(null);
    const metamodelerComponents = shallowRef$1(null);
    const atlasBrowserComponents = shallowRef$1(null);
    const showAtlasUploadDialog = ref$1(false);
    const atlasUploadContent = ref$1("");
    const atlasUploadFilename = ref$1("");
    const atlasUploadKind = ref$1("schema");
    function openAtlasUploadDialog(content, filename, kind = "schema") {
      if (!atlasBrowserComponents.value) {
        const abc = tsm.getService("ui.atlas-browser.components");
        if (abc) atlasBrowserComponents.value = abc;
      }
      if (!atlasBrowserComponents.value?.AtlasUploadDialog) {
        console.warn("[App] Atlas Browser plugin not loaded — cannot open upload dialog");
        return;
      }
      atlasUploadContent.value = content;
      atlasUploadFilename.value = filename;
      atlasUploadKind.value = kind;
      showAtlasUploadDialog.value = true;
    }
    tsm.registerService("gene.atlas.openUpload", openAtlasUploadDialog);
    const metamodelResolver = createMetamodelResolver({
      fileSystem: () => tsm.getService("gene.filesystem"),
      workspaceSourceId: () => currentWorkspaceEntry.value?.sourceId,
      modelBrowser: () => modelBrowserComposables.value ?? tsm.getService("ui.model-browser.composables"),
      sources: () => metamodelSources.items.value
    });
    tsm.registerService("gene.metamodel.resolver", metamodelResolver);
    const projectMetamodels = createProjectMetamodels({
      workspaceKind: () => {
        const path = currentWorkspaceEntry.value?.path;
        return path ? /\.cws$/i.test(path) ? "cwm" : "emf" : null;
      },
      sources: () => metamodelSources.items.value,
      modelLocations: () => toArray(getGlobalEditorConfig()?.modelSources?.value).filter((source) => readFeature(source, "enabled") !== false).map((source) => String(readFeature(source, "location") ?? "")).filter(Boolean),
      workspacePath: () => currentWorkspaceEntry.value?.path ?? null,
      registryPackages: () => (modelBrowserComposables.value ?? tsm.getService("ui.model-browser.composables"))?.useSharedModelRegistry?.()?.allPackages?.value ?? [],
      resolve: (nsURIs) => metamodelResolver.resolve(nsURIs)
    });
    tsm.registerService(PROJECT_METAMODELS, projectMetamodels);
    const instanceTreeComposables = shallowRef$1(null);
    const modelBrowserComposables = shallowRef$1(null);
    const metamodelerComposables = shallowRef$1(null);
    const editorContextService = shallowRef$1(null);
    const workspaceComponentsService = shallowRef$1(null);
    const workspaceComposablesService = shallowRef$1(null);
    const perspective = computed$1(() => {
      const service = perspectiveService.value;
      if (service) {
        return service.useSharedPerspective();
      }
      return null;
    });
    const currentPerspective = computed$1(() => {
      if (perspectiveManager.value) {
        return perspectiveManager.value.state.currentPerspectiveId ?? "explorer";
      }
      return perspective.value?.state.currentPerspective ?? "explorer";
    });
    const workspace = computed$1(() => {
      const composables = workspaceComposablesService.value;
      if (composables) {
        return composables.useSharedWorkspace();
      }
      return null;
    });
    const selectedFile = ref$1(null);
    let _isWorkspaceOpen = null;
    const workspaceActionsService = {
      loadModel: (entry, content) => handleModelAdd(entry, content),
      loadModels: (items, unreadable) => handleModelsAdd(items, unreadable),
      loadInstances: (entry, content, mode) => withEditorLoading(entry?.name, () => handleInstanceAdd(entry, content, mode)),
      openWorkspace: (entry, content) => handleOpenWorkspace(entry, content),
      openMetamodelInEditor: (entry, content) => withEditorLoading(entry?.name, () => handleMetamodelEdit(entry, content)),
      loadCoclFile: (entry, content) => handleCoclAdd(entry, content),
      loadTransformation: (entry, content) => handleTransformationLoad(entry, content),
      loadDmnFile: (entry, content) => handleDmnLoad(entry, content),
      openXmlFile: (entry, content) => handleXmlOpen(entry, content),
      openPdfFile: (entry) => handlePdfOpen(entry),
      openMdFile: (entry, content) => handleMdOpen(entry, content),
      openCwmEditor: (entry, content) => handleCwmOpen(entry, content),
      openCwmModelingEditor: (entry, content) => handleCwmModelingOpen(entry, content),
      openCwmModelEditor: (entry, content) => handleCwmModelOpen(entry, content),
      openCwmAspectEditor: (aspect, entry, content) => handleCwmAspectOpen(aspect, entry, content),
      instanceTemplates: () => currentWorkspaceEntry.value ? templatesForWorkspace(currentWorkspaceEntry.value.path) : [],
      createInstanceFromTemplate: (templateId, name, folder, sourceId) => createInstanceFromTemplate(templateId, name, folder, sourceId),
      publishToAtlas: (entry, content) => handleAtlasPublish(entry, content),
      selectObject: (obj) => handleObjectSelect(),
      selectFile: (file) => handleFileSelect(file),
      showProblemsPanel: () => handleShowProblems(),
      openSearchDialog: (options) => {
        if (options) {
          handleReferenceSearch(options.feature, options.resource, options.callback, options.candidates);
        } else {
          if (vordereInstanzResource()) showSearchDialog.value = true;
        }
      },
      createInstance: (classInfo) => handleCreateInstance(classInfo),
      merkeEditorWahl: (zuordnung) => {
        const editorConfig = getGlobalEditorConfig();
        if (!editorConfig?.merkeEditorWahl?.(zuordnung)) return;
        tsm.getService("gene.editor.context")?.setEditorZuordnungen?.(
          editorConfig.editorBindings?.value ?? []
        );
      },
      get isWorkspaceOpen() {
        if (!_isWorkspaceOpen) {
          _isWorkspaceOpen = computed$1(() => !!currentWorkspaceEntry.value);
        }
        return _isWorkspaceOpen;
      }
    };
    registerWorkspaceActions(workspaceActionsService, tsm);
    const commandPaletteRef = ref$1(null);
    const commandRegistryRef = shallowRef$1(null);
    const approvalDialogRef = ref$1(null);
    const approvalDialogProps = ref$1({ resultStatus: "", resultMessage: "", actions: [] });
    const pendingArtifacts = ref$1([]);
    const xmiImportDialogRef = ref$1(null);
    const xmiImportDialogComponent = shallowRef$1(null);
    tsm.whenService("gene.action.components", (components) => {
      xmiImportDialogComponent.value = components?.XmiImportDialog ? markRaw(components.XmiImportDialog) : null;
    });
    const xmiImportProps = ref$1({ xmiContent: "", name: "" });
    const saveConfirmVisible = ref$1(false);
    const saveConfirmInfo = ref$1({ errorCount: 0, totalCount: 0 });
    let saveConfirmResolve = null;
    const addToWorkspaceVisible = ref$1(false);
    const addToWorkspaceName = ref$1("");
    let addToWorkspaceResolve = null;
    function wantsInWorkspace(editorConfig, entry) {
      if (!currentWorkspaceEntry.value || isLoadingWorkspace.value || listedInWorkspace(editorConfig, entry.path)) return Promise.resolve(true);
      return new Promise((resolve) => {
        addToWorkspaceResolve?.(false);
        addToWorkspaceName.value = entry.name || entry.path;
        addToWorkspaceResolve = resolve;
        addToWorkspaceVisible.value = true;
      });
    }
    function listedInWorkspace(editorConfig, path) {
      if (workspaceFileHeld(path) || editorConfig.findInstanceSourceByLocation?.(path)) return true;
      const sources = toRaw$1(editorConfig.instanceSources?.value ?? []);
      return sources.some((source) => {
        const location = String(source?.location ?? source?.getLocation?.() ?? "");
        return !!location && findWorkspaceFile(location)?.path === path;
      });
    }
    function resolveAddToWorkspace(add) {
      addToWorkspaceVisible.value = false;
      const resolve = addToWorkspaceResolve;
      addToWorkspaceResolve = null;
      resolve?.(add);
    }
    const leaveWorkspaceVisible = ref$1(false);
    const leaveWorkspaceName = ref$1("");
    let leaveWorkspaceResolve = null;
    const leaveWorkspaceFiles = ref$1([]);
    function askLeaveWorkspace(name, unsavedFiles) {
      leaveWorkspaceResolve?.("cancel");
      leaveWorkspaceName.value = name;
      leaveWorkspaceFiles.value = unsavedFiles;
      leaveWorkspaceVisible.value = true;
      return new Promise((resolve) => {
        leaveWorkspaceResolve = resolve;
      });
    }
    const switchWorkspaceVisible = ref$1(false);
    const switchWorkspaceNext = ref$1("");
    let switchWorkspaceResolve = null;
    function askSwitchWorkspace(nextName) {
      switchWorkspaceResolve?.(false);
      switchWorkspaceNext.value = nextName;
      switchWorkspaceVisible.value = true;
      return new Promise((resolve) => {
        switchWorkspaceResolve = resolve;
      });
    }
    const closeTabVisible = ref$1(false);
    const closeTabFiles = ref$1([]);
    let closeTabResolve = null;
    function askCloseTab(files) {
      closeTabResolve?.("cancel");
      closeTabFiles.value = files;
      closeTabVisible.value = true;
      return new Promise((resolve) => {
        closeTabResolve = resolve;
      });
    }
    function resolveCloseTab(choice) {
      closeTabVisible.value = false;
      const resolve = closeTabResolve;
      closeTabResolve = null;
      resolve?.(choice);
    }
    async function saveResourceToFile(resource) {
      const fileSystem = tsm.getService("gene.filesystem");
      const sourceId = currentWorkspaceEntry.value?.sourceId;
      const path = String(resource.getURI?.() ?? "");
      const entry = sourceId ? fileSystem?.getFileByPath?.(sourceId, path) : void 0;
      if (!entry) throw new Error(`Datei nicht gefunden: ${path}`);
      await fileSystem.writeTextFile(entry, resource.saveToString());
      resource.setModified?.(false);
    }
    async function saveAllWorkspaceFiles() {
      const itc = instanceTreeComposables.value;
      if (!itc?.offeneInstanzTabIds?.().includes(itc.WORKSPACE_DOCUMENT_ID)) return;
      const failed = [];
      for (const resource of itc.getSharedResources?.(itc.workspaceDokument()) ?? []) {
        try {
          await saveResourceToFile(resource);
        } catch (e) {
          console.warn("[App] Saving failed:", resource.getURI?.(), e);
          failed.push(String(resource.getURI?.() ?? ""));
        }
      }
      itc.workspaceDokument().instance.triggerUpdate?.();
      if (getGlobalEditorConfig()?.dirty?.value) {
        try {
          await saveWorkspace();
        } catch (e) {
          console.warn("[App] Saving the workspace file failed:", e);
          failed.push(currentWorkspaceEntry.value?.path ?? "Workspace");
        }
      }
      if (failed.length) {
        problemsService.addIssue({ severity: "error", message: `Nicht gespeichert: ${failed.join(", ")}`, source: "general", objectLabel: "Workspace", eClassName: "Speichern" });
      }
    }
    tsm.registerService("gene.instances.saveAll", {
      /** A CWM workspace saves all its files at once - no dialog */
      handles: () => !!currentWorkspaceEntry.value && /\.cws$/i.test(currentWorkspaceEntry.value.path ?? ""),
      save: saveAllWorkspaceFiles
    });
    async function mayCloseTab(tabId) {
      const itc = instanceTreeComposables.value;
      const lost = itc?.instanzTabUngesichertReferenziert?.(tabId) ?? [];
      if (lost.length === 0) return true;
      const choice = await askCloseTab(lost.map((r) => String(r.getURI?.() ?? "")));
      if (choice === "cancel") return false;
      if (choice === "save") {
        try {
          for (const resource of lost) await saveResourceToFile(resource);
        } catch (e) {
          console.warn("[App] Saving before close failed:", e);
          return false;
        }
      }
      return true;
    }
    function resolveSwitchWorkspace(proceed) {
      switchWorkspaceVisible.value = false;
      const resolve = switchWorkspaceResolve;
      switchWorkspaceResolve = null;
      resolve?.(proceed);
    }
    function resolveLeaveWorkspace(choice) {
      leaveWorkspaceVisible.value = false;
      const resolve = leaveWorkspaceResolve;
      leaveWorkspaceResolve = null;
      resolve?.(choice);
    }
    function resolveSaveConfirm(proceed) {
      saveConfirmVisible.value = false;
      const resolve = saveConfirmResolve;
      saveConfirmResolve = null;
      resolve?.(proceed);
    }
    const repairPromptVisible = ref$1(false);
    const repairPromptName = ref$1("");
    let repairPending = null;
    const metamodelLoadErrorVisible = ref$1(false);
    const metamodelLoadError = ref$1({ name: "", message: "" });
    async function resolveRepairPrompt(doRepair) {
      repairPromptVisible.value = false;
      const pending = repairPending;
      repairPending = null;
      if (!doRepair || !pending) return;
      const mb = modelBrowserComposables.value;
      const mm = metamodelerComposables.value;
      try {
        const repaired = mb.repairLegacyEcoreHrefs(pending.content);
        try {
          mb.unregisterModelBySourceFile?.(pending.entry.path);
        } catch {
        }
        const tabId = mm.tabIdFuer?.(pending.entry.path) ?? `metamodel:${pending.entry.path}`;
        const metamodeler = mm.metamodelerFuerTab?.(tabId) ?? mm.useSharedMetamodeler();
        const info = await metamodeler.loadFromEcoreString(repaired, pending.entry.path, pending.fileHandle);
        if (info) {
          try {
            metamodeler.dirty.value = true;
          } catch {
          }
          oeffneMetamodellTab(tabId, pending.entry.name || "Metamodell");
        } else {
          showMetamodelLoadError(pending.entry, "Reparatur hat das Laden nicht ermöglicht.");
        }
      } catch (e) {
        showMetamodelLoadError(pending.entry, String(e?.message ?? e));
      }
    }
    function showMetamodelLoadError(entry, message) {
      metamodelLoadError.value = { name: entry?.name || entry?.path || "Metamodell", message };
      metamodelLoadErrorVisible.value = true;
    }
    function registerMetamodelerSaveConfirm() {
      const comp = metamodelerComposables.value;
      if (!comp?.setMetamodelerConfirmSaveHandler) return;
      comp.setMetamodelerConfirmSaveHandler((info) => {
        return new Promise((resolve) => {
          saveConfirmResolve?.(false);
          saveConfirmInfo.value = info;
          saveConfirmResolve = resolve;
          saveConfirmVisible.value = true;
        });
      });
    }
    function getCommandContext() {
      const pm = perspectiveManager.value;
      return {
        perspectiveId: pm?.state?.currentPerspectiveId || "explorer",
        hasWorkspace: !!pm?.state?.workspace,
        hasSelection: false,
        editorMode: "instance"
      };
    }
    onMounted(() => {
      document.addEventListener("gene:openCommandPalette", () => {
        commandPaletteRef.value?.open();
      });
    });
    function handleProposedActions(data) {
      approvalDialogProps.value = {
        resultStatus: data.resultStatus || "SUCCESS",
        resultMessage: data.resultMessage || "Action completed",
        actions: data.proposedActions || []
      };
      pendingArtifacts.value = data.artifacts || [];
      setTimeout(() => approvalDialogRef.value?.open(), 50);
    }
    function handleShowImportDialog(data) {
      xmiImportProps.value = {
        xmiContent: data.xmiContent || "",
        name: data.name || "Action Result"
      };
      setTimeout(() => xmiImportDialogRef.value?.open(), 50);
    }
    tsm.whenService("gene.command.registry", (cr) => {
      commandRegistryRef.value = cr;
    });
    const commandPaletteComponent = shallowRef$1(null);
    tsm.whenService("gene.action.components", (components) => {
      commandPaletteComponent.value = components?.CommandPalette ? markRaw(components.CommandPalette) : null;
    });
    watchEffect(() => {
      if (metamodelerComposables.value) registerMetamodelerSaveConfirm();
    });
    const showSearchDialog = ref$1(false);
    const referenceSearchCallback = ref$1(null);
    const referenceSearchFeature = ref$1(null);
    const referenceSearchSourceObject = ref$1(null);
    const referenceSearchOclConstraint = ref$1(null);
    const searchResource = ref$1(null);
    const referenceSearchCandidates = ref$1(null);
    function getOclReferenceFilter(reference) {
      try {
        const annotations = reference.getEAnnotations?.() || [];
        for (const annotation of annotations) {
          const eClass = annotation.eClass?.();
          let source;
          if (eClass) {
            const sourceFeature = eClass.getEStructuralFeature?.("source");
            if (sourceFeature) {
              source = annotation.eGet?.(sourceFeature);
            }
          }
          if (!source) {
            source = annotation.getSource?.() ?? annotation.source;
          }
          if (isOclSource(source)) {
            let details = null;
            if (eClass) {
              const detailsFeature = eClass.getEStructuralFeature?.("details");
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
                    const value = eSettings.get("value");
                    if (key === "referenceFilter") {
                      return value;
                    }
                  }
                }
              }
            }
          }
        }
      } catch (e) {
        console.warn("[App] Error getting OCL referenceFilter:", e);
      }
      return null;
    }
    const showAddRepoDialog = ref$1(false);
    const repoName = ref$1("");
    const repoType = ref$1("indexeddb");
    const isLoadingModel = ref$1(false);
    const loadingModelName = ref$1("");
    const isLoadingInstance = ref$1(false);
    const loadingInstanceName = ref$1("");
    const editorLoading = createEditorLoading();
    const isLoadingEditor = editorLoading.active;
    const loadingEditorName = editorLoading.name;
    const withEditorLoading = editorLoading.run;
    const isLoadingWorkspace = ref$1(false);
    const loadingWorkspaceName = ref$1("");
    const isLoading = computed$1(() => {
      const loading = isLoadingWorkspace.value || isLoadingModel.value || isLoadingInstance.value || isLoadingEditor.value;
      if (loading) {
        console.log("[App] isLoading computed:", loading, "model:", isLoadingModel.value, "instance:", isLoadingInstance.value);
      }
      return loading;
    });
    const loadingText = computed$1(() => {
      if (isLoadingModel.value) {
        return { title: "Modell wird geladen", name: loadingModelName.value };
      }
      if (isLoadingInstance.value) {
        return { title: /\.cws$/i.test(currentWorkspaceEntry.value?.path ?? "") ? "Ressourcen werden geladen" : "Instanzen werden geladen", name: loadingInstanceName.value };
      }
      if (isLoadingWorkspace.value) {
        return { title: "Workspace wird geladen", name: loadingWorkspaceName.value };
      }
      if (isLoadingEditor.value) {
        return { title: "Editor wird geladen", name: loadingEditorName.value };
      }
      return { title: "Wird geladen …", name: "" };
    });
    const repoTypes = [
      { label: "Browser (IndexedDB)", value: "indexeddb" },
      { label: "GitHub", value: "github" }
    ];
    async function handleAddRepository() {
      if (!repoName.value || !workspace.value) return;
      if (repoType.value === "indexeddb") {
        await workspace.value.addLocalRepository(repoName.value);
      }
      repoName.value = "";
      showAddRepoDialog.value = false;
    }
    function handleFileSelect(file) {
      console.log("App.vue handleFileSelect received:", file);
      selectedFile.value = file;
      const layout = layoutStateService.value?.useLayoutState?.();
      if (layout && !hasWorkspaceTab(layout)) zeigeWorkspaceVorschau(layout);
    }
    function hasWorkspaceTab(layout) {
      return (layout.state.editorTabs ?? []).some((t) => t.id === "workspace-preview");
    }
    function zeigeWorkspaceTab() {
      const layout = layoutStateService.value?.useLayoutState?.();
      if (!layout) return;
      selectedFile.value = null;
      if (hasWorkspaceTab(layout)) layout.selectEditor("workspace-preview");
      else zeigeWorkspaceVorschau(layout);
    }
    function registerWorkspaceActionsFromConfig(editorConfig) {
      const actionRegistry = tsm.getService("gene.action.registry");
      const eventDispatcher = tsm.getService("gene.action.events");
      if (!actionRegistry) return;
      actionRegistry.unregisterBySource("workspace");
      const config = editorConfig.config?.value;
      if (!config) return;
      const actions = config.actions || [];
      const quickActions = config.quickActions || [];
      for (const action of [...actions, ...quickActions]) {
        if (action.actionId) {
          actionRegistry.register({
            definition: action,
            source: "workspace"
          });
        }
      }
      if (eventDispatcher) {
        const mappings = config.eventMappings || [];
        eventDispatcher.loadMappings(mappings);
      }
      console.log(`[App] Registered ${actions.length + quickActions.length} workspace actions, ${config.eventMappings?.length || 0} event mappings`);
    }
    async function leaveWorkspace() {
      const leaving = getGlobalEditorConfig();
      const layoutState = layoutStateService.value?.useLayoutState?.();
      const closingTabs = workspaceTabs(layoutState?.state.editorTabs ?? [], isWorkspaceFileTab);
      const mayLeave = await mayLeaveWorkspace({
        loaded: !!currentWorkspaceEntry.value,
        dirty: !!leaving?.dirty?.value,
        unsavedFiles: [.../* @__PURE__ */ new Set([
          ...closingTabs.filter((tab) => tab.dirty || instanceTabModified(tab.id)).map((tab) => tab.title),
          // Changes made in a view since closed stay in the workspace document
          ...unsavedWorkspaceFiles()
        ])],
        name: leaving?.editorConfig?.value?.name || currentWorkspaceEntry.value?.name || "Workspace",
        ask: askLeaveWorkspace,
        save: async () => {
          const fileSystem = tsm.getService("gene.filesystem");
          await leaving.saveToFileSystem((file, text) => fileSystem.writeTextFile(file, text));
        }
      });
      if (!mayLeave) return false;
      if (currentWorkspaceEntry.value) {
        unloadWorkspace({
          tabIds: closingTabs.map((tab) => tab.id),
          // Asked already - the tabs close without asking again
          closeTab: (tabId) => {
            layoutState?.closeEditor(tabId, { force: true });
          },
          clearInstances: () => instanceTreeComposables.value?.setSharedResource?.(null),
          unloadModels: () => tsm.getService("ui.model-browser.composables")?.unloadUserModels?.(),
          resetOcl: () => {
            problemsService.reset();
            loadedConstraintFiles.value = /* @__PURE__ */ new Set();
          },
          disconnectAtlas: () => {
            const atlas = tsm.getService("gene.atlas.browser");
            for (const connection of [...atlas?.connections?.value ?? []]) atlas.disconnect(connection.id);
          }
        });
        releaseDocumentsWithoutTab(layoutState);
        instanceTreeComposables.value?.setWorkspaceFile?.(null);
      }
      return true;
    }
    function unsavedWorkspaceFiles() {
      const itc = instanceTreeComposables.value;
      if (!itc?.offeneInstanzTabIds?.().includes(itc.WORKSPACE_DOCUMENT_ID)) return [];
      return (itc.getSharedResources?.(itc.workspaceDokument()) ?? []).filter((r) => !!r.isModified?.()).map((r) => String(r.getURI?.() ?? "").split("/").pop() || "").filter(Boolean);
    }
    function releaseDocumentsWithoutTab(layoutState) {
      const itc = instanceTreeComposables.value;
      const open = new Set((layoutState?.state.editorTabs ?? []).map((t) => t.id));
      for (const tabId of [...itc?.offeneInstanzTabIds?.() ?? []]) {
        if (!open.has(tabId)) itc.instanzTabGeschlossen?.(tabId);
      }
    }
    async function closeWorkspace() {
      if (!currentWorkspaceEntry.value) return;
      if (!await leaveWorkspace()) return;
      const editorConfig = getGlobalEditorConfig();
      editorConfig?.setOpenEditorsSource?.(null);
      editorConfig?.reset?.();
      currentWorkspaceEntry.value = null;
      workspaceContent.value = null;
      createError.value = null;
      selectedFile.value = null;
      const fileSystem = tsm.getService("gene.filesystem");
      if (fileSystem?.selectedFile) fileSystem.selectedFile.value = null;
      tsm.getService("gene.action.registry")?.unregisterBySource?.("workspace");
      tsm.getService("gene.editor.context")?.setEditorZuordnungen?.([]);
      tsm.getService("gene.editor.context")?.setWorkspaceKind?.(null);
      perspective.value?.closeWorkspace?.();
      perspectiveManager.value?.setWorkspace?.(null, null);
    }
    async function handleOpenWorkspace(entry, content) {
      console.log("Opening workspace:", entry.name, "content length:", content?.length);
      if (!perspective.value) {
        console.warn("Perspective service not available");
        return;
      }
      const decision = openDecision(currentWorkspaceEntry.value?.path, entry.path);
      if (decision === "same") {
        zeigeWorkspaceTab();
        return;
      }
      if (decision === "ask" && !await askSwitchWorkspace(entry.name)) return;
      if (!await leaveWorkspace()) return;
      loadingWorkspaceName.value = entry.name;
      isLoadingWorkspace.value = true;
      try {
        console.log("XMI Content preview:", content?.substring(0, 200));
        const editorConfig = getGlobalEditorConfig();
        if (editorConfig) {
          try {
            await editorConfig.loadFromString(content, entry.path, entry);
            editorConfig.setOpenEditorsSource(currentOpenEditors);
            console.log("EditorConfig loaded from workspace:", entry.path);
            registerWorkspaceActionsFromConfig(editorConfig);
            const ctxSvc = tsm.getService("gene.editor.context");
            ctxSvc?.setEditorZuordnungen?.(editorConfig.editorBindings?.value ?? []);
            ctxSvc?.setWorkspaceKind?.(/\.cws$/i.test(entry.path) ? "cwm" : "emf");
            window.dispatchEvent(new CustomEvent("gene:workspace-loaded"));
          } catch (e) {
            console.warn("Failed to load EditorConfig from workspace (may be empty or different format):", e);
            editorConfig.createNewConfig(entry.path);
            editorConfig.setFileEntry(entry);
          }
        } else {
          console.warn("EditorConfig service not available");
        }
        const perspService = perspectiveService.value;
        if (perspService?.loadXMI) {
          const resource = await perspService.loadXMI(content, entry.path);
          console.log("Loaded Workspace Resource:", resource);
          console.log("Root objects:", resource.getContents().length);
          perspective.value.openWorkspace(resource, entry.path);
          perspectiveManager.value?.setWorkspace(resource, entry.path);
          if (instanceTreeComposables.value?.setSharedResource) {
            instanceTreeComposables.value.setSharedResource(null);
          }
        } else {
          console.warn("loadXMI not available in perspective service");
          perspective.value.openWorkspace(null, entry.path);
          perspectiveManager.value?.setWorkspace(null, entry.path);
        }
        workspaceContent.value = content;
        currentWorkspaceEntry.value = entry;
        instanceTreeComposables.value?.setWorkspaceFile?.(/\.cws$/i.test(entry.path ?? "") ? entry.path : null);
        if (layoutStateService.value) {
          const layout = layoutStateService.value.useLayoutState();
          baueArbeitsflaeche(layout);
          const editorConfigInstance = getGlobalEditorConfig();
          if (editorConfigInstance) {
            const layoutValues = editorConfigInstance.getLayoutValues();
            if (layoutValues) {
              console.log("[App] Applying layout from workspace:", layoutValues);
              layout.applyLayoutValues(
                layoutValues.dimensions,
                layoutValues.visibility,
                layoutValues.activeActivityId,
                layoutValues.panelPositions
              );
            }
          }
        }
        await loadModelsFromEditorConfig(entry);
        try {
          await projectMetamodels.ensureLoaded();
        } catch (e) {
          console.warn("[App] Loading the project metamodels failed:", e);
        }
        await loadWorkspaceConstraintFiles(entry);
        await configureCascadeResolver();
        await loadInstancesFromEditorConfig(entry);
        await reopenWorkspaceEditors();
      } catch (e) {
        console.error("Failed to open workspace:", e);
      } finally {
        isLoadingWorkspace.value = false;
      }
    }
    async function loadWorkspaceConstraintFiles(workspaceEntry) {
      const fileSystem = tsm.getService("gene.filesystem");
      const tree = workspaceEntry?.sourceId ? fileSystem?.filesBySource?.get(workspaceEntry.sourceId) : null;
      if (!tree || !workspaceEntry?.path) return;
      const loaded = await loadConstraintFilesBeside(workspaceEntry.path, tree, {
        read: (file) => fileSystem.readTextFile(file),
        load: (content, path) => problemsService.loadCoclFile(content, path)
      });
      loadedConstraintFiles.value = new Set(loaded);
      if (loaded.length > 0) console.log("[App] Constraint files of the workspace loaded:", loaded.join(", "));
    }
    async function loadModelsFromEditorConfig(workspaceEntry) {
      const editorConfig = getGlobalEditorConfig();
      if (!editorConfig) {
        console.log("[App] EditorConfig not available, skipping model loading");
        return;
      }
      const modelSources = editorConfig.modelSources.value;
      if (!modelSources || modelSources.length === 0) {
        console.log("[App] No model sources in EditorConfig");
        return;
      }
      console.log("[App] Loading", modelSources.length, "model(s) from EditorConfig");
      const fileSystem = tsm.getService("gene.filesystem");
      if (!fileSystem) {
        console.warn("[App] File system not available for model loading");
        return;
      }
      const sourceId = workspaceEntry.sourceId;
      if (!sourceId) {
        console.warn("[App] No source ID on workspace entry");
        return;
      }
      function getFeatureValue(obj, featureName) {
        if (obj[featureName] !== void 0) return obj[featureName];
        if (typeof obj.eGet === "function") {
          const eClass = obj.eClass();
          const feature = eClass?.getEStructuralFeature(featureName);
          if (feature) return obj.eGet(feature);
        }
        return void 0;
      }
      const workspacePath = String(workspaceEntry.path ?? "");
      const lastSlash = workspacePath.lastIndexOf("/");
      const workspaceParentPath = lastSlash > 0 ? workspacePath.substring(0, lastSlash) : "";
      for (const source of modelSources) {
        const location = getFeatureValue(source, "location");
        const enabled = getFeatureValue(source, "enabled");
        if (!location || enabled === false) {
          console.log("[App] Skipping disabled or invalid model source:", location);
          continue;
        }
        try {
          console.log("[App] Loading model from:", location);
          const besideWorkspace = !location.startsWith("/") && workspaceParentPath ? `${workspaceParentPath}/${location}` : location;
          const fileEntry = fileSystem.getFileByPath(sourceId, besideWorkspace) ?? fileSystem.getFileByPath(sourceId, location);
          if (!fileEntry) {
            console.warn("[App] File not found:", besideWorkspace);
            continue;
          }
          const content = await fileSystem.readTextFile(fileEntry);
          if (modelBrowserComposables.value?.loadEcoreFile) {
            const packageInfo = await modelBrowserComposables.value.loadEcoreFile(content, location);
            if (packageInfo) {
              console.log("[App] Model loaded from EditorConfig:", packageInfo.name);
              if (packageInfo.ePackage) {
                await problemsService.registerPackage(packageInfo.ePackage);
                console.log("[App] Package registered with OCL service:", packageInfo.name);
              }
            }
          }
        } catch (e) {
          console.error("[App] Failed to load model:", location, e);
        }
      }
    }
    async function loadInstancesFromEditorConfig(workspaceEntry) {
      const editorConfig = getGlobalEditorConfig();
      if (!editorConfig) {
        console.log("[App] EditorConfig not available, skipping instance loading");
        return;
      }
      const instanceSources = editorConfig.instanceSources?.value;
      if (!instanceSources || instanceSources.length === 0) {
        console.log("[App] No instance sources in EditorConfig");
        return;
      }
      console.log("[App] Loading", instanceSources.length, "instance file(s) from EditorConfig");
      const fileSystem = tsm.getService("gene.filesystem");
      if (!fileSystem) {
        console.warn("[App] File system not available for instance loading");
        return;
      }
      const sourceId = workspaceEntry.sourceId;
      if (!sourceId) {
        console.warn("[App] No source ID on workspace entry");
        return;
      }
      const workspacePath = workspaceEntry.path;
      const lastSlash = workspacePath?.lastIndexOf("/");
      const workspaceParentPath = lastSlash > 0 ? workspacePath.substring(0, lastSlash) : "";
      console.log("[App] Instance loading debug:", {
        workspacePath,
        lastSlash,
        workspaceParentPath,
        sourceId
      });
      const itc = instanceTreeComposables.value;
      if (itc?.setInstanceFileReader) {
        itc.setInstanceFileReader(async (uri) => {
          try {
            const clean = String(uri).replace(/^file:\/\//, "");
            const absolutePath = clean.startsWith("/") ? clean : workspaceParentPath ? `${workspaceParentPath}/${clean}` : clean;
            let fileEntry = fileSystem.getFileByPath(sourceId, absolutePath);
            if (!fileEntry) {
              const filename = absolutePath.split("/").pop();
              if (filename) fileEntry = fileSystem.getFileByPath(sourceId, filename);
            }
            if (!fileEntry) return null;
            return await fileSystem.readTextFile(fileEntry);
          } catch (e) {
            console.warn("[App] Referenced instance file reader failed for", uri, e);
            return null;
          }
        });
      }
      const availableFiles = fileSystem.filesBySource?.get(sourceId);
      console.log("[App] Available files in source:", availableFiles?.map((f) => f.path));
      function getFeatureValue(obj, featureName) {
        if (obj[featureName] !== void 0) return obj[featureName];
        if (typeof obj.eGet === "function") {
          const eClass = obj.eClass();
          const feature = eClass?.getEStructuralFeature(featureName);
          if (feature) return obj.eGet(feature);
        }
        return void 0;
      }
      let letztesDokument = void 0;
      const inCwmWorkspace = /\.cws$/i.test(workspacePath ?? "");
      for (const source of instanceSources) {
        const location = getFeatureValue(source, "location") || getFeatureValue(source, "path");
        const enabled = getFeatureValue(source, "enabled");
        if (!location || enabled === false) {
          console.log("[App] Skipping disabled or invalid instance source:", location);
          continue;
        }
        try {
          const absolutePath = location.startsWith("/") ? location : workspaceParentPath ? `${workspaceParentPath}/${location}` : location;
          console.log("[App] Loading instances from:", location, "-> resolved to:", absolutePath);
          console.log("[App] Calling getFileByPath with sourceId:", sourceId, "path:", absolutePath);
          let fileEntry = fileSystem.getFileByPath(sourceId, absolutePath);
          console.log("[App] getFileByPath result:", fileEntry);
          if (!fileEntry && absolutePath !== location) {
            fileEntry = fileSystem.getFileByPath(sourceId, location);
          }
          if (!fileEntry && absolutePath.includes("/")) {
            const filename = absolutePath.split("/").pop();
            console.log("[App] Trying fallback with just filename:", filename);
            fileEntry = fileSystem.getFileByPath(sourceId, filename);
            console.log("[App] Fallback getFileByPath result:", fileEntry);
          }
          if (!fileEntry) {
            console.warn("[App] Instance file not found:", absolutePath);
            continue;
          }
          const content = await fileSystem.readTextFile(fileEntry);
          if (instanceTreeComposables.value?.loadInstancesFromXMI) {
            problemsService.clearIssuesForFile(location);
            const resolution = await prepareMetamodelResolution(fileEntry, location);
            await resolveDeclaredMetamodels(content, fileEntry);
            const tabId = inCwmWorkspace ? null : itc?.instanzTabIdFuer?.(location) ?? null;
            const dokument = inCwmWorkspace ? itc?.workspaceDokument?.() : tabId ? itc.instanzTabDokument?.(tabId) : void 0;
            letztesDokument = dokument;
            const resourcePath = inCwmWorkspace ? fileEntry.path : location;
            const held = inCwmWorkspace ? itc?.heldResource?.(resourcePath) : null;
            if (held && dokument) {
              dokument.instance.addResource(held);
              dokument.instance.triggerUpdate();
              continue;
            }
            try {
              const result = await instanceTreeComposables.value.loadInstancesFromXMI(content, resourcePath, dokument);
              reportMissingPackages(result?.missingPackages, resolution.searched, fileEntry, location);
              await registerMetamodelsAsModels(location);
              if (tabId) oeffneInstanzTab(tabId, location.split("/").pop() || location);
              console.log("[App] Instances loaded from:", location);
            } catch (loadErr) {
              console.error("[App] XMI parsing error:", location, loadErr);
              const errorMsg = loadErr.message || String(loadErr);
              const lines = errorMsg.split("\n");
              for (const line of lines) {
                const trimmed = line.trim();
                if (!trimmed) continue;
                const lineColMatch = trimmed.match(/\[Line\s*(\d+),?\s*Col\s*(\d+)\]\s*(.*)/i);
                if (lineColMatch) {
                  problemsService.addIssue({
                    severity: "error",
                    message: lineColMatch[3] || trimmed,
                    source: "xmi-parser",
                    objectLabel: location.split("/").pop() || location,
                    eClassName: "XMI Parser",
                    filePath: location,
                    line: parseInt(lineColMatch[1], 10),
                    column: parseInt(lineColMatch[2], 10)
                  });
                } else {
                  problemsService.addIssue({
                    severity: "error",
                    message: trimmed,
                    source: "xmi-parser",
                    objectLabel: location.split("/").pop() || location,
                    eClassName: "XMI Parser",
                    filePath: location
                  });
                }
              }
            }
          } else {
            console.warn("[App] loadInstancesFromXMI not available");
          }
        } catch (e) {
          console.error("[App] Failed to load instances:", location, e);
        }
      }
      await enableLiveOclValidation(letztesDokument);
    }
    async function configureCascadeResolver() {
      const editorConfig = getGlobalEditorConfig();
      if (!editorConfig) return;
      const cascadeResolver = tsm.getService("gene.atlas.cascadeResolver");
      if (!cascadeResolver) {
        console.log("[CascadeResolver] Atlas plugin not loaded, skipping");
        return;
      }
      const mbComposables = modelBrowserComposables.value;
      const getRS = mbComposables?.getEcoreResourceSet;
      if (!getRS) {
        console.warn("[CascadeResolver] getEcoreResourceSet not available");
        return;
      }
      await cascadeResolver.configure(editorConfig, getRS());
    }
    async function enableLiveOclValidation(dokument) {
      console.log("[App] Attempting to enable live OCL validation...");
      console.log("[App] instanceTreeComposables.value:", !!instanceTreeComposables.value);
      console.log("[App] getSharedResource exists:", !!instanceTreeComposables.value?.getSharedResource);
      if (instanceTreeComposables.value?.getSharedResource) {
        const resource = instanceTreeComposables.value.getSharedResource(dokument ?? vorderesInstanzDokument() ?? void 0);
        console.log("[App] Got resource:", resource, "contents:", resource?.getContents?.()?.length);
        if (resource) {
          const attached = await problemsService.attachTo(resource, { validateImmediately: true });
          console.log("[App] attachTo result:", attached);
          if (attached) {
            console.log("[App] Live OCL validation enabled for loaded instances");
            if (problemsService.hasErrors.value) {
              console.log("[App] Validation errors found, opening Problems panel");
              if (layoutStateService.value) {
                const layout = layoutStateService.value.useLayoutState();
                layout.setPanelAreaVisible(true);
              }
            }
          }
          const proxyCount = await problemsService.checkUnresolvedProxies(resource);
          if (proxyCount > 0) {
            console.warn(`[App] Found ${proxyCount} unresolved proxy references`);
          }
        } else {
          console.warn("[App] No resource available for live validation");
        }
      }
    }
    const workspaceContent = ref$1(null);
    const currentWorkspaceEntry = ref$1(null);
    function handlePerspectiveChange(perspectiveId) {
      console.log("handlePerspectiveChange:", perspectiveId);
      if (!layoutStateService.value) {
        console.warn("Layout state service not available");
        return;
      }
      const layout = layoutStateService.value.useLayoutState();
      if (perspectiveManager.value) {
        perspectiveManager.value.setCurrentPerspectiveId(perspectiveId);
      }
      if (perspective.value) {
        perspective.value.switchTo(perspectiveId);
      }
      waehleNavigator(layout, perspectiveId, true);
    }
    function waehleNavigator(layout, perspectiveId, mitteNachVorn = false) {
      const abgeloest = tsm.getService("gene.editor.context")?.abgeloestePerspektiven?.() ?? [];
      if (abgeloest.includes(perspectiveId)) return;
      const navigatorId = perspectiveId === "explorer" ? "file-explorer" : navigatorPanelId(perspectiveId);
      if (!navigatorId) return;
      holePanelNachOben(layout, perspectiveId, navigatorId);
      oeffnePerspektivMitte(layout, perspectiveId, mitteNachVorn);
      const obenLinks = (layout.state.panels ?? []).find((p) => p.id === navigatorId);
      if (obenLinks?.location !== "primary") return;
      layout.selectPanel(navigatorId, "primary");
      layout.setPrimarySidebarVisible(true);
    }
    function oeffneAnsichtTab(opts) {
      const layout = layoutStateService.value?.useLayoutState();
      const Tab = tsm.getService(opts.componentsService)?.[opts.component];
      const store = tsm.getService(opts.composablesService);
      if (!layout || !Tab || !store?.setTabDocument) {
        console.warn("[App] Ansicht nicht verfuegbar", {
          editor: opts.editorId,
          layout: !!layout,
          tab: !!Tab,
          store: !!store?.setTabDocument
        });
        return false;
      }
      store.setTabDocument(opts.tabId, opts.document);
      verdrahteTabSchliessen(layout);
      holeEditorFront().bindTab(opts.tabId, opts.editorId, opts.document?.filePath);
      layout.openEditor({
        id: opts.tabId,
        title: opts.titel,
        icon: opts.icon,
        component: markRaw(Tab),
        props: { tabId: opts.tabId }
      });
      return true;
    }
    function oeffnePerspektivMitte(layout, perspectiveId, nachVorn = false) {
      const perspektive = perspectiveManager.value?.registry?.get?.(perspectiveId);
      const mitte = perspektive?.defaultLayout?.center ?? [];
      if (mitte.length === 0) return;
      const panelRegistry = tsm.getService("ui.registry.panels");
      const verfuegbar = panelRegistry?.getForPerspective?.(perspectiveId) ?? [];
      const offen = new Set((layout.state.editorTabs ?? []).map((t) => t.id));
      const zuvorAktiv = layout.state.activeEditorTabId;
      for (const panelId of mitte) {
        if (offen.has(panelId)) continue;
        const panel = verfuegbar.find((p) => p.id === panelId);
        if (!panel) continue;
        layout.openEditor({
          id: panel.id,
          title: panel.title,
          icon: panel.icon,
          component: markRaw(panel.component),
          closable: panel.closable ?? true
        });
      }
      if (nachVorn) {
        const erster = mitte.find((id) => (layout.state.editorTabs ?? []).some((t) => t.id === id));
        if (erster) layout.selectEditor?.(erster);
        return;
      }
      if (zuvorAktiv) layout.selectEditor?.(zuvorAktiv);
    }
    function navigatorPanelId(perspectiveId) {
      const perspektive = perspectiveManager.value?.registry?.get?.(perspectiveId);
      return perspektive?.defaultLayout?.left?.[0];
    }
    function holePanelNachOben(layout, perspectiveId, panelId) {
      if (layout.state.panels?.some((p) => p.id === panelId)) return;
      const panelRegistry = tsm.getService("ui.registry.panels");
      const panel = panelRegistry?.getForPerspective?.(perspectiveId)?.find((p) => p.id === panelId);
      if (!panel) return;
      layout.registerPanel({
        id: panel.id,
        title: panel.title,
        icon: panel.icon,
        component: markRaw(panel.component),
        location: "primary"
      });
    }
    function handleObjectSelect(obj) {
    }
    function handleSearchNavigate(hit) {
      const obj = hit?.object || hit;
      console.log("[App] Navigating to search result:", obj);
      if (referenceSearchCallback.value) {
        referenceSearchCallback.value(obj);
        referenceSearchCallback.value = null;
        referenceSearchFeature.value = null;
        referenceSearchSourceObject.value = null;
        referenceSearchOclConstraint.value = null;
        searchResource.value = null;
        referenceSearchCandidates.value = null;
        showSearchDialog.value = false;
        return;
      }
      vorderesInstanzDokument()?.instance?.selectObject?.(obj);
    }
    async function handleReferenceSearch(feature, resource, callback, candidates) {
      console.log("[App] Opening search for reference:", feature.getName());
      referenceSearchFeature.value = feature;
      referenceSearchCallback.value = callback;
      searchResource.value = resource;
      referenceSearchCandidates.value = candidates ? markRaw(candidates) : null;
      referenceSearchSourceObject.value = vorderesInstanzDokument()?.instance?.selectedObject?.value ?? vorderesMetamodell()?.selectedElement?.value ?? null;
      referenceSearchOclConstraint.value = getOclReferenceFilter(feature) ?? await coclReferenceFilterFor(referenceSearchSourceObject.value, feature);
      if (referenceSearchOclConstraint.value) {
        console.log("[App] Found OCL referenceFilter:", referenceSearchOclConstraint.value);
      }
      showSearchDialog.value = true;
    }
    async function coclReferenceFilterFor(owner, feature) {
      const eClass = owner?.eClass?.();
      const featureName = feature?.getName?.();
      if (!eClass || !featureName || !problemsService.getCoclReferenceFilter) return null;
      const className = eClass.getName?.();
      const packageName = eClass.getEPackage?.()?.getName?.();
      const qualified = packageName ? `${packageName}.${className}` : className;
      return await problemsService.getCoclReferenceFilter(qualified, featureName) ?? await problemsService.getCoclReferenceFilter(className, featureName) ?? null;
    }
    function handleShowProblems() {
      console.log("[App] Show problems panel requested");
      if (layoutStateService.value) {
        const layout = layoutStateService.value.useLayoutState();
        layout.setPanelAreaVisible(true);
        layout.selectPanel("ocl-problems", "panel");
      }
    }
    function handleCreateInstance(classInfo) {
      console.log("Creating instance of class:", classInfo.name);
      if (!classInfo.eClass) {
        console.error("No eClass in classInfo");
        return;
      }
      const eClass = classInfo.eClass;
      const factory = eClass.getEPackage().getEFactoryInstance();
      const newObj = factory.create(eClass);
      console.log("Created instance:", newObj);
      const dokument = vorderesInstanzDokument();
      if (dokument?.instance?.addRootObject) dokument.instance.addRootObject(newObj);
      else console.warn("[App] Keine Instanzdatei vorn - nichts, wohin die Instanz gehoert");
    }
    function handleModelAdd(entry, content) {
      return handleModelsAdd([{ entry, content }]);
    }
    async function handleModelsAdd(items, unreadable = []) {
      const loadEcoreFile = modelBrowserComposables.value?.loadEcoreFile;
      if (!loadEcoreFile) {
        console.warn("Model browser composables not available");
        return;
      }
      const editorConfig = getGlobalEditorConfig();
      const registry = tsm.getService("ui.model-browser.composables")?.useSharedModelRegistry?.();
      const isLoaded = (path) => (registry?.userPackages?.value ?? []).some((info) => info.sourceFile === path);
      isLoadingModel.value = true;
      loadingModelName.value = items[0]?.entry.name ?? "";
      await new Promise((resolve) => setTimeout(resolve, 100));
      try {
        const result = await addModels(items, {
          // Declared and loaded: nothing to do. Declared but not loaded is loaded again.
          isDeclared: (path) => !!editorConfig?.findModelSourceByLocation?.(path) && isLoaded(path),
          load: (content, path) => loadEcoreFile(content, path),
          register: (ePackage) => problemsService.registerPackage(ePackage),
          declare: (path, name) => {
            editorConfig?.addModelSource(path, name, { registerPackages: true, enabled: true });
          },
          save: async () => {
            const geneFS = tsm.getService("gene.filesystem");
            if (!geneFS || !editorConfig?.workspaceFileEntry?.value) return;
            try {
              await editorConfig.saveToFileSystem(async (fileEntry, content) => {
                await geneFS.writeTextFile(fileEntry, content);
              });
            } catch (e) {
              console.warn("Failed to auto-save workspace:", e);
            }
          },
          reloadInstances: async (sourceIds) => {
            for (const sourceId of sourceIds) await reloadFailedInstanceFiles(sourceId);
          },
          onProgress: (position, total, name) => {
            loadingModelName.value = total > 1 ? `${position}/${total} ${name}` : name;
          }
        });
        console.log("[App] Models added:", result.added.length, "skipped:", result.skipped.length, "failed:", result.failed.length);
        const failed = [
          ...unreadable.map((path) => ({ path, error: "Datei nicht lesbar" })),
          ...result.failed
        ];
        for (const { path, error } of failed) {
          problemsService.addIssue({
            severity: "error",
            message: `Modell nicht hinzugefügt: ${error}`,
            source: "general",
            objectLabel: path.split("/").pop() || path,
            eClassName: "Modell",
            filePath: path
          });
        }
        if (failed.length > 0) handleShowProblems();
      } catch (e) {
        console.error("Failed to add models:", e);
      } finally {
        isLoadingModel.value = false;
        loadingModelName.value = "";
      }
    }
    let schliessenVerdrahtet = false;
    let editorFront = null;
    function holeEditorFront() {
      if (!editorFront) {
        editorFront = createEditorFront({
          editorArtById: (editorId) => tsm.getService("gene.editor.context")?.alleEditorArten?.().find((a) => a.id === editorId)
        });
        tsm.registerService("gene.editor.front", editorFront);
      }
      return editorFront;
    }
    function isWorkspaceFileTab(tabId) {
      return holeEditorFront().editorIdOf(tabId) !== void 0 || tabId.startsWith("instance-") || tabId.startsWith("new-instance-");
    }
    function instanceTabModified(tabId) {
      const itc = instanceTreeComposables.value;
      if (!itc?.offeneInstanzTabIds?.().includes(tabId)) return false;
      const resources = itc.getSharedResources?.(itc.instanzTabDokument?.(tabId)) ?? [];
      return resources.some((r) => !!r.isModified?.());
    }
    function vorderesInstanzDokument() {
      const front = holeEditorFront();
      const tabId = front.frontTabId();
      const itc = instanceTreeComposables.value;
      if (!tabId || !itc?.offeneInstanzTabIds?.().includes(tabId)) return null;
      return itc.instanzTabDokument?.(tabId) ?? null;
    }
    function vorderesMetamodell() {
      const front = holeEditorFront();
      const tabId = front.frontTabId();
      if (!tabId || front.editorIdOf(tabId) !== "metamodel") return null;
      return metamodelerComposables.value?.metamodelerFuerTab?.(tabId) ?? null;
    }
    function vordereInstanzResource() {
      const dokument = vorderesInstanzDokument();
      if (!dokument) return null;
      return instanceTreeComposables.value?.getSharedResource?.(dokument) ?? null;
    }
    function findeResourceZurDatei(filePath) {
      const itc = instanceTreeComposables.value;
      if (!itc) return null;
      const dokumente = [
        ...(itc.offeneInstanzTabIds?.() ?? []).map((id) => itc.instanzTabDokument?.(id)),
        void 0
      ];
      for (const dokument of dokumente) {
        const treffer = (itc.getSharedResources?.(dokument) ?? []).find(
          (r) => String(r.getURI?.() ?? "") === filePath
        );
        if (treffer) return treffer;
      }
      return null;
    }
    function verdrahteTabSchliessen(layout) {
      if (schliessenVerdrahtet || !layout.onEditorClosed) return;
      schliessenVerdrahtet = true;
      layout.onBeforeEditorClose?.((tabId) => {
        const itc = instanceTreeComposables.value;
        if (!(itc?.instanzTabUngesichertReferenziert?.(tabId)?.length > 0)) return true;
        return mayCloseTab(tabId);
      });
      layout.onEditorClosed((tabId) => {
        metamodelerComposables.value?.tabGeschlossen?.(tabId);
        instanceTreeComposables.value?.instanzTabGeschlossen?.(tabId);
        for (const svc of ["ui.cocl-editor.composables", "ui.transformation.composables", "ui.dmn-editor.composables", "ui.xml-editor.composables", "ui.pdf-viewer.composables", "ui.md-viewer.composables"]) {
          tsm.getService(svc)?.closeTabDocument?.(tabId);
        }
        holeEditorFront().releaseTab(tabId);
      });
    }
    function oeffneInstanzTab(tabId, titel) {
      const layout = layoutStateService.value?.useLayoutState();
      const InstanceEditorTab = tsm.getService("ui.instance-tree.components")?.InstanceEditorTab;
      if (!layout || !InstanceEditorTab) {
        console.warn("[App] Instanz-Tab nicht verfuegbar", { layout: !!layout, InstanceEditorTab: !!InstanceEditorTab });
        return;
      }
      verdrahteTabSchliessen(layout);
      holeEditorFront().bindTab(tabId, "instance", tabId.replace(/^instance:/, ""));
      layout.openEditor({
        id: tabId,
        title: titel,
        icon: "pi pi-file-edit",
        component: markRaw(InstanceEditorTab),
        props: { tabId }
      });
    }
    function oeffneMetamodellTab(tabId, titel) {
      const layout = layoutStateService.value?.useLayoutState();
      const MetamodelEditorTab = tsm.getService("ui.metamodeler.components")?.MetamodelEditorTab;
      if (!layout || !MetamodelEditorTab) {
        console.warn("[App] Metamodell-Tab nicht verfuegbar", { layout: !!layout, MetamodelEditorTab: !!MetamodelEditorTab });
        return;
      }
      verdrahteTabSchliessen(layout);
      holeEditorFront().bindTab(tabId, "metamodel", tabId.replace(/^metamodel:/, ""));
      layout.openEditor({
        id: tabId,
        title: titel,
        icon: "pi pi-sitemap",
        component: markRaw(MetamodelEditorTab),
        props: { tabId }
      });
    }
    async function handleMetamodelEdit(entry, content) {
      console.log("[App] Opening metamodel in editor:", entry.name);
      if (!metamodelerComposables.value) {
        const mmc2 = tsm.getService("ui.metamodeler.composables");
        if (mmc2) metamodelerComposables.value = mmc2;
      }
      if (!metamodelerComposables.value?.useSharedMetamodeler) {
        console.warn("[App] Metamodeler composables not available");
        return;
      }
      const fileHandle = entry.handle;
      const mb = modelBrowserComposables.value ?? tsm.getService("ui.model-browser.composables");
      if (mb?.needsLegacyHrefRepair?.(content)) {
        repairPending = { entry, content, fileHandle };
        repairPromptName.value = entry.name || entry.path || "Metamodell";
        repairPromptVisible.value = true;
        return;
      }
      const mmc = metamodelerComposables.value;
      const tabId = mmc.tabIdFuer?.(entry.path) ?? `metamodel:${entry.path}`;
      const metamodeler = mmc.metamodelerFuerTab?.(tabId) ?? mmc.useSharedMetamodeler();
      let packageInfo = null;
      let loadError = null;
      try {
        packageInfo = await metamodeler.loadFromEcoreString(content, entry.path, fileHandle);
      } catch (e) {
        loadError = e;
        console.error("[App] Metamodel load failed:", e);
      }
      if (packageInfo) {
        console.log("[App] Metamodel loaded:", packageInfo.name, packageInfo.nsURI);
        oeffneMetamodellTab(tabId, entry.name || packageInfo.name);
        return;
      }
      showMetamodelLoadError(entry, String(loadError?.message ?? loadError ?? "Unbekannter Fehler"));
    }
    function handleAtlasPublish(entry, content) {
      const kind = /\.xmi$/i.test(entry.name ?? "") ? "object" : "schema";
      openAtlasUploadDialog(content, entry.name, kind);
    }
    tsm.registerService("gene.metamodel.preview", (content, name) => {
      console.log("[App] Opening metamodel from Atlas:", name);
      handleMetamodelEdit({ name, path: `atlas://${name}.ecore` }, content);
    });
    async function reloadFailedInstanceFiles(sourceId) {
      const xmiParserIssues = problemsService.issues.value.filter(
        (issue) => issue.source === "xmi-parser"
      );
      if (xmiParserIssues.length === 0) {
        return;
      }
      const failedFilePaths = [...new Set(xmiParserIssues.map((issue) => issue.filePath))];
      console.log("[App] Found", failedFilePaths.length, "failed XMI file(s) to retry:", failedFilePaths);
      const fileSystem = tsm.getService("gene.filesystem");
      if (!fileSystem) {
        console.warn("[App] File system not available for reloading");
        return;
      }
      for (const filePath of failedFilePaths) {
        if (!filePath) continue;
        try {
          const fileEntry = fileSystem.getFileByPath(sourceId, filePath);
          if (!fileEntry) {
            const filename = filePath.split("/").pop();
            const altEntry = fileSystem.getFileByPath(sourceId, filename);
            if (!altEntry) {
              console.warn("[App] Could not find file to reload:", filePath);
              continue;
            }
            const content = await fileSystem.readTextFile(altEntry);
            await handleInstanceAdd({ name: filename, path: filePath, sourceId }, content);
          } else {
            const content = await fileSystem.readTextFile(fileEntry);
            await handleInstanceAdd({ name: fileEntry.name, path: filePath, sourceId }, content);
          }
        } catch (e) {
          console.warn("[App] Failed to reload:", filePath, e);
        }
      }
    }
    async function prepareMetamodelResolution(entry, filePath) {
      try {
        const setup = await prepareMetamodelConverter(
          entry,
          metamodelSources.items.value,
          instanceTreeComposables.value?.setPackageURIConverter
        );
        console.log(
          "[App] Metamodell-Aufloesung fuer",
          entry?.name || filePath,
          "- Fundstellen:",
          setup.searched.join(" | ") || "(keine)",
          setup.note ? `- ${setup.note}` : ""
        );
        return { searched: setup.searched };
      } catch (e) {
        console.warn("[App] Metamodell-Aufloesung liess sich nicht einhaengen:", e);
        return { searched: [] };
      }
    }
    async function registerMetamodelsAsModels(filePath) {
      try {
        const mb = modelBrowserComposables.value ?? tsm.getService("ui.model-browser.composables");
        const resource = findeResourceZurDatei(filePath);
        if (!resource) return;
        const registered = registerUsedModels(resource, { modelBrowserComposables: mb });
        if (registered.length > 0) {
          console.log("[App] Metamodelle als Modelle registriert:", registered.join(", "));
          for (const nsURI of registered) {
            const info = mb?.useSharedModelRegistry?.()?.allPackages?.value?.find(
              (p) => p.nsURI === nsURI
            );
            if (info?.ePackage) await problemsService.registerPackage(info.ePackage);
          }
        }
      } catch (e) {
        console.warn("[App] Metamodelle liessen sich nicht als Modelle registrieren:", e);
      }
    }
    function reportMissingPackages(missing, searched, entry, filePath) {
      if (!missing?.length) return;
      const where = searched.length > 0 ? ` (durchsucht: ${searched.join(" | ")})` : "";
      console.warn("[App] Metamodell nicht gefunden:", missing.join(", "), where);
      for (const nsURI of missing) {
        problemsService.addIssue({
          severity: "error",
          message: `Metamodell nicht gefunden: ${nsURI}${where}`,
          source: "xmi-parser",
          objectLabel: entry?.name || filePath.split("/").pop() || filePath,
          eClassName: "XMI Parser",
          filePath
        });
      }
    }
    async function handleInstanceAdd(entry, content, mode = "STANDALONE", ansicht) {
      console.log("[App] Adding instances to workspace:", entry.name, "content length:", content?.length);
      const itc = instanceTreeComposables.value;
      if (!itc?.loadInstancesFromXMI) {
        console.warn("[App] Instance tree composables not available");
        return;
      }
      if (mode === "STANDALONE" && ansicht?.tabId && itc.geteiltesModellUebernehmen?.(ansicht.tabId)) {
        (ansicht.oeffne ?? oeffneInstanzTab)(ansicht.tabId, entry.name || entry.path);
        return;
      }
      if (entry.path && entry.path === currentWorkspaceEntry.value?.path) {
        console.warn("[App] The workspace file is not an instance file:", entry.path);
        return;
      }
      const ownTabId = itc.instanzTabIdFuer?.(entry.path) ?? null;
      if (mode === "STANDALONE" && !ansicht && ownTabId && itc.geteiltesModellUebernehmen?.(ownTabId)) {
        oeffneInstanzTab(ownTabId, entry.name || entry.path);
        return;
      }
      problemsService.clearIssuesForFile(entry.path);
      const resolution = await prepareMetamodelResolution(entry, entry.path);
      await resolveDeclaredMetamodels(content, entry);
      const instanzTabId = mode === "MERGE" ? null : ansicht?.tabId ?? itc.instanzTabIdFuer?.(entry.path) ?? null;
      const oeffne = ansicht?.oeffne ?? oeffneInstanzTab;
      const dokument = instanzTabId ? itc.instanzTabDokument?.(instanzTabId) : vorderesInstanzDokument() ?? void 0;
      if (instanzTabId && dokument && content.trim() === "") {
        dokument.instance.createEmptyResourceAt?.(entry.path);
        joinWorkspaceDocument(dokument, entry.path);
        oeffne(instanzTabId, entry.name || entry.path);
        return;
      }
      try {
        console.log("[App] Calling instance load, mode:", mode);
        let result;
        if (mode === "STANDALONE") {
          result = await itc.loadResourceStandalone(content, entry.path, { replace: true }, dokument);
        } else if (mode === "REPLACE") {
          itc.setSharedResource?.(null, dokument);
          result = await itc.loadInstancesFromXMI(content, entry.path, dokument);
        } else {
          result = await itc.loadInstancesFromXMI(content, entry.path, dokument);
        }
        console.log("[App] Instances loaded from:", entry.name, "count:", result.loadedCount, "errors:", result.errors.length);
        if (instanzTabId) oeffne(instanzTabId, entry.name || entry.path);
        reportMissingPackages(result.missingPackages, resolution.searched, entry, entry.path);
        await registerMetamodelsAsModels(entry.path);
        console.log("[App] Instance tree after load - treeNodes:", dokument?.instance?.treeNodes?.value?.length);
        if (result.errors.length > 0) {
          const issues = result.errors.map((err) => ({
            severity: result.loadedCount > 0 ? "warning" : "error",
            message: err.message,
            source: "xmi-parser",
            objectLabel: entry.name,
            eClassName: "XMI Parser",
            filePath: entry.path,
            line: err.line,
            column: err.column
          }));
          problemsService.addIssues(issues);
          console.log("[App] Added", issues.length, "XMI parser issue(s) to Problems panel");
          if (layoutStateService.value) {
            const layout = layoutStateService.value.useLayoutState();
            layout.setPanelAreaVisible(true);
          }
        }
        if (result.loadedCount > 0) {
          if (currentPerspective.value !== "model-editor") {
            handlePerspectiveChange("model-editor");
          }
          const editorConfig = getGlobalEditorConfig();
          if (editorConfig && await wantsInWorkspace(editorConfig, entry)) {
            editorConfig.addInstanceSource(entry.path, entry.name, {
              enabled: true
            });
            console.log("Instance source added to EditorConfig:", entry.path);
            joinWorkspaceDocument(dokument, entry.path);
          }
          console.log("[App] handleInstanceAdd - enabling live validation...");
          if (instanceTreeComposables.value?.getSharedResource) {
            const resource = instanceTreeComposables.value.getSharedResource(dokument);
            console.log("[App] handleInstanceAdd - resource:", resource, "contents:", resource?.getContents?.()?.length);
            if (resource) {
              const attached = await problemsService.attachTo(resource, { validateImmediately: true });
              console.log("[App] handleInstanceAdd - attachTo result:", attached);
              if (attached) {
                console.log("[App] Live OCL validation enabled for loaded instances");
                if (problemsService.hasErrors.value) {
                  console.log("[App] Validation errors found, opening Problems panel");
                  if (layoutStateService.value) {
                    const layout = layoutStateService.value.useLayoutState();
                    layout.setPanelAreaVisible(true);
                  }
                }
              }
              const proxyCount = await problemsService.checkUnresolvedProxies(resource);
              if (proxyCount > 0) {
                console.warn(`[App] Found ${proxyCount} unresolved proxy references`);
              }
            } else {
              console.warn("[App] handleInstanceAdd - No resource for live validation");
            }
          }
        }
      } catch (e) {
        console.error("Failed to add instances:", e);
        const errorMsg = e.message || String(e);
        const issues = [];
        const lines = errorMsg.split("\n");
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed) continue;
          const lineColMatch = trimmed.match(/\[Line\s*(\d+),?\s*Col\s*(\d+)\]\s*(.*)/i);
          if (lineColMatch) {
            issues.push({
              severity: "error",
              message: lineColMatch[3] || trimmed,
              source: "xmi-parser",
              objectLabel: entry.name,
              eClassName: "XMI Parser",
              filePath: entry.path,
              line: parseInt(lineColMatch[1], 10),
              column: parseInt(lineColMatch[2], 10)
            });
          } else {
            issues.push({
              severity: "error",
              message: trimmed,
              source: "xmi-parser",
              objectLabel: entry.name,
              eClassName: "XMI Parser",
              filePath: entry.path
            });
          }
        }
        if (issues.length > 0) {
          problemsService.addIssues(issues);
          console.log("[App] Added", issues.length, "XMI parser error(s) to Problems panel");
          if (layoutStateService.value) {
            const layout = layoutStateService.value.useLayoutState();
            layout.setPanelAreaVisible(true);
          }
        }
      }
    }
    async function resolveDeclaredMetamodels(content, entry) {
      const resolver = tsm.getService("gene.metamodel.resolver");
      const nsURIs = nsUrisDeclaredIn(content);
      if (!resolver || nsURIs.length === 0) return;
      try {
        const result = await resolver.resolve(nsURIs, entry);
        if (result.missing.length > 0) {
          console.log("[App] Metamodelle nicht auffindbar:", result.missing.join(", "), "- durchsucht:", result.searched.join(" | ") || "(nichts)");
        }
      } catch (e) {
        console.warn("[App] Metamodell-Aufloesung schlug fehl:", e);
      }
    }
    async function handleCwmOpen(entry, content) {
      [entry, content] = toWorkspaceView("cwm", entry, content);
      const itc = instanceTreeComposables.value;
      await withEditorLoading(entry?.name, () => handleInstanceAdd(entry, content, "STANDALONE", {
        tabId: `cwm:${entry.path}`,
        oeffne: (tabId, titel) => oeffneCwmTab(tabId, itc?.isWorkspaceView?.(tabId) ? workspaceDisplayName() : titel)
      }));
    }
    function toWorkspaceView(editorId, entry, content) {
      const workspace2 = currentWorkspaceEntry.value;
      if (!workspace2 || !/\.cws$/i.test(workspace2.path) || entry.path === workspace2.path || !workspaceFileHeld(entry.path)) return [entry, content];
      tsm.getService("ui.cwm-editor.resourceFilter")?.set?.(`${editorId}:${workspace2.path}`, [entry.path]);
      return [workspace2, ""];
    }
    function oeffneCwmTab(tabId, titel) {
      const layout = layoutStateService.value?.useLayoutState();
      const CwmEditorTab = tsm.getService("ui.cwm-editor.components")?.CwmEditorTab;
      if (!layout || !CwmEditorTab) {
        console.warn("[App] CWM-Tab nicht verfuegbar", { layout: !!layout, CwmEditorTab: !!CwmEditorTab });
        return;
      }
      verdrahteTabSchliessen(layout);
      holeEditorFront().bindTab(tabId, "cwm", tabId.replace(/^cwm:/, ""));
      layout.openEditor({
        id: tabId,
        title: `Dokumentation · ${titel}`,
        icon: "pi pi-book",
        component: markRaw(CwmEditorTab),
        props: { tabId, workspace: !!instanceTreeComposables.value?.isWorkspaceView?.(tabId) }
      });
    }
    async function handleCwmModelingOpen(entry, content) {
      [entry, content] = toWorkspaceView("cwm-modeling", entry, content);
      await withEditorLoading(entry?.name, () => handleInstanceAdd(entry, content, "STANDALONE", {
        tabId: `cwm-modeling:${entry.path}`,
        oeffne: (tabId, titel) => oeffneCwmModelingTab(tabId, titel)
      }));
    }
    function oeffneCwmModelingTab(tabId, titel) {
      const layout = layoutStateService.value?.useLayoutState();
      const CwmModelingTab = tsm.getService("ui.cwm-editor.components")?.CwmModelingTab;
      if (!layout || !CwmModelingTab) {
        console.warn("[App] CWM-Modellierungs-Tab nicht verfuegbar", { layout: !!layout, CwmModelingTab: !!CwmModelingTab });
        return;
      }
      verdrahteTabSchliessen(layout);
      holeEditorFront().bindTab(tabId, "cwm-modeling", tabId.replace(/^cwm-modeling:/, ""));
      const workspace2 = !!instanceTreeComposables.value?.isWorkspaceView?.(tabId);
      layout.openEditor({
        id: tabId,
        title: `Modellierung · ${workspace2 ? workspaceDisplayName() : titel}`,
        icon: "pi pi-objects-column",
        component: markRaw(CwmModelingTab),
        props: { tabId, workspace: workspace2 }
      });
    }
    async function handleCwmModelOpen(entry, content) {
      [entry, content] = toWorkspaceView("cwm-model", entry, content);
      await withEditorLoading(entry?.name, () => handleInstanceAdd(entry, content, "STANDALONE", {
        tabId: `cwm-model:${entry.path}`,
        oeffne: (tabId, titel) => oeffneCwmModelTab(tabId, titel)
      }));
    }
    function oeffneCwmModelTab(tabId, titel) {
      const layout = layoutStateService.value?.useLayoutState();
      const CwmModelTab = tsm.getService("ui.cwm-editor.components")?.CwmModelTab;
      if (!layout || !CwmModelTab) {
        console.warn("[App] CWM-Modell-Tab nicht verfuegbar", { layout: !!layout, CwmModelTab: !!CwmModelTab });
        return;
      }
      verdrahteTabSchliessen(layout);
      holeEditorFront().bindTab(tabId, "cwm-model", tabId.replace(/^cwm-model:/, ""));
      const workspace2 = !!instanceTreeComposables.value?.isWorkspaceView?.(tabId);
      layout.openEditor({
        id: tabId,
        title: `Modell · ${workspace2 ? workspaceDisplayName() : titel}`,
        icon: "pi pi-sitemap",
        component: markRaw(CwmModelTab),
        props: { tabId, workspace: workspace2 }
      });
    }
    const CWM_ASPECT_TABS = {
      parties: { editorId: "cwm-parties", icon: "pi pi-users", title: "Verantwortliche" },
      taxonomy: { editorId: "cwm-taxonomy", icon: "pi pi-tags", title: "Taxonomie" },
      classes: { editorId: "cwm-classes", icon: "pi pi-objects-column", title: "Klassen" },
      data: { editorId: "cwm-data", icon: "pi pi-database", title: "Datenbanken" },
      orm: { editorId: "cwm-orm", icon: "pi pi-arrows-h", title: "Relationales Mapping" },
      architecture: { editorId: "cwm-architecture", icon: "pi pi-server", title: "Architektur" },
      changes: { editorId: "cwm-changes", icon: "pi pi-pencil", title: "Change Requests" },
      measures: { editorId: "cwm-measures", icon: "pi pi-gauge", title: "Measures" },
      handbook: { editorId: "cwm-handbook", icon: "pi pi-book", title: "Handbuch" },
      files: { editorId: "cwm-files", icon: "pi pi-folder", title: "Files" },
      rolap: { editorId: "cwm-rolap", icon: "pi pi-chart-bar", title: "ROLAP-Mapping" },
      governance: { editorId: "cwm-governance", icon: "pi pi-shield", title: "Governance" },
      units: { editorId: "cwm-units", icon: "pi pi-calculator", title: "Units" },
      geo: { editorId: "cwm-geo", icon: "pi pi-globe", title: "Geodaten" },
      sensinact: { editorId: "cwm-sensinact", icon: "pi pi-wifi", title: "sensiNact" },
      transformation: { editorId: "cwm-transformation", icon: "pi pi-sync", title: "Transformation" }
    };
    async function handleCwmAspectOpen(aspect, entry, content) {
      const tab = CWM_ASPECT_TABS[aspect];
      if (!tab) return;
      const itc = instanceTreeComposables.value;
      [entry, content] = toWorkspaceView(tab.editorId, entry, content);
      await withEditorLoading(entry?.name, () => handleInstanceAdd(entry, content, "STANDALONE", {
        tabId: `${tab.editorId}:${entry.path}`,
        oeffne: (tabId, titel) => oeffneCwmAspectTab(aspect, tabId, itc?.isWorkspaceView?.(tabId) ? workspaceDisplayName() : titel)
      }));
    }
    function joinWorkspaceDocument(dokument, path) {
      const itc = instanceTreeComposables.value;
      if (!dokument || !itc?.getWorkspaceFile?.() || workspaceFileHeld(path)) return;
      const resource = (itc.getSharedResources?.(dokument) ?? []).find((r) => String(r.getURI?.() ?? "") === path);
      if (!resource) return;
      const workspace2 = itc.workspaceDokument();
      workspace2.instance.addResource(toRaw$1(resource));
      workspace2.instance.triggerUpdate?.();
    }
    function workspaceFileHeld(path) {
      const itc = instanceTreeComposables.value;
      if (!itc?.offeneInstanzTabIds?.().includes(itc.WORKSPACE_DOCUMENT_ID)) return false;
      return (itc.getSharedResources?.(itc.workspaceDokument()) ?? []).some((r) => String(r.getURI?.() ?? "") === path);
    }
    function oeffneCwmAspectTab(aspect, tabId, titel) {
      const tab = CWM_ASPECT_TABS[aspect];
      const layout = layoutStateService.value?.useLayoutState();
      const CwmAspectTab = tsm.getService("ui.cwm-editor.components")?.CwmAspectTab;
      if (!tab || !layout || !CwmAspectTab) {
        console.warn("[App] CWM-Aspekt-Tab nicht verfuegbar", { aspect, layout: !!layout, CwmAspectTab: !!CwmAspectTab });
        return;
      }
      verdrahteTabSchliessen(layout);
      holeEditorFront().bindTab(tabId, tab.editorId, tabId.slice(tab.editorId.length + 1));
      layout.openEditor({
        id: tabId,
        title: `${tab.title} · ${titel}`,
        icon: tab.icon,
        component: markRaw(CwmAspectTab),
        props: { tabId, aspect, workspace: !!instanceTreeComposables.value?.isWorkspaceView?.(tabId) }
      });
    }
    async function handleXmlOpen(entry, content) {
      const filePath = entry.path;
      oeffneAnsichtTab({
        editorId: "xml",
        tabId: `xml:${filePath}`,
        // Next to the file's structured tab the name alone would read as a twin
        titel: `${entry.name || filePath} (XML)`,
        icon: "pi pi-code",
        componentsService: "ui.xml-editor.components",
        component: "XmlEditorTab",
        composablesService: "ui.xml-editor.composables",
        document: { content, filePath, fileEntry: entry, dirty: false }
      });
    }
    async function handlePdfOpen(entry) {
      const filePath = entry.path;
      oeffneAnsichtTab({
        editorId: "pdf",
        tabId: `pdf:${filePath}`,
        titel: entry.name || filePath,
        icon: "pi pi-file-pdf",
        componentsService: "ui.pdf-viewer.components",
        component: "PdfViewerTab",
        composablesService: "ui.pdf-viewer.composables",
        document: { filePath, fileEntry: entry }
      });
    }
    async function handleMdOpen(entry, content) {
      const filePath = entry.path;
      oeffneAnsichtTab({
        editorId: "md",
        tabId: `md:${filePath}`,
        titel: entry.name || filePath,
        icon: "pi pi-file-edit",
        componentsService: "ui.md-viewer.components",
        component: "MdViewerTab",
        composablesService: "ui.md-viewer.composables",
        document: { content, filePath, fileEntry: entry }
      });
    }
    async function handleCoclAdd(entry, content) {
      console.log("[App] Adding C-OCL constraints to workspace:", entry.name, "content length:", content?.length);
      try {
        const success = await problemsService.loadCoclFile(content, entry.path);
        if (success) {
          console.log("[App] C-OCL constraints loaded successfully:", entry.name);
          problemsService.addIssue({
            severity: "info",
            message: `Loaded C-OCL constraints from ${entry.name}`,
            source: "cocl-loader",
            objectLabel: entry.name,
            eClassName: "C-OCL",
            filePath: entry.path
          });
        } else {
          console.error("[App] Failed to load C-OCL constraints:", entry.name);
          problemsService.addIssue({
            severity: "error",
            message: `Failed to load C-OCL constraints from ${entry.name}`,
            source: "cocl-loader",
            objectLabel: entry.name,
            eClassName: "C-OCL",
            filePath: entry.path
          });
        }
        oeffneAnsichtTab({
          editorId: "cocl",
          tabId: `cocl:${entry.path}`,
          titel: entry.name || "Constraints",
          icon: "pi pi-check-square",
          componentsService: "ui.cocl-editor.components",
          component: "CoclEditorTab",
          composablesService: "ui.cocl-editor.composables",
          document: { content, filePath: entry.path, fileEntry: entry }
        });
      } catch (e) {
        console.error("[App] Error loading C-OCL file:", e);
        problemsService.addIssue({
          severity: "error",
          message: `Error loading C-OCL: ${e.message || String(e)}`,
          source: "cocl-loader",
          objectLabel: entry.name,
          eClassName: "C-OCL",
          filePath: entry.path
        });
        if (layoutStateService.value) {
          const layout = layoutStateService.value.useLayoutState();
          layout.setPanelAreaVisible(true);
        }
      }
    }
    async function handleTransformationLoad(entry, content) {
      console.log("[App] Loading transformation:", entry.name, "content length:", content?.length);
      try {
        const data = JSON.parse(content);
        oeffneAnsichtTab({
          editorId: "transformation",
          tabId: `transformation:${entry.path}`,
          titel: entry.name || "Transformation",
          icon: "pi pi-arrows-h",
          componentsService: "ui.transformation.components",
          component: "TransformationEditorTab",
          composablesService: "ui.transformation.composables",
          document: { data, filePath: entry.path }
        });
      } catch (e) {
        console.error("[App] Failed to parse .qvtr file:", e);
      }
    }
    async function handleDmnLoad(entry, content) {
      console.log("[App] Loading DMN file:", entry.name, "content length:", content?.length);
      try {
        oeffneAnsichtTab({
          editorId: "dmn",
          tabId: `dmn:${entry.path}`,
          titel: entry.name || "DMN",
          icon: "pi pi-table",
          componentsService: "ui.dmn-editor.components",
          component: "DmnEditorTab",
          composablesService: "ui.dmn-editor.composables",
          document: { content, filePath: entry.path, fileEntry: entry, sourceId: entry.sourceId }
        });
      } catch (e) {
        console.error("[App] Failed to load DMN file:", e);
      }
    }
    const loadedConstraintFiles = ref$1(/* @__PURE__ */ new Set());
    function toArray(list) {
      return list ? Array.from(list) : [];
    }
    function workspaceDisplayName() {
      const config = getGlobalEditorConfig()?.editorConfig?.value;
      const name = config ? readFeature(config, "name") : void 0;
      return (name ? String(name) : "") || String(currentWorkspaceEntry.value?.name ?? "Workspace").replace(/\.(wsp|cws|workspace)$/i, "");
    }
    function workspaceSourceFiles() {
      const fs = tsm.getService("gene.filesystem");
      const sourceId = currentWorkspaceEntry.value?.sourceId;
      const tree = sourceId && fs?.filesBySource?.get(sourceId) || [];
      const files = [];
      const walk = (entries) => {
        for (const entry of entries) {
          if (entry.isDirectory) walk(entry.children ?? []);
          else files.push(entry);
        }
      };
      walk(tree);
      return files;
    }
    function findWorkspaceFile(location, workspace2 = currentWorkspaceEntry.value) {
      const fs = tsm.getService("gene.filesystem");
      if (!fs?.getFileByPath || !workspace2?.sourceId || !location) return null;
      const cut = workspace2.path?.lastIndexOf("/") ?? -1;
      const folder = cut > 0 ? workspace2.path.slice(0, cut) : "";
      for (const candidate of [location, folder ? `${folder}/${location}` : "", location.split("/").pop() ?? ""]) {
        if (!candidate) continue;
        const hit = fs.getFileByPath(workspace2.sourceId, candidate);
        if (hit) return hit;
      }
      return null;
    }
    function contributedOverviewParts(config, live) {
      const kinds = tsm.getService(RESOLVER_KINDS);
      const sources = metamodelSources.items.value;
      return {
        config,
        live,
        sections: workspaceSections.items.value,
        resolverKinds: /* @__PURE__ */ new Set(["LOCAL", ...(kinds?.items.value ?? []).map((k) => k.kind)]),
        describeLocation: (location) => {
          for (const source of sources) {
            const note = source.describeLocation?.(location);
            if (note) return note;
          }
          return void 0;
        }
      };
    }
    const workspaceOverview = computed$1(() => {
      const workspace2 = currentWorkspaceEntry.value;
      const editorConfig = getGlobalEditorConfig();
      if (!workspace2 || !editorConfig) return null;
      const config = editorConfig.editorConfig?.value;
      const registry = tsm.getService("ui.model-browser.composables")?.useSharedModelRegistry?.();
      const itc = instanceTreeComposables.value;
      const tabIds = new Set(
        (layoutStateService.value?.useLayoutState?.()?.state.editorTabs ?? []).map((t) => t.id)
      );
      const instanceSources = toArray(editorConfig.instanceSources?.value);
      const fs = tsm.getService("gene.filesystem");
      const tree = workspace2.sourceId && fs?.filesBySource?.get(workspace2.sourceId) || [];
      const loadedModels = /* @__PURE__ */ new Map();
      for (const info of registry?.userPackages?.value ?? []) {
        if (info.sourceFile && !loadedModels.has(info.sourceFile)) loadedModels.set(info.sourceFile, info.name);
      }
      const openInstances = /* @__PURE__ */ new Set();
      for (const source of instanceSources) {
        const location = String(readFeature(source, "location") ?? readFeature(source, "path") ?? "");
        if (!location) continue;
        const inTab = tabIds.has(itc?.instanzTabIdFuer?.(location) ?? `instance:${location}`);
        const file = findWorkspaceFile(location);
        if (inTab || file && workspaceFileHeld(file.path)) openInstances.add(location);
      }
      return buildWorkspaceOverview({
        modelSources: toArray(editorConfig.modelSources?.value),
        instanceSources,
        resolvers: toArray(readFeature(editorConfig.packageResolverChain?.value, "resolvers")),
        ...contributedOverviewParts(config, true),
        loadedModels,
        openInstances,
        constraintFiles: constraintFilesBeside(workspace2.path, tree).map((f) => f.path),
        loadedConstraints: loadedConstraintFiles.value,
        fileExists: (location) => !!findWorkspaceFile(location)
      });
    });
    function currentOpenEditors() {
      const layout = layoutStateService.value?.useLayoutState?.();
      return collectOpenEditors(layout?.state.editorTabs ?? [], layout?.state.activeEditorTabId ?? null, holeEditorFront());
    }
    function tabOfFile(filePath, editorId) {
      const front = holeEditorFront();
      const tabs = layoutStateService.value?.useLayoutState?.()?.state.editorTabs ?? [];
      return tabs.find((t) => front.editorIdOf(t.id) === editorId && front.filePathOf(t.id) === filePath)?.id ?? null;
    }
    async function reopenWorkspaceEditors() {
      const editorConfig = getGlobalEditorConfig();
      const layout = layoutStateService.value?.useLayoutState?.();
      if (!editorConfig || !layout) return;
      const states = editorConfig.getOpenEditors();
      const fs = tsm.getService("gene.filesystem");
      if (!hasWorkspaceTab(layout)) zeigeWorkspaceVorschau(layout);
      const failed = await restoreOpenEditors(states, {
        isOpen: (state) => !!tabOfFile(state.filePath, state.editorId),
        open: async (state) => {
          const file = findWorkspaceFile(state.filePath);
          const view = tsm.getService("gene.editor.context")?.alleEditorArten?.().find((a) => a.id === state.editorId);
          if (!file || !view?.open) return false;
          const content = await fs.readTextFile(file);
          if (content == null) return false;
          await view.open(file, content);
          return true;
        },
        activate: (state) => {
          const tabId = tabOfFile(state.filePath, state.editorId);
          if (tabId) layout.selectEditor(tabId);
        }
      });
      if (failed.length > 0) console.warn("[Workspace] Could not reopen:", failed.join(", "));
      if (!states.some((state) => state.active && !failed.includes(state.filePath))) zeigeWorkspaceTab();
    }
    const previewedWorkspace = shallowRef$1(null);
    function isWorkspacePath(path) {
      return /\.(wsp|cws|workspace)$/i.test(path);
    }
    watch(selectedFile, async (file) => {
      previewedWorkspace.value = null;
      if (!file || file.isDirectory || !isWorkspacePath(file.path ?? file.name ?? "")) return;
      if (file.path === currentWorkspaceEntry.value?.path) return;
      try {
        const fs = tsm.getService("gene.filesystem");
        const content = await fs.readTextFile(file);
        const config = content ? await parseEditorConfig(content, file.path) : null;
        if (!config || selectedFile.value !== file) return;
        const tree = file.sourceId && fs?.filesBySource?.get(file.sourceId) || [];
        const overview = buildWorkspaceOverview({
          modelSources: toArray(readFeature(config, "modelSources")),
          instanceSources: toArray(readFeature(config, "instanceSources")),
          resolvers: toArray(readFeature(readFeature(config, "packageResolverChain"), "resolvers")),
          ...contributedOverviewParts(config, false),
          loadedModels: /* @__PURE__ */ new Map(),
          openInstances: /* @__PURE__ */ new Set(),
          constraintFiles: constraintFilesBeside(file.path, tree).map((f) => f.path),
          loadedConstraints: /* @__PURE__ */ new Set(),
          fileExists: (location) => !!findWorkspaceFile(location, file)
        });
        const name = readFeature(config, "name");
        previewedWorkspace.value = { entry: file, name: (name ? String(name) : "") || file.name.replace(/\.(wsp|cws|workspace)$/i, ""), overview };
      } catch (e) {
        console.warn("[Workspace] Preview of", file.path, "failed:", e);
      }
    });
    async function openPreviewedWorkspace() {
      const entry = previewedWorkspace.value?.entry;
      if (!entry) return;
      const content = await tsm.getService("gene.filesystem").readTextFile(entry);
      if (content) await handleOpenWorkspace(entry, content);
    }
    async function saveWorkspace() {
      const fs = tsm.getService("gene.filesystem");
      try {
        await getGlobalEditorConfig()?.saveToFileSystem((file, text) => fs.writeTextFile(file, text));
      } catch (e) {
        console.error("[Workspace] Saving failed:", e);
      }
    }
    async function openWorkspaceEntry(kind, entry) {
      const file = findWorkspaceFile(entry.location);
      if (!file) return;
      const fs = tsm.getService("gene.filesystem");
      const content = await fs.readTextFile(file);
      if (content == null) return;
      if (kind === "instance" && workspaceFileHeld(file.path)) {
        await handleCwmOpen(file, content);
        return;
      }
      const view = tsm.getService("gene.editor.context")?.editorFuer?.(file.path, content);
      if (view?.open) await view.open(file, content);
    }
    function removeWorkspaceEntry(kind, entry) {
      const editorConfig = getGlobalEditorConfig();
      if (!editorConfig || !entry.source) return;
      if (kind === "model") {
        editorConfig.removeModelSource(entry.source);
        tsm.getService("ui.model-browser.composables")?.unregisterModelBySourceFile?.(entry.location);
      } else if (kind === "instance") {
        editorConfig.removeInstanceSource(entry.source);
        const itc = instanceTreeComposables.value;
        layoutStateService.value?.useLayoutState?.()?.closeEditor(itc?.instanzTabIdFuer?.(entry.location) ?? `instance:${entry.location}`);
      }
    }
    const createError = ref$1(null);
    function fileTagsFor(workspacePath, kind, entry) {
      if (kind !== "instance" || !entry?.location) return [];
      const workspaceKind = /\.cws$/i.test(workspacePath) ? "cwm" : "emf";
      const file = { location: String(entry.location), path: findWorkspaceFile(String(entry.location))?.path ?? null };
      return workspaceFileTags.items.value.filter((t) => !t.workspaceKinds || t.workspaceKinds.includes(workspaceKind)).flatMap((t) => {
        try {
          return t.tags(file);
        } catch {
          return [];
        }
      });
    }
    function panelsForWorkspace(path) {
      const kind = /\.cws$/i.test(path) ? "cwm" : "emf";
      const props = { workspaceName: workspaceDisplayName(), workspacePath: path };
      return [...workspacePanels.items.value].filter((p) => !p.workspaceKinds || p.workspaceKinds.includes(kind)).sort((a, b) => (a.order ?? 100) - (b.order ?? 100)).map((p) => ({ id: p.id, component: markRaw(p.component), props }));
    }
    function templatesForWorkspace(path) {
      const kind = /\.cws$/i.test(path) ? "cwm" : "emf";
      return instanceTemplates.items.value.filter((t) => !t.workspaceKinds || t.workspaceKinds.includes(kind));
    }
    function instanceFileName(name) {
      const base = name.trim().toLowerCase().replace(/[^a-z0-9äöüß_-]+/gi, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
      return `${base || "modell"}.xmi`;
    }
    async function writeFromTemplate(templateId, name, inFolder) {
      const template = instanceTemplates.items.value.find((t) => t.id === templateId);
      const workspace2 = currentWorkspaceEntry.value;
      if (!template || !workspace2) throw new Error("Kein Workspace geöffnet.");
      const fs = tsm.getService("gene.filesystem");
      const folder = inFolder ?? (workspace2.path.includes("/") ? workspace2.path.slice(0, workspace2.path.lastIndexOf("/")) : "");
      const fileName = instanceFileName(name);
      const path = folder ? `${folder}/${fileName}` : fileName;
      if (workspaceSourceFiles().some((f) => f.path === path)) throw new Error(`Die Datei ${path} gibt es schon.`);
      const content = await template.create(name.trim(), path);
      const entry = await fs.writeNewTextFile(workspace2.sourceId, folder, fileName, content);
      if (!entry) throw new Error(`${path} wurde nicht angelegt.`);
      return { template, entry, content };
    }
    async function createWorkspaceResource(templateId, name) {
      try {
        const { entry, content } = await writeFromTemplate(templateId, name);
        getGlobalEditorConfig()?.addInstanceSource(entry.path, entry.name, { enabled: true });
        const itc = instanceTreeComposables.value;
        if (itc?.getWorkspaceFile?.()) {
          const dokument = itc.workspaceDokument();
          await itc.loadInstancesFromXMI(content, entry.path, dokument);
          dokument.instance.triggerUpdate?.();
        }
        return { path: entry.path };
      } catch (e) {
        console.error("[Workspace] Creating a resource failed:", templateId, e);
        return { error: e?.message ?? String(e) };
      }
    }
    tsm.registerService(WORKSPACE_NEW_RESOURCE, {
      templates: () => {
        const workspace2 = currentWorkspaceEntry.value;
        return workspace2 ? templatesForWorkspace(workspace2.path).map(({ id, label, icon }) => ({ id, label, icon })) : [];
      },
      create: createWorkspaceResource
    });
    async function createInstanceFromTemplate(templateId, name, inFolder, sourceId) {
      createError.value = null;
      const workspace2 = currentWorkspaceEntry.value;
      if (!workspace2) return "Kein Workspace geöffnet.";
      if (sourceId && sourceId !== workspace2.sourceId) return "Neue Dateien nur im Speicherort des geöffneten Workspaces.";
      try {
        const { template, entry, content } = await writeFromTemplate(templateId, name, inFolder);
        getGlobalEditorConfig()?.addInstanceSource(entry.path, entry.name, { enabled: true });
        const views = tsm.getService("gene.editor.context");
        const view = template.openWith && views?.alleEditorArten?.().find((a) => a.id === template.openWith) || views?.editorFuer?.(entry.path, content);
        if (view?.open) await view.open(entry, content);
        else await handleInstanceAdd(entry, content);
        return null;
      } catch (e) {
        console.error("[Workspace] Creating from template failed:", templateId, e);
        createError.value = e?.message ?? String(e);
        return createError.value;
      }
    }
    async function addWorkspaceFile(kind, file) {
      const entry = workspaceSourceFiles().find((f) => f.path === file.path);
      if (!entry) return;
      const content = await tsm.getService("gene.filesystem").readTextFile(entry);
      if (content == null) return;
      if (kind === "model") await handleModelAdd(entry, content);
      else await handleInstanceAdd(entry, content);
    }
    function zeigeWorkspaceVorschau(layout) {
      const WorkspacePreview = fileExplorerComponents.value?.WorkspacePreview;
      if (!WorkspacePreview) {
        tsm.whenService("ui.file-explorer.components", (fec) => {
          fileExplorerComponents.value = fec;
          zeigeWorkspaceVorschau(layout);
        });
        return;
      }
      const Wrapper = defineComponent$1({
        setup() {
          return () => {
            const file = selectedFile.value;
            const workspace2 = currentWorkspaceEntry.value;
            const overview = workspaceOverview.value;
            const previewed = previewedWorkspace.value;
            if (previewed && file === previewed.entry) {
              return h(WorkspaceEditor, {
                readonly: true,
                name: previewed.name,
                path: previewed.entry.path,
                dirty: false,
                overview: previewed.overview,
                addableModels: [],
                addableInstances: [],
                onOpenWorkspace: openPreviewedWorkspace
              });
            }
            if (workspace2 && overview && (!file || file.isDirectory || file.path === workspace2.path)) {
              return h(WorkspaceEditor, {
                name: workspaceDisplayName(),
                path: workspace2.path,
                dirty: !!getGlobalEditorConfig()?.dirty?.value,
                overview,
                addableModels: addableFiles(workspaceSourceFiles(), [".ecore"], overview.models),
                addableInstances: addableFiles(workspaceSourceFiles(), [".xmi"], overview.instances),
                onSave: saveWorkspace,
                onOpen: openWorkspaceEntry,
                onRemove: removeWorkspaceEntry,
                onAdd: addWorkspaceFile,
                onAction: (action) => {
                  Promise.resolve(action.run()).catch((e) => console.warn("[Workspace] Action failed:", action.id, e));
                },
                onSettings: (section) => tsm.getService("gene.eventbus")?.emit?.("show-workspace-settings", { section }),
                onClose: () => {
                  void closeWorkspace();
                },
                templates: templatesForWorkspace(workspace2.path),
                panels: panelsForWorkspace(workspace2.path),
                fileTags: (kind, entry) => fileTagsFor(workspace2.path, kind, entry),
                notice: createError.value,
                onCreate: (templateId, name) => {
                  void createInstanceFromTemplate(templateId, name);
                }
              });
            }
            const preview = h(WorkspacePreview, {
              // Without a workspace the tab is the start view: it previews workspace files only
              selectedFile: workspace2 || !file || file.isDirectory || isWorkspacePath(file.path ?? file.name ?? "") ? file : null,
              onOpenWorkspace: handleOpenWorkspace,
              onCoclAdd: handleCoclAdd
            });
            if (!workspace2) return preview;
            return h("div", { class: "workspace-tab-preview" }, [
              h("button", {
                class: "workspace-tab-back",
                "data-testid": "gene.WorkspaceTab.Back",
                onClick: () => {
                  selectedFile.value = null;
                }
              }, [h("i", { class: "pi pi-arrow-left" }), ` Workspace ${workspaceDisplayName()}`]),
              preview
            ]);
          };
        }
      });
      layout.openEditor({
        id: "workspace-preview",
        title: "Workspace",
        icon: "pi pi-box",
        component: markRaw(Wrapper),
        props: {}
      });
    }
    function registriereExplorerOben(layout) {
      const FileExplorer = fileExplorerComponents.value?.FileExplorer;
      if (!FileExplorer) {
        tsm.whenService("ui.file-explorer.components", (fec) => {
          fileExplorerComponents.value = fec;
          registriereExplorerOben(layout);
        });
        return;
      }
      const Wrapper = defineComponent$1({
        setup() {
          const isWorkspaceOpen = computed$1(() => !!currentWorkspaceEntry.value);
          return () => h(FileExplorer, {
            workspaceOpen: isWorkspaceOpen.value,
            workspaceKind: currentWorkspaceEntry.value ? /\.cws$/i.test(currentWorkspaceEntry.value.path) ? "cwm" : "emf" : null,
            onFileSelect: handleFileSelect,
            onModelAdd: handleModelAdd,
            onInstanceAdd: handleInstanceAdd,
            onMetamodelEdit: handleMetamodelEdit,
            onCoclAdd: handleCoclAdd,
            onTransformationLoad: handleTransformationLoad,
            onDmnLoad: handleDmnLoad,
            onAtlasPublish: handleAtlasPublish
          });
        }
      });
      layout.registerPanel({
        id: "file-explorer",
        title: "Explorer",
        icon: "pi pi-folder",
        component: markRaw(Wrapper),
        location: "primary"
      });
      layout.registerActivity({
        id: "file-explorer",
        icon: "pi pi-folder",
        label: "Explorer",
        tooltip: "File Explorer",
        panel: "file-explorer"
      });
    }
    function baueArbeitsflaeche(layout) {
      registriereExplorerOben(layout);
      registriereProblemePanel(layout);
      registriereSuchKnopf(layout);
      verdrahteTabSchliessen(layout);
      beobachteProbleme(layout);
      registerMetamodelerSaveConfirm();
      layout.setPrimarySidebarVisible(true);
      folgeDemVorderenTab(layout);
    }
    let tabWechselBeobachtet = false;
    function folgeDemVorderenTab(layout) {
      if (tabWechselBeobachtet) return;
      tabWechselBeobachtet = true;
      watch(
        () => layout.state.activeEditorTabId,
        (tabId) => {
          const front = holeEditorFront();
          front.setFrontTab(tabId);
          zeigeDateiDesVorderenTabs(front.frontFilePath());
          folgeNavigatorDemTab(layout, tabId);
        },
        { immediate: true }
      );
    }
    function folgeNavigatorDemTab(layout, tabId) {
      if (!tabId) return;
      const perspectiveId = tabId === "model-atlas" ? "model-atlas" : "explorer";
      if (perspectiveManager.value?.state?.currentPerspectiveId === perspectiveId) return;
      perspectiveManager.value?.setCurrentPerspectiveId?.(perspectiveId);
      waehleNavigator(layout, perspectiveId);
    }
    function zeigeDateiDesVorderenTabs(filePath) {
      const titel = tsm.getService("gene.layout.openFile");
      if (titel) titel.value = filePath ? filePath.split("/").pop() ?? filePath : null;
      if (!filePath) return;
      const fs = tsm.getService("gene.filesystem");
      if (!fs?.selectedFile) return;
      const eintrag = findeDateiEintrag(fs, filePath);
      if (eintrag && fs.selectedFile.value !== eintrag) fs.selectedFile.value = eintrag;
    }
    function findeDateiEintrag(fs, filePath) {
      const quellen = [...fs.filesBySource?.keys?.() ?? []];
      for (const id of quellen) {
        const eintrag = fs.getFileByPath?.(id, filePath);
        if (eintrag) return eintrag;
      }
      const name = filePath.split("/").pop();
      if (name) {
        for (const id of quellen) {
          const eintrag = fs.getFileByPath?.(id, name);
          if (eintrag) return eintrag;
        }
      }
      return null;
    }
    function registriereProblemePanel(layout) {
      const Wrapper = defineComponent$1({
        setup() {
          return () => h(ProblemsPanel, {
            onSelectObject: (obj) => waehleObjektImBaum(obj)
          });
        }
      });
      layout.registerPanelTab({
        id: "ocl-problems",
        title: "Problems",
        icon: "pi pi-exclamation-triangle",
        component: markRaw(Wrapper)
      });
      const panelRegistry = tsm.getService("ui.registry.panels");
      if (!panelRegistry) return;
      for (const perspektive of ["model-editor", "metamodeler"]) {
        for (const panel of panelRegistry.getForLocation?.(perspektive, "bottom") ?? []) {
          if (panel.id === "ocl-problems") continue;
          const vorhanden = layout.state.panelTabs || [];
          if (vorhanden.some((t) => t.id === panel.id)) continue;
          layout.registerPanelTab({
            id: panel.id,
            title: panel.title,
            icon: panel.icon,
            component: markRaw(panel.component)
          });
        }
      }
    }
    function waehleObjektImBaum(obj) {
      try {
        vorderesMetamodell()?.selectElement?.(obj);
      } catch {
      }
      try {
        vorderesInstanzDokument()?.instance?.selectObject?.(obj);
      } catch {
      }
    }
    let problemeBeobachtet = false;
    function beobachteProbleme(layout) {
      if (problemeBeobachtet) return;
      problemeBeobachtet = true;
      watchEffect(() => {
        const anzahl = problemsService.stats.value.totalCount;
        layout.updateBadge("ocl-problems", anzahl > 0 ? anzahl : void 0);
      });
      watch(
        () => problemsService.hasErrors.value,
        (fehler) => {
          if (fehler) {
            layout.selectPanelTab("ocl-problems");
            return;
          }
          if (layout.state.activePanelTabId === "ocl-problems") layout.setPanelAreaVisible(false);
        },
        { immediate: true }
      );
    }
    function openSearchDialogIfPossible() {
      if (vordereInstanzResource()) showSearchDialog.value = true;
    }
    let suchKnopfGesetzt = false;
    function registriereSuchKnopf(layout) {
      if (suchKnopfGesetzt) return;
      suchKnopfGesetzt = true;
      const SearchButton = defineComponent$1({
        setup() {
          return () => h("span", { style: { display: "flex", alignItems: "center", gap: "4px" } }, [
            h("i", { class: "pi pi-search" }),
            " Search"
          ]);
        }
      });
      layout.registerStatusBarItem({
        id: "search",
        content: markRaw(SearchButton),
        alignment: "right",
        priority: 50,
        tooltip: "Search instances (Ctrl+Shift+F)",
        onClick: () => openSearchDialogIfPossible()
      });
    }
    watch(currentPerspective, (perspectiveId, oldPerspectiveId) => {
      console.log("Perspective changed:", oldPerspectiveId, "->", perspectiveId);
      if (!layoutStateService.value) {
        console.warn("Layout state service not available for perspective switch");
        return;
      }
      const layout = layoutStateService.value.useLayoutState();
      waehleNavigator(layout, perspectiveId);
    }, { immediate: false });
    onMounted(() => {
      let initialSetupDone = false;
      const handleKeydown = (e) => {
        if (e.ctrlKey && e.shiftKey && e.key === "F") {
          e.preventDefault();
          openSearchDialogIfPossible();
        }
      };
      document.addEventListener("keydown", handleKeydown);
      function getOrCreateEventBus() {
        let bus = tsm.getService("gene.eventbus");
        if (!bus) {
          const listeners = /* @__PURE__ */ new Map();
          bus = {
            on(event, callback) {
              if (!listeners.has(event)) listeners.set(event, /* @__PURE__ */ new Set());
              listeners.get(event).add(callback);
            },
            off(event, callback) {
              listeners.get(event)?.delete(callback);
            },
            emit(event, ...args) {
              for (const cb of listeners.get(event) || []) cb(...args);
            }
          };
          tsm.registerService("gene.eventbus", bus);
        }
        return bus;
      }
      const eventBus = getOrCreateEventBus();
      const handleOpenSearchDialog = () => {
        openSearchDialogIfPossible();
      };
      eventBus.on("open-search-dialog", handleOpenSearchDialog);
      eventBus.on("show-problems", handleShowProblems);
      eventBus.on("action:proposedActions", handleProposedActions);
      eventBus.on("instance:showImportDialog", handleShowImportDialog);
      eventBus.on("show-workspace-editor", () => zeigeWorkspaceTab());
      eventBus.on("approval:execute", async (selected) => {
        for (const artifact of pendingArtifacts.value) {
          if (artifact.type === "VALIDATION_MESSAGES" && artifact.messages) {
            const problemsService2 = tsm.getService("gene.problems");
            if (problemsService2?.addIssues) problemsService2.addIssues(artifact.messages);
          }
        }
        pendingArtifacts.value = [];
        const cr = tsm.getService("gene.command.registry");
        if (cr) {
          for (const action of selected) {
            const args = action.args ? JSON.parse(action.args) : void 0;
            await cr.execute(action.commandId, args);
          }
        }
      });
      eventBus.on("xmiImport:execute", async (data) => {
        const cr = tsm.getService("gene.command.registry");
        if (cr) await cr.execute("instance.importXmi", { xmiContent: data.xmiContent, mode: data.mode });
      });
      const interval = setInterval(() => {
        if (!GeneLayout.value) {
          const layoutComponents = tsm.getService("ui.layout.components");
          if (layoutComponents?.GeneLayout) {
            GeneLayout.value = layoutComponents.GeneLayout;
          }
        }
        if (!layoutStateService.value) {
          const state = tsm.getService("ui.layout.state");
          if (state) {
            layoutStateService.value = state;
            tsm.registerService("gene.layout.service", state);
          }
        }
        if (!perspectiveService.value) {
          const perspService = tsm.getService("ui.perspectives");
          if (perspService) {
            perspectiveService.value = perspService;
          }
        }
        if (!perspectiveManager.value) {
          const pm = tsm.getService("ui.registry.perspectives");
          if (pm) {
            perspectiveManager.value = pm;
            console.log("[App] PerspectiveManager loaded, perspectives:", pm.registry.getAll().map((p) => p.id));
          }
        }
        if (!fileExplorerComponents.value) {
          const fec = tsm.getService("ui.file-explorer.components");
          if (fec) {
            fileExplorerComponents.value = fec;
          }
        }
        if (!modelBrowserComponents.value) {
          const mbc = tsm.getService("ui.model-browser.components");
          if (mbc) {
            modelBrowserComponents.value = mbc;
          }
        }
        if (!instanceTreeComponents.value) {
          const itc = tsm.getService("ui.instance-tree.components");
          if (itc) {
            instanceTreeComponents.value = itc;
          }
        }
        if (!propertiesPanelComponents.value) {
          const ppc = tsm.getService("ui.properties-panel.components");
          if (ppc) {
            propertiesPanelComponents.value = ppc;
          }
        }
        if (!instanceTreeComposables.value) {
          const itcs = tsm.getService("ui.instance-tree.composables");
          if (itcs) {
            instanceTreeComposables.value = itcs;
            if (itcs.getInstanceLoadingState) {
              const loadState = itcs.getInstanceLoadingState();
              watchEffect(() => {
                isLoadingInstance.value = loadState.isLoading.value;
                loadingInstanceName.value = loadState.loadingName.value;
                if (loadState.isLoading.value) {
                  console.log("[App] Instance loading started:", loadState.loadingName.value);
                }
              });
            }
          }
        }
        if (!modelBrowserComposables.value) {
          const mbcs = tsm.getService("ui.model-browser.composables");
          if (mbcs) {
            modelBrowserComposables.value = mbcs;
          }
        }
        if (!metamodelerComposables.value) {
          const mmc = tsm.getService("ui.metamodeler.composables");
          if (mmc) {
            metamodelerComposables.value = mmc;
            console.log("[App] Metamodeler composables loaded");
          }
        }
        if (!metamodelerComponents.value) {
          const mc = tsm.getService("ui.metamodeler.components");
          if (mc) {
            metamodelerComponents.value = mc;
            console.log("[App] Metamodeler components loaded");
          }
        }
        if (!atlasBrowserComponents.value) {
          const abc = tsm.getService("ui.atlas-browser.components");
          if (abc) {
            atlasBrowserComponents.value = abc;
            console.log("[App] Atlas Browser components loaded");
          }
        }
        if (!editorContextService.value) {
          const contextService = tsm.getService("ui.instance-tree.context");
          if (contextService) {
            editorContextService.value = contextService;
            console.log("[App] EditorContext service loaded");
          }
        }
        if (!workspaceComponentsService.value) {
          const wc = tsm.getService("ui.workspace.components");
          if (wc) {
            workspaceComponentsService.value = wc;
          }
        }
        if (!workspaceComposablesService.value) {
          const wcs = tsm.getService("ui.workspace.composables");
          if (wcs) {
            workspaceComposablesService.value = wcs;
          }
        }
        if (!initialSetupDone && layoutStateService.value) {
          initialSetupDone = true;
          const layout = layoutStateService.value.useLayoutState();
          baueArbeitsflaeche(layout);
          zeigeWorkspaceVorschau(layout);
          waehleNavigator(layout, "explorer");
        }
        const allServicesReady = GeneLayout.value && layoutStateService.value && initialSetupDone && modelBrowserComponents.value && instanceTreeComponents.value && propertiesPanelComponents.value && modelBrowserComposables.value;
        if (allServicesReady) {
          console.log("All services loaded, stopping polling");
          clearInterval(interval);
        }
      }, 100);
      setTimeout(() => clearInterval(interval), 1e4);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(
        Fragment,
        null,
        [
          unref(GeneLayout) ? (openBlock(), createBlock(
            resolveDynamicComponent(unref(GeneLayout)),
            {
              key: 0,
              onPerspectiveChange: handlePerspectiveChange
            },
            {
              "welcome-actions": withCtx(() => [..._cache[28] || (_cache[28] = [
                createElementVNode(
                  "p",
                  { class: "welcome-hint" },
                  " Open a folder to browse for workspace files. ",
                  -1
                  /* CACHED */
                )
              ])]),
              _: 1
              /* STABLE */
            },
            32
            /* NEED_HYDRATION */
          )) : (openBlock(), createElementBlock(
            Fragment,
            { key: 1 },
            [
              createCommentVNode(" Fallback layout when ui-layout not loaded "),
              _cache[29] || (_cache[29] = createElementVNode(
                "div",
                { class: "fallback-layout" },
                [
                  createElementVNode("div", { class: "loading-message" }, [
                    createElementVNode("i", { class: "pi pi-spin pi-spinner" }),
                    createElementVNode("span", null, "Loading layout...")
                  ])
                ],
                -1
                /* CACHED */
              ))
            ],
            2112
            /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
          )),
          createCommentVNode(" Search Dialog "),
          unref(referenceSearchCandidates) || unref(searchResource) || vordereInstanzResource() ? (openBlock(), createBlock(unref(SearchDialog), {
            key: 2,
            visible: unref(showSearchDialog),
            resource: unref(searchResource) || vordereInstanzResource(),
            candidates: unref(referenceSearchCandidates) || void 0,
            referenceOptions: unref(referenceSearchFeature) ? {
              sourceObject: unref(referenceSearchSourceObject),
              reference: unref(referenceSearchFeature),
              oclConstraint: unref(referenceSearchOclConstraint)
            } : void 0,
            problemsService: unref(problemsService),
            onClose: _cache[0] || (_cache[0] = ($event) => {
              showSearchDialog.value = false;
              referenceSearchCallback.value = null;
              referenceSearchFeature.value = null;
              referenceSearchSourceObject.value = null;
              referenceSearchOclConstraint.value = null;
              searchResource.value = null;
              referenceSearchCandidates.value = null;
            }),
            onSelect: handleSearchNavigate,
            onNavigate: handleSearchNavigate
          }, null, 8, ["visible", "resource", "candidates", "referenceOptions", "problemsService"])) : createCommentVNode("v-if", true),
          createCommentVNode(" Add Repository Dialog "),
          createVNode(unref(Dialog), {
            visible: unref(showAddRepoDialog),
            "onUpdate:visible": _cache[4] || (_cache[4] = ($event) => isRef(showAddRepoDialog) ? showAddRepoDialog.value = $event : null),
            header: "Add Repository",
            modal: true,
            style: { width: "400px" }
          }, {
            footer: withCtx(() => [
              createVNode(unref(Button), {
                label: "Cancel",
                severity: "secondary",
                onClick: _cache[3] || (_cache[3] = ($event) => showAddRepoDialog.value = false)
              }),
              createVNode(unref(Button), {
                label: "Add",
                onClick: handleAddRepository
              })
            ]),
            default: withCtx(() => [
              createElementVNode("div", _hoisted_1, [
                createElementVNode("div", _hoisted_2, [
                  _cache[30] || (_cache[30] = createElementVNode(
                    "label",
                    { for: "repoName" },
                    "Name",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    id: "repoName",
                    modelValue: unref(repoName),
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(repoName) ? repoName.value = $event : null),
                    placeholder: "Repository name",
                    class: "w-full"
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_3, [
                  _cache[31] || (_cache[31] = createElementVNode(
                    "label",
                    { for: "repoType" },
                    "Type",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(Dropdown), {
                    id: "repoType",
                    modelValue: unref(repoType),
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => isRef(repoType) ? repoType.value = $event : null),
                    options: repoTypes,
                    optionLabel: "label",
                    optionValue: "value",
                    class: "w-full"
                  }, null, 8, ["modelValue"])
                ])
              ])
            ]),
            _: 1
            /* STABLE */
          }, 8, ["visible"]),
          createCommentVNode(" Atlas Upload Dialog "),
          unref(atlasBrowserComponents)?.AtlasUploadDialog ? (openBlock(), createBlock(resolveDynamicComponent(unref(atlasBrowserComponents).AtlasUploadDialog), {
            key: 3,
            visible: unref(showAtlasUploadDialog),
            "onUpdate:visible": _cache[5] || (_cache[5] = ($event) => isRef(showAtlasUploadDialog) ? showAtlasUploadDialog.value = $event : null),
            content: unref(atlasUploadContent),
            filename: unref(atlasUploadFilename),
            kind: unref(atlasUploadKind)
          }, null, 40, ["visible", "content", "filename", "kind"])) : createCommentVNode("v-if", true),
          createCommentVNode(" Command Palette "),
          unref(commandRegistryRef) && unref(commandPaletteComponent) ? (openBlock(), createBlock(resolveDynamicComponent(unref(commandPaletteComponent)), {
            key: 4,
            ref_key: "commandPaletteRef",
            ref: commandPaletteRef,
            commandRegistry: unref(commandRegistryRef),
            contextProvider: getCommandContext
          }, null, 8, ["commandRegistry"])) : createCommentVNode("v-if", true),
          createCommentVNode(" Action Approval Dialog (ProposedActions from server) "),
          unref(tsm).getService("gene.action.components")?.ActionApprovalDialog ? (openBlock(), createBlock(resolveDynamicComponent(unref(tsm).getService("gene.action.components").ActionApprovalDialog), {
            key: 5,
            ref_key: "approvalDialogRef",
            ref: approvalDialogRef,
            resultStatus: unref(approvalDialogProps).resultStatus,
            resultMessage: unref(approvalDialogProps).resultMessage,
            actions: unref(approvalDialogProps).actions
          }, null, 8, ["resultStatus", "resultMessage", "actions"])) : createCommentVNode("v-if", true),
          createCommentVNode(" XMI Import Dialog (UC-ACT-006) "),
          unref(xmiImportDialogComponent) ? (openBlock(), createBlock(resolveDynamicComponent(unref(xmiImportDialogComponent)), {
            key: 6,
            ref_key: "xmiImportDialogRef",
            ref: xmiImportDialogRef,
            xmiContent: unref(xmiImportProps).xmiContent,
            name: unref(xmiImportProps).name
          }, null, 8, ["xmiContent", "name"])) : createCommentVNode("v-if", true),
          createCommentVNode(" Another workspace while one is open: it is closed first "),
          createVNode(unref(Dialog), {
            visible: unref(switchWorkspaceVisible),
            "onUpdate:visible": _cache[8] || (_cache[8] = ($event) => isRef(switchWorkspaceVisible) ? switchWorkspaceVisible.value = $event : null),
            header: "Workspace wechseln",
            modal: true,
            closable: false,
            style: { width: "460px" },
            "data-testid": "gene.SwitchWorkspaceDialog"
          }, {
            footer: withCtx(() => [
              createVNode(unref(Button), {
                label: "Abbrechen",
                severity: "secondary",
                text: "",
                onClick: _cache[6] || (_cache[6] = ($event) => resolveSwitchWorkspace(false))
              }),
              createVNode(unref(Button), {
                label: "Schließen und öffnen",
                icon: "pi pi-sign-out",
                "data-testid": "gene.SwitchWorkspaceDialog.Confirm",
                onClick: _cache[7] || (_cache[7] = ($event) => resolveSwitchWorkspace(true))
              })
            ]),
            default: withCtx(() => [
              createElementVNode("div", _hoisted_4, [
                _cache[36] || (_cache[36] = createElementVNode(
                  "i",
                  { class: "pi pi-info-circle save-confirm-icon" },
                  null,
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_5, [
                  createElementVNode("p", _hoisted_6, [
                    _cache[32] || (_cache[32] = createTextVNode(
                      " Der Workspace ",
                      -1
                      /* CACHED */
                    )),
                    createElementVNode(
                      "strong",
                      null,
                      toDisplayString(workspaceDisplayName()),
                      1
                      /* TEXT */
                    ),
                    _cache[33] || (_cache[33] = createTextVNode(
                      " ist geöffnet. ",
                      -1
                      /* CACHED */
                    ))
                  ]),
                  createElementVNode("p", _hoisted_7, [
                    _cache[34] || (_cache[34] = createTextVNode(
                      " Er wird geschlossen, bevor ",
                      -1
                      /* CACHED */
                    )),
                    createElementVNode(
                      "strong",
                      null,
                      toDisplayString(unref(switchWorkspaceNext)),
                      1
                      /* TEXT */
                    ),
                    _cache[35] || (_cache[35] = createTextVNode(
                      " geöffnet wird. ",
                      -1
                      /* CACHED */
                    ))
                  ])
                ])
              ])
            ]),
            _: 1
            /* STABLE */
          }, 8, ["visible"]),
          createCommentVNode(" K5: a tab with unsaved changes another open file refers to "),
          createVNode(unref(Dialog), {
            visible: unref(closeTabVisible),
            "onUpdate:visible": _cache[12] || (_cache[12] = ($event) => isRef(closeTabVisible) ? closeTabVisible.value = $event : null),
            header: "Ungespeicherte Änderungen",
            modal: true,
            closable: false,
            style: { width: "480px" },
            "data-testid": "gene.CloseTabDialog"
          }, {
            footer: withCtx(() => [
              createVNode(unref(Button), {
                label: "Abbrechen",
                severity: "secondary",
                text: "",
                "data-testid": "gene.CloseTabDialog.Cancel",
                onClick: _cache[9] || (_cache[9] = ($event) => resolveCloseTab("cancel"))
              }),
              createVNode(unref(Button), {
                label: "Verwerfen",
                severity: "danger",
                text: "",
                "data-testid": "gene.CloseTabDialog.Discard",
                onClick: _cache[10] || (_cache[10] = ($event) => resolveCloseTab("discard"))
              }),
              createVNode(unref(Button), {
                label: "Speichern",
                icon: "pi pi-save",
                "data-testid": "gene.CloseTabDialog.Save",
                onClick: _cache[11] || (_cache[11] = ($event) => resolveCloseTab("save"))
              })
            ]),
            default: withCtx(() => [
              createElementVNode("div", _hoisted_8, [
                _cache[39] || (_cache[39] = createElementVNode(
                  "i",
                  { class: "pi pi-exclamation-triangle save-confirm-icon" },
                  null,
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_9, [
                  _cache[37] || (_cache[37] = createElementVNode(
                    "p",
                    { class: "save-confirm-lead" },
                    "Andere offene Dateien verweisen auf ungespeicherte Änderungen:",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode("ul", _hoisted_10, [
                    (openBlock(true), createElementBlock(
                      Fragment,
                      null,
                      renderList(unref(closeTabFiles), (file) => {
                        return openBlock(), createElementBlock(
                          "li",
                          { key: file },
                          toDisplayString(file),
                          1
                          /* TEXT */
                        );
                      }),
                      128
                      /* KEYED_FRAGMENT */
                    ))
                  ]),
                  _cache[38] || (_cache[38] = createElementVNode(
                    "p",
                    { class: "save-confirm-hint" },
                    "Ohne Speichern gehen die Änderungen verloren.",
                    -1
                    /* CACHED */
                  ))
                ])
              ])
            ]),
            _: 1
            /* STABLE */
          }, 8, ["visible"]),
          createCommentVNode(" Unsaved workspace changes before another workspace opens "),
          createVNode(unref(Dialog), {
            visible: unref(leaveWorkspaceVisible),
            "onUpdate:visible": _cache[16] || (_cache[16] = ($event) => isRef(leaveWorkspaceVisible) ? leaveWorkspaceVisible.value = $event : null),
            header: "Ungespeicherte Änderungen",
            modal: true,
            closable: false,
            style: { width: "460px" },
            "data-testid": "gene.LeaveWorkspaceDialog"
          }, {
            footer: withCtx(() => [
              createVNode(unref(Button), {
                label: "Abbrechen",
                severity: "secondary",
                text: "",
                onClick: _cache[13] || (_cache[13] = ($event) => resolveLeaveWorkspace("cancel"))
              }),
              createVNode(unref(Button), {
                label: "Verwerfen",
                severity: "danger",
                outlined: "",
                icon: "pi pi-trash",
                onClick: _cache[14] || (_cache[14] = ($event) => resolveLeaveWorkspace("discard"))
              }),
              createVNode(unref(Button), {
                label: "Speichern",
                icon: "pi pi-save",
                onClick: _cache[15] || (_cache[15] = ($event) => resolveLeaveWorkspace("save"))
              })
            ]),
            default: withCtx(() => [
              createElementVNode("div", _hoisted_11, [
                _cache[44] || (_cache[44] = createElementVNode(
                  "i",
                  { class: "pi pi-exclamation-triangle save-confirm-icon" },
                  null,
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_12, [
                  createElementVNode("p", _hoisted_13, [
                    _cache[40] || (_cache[40] = createTextVNode(
                      " Im Workspace ",
                      -1
                      /* CACHED */
                    )),
                    createElementVNode(
                      "strong",
                      null,
                      toDisplayString(unref(leaveWorkspaceName)),
                      1
                      /* TEXT */
                    ),
                    _cache[41] || (_cache[41] = createTextVNode(
                      " gibt es ungespeicherte Änderungen. ",
                      -1
                      /* CACHED */
                    ))
                  ]),
                  unref(leaveWorkspaceFiles).length ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 0 },
                    [
                      _cache[42] || (_cache[42] = createElementVNode(
                        "p",
                        { class: "save-confirm-hint" },
                        "Diese Dateien werden beim Wechsel geschlossen, ihre Änderungen gehen verloren:",
                        -1
                        /* CACHED */
                      )),
                      createElementVNode("ul", _hoisted_14, [
                        (openBlock(true), createElementBlock(
                          Fragment,
                          null,
                          renderList(unref(leaveWorkspaceFiles), (file) => {
                            return openBlock(), createElementBlock(
                              "li",
                              { key: file },
                              toDisplayString(file),
                              1
                              /* TEXT */
                            );
                          }),
                          128
                          /* KEYED_FRAGMENT */
                        ))
                      ]),
                      _cache[43] || (_cache[43] = createElementVNode(
                        "p",
                        { class: "save-confirm-hint" },
                        '„Speichern" sichert nur den Workspace. Dateien vorher speichern oder abbrechen.',
                        -1
                        /* CACHED */
                      ))
                    ],
                    64
                    /* STABLE_FRAGMENT */
                  )) : (openBlock(), createElementBlock("p", _hoisted_15, "Vor dem Wechsel speichern?"))
                ])
              ])
            ]),
            _: 1
            /* STABLE */
          }, 8, ["visible"]),
          createCommentVNode(" A file opened that the workspace does not list yet "),
          createVNode(unref(Dialog), {
            visible: unref(addToWorkspaceVisible),
            "onUpdate:visible": _cache[19] || (_cache[19] = ($event) => isRef(addToWorkspaceVisible) ? addToWorkspaceVisible.value = $event : null),
            header: "In den Workspace aufnehmen?",
            modal: true,
            closable: false,
            style: { width: "440px" },
            "data-testid": "app.AddToWorkspace"
          }, {
            footer: withCtx(() => [
              createVNode(unref(Button), {
                label: "Nein",
                severity: "secondary",
                text: "",
                "data-testid": "app.AddToWorkspace.No",
                onClick: _cache[17] || (_cache[17] = ($event) => resolveAddToWorkspace(false))
              }),
              createVNode(unref(Button), {
                label: "Aufnehmen",
                icon: "pi pi-plus",
                "data-testid": "app.AddToWorkspace.Yes",
                onClick: _cache[18] || (_cache[18] = ($event) => resolveAddToWorkspace(true))
              })
            ]),
            default: withCtx(() => [
              createElementVNode("p", null, [
                createElementVNode(
                  "strong",
                  null,
                  toDisplayString(unref(addToWorkspaceName)),
                  1
                  /* TEXT */
                ),
                _cache[45] || (_cache[45] = createTextVNode(
                  " gehört noch nicht zum Workspace ",
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "strong",
                  null,
                  toDisplayString(workspaceDisplayName()),
                  1
                  /* TEXT */
                ),
                _cache[46] || (_cache[46] = createTextVNode(
                  ". Soll die Datei aufgenommen werden? ",
                  -1
                  /* CACHED */
                ))
              ])
            ]),
            _: 1
            /* STABLE */
          }, 8, ["visible"]),
          createCommentVNode(" Save-validation confirm dialog (Metamodeler) "),
          createVNode(unref(Dialog), {
            visible: unref(saveConfirmVisible),
            "onUpdate:visible": _cache[22] || (_cache[22] = ($event) => isRef(saveConfirmVisible) ? saveConfirmVisible.value = $event : null),
            header: "Validierungsfehler",
            modal: true,
            closable: false,
            style: { width: "440px" }
          }, {
            footer: withCtx(() => [
              createVNode(unref(Button), {
                label: "Abbrechen",
                severity: "secondary",
                icon: "pi pi-times",
                onClick: _cache[20] || (_cache[20] = ($event) => resolveSaveConfirm(false))
              }),
              createVNode(unref(Button), {
                label: "Trotzdem speichern",
                severity: "warning",
                icon: "pi pi-save",
                onClick: _cache[21] || (_cache[21] = ($event) => resolveSaveConfirm(true))
              })
            ]),
            default: withCtx(() => [
              createElementVNode("div", _hoisted_16, [
                _cache[50] || (_cache[50] = createElementVNode(
                  "i",
                  { class: "pi pi-exclamation-triangle save-confirm-icon" },
                  null,
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_17, [
                  createElementVNode("p", _hoisted_18, [
                    _cache[47] || (_cache[47] = createTextVNode(
                      " Das Metamodell hat ",
                      -1
                      /* CACHED */
                    )),
                    createElementVNode(
                      "strong",
                      null,
                      toDisplayString(unref(saveConfirmInfo).errorCount) + " Validierungsfehler",
                      1
                      /* TEXT */
                    ),
                    unref(saveConfirmInfo).totalCount > unref(saveConfirmInfo).errorCount ? (openBlock(), createElementBlock(
                      Fragment,
                      { key: 0 },
                      [
                        createTextVNode(
                          " und " + toDisplayString(unref(saveConfirmInfo).totalCount - unref(saveConfirmInfo).errorCount) + " weitere " + toDisplayString(unref(saveConfirmInfo).totalCount - unref(saveConfirmInfo).errorCount === 1 ? "Warnung" : "Probleme"),
                          1
                          /* TEXT */
                        )
                      ],
                      64
                      /* STABLE_FRAGMENT */
                    )) : createCommentVNode("v-if", true),
                    _cache[48] || (_cache[48] = createTextVNode(
                      ". ",
                      -1
                      /* CACHED */
                    ))
                  ]),
                  _cache[49] || (_cache[49] = createElementVNode(
                    "p",
                    { class: "save-confirm-hint" },
                    "Details findest du im Problems-Panel. Trotzdem speichern?",
                    -1
                    /* CACHED */
                  ))
                ])
              ])
            ]),
            _: 1
            /* STABLE */
          }, 8, ["visible"]),
          createCommentVNode(" Legacy .ecore repair prompt: shown when a metamodel fails to load due to\n       absolute self-nsURI hrefs (old serialization). Offers repair & reload. "),
          createVNode(unref(Dialog), {
            visible: unref(repairPromptVisible),
            "onUpdate:visible": _cache[25] || (_cache[25] = ($event) => isRef(repairPromptVisible) ? repairPromptVisible.value = $event : null),
            header: "Metamodell konnte nicht geladen werden",
            modal: true,
            closable: false,
            style: { width: "460px" }
          }, {
            footer: withCtx(() => [
              createVNode(unref(Button), {
                label: "Abbrechen",
                severity: "secondary",
                icon: "pi pi-times",
                onClick: _cache[23] || (_cache[23] = ($event) => resolveRepairPrompt(false))
              }),
              createVNode(unref(Button), {
                label: "Reparieren & neu laden",
                severity: "primary",
                icon: "pi pi-wrench",
                onClick: _cache[24] || (_cache[24] = ($event) => resolveRepairPrompt(true))
              })
            ]),
            default: withCtx(() => [
              createElementVNode("div", _hoisted_19, [
                _cache[53] || (_cache[53] = createElementVNode(
                  "i",
                  { class: "pi pi-wrench save-confirm-icon" },
                  null,
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_20, [
                  createElementVNode("p", _hoisted_21, [
                    createElementVNode(
                      "strong",
                      null,
                      toDisplayString(unref(repairPromptName)),
                      1
                      /* TEXT */
                    ),
                    _cache[51] || (_cache[51] = createTextVNode(
                      " verwendet ein veraltetes Referenzformat (absolute nsURI-Verweise) und lässt sich so nicht laden. ",
                      -1
                      /* CACHED */
                    ))
                  ]),
                  _cache[52] || (_cache[52] = createElementVNode(
                    "p",
                    { class: "save-confirm-hint" },
                    [
                      createTextVNode(" Es kann automatisch repariert werden (interne "),
                      createElementVNode("code", null, "#//"),
                      createTextVNode("-Verweise) und neu geladen werden. Speichere danach, um die reparierte Datei zu sichern. ")
                    ],
                    -1
                    /* CACHED */
                  ))
                ])
              ])
            ]),
            _: 1
            /* STABLE */
          }, 8, ["visible"]),
          createCommentVNode(" Generic metamodel load error (no automatic repair applicable) "),
          createVNode(unref(Dialog), {
            visible: unref(metamodelLoadErrorVisible),
            "onUpdate:visible": _cache[27] || (_cache[27] = ($event) => isRef(metamodelLoadErrorVisible) ? metamodelLoadErrorVisible.value = $event : null),
            header: "Metamodell konnte nicht geladen werden",
            modal: true,
            style: { width: "460px" }
          }, {
            footer: withCtx(() => [
              createVNode(unref(Button), {
                label: "Schließen",
                severity: "secondary",
                icon: "pi pi-times",
                onClick: _cache[26] || (_cache[26] = ($event) => metamodelLoadErrorVisible.value = false)
              })
            ]),
            default: withCtx(() => [
              createElementVNode("div", _hoisted_22, [
                _cache[54] || (_cache[54] = createElementVNode(
                  "i",
                  { class: "pi pi-times-circle save-confirm-icon" },
                  null,
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_23, [
                  createElementVNode("p", _hoisted_24, [
                    createElementVNode(
                      "strong",
                      null,
                      toDisplayString(unref(metamodelLoadError).name),
                      1
                      /* TEXT */
                    )
                  ]),
                  createElementVNode(
                    "p",
                    _hoisted_25,
                    toDisplayString(unref(metamodelLoadError).message),
                    1
                    /* TEXT */
                  )
                ])
              ])
            ]),
            _: 1
            /* STABLE */
          }, 8, ["visible"]),
          createCommentVNode(" Central Loading Overlay with Blur "),
          unref(isLoading) ? (openBlock(), createElementBlock("div", _hoisted_26, [
            createElementVNode("div", _hoisted_27, [
              _cache[55] || (_cache[55] = createElementVNode(
                "span",
                {
                  class: "loading-ring",
                  "aria-hidden": "true"
                },
                null,
                -1
                /* CACHED */
              )),
              createElementVNode("div", _hoisted_28, [
                createElementVNode(
                  "span",
                  _hoisted_29,
                  toDisplayString(unref(loadingText).title),
                  1
                  /* TEXT */
                ),
                unref(loadingText).name ? (openBlock(), createElementBlock("span", {
                  key: 0,
                  class: "loading-name",
                  title: unref(loadingText).name
                }, toDisplayString(unref(loadingText).name), 9, _hoisted_30)) : createCommentVNode("v-if", true)
              ])
            ])
          ])) : createCommentVNode("v-if", true)
        ],
        64
        /* STABLE_FRAGMENT */
      );
    };
  }
});

const router = createRouter({
  history: createWebHistory("./"),
  routes: []
});

const appCommandsEcore = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ecore:EPackage xmi:version=\"2.0\" xmlns:xmi=\"http://www.omg.org/XMI\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:ecore=\"http://www.eclipse.org/emf/2002/Ecore\" name=\"appcommands\" nsURI=\"http://gene/commands/app/1.0.0\"\n    nsPrefix=\"appcommands\">\n\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"AppCommands\"\n      eSuperTypes=\"command-model.ecore#//CommandInterface\">\n\n    <eOperations name=\"openCommandPalette\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"app.openCommandPalette\"/>\n        <details key=\"label\" value=\"Command Palette\"/>\n        <details key=\"category\" value=\"VIEW\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"keybinding\" value=\"Ctrl+Shift+P\"/>\n        <details key=\"icon\" value=\"pi pi-search\"/>\n      </eAnnotations>\n    </eOperations>\n\n    <eOperations name=\"toggleFullscreen\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"app.toggleFullscreen\"/>\n        <details key=\"label\" value=\"Toggle Fullscreen\"/>\n        <details key=\"category\" value=\"VIEW\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"keybinding\" value=\"F11\"/>\n        <details key=\"icon\" value=\"pi pi-window-maximize\"/>\n      </eAnnotations>\n    </eOperations>\n\n  </eClassifiers>\n</ecore:EPackage>\n";

var __defProp$a = Object.defineProperty;
var __getOwnPropDesc$t = Object.getOwnPropertyDescriptor;
var __decorateClass$t = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$t(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$a(target, key, result);
  return result;
};
const METAMODELER = serviceId("ui.metamodeler.composables");
let MetamodelView = class {
  id = "metamodel";
  name = "Metamodell-Editor";
  icon = "pi pi-sitemap";
  extensions = [".ecore"];
  priority = 10;
  replacesPerspective = "metamodeler";
  setPlugin() {
  }
  unsetPlugin() {
  }
  open(file, content) {
    return getWorkspaceActions()?.openMetamodelInEditor(file, content);
  }
};
__decorateClass$t([
  bind(METAMODELER)
], MetamodelView.prototype, "setPlugin", 1);
__decorateClass$t([
  unbind(METAMODELER)
], MetamodelView.prototype, "unsetPlugin", 1);
MetamodelView = __decorateClass$t([
  component({ service: [EDITOR_ART] })
], MetamodelView);

var __defProp$9 = Object.defineProperty;
var __getOwnPropDesc$s = Object.getOwnPropertyDescriptor;
var __decorateClass$s = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$s(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$9(target, key, result);
  return result;
};
const INSTANCE_TREE = serviceId("ui.instance-tree.components");
let InstanceView = class {
  id = "instance";
  name = "Instanz-Editor";
  icon = "pi pi-database";
  extensions = [".xmi", ".xml"];
  priority = 10;
  replacesPerspective = "model-editor";
  setPlugin() {
  }
  unsetPlugin() {
  }
  /*
   * Every file gets a tab of its own, so there is nothing to ask: the file
   * opens standalone, with what it references. Merging into the tab in front
   * stays available from the explorer's "Add Instances to Workspace".
   */
  open(file, content) {
    return getWorkspaceActions()?.loadInstances(file, content, "STANDALONE");
  }
};
__decorateClass$s([
  bind(INSTANCE_TREE)
], InstanceView.prototype, "setPlugin", 1);
__decorateClass$s([
  unbind(INSTANCE_TREE)
], InstanceView.prototype, "unsetPlugin", 1);
InstanceView = __decorateClass$s([
  component({ service: [EDITOR_ART] })
], InstanceView);

var __defProp$8 = Object.defineProperty;
var __getOwnPropDesc$r = Object.getOwnPropertyDescriptor;
var __decorateClass$r = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$r(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$8(target, key, result);
  return result;
};
const EORM_OPEN = serviceId("ui.eorm-wizard.open");
let EormView = class {
  id = "eorm";
  name = "eorm-Mapping";
  icon = "pi pi-table";
  extensions = [];
  nsURIs = ["https://eclipse.org/fennec/persistence/eorm/1.0.0"];
  replacesPerspective = "eorm-mapping";
  opener;
  setOpener(opener) {
    this.opener = opener;
  }
  unsetOpener() {
    this.opener = void 0;
  }
  open() {
    this.opener?.();
  }
};
__decorateClass$r([
  bind(EORM_OPEN)
], EormView.prototype, "setOpener", 1);
__decorateClass$r([
  unbind(EORM_OPEN)
], EormView.prototype, "unsetOpener", 1);
EormView = __decorateClass$r([
  component({ service: [EDITOR_ART] })
], EormView);

var __defProp$7 = Object.defineProperty;
var __getOwnPropDesc$q = Object.getOwnPropertyDescriptor;
var __decorateClass$q = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$q(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$7(target, key, result);
  return result;
};
const SENSINACT_OPEN = serviceId("ui.sensinact-wizard.open");
let SensinactMappingView = class {
  id = "sensinact-mapping";
  name = "SensiNact-Mapping";
  icon = "pi pi-share-alt";
  extensions = [];
  nsURIs = ["https://fennec.eclipse.org/event.atlas/mapping/1.0"];
  replacesPerspective = "sensinact-mapping";
  opener;
  setOpener(opener) {
    this.opener = opener;
  }
  unsetOpener() {
    this.opener = void 0;
  }
  open(file, content) {
    this.opener?.(file, content);
  }
};
__decorateClass$q([
  bind(SENSINACT_OPEN)
], SensinactMappingView.prototype, "setOpener", 1);
__decorateClass$q([
  unbind(SENSINACT_OPEN)
], SensinactMappingView.prototype, "unsetOpener", 1);
SensinactMappingView = __decorateClass$q([
  component({ service: [EDITOR_ART] })
], SensinactMappingView);

var __defProp$6 = Object.defineProperty;
var __getOwnPropDesc$p = Object.getOwnPropertyDescriptor;
var __decorateClass$p = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$p(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$6(target, key, result);
  return result;
};
const TRANSFORMATION = serviceId("ui.transformation.components");
let TransformationView = class {
  id = "transformation";
  name = "Transformation";
  icon = "pi pi-arrows-h";
  extensions = [".qvtr", ".qvto"];
  replacesPerspective = "transformation";
  setPlugin() {
  }
  unsetPlugin() {
  }
  open(file, content) {
    return getWorkspaceActions()?.loadTransformation(file, content);
  }
};
__decorateClass$p([
  bind(TRANSFORMATION)
], TransformationView.prototype, "setPlugin", 1);
__decorateClass$p([
  unbind(TRANSFORMATION)
], TransformationView.prototype, "unsetPlugin", 1);
TransformationView = __decorateClass$p([
  component({ service: [EDITOR_ART] })
], TransformationView);

var __defProp$5 = Object.defineProperty;
var __getOwnPropDesc$o = Object.getOwnPropertyDescriptor;
var __decorateClass$o = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$o(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$5(target, key, result);
  return result;
};
const COCL_EDITOR = serviceId("ui.cocl-editor.components");
let ConstraintsView = class {
  id = "cocl";
  name = "Constraints";
  icon = "pi pi-check-square";
  extensions = [".c-ocl", ".cocl"];
  replacesPerspective = "cocl-editor";
  setPlugin() {
  }
  unsetPlugin() {
  }
  open(file, content) {
    return getWorkspaceActions()?.loadCoclFile(file, content);
  }
};
__decorateClass$o([
  bind(COCL_EDITOR)
], ConstraintsView.prototype, "setPlugin", 1);
__decorateClass$o([
  unbind(COCL_EDITOR)
], ConstraintsView.prototype, "unsetPlugin", 1);
ConstraintsView = __decorateClass$o([
  component({ service: [EDITOR_ART] })
], ConstraintsView);

var __defProp$4 = Object.defineProperty;
var __getOwnPropDesc$n = Object.getOwnPropertyDescriptor;
var __decorateClass$n = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$n(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$4(target, key, result);
  return result;
};
const DATAGEN_LOADER = serviceId("gene.datagen.loader");
let DataGeneratorView = class {
  id = "datagen";
  name = "Daten erzeugen";
  icon = "pi pi-bolt";
  extensions = [".datagen"];
  replacesPerspective = "data-generator";
  loader;
  setLoader(loader) {
    this.loader = loader;
  }
  unsetLoader() {
    this.loader = void 0;
  }
  open(file, content) {
    this.loader?.load(content, file.path);
  }
};
__decorateClass$n([
  bind(DATAGEN_LOADER)
], DataGeneratorView.prototype, "setLoader", 1);
__decorateClass$n([
  unbind(DATAGEN_LOADER)
], DataGeneratorView.prototype, "unsetLoader", 1);
DataGeneratorView = __decorateClass$n([
  component({ service: [EDITOR_ART] })
], DataGeneratorView);

var __defProp$3 = Object.defineProperty;
var __getOwnPropDesc$m = Object.getOwnPropertyDescriptor;
var __decorateClass$m = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$m(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$3(target, key, result);
  return result;
};
const DMN_EDITOR = serviceId("ui.dmn-editor.components");
let DmnView = class {
  id = "dmn";
  name = "DMN-Entscheidungstabelle";
  icon = "pi pi-table";
  extensions = [".dmn"];
  replacesPerspective = "dmn-editor";
  setPlugin() {
  }
  unsetPlugin() {
  }
  open(file, content) {
    return getWorkspaceActions()?.loadDmnFile(file, content);
  }
};
__decorateClass$m([
  bind(DMN_EDITOR)
], DmnView.prototype, "setPlugin", 1);
__decorateClass$m([
  unbind(DMN_EDITOR)
], DmnView.prototype, "unsetPlugin", 1);
DmnView = __decorateClass$m([
  component({ service: [EDITOR_ART] })
], DmnView);

var __defProp$2 = Object.defineProperty;
var __getOwnPropDesc$l = Object.getOwnPropertyDescriptor;
var __decorateClass$l = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$l(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$2(target, key, result);
  return result;
};
const XML_EDITOR = serviceId("ui.xml-editor.components");
let XmlView = class {
  id = "xml";
  name = "XML-Editor";
  icon = "pi pi-code";
  extensions = [".xmi", ".ecore", ".xml", ".wsp", ".cws", ".workspace"];
  priority = -10;
  replacesPerspective = "xml-editor";
  setPlugin() {
  }
  unsetPlugin() {
  }
  open(file, content) {
    return getWorkspaceActions()?.openXmlFile(file, content);
  }
};
__decorateClass$l([
  bind(XML_EDITOR)
], XmlView.prototype, "setPlugin", 1);
__decorateClass$l([
  unbind(XML_EDITOR)
], XmlView.prototype, "unsetPlugin", 1);
XmlView = __decorateClass$l([
  component({ service: [EDITOR_ART] })
], XmlView);

var __getOwnPropDesc$k = Object.getOwnPropertyDescriptor;
var __decorateClass$k = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$k(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let CwmView = class {
  id = "cwm";
  name = "CWM-Dokumentation";
  icon = "pi pi-book";
  extensions = [".xmi", ".xml"];
  priority = -5;
  workspaceKind = "cwm";
  replacesPerspective = "cwm-editor";
  open(file, content) {
    return getWorkspaceActions()?.openCwmEditor(file, content);
  }
};
CwmView = __decorateClass$k([
  component({ service: [EDITOR_ART] })
], CwmView);

var __getOwnPropDesc$j = Object.getOwnPropertyDescriptor;
var __decorateClass$j = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$j(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let CwmModelingView = class {
  id = "cwm-modeling";
  name = "CWM-Modellierung";
  icon = "pi pi-objects-column";
  extensions = [".xmi", ".xml"];
  priority = -6;
  workspaceKind = "cwm";
  replacesPerspective = "cwm-modeling";
  open(file, content) {
    return getWorkspaceActions()?.openCwmModelingEditor?.(file, content);
  }
};
CwmModelingView = __decorateClass$j([
  component({ service: [EDITOR_ART] })
], CwmModelingView);

var __getOwnPropDesc$i = Object.getOwnPropertyDescriptor;
var __decorateClass$i = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$i(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let CwmModelView = class {
  id = "cwm-model";
  name = "CWM-Modell";
  icon = "pi pi-sitemap";
  extensions = [".xmi", ".xml"];
  priority = -4;
  workspaceKind = "cwm";
  replacesPerspective = "cwm-model";
  open(file, content) {
    return getWorkspaceActions()?.openCwmModelEditor?.(file, content);
  }
};
CwmModelView = __decorateClass$i([
  component({ service: [EDITOR_ART] })
], CwmModelView);

var __getOwnPropDesc$h = Object.getOwnPropertyDescriptor;
var __decorateClass$h = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$h(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let CwmPartiesView = class {
  id = "cwm-parties";
  name = "CWM-Verantwortliche";
  icon = "pi pi-users";
  extensions = [".xmi", ".xml"];
  priority = -8;
  workspaceKind = "cwm";
  replacesPerspective = "cwm-editor";
  open(file, content) {
    return getWorkspaceActions()?.openCwmAspectEditor?.("parties", file, content);
  }
};
CwmPartiesView = __decorateClass$h([
  component({ service: [EDITOR_ART] })
], CwmPartiesView);

var __getOwnPropDesc$g = Object.getOwnPropertyDescriptor;
var __decorateClass$g = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$g(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let CwmTaxonomyView = class {
  id = "cwm-taxonomy";
  name = "CWM-Taxonomie";
  icon = "pi pi-tags";
  extensions = [".xmi", ".xml"];
  priority = -9;
  workspaceKind = "cwm";
  replacesPerspective = "cwm-editor";
  open(file, content) {
    return getWorkspaceActions()?.openCwmAspectEditor?.("taxonomy", file, content);
  }
};
CwmTaxonomyView = __decorateClass$g([
  component({ service: [EDITOR_ART] })
], CwmTaxonomyView);

var __getOwnPropDesc$f = Object.getOwnPropertyDescriptor;
var __decorateClass$f = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$f(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let CwmClassesView = class {
  id = "cwm-classes";
  name = "CWM-Klassen";
  icon = "pi pi-objects-column";
  extensions = [".xmi", ".xml"];
  priority = -9;
  workspaceKind = "cwm";
  replacesPerspective = "cwm-editor";
  open(file, content) {
    return getWorkspaceActions()?.openCwmAspectEditor?.("classes", file, content);
  }
};
CwmClassesView = __decorateClass$f([
  component({ service: [EDITOR_ART] })
], CwmClassesView);

var __getOwnPropDesc$e = Object.getOwnPropertyDescriptor;
var __decorateClass$e = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$e(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let CwmDataView = class {
  id = "cwm-data";
  name = "CWM-Datenbanken";
  icon = "pi pi-database";
  extensions = [".xmi", ".xml"];
  priority = -9;
  workspaceKind = "cwm";
  replacesPerspective = "cwm-editor";
  open(file, content) {
    return getWorkspaceActions()?.openCwmAspectEditor?.("data", file, content);
  }
};
CwmDataView = __decorateClass$e([
  component({ service: [EDITOR_ART] })
], CwmDataView);

var __getOwnPropDesc$d = Object.getOwnPropertyDescriptor;
var __decorateClass$d = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$d(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let CwmOrmView = class {
  id = "cwm-orm";
  name = "CWM-Relationales-Mapping";
  icon = "pi pi-arrows-h";
  extensions = [".xmi", ".xml"];
  priority = -9;
  workspaceKind = "cwm";
  replacesPerspective = "cwm-editor";
  open(file, content) {
    return getWorkspaceActions()?.openCwmAspectEditor?.("orm", file, content);
  }
};
CwmOrmView = __decorateClass$d([
  component({ service: [EDITOR_ART] })
], CwmOrmView);

var __getOwnPropDesc$c = Object.getOwnPropertyDescriptor;
var __decorateClass$c = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$c(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let CwmArchitectureView = class {
  id = "cwm-architecture";
  name = "CWM-Architektur";
  icon = "pi pi-server";
  extensions = [".xmi", ".xml"];
  priority = -9;
  workspaceKind = "cwm";
  replacesPerspective = "cwm-editor";
  open(file, content) {
    return getWorkspaceActions()?.openCwmAspectEditor?.("architecture", file, content);
  }
};
CwmArchitectureView = __decorateClass$c([
  component({ service: [EDITOR_ART] })
], CwmArchitectureView);

var __getOwnPropDesc$b = Object.getOwnPropertyDescriptor;
var __decorateClass$b = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$b(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let CwmChangesView = class {
  id = "cwm-changes";
  name = "CWM-Change-Requests";
  icon = "pi pi-pencil";
  extensions = [".xmi", ".xml"];
  priority = -9;
  workspaceKind = "cwm";
  replacesPerspective = "cwm-editor";
  open(file, content) {
    return getWorkspaceActions()?.openCwmAspectEditor?.("changes", file, content);
  }
};
CwmChangesView = __decorateClass$b([
  component({ service: [EDITOR_ART] })
], CwmChangesView);

var __getOwnPropDesc$a = Object.getOwnPropertyDescriptor;
var __decorateClass$a = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$a(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let CwmMeasuresView = class {
  id = "cwm-measures";
  name = "CWM-Measures";
  icon = "pi pi-gauge";
  extensions = [".xmi", ".xml"];
  priority = -9;
  workspaceKind = "cwm";
  replacesPerspective = "cwm-editor";
  open(file, content) {
    return getWorkspaceActions()?.openCwmAspectEditor?.("measures", file, content);
  }
};
CwmMeasuresView = __decorateClass$a([
  component({ service: [EDITOR_ART] })
], CwmMeasuresView);

var __getOwnPropDesc$9 = Object.getOwnPropertyDescriptor;
var __decorateClass$9 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$9(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let CwmHandbookView = class {
  id = "cwm-handbook";
  name = "CWM-Handbuch";
  icon = "pi pi-book";
  extensions = [".xmi", ".xml"];
  priority = -9;
  workspaceKind = "cwm";
  replacesPerspective = "cwm-editor";
  open(file, content) {
    return getWorkspaceActions()?.openCwmAspectEditor?.("handbook", file, content);
  }
};
CwmHandbookView = __decorateClass$9([
  component({ service: [EDITOR_ART] })
], CwmHandbookView);

var __getOwnPropDesc$8 = Object.getOwnPropertyDescriptor;
var __decorateClass$8 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$8(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let CwmFilesView = class {
  id = "cwm-files";
  name = "CWM-Files";
  icon = "pi pi-folder";
  extensions = [".xmi", ".xml"];
  priority = -9;
  workspaceKind = "cwm";
  replacesPerspective = "cwm-editor";
  open(file, content) {
    return getWorkspaceActions()?.openCwmAspectEditor?.("files", file, content);
  }
};
CwmFilesView = __decorateClass$8([
  component({ service: [EDITOR_ART] })
], CwmFilesView);

var __getOwnPropDesc$7 = Object.getOwnPropertyDescriptor;
var __decorateClass$7 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$7(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let CwmRolapView = class {
  id = "cwm-rolap";
  name = "CWM-ROLAP-Mapping";
  icon = "pi pi-chart-bar";
  extensions = [".xmi", ".xml"];
  priority = -9;
  workspaceKind = "cwm";
  replacesPerspective = "cwm-editor";
  open(file, content) {
    return getWorkspaceActions()?.openCwmAspectEditor?.("rolap", file, content);
  }
};
CwmRolapView = __decorateClass$7([
  component({ service: [EDITOR_ART] })
], CwmRolapView);

var __getOwnPropDesc$6 = Object.getOwnPropertyDescriptor;
var __decorateClass$6 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$6(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let CwmGovernanceView = class {
  id = "cwm-governance";
  name = "CWM-Governance";
  icon = "pi pi-shield";
  extensions = [".xmi", ".xml"];
  priority = -9;
  workspaceKind = "cwm";
  replacesPerspective = "cwm-editor";
  open(file, content) {
    return getWorkspaceActions()?.openCwmAspectEditor?.("governance", file, content);
  }
};
CwmGovernanceView = __decorateClass$6([
  component({ service: [EDITOR_ART] })
], CwmGovernanceView);

var __getOwnPropDesc$5 = Object.getOwnPropertyDescriptor;
var __decorateClass$5 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$5(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let CwmUnitsView = class {
  id = "cwm-units";
  name = "CWM-Units";
  icon = "pi pi-calculator";
  extensions = [".xmi", ".xml"];
  priority = -9;
  workspaceKind = "cwm";
  replacesPerspective = "cwm-editor";
  open(file, content) {
    return getWorkspaceActions()?.openCwmAspectEditor?.("units", file, content);
  }
};
CwmUnitsView = __decorateClass$5([
  component({ service: [EDITOR_ART] })
], CwmUnitsView);

var __getOwnPropDesc$4 = Object.getOwnPropertyDescriptor;
var __decorateClass$4 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$4(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let CwmGeoView = class {
  id = "cwm-geo";
  name = "CWM-Geodaten";
  icon = "pi pi-globe";
  extensions = [".xmi", ".xml"];
  priority = -9;
  workspaceKind = "cwm";
  replacesPerspective = "cwm-editor";
  open(file, content) {
    return getWorkspaceActions()?.openCwmAspectEditor?.("geo", file, content);
  }
};
CwmGeoView = __decorateClass$4([
  component({ service: [EDITOR_ART] })
], CwmGeoView);

var __getOwnPropDesc$3 = Object.getOwnPropertyDescriptor;
var __decorateClass$3 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$3(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let CwmSensinactView = class {
  id = "cwm-sensinact";
  name = "CWM-sensiNact";
  icon = "pi pi-wifi";
  extensions = [".xmi", ".xml"];
  priority = -9;
  workspaceKind = "cwm";
  replacesPerspective = "cwm-editor";
  open(file, content) {
    return getWorkspaceActions()?.openCwmAspectEditor?.("sensinact", file, content);
  }
};
CwmSensinactView = __decorateClass$3([
  component({ service: [EDITOR_ART] })
], CwmSensinactView);

var __getOwnPropDesc$2 = Object.getOwnPropertyDescriptor;
var __decorateClass$2 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$2(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let CwmTransformationView = class {
  id = "cwm-transformation";
  name = "CWM-Transformation";
  icon = "pi pi-sync";
  extensions = [".xmi", ".xml"];
  priority = -9;
  workspaceKind = "cwm";
  replacesPerspective = "cwm-editor";
  open(file, content) {
    return getWorkspaceActions()?.openCwmAspectEditor?.("transformation", file, content);
  }
};
CwmTransformationView = __decorateClass$2([
  component({ service: [EDITOR_ART] })
], CwmTransformationView);

var __defProp$1 = Object.defineProperty;
var __getOwnPropDesc$1 = Object.getOwnPropertyDescriptor;
var __decorateClass$1 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$1(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$1(target, key, result);
  return result;
};
const PDF_VIEWER = serviceId("ui.pdf-viewer.components");
let PdfView = class {
  id = "pdf";
  name = "PDF-Viewer";
  icon = "pi pi-file-pdf";
  extensions = [".pdf"];
  setPlugin() {
  }
  unsetPlugin() {
  }
  open(file) {
    return getWorkspaceActions()?.openPdfFile(file);
  }
};
__decorateClass$1([
  bind(PDF_VIEWER)
], PdfView.prototype, "setPlugin", 1);
__decorateClass$1([
  unbind(PDF_VIEWER)
], PdfView.prototype, "unsetPlugin", 1);
PdfView = __decorateClass$1([
  component({ service: [EDITOR_ART] })
], PdfView);

var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp(target, key, result);
  return result;
};
const MD_VIEWER = serviceId("ui.md-viewer.components");
let MdView = class {
  id = "md";
  name = "Markdown-Ansicht";
  icon = "pi pi-file-edit";
  extensions = [".md", ".markdown"];
  setPlugin() {
  }
  unsetPlugin() {
  }
  open(file, content) {
    return getWorkspaceActions()?.openMdFile(file, content);
  }
};
__decorateClass([
  bind(MD_VIEWER)
], MdView.prototype, "setPlugin", 1);
__decorateClass([
  unbind(MD_VIEWER)
], MdView.prototype, "unsetPlugin", 1);
MdView = __decorateClass([
  component({ service: [EDITOR_ART] })
], MdView);

let app = null;
async function activate(context) {
  context.log.info("Activating GenE Application...");
  const tsm = context.services.getRequired("tsm.system");
  context.services.register(METAMODEL_SOURCES, metamodelSources);
  context.services.register(WORKSPACE_SECTIONS, workspaceSections);
  context.services.register(INSTANCE_TEMPLATES, instanceTemplates);
  context.services.register(WORKSPACE_PANELS, workspacePanels);
  context.services.register(WORKSPACE_FILE_TAGS, workspaceFileTags);
  app = createApp(_sfc_main);
  app.provide("tsm", tsm);
  app.use(PrimeVue, {
    theme: {
      preset: Aura,
      options: {
        darkModeSelector: ".dark-theme"
      }
    }
  });
  Button?.extends?.style?.loadStyle?.();
  app.directive("tooltip", Tooltip);
  app.use(router);
  app.mount("#app");
  context.services.register("app.instance", app);
  const editorConfig = useSharedEditorConfig();
  context.services.register("gene.editor.config", editorConfig);
  context.log.info("EditorConfig service ready");
  void Promise.all([
    context.services.whenAvailable("gene.command.registry"),
    context.services.whenAvailable("gene.keybindings")
  ]).then(([commandRegistry, keybindingService]) => {
    const cmds = commandRegistry.registerCommandsFromEcore(appCommandsEcore, "gene-app");
    keybindingService.registerFromCommands(cmds);
    commandRegistry.registerHandler("app.openCommandPalette", async () => {
      document.dispatchEvent(new CustomEvent("gene:openCommandPalette"));
    });
    commandRegistry.registerHandler("app.toggleFullscreen", async () => {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        document.documentElement.requestFullscreen();
      }
    });
    context.log.info("App commands registered");
  });
  context.log.info("GenE Application mounted");
}
async function deactivate(context) {
  context.log.info("Deactivating GenE Application...");
  if (app) {
    app.unmount();
    app = null;
  }
  context.services.unregister("app.instance");
  context.log.info("GenE Application unmounted");
}

export { ConstraintsView, CwmArchitectureView, CwmChangesView, CwmClassesView, CwmDataView, CwmFilesView, CwmGeoView, CwmGovernanceView, CwmHandbookView, CwmMeasuresView, CwmModelView, CwmModelingView, CwmOrmView, CwmPartiesView, CwmRolapView, CwmSensinactView, CwmTaxonomyView, CwmTransformationView, CwmUnitsView, CwmView, DataGeneratorView, DmnView, EormView, InstanceView, MdView, MetamodelView, PdfView, SensinactMappingView, TransformationView, XmlView, activate, deactivate };
//# sourceMappingURL=index.js.map
