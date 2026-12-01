const { shallowRef, ref, computed, triggerRef, defineComponent, openBlock, createElementBlock, createElementVNode, createTextVNode, toDisplayString, createCommentVNode, inject, watch, reactive, onMounted, unref, Fragment, withDirectives, renderList, vModelSelect, vModelText, normalizeClass, vModelCheckbox, withModifiers, createVNode, vShow, createStaticVNode, createBlock, markRaw } = __tsm__.require('vue');
const { BasicEPackage, BasicEClass, BasicEAttribute, BasicEReference, getEcorePackage, BasicEObject, BasicEFactory, BasicEEnum, BasicEEnumLiteral, registerEcorePackage, EPackageRegistry, BasicEDataType, URI, BasicResourceSet, XMIResourceFactory } = __tsm__.require('@emfts/core');
const { UimodelPackage, UimodelFactory } = __tsm__.require('@emfts/uimodel-composer');
const { componentRegistry } = __tsm__.require('@emfts/vue-registry');

class EormwizardPackage extends BasicEPackage {
  static eNAME = "eormwizard";
  static eNS_URI = "http://fennec/persistence/eorm-wizard/1.0";
  static eNS_PREFIX = "eormwizard";
  // Singleton instance
  static _instance;
  static get eINSTANCE() {
    if (!this._instance) {
      this._instance = new EormwizardPackage();
      this._instance.init();
    }
    return this._instance;
  }
  /**
   * Literals for quick access to metaclasses and features
   */
  static Literals = {
    EORM_SETUP: null,
    EORM_SETUP__MAPPING_NAME: null,
    EORM_SETUP__SCHEMA: null,
    EORM_SETUP__MODEL_PACKAGE: null,
    EORM_SETUP__DELIMITED_IDENTIFIERS: null,
    EORM_SETUP__ENTITIES: null,
    ENTITY_CONFIG: null,
    ENTITY_CONFIG__SELECTED: null,
    ENTITY_CONFIG__TARGET_CLASS: null,
    ENTITY_CONFIG__ENTITY_NAME: null,
    ENTITY_CONFIG__TABLE_NAME: null,
    ENTITY_CONFIG__INHERITANCE: null,
    ENTITY_CONFIG__DISCRIMINATOR_COLUMN: null,
    ENTITY_CONFIG__ATTRIBUTES: null,
    ENTITY_CONFIG__RELATIONS: null,
    ATTRIBUTE_CONFIG: null,
    ATTRIBUTE_CONFIG__SELECTED: null,
    ATTRIBUTE_CONFIG__FEATURE: null,
    ATTRIBUTE_CONFIG__ROLE: null,
    ATTRIBUTE_CONFIG__COLUMN_NAME: null,
    ATTRIBUTE_CONFIG__NULLABLE: null,
    ATTRIBUTE_CONFIG__UNIQUE: null,
    ATTRIBUTE_CONFIG__LENGTH: null,
    ATTRIBUTE_CONFIG__ID_STRATEGY: null,
    ATTRIBUTE_CONFIG__SEQUENCE_NAME: null,
    RELATION_CONFIG: null,
    RELATION_CONFIG__SELECTED: null,
    RELATION_CONFIG__FEATURE: null,
    RELATION_CONFIG__KIND: null,
    RELATION_CONFIG__JOIN_STRATEGY: null,
    RELATION_CONFIG__JOIN_NAME: null,
    RELATION_CONFIG__FETCH: null,
    RELATION_CONFIG__CASCADE_ALL: null,
    RELATION_CONFIG__ORPHAN_REMOVAL: null,
    RELATION_CONFIG__MAPPED_BY: null,
    RELATION_CONFIG__BATCH: null
  };
  constructor() {
    super();
    this.setName(EormwizardPackage.eNAME);
    this.setNsURI(EormwizardPackage.eNS_URI);
    this.setNsPrefix(EormwizardPackage.eNS_PREFIX);
  }
  /**
   * Initialize package contents
   */
  init() {
    const eormSetupClass = new BasicEClass();
    eormSetupClass.setName("EormSetup");
    eormSetupClass.setAbstract(false);
    eormSetupClass.setInterface(false);
    this.getEClassifiers().push(eormSetupClass);
    eormSetupClass.setEPackage(this);
    EormwizardPackage.Literals.EORM_SETUP = eormSetupClass;
    const eormSetup_mappingName = new BasicEAttribute();
    eormSetup_mappingName.setName("mappingName");
    eormSetup_mappingName.setLowerBound(1);
    eormSetup_mappingName.setUpperBound(1);
    eormSetupClass.getEStructuralFeatures().push(eormSetup_mappingName);
    EormwizardPackage.Literals.EORM_SETUP__MAPPING_NAME = eormSetup_mappingName;
    const eormSetup_schema = new BasicEAttribute();
    eormSetup_schema.setName("schema");
    eormSetup_schema.setLowerBound(0);
    eormSetup_schema.setUpperBound(1);
    eormSetupClass.getEStructuralFeatures().push(eormSetup_schema);
    EormwizardPackage.Literals.EORM_SETUP__SCHEMA = eormSetup_schema;
    const eormSetup_modelPackage = new BasicEReference();
    eormSetup_modelPackage.setContainment(false);
    eormSetup_modelPackage.setName("modelPackage");
    eormSetup_modelPackage.setLowerBound(1);
    eormSetup_modelPackage.setUpperBound(1);
    eormSetupClass.getEStructuralFeatures().push(eormSetup_modelPackage);
    EormwizardPackage.Literals.EORM_SETUP__MODEL_PACKAGE = eormSetup_modelPackage;
    const eormSetup_delimitedIdentifiers = new BasicEAttribute();
    eormSetup_delimitedIdentifiers.setName("delimitedIdentifiers");
    eormSetup_delimitedIdentifiers.setLowerBound(0);
    eormSetup_delimitedIdentifiers.setUpperBound(1);
    eormSetupClass.getEStructuralFeatures().push(eormSetup_delimitedIdentifiers);
    EormwizardPackage.Literals.EORM_SETUP__DELIMITED_IDENTIFIERS = eormSetup_delimitedIdentifiers;
    const eormSetup_entities = new BasicEReference();
    eormSetup_entities.setContainment(true);
    eormSetup_entities.setName("entities");
    eormSetup_entities.setLowerBound(0);
    eormSetup_entities.setUpperBound(-1);
    eormSetupClass.getEStructuralFeatures().push(eormSetup_entities);
    EormwizardPackage.Literals.EORM_SETUP__ENTITIES = eormSetup_entities;
    const entityConfigClass = new BasicEClass();
    entityConfigClass.setName("EntityConfig");
    entityConfigClass.setAbstract(false);
    entityConfigClass.setInterface(false);
    this.getEClassifiers().push(entityConfigClass);
    entityConfigClass.setEPackage(this);
    EormwizardPackage.Literals.ENTITY_CONFIG = entityConfigClass;
    const entityConfig_selected = new BasicEAttribute();
    entityConfig_selected.setName("selected");
    entityConfig_selected.setLowerBound(0);
    entityConfig_selected.setUpperBound(1);
    entityConfigClass.getEStructuralFeatures().push(entityConfig_selected);
    EormwizardPackage.Literals.ENTITY_CONFIG__SELECTED = entityConfig_selected;
    const entityConfig_targetClass = new BasicEReference();
    entityConfig_targetClass.setContainment(false);
    entityConfig_targetClass.setName("targetClass");
    entityConfig_targetClass.setLowerBound(1);
    entityConfig_targetClass.setUpperBound(1);
    entityConfigClass.getEStructuralFeatures().push(entityConfig_targetClass);
    EormwizardPackage.Literals.ENTITY_CONFIG__TARGET_CLASS = entityConfig_targetClass;
    const entityConfig_entityName = new BasicEAttribute();
    entityConfig_entityName.setName("entityName");
    entityConfig_entityName.setLowerBound(0);
    entityConfig_entityName.setUpperBound(1);
    entityConfigClass.getEStructuralFeatures().push(entityConfig_entityName);
    EormwizardPackage.Literals.ENTITY_CONFIG__ENTITY_NAME = entityConfig_entityName;
    const entityConfig_tableName = new BasicEAttribute();
    entityConfig_tableName.setName("tableName");
    entityConfig_tableName.setLowerBound(0);
    entityConfig_tableName.setUpperBound(1);
    entityConfigClass.getEStructuralFeatures().push(entityConfig_tableName);
    EormwizardPackage.Literals.ENTITY_CONFIG__TABLE_NAME = entityConfig_tableName;
    const entityConfig_inheritance = new BasicEAttribute();
    entityConfig_inheritance.setName("inheritance");
    entityConfig_inheritance.setLowerBound(0);
    entityConfig_inheritance.setUpperBound(1);
    entityConfigClass.getEStructuralFeatures().push(entityConfig_inheritance);
    EormwizardPackage.Literals.ENTITY_CONFIG__INHERITANCE = entityConfig_inheritance;
    const entityConfig_discriminatorColumn = new BasicEAttribute();
    entityConfig_discriminatorColumn.setName("discriminatorColumn");
    entityConfig_discriminatorColumn.setLowerBound(0);
    entityConfig_discriminatorColumn.setUpperBound(1);
    entityConfigClass.getEStructuralFeatures().push(entityConfig_discriminatorColumn);
    EormwizardPackage.Literals.ENTITY_CONFIG__DISCRIMINATOR_COLUMN = entityConfig_discriminatorColumn;
    const entityConfig_attributes = new BasicEReference();
    entityConfig_attributes.setContainment(true);
    entityConfig_attributes.setName("attributes");
    entityConfig_attributes.setLowerBound(0);
    entityConfig_attributes.setUpperBound(-1);
    entityConfigClass.getEStructuralFeatures().push(entityConfig_attributes);
    EormwizardPackage.Literals.ENTITY_CONFIG__ATTRIBUTES = entityConfig_attributes;
    const entityConfig_relations = new BasicEReference();
    entityConfig_relations.setContainment(true);
    entityConfig_relations.setName("relations");
    entityConfig_relations.setLowerBound(0);
    entityConfig_relations.setUpperBound(-1);
    entityConfigClass.getEStructuralFeatures().push(entityConfig_relations);
    EormwizardPackage.Literals.ENTITY_CONFIG__RELATIONS = entityConfig_relations;
    const attributeConfigClass = new BasicEClass();
    attributeConfigClass.setName("AttributeConfig");
    attributeConfigClass.setAbstract(false);
    attributeConfigClass.setInterface(false);
    this.getEClassifiers().push(attributeConfigClass);
    attributeConfigClass.setEPackage(this);
    EormwizardPackage.Literals.ATTRIBUTE_CONFIG = attributeConfigClass;
    const attributeConfig_selected = new BasicEAttribute();
    attributeConfig_selected.setName("selected");
    attributeConfig_selected.setLowerBound(0);
    attributeConfig_selected.setUpperBound(1);
    attributeConfigClass.getEStructuralFeatures().push(attributeConfig_selected);
    EormwizardPackage.Literals.ATTRIBUTE_CONFIG__SELECTED = attributeConfig_selected;
    const attributeConfig_feature = new BasicEReference();
    attributeConfig_feature.setContainment(false);
    attributeConfig_feature.setName("feature");
    attributeConfig_feature.setLowerBound(1);
    attributeConfig_feature.setUpperBound(1);
    attributeConfigClass.getEStructuralFeatures().push(attributeConfig_feature);
    EormwizardPackage.Literals.ATTRIBUTE_CONFIG__FEATURE = attributeConfig_feature;
    const attributeConfig_role = new BasicEAttribute();
    attributeConfig_role.setName("role");
    attributeConfig_role.setLowerBound(1);
    attributeConfig_role.setUpperBound(1);
    attributeConfigClass.getEStructuralFeatures().push(attributeConfig_role);
    EormwizardPackage.Literals.ATTRIBUTE_CONFIG__ROLE = attributeConfig_role;
    const attributeConfig_columnName = new BasicEAttribute();
    attributeConfig_columnName.setName("columnName");
    attributeConfig_columnName.setLowerBound(0);
    attributeConfig_columnName.setUpperBound(1);
    attributeConfigClass.getEStructuralFeatures().push(attributeConfig_columnName);
    EormwizardPackage.Literals.ATTRIBUTE_CONFIG__COLUMN_NAME = attributeConfig_columnName;
    const attributeConfig_nullable = new BasicEAttribute();
    attributeConfig_nullable.setName("nullable");
    attributeConfig_nullable.setLowerBound(0);
    attributeConfig_nullable.setUpperBound(1);
    attributeConfigClass.getEStructuralFeatures().push(attributeConfig_nullable);
    EormwizardPackage.Literals.ATTRIBUTE_CONFIG__NULLABLE = attributeConfig_nullable;
    const attributeConfig_unique = new BasicEAttribute();
    attributeConfig_unique.setName("unique");
    attributeConfig_unique.setLowerBound(0);
    attributeConfig_unique.setUpperBound(1);
    attributeConfigClass.getEStructuralFeatures().push(attributeConfig_unique);
    EormwizardPackage.Literals.ATTRIBUTE_CONFIG__UNIQUE = attributeConfig_unique;
    const attributeConfig_length = new BasicEAttribute();
    attributeConfig_length.setName("length");
    attributeConfig_length.setLowerBound(0);
    attributeConfig_length.setUpperBound(1);
    attributeConfigClass.getEStructuralFeatures().push(attributeConfig_length);
    EormwizardPackage.Literals.ATTRIBUTE_CONFIG__LENGTH = attributeConfig_length;
    const attributeConfig_idStrategy = new BasicEAttribute();
    attributeConfig_idStrategy.setName("idStrategy");
    attributeConfig_idStrategy.setLowerBound(0);
    attributeConfig_idStrategy.setUpperBound(1);
    attributeConfigClass.getEStructuralFeatures().push(attributeConfig_idStrategy);
    EormwizardPackage.Literals.ATTRIBUTE_CONFIG__ID_STRATEGY = attributeConfig_idStrategy;
    const attributeConfig_sequenceName = new BasicEAttribute();
    attributeConfig_sequenceName.setName("sequenceName");
    attributeConfig_sequenceName.setLowerBound(0);
    attributeConfig_sequenceName.setUpperBound(1);
    attributeConfigClass.getEStructuralFeatures().push(attributeConfig_sequenceName);
    EormwizardPackage.Literals.ATTRIBUTE_CONFIG__SEQUENCE_NAME = attributeConfig_sequenceName;
    const relationConfigClass = new BasicEClass();
    relationConfigClass.setName("RelationConfig");
    relationConfigClass.setAbstract(false);
    relationConfigClass.setInterface(false);
    this.getEClassifiers().push(relationConfigClass);
    relationConfigClass.setEPackage(this);
    EormwizardPackage.Literals.RELATION_CONFIG = relationConfigClass;
    const relationConfig_selected = new BasicEAttribute();
    relationConfig_selected.setName("selected");
    relationConfig_selected.setLowerBound(0);
    relationConfig_selected.setUpperBound(1);
    relationConfigClass.getEStructuralFeatures().push(relationConfig_selected);
    EormwizardPackage.Literals.RELATION_CONFIG__SELECTED = relationConfig_selected;
    const relationConfig_feature = new BasicEReference();
    relationConfig_feature.setContainment(false);
    relationConfig_feature.setName("feature");
    relationConfig_feature.setLowerBound(1);
    relationConfig_feature.setUpperBound(1);
    relationConfigClass.getEStructuralFeatures().push(relationConfig_feature);
    EormwizardPackage.Literals.RELATION_CONFIG__FEATURE = relationConfig_feature;
    const relationConfig_kind = new BasicEAttribute();
    relationConfig_kind.setName("kind");
    relationConfig_kind.setLowerBound(1);
    relationConfig_kind.setUpperBound(1);
    relationConfigClass.getEStructuralFeatures().push(relationConfig_kind);
    EormwizardPackage.Literals.RELATION_CONFIG__KIND = relationConfig_kind;
    const relationConfig_joinStrategy = new BasicEAttribute();
    relationConfig_joinStrategy.setName("joinStrategy");
    relationConfig_joinStrategy.setLowerBound(1);
    relationConfig_joinStrategy.setUpperBound(1);
    relationConfigClass.getEStructuralFeatures().push(relationConfig_joinStrategy);
    EormwizardPackage.Literals.RELATION_CONFIG__JOIN_STRATEGY = relationConfig_joinStrategy;
    const relationConfig_joinName = new BasicEAttribute();
    relationConfig_joinName.setName("joinName");
    relationConfig_joinName.setLowerBound(0);
    relationConfig_joinName.setUpperBound(1);
    relationConfigClass.getEStructuralFeatures().push(relationConfig_joinName);
    EormwizardPackage.Literals.RELATION_CONFIG__JOIN_NAME = relationConfig_joinName;
    const relationConfig_fetch = new BasicEAttribute();
    relationConfig_fetch.setName("fetch");
    relationConfig_fetch.setLowerBound(1);
    relationConfig_fetch.setUpperBound(1);
    relationConfigClass.getEStructuralFeatures().push(relationConfig_fetch);
    EormwizardPackage.Literals.RELATION_CONFIG__FETCH = relationConfig_fetch;
    const relationConfig_cascadeAll = new BasicEAttribute();
    relationConfig_cascadeAll.setName("cascadeAll");
    relationConfig_cascadeAll.setLowerBound(0);
    relationConfig_cascadeAll.setUpperBound(1);
    relationConfigClass.getEStructuralFeatures().push(relationConfig_cascadeAll);
    EormwizardPackage.Literals.RELATION_CONFIG__CASCADE_ALL = relationConfig_cascadeAll;
    const relationConfig_orphanRemoval = new BasicEAttribute();
    relationConfig_orphanRemoval.setName("orphanRemoval");
    relationConfig_orphanRemoval.setLowerBound(0);
    relationConfig_orphanRemoval.setUpperBound(1);
    relationConfigClass.getEStructuralFeatures().push(relationConfig_orphanRemoval);
    EormwizardPackage.Literals.RELATION_CONFIG__ORPHAN_REMOVAL = relationConfig_orphanRemoval;
    const relationConfig_mappedBy = new BasicEAttribute();
    relationConfig_mappedBy.setName("mappedBy");
    relationConfig_mappedBy.setLowerBound(0);
    relationConfig_mappedBy.setUpperBound(1);
    relationConfigClass.getEStructuralFeatures().push(relationConfig_mappedBy);
    EormwizardPackage.Literals.RELATION_CONFIG__MAPPED_BY = relationConfig_mappedBy;
    const relationConfig_batch = new BasicEAttribute();
    relationConfig_batch.setName("batch");
    relationConfig_batch.setLowerBound(0);
    relationConfig_batch.setUpperBound(1);
    relationConfigClass.getEStructuralFeatures().push(relationConfig_batch);
    EormwizardPackage.Literals.RELATION_CONFIG__BATCH = relationConfig_batch;
    EormwizardPackage.Literals.EORM_SETUP__MODEL_PACKAGE.setEType(getEcorePackage().getEClassifier("EPackage"));
    EormwizardPackage.Literals.EORM_SETUP__ENTITIES.setEType(EormwizardPackage.Literals.ENTITY_CONFIG);
    EormwizardPackage.Literals.ENTITY_CONFIG__TARGET_CLASS.setEType(getEcorePackage().getEClassifier("EClass"));
    EormwizardPackage.Literals.ENTITY_CONFIG__ATTRIBUTES.setEType(EormwizardPackage.Literals.ATTRIBUTE_CONFIG);
    EormwizardPackage.Literals.ENTITY_CONFIG__RELATIONS.setEType(EormwizardPackage.Literals.RELATION_CONFIG);
    EormwizardPackage.Literals.ATTRIBUTE_CONFIG__FEATURE.setEType(getEcorePackage().getEClassifier("EStructuralFeature"));
    EormwizardPackage.Literals.RELATION_CONFIG__FEATURE.setEType(getEcorePackage().getEClassifier("EReference"));
  }
}

class EormSetupImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static MAPPING_NAME = 0;
  static SCHEMA = 1;
  static MODEL_PACKAGE = 2;
  static DELIMITED_IDENTIFIERS = 3;
  static ENTITIES = 4;
  // Private fields
  _mappingName = "";
  _schema;
  _modelPackage;
  _delimitedIdentifiers = false;
  _entities = [];
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return EormwizardPackage.Literals.EORM_SETUP;
  }
  // Getters and Setters
  get mappingName() {
    return this._mappingName;
  }
  set mappingName(value) {
    const oldValue = this._mappingName;
    this._mappingName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EormSetupImpl.MAPPING_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EormSetupImpl.MAPPING_NAME,
        merge: () => false
      });
    }
  }
  get schema() {
    return this._schema;
  }
  set schema(value) {
    const oldValue = this._schema;
    this._schema = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EormSetupImpl.SCHEMA),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EormSetupImpl.SCHEMA,
        merge: () => false
      });
    }
  }
  get modelPackage() {
    return this._modelPackage;
  }
  set modelPackage(value) {
    const oldValue = this._modelPackage;
    this._modelPackage = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EormSetupImpl.MODEL_PACKAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EormSetupImpl.MODEL_PACKAGE,
        merge: () => false
      });
    }
  }
  get delimitedIdentifiers() {
    return this._delimitedIdentifiers;
  }
  set delimitedIdentifiers(value) {
    const oldValue = this._delimitedIdentifiers;
    this._delimitedIdentifiers = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EormSetupImpl.DELIMITED_IDENTIFIERS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EormSetupImpl.DELIMITED_IDENTIFIERS,
        merge: () => false
      });
    }
  }
  get entities() {
    return this._entities;
  }
  set entities(value) {
    const oldValue = this._entities;
    this._entities = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EormSetupImpl.ENTITIES),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EormSetupImpl.ENTITIES,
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
      case EormSetupImpl.MAPPING_NAME:
        return this.mappingName;
      case EormSetupImpl.SCHEMA:
        return this.schema;
      case EormSetupImpl.MODEL_PACKAGE:
        return this.modelPackage;
      case EormSetupImpl.DELIMITED_IDENTIFIERS:
        return this.delimitedIdentifiers;
      case EormSetupImpl.ENTITIES:
        return this.entities;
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
      case EormSetupImpl.MAPPING_NAME:
        this.mappingName = newValue;
        super.eSet(feature, newValue);
        break;
      case EormSetupImpl.SCHEMA:
        this.schema = newValue;
        super.eSet(feature, newValue);
        break;
      case EormSetupImpl.MODEL_PACKAGE:
        this.modelPackage = newValue;
        super.eSet(feature, newValue);
        break;
      case EormSetupImpl.DELIMITED_IDENTIFIERS:
        this.delimitedIdentifiers = newValue;
        super.eSet(feature, newValue);
        break;
      case EormSetupImpl.ENTITIES:
        this.entities = newValue;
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
      case EormSetupImpl.MAPPING_NAME:
        return this._mappingName !== "";
      case EormSetupImpl.SCHEMA:
        return this._schema !== void 0;
      case EormSetupImpl.MODEL_PACKAGE:
        return this._modelPackage !== void 0;
      case EormSetupImpl.DELIMITED_IDENTIFIERS:
        return this._delimitedIdentifiers !== false;
      case EormSetupImpl.ENTITIES:
        return this._entities !== void 0 && this._entities.length > 0;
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
      case EormSetupImpl.MAPPING_NAME:
        this._mappingName = "";
        return;
      case EormSetupImpl.SCHEMA:
        this._schema = void 0;
        return;
      case EormSetupImpl.MODEL_PACKAGE:
        this._modelPackage = void 0;
        return;
      case EormSetupImpl.DELIMITED_IDENTIFIERS:
        this._delimitedIdentifiers = false;
        return;
      case EormSetupImpl.ENTITIES:
        this._entities = [];
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const InheritanceStrategy = {
  NONE: "NONE",
  SINGLE_TABLE: "SINGLE_TABLE"};

class EntityConfigImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static SELECTED = 0;
  static TARGET_CLASS = 1;
  static ENTITY_NAME = 2;
  static TABLE_NAME = 3;
  static INHERITANCE = 4;
  static DISCRIMINATOR_COLUMN = 5;
  static ATTRIBUTES = 6;
  static RELATIONS = 7;
  // Private fields
  _selected = true;
  _targetClass;
  _entityName;
  _tableName;
  _inheritance = InheritanceStrategy.NONE;
  _discriminatorColumn;
  _attributes = [];
  _relations = [];
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return EormwizardPackage.Literals.ENTITY_CONFIG;
  }
  // Getters and Setters
  get selected() {
    return this._selected;
  }
  set selected(value) {
    const oldValue = this._selected;
    this._selected = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EntityConfigImpl.SELECTED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EntityConfigImpl.SELECTED,
        merge: () => false
      });
    }
  }
  get targetClass() {
    return this._targetClass;
  }
  set targetClass(value) {
    const oldValue = this._targetClass;
    this._targetClass = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EntityConfigImpl.TARGET_CLASS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EntityConfigImpl.TARGET_CLASS,
        merge: () => false
      });
    }
  }
  get entityName() {
    return this._entityName;
  }
  set entityName(value) {
    const oldValue = this._entityName;
    this._entityName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EntityConfigImpl.ENTITY_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EntityConfigImpl.ENTITY_NAME,
        merge: () => false
      });
    }
  }
  get tableName() {
    return this._tableName;
  }
  set tableName(value) {
    const oldValue = this._tableName;
    this._tableName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EntityConfigImpl.TABLE_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EntityConfigImpl.TABLE_NAME,
        merge: () => false
      });
    }
  }
  get inheritance() {
    return this._inheritance;
  }
  set inheritance(value) {
    const oldValue = this._inheritance;
    this._inheritance = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EntityConfigImpl.INHERITANCE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EntityConfigImpl.INHERITANCE,
        merge: () => false
      });
    }
  }
  get discriminatorColumn() {
    return this._discriminatorColumn;
  }
  set discriminatorColumn(value) {
    const oldValue = this._discriminatorColumn;
    this._discriminatorColumn = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EntityConfigImpl.DISCRIMINATOR_COLUMN),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EntityConfigImpl.DISCRIMINATOR_COLUMN,
        merge: () => false
      });
    }
  }
  get attributes() {
    return this._attributes;
  }
  set attributes(value) {
    const oldValue = this._attributes;
    this._attributes = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EntityConfigImpl.ATTRIBUTES),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EntityConfigImpl.ATTRIBUTES,
        merge: () => false
      });
    }
  }
  get relations() {
    return this._relations;
  }
  set relations(value) {
    const oldValue = this._relations;
    this._relations = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EntityConfigImpl.RELATIONS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EntityConfigImpl.RELATIONS,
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
      case EntityConfigImpl.SELECTED:
        return this.selected;
      case EntityConfigImpl.TARGET_CLASS:
        return this.targetClass;
      case EntityConfigImpl.ENTITY_NAME:
        return this.entityName;
      case EntityConfigImpl.TABLE_NAME:
        return this.tableName;
      case EntityConfigImpl.INHERITANCE:
        return this.inheritance;
      case EntityConfigImpl.DISCRIMINATOR_COLUMN:
        return this.discriminatorColumn;
      case EntityConfigImpl.ATTRIBUTES:
        return this.attributes;
      case EntityConfigImpl.RELATIONS:
        return this.relations;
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
      case EntityConfigImpl.SELECTED:
        this.selected = newValue;
        super.eSet(feature, newValue);
        break;
      case EntityConfigImpl.TARGET_CLASS:
        this.targetClass = newValue;
        super.eSet(feature, newValue);
        break;
      case EntityConfigImpl.ENTITY_NAME:
        this.entityName = newValue;
        super.eSet(feature, newValue);
        break;
      case EntityConfigImpl.TABLE_NAME:
        this.tableName = newValue;
        super.eSet(feature, newValue);
        break;
      case EntityConfigImpl.INHERITANCE:
        this.inheritance = newValue;
        super.eSet(feature, newValue);
        break;
      case EntityConfigImpl.DISCRIMINATOR_COLUMN:
        this.discriminatorColumn = newValue;
        super.eSet(feature, newValue);
        break;
      case EntityConfigImpl.ATTRIBUTES:
        this.attributes = newValue;
        super.eSet(feature, newValue);
        break;
      case EntityConfigImpl.RELATIONS:
        this.relations = newValue;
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
      case EntityConfigImpl.SELECTED:
        return this._selected !== true;
      case EntityConfigImpl.TARGET_CLASS:
        return this._targetClass !== void 0;
      case EntityConfigImpl.ENTITY_NAME:
        return this._entityName !== void 0;
      case EntityConfigImpl.TABLE_NAME:
        return this._tableName !== void 0;
      case EntityConfigImpl.INHERITANCE:
        return this._inheritance !== InheritanceStrategy.NONE;
      case EntityConfigImpl.DISCRIMINATOR_COLUMN:
        return this._discriminatorColumn !== void 0;
      case EntityConfigImpl.ATTRIBUTES:
        return this._attributes !== void 0 && this._attributes.length > 0;
      case EntityConfigImpl.RELATIONS:
        return this._relations !== void 0 && this._relations.length > 0;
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
      case EntityConfigImpl.SELECTED:
        this._selected = true;
        return;
      case EntityConfigImpl.TARGET_CLASS:
        this._targetClass = void 0;
        return;
      case EntityConfigImpl.ENTITY_NAME:
        this._entityName = void 0;
        return;
      case EntityConfigImpl.TABLE_NAME:
        this._tableName = void 0;
        return;
      case EntityConfigImpl.INHERITANCE:
        this._inheritance = InheritanceStrategy.NONE;
        return;
      case EntityConfigImpl.DISCRIMINATOR_COLUMN:
        this._discriminatorColumn = void 0;
        return;
      case EntityConfigImpl.ATTRIBUTES:
        this._attributes = [];
        return;
      case EntityConfigImpl.RELATIONS:
        this._relations = [];
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const AttributeRole = {
  BASIC: "BASIC",
  ID: "ID",
  VERSION: "VERSION"
};

const IdStrategy = {
  NONE: "NONE",
  SEQUENCE: "SEQUENCE",
  UUID: "UUID"};

class AttributeConfigImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static SELECTED = 0;
  static FEATURE = 1;
  static ROLE = 2;
  static COLUMN_NAME = 3;
  static NULLABLE = 4;
  static UNIQUE = 5;
  static LENGTH = 6;
  static ID_STRATEGY = 7;
  static SEQUENCE_NAME = 8;
  // Private fields
  _selected = true;
  _feature;
  _role = AttributeRole.BASIC;
  _columnName;
  _nullable = true;
  _unique = false;
  _length = 0;
  _idStrategy = IdStrategy.NONE;
  _sequenceName;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return EormwizardPackage.Literals.ATTRIBUTE_CONFIG;
  }
  // Getters and Setters
  get selected() {
    return this._selected;
  }
  set selected(value) {
    const oldValue = this._selected;
    this._selected = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AttributeConfigImpl.SELECTED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AttributeConfigImpl.SELECTED,
        merge: () => false
      });
    }
  }
  get feature() {
    return this._feature;
  }
  set feature(value) {
    const oldValue = this._feature;
    this._feature = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AttributeConfigImpl.FEATURE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AttributeConfigImpl.FEATURE,
        merge: () => false
      });
    }
  }
  get role() {
    return this._role;
  }
  set role(value) {
    const oldValue = this._role;
    this._role = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AttributeConfigImpl.ROLE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AttributeConfigImpl.ROLE,
        merge: () => false
      });
    }
  }
  get columnName() {
    return this._columnName;
  }
  set columnName(value) {
    const oldValue = this._columnName;
    this._columnName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AttributeConfigImpl.COLUMN_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AttributeConfigImpl.COLUMN_NAME,
        merge: () => false
      });
    }
  }
  get nullable() {
    return this._nullable;
  }
  set nullable(value) {
    const oldValue = this._nullable;
    this._nullable = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AttributeConfigImpl.NULLABLE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AttributeConfigImpl.NULLABLE,
        merge: () => false
      });
    }
  }
  get unique() {
    return this._unique;
  }
  set unique(value) {
    const oldValue = this._unique;
    this._unique = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AttributeConfigImpl.UNIQUE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AttributeConfigImpl.UNIQUE,
        merge: () => false
      });
    }
  }
  get length() {
    return this._length;
  }
  set length(value) {
    const oldValue = this._length;
    this._length = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AttributeConfigImpl.LENGTH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AttributeConfigImpl.LENGTH,
        merge: () => false
      });
    }
  }
  get idStrategy() {
    return this._idStrategy;
  }
  set idStrategy(value) {
    const oldValue = this._idStrategy;
    this._idStrategy = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AttributeConfigImpl.ID_STRATEGY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AttributeConfigImpl.ID_STRATEGY,
        merge: () => false
      });
    }
  }
  get sequenceName() {
    return this._sequenceName;
  }
  set sequenceName(value) {
    const oldValue = this._sequenceName;
    this._sequenceName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(AttributeConfigImpl.SEQUENCE_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => AttributeConfigImpl.SEQUENCE_NAME,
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
      case AttributeConfigImpl.SELECTED:
        return this.selected;
      case AttributeConfigImpl.FEATURE:
        return this.feature;
      case AttributeConfigImpl.ROLE:
        return this.role;
      case AttributeConfigImpl.COLUMN_NAME:
        return this.columnName;
      case AttributeConfigImpl.NULLABLE:
        return this.nullable;
      case AttributeConfigImpl.UNIQUE:
        return this.unique;
      case AttributeConfigImpl.LENGTH:
        return this.length;
      case AttributeConfigImpl.ID_STRATEGY:
        return this.idStrategy;
      case AttributeConfigImpl.SEQUENCE_NAME:
        return this.sequenceName;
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
      case AttributeConfigImpl.SELECTED:
        this.selected = newValue;
        super.eSet(feature, newValue);
        break;
      case AttributeConfigImpl.FEATURE:
        this.feature = newValue;
        super.eSet(feature, newValue);
        break;
      case AttributeConfigImpl.ROLE:
        this.role = newValue;
        super.eSet(feature, newValue);
        break;
      case AttributeConfigImpl.COLUMN_NAME:
        this.columnName = newValue;
        super.eSet(feature, newValue);
        break;
      case AttributeConfigImpl.NULLABLE:
        this.nullable = newValue;
        super.eSet(feature, newValue);
        break;
      case AttributeConfigImpl.UNIQUE:
        this.unique = newValue;
        super.eSet(feature, newValue);
        break;
      case AttributeConfigImpl.LENGTH:
        this.length = newValue;
        super.eSet(feature, newValue);
        break;
      case AttributeConfigImpl.ID_STRATEGY:
        this.idStrategy = newValue;
        super.eSet(feature, newValue);
        break;
      case AttributeConfigImpl.SEQUENCE_NAME:
        this.sequenceName = newValue;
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
      case AttributeConfigImpl.SELECTED:
        return this._selected !== true;
      case AttributeConfigImpl.FEATURE:
        return this._feature !== void 0;
      case AttributeConfigImpl.ROLE:
        return this._role !== AttributeRole.BASIC;
      case AttributeConfigImpl.COLUMN_NAME:
        return this._columnName !== void 0;
      case AttributeConfigImpl.NULLABLE:
        return this._nullable !== true;
      case AttributeConfigImpl.UNIQUE:
        return this._unique !== false;
      case AttributeConfigImpl.LENGTH:
        return this._length !== 0;
      case AttributeConfigImpl.ID_STRATEGY:
        return this._idStrategy !== IdStrategy.NONE;
      case AttributeConfigImpl.SEQUENCE_NAME:
        return this._sequenceName !== void 0;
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
      case AttributeConfigImpl.SELECTED:
        this._selected = true;
        return;
      case AttributeConfigImpl.FEATURE:
        this._feature = void 0;
        return;
      case AttributeConfigImpl.ROLE:
        this._role = AttributeRole.BASIC;
        return;
      case AttributeConfigImpl.COLUMN_NAME:
        this._columnName = void 0;
        return;
      case AttributeConfigImpl.NULLABLE:
        this._nullable = true;
        return;
      case AttributeConfigImpl.UNIQUE:
        this._unique = false;
        return;
      case AttributeConfigImpl.LENGTH:
        this._length = 0;
        return;
      case AttributeConfigImpl.ID_STRATEGY:
        this._idStrategy = IdStrategy.NONE;
        return;
      case AttributeConfigImpl.SEQUENCE_NAME:
        this._sequenceName = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const RelationKind = {
  ONE_TO_ONE: "ONE_TO_ONE",
  ONE_TO_MANY: "ONE_TO_MANY",
  MANY_TO_ONE: "MANY_TO_ONE",
  MANY_TO_MANY: "MANY_TO_MANY"
};

const JoinStrategy = {
  JOIN_COLUMN: "JOIN_COLUMN",
  JOIN_TABLE: "JOIN_TABLE"
};

const FetchMode = {
  LAZY: "LAZY",
  EAGER: "EAGER"
};

class RelationConfigImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static SELECTED = 0;
  static FEATURE = 1;
  static KIND = 2;
  static JOIN_STRATEGY = 3;
  static JOIN_NAME = 4;
  static FETCH = 5;
  static CASCADE_ALL = 6;
  static ORPHAN_REMOVAL = 7;
  static MAPPED_BY = 8;
  static BATCH = 9;
  // Private fields
  _selected = true;
  _feature;
  _kind = RelationKind.ONE_TO_MANY;
  _joinStrategy = JoinStrategy.JOIN_COLUMN;
  _joinName;
  _fetch = FetchMode.LAZY;
  _cascadeAll = false;
  _orphanRemoval = false;
  _mappedBy;
  _batch = false;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return EormwizardPackage.Literals.RELATION_CONFIG;
  }
  // Getters and Setters
  get selected() {
    return this._selected;
  }
  set selected(value) {
    const oldValue = this._selected;
    this._selected = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RelationConfigImpl.SELECTED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RelationConfigImpl.SELECTED,
        merge: () => false
      });
    }
  }
  get feature() {
    return this._feature;
  }
  set feature(value) {
    const oldValue = this._feature;
    this._feature = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RelationConfigImpl.FEATURE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RelationConfigImpl.FEATURE,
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
        getFeature: () => this.eClass().getEStructuralFeature(RelationConfigImpl.KIND),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RelationConfigImpl.KIND,
        merge: () => false
      });
    }
  }
  get joinStrategy() {
    return this._joinStrategy;
  }
  set joinStrategy(value) {
    const oldValue = this._joinStrategy;
    this._joinStrategy = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RelationConfigImpl.JOIN_STRATEGY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RelationConfigImpl.JOIN_STRATEGY,
        merge: () => false
      });
    }
  }
  get joinName() {
    return this._joinName;
  }
  set joinName(value) {
    const oldValue = this._joinName;
    this._joinName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RelationConfigImpl.JOIN_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RelationConfigImpl.JOIN_NAME,
        merge: () => false
      });
    }
  }
  get fetch() {
    return this._fetch;
  }
  set fetch(value) {
    const oldValue = this._fetch;
    this._fetch = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RelationConfigImpl.FETCH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RelationConfigImpl.FETCH,
        merge: () => false
      });
    }
  }
  get cascadeAll() {
    return this._cascadeAll;
  }
  set cascadeAll(value) {
    const oldValue = this._cascadeAll;
    this._cascadeAll = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RelationConfigImpl.CASCADE_ALL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RelationConfigImpl.CASCADE_ALL,
        merge: () => false
      });
    }
  }
  get orphanRemoval() {
    return this._orphanRemoval;
  }
  set orphanRemoval(value) {
    const oldValue = this._orphanRemoval;
    this._orphanRemoval = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RelationConfigImpl.ORPHAN_REMOVAL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RelationConfigImpl.ORPHAN_REMOVAL,
        merge: () => false
      });
    }
  }
  get mappedBy() {
    return this._mappedBy;
  }
  set mappedBy(value) {
    const oldValue = this._mappedBy;
    this._mappedBy = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RelationConfigImpl.MAPPED_BY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RelationConfigImpl.MAPPED_BY,
        merge: () => false
      });
    }
  }
  get batch() {
    return this._batch;
  }
  set batch(value) {
    const oldValue = this._batch;
    this._batch = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RelationConfigImpl.BATCH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RelationConfigImpl.BATCH,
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
      case RelationConfigImpl.SELECTED:
        return this.selected;
      case RelationConfigImpl.FEATURE:
        return this.feature;
      case RelationConfigImpl.KIND:
        return this.kind;
      case RelationConfigImpl.JOIN_STRATEGY:
        return this.joinStrategy;
      case RelationConfigImpl.JOIN_NAME:
        return this.joinName;
      case RelationConfigImpl.FETCH:
        return this.fetch;
      case RelationConfigImpl.CASCADE_ALL:
        return this.cascadeAll;
      case RelationConfigImpl.ORPHAN_REMOVAL:
        return this.orphanRemoval;
      case RelationConfigImpl.MAPPED_BY:
        return this.mappedBy;
      case RelationConfigImpl.BATCH:
        return this.batch;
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
      case RelationConfigImpl.SELECTED:
        this.selected = newValue;
        super.eSet(feature, newValue);
        break;
      case RelationConfigImpl.FEATURE:
        this.feature = newValue;
        super.eSet(feature, newValue);
        break;
      case RelationConfigImpl.KIND:
        this.kind = newValue;
        super.eSet(feature, newValue);
        break;
      case RelationConfigImpl.JOIN_STRATEGY:
        this.joinStrategy = newValue;
        super.eSet(feature, newValue);
        break;
      case RelationConfigImpl.JOIN_NAME:
        this.joinName = newValue;
        super.eSet(feature, newValue);
        break;
      case RelationConfigImpl.FETCH:
        this.fetch = newValue;
        super.eSet(feature, newValue);
        break;
      case RelationConfigImpl.CASCADE_ALL:
        this.cascadeAll = newValue;
        super.eSet(feature, newValue);
        break;
      case RelationConfigImpl.ORPHAN_REMOVAL:
        this.orphanRemoval = newValue;
        super.eSet(feature, newValue);
        break;
      case RelationConfigImpl.MAPPED_BY:
        this.mappedBy = newValue;
        super.eSet(feature, newValue);
        break;
      case RelationConfigImpl.BATCH:
        this.batch = newValue;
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
      case RelationConfigImpl.SELECTED:
        return this._selected !== true;
      case RelationConfigImpl.FEATURE:
        return this._feature !== void 0;
      case RelationConfigImpl.KIND:
        return this._kind !== RelationKind.ONE_TO_MANY;
      case RelationConfigImpl.JOIN_STRATEGY:
        return this._joinStrategy !== JoinStrategy.JOIN_COLUMN;
      case RelationConfigImpl.JOIN_NAME:
        return this._joinName !== void 0;
      case RelationConfigImpl.FETCH:
        return this._fetch !== FetchMode.LAZY;
      case RelationConfigImpl.CASCADE_ALL:
        return this._cascadeAll !== false;
      case RelationConfigImpl.ORPHAN_REMOVAL:
        return this._orphanRemoval !== false;
      case RelationConfigImpl.MAPPED_BY:
        return this._mappedBy !== void 0;
      case RelationConfigImpl.BATCH:
        return this._batch !== false;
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
      case RelationConfigImpl.SELECTED:
        this._selected = true;
        return;
      case RelationConfigImpl.FEATURE:
        this._feature = void 0;
        return;
      case RelationConfigImpl.KIND:
        this._kind = RelationKind.ONE_TO_MANY;
        return;
      case RelationConfigImpl.JOIN_STRATEGY:
        this._joinStrategy = JoinStrategy.JOIN_COLUMN;
        return;
      case RelationConfigImpl.JOIN_NAME:
        this._joinName = void 0;
        return;
      case RelationConfigImpl.FETCH:
        this._fetch = FetchMode.LAZY;
        return;
      case RelationConfigImpl.CASCADE_ALL:
        this._cascadeAll = false;
        return;
      case RelationConfigImpl.ORPHAN_REMOVAL:
        this._orphanRemoval = false;
        return;
      case RelationConfigImpl.MAPPED_BY:
        this._mappedBy = void 0;
        return;
      case RelationConfigImpl.BATCH:
        this._batch = false;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class EormwizardFactory extends BasicEFactory {
  // Lazy singleton instance
  static _instance;
  static get eINSTANCE() {
    if (!this._instance) {
      this._instance = new EormwizardFactory();
    }
    return this._instance;
  }
  constructor() {
    super();
    this.setEPackage(EormwizardPackage.eINSTANCE);
  }
  /**
   * Create a new EormSetup instance
   */
  createEormSetup() {
    return new EormSetupImpl();
  }
  /**
   * Create a new EntityConfig instance
   */
  createEntityConfig() {
    return new EntityConfigImpl();
  }
  /**
   * Create a new AttributeConfig instance
   */
  createAttributeConfig() {
    return new AttributeConfigImpl();
  }
  /**
   * Create a new RelationConfig instance
   */
  createRelationConfig() {
    return new RelationConfigImpl();
  }
  /**
   * Create an instance of the given class
   */
  create(eClass) {
    switch (eClass.getName()) {
      case "EormSetup":
        return this.createEormSetup();
      case "EntityConfig":
        return this.createEntityConfig();
      case "AttributeConfig":
        return this.createAttributeConfig();
      case "RelationConfig":
        return this.createRelationConfig();
      default:
        throw new Error(`Unknown class: ${eClass.getName()}`);
    }
  }
}

const ENUMS = {
  AttributeRole: ["BASIC", "ID", "VERSION"],
  IdStrategy: ["NONE", "SEQUENCE", "UUID", "IDENTITY", "TABLE"],
  InheritanceStrategy: ["NONE", "SINGLE_TABLE", "JOINED", "TABLE_PER_CLASS"],
  RelationKind: ["ONE_TO_ONE", "ONE_TO_MANY", "MANY_TO_ONE", "MANY_TO_MANY"],
  JoinStrategy: ["JOIN_COLUMN", "JOIN_TABLE"],
  FetchMode: ["LAZY", "EAGER"]
};
const ATTRIBUTE_TYPES = {
  EormSetup: {
    mappingName: "EString",
    schema: "EString",
    delimitedIdentifiers: "EBoolean"
  },
  EntityConfig: {
    selected: "EBoolean",
    entityName: "EString",
    tableName: "EString",
    inheritance: "InheritanceStrategy",
    discriminatorColumn: "EString"
  },
  AttributeConfig: {
    selected: "EBoolean",
    role: "AttributeRole",
    columnName: "EString",
    nullable: "EBoolean",
    unique: "EBoolean",
    length: "EInt",
    idStrategy: "IdStrategy",
    sequenceName: "EString"
  },
  RelationConfig: {
    selected: "EBoolean",
    kind: "RelationKind",
    joinStrategy: "JoinStrategy",
    joinName: "EString",
    fetch: "FetchMode",
    cascadeAll: "EBoolean",
    orphanRemoval: "EBoolean",
    mappedBy: "EString",
    batch: "EBoolean"
  }
};
let applied = false;
function fixupWizardPackage() {
  const pkg = EormwizardPackage.eINSTANCE;
  if (applied) return pkg;
  applied = true;
  for (const [name, literals] of Object.entries(ENUMS)) {
    if (pkg.getEClassifier(name)) continue;
    const eEnum = new BasicEEnum();
    eEnum.setName(name);
    literals.forEach((literalName, value) => {
      const literal = new BasicEEnumLiteral();
      literal.setName(literalName);
      literal.setLiteral(literalName);
      literal.setValue(value);
      eEnum.getELiterals().push(literal);
    });
    pkg.getEClassifiers().push(eEnum);
  }
  const ecore = getEcorePackage();
  for (const [className, features] of Object.entries(ATTRIBUTE_TYPES)) {
    const eClass = pkg.getEClassifier(className);
    if (!eClass) throw new Error(`Wizard-Fixup: Klasse ${className} fehlt im Package`);
    for (const [featureName, typeName] of Object.entries(features)) {
      const feature = eClass.getEStructuralFeature(featureName);
      if (!feature) throw new Error(`Wizard-Fixup: Feature ${className}.${featureName} fehlt`);
      if (feature.getEType()) continue;
      const type = ecore.getEClassifier(typeName) ?? pkg.getEClassifier(typeName);
      if (!type) throw new Error(`Wizard-Fixup: Typ ${typeName} nicht auflösbar`);
      feature.setEType(type);
    }
  }
  return pkg;
}

const eormXml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ecore:EPackage xmi:version=\"2.0\" xmlns:xmi=\"http://www.omg.org/XMI\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:ecore=\"http://www.eclipse.org/emf/2002/Ecore\" name=\"eorm\" nsURI=\"https://eclipse.org/fennec/persistence/eorm/1.0.0\"\n    nsPrefix=\"eorm\">\n  <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n    <details key=\"documentation\" value=\"&#xA;&#xA;       This is the XML Schema for the persistence object/relational &#xA;       mapping file.&#xA;       The file may be named &quot;META-INF/orm.xml&quot; in the persistence &#xA;       archive or it may be named some other name which would be &#xA;       used to locate the file as resource on the classpath.&#xA;&#xA;       Object/relational mapping files must indicate the object/relational&#xA;       mapping file schema by using the persistence namespace:&#xA;&#xA;       https://jakarta.ee/xml/ns/persistence/orm&#xA;&#xA;       and indicate the version of the schema by&#xA;       using the version element as shown below:&#xA;&#xA;      &lt;entity-mappings xmlns=&quot;https://jakarta.ee/xml/ns/persistence/orm&quot;&#xA;        xmlns:xsi=&quot;http://www.w3.org/2001/XMLSchema-instance&quot;&#xA;        xsi:schemaLocation=&quot;https://jakarta.ee/xml/ns/persistence/orm&#xA;          https://jakarta.ee/xml/ns/persistence/orm/orm_3_1.xsd&quot;&#xA;        version=&quot;3.1&quot;>&#xA;          ...&#xA;      &lt;/entity-mappings>&#xA;&#xA;&#xA;     \"/>\n    <details key=\"modelName\" value=\"EORM\"/>\n    <details key=\"copyrightText\" value=\"Copyright (c) 2026 Contributors to the Eclipse Foundation.&#xA;&#xA;This program and the accompanying materials are made&#xA;available under the terms of the Eclipse Public License 2.0&#xA;which is available at https://www.eclipse.org/legal/epl-2.0/&#xA;&#xA;SPDX-License-Identifier: EPL-2.0&#xA;&#xA;Contributors:&#xA;  Data In Motion Consulting - initial implementation\"/>\n    <details key=\"oSGiCompatible\" value=\"true\"/>\n    <details key=\"basePackage\" value=\"org.eclipse.fennec.persistence\"/>\n    <details key=\"fileExtensions\" value=\"eorm\"/>\n    <details key=\"resource\" value=\"XMI\"/>\n    <details key=\"prefix\" value=\"EORM\"/>\n  </eAnnotations>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"AccessType\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        This element determines how the persistence provider accesses the&#xA;        state of an entity or embedded object.&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"access-type\"/>\n    </eAnnotations>\n    <eLiterals name=\"PROPERTY\"/>\n    <eLiterals name=\"FIELD\" value=\"1\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"AccessTypeObject\" instanceClassName=\"org.eclipse.emf.common.util.Enumerator\">\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"access-type:Object\"/>\n      <details key=\"baseType\" value=\"access-type\"/>\n    </eAnnotations>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"AssociationOverride\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE, METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface AssociationOverride {&#xA;          String name();&#xA;          JoinColumn[] joinColumns() default{};&#xA;          JoinTable joinTable() default @JoinTable;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"association-override\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"joinColumn\" upperBound=\"-1\"\n        eType=\"#//JoinColumn\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"join-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"foreignKey\" eType=\"#//ForeignKey\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"foreign-key\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"joinTable\" eType=\"#//JoinTable\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"join-table\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"AttributeOverride\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE, METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface AttributeOverride {&#xA;          String name();&#xA;          Column column();&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"attribute-override\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"column\" lowerBound=\"1\"\n        eType=\"#//Column\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Attributes\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        This element contains the entity field or property mappings.&#xA;        It may be sparsely populated to include only a subset of the&#xA;        fields or properties. If metadata-complete for the entity is true&#xA;        then the remainder of the attributes will be defaulted according&#xA;        to the default rules.&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"attributes\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"id\" upperBound=\"-1\" eType=\"#//Id\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"id\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"embeddedId\" eType=\"#//EmbeddedId\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"embedded-id\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"basic\" upperBound=\"-1\"\n        eType=\"#//Basic\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"basic\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"version\" upperBound=\"-1\"\n        eType=\"#//Version\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"version\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"manyToOne\" upperBound=\"-1\"\n        eType=\"#//ManyToOne\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"many-to-one\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"oneToMany\" upperBound=\"-1\"\n        eType=\"#//OneToMany\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"one-to-many\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"oneToOne\" upperBound=\"-1\"\n        eType=\"#//OneToOne\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"one-to-one\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"manyToMany\" upperBound=\"-1\"\n        eType=\"#//ManyToMany\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"many-to-many\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"elementCollection\" upperBound=\"-1\"\n        eType=\"#//ElementCollection\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"element-collection\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"embedded\" upperBound=\"-1\"\n        eType=\"#//Embedded\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"embedded\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"transient\" upperBound=\"-1\"\n        eType=\"#//Transient\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"transient\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Basic\" eSuperTypes=\"#//SimpleBase\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface Basic {&#xA;          FetchType fetch() default EAGER;&#xA;          boolean optional() default true;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"basic\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"optional\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"optional\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"CascadeType\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        public enum CascadeType { ALL, PERSIST, MERGE, REMOVE, REFRESH, DETACH};&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"cascade-type\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"cascadeAll\" eType=\"#//EmptyType\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"cascade-all\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"cascadePersist\" eType=\"#//EmptyType\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"cascade-persist\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"cascadeMerge\" eType=\"#//EmptyType\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"cascade-merge\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"cascadeRemove\" eType=\"#//EmptyType\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"cascade-remove\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"cascadeRefresh\" eType=\"#//EmptyType\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"cascade-refresh\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"cascadeDetach\" eType=\"#//EmptyType\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"cascade-detach\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"CollectionTable\" eSuperTypes=\"#//Table\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface CollectionTable {&#xA;          String name() default &quot;&quot;;&#xA;          String catalog() default &quot;&quot;;&#xA;          String schema() default &quot;&quot;;&#xA;          JoinColumn[] joinColumns() default {};&#xA;          UniqueConstraint[] uniqueConstraints() default {};&#xA;          Index[] indexes() default {};&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"collection-table\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"joinColumn\" upperBound=\"-1\"\n        eType=\"#//JoinColumn\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"join-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"foreignKey\" eType=\"#//ForeignKey\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"foreign-key\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Column\" eSuperTypes=\"#//BaseColumn\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface Column {&#xA;          String name() default &quot;&quot;;&#xA;          boolean unique() default false;&#xA;          boolean nullable() default true;&#xA;          boolean insertable() default true;&#xA;          boolean updatable() default true;&#xA;          String columnDefinition() default &quot;&quot;;&#xA;          String table() default &quot;&quot;;&#xA;          int length() default 255;&#xA;          int precision() default 0; // decimal precision&#xA;          int scale() default 0; // decimal scale&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"column\"/>\n      <details key=\"kind\" value=\"empty\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"length\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Int\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"length\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"precision\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Int\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"precision\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"scale\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Int\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"scale\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"table\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"table\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"unique\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"unique\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ColumnResult\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({}) @Retention(RUNTIME)&#xA;        public @interface ColumnResult {&#xA;          String name();&#xA;          Class type() default void.class;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"column-result\"/>\n      <details key=\"kind\" value=\"empty\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"class\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"class\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"ConstraintMode\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;       public enum ConstraintMode {CONSTRAINT, NO_CONSTRAINT, PROVIDER_DEFAULT};&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"constraint-mode\"/>\n    </eAnnotations>\n    <eLiterals name=\"CONSTRAINT\"/>\n    <eLiterals name=\"NOCONSTRAINT\" value=\"1\" literal=\"NO_CONSTRAINT\"/>\n    <eLiterals name=\"PROVIDERDEFAULT\" value=\"2\" literal=\"PROVIDER_DEFAULT\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"ConstraintModeObject\" instanceClassName=\"org.eclipse.emf.common.util.Enumerator\">\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"constraint-mode:Object\"/>\n      <details key=\"baseType\" value=\"constraint-mode\"/>\n    </eAnnotations>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ConstructorResult\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({}) @Retention(RUNTIME)&#xA;        public @interface ConstructorResult {&#xA;          Class targetClass();&#xA;          ColumnResult[] columns();&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"constructor-result\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"column\" lowerBound=\"1\"\n        upperBound=\"-1\" eType=\"#//ColumnResult\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"targetClass\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"target-class\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Convert\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE, METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface Convert {&#xA;          Class converter() default void.class;&#xA;          String attributeName() default &quot;&quot;;&#xA;          boolean disableConversion() default false;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"convert\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"attributeName\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"attribute-name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"converter\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"converter\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"disableConversion\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"disable-conversion\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Converter\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE, METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface Converter {&#xA;          boolean autoApply() default false;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"converter\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"autoApply\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"auto-apply\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"class\" lowerBound=\"1\" eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EClass\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"class\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"DiscriminatorColumn\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE}) @Retention(RUNTIME)&#xA;        public @interface DiscriminatorColumn {&#xA;          String name() default &quot;DTYPE&quot;;&#xA;          DiscriminatorType discriminatorType() default STRING;&#xA;          String columnDefinition() default &quot;&quot;;&#xA;          int length() default 31;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"discriminator-column\"/>\n      <details key=\"kind\" value=\"empty\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"columnDefinition\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"column-definition\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"discriminatorType\" eType=\"#//DiscriminatorType\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"discriminator-type\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"length\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Int\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"length\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"DiscriminatorType\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        public enum DiscriminatorType { STRING, CHAR, INTEGER };&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"discriminator-type\"/>\n    </eAnnotations>\n    <eLiterals name=\"STRING\"/>\n    <eLiterals name=\"CHAR\" value=\"1\"/>\n    <eLiterals name=\"INTEGER\" value=\"2\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"DiscriminatorTypeObject\" instanceClassName=\"org.eclipse.emf.common.util.Enumerator\">\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"discriminator-type:Object\"/>\n      <details key=\"baseType\" value=\"discriminator-type\"/>\n    </eAnnotations>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"DiscriminatorValue\" instanceClassName=\"java.lang.String\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE}) @Retention(RUNTIME)&#xA;        public @interface DiscriminatorValue {&#xA;          String value();&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"discriminator-value\"/>\n      <details key=\"baseType\" value=\"http://www.eclipse.org/emf/2003/XMLType#string\"/>\n    </eAnnotations>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"DocumentRoot\">\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"\"/>\n      <details key=\"kind\" value=\"mixed\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"mixed\" unique=\"false\" upperBound=\"-1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EFeatureMapEntry\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"elementWildcard\"/>\n        <details key=\"name\" value=\":mixed\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"xMLNSPrefixMap\" upperBound=\"-1\"\n        eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EStringToStringMapEntry\"\n        transient=\"true\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"xmlns:prefix\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"xSISchemaLocation\" upperBound=\"-1\"\n        eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EStringToStringMapEntry\"\n        transient=\"true\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"xsi:schemaLocation\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"entityMappings\" upperBound=\"-2\"\n        eType=\"#//EntityMappings\" volatile=\"true\" transient=\"true\" derived=\"true\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"entity-mappings\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ElementCollection\" eSuperTypes=\"#//SimpleBase\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface ElementCollection {&#xA;          Class targetClass() default void.class;&#xA;          FetchType fetch() default LAZY;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"element-collection\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"orderBy\" eType=\"#//OrderBy\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"order-by\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"orderColumn\" eType=\"#//OrderColumn\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"order-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKey\" eType=\"#//MapKey\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKeyClass\" eType=\"#//MapKeyClass\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-class\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"mapKeyTemporal\" eType=\"#//Temporal\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-temporal\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"mapKeyEnumerated\" eType=\"#//Enumerated\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-enumerated\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKeyAttributeOverride\"\n        upperBound=\"-1\" eType=\"#//AttributeOverride\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-attribute-override\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKeyConvert\" upperBound=\"-1\"\n        eType=\"#//Convert\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-convert\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKeyColumn\" eType=\"#//MapKeyColumn\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKeyJoinColumn\" upperBound=\"-1\"\n        eType=\"#//MapKeyJoinColumn\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-join-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKeyForeignKey\" eType=\"#//ForeignKey\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-foreign-key\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"attributeOverride\" upperBound=\"-1\"\n        eType=\"#//AttributeOverride\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"attribute-override\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"associationOverride\" upperBound=\"-1\"\n        eType=\"#//AssociationOverride\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"association-override\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"collectionTable\" eType=\"#//CollectionTable\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"collection-table\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"targetClass\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"target-class\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Embeddable\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        Defines the settings and mappings for embeddable objects. Is &#xA;        allowed to be sparsely populated and used in conjunction with &#xA;        the annotations. Alternatively, the metadata-complete attribute &#xA;        can be used to indicate that no annotations are to be processed &#xA;        in the class. If this is the case then the defaulting rules will &#xA;        be recursively applied.&#xA;&#xA;        @Target({TYPE}) @Retention(RUNTIME)&#xA;        public @interface Embeddable {}&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"embeddable\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"attributes\" eType=\"#//EmbeddableAttributes\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"attributes\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"access\" eType=\"#//AccessType\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"access\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"class\" lowerBound=\"1\" eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EClass\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"class\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"metadataComplete\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"metadata-complete\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"EmbeddableAttributes\">\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"embeddable-attributes\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"basic\" upperBound=\"-1\"\n        eType=\"#//Basic\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"basic\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"manyToOne\" upperBound=\"-1\"\n        eType=\"#//ManyToOne\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"many-to-one\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"oneToMany\" upperBound=\"-1\"\n        eType=\"#//OneToMany\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"one-to-many\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"oneToOne\" upperBound=\"-1\"\n        eType=\"#//OneToOne\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"one-to-one\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"manyToMany\" upperBound=\"-1\"\n        eType=\"#//ManyToMany\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"many-to-many\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"elementCollection\" upperBound=\"-1\"\n        eType=\"#//ElementCollection\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"element-collection\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"embedded\" upperBound=\"-1\"\n        eType=\"#//Embedded\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"embedded\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"transient\" upperBound=\"-1\"\n        eType=\"#//Transient\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"transient\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Embedded\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface Embedded {}&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"embedded\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"attributeOverride\" upperBound=\"-1\"\n        eType=\"#//AttributeOverride\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"attribute-override\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"associationOverride\" upperBound=\"-1\"\n        eType=\"#//AssociationOverride\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"association-override\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"convert\" upperBound=\"-1\"\n        eType=\"#//Convert\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"convert\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"access\" eType=\"#//AccessType\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"access\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"EmbeddedId\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface EmbeddedId {}&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"embedded-id\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"attributeOverride\" upperBound=\"-1\"\n        eType=\"#//AttributeOverride\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"attribute-override\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"access\" eType=\"#//AccessType\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"access\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"EmptyType\">\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"emptyType\"/>\n      <details key=\"kind\" value=\"empty\"/>\n    </eAnnotations>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Entity\" eSuperTypes=\"#//EORMElement\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        Defines the settings and mappings for an entity. Is allowed to be&#xA;        sparsely populated and used in conjunction with the annotations.&#xA;        Alternatively, the metadata-complete attribute can be used to &#xA;        indicate that no annotations on the entity class (and its fields&#xA;        or properties) are to be processed. If this is the case then &#xA;        the defaulting rules for the entity and its subelements will &#xA;        be recursively applied.&#xA;&#xA;        @Target(TYPE) @Retention(RUNTIME)&#xA;          public @interface Entity {&#xA;          String name() default &quot;&quot;;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"entity\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"table\" eType=\"#//Table\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"table\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"secondaryTable\" upperBound=\"-1\"\n        eType=\"#//SecondaryTable\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"secondary-table\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"primaryKeyJoinColumn\" upperBound=\"-1\"\n        eType=\"#//PrimaryKeyJoinColumn\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"primary-key-join-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"primaryKeyForeignKey\" eType=\"#//ForeignKey\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"primary-key-foreign-key\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"idClass\" eType=\"#//IdClass\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"id-class\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"inheritance\" eType=\"#//Inheritance\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"inheritance\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"discriminatorValue\" eType=\"#//DiscriminatorValue\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"discriminator-value\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"discriminatorColumn\" eType=\"#//DiscriminatorColumn\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"discriminator-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"sequenceGenerator\" eType=\"#//SequenceGenerator\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"sequence-generator\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"tableGenerator\" eType=\"#//TableGenerator\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"table-generator\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"namedQuery\" upperBound=\"-1\"\n        eType=\"#//NamedQuery\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"named-query\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"namedNativeQuery\" upperBound=\"-1\"\n        eType=\"#//NamedNativeQuery\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"named-native-query\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"namedStoredProcedureQuery\"\n        upperBound=\"-1\" eType=\"#//NamedStoredProcedureQuery\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"named-stored-procedure-query\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"sqlResultSetMapping\" upperBound=\"-1\"\n        eType=\"#//SqlResultSetMapping\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"sql-result-set-mapping\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"excludeDefaultListeners\"\n        eType=\"#//EmptyType\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"exclude-default-listeners\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"excludeSuperclassListeners\"\n        eType=\"#//EmptyType\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"exclude-superclass-listeners\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"entityListeners\" eType=\"#//EntityListeners\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"entity-listeners\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"prePersist\" eType=\"#//PrePersist\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"pre-persist\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"postPersist\" eType=\"#//PostPersist\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"post-persist\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"preRemove\" eType=\"#//PreRemove\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"pre-remove\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"postRemove\" eType=\"#//PostRemove\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"post-remove\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"preUpdate\" eType=\"#//PreUpdate\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"pre-update\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"postUpdate\" eType=\"#//PostUpdate\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"post-update\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"postLoad\" eType=\"#//PostLoad\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"post-load\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"attributeOverride\" upperBound=\"-1\"\n        eType=\"#//AttributeOverride\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"attribute-override\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"associationOverride\" upperBound=\"-1\"\n        eType=\"#//AssociationOverride\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"association-override\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"convert\" upperBound=\"-1\"\n        eType=\"#//Convert\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"convert\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"namedEntityGraph\" upperBound=\"-1\"\n        eType=\"#//NamedEntityGraph\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"named-entity-graph\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"attributes\" eType=\"#//Attributes\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"attributes\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"access\" eType=\"#//AccessType\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"access\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"cacheable\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"cacheable\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"metadataComplete\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"metadata-complete\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"class\" lowerBound=\"1\" eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EClassifier\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"class\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"EntityListener\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        Defines an entity listener to be invoked at lifecycle events&#xA;        for the entities that list this listener.&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"entity-listener\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"prePersist\" eType=\"#//PrePersist\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"pre-persist\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"postPersist\" eType=\"#//PostPersist\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"post-persist\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"preRemove\" eType=\"#//PreRemove\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"pre-remove\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"postRemove\" eType=\"#//PostRemove\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"post-remove\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"preUpdate\" eType=\"#//PreUpdate\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"pre-update\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"postUpdate\" eType=\"#//PostUpdate\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"post-update\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"postLoad\" eType=\"#//PostLoad\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"post-load\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"class\" lowerBound=\"1\" eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EClass\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"class\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"EntityListeners\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE}) @Retention(RUNTIME)&#xA;        public @interface EntityListeners {&#xA;          Class[] value();&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"entity-listeners\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"entityListener\" upperBound=\"-1\"\n        eType=\"#//EntityListener\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"entity-listener\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"EntityMappings\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        The entity-mappings element is the root element of a mapping&#xA;        file. It contains the following four types of elements:&#xA;&#xA;        1. The persistence-unit-metadata element contains metadata&#xA;        for the entire persistence unit. It is undefined if this element&#xA;        occurs in multiple mapping files within the same persistence unit.&#xA;        &#xA;        2. The package, schema, catalog and access elements apply to all of&#xA;        the entity, mapped-superclass and embeddable elements defined in&#xA;        the same file in which they occur.&#xA;&#xA;        3. The sequence-generator, table-generator, converter, named-query,&#xA;        named-native-query, named-stored-procedure-query, and &#xA;        sql-result-set-mapping elements are global to the persistence&#xA;        unit. It is undefined to have more than one sequence-generator&#xA;        or table-generator of the same name in the same or different&#xA;        mapping files in a persistence unit. It is undefined to have&#xA;        more than one named-query, named-native-query, sql-result-set-mapping,&#xA;        or named-stored-procedure-query of the same name in the same &#xA;        or different mapping files in a persistence unit.  It is also&#xA;        undefined to have more than one converter for the same target&#xA;        type in the same or different mapping files in a persistence unit.&#xA;&#xA;        4. The entity, mapped-superclass and embeddable elements each define&#xA;        the mapping information for a managed persistent class. The mapping&#xA;        information contained in these elements may be complete or it may&#xA;        be partial.&#xA;&#xA;        \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"entity-mappings_._type\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"persistenceUnitMetadata\"\n        eType=\"#//PersistenceUnitMetadata\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"persistence-unit-metadata\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"package\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"package\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"schema\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"schema\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"catalog\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"catalog\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"access\" eType=\"#//AccessType\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"access\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"sequenceGenerator\" upperBound=\"-1\"\n        eType=\"#//SequenceGenerator\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"sequence-generator\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"tableGenerator\" upperBound=\"-1\"\n        eType=\"#//TableGenerator\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"table-generator\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"namedQuery\" upperBound=\"-1\"\n        eType=\"#//NamedQuery\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"named-query\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"namedNativeQuery\" upperBound=\"-1\"\n        eType=\"#//NamedNativeQuery\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"named-native-query\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"namedStoredProcedureQuery\"\n        upperBound=\"-1\" eType=\"#//NamedStoredProcedureQuery\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"named-stored-procedure-query\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"sqlResultSetMapping\" upperBound=\"-1\"\n        eType=\"#//SqlResultSetMapping\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"sql-result-set-mapping\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mappedSuperclass\" upperBound=\"-1\"\n        eType=\"#//MappedSuperclass\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"mapped-superclass\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"entity\" upperBound=\"-1\"\n        eType=\"#//Entity\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"entity\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"embeddable\" upperBound=\"-1\"\n        eType=\"#//Embeddable\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"embeddable\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"converter\" upperBound=\"-1\"\n        eType=\"#//Converter\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"converter\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"version\" lowerBound=\"1\"\n        eType=\"#//VersionType\" defaultValueLiteral=\"3.1\" unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"version\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"\n        iD=\"true\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"EntityResult\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({}) @Retention(RUNTIME)&#xA;        public @interface EntityResult {&#xA;          Class entityClass();&#xA;          FieldResult[] fields() default {};&#xA;          String discriminatorColumn() default &quot;&quot;;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"entity-result\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"fieldResult\" upperBound=\"-1\"\n        eType=\"#//FieldResult\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"field-result\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"discriminatorColumn\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"discriminator-column\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"entityClass\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"entity-class\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"Enumerated\" instanceClassName=\"org.eclipse.emf.common.util.Enumerator\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface Enumerated {&#xA;          EnumType value() default ORDINAL;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"enumerated\"/>\n      <details key=\"baseType\" value=\"enum-type\"/>\n    </eAnnotations>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"EnumType\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        public enum EnumType {&#xA;          ORDINAL,&#xA;          STRING&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"enum-type\"/>\n    </eAnnotations>\n    <eLiterals name=\"ORDINAL\"/>\n    <eLiterals name=\"STRING\" value=\"1\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"EnumTypeObject\" instanceClassName=\"org.eclipse.emf.common.util.Enumerator\">\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"enum-type:Object\"/>\n      <details key=\"baseType\" value=\"enum-type\"/>\n    </eAnnotations>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"FetchType\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        public enum FetchType { LAZY, EAGER };&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"fetch-type\"/>\n    </eAnnotations>\n    <eLiterals name=\"LAZY\"/>\n    <eLiterals name=\"EAGER\" value=\"1\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"FetchTypeObject\" instanceClassName=\"org.eclipse.emf.common.util.Enumerator\">\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"fetch-type:Object\"/>\n      <details key=\"baseType\" value=\"fetch-type\"/>\n    </eAnnotations>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"FieldResult\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({}) @Retention(RUNTIME)&#xA;        public @interface FieldResult {&#xA;          String name();&#xA;          String column();&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"field-result\"/>\n      <details key=\"kind\" value=\"empty\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"column\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"column\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ForeignKey\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({}) @Retention(RUNTIME)&#xA;        public @interface ForeignKey {&#xA;          String name() default &quot;&quot;;&#xA;&#x9;  ConstraintMode value() default CONSTRAINT;&#xA;          String foreign-key-definition() default &quot;&quot;;&#xA;&#xA;        Note that the elements that embed the use of the annotation&#xA;        default this use as @ForeignKey(PROVIDER_DEFAULT).&#xA;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"foreign-key\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"constraintMode\" eType=\"#//ConstraintMode\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"constraint-mode\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"foreignKeyDefinition\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"foreign-key-definition\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"GeneratedValue\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface GeneratedValue {&#xA;          GenerationType strategy() default AUTO;&#xA;          String generator() default &quot;&quot;;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"generated-value\"/>\n      <details key=\"kind\" value=\"empty\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"generator\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"generator\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"strategy\" eType=\"#//GenerationType\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"strategy\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"GenerationType\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        public enum GenerationType { TABLE, SEQUENCE, IDENTITY, UUID, AUTO };&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"generation-type\"/>\n    </eAnnotations>\n    <eLiterals name=\"TABLE\"/>\n    <eLiterals name=\"SEQUENCE\" value=\"1\"/>\n    <eLiterals name=\"IDENTITY\" value=\"2\"/>\n    <eLiterals name=\"UUID\" value=\"3\"/>\n    <eLiterals name=\"AUTO\" value=\"4\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"GenerationTypeObject\" instanceClassName=\"org.eclipse.emf.common.util.Enumerator\">\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"generation-type:Object\"/>\n      <details key=\"baseType\" value=\"generation-type\"/>\n    </eAnnotations>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ENamedBase\" eSuperTypes=\"#//EORMElement\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"access\" eType=\"#//AccessType\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"access\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Base\" eSuperTypes=\"#//ENamedBase\">\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"column\" eType=\"#//Column\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"temporal\" eType=\"#//Temporal\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"temporal\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"BaseRef\" eSuperTypes=\"#//ENamedBase\">\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"cascade\" eType=\"#//CascadeType\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"cascade\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"fetch\" eType=\"#//FetchType\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"fetch\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"foreignKey\" eType=\"#//ForeignKey\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"foreign-key\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"joinTable\" eType=\"#//JoinTable\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"join-table\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"optional\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        defaultValueLiteral=\"false\" unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"optional\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"batch\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\"\n        defaultValueLiteral=\"false\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Enables batch fetching for multi-value references when they have the fetch-type LAZY\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Id\" eSuperTypes=\"#//Base\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface Id {}&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"id\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"generatedValue\" eType=\"#//GeneratedValue\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"generated-value\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"tableGenerator\" eType=\"#//TableGenerator\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"table-generator\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"sequenceGenerator\" eType=\"#//SequenceGenerator\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"sequence-generator\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"IdClass\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE}) @Retention(RUNTIME)&#xA;        public @interface IdClass {&#xA;          Class value();&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"id-class\"/>\n      <details key=\"kind\" value=\"empty\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"class\" lowerBound=\"1\" eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EClass\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"class\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Index\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({}) @Retention(RUNTIME)&#xA;        public @interface Index {&#xA;          String name() default &quot;&quot;;&#xA;          String columnList();&#xA;          boolean unique() default false;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"index\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"columnList\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"column-list\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"unique\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"unique\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Inheritance\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE}) @Retention(RUNTIME)&#xA;        public @interface Inheritance {&#xA;          InheritanceType strategy() default SINGLE_TABLE;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"inheritance\"/>\n      <details key=\"kind\" value=\"empty\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"strategy\" eType=\"#//InheritanceType\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"strategy\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"InheritanceType\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        public enum InheritanceType&#xA;          { SINGLE_TABLE, JOINED, TABLE_PER_CLASS};&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"inheritance-type\"/>\n    </eAnnotations>\n    <eLiterals name=\"SINGLETABLE\" literal=\"SINGLE_TABLE\"/>\n    <eLiterals name=\"JOINED\" value=\"1\"/>\n    <eLiterals name=\"TABLEPERCLASS\" value=\"2\" literal=\"TABLE_PER_CLASS\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"InheritanceTypeObject\" instanceClassName=\"org.eclipse.emf.common.util.Enumerator\">\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"inheritance-type:Object\"/>\n      <details key=\"baseType\" value=\"inheritance-type\"/>\n    </eAnnotations>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"JoinColumn\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface JoinColumn {&#xA;          String name() default &quot;&quot;;&#xA;          String referencedColumnName() default &quot;&quot;;&#xA;          boolean unique() default false;&#xA;          boolean nullable() default true;&#xA;          boolean insertable() default true;&#xA;          boolean updatable() default true;&#xA;          String columnDefinition() default &quot;&quot;;&#xA;          String table() default &quot;&quot;;&#xA;          ForeignKey foreignKey() default @ForeignKey();&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"join-column\"/>\n      <details key=\"kind\" value=\"empty\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"columnDefinition\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"column-definition\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"insertable\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        defaultValueLiteral=\"true\" unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"insertable\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"nullable\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        defaultValueLiteral=\"true\" unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"nullable\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"referencedColumnName\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"referenced-column-name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"table\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"table\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"unique\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        defaultValueLiteral=\"false\" unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"unique\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"updatable\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        defaultValueLiteral=\"true\" unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"updatable\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"JoinTable\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface JoinTable {&#xA;          String name() default &quot;&quot;;&#xA;          String catalog() default &quot;&quot;;&#xA;          String schema() default &quot;&quot;;&#xA;          JoinColumn[] joinColumns() default {};&#xA;          JoinColumn[] inverseJoinColumns() default {};&#xA;          UniqueConstraint[] uniqueConstraints() default {};&#xA;          Index[] indexes() default {};&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"join-table\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"joinColumn\" upperBound=\"-1\"\n        eType=\"#//JoinColumn\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"join-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"foreignKey\" eType=\"#//ForeignKey\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"foreign-key\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"inverseJoinColumn\" upperBound=\"-1\"\n        eType=\"#//JoinColumn\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"inverse-join-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"inverseForeignKey\" eType=\"#//ForeignKey\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"inverse-foreign-key\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"uniqueConstraint\" upperBound=\"-1\"\n        eType=\"#//UniqueConstraint\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"unique-constraint\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"index\" upperBound=\"-1\"\n        eType=\"#//Index\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"index\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"catalog\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"catalog\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"schema\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"schema\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Lob\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface Lob {}&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"lob\"/>\n      <details key=\"kind\" value=\"empty\"/>\n    </eAnnotations>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"LockModeType\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        public enum LockModeType { READ, WRITE, OPTIMISTIC, OPTIMISTIC_FORCE_INCREMENT, PESSIMISTIC_READ, PESSIMISTIC_WRITE, PESSIMISTIC_FORCE_INCREMENT, NONE};&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"lock-mode-type\"/>\n    </eAnnotations>\n    <eLiterals name=\"READ\"/>\n    <eLiterals name=\"WRITE\" value=\"1\"/>\n    <eLiterals name=\"OPTIMISTIC\" value=\"2\"/>\n    <eLiterals name=\"OPTIMISTICFORCEINCREMENT\" value=\"3\" literal=\"OPTIMISTIC_FORCE_INCREMENT\"/>\n    <eLiterals name=\"PESSIMISTICREAD\" value=\"4\" literal=\"PESSIMISTIC_READ\"/>\n    <eLiterals name=\"PESSIMISTICWRITE\" value=\"5\" literal=\"PESSIMISTIC_WRITE\"/>\n    <eLiterals name=\"PESSIMISTICFORCEINCREMENT\" value=\"6\" literal=\"PESSIMISTIC_FORCE_INCREMENT\"/>\n    <eLiterals name=\"NONE\" value=\"7\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"LockModeTypeObject\" instanceClassName=\"org.eclipse.emf.common.util.Enumerator\">\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"lock-mode-type:Object\"/>\n      <details key=\"baseType\" value=\"lock-mode-type\"/>\n    </eAnnotations>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ManyToMany\" eSuperTypes=\"#//MappedByRef\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface ManyToMany {&#xA;          Class targetEntity() default void.class;&#xA;          CascadeType[] cascade() default {};&#xA;          FetchType fetch() default LAZY;&#xA;          String mappedBy() default &quot;&quot;;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"many-to-many\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"orderBy\" eType=\"#//OrderBy\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"order-by\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"orderColumn\" eType=\"#//OrderColumn\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"order-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKey\" eType=\"#//MapKey\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKeyClass\" eType=\"#//MapKeyClass\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-class\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"mapKeyTemporal\" eType=\"#//Temporal\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-temporal\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"mapKeyEnumerated\" eType=\"#//Enumerated\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-enumerated\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKeyAttributeOverride\"\n        upperBound=\"-1\" eType=\"#//AttributeOverride\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-attribute-override\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKeyConvert\" upperBound=\"-1\"\n        eType=\"#//Convert\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-convert\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKeyColumn\" eType=\"#//MapKeyColumn\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKeyJoinColumn\" upperBound=\"-1\"\n        eType=\"#//MapKeyJoinColumn\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-join-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKeyForeignKey\" eType=\"#//ForeignKey\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-foreign-key\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"targetEntity\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"target-entity\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ManyToOne\" eSuperTypes=\"#//BaseRef\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface ManyToOne {&#xA;          Class targetEntity() default void.class;&#xA;          CascadeType[] cascade() default {};&#xA;          FetchType fetch() default EAGER;&#xA;          boolean optional() default true;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"many-to-one\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"joinColumn\" upperBound=\"-1\"\n        eType=\"#//JoinColumn\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"join-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"id\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"id\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"mapsId\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"maps-id\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"targetEntity\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"target-entity\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"MapKey\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface MapKey {&#xA;          String name() default &quot;&quot;;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"map-key\"/>\n      <details key=\"kind\" value=\"empty\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"MapKeyClass\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface MapKeyClass {&#xA;          Class value();&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"map-key-class\"/>\n      <details key=\"kind\" value=\"empty\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"class\" lowerBound=\"1\" eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EClass\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"class\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"MapKeyColumn\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface MapKeyColumn {&#xA;          String name() default &quot;&quot;;&#xA;          boolean unique() default false;&#xA;          boolean nullable() default false;&#xA;          boolean insertable() default true;&#xA;          boolean updatable() default true;&#xA;          String columnDefinition() default &quot;&quot;;&#xA;          String table() default &quot;&quot;;&#xA;          int length() default 255;&#xA;          int precision() default 0; // decimal precision&#xA;          int scale() default 0; // decimal scale&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"map-key-column\"/>\n      <details key=\"kind\" value=\"empty\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"columnDefinition\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"column-definition\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"insertable\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"insertable\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"length\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Int\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"length\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"nullable\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"nullable\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"precision\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Int\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"precision\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"scale\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Int\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"scale\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"table\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"table\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"unique\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"unique\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"updatable\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"updatable\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"MapKeyJoinColumn\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface MapKeyJoinColumn {&#xA;          String name() default &quot;&quot;;&#xA;          String referencedColumnName() default &quot;&quot;;&#xA;          boolean unique() default false;&#xA;          boolean nullable() default false;&#xA;          boolean insertable() default true;&#xA;          boolean updatable() default true;&#xA;          String columnDefinition() default &quot;&quot;;&#xA;          String table() default &quot;&quot;;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"map-key-join-column\"/>\n      <details key=\"kind\" value=\"empty\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"columnDefinition\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"column-definition\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"insertable\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"insertable\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"nullable\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"nullable\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"referencedColumnName\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"referenced-column-name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"table\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"table\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"unique\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"unique\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"updatable\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"updatable\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"MappedSuperclass\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        Defines the settings and mappings for a mapped superclass. Is &#xA;        allowed to be sparsely populated and used in conjunction with &#xA;        the annotations. Alternatively, the metadata-complete attribute &#xA;        can be used to indicate that no annotations are to be processed &#xA;        If this is the case then the defaulting rules will be recursively &#xA;        applied.&#xA;&#xA;        @Target(TYPE) @Retention(RUNTIME)&#xA;        public @interface MappedSuperclass{}&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"mapped-superclass\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"idClass\" eType=\"#//IdClass\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"id-class\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"excludeDefaultListeners\"\n        eType=\"#//EmptyType\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"exclude-default-listeners\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"excludeSuperclassListeners\"\n        eType=\"#//EmptyType\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"exclude-superclass-listeners\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"entityListeners\" eType=\"#//EntityListeners\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"entity-listeners\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"prePersist\" eType=\"#//PrePersist\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"pre-persist\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"postPersist\" eType=\"#//PostPersist\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"post-persist\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"preRemove\" eType=\"#//PreRemove\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"pre-remove\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"postRemove\" eType=\"#//PostRemove\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"post-remove\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"preUpdate\" eType=\"#//PreUpdate\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"pre-update\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"postUpdate\" eType=\"#//PostUpdate\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"post-update\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"postLoad\" eType=\"#//PostLoad\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"post-load\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"attributes\" eType=\"#//Attributes\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"attributes\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"access\" eType=\"#//AccessType\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"access\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"class\" lowerBound=\"1\" eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EClass\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"class\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"metadataComplete\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"metadata-complete\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"NamedAttributeNode\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({}) @Retention(RUNTIME)&#xA;        public @interface NamedAttributeNode {&#xA;          String value();&#xA;          String subgraph() default &quot;&quot;;&#xA;          String keySubgraph() default &quot;&quot;;&#xA;        }&#xA; &#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"named-attribute-node\"/>\n      <details key=\"kind\" value=\"empty\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"keySubgraph\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"key-subgraph\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"subgraph\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"subgraph\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"NamedEntityGraph\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE}) @Retention(RUNTIME)&#xA;        public @interface NamedEntityGraph {&#xA;          String name() default &quot;&quot;;&#xA;          NamedAttributeNode[] attributeNodes() default {};&#xA;          boolean includeAllAttributes() default false;&#xA;          NamedSubgraph[] subgraphs() default {};&#xA;          NamedSubGraph[] subclassSubgraphs() default {};&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"named-entity-graph\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"namedAttributeNode\" upperBound=\"-1\"\n        eType=\"#//NamedAttributeNode\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"named-attribute-node\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"subgraph\" upperBound=\"-1\"\n        eType=\"#//NamedSubgraph\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"subgraph\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"subclassSubgraph\" upperBound=\"-1\"\n        eType=\"#//NamedSubgraph\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"subclass-subgraph\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"includeAllAttributes\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"include-all-attributes\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"NamedNativeQuery\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE}) @Retention(RUNTIME)&#xA;        public @interface NamedNativeQuery {&#xA;          String name();&#xA;          String query();&#xA;          QueryHint[] hints() default {};&#xA;          Class resultClass() default void.class;&#xA;          String resultSetMapping() default &quot;&quot;; //named SqlResultSetMapping&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"named-native-query\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"query\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"query\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"hint\" upperBound=\"-1\" eType=\"#//QueryHint\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"hint\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"resultClass\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"result-class\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"resultSetMapping\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"result-set-mapping\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"NamedQuery\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE}) @Retention(RUNTIME)&#xA;        public @interface NamedQuery {&#xA;          String name();&#xA;          String query();&#xA;          LockModeType lockMode() default NONE;&#xA;          QueryHint[] hints() default {};&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"named-query\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"query\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"query\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"lockMode\" eType=\"#//LockModeType\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"lock-mode\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"hint\" upperBound=\"-1\" eType=\"#//QueryHint\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"hint\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"NamedStoredProcedureQuery\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE}) @Retention(RUNTIME)&#xA;        public @interface NamedStoredProcedureQuery {&#xA;          String name();&#xA;          String procedureName();&#xA;          StoredProcedureParameter[] parameters() default {};&#xA;          Class[] resultClasses() default {};&#xA;          String[] resultSetMappings() default{};&#xA;          QueryHint[] hints() default {};&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"named-stored-procedure-query\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"parameter\" upperBound=\"-1\"\n        eType=\"#//StoredProcedureParameter\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"parameter\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"resultClass\" unique=\"false\"\n        upperBound=\"-1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"result-class\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"resultSetMapping\" unique=\"false\"\n        upperBound=\"-1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"result-set-mapping\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"hint\" upperBound=\"-1\" eType=\"#//QueryHint\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"hint\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"procedureName\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"procedure-name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"NamedSubgraph\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({}) @Retention(RUNTIME)&#xA;        public @interface NamedSubgraph {&#xA;          String name();&#xA;          Class type() default void.class;&#xA;          NamedAttributeNode[] attributeNodes();&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"named-subgraph\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"namedAttributeNode\" upperBound=\"-1\"\n        eType=\"#//NamedAttributeNode\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"named-attribute-node\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"class\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"class\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"OneToMany\" eSuperTypes=\"#//MappedByRef\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface OneToMany {&#xA;          Class targetEntity() default void.class;&#xA;          CascadeType[] cascade() default {};&#xA;          FetchType fetch() default LAZY;&#xA;          String mappedBy() default &quot;&quot;;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"one-to-many\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"orderBy\" eType=\"#//OrderBy\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"order-by\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"orderColumn\" eType=\"#//OrderColumn\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"order-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKey\" eType=\"#//MapKey\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKeyClass\" eType=\"#//MapKeyClass\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-class\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"mapKeyTemporal\" eType=\"#//Temporal\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-temporal\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"mapKeyEnumerated\" eType=\"#//Enumerated\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-enumerated\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKeyAttributeOverride\"\n        upperBound=\"-1\" eType=\"#//AttributeOverride\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-attribute-override\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKeyConvert\" upperBound=\"-1\"\n        eType=\"#//Convert\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-convert\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKeyColumn\" eType=\"#//MapKeyColumn\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKeyJoinColumn\" upperBound=\"-1\"\n        eType=\"#//MapKeyJoinColumn\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-join-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"mapKeyForeignKey\" eType=\"#//ForeignKey\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"map-key-foreign-key\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"joinColumn\" upperBound=\"-1\"\n        eType=\"#//JoinColumn\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"join-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"orphanRemoval\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"orphan-removal\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"targetEntity\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"target-entity\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"OneToOne\" eSuperTypes=\"#//MappedByRef\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface OneToOne {&#xA;          Class targetEntity() default void.class;&#xA;          CascadeType[] cascade() default {};&#xA;          FetchType fetch() default EAGER;&#xA;          boolean optional() default true;&#xA;          String mappedBy() default &quot;&quot;;&#xA;          boolean orphanRemoval() default false;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"one-to-one\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"primaryKeyJoinColumn\" upperBound=\"-1\"\n        eType=\"#//PrimaryKeyJoinColumn\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"primary-key-join-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"primaryKeyForeignKey\" eType=\"#//ForeignKey\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"primary-key-foreign-key\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"joinColumn\" upperBound=\"-1\"\n        eType=\"#//JoinColumn\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"join-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"id\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"id\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"mapsId\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"maps-id\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"orphanRemoval\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"orphan-removal\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"targetEntity\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"target-entity\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"OrderBy\" instanceClassName=\"java.lang.String\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface OrderBy {&#xA;          String value() default &quot;&quot;;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"order-by\"/>\n      <details key=\"baseType\" value=\"http://www.eclipse.org/emf/2003/XMLType#string\"/>\n    </eAnnotations>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"OrderColumn\" eSuperTypes=\"#//BaseColumn\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface OrderColumn {&#xA;          String name() default &quot;&quot;;&#xA;          boolean nullable() default true;&#xA;          boolean insertable() default true;&#xA;          boolean updatable() default true;&#xA;          String columnDefinition() default &quot;&quot;;&#xA;         }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"order-column\"/>\n      <details key=\"kind\" value=\"empty\"/>\n    </eAnnotations>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"ParameterMode\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        public enum ParameterMode { IN, INOUT, OUT, REF_CURSOR};&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"parameter-mode\"/>\n    </eAnnotations>\n    <eLiterals name=\"IN\"/>\n    <eLiterals name=\"INOUT\" value=\"1\"/>\n    <eLiterals name=\"OUT\" value=\"2\"/>\n    <eLiterals name=\"REFCURSOR\" value=\"3\" literal=\"REF_CURSOR\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"ParameterModeObject\" instanceClassName=\"org.eclipse.emf.common.util.Enumerator\">\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"parameter-mode:Object\"/>\n      <details key=\"baseType\" value=\"parameter-mode\"/>\n    </eAnnotations>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"PersistenceUnitDefaults\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        These defaults are applied to the persistence unit as a whole &#xA;        unless they are overridden by local annotation or XML &#xA;        element settings. &#xA;        &#xA;        schema - Used as the schema for all tables, secondary tables, join&#xA;            tables, collection tables, sequence generators, and table &#xA;            generators that apply to the persistence unit&#xA;        catalog - Used as the catalog for all tables, secondary tables, join&#xA;            tables, collection tables, sequence generators, and table &#xA;            generators that apply to the persistence unit&#xA;        delimited-identifiers - Used to treat database identifiers as&#xA;            delimited identifiers.&#xA;        access - Used as the access type for all managed classes in&#xA;            the persistence unit&#xA;        cascade-persist - Adds cascade-persist to the set of cascade options&#xA;            in all entity relationships of the persistence unit&#xA;        entity-listeners - List of default entity listeners to be invoked &#xA;            on each entity in the persistence unit. &#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"persistence-unit-defaults\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"schema\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"schema\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"catalog\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"catalog\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"delimitedIdentifiers\" eType=\"#//EmptyType\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"delimited-identifiers\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"access\" eType=\"#//AccessType\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"access\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"cascadePersist\" eType=\"#//EmptyType\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"cascade-persist\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"entityListeners\" eType=\"#//EntityListeners\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"entity-listeners\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"PersistenceUnitMetadata\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        Metadata that applies to the persistence unit and not just to &#xA;        the mapping file in which it is contained. &#xA;&#xA;        If the xml-mapping-metadata-complete element is specified,&#xA;        the complete set of mapping metadata for the persistence unit &#xA;        is contained in the XML mapping files for the persistence unit.&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"persistence-unit-metadata\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"xmlMappingMetadataComplete\"\n        eType=\"#//EmptyType\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"xml-mapping-metadata-complete\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"persistenceUnitDefaults\"\n        eType=\"#//PersistenceUnitDefaults\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"persistence-unit-defaults\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"PostLoad\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD}) @Retention(RUNTIME)&#xA;        public @interface PostLoad {}&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"post-load\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"methodName\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"method-name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"PostPersist\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD}) @Retention(RUNTIME)&#xA;        public @interface PostPersist {}&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"post-persist\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"methodName\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"method-name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"PostRemove\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD}) @Retention(RUNTIME)&#xA;        public @interface PostRemove {}&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"post-remove\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"methodName\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"method-name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"PostUpdate\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD}) @Retention(RUNTIME)&#xA;        public @interface PostUpdate {}&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"post-update\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"methodName\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"method-name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"PrePersist\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD}) @Retention(RUNTIME)&#xA;        public @interface PrePersist {}&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"pre-persist\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"methodName\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"method-name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"PreRemove\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD}) @Retention(RUNTIME)&#xA;        public @interface PreRemove {}&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"pre-remove\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"methodName\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"method-name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"PreUpdate\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD}) @Retention(RUNTIME)&#xA;        public @interface PreUpdate {}&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"pre-update\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"methodName\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"method-name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"PrimaryKeyJoinColumn\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE, METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface PrimaryKeyJoinColumn {&#xA;          String name() default &quot;&quot;;&#xA;          String referencedColumnName() default &quot;&quot;;&#xA;          String columnDefinition() default &quot;&quot;;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"primary-key-join-column\"/>\n      <details key=\"kind\" value=\"empty\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"columnDefinition\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"column-definition\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"referencedColumnName\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"referenced-column-name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"QueryHint\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({}) @Retention(RUNTIME) &#xA;        public @interface QueryHint {&#xA;          String name();&#xA;          String value();&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"query-hint\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"value\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"value\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"SecondaryTable\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE}) @Retention(RUNTIME)&#xA;        public @interface SecondaryTable {&#xA;          String name();&#xA;          String catalog() default &quot;&quot;;&#xA;          String schema() default &quot;&quot;;&#xA;          PrimaryKeyJoinColumn[] pkJoinColumns() default {};&#xA;          UniqueConstraint[] uniqueConstraints() default {};&#xA;          Index[] indexes() default {};&#xA;         }&#xA;&#xA;       \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"secondary-table\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"primaryKeyJoinColumn\" upperBound=\"-1\"\n        eType=\"#//PrimaryKeyJoinColumn\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"primary-key-join-column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"primaryKeyForeignKey\" eType=\"#//ForeignKey\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"primary-key-foreign-key\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"uniqueConstraint\" upperBound=\"-1\"\n        eType=\"#//UniqueConstraint\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"unique-constraint\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"index\" upperBound=\"-1\"\n        eType=\"#//Index\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"index\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"catalog\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"catalog\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"schema\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"schema\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"SequenceGenerator\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE, METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface SequenceGenerator {&#xA;          String name();&#xA;          String sequenceName() default &quot;&quot;;&#xA;          String catalog() default &quot;&quot;;&#xA;          String schema() default &quot;&quot;;&#xA;          int initialValue() default 1;&#xA;          int allocationSize() default 50;&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"sequence-generator\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"allocationSize\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Int\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"allocation-size\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"catalog\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"catalog\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"initialValue\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Int\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"initial-value\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"schema\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"schema\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"sequenceName\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"sequence-name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"SimpleBase\" eSuperTypes=\"#//Base\">\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"lob\" eType=\"#//Lob\" containment=\"true\"\n        resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"lob\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"convert\" eType=\"#//Convert\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"convert\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"fetch\" eType=\"#//FetchType\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"fetch\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"enumerated\" eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EEnum\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"SqlResultSetMapping\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE}) @Retention(RUNTIME)&#xA;        public @interface SqlResultSetMapping {&#xA;          String name();&#xA;          EntityResult[] entities() default {};&#xA;          ConstructorResult[] classes() default{};&#xA;          ColumnResult[] columns() default {};&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"sql-result-set-mapping\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"entityResult\" upperBound=\"-1\"\n        eType=\"#//EntityResult\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"entity-result\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"constructorResult\" upperBound=\"-1\"\n        eType=\"#//ConstructorResult\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"constructor-result\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"columnResult\" upperBound=\"-1\"\n        eType=\"#//ColumnResult\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"column-result\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"StoredProcedureParameter\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE}) @Retention(RUNTIME)&#xA;        public @interface StoredProcedureParameter {&#xA;          String name() default &quot;&quot;;&#xA;          ParameterMode mode() default ParameterMode.IN;&#xA;          Class type();&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"stored-procedure-parameter\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"class\" lowerBound=\"1\" eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EClass\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"class\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"mode\" eType=\"#//ParameterMode\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"mode\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Table\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE}) @Retention(RUNTIME)&#xA;        public @interface Table {&#xA;          String name() default &quot;&quot;;&#xA;          String catalog() default &quot;&quot;;&#xA;          String schema() default &quot;&quot;;&#xA;          UniqueConstraint[] uniqueConstraints() default {};&#xA;          Index[] indexes() default {};&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"table\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"uniqueConstraint\" upperBound=\"-1\"\n        eType=\"#//UniqueConstraint\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"unique-constraint\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"index\" upperBound=\"-1\"\n        eType=\"#//Index\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"index\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"catalog\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"catalog\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"schema\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"schema\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"TableGenerator\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({TYPE, METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface TableGenerator {&#xA;          String name();&#xA;          String table() default &quot;&quot;;&#xA;          String catalog() default &quot;&quot;;&#xA;          String schema() default &quot;&quot;;&#xA;          String pkColumnName() default &quot;&quot;;&#xA;          String valueColumnName() default &quot;&quot;;&#xA;          String pkColumnValue() default &quot;&quot;;&#xA;          int initialValue() default 0;&#xA;          int allocationSize() default 50;&#xA;          UniqueConstraint[] uniqueConstraints() default {};&#xA;          Indexes[] indexes() default {};&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"table-generator\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"uniqueConstraint\" upperBound=\"-1\"\n        eType=\"#//UniqueConstraint\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"unique-constraint\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"index\" upperBound=\"-1\"\n        eType=\"#//Index\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"index\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"allocationSize\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Int\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"allocation-size\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"catalog\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"catalog\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"initialValue\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Int\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"initial-value\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"pkColumnName\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"pk-column-name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"pkColumnValue\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"pk-column-value\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"schema\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"schema\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"table\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"table\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"valueColumnName\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"value-column-name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"Temporal\" instanceClassName=\"org.eclipse.emf.common.util.Enumerator\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface Temporal {&#xA;          TemporalType value();&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"temporal\"/>\n      <details key=\"baseType\" value=\"temporal-type\"/>\n    </eAnnotations>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"TemporalType\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        public enum TemporalType {&#xA;          DATE, // java.sql.Date&#xA;          TIME, // java.sql.Time&#xA;          TIMESTAMP // java.sql.Timestamp&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"temporal-type\"/>\n    </eAnnotations>\n    <eLiterals name=\"DATE\"/>\n    <eLiterals name=\"TIME\" value=\"1\"/>\n    <eLiterals name=\"TIMESTAMP\" value=\"2\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"TemporalTypeObject\" instanceClassName=\"org.eclipse.emf.common.util.Enumerator\">\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"temporal-type:Object\"/>\n      <details key=\"baseType\" value=\"temporal-type\"/>\n    </eAnnotations>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Transient\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface Transient {}&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"transient\"/>\n      <details key=\"kind\" value=\"empty\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"UniqueConstraint\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({}) @Retention(RUNTIME)&#xA;        public @interface UniqueConstraint {&#xA;          String name() default &quot;&quot;;&#xA;          String[] columnNames();&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"unique-constraint\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"columnName\" unique=\"false\"\n        lowerBound=\"1\" upperBound=\"-1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"column-name\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Version\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface Version {}&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"version\"/>\n      <details key=\"kind\" value=\"elementOnly\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"column\" eType=\"#//Column\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"column\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"temporal\" eType=\"#//Temporal\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"temporal\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"access\" eType=\"#//AccessType\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"access\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"VersionType\" instanceClassName=\"java.lang.String\"/>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"MappedByRef\" abstract=\"true\" interface=\"true\"\n      eSuperTypes=\"#//BaseRef\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"mappedBy\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"mapped-by\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"BaseColumn\" abstract=\"true\" interface=\"true\"\n      eSuperTypes=\"#//EORMElement\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        @Target({METHOD, FIELD}) @Retention(RUNTIME)&#xA;        public @interface Column {&#xA;          String name() default &quot;&quot;;&#xA;          boolean unique() default false;&#xA;          boolean nullable() default true;&#xA;          boolean insertable() default true;&#xA;          boolean updatable() default true;&#xA;          String columnDefinition() default &quot;&quot;;&#xA;          String table() default &quot;&quot;;&#xA;          int length() default 255;&#xA;          int precision() default 0; // decimal precision&#xA;          int scale() default 0; // decimal scale&#xA;        }&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"columnDefinition\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"column-definition\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"insertable\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        defaultValueLiteral=\"true\" unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"insertable\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"nullable\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        defaultValueLiteral=\"true\" unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"nullable\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"updatable\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        defaultValueLiteral=\"true\" unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"updatable\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"EAccessor\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"EFeatureObject\" eSuperTypes=\"#//EAccessor\">\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"feature\" eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"EClassObject\" eSuperTypes=\"#//EAccessor\">\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"eclass\" eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EClass\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"EORMElement\">\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"accessibleObject\" eType=\"#//EAccessor\"\n        containment=\"true\" eKeys=\"#//EAccessor/name\"/>\n  </eClassifiers>\n</ecore:EPackage>\n";

const epersistenceXml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ecore:EPackage xmi:version=\"2.0\" xmlns:xmi=\"http://www.omg.org/XMI\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:ecore=\"http://www.eclipse.org/emf/2002/Ecore\" name=\"epersistence\" nsURI=\"https://eclipse.org/fennec/persistence/epersistence/3.2.0\"\n    nsPrefix=\"epersistence\">\n  <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n    <details key=\"documentation\" value=\"&#xA;&#xA;       This is the XML Schema for the persistence object/relational &#xA;       mapping file.&#xA;       The file may be named &quot;META-INF/orm.xml&quot; in the persistence &#xA;       archive or it may be named some other name which would be &#xA;       used to locate the file as resource on the classpath.&#xA;&#xA;       Object/relational mapping files must indicate the object/relational&#xA;       mapping file schema by using the persistence namespace:&#xA;&#xA;       https://jakarta.ee/xml/ns/persistence/orm&#xA;&#xA;       and indicate the version of the schema by&#xA;       using the version element as shown below:&#xA;&#xA;      &lt;entity-mappings xmlns=&quot;https://jakarta.ee/xml/ns/persistence/orm&quot;&#xA;        xmlns:xsi=&quot;http://www.w3.org/2001/XMLSchema-instance&quot;&#xA;        xsi:schemaLocation=&quot;https://jakarta.ee/xml/ns/persistence/orm&#xA;          https://jakarta.ee/xml/ns/persistence/orm/orm_3_1.xsd&quot;&#xA;        version=&quot;3.1&quot;>&#xA;          ...&#xA;      &lt;/entity-mappings>&#xA;&#xA;&#xA;     \"/>\n    <details key=\"modelName\" value=\"EPersistence\"/>\n    <details key=\"copyrightText\" value=\"Copyright (c) 2026 Contributors to the Eclipse Foundation.&#xA;&#xA;This program and the accompanying materials are made&#xA;available under the terms of the Eclipse Public License 2.0&#xA;which is available at https://www.eclipse.org/legal/epl-2.0/&#xA;&#xA;SPDX-License-Identifier: EPL-2.0&#xA;&#xA;Contributors:&#xA;  Data In Motion Consulting - initial implementation\"/>\n    <details key=\"oSGiCompatible\" value=\"true\"/>\n    <details key=\"basePackage\" value=\"org.eclipse.fennec.persistence\"/>\n    <details key=\"fileExtensions\" value=\"epersistence\"/>\n    <details key=\"resource\" value=\"XMI\"/>\n    <details key=\"prefix\" value=\"EPersistence\"/>\n  </eAnnotations>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"Version\" instanceClassName=\"java.lang.String\">\n    <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n      <details key=\"name\" value=\"versionType\"/>\n      <details key=\"baseType\" value=\"http://www.eclipse.org/emf/2003/XMLType#token\"/>\n      <details key=\"pattern\" value=\"[0-9]+(\\.[0-9]+)*\"/>\n    </eAnnotations>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"PersistenceUnit\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Configuration of a persistence unit.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"&#xA;&#xA;                    Description of this persistence unit.&#xA;&#xA;                  \"/>\n      </eAnnotations>\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"description\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"provider\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"&#xA;&#xA;                    Provider class that supplies EntityManagers for this&#xA;                    persistence unit.&#xA;&#xA;                  \"/>\n      </eAnnotations>\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"provider\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"qualifier\" unique=\"false\"\n        upperBound=\"-1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"&#xA;&#xA;                    Qualifier annotation class used for dependency injection.&#xA;&#xA;                  \"/>\n      </eAnnotations>\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"qualifier\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"scope\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"&#xA;&#xA;                    Scope annotation class used for dependency injection.&#xA;&#xA;                  \"/>\n      </eAnnotations>\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"scope\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"jtaDataSource\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"&#xA;&#xA;                    The container-specific name of the JTA datasource to use.&#xA;&#xA;                  \"/>\n      </eAnnotations>\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"jta-data-source\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"nonJtaDataSource\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"&#xA;&#xA;                    The container-specific name of a non-JTA datasource to use.&#xA;&#xA;                  \"/>\n      </eAnnotations>\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"non-jta-data-source\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"mappingFile\" unique=\"false\"\n        upperBound=\"-1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"&#xA;&#xA;                    File containing mapping information. Loaded as a resource&#xA;                    by the persistence provider.&#xA;&#xA;                  \"/>\n      </eAnnotations>\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"mapping-file\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"jarFile\" unique=\"false\"\n        upperBound=\"-1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"&#xA;&#xA;                    Jar file that is to be scanned for managed classes.&#xA;&#xA;                  \"/>\n      </eAnnotations>\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"jar-file\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"entityClass\" unique=\"false\"\n        upperBound=\"-1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"&#xA;&#xA;                    Managed class to be included in the persistence unit and&#xA;                    to scan for annotations.  It should be annotated&#xA;                    with either @Entity, @Embeddable or @MappedSuperclass.&#xA;&#xA;                  \"/>\n      </eAnnotations>\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"class\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"excludeUnlistedClasses\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//Boolean\"\n        defaultValueLiteral=\"true\" unsettable=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"&#xA;&#xA;                    When set to true then only listed classes and jars will&#xA;                    be scanned for persistent classes, otherwise the&#xA;                    enclosing jar or directory will also be scanned.&#xA;                    Not applicable to Java SE persistence units.&#xA;&#xA;                  \"/>\n      </eAnnotations>\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"exclude-unlisted-classes\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"sharedCacheMode\" eType=\"#//PersistenceUnitCachingType\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"&#xA;&#xA;                    Defines whether caching is enabled for the&#xA;                    persistence unit if caching is supported by the&#xA;                    persistence provider. When set to ALL, all entities&#xA;                    will be cached. When set to NONE, no entities will&#xA;                    be cached. When set to ENABLE_SELECTIVE, only entities&#xA;                    specified as cacheable will be cached. When set to&#xA;                    DISABLE_SELECTIVE, entities specified as not cacheable&#xA;                    will not be cached. When not specified or when set to&#xA;                    UNSPECIFIED, provider defaults may apply.&#xA;&#xA;                  \"/>\n      </eAnnotations>\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"shared-cache-mode\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"validationMode\" eType=\"#//PersistenceUnitValidationMode\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"&#xA;&#xA;                    The validation mode to be used for the persistence unit.&#xA;&#xA;                  \"/>\n      </eAnnotations>\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"validation-mode\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"properties\" eType=\"#//Properties\"\n        containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"&#xA;&#xA;                    A list of standard and vendor-specific properties&#xA;                    and hints.&#xA;&#xA;                  \"/>\n      </eAnnotations>\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"properties\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"any\" unique=\"false\" upperBound=\"-1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EFeatureMapEntry\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"&#xA;                      An extension point for integration related configuration, e.g. cdi:&#xA;                    &#xA;  &lt;!--&#xA;                    &lt;persistence-unit name=&quot;my-unit&quot; xmlns:cdi=&quot;https://jakarta.ee/xml/ns/persistence-cdi&quot;>&#xA;                      ...&#xA;                      &lt;cdi:scope>com.example.jpa.ACustomScope&lt;/cdi:scope>&#xA;                      &lt;cdi:qualifier>com.example.jpa.CustomQualifier&lt;/cdi:qualifier>&#xA;                    &lt;/persistence-unit>&#xA;                    -->&#xA;                    &#xA;\"/>\n      </eAnnotations>\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"elementWildcard\"/>\n        <details key=\"wildcards\" value=\"##other\"/>\n        <details key=\"name\" value=\":13\"/>\n        <details key=\"processing\" value=\"lax\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"&#xA;&#xA;                  Name used in code to reference this persistence unit.&#xA;&#xA;                \"/>\n      </eAnnotations>\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"transactionType\" eType=\"#//PersistenceUnitTransactionType\"\n        unsettable=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"&#xA;&#xA;                  Type of transactions used by EntityManagers from this&#xA;                  persistence unit.&#xA;&#xA;                \"/>\n      </eAnnotations>\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"transaction-type\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"entityMappings\" upperBound=\"-1\"\n        eType=\"ecore:EClass eorm.ecore#//EntityMappings\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"PersistenceUnitValidationMode\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        public enum ValidationMode { AUTO, CALLBACK, NONE};&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eLiterals name=\"AUTO\"/>\n    <eLiterals name=\"CALLBACK\" value=\"1\"/>\n    <eLiterals name=\"NONE\" value=\"2\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Properties\">\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"property\" upperBound=\"-1\"\n        eType=\"#//Property\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"&#xA;                          A name-value pair.&#xA;                        \"/>\n      </eAnnotations>\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"property\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Property\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"value\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2003/XMLType#//String\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"value\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Persistence\">\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"persistenceUnit\" lowerBound=\"1\"\n        upperBound=\"-1\" eType=\"#//PersistenceUnit\" containment=\"true\" resolveProxies=\"false\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"element\"/>\n        <details key=\"name\" value=\"persistence-unit\"/>\n        <details key=\"namespace\" value=\"##targetNamespace\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"version\" lowerBound=\"1\"\n        eType=\"#//Version\" defaultValueLiteral=\"3.2\" unsettable=\"true\">\n      <eAnnotations source=\"http:///org/eclipse/emf/ecore/util/ExtendedMetaData\">\n        <details key=\"kind\" value=\"attribute\"/>\n        <details key=\"name\" value=\"version\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"PersistenceUnitCachingType\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        public enum SharedCacheMode { ALL, NONE, ENABLE_SELECTIVE, DISABLE_SELECTIVE, UNSPECIFIED};&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eLiterals name=\"ALL\"/>\n    <eLiterals name=\"NONE\" value=\"1\"/>\n    <eLiterals name=\"ENABLESELECTIVE\" value=\"2\" literal=\"ENABLE_SELECTIVE\"/>\n    <eLiterals name=\"DISABLESELECTIVE\" value=\"3\" literal=\"DISABLE_SELECTIVE\"/>\n    <eLiterals name=\"UNSPECIFIED\" value=\"4\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"PersistenceUnitTransactionType\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"&#xA;&#xA;        public enum PersistenceUnitTransactionType {JTA, RESOURCE_LOCAL};&#xA;&#xA;      \"/>\n    </eAnnotations>\n    <eLiterals name=\"JTA\"/>\n    <eLiterals name=\"RESOURCELOCAL\" value=\"1\" literal=\"RESOURCE_LOCAL\"/>\n  </eClassifiers>\n</ecore:EPackage>\n";

const atlasManagementXml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ecore:EPackage xmi:version=\"2.0\" xmlns:xmi=\"http://www.omg.org/XMI\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:ecore=\"http://www.eclipse.org/emf/2002/Ecore\" name=\"management\" nsURI=\"http://eclipse.org/fennec/model/atlas/management/1.0.0\"\n    nsPrefix=\"mgmt\">\n  <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n    <details key=\"modelName\" value=\"Management\"/>\n    <details key=\"complianceLevel\" value=\"17.0\"/>\n    <details key=\"copyrightText\" value=\"Copyright (c) 2012 - 2025 Data In Motion and others.&#xA;All rights reserved.&#xA;&#xA;This program and the accompanying materials are made&#xA;available under the terms of the Eclipse Public License 2.0&#xA;which is available at https://www.eclipse.org/legal/epl-2.0/&#xA;&#xA;SPDX-License-Identifier: EPL-2.0&#xA;&#xA;Contributors:&#xA;     Data In Motion - initial API and implementation\"/>\n    <details key=\"resource\" value=\"XMI\"/>\n    <details key=\"oSGiCompatible\" value=\"true\"/>\n    <details key=\"prefix\" value=\"Management\"/>\n    <details key=\"basePackage\" value=\"org.eclipse.fennec.model.atlas.mgmt\"/>\n  </eAnnotations>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ObjectMetadata\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Generic metadata associated with uploaded EObject\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"uploadUser\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"User who uploaded the object\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"uploadTime\" lowerBound=\"1\"\n        eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Timestamp when object was uploaded\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"sourceChannel\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Source channel (e.g., AI_GENERATOR, MANUAL_UPLOAD, SENSINACT)\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"contentHash\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"SHA-256 hash of XMI content\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"objectType\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Type of the EObject (e.g., EPackage, Route, SensorModel)\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"reviewUser\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"User who reviewed the object (for approve/reject)\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"reviewTime\" eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Timestamp when object was reviewed\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"reviewReason\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Reason for approval or rejection\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"generationTriggerFingerprint\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"This is the fingerprint of the json which triggered the generation of this Object\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"complianceCheckTime\" eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Timestamp when compliance checks were last performed\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"complianceStatus\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Overall compliance check result (uses governance.ComplianceStatus values as strings)\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"governanceDocumentationId\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Reference to the governance documentation containing detailed compliance results\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"properties\" upperBound=\"-1\"\n        eType=\"#//StringToObjectMapEntry\" containment=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Additional metadata properties\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"lastChangeUser\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"User who last modified the object (only set when object is updated after initial upload)\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"lastChangeTime\" eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Timestamp when object was last modified (only set when object is updated after initial upload)\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"status\" lowerBound=\"1\"\n        eType=\"#//ObjectStatus\" defaultValueLiteral=\"DRAFT\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Object lifecycle status\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"version\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Object version for optimistic locking\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"objectRef\" eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EObject\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Reference to the actual managed EObject\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"objectId\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" iD=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Unique metadata identifier (distinct from storage objectId key) for cross-referencing and registry lookups\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"objectName\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Human-readable object name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"stage\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The stage to which this metadata belongs (e.g. draft, approved, released, etc.)\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"lastChangeReason\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Reason for approval or rejection\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"scope\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The scope to which this metadata belongs (it's the tenant that own the object)\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"isReadOnly\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"This is to be set when an EObject is retrieved from a parent scope in its final stage and then cannot be modified.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"registry\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The registry to which this metadata belongs (e.g. schema, configuration, script, etc.)\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"fingerprint\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Content-derived model fingerprint (`emf.fingerprint` format, scheme-prefixed &#xA;e.g. `fp1:&lt;digest>`). Set for EPackage objects; computed server-side, never &#xA;taken from the client.&#xA;Distinct from contentHash, which hashes the stored XMI bytes.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"diagnostics\" upperBound=\"-1\"\n        eType=\"#//Diagnostic\" containment=\"true\" eKeys=\"#//Diagnostic/id\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Findings about this object, produced by stage actions, stage gates and other&#xA;modules (issue #290). Diagnostics are metadata, not content: writing them changes&#xA;neither contentHash nor version, fires no stage action, and is allowed in stages&#xA;that are otherwise read-only, because a refused transition records its veto on&#xA;the object in its source stage.&#xA;&#xA;Each entry is a root of a diagnostic tree owned by one producer. A producer&#xA;replaces only its own roots and never touches those of another producer. Keyed&#xA;by id, which is stable across re-validation (see Diagnostic).\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Diagnostic\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"One finding about an object, modelled on org.eclipse.emf.common.util.Diagnostic:&#xA;a severity, a message, a source and code that identify the kind of finding, and&#xA;children that refine it. Unlike the EMF type it is persisted with the object's&#xA;metadata and lives on: it has a stable identity, a status that is decided&#xA;separately from its severity, a history of the changes made to it, and a version&#xA;for optimistic locking (issue #291).&#xA;&#xA;Stable id rule: the id is deterministic, derived from producer, code and target&#xA;(for a child: from the parent's id, code and target). The same finding about the&#xA;same element therefore gets the same id on every validation run, so references&#xA;from outside - a GDPR report item, a UI bookmark - survive re-validation without a&#xA;matching step, and a producer's replace operation is a plain replace by id. Two&#xA;findings of the same kind about the same element are one finding; a producer&#xA;that needs to tell them apart puts the distinction into the target or the code.&#xA;The API that mints ids is part of the diagnostic service (#293); the rule is&#xA;fixed here so every producer arrives at the same id.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"id\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"\n        iD=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Unique and stable identifier of this diagnostic, derived from producer, code and&#xA;target (see the class documentation). Unique within the object's metadata; external&#xA;artifacts address a diagnostic by (scope, registry, stage, objectId, id).\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"producer\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The action, gate or module that created this diagnostic, for example&#xA;`QvtTransitionGate` or `gdpr.review`. Ownership: a producer's replace operation&#xA;replaces exactly the roots carrying its own producer value. Set on roots; children&#xA;inherit their parent's producer and carry the same value.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"source\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Identifies the origin of the finding within the producer, in the sense of&#xA;org.eclipse.emf.common.util.Diagnostic#getSource(): typically the validator, rule&#xA;set or compiler that raised it, for example `org.eclipse.fennec.m2x.qvto`. Optional;&#xA;a producer with a single source may leave it unset.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"code\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Producer-defined identifier of the kind of finding, stable across releases of the&#xA;producer, for example `unresolved-import` or `personal-data-without-purpose`. Part&#xA;of the id; a client may switch on it, the message is for people.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"severity\" lowerBound=\"1\"\n        eType=\"#//DiagnosticSeverity\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"How serious the finding is. Independent of status: a resolved error is still&#xA;recognisable as a former error. A module may raise or lower the severity later&#xA;(#293); every such change is recorded in the history.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"message\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Human-readable description of the finding, written for whoever looks at the&#xA;object. It travels to clients unchanged, so it carries no internal detail such as&#xA;storage paths.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"category\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Coarse classification a UI can filter and group by, across producers, for&#xA;example `compile`, `reference`, `compliance`. Optional. Not part of the id, so a&#xA;producer may recategorise without minting new ids.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"target\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The affected element inside the object, as a URI or URI fragment (for example&#xA;`//Person/birthDate` for an EStructuralFeature, or `line:12:col:4` for a text&#xA;position a producer defines). Optional; unset means the finding is about the object&#xA;as a whole. Part of the id, so the same finding about two elements yields two&#xA;diagnostics.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"status\" lowerBound=\"1\"\n        eType=\"#//DiagnosticStatus\" defaultValueLiteral=\"OPEN\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Where the finding stands in its life: OPEN when produced, ACKNOWLEDGED when&#xA;someone has seen it and accepts it for now, RESOLVED when it no longer applies&#xA;or was dealt with. Kept separate from severity on purpose. A status set by a&#xA;person is not silently reverted by an automatic re-validation (#293); the history&#xA;tells who set it.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"createdTime\" lowerBound=\"1\"\n        eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"When the diagnostic was first produced. A re-validation that yields the same id&#xA;keeps this value; the history records that it was seen again.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"lastChangeTime\" eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"When severity, status or message last changed; equals the time of the newest&#xA;history entry. Unset while the diagnostic is untouched since creation.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"version\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//ELong\" defaultValueLiteral=\"0\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Optimistic-locking counter, incremented on every change to this diagnostic&#xA;(#293). A change that names an older version is refused as a conflict. Starts at 0.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"children\" upperBound=\"-1\"\n        eType=\"#//Diagnostic\" containment=\"true\" eKeys=\"#//Diagnostic/id\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Findings that refine this one, as in an EMF diagnostic tree: a compile failure&#xA;with one child per error, a compliance finding with one child per affected&#xA;feature. Children share the parent's producer; their ids derive from the parent's&#xA;id.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"history\" upperBound=\"-1\"\n        eType=\"#//DiagnosticChange\" containment=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Every change made to this diagnostic after it was produced, oldest first: who,&#xA;when, what changed and why. Appended by the diagnostic service (#293), never&#xA;edited.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"DiagnosticChange\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"One entry in a Diagnostic's history: a change of severity or status, or a&#xA;re-validation that confirmed the finding, with who made it, when and why. Old and&#xA;new values are recorded per field so a reader can follow the diagnostic's life&#xA;without diffing; an unchanged field carries the same value on both sides.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"changeTime\" lowerBound=\"1\"\n        eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"When the change was made\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"changedBy\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Who made the change: a user name for a manual decision (acknowledge, resolve),&#xA;the producer or module name for an automatic one (re-validation, escalation).&#xA;Whether a change was manual matters, because a manual status is protected&#xA;against automatic reverts (#293).\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"oldSeverity\" eType=\"#//DiagnosticSeverity\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Severity before the change\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"newSeverity\" eType=\"#//DiagnosticSeverity\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Severity after the change\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"oldStatus\" eType=\"#//DiagnosticStatus\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Status before the change\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"newStatus\" eType=\"#//DiagnosticStatus\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Status after the change\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"reason\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Why the change was made, in the words of whoever made it: the GDPR officer's&#xA;note on a resolution, or the producer's explanation of an escalation. Optional.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"DiagnosticSeverity\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"How serious a finding is, in the order of org.eclipse.emf.common.util.Diagnostic.&#xA;There is no OK literal: a diagnostic exists because something was found; an object&#xA;without findings has no diagnostics.\"/>\n    </eAnnotations>\n    <eLiterals name=\"INFO\" literal=\"INFO\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Worth knowing, nothing to do\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"WARNING\" value=\"1\" literal=\"WARNING\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Something to look at; the object remains usable\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"ERROR\" value=\"2\" literal=\"ERROR\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The object does not hold up as it stands; a gate may refuse an operation on it\"/>\n      </eAnnotations>\n    </eLiterals>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"DiagnosticStatus\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Where a finding stands in its life. Deliberately separate from severity: a&#xA;resolved warning is still a former warning.\"/>\n    </eAnnotations>\n    <eLiterals name=\"OPEN\" literal=\"OPEN\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Produced and not yet dealt with; the default\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"ACKNOWLEDGED\" value=\"1\" literal=\"ACKNOWLEDGED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Seen and accepted for now by a person; still applies\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"RESOLVED\" value=\"2\" literal=\"RESOLVED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"No longer applies, or was dealt with; kept for its history\"/>\n      </eAnnotations>\n    </eLiterals>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"StringToObjectMapEntry\" instanceClassName=\"java.util.Map$Entry\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"String Key - Object value map entry\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"key\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Property key\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"value\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Property value, in its string form. It was an EJavaObject, which EMF converts to a string by Java-serializing the value and hex-encoding the bytes - so every property reached the stored metadata and the REST API as an opaque ACED0005... blob that no non-Java client could read and nobody could edit, and reading one back was Java deserialization of input that may come from outside the server (issue #354). A property whose value means something other than text - the dcat flag is the one today - is parsed from this string where it is used, by the code that knows what the key means.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ObjectQuery\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Generic query criteria for searching objects\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"uploadUser\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Filter by upload user\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"sourceChannel\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Filter by source channel\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"objectType\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Filter by object type\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"status\" eType=\"#//ObjectStatus\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Filter by object status\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"stage\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Filter by object role\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"scope\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Filter by object scope\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Filter by object name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"registry\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Filter by object scope\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"GenerationRequest\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Request for AI-based EPackage generation\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"requestId\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Unique request identifier\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"jsonSample\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"JSON sample used for generation\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"jsonFingerprint\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Structural fingerprint of JSON sample\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"sourceChannel\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Source channel that triggered generation\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"requestingUser\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"User who requested generation\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"status\" lowerBound=\"1\"\n        eType=\"#//GenerationStatus\" defaultValueLiteral=\"REQUESTED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Current generation status\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"requestTime\" lowerBound=\"1\"\n        eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"When generation was requested\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"startTime\" eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"When generation started\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"completionTime\" eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"When generation completed\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"errorMessage\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Error message if generation failed\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"resultPackageId\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Package ID of generated EPackage\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"ObjectStatus\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Generic object lifecycle status\"/>\n    </eAnnotations>\n    <eLiterals name=\"DRAFT\" literal=\"DRAFT\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Object is in draft state\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"APPROVED\" value=\"1\" literal=\"APPROVED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Object has been approved for release\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"REJECTED\" value=\"2\" literal=\"REJECTED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Object has been rejected during review\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"DEPLOYED\" value=\"3\" literal=\"DEPLOYED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Object has been deployed to production\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"ARCHIVED\" value=\"4\" literal=\"ARCHIVED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Object has been archived\"/>\n      </eAnnotations>\n    </eLiterals>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"PackageStatus\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Package lifecycle status\"/>\n    </eAnnotations>\n    <eLiterals name=\"DRAFT\" literal=\"DRAFT\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Package is in draft state\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"APPROVED\" value=\"1\" literal=\"APPROVED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Package has been approved\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"DEPLOYED\" value=\"2\" literal=\"DEPLOYED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Package has been deployed\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"ARCHIVED\" value=\"3\" literal=\"ARCHIVED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Package has been archived\"/>\n      </eAnnotations>\n    </eLiterals>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"StorageBackendType\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Storage backend types\"/>\n    </eAnnotations>\n    <eLiterals name=\"FILE\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"File object storage backend\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"MINIO\" value=\"1\" literal=\"MINIO\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"MinIO object storage backend\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"GIT\" value=\"2\" literal=\"GIT\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Git-based storage backend\"/>\n      </eAnnotations>\n    </eLiterals>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"GenerationStatus\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Status of EPackage generation request\"/>\n    </eAnnotations>\n    <eLiterals name=\"REQUESTED\" literal=\"REQUESTED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Generation has been requested\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"IN_PROGRESS\" value=\"1\" literal=\"IN_PROGRESS\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"AI is actively generating the model\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"COMPLETED\" value=\"2\" literal=\"COMPLETED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Generation completed successfully\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"FAILED\" value=\"3\" literal=\"FAILED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Generation failed with error\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"CANCELLED\" value=\"4\" literal=\"CANCELLED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Generation was cancelled\"/>\n      </eAnnotations>\n    </eLiterals>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"Instant\" instanceClassName=\"java.time.Instant\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Java 8 Instant for precise timestamps\"/>\n    </eAnnotations>\n    <eAnnotations source=\"java.time.Instant\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"Promise\" instanceClassName=\"org.osgi.util.promise.Promise\"\n      serializable=\"false\">\n    <eTypeParameters name=\"T\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"List\" instanceClassName=\"java.util.List\"\n      serializable=\"false\">\n    <eTypeParameters name=\"T\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"Void\" instanceClassName=\"java.lang.Void\"\n      serializable=\"false\"/>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"Optional\" instanceClassName=\"java.util.Optional\"\n      serializable=\"false\">\n    <eTypeParameters name=\"T\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ObjectMetadataContainer\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Container for managing collections of ObjectMetadata with efficient keyed access. Note: With Lucene indexing, this container may not be necessary as the index serves as the registry.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"containerId\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" iD=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Unique container identifier\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"metadata\" upperBound=\"-1\"\n        eType=\"#//ObjectMetadata\" containment=\"true\" eKeys=\"#//ObjectMetadata/objectId\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Collection of metadata objects with automatic keying by objectId for efficient lookups\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n</ecore:EPackage>\n";

const atlasWorkflowXml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ecore:EPackage xmi:version=\"2.0\" xmlns:xmi=\"http://www.omg.org/XMI\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:ecore=\"http://www.eclipse.org/emf/2002/Ecore\" name=\"workflowapi\" nsURI=\"http://eclipse.org/fennec/model/atlas/workflow/api/1.0.0\"\n    nsPrefix=\"workflowapi\">\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Stage\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"writable\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"final\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Registry\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"stages\" upperBound=\"-1\"\n        eType=\"#//Stage\" containment=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"allowedTransitions\" upperBound=\"-1\"\n        eType=\"#//StageTransition\" containment=\"true\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Scope\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"parentScope\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"registries\" upperBound=\"-1\"\n        eType=\"#//Registry\" containment=\"true\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"StageTransition\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"fromStage\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"toStage\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ScopeListResponse\">\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"scopes\" upperBound=\"-1\"\n        eType=\"#//Scope\" containment=\"true\"/>\n  </eClassifiers>\n</ecore:EPackage>";

const EORM_NS_URI$1 = "https://eclipse.org/fennec/persistence/eorm/1.0.0";
const EPERSISTENCE_NS_URI = "https://eclipse.org/fennec/persistence/epersistence/3.2.0";
function registerEcoreFromString(ecoreXml, uri, resourceSet) {
  const rs = resourceSet ?? newResourceSet();
  const resource = rs.createResource(URI.createURI(uri));
  resource.loadFromString(ecoreXml);
  if (resource.getContents().isEmpty()) {
    throw new Error(`Ecore-Modell ${uri} konnte nicht geladen werden`);
  }
  const pkg = resource.getContents().get(0);
  registerPackageTree(pkg);
  return pkg;
}
function registerPackageTree(pkg) {
  const nsURI = pkg.getNsURI();
  if (nsURI) EPackageRegistry.INSTANCE.set(nsURI, pkg);
  for (const sub of pkg.getESubpackages?.() ?? []) {
    registerPackageTree(sub);
  }
}
function registerEcoreFiles(files) {
  const rs = newResourceSet();
  const resources = files.map((f) => {
    const resource = rs.createResource(URI.createURI(f.name));
    resource.loadFromString(f.content);
    return { file: f, resource };
  });
  const packages = [];
  for (const { file, resource } of resources) {
    if (resource.getContents().isEmpty()) {
      throw new Error(`Ecore-Modell ${file.name} konnte nicht geladen werden`);
    }
    const pkg = resource.getContents().get(0);
    registerPackageTree(pkg);
    packages.push(pkg);
  }
  return packages;
}
function newResourceSet() {
  const rs = new BasicResourceSet();
  const xmiFactory = new XMIResourceFactory();
  const map = rs.getResourceFactoryRegistry().getExtensionToFactoryMap();
  map.set("xmi", xmiFactory);
  map.set("ecore", xmiFactory);
  return rs;
}
function ensureEcoreWrapperTypes() {
  const ecore = getEcorePackage();
  const wrappers = [
    ["EBooleanObject", "java.lang.Boolean"],
    ["EByteObject", "java.lang.Byte"],
    ["ECharacterObject", "java.lang.Character"],
    ["EDoubleObject", "java.lang.Double"],
    ["EFloatObject", "java.lang.Float"],
    ["EIntegerObject", "java.lang.Integer"],
    ["ELongObject", "java.lang.Long"],
    ["EShortObject", "java.lang.Short"]
  ];
  for (const [name, instanceClassName] of wrappers) {
    if (ecore.getEClassifier(name)) continue;
    const type = new BasicEDataType();
    type.setName(name);
    type.setInstanceClassName(instanceClassName);
    ecore.getEClassifiers().push(type);
  }
}
async function setupPackages() {
  registerEcorePackage();
  ensureEcoreWrapperTypes();
  if (!EPackageRegistry.INSTANCE.get("http://uimodel/1.0")) {
    const uimodel = UimodelPackage.eINSTANCE;
    uimodel.setEFactoryInstance(UimodelFactory.eINSTANCE);
    EPackageRegistry.INSTANCE.set(uimodel.getNsURI(), uimodel);
  }
  const wizard = EormwizardPackage.eINSTANCE;
  wizard.setEFactoryInstance(EormwizardFactory.eINSTANCE);
  fixupWizardPackage();
  EPackageRegistry.INSTANCE.set(wizard.getNsURI(), wizard);
  if (!EPackageRegistry.INSTANCE.get(EORM_NS_URI$1)) {
    registerEcoreFromString(eormXml, "eorm.ecore");
  } else {
    EPackageRegistry.INSTANCE.get(EORM_NS_URI$1);
  }
  if (!EPackageRegistry.INSTANCE.get(EPERSISTENCE_NS_URI)) {
    registerEcoreFromString(epersistenceXml, "epersistence.ecore");
  }
  registerAtlasApiPackagesOnce();
}
function registerAtlasApiPackagesOnce() {
  if (!EPackageRegistry.INSTANCE.get("http://eclipse.org/fennec/model/atlas/management/1.0.0")) {
    registerEcoreFromString(atlasManagementXml, "atlas-management.ecore");
  }
  if (!EPackageRegistry.INSTANCE.get("http://eclipse.org/fennec/model/atlas/workflow/api/1.0.0")) {
    registerEcoreFromString(atlasWorkflowXml, "atlas-workflow-api.ecore");
  }
}

const atlasSource = shallowRef(void 0);
const modelPackages = shallowRef([]);
const setup = shallowRef(void 0);
const version = ref(0);
computed(() => !!setup.value);
function touch() {
  version.value++;
  triggerRef(setup);
}
const ANNOTATION_XSD = "http:///org/eclipse/emf/ecore/util/ExtendedMetaData";
function featureColumnName(element) {
  const ann = element.getEAnnotation(ANNOTATION_XSD);
  const value = ann?.getDetails?.()?.getByKey?.("name");
  return typeof value === "string" && value ? value : element.getName() ?? "";
}
function isNumericType(attr) {
  const name = attr.getEAttributeType()?.getName() ?? "";
  return ["EInt", "ELong", "EShort", "EIntegerObject", "ELongObject", "EBigInteger"].includes(name);
}
function persistableAttributes(eClass) {
  return eClass.getEAllAttributes().filter(
    (a) => !a.isDerived?.() && !a.isTransient?.() && !a.isVolatile?.()
  );
}
function persistableReferences(eClass) {
  return eClass.getEAllReferences().filter((r) => !r.isDerived?.() && !r.isTransient?.());
}
function buildAttribute(attr, idAttribute) {
  const f = EormwizardFactory.eINSTANCE;
  const a = f.createAttributeConfig();
  a.selected = true;
  a.feature = attr;
  a.columnName = featureColumnName(attr);
  a.nullable = !attr.isRequired?.();
  a.unique = false;
  a.length = 0;
  if (idAttribute && attr === idAttribute) {
    a.role = AttributeRole.ID;
    a.nullable = false;
    a.unique = true;
    a.idStrategy = isNumericType(attr) ? IdStrategy.SEQUENCE : IdStrategy.UUID;
  } else {
    a.role = AttributeRole.BASIC;
  }
  return a;
}
function buildRelation(ref2, owner) {
  const f = EormwizardFactory.eINSTANCE;
  const r = f.createRelationConfig();
  r.selected = true;
  r.feature = ref2;
  const many = ref2.isMany();
  const containment = ref2.isContainment();
  if (containment) {
    r.kind = many ? RelationKind.ONE_TO_MANY : RelationKind.ONE_TO_ONE;
    r.joinStrategy = JoinStrategy.JOIN_COLUMN;
    r.fetch = FetchMode.EAGER;
    r.cascadeAll = true;
    r.orphanRemoval = true;
  } else {
    r.kind = many ? RelationKind.MANY_TO_MANY : RelationKind.MANY_TO_ONE;
    r.joinStrategy = many ? JoinStrategy.JOIN_TABLE : JoinStrategy.JOIN_COLUMN;
    r.fetch = FetchMode.LAZY;
    r.cascadeAll = false;
    r.orphanRemoval = false;
  }
  const opposite = ref2.getEOpposite?.();
  if (opposite && many && !opposite.isMany()) {
    r.mappedBy = opposite.getName() ?? "";
  }
  r.joinName = many ? "" : `${ref2.getName() ?? "ref"}_id`;
  return r;
}
function buildEntity(eClass) {
  const f = EormwizardFactory.eINSTANCE;
  const entity = f.createEntityConfig();
  entity.selected = true;
  entity.targetClass = eClass;
  entity.entityName = eClass.getName() ?? "";
  entity.tableName = (eClass.getName() || "TABLE").toUpperCase();
  const hasSubtypes = (eClass.getEPackage()?.getEClassifiers() ?? []).some((c) => {
    const sub = c;
    return typeof sub.getEAllSuperTypes === "function" && sub !== eClass ? sub.getEAllSuperTypes().includes(eClass) : false;
  });
  if (hasSubtypes && eClass.getEAllSuperTypes().length === 0) {
    entity.inheritance = InheritanceStrategy.SINGLE_TABLE;
    entity.discriminatorColumn = "DTYPE";
  } else {
    entity.inheritance = InheritanceStrategy.NONE;
  }
  const idAttribute = eClass.getEIDAttribute?.() ?? null;
  for (const attr of persistableAttributes(eClass)) {
    entity.attributes.push(buildAttribute(attr, idAttribute));
  }
  for (const ref2 of persistableReferences(eClass)) {
    entity.relations.push(buildRelation(ref2));
  }
  return entity;
}
function initSetup(pkg) {
  const f = EormwizardFactory.eINSTANCE;
  const s = f.createEormSetup();
  s.modelPackage = pkg;
  s.mappingName = pkg.getName() ?? "mapping";
  s.schema = (pkg.getName() ?? "mapping").toUpperCase();
  s.delimitedIdentifiers = false;
  for (const classifier of pkg.getEClassifiers()) {
    const eClass = classifier;
    if (typeof eClass.isAbstract !== "function") continue;
    if (eClass.isAbstract() || eClass.isInterface?.()) continue;
    s.entities.push(buildEntity(eClass));
  }
  setup.value = s;
  touch();
  return s;
}

const _hoisted_1$8 = { class: "ifw" };
const _hoisted_2$8 = ["for"];
const _hoisted_3$8 = {
  key: 0,
  class: "required",
  "aria-hidden": "true"
};
const _hoisted_4$8 = ["id", "type", "step", "placeholder", "readonly", "value"];
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "InputFieldWidget",
  props: {
    eObject: {},
    feature: {},
    eClass: {},
    custom: {}
  },
  setup(__props) {
    const props = __props;
    const label = computed(
      () => props.custom?.resolvedStyle?.label || props.custom?.rawWidget?.label || props.feature.getName() || "Wert"
    );
    const placeholder = computed(() => props.custom?.rawWidget?.placeholder ?? "");
    const required = computed(
      () => props.custom?.rawWidget?.required ?? props.custom?.resolvedStyle?.required ?? false
    );
    const readOnly = computed(() => props.custom?.resolvedStyle?.readOnly ?? false);
    const fieldId = computed(() => `ifw-${props.feature.getName()}`);
    const isNumeric = computed(() => {
      const typeName = props.feature.getEType()?.getName() ?? "";
      return ["EInt", "EDouble", "EFloat", "ELong", "EShort"].includes(typeName);
    });
    const inputType = computed(() => isNumeric.value ? "number" : "text");
    const displayValue = computed(() => {
      const value = props.eObject.eGet(props.feature);
      return value == null ? "" : String(value);
    });
    function onInput(event) {
      if (readOnly.value) return;
      const raw = event.target.value;
      if (isNumeric.value) {
        const parsed = raw === "" ? null : Number(raw);
        if (parsed !== null && Number.isNaN(parsed)) return;
        props.eObject.eSet(props.feature, parsed);
      } else {
        props.eObject.eSet(props.feature, raw);
      }
    }
    function onCommit() {
      touch();
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$8, [
        createElementVNode("label", { for: fieldId.value }, [
          createTextVNode(
            toDisplayString(label.value) + " ",
            1
            /* TEXT */
          ),
          required.value ? (openBlock(), createElementBlock("span", _hoisted_3$8, "*")) : createCommentVNode("v-if", true)
        ], 8, _hoisted_2$8),
        createElementVNode("input", {
          id: fieldId.value,
          type: inputType.value,
          step: inputType.value === "number" ? "any" : void 0,
          placeholder: placeholder.value,
          readonly: readOnly.value,
          value: displayValue.value,
          onInput,
          onChange: onCommit
        }, null, 40, _hoisted_4$8)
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

const InputFieldWidget = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-87d7608a"]]);

function registerWizardWidgets() {
  void EormwizardPackage.eINSTANCE;
  const setupClass = EormwizardPackage.Literals.EORM_SETUP;
  for (const featureName of ["mappingName", "schema"]) {
    componentRegistry.registerForFeature(setupClass, featureName, InputFieldWidget, {
      priority: 900,
      displayName: `InputField:${featureName}`
    });
  }
}

const enc = encodeURIComponent;
class ModelAtlasClient {
  baseUrl;
  token;
  constructor(options) {
    this.baseUrl = options.baseUrl.replace(/\/+$/, "");
    this.token = options.token;
  }
  async listScopes() {
    const resp = await this.get("/scopes");
    return resp.status === 200 ? resp.text() : "";
  }
  async listSchemas(scopeName, stage) {
    const resp = await this.get(`/${enc(scopeName)}/schema/stages/${enc(stage)}`);
    return resp.status === 200 ? resp.text() : "";
  }
  async listAllSchemas(scopeName) {
    const resp = await this.get(`/${enc(scopeName)}/schema/all`);
    return resp.status === 200 ? resp.text() : "";
  }
  async searchSchemas(scopeName, params) {
    const qs = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value !== void 0 && value !== null) qs.set(key, String(value));
    }
    const resp = await this.get(`/${enc(scopeName)}/schema/search?${qs.toString()}`);
    return resp.status === 200 ? resp.text() : "";
  }
  async getSchemaContent(scopeName, stage, nsUri) {
    const resp = await this.get(
      `/${enc(scopeName)}/schema/stages/${enc(stage)}/content?nsUri=${enc(nsUri)}`
    );
    return resp.status === 200 ? resp.text() : null;
  }
  async getScope(scopeName) {
    const resp = await this.get(`/scopes/${enc(scopeName)}`);
    return resp.status === 200 ? resp.text() : null;
  }
  /**
   * Veröffentlicht ein Objekt in einer Registry-Stage.
   * Content-Type ist `application/xmi` — so empfiehlt es der SensiNact-
   * User-Guide für Mapping-XMIs (ältere Atlas-Server stolpern über
   * `application/xml` in Verbindung mit relativem xsi:schemaLocation; der
   * Wizard emittiert ohnehin keins).
   */
  async uploadObject(scopeName, registryName, stage, objectId, content, options) {
    const params = new URLSearchParams();
    if (options?.name) params.set("name", options.name);
    if (options?.version) params.set("version", options.version);
    if (options?.override) params.set("override", "true");
    const qs = params.toString();
    const path = `/${enc(scopeName)}/registries/${enc(registryName)}/stages/${enc(stage)}/${enc(objectId)}${qs ? "?" + qs : ""}`;
    const headers = {
      Accept: "application/xml",
      "Content-Type": "application/xmi"
    };
    if (this.token) headers.Authorization = `Bearer ${this.token}`;
    const resp = await fetch(`${this.baseUrl}${path}`, { method: "POST", headers, body: content });
    if (resp.status === 200 || resp.status === 201) return resp.text();
    throw new Error(`Upload fehlgeschlagen (HTTP ${resp.status}): ${await resp.text()}`);
  }
  /** Objekte einer Registry-Stage (rohes ObjectMetadata-XMI, '' wenn leer). */
  async listObjects(scopeName, registryName, stage) {
    const resp = await this.get(
      `/${enc(scopeName)}/registries/${enc(registryName)}/stages/${enc(stage)}`
    );
    return resp.status === 200 ? resp.text() : "";
  }
  /**
   * Inhalt eines Registry-Objekts. Der objectId steht als Query-Parameter,
   * nicht im Pfad — Serverkonvention, vgl. gene-Client `getObjectContent`.
   */
  async getObjectContent(scopeName, registryName, stage, objectId) {
    const resp = await this.get(
      `/${enc(scopeName)}/registries/${enc(registryName)}/stages/${enc(stage)}/content?objectId=${enc(objectId)}`
    );
    return resp.status === 200 ? resp.text() : null;
  }
  /** Erreichbarkeits-Check für das Verbindungsformular. */
  async isReachable() {
    try {
      const resp = await this.get("/scopes");
      return resp.ok;
    } catch {
      return false;
    }
  }
  async get(path) {
    const headers = { Accept: "application/xml" };
    if (this.token) headers.Authorization = `Bearer ${this.token}`;
    return fetch(`${this.baseUrl}${path}`, { headers });
  }
}

let factory = (options) => new ModelAtlasClient(options);
function setAtlasClientFactory(newFactory) {
  factory = newFactory;
}
function resetAtlasClientFactory() {
  factory = (options) => new ModelAtlasClient(options);
}
function createAtlasClient(options) {
  return factory(options);
}

const STORAGE_KEY = "sensinact-mapping-wizard.atlas-connection";
const DEFAULT_CONNECTION = {
  baseUrl: "http://localhost:8185/rest",
  scope: "",
  stage: "release"
};
function loadStoredConnection() {
  if (typeof localStorage === "undefined") return { ...DEFAULT_CONNECTION };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULT_CONNECTION, ...JSON.parse(raw) } : { ...DEFAULT_CONNECTION };
  } catch {
    return { ...DEFAULT_CONNECTION };
  }
}
function storeConnection(connection) {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(connection));
}
let parseCounter = 0;
function parseXmiObjects(xmi) {
  if (!xmi || !xmi.trim()) return [];
  const rs = newResourceSet();
  const resource = rs.createResource(URI.createURI(`atlas-response-${parseCounter++}.xmi`));
  resource.loadFromString(xmi);
  const contents = resource.getContents();
  const result = [];
  for (let i = 0; i < contents.size(); i++) {
    result.push(contents.get(i));
  }
  return result;
}
function eget(obj, featureName) {
  const feature = obj.eClass()?.getEStructuralFeature(featureName);
  return feature ? obj.eGet(feature) : void 0;
}
function egetString(obj, featureName) {
  const value = eget(obj, featureName);
  return typeof value === "string" ? value : "";
}
function egetBoolean(obj, featureName) {
  const value = eget(obj, featureName);
  return value === true || value === "true";
}
function decodeSchemaNsUri(objectId) {
  try {
    const decoded = atob(objectId);
    if (/^[\x20-\x7E]+$/.test(decoded) && decoded.includes(":")) return decoded;
  } catch {
  }
  return objectId;
}
function decodeJavaSerializedString(hex) {
  if (!/^[0-9A-Fa-f]+$/.test(hex) || hex.length < 16) return void 0;
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  if (bytes[0] !== 172 || bytes[1] !== 237 || bytes[4] !== 116) return void 0;
  const length = bytes[5] << 8 | bytes[6];
  const value = new TextDecoder().decode(bytes.subarray(7, 7 + length));
  return value || void 0;
}
function schemaNsUriOf(metadata, objectId) {
  const properties = eget(metadata, "properties");
  if (properties) {
    for (const entry of properties) {
      if (egetString(entry, "key") !== "nsUri") continue;
      const raw = egetString(entry, "value");
      if (!raw) continue;
      const decoded = decodeJavaSerializedString(raw);
      if (decoded) return decoded;
      if (raw.includes(":")) return raw;
    }
  }
  return decodeSchemaNsUri(objectId);
}
function parseSchemaList(xmi) {
  const roots = parseXmiObjects(xmi);
  const metadataObjects = [];
  for (const root of roots) {
    const className = root.eClass()?.getName();
    if (className === "ObjectMetadataContainer") {
      const list = eget(root, "metadata");
      if (list) {
        for (const entry of list) metadataObjects.push(entry);
      }
    } else if (className === "ObjectMetadata") {
      metadataObjects.push(root);
    }
  }
  return metadataObjects.map((m) => {
    const objectId = egetString(m, "objectId");
    const nsUri = schemaNsUriOf(m, objectId);
    return {
      objectId,
      name: egetString(m, "objectName") || nsUri,
      nsUri,
      stage: egetString(m, "stage"),
      version: egetString(m, "version") || void 0
    };
  });
}
function parseObjectList(xmi) {
  const roots = parseXmiObjects(xmi);
  const metadataObjects = [];
  for (const root of roots) {
    const className = root.eClass()?.getName();
    if (className === "ObjectMetadataContainer") {
      const list = eget(root, "metadata");
      if (list) {
        for (const entry of list) metadataObjects.push(entry);
      }
    } else if (className === "ObjectMetadata") {
      metadataObjects.push(root);
    }
  }
  return metadataObjects.map((m) => {
    const objectId = egetString(m, "objectId");
    return {
      objectId,
      name: egetString(m, "objectName") || objectId,
      objectType: egetString(m, "objectType") || void 0,
      stage: egetString(m, "stage"),
      version: egetString(m, "version") || void 0,
      uploadTime: egetString(m, "uploadTime") || void 0,
      uploadUser: egetString(m, "uploadUser") || void 0
    };
  }).filter((o) => !!o.objectId);
}
function parseScopeNames(xmi) {
  const roots = parseXmiObjects(xmi);
  const names = [];
  for (const root of roots) {
    if (root.eClass()?.getName() === "ScopeListResponse") {
      const scopes = eget(root, "scopes");
      if (scopes) {
        for (const scope of scopes) names.push(egetString(scope, "name"));
      }
    } else if (root.eClass()?.getName() === "Scope") {
      names.push(egetString(root, "name"));
    }
  }
  return names.filter(Boolean);
}
function parseScopeRegistries(xmi) {
  const roots = parseXmiObjects(xmi);
  const scope = roots.find((r) => r.eClass()?.getName() === "Scope");
  if (!scope) return [];
  const registries = eget(scope, "registries");
  if (!registries) return [];
  const result = [];
  for (const registry of registries) {
    const stages = [];
    const stageList = eget(registry, "stages");
    if (stageList) {
      for (const stage of stageList) {
        stages.push({
          name: egetString(stage, "name"),
          writable: egetBoolean(stage, "writable"),
          final: egetBoolean(stage, "final")
        });
      }
    }
    result.push({
      name: egetString(registry, "name"),
      description: egetString(registry, "description") || void 0,
      stages
    });
  }
  return result;
}
class AtlasModelSource {
  constructor(client, scope, stage) {
    this.client = client;
    this.scope = scope;
    this.stage = stage;
  }
  client;
  scope;
  stage;
  async listScopes() {
    return parseScopeNames(await this.client.listScopes());
  }
  async listSchemas() {
    return parseSchemaList(await this.client.listSchemas(this.scope, this.stage));
  }
  /** Namens-/Präfix-Suche (Lucene-basiert, serverseitig). */
  async searchSchemas(query) {
    const xmi = await this.client.searchSchemas(this.scope, {
      name: query,
      stage: this.stage,
      limit: 50
    });
    return parseSchemaList(xmi);
  }
  /**
   * Schemas, die einen Klassifizierer dieses Namens enthalten. Wird gebraucht,
   * wenn ein Mapping seine Modelle nur über Dateipfade nennt (T19/#190).
   */
  async searchByClassifier(classifier) {
    const xmi = await this.client.searchSchemas(this.scope, {
      classifier,
      stage: this.stage,
      limit: 10
    });
    return parseSchemaList(xmi);
  }
  /** Exakte nsURI-Suche — Grundlage für das Cascade-Nachladen (T11). */
  async findByNsUri(nsUri) {
    const xmi = await this.client.searchSchemas(this.scope, {
      nsUriExact: nsUri,
      stage: this.stage,
      limit: 1
    });
    return parseSchemaList(xmi)[0];
  }
  /** Registries des Scopes samt Stages — Grundlage für die Ziel-Auswahl. */
  async listRegistries() {
    if (!this.client.getScope) return [];
    const xmi = await this.client.getScope(this.scope);
    return xmi ? parseScopeRegistries(xmi) : [];
  }
  /** Kann dieser Client überhaupt schreiben? */
  get canPublish() {
    return typeof this.client.uploadObject === "function";
  }
  /**
   * Veröffentlicht ein Mapping-Artefakt (Mapping, Profil oder Regeln) als
   * Objekt in einer Registry-Stage des Atlas. Die Runtime-Source
   * (`org.eclipse.fennec.sensinact.mapping.atlas`) liest von dort und
   * registriert die Mappings als OSGi-Services.
   */
  async publishObject(registry, stage, objectId, content, options) {
    if (!this.client.uploadObject) {
      throw new Error("Der Atlas-Client unterstützt kein Veröffentlichen.");
    }
    await this.client.uploadObject(this.scope, registry, stage, objectId, content, options);
  }
  /** Kann dieser Client bestehende Registry-Objekte lesen? */
  get canBrowseObjects() {
    return typeof this.client.listObjects === "function" && typeof this.client.getObjectContent === "function";
  }
  /**
   * Bestehende Artefakte einer Registry-Stage — Grundlage für
   * „Bestehendes Mapping öffnen" (T18/#189).
   */
  async listObjects(registry, stage) {
    if (!this.client.listObjects) return [];
    return parseObjectList(await this.client.listObjects(this.scope, registry, stage));
  }
  /** Roher Inhalt eines Registry-Objekts (null, wenn nicht vorhanden). */
  async getObjectContent(registry, stage, objectId) {
    if (!this.client.getObjectContent) return null;
    return this.client.getObjectContent(this.scope, registry, stage, objectId);
  }
  /** Roher .ecore-Inhalt eines Schemas (null, wenn nicht vorhanden). */
  async getSchemaContent(nsUri) {
    return this.client.getSchemaContent(this.scope, this.stage, nsUri);
  }
  /**
   * Lädt den .ecore-Inhalt eines Schemas und registriert seine EPackages.
   * @throws Error mit verständlicher Meldung, wenn das Schema nicht ladbar ist.
   */
  async loadSchemaPackages(nsUri) {
    const content = await this.getSchemaContent(nsUri);
    if (!content) {
      throw new Error(
        `Das Modell „${nsUri}" ist im Atlas (Scope „${this.scope}", Stage „${this.stage}") nicht verfügbar.`
      );
    }
    const pkg = registerEcoreFromString(content, `atlas/${encodeURIComponent(nsUri)}.ecore`);
    return [pkg];
  }
}

const ECORE_NS = "http://www.eclipse.org/emf/2002/Ecore";
function collectReferencedDocuments(ecoreXml) {
  const documents = /* @__PURE__ */ new Set();
  const addRef = (ref) => {
    const trimmed = ref.trim();
    if (!trimmed || trimmed.startsWith("#")) return;
    const doc = trimmed.split("#")[0];
    if (!doc || doc === ECORE_NS) return;
    documents.add(doc);
  };
  for (const match of ecoreXml.matchAll(/\bhref="([^"]+)"/g)) {
    addRef(match[1]);
  }
  for (const match of ecoreXml.matchAll(/\beSuperTypes="([^"]+)"/g)) {
    for (const ref of match[1].split(/\s+/)) addRef(ref);
  }
  for (const match of ecoreXml.matchAll(/\beType="([^"]+)"/g)) {
    const value = match[1];
    const parts = value.split(/\s+/);
    addRef(parts.length > 1 ? parts[1] : parts[0]);
  }
  return [...documents];
}
function isSelfReference(ref, ecoreXml) {
  const ownName = ecoreXml.match(/<ecore:EPackage[^>]*?\bname="([^"]+)"/)?.[1];
  if (!ownName) return false;
  const base = (ref.split("/").pop() ?? ref).replace(/\.ecore$/, "");
  return base === ownName;
}
function isRegistered(nsUri) {
  return EPackageRegistry.INSTANCE.get(nsUri) != null;
}
async function loadSchemaWithDependencies(source, nsUri, options = {}) {
  const maxDepth = options.maxDepth ?? 5;
  const loadedPackages = [];
  const loadedDependencies = [];
  const unresolved = [];
  const visited = /* @__PURE__ */ new Set();
  const sharedResourceSet = newResourceSet();
  const contentOf = async (uri) => {
    const direct = await source.getSchemaContent(uri);
    if (direct) return direct;
    const found = await source.findByNsUri(uri);
    return found ? source.getSchemaContent(found.nsUri) : null;
  };
  async function load(uri, depth) {
    if (visited.has(uri)) return void 0;
    visited.add(uri);
    const content = await contentOf(uri);
    if (!content) {
      unresolved.push(uri);
      return void 0;
    }
    if (depth < maxDepth) {
      for (const ref of collectReferencedDocuments(content)) {
        if (visited.has(ref) || isRegistered(ref)) continue;
        if (isSelfReference(ref, content)) continue;
        const dep = await load(ref, depth + 1);
        if (dep) loadedDependencies.push(ref);
      }
    }
    const pkg = registerEcoreFromString(
      content,
      `atlas/${encodeURIComponent(uri)}.ecore`,
      sharedResourceSet
    );
    loadedPackages.push(pkg);
    return pkg;
  }
  const rootPackage = await load(nsUri, 0);
  if (!rootPackage) {
    throw new Error(`Das Modell „${nsUri}" konnte aus dem Atlas nicht geladen werden.`);
  }
  return { rootPackage, loadedPackages, loadedDependencies, unresolved };
}
function findMissingReferences(files) {
  const providedNames = new Set(files.map((f) => f.name));
  const missing = /* @__PURE__ */ new Set();
  for (const file of files) {
    for (const ref of collectReferencedDocuments(file.content)) {
      if (providedNames.has(ref)) continue;
      if (isRegistered(ref)) continue;
      if (isSelfReference(ref, file.content)) continue;
      missing.add(ref);
    }
  }
  return [...missing];
}

const _hoisted_1$7 = { class: "atlas-tab" };
const _hoisted_2$7 = {
  key: 0,
  class: "infobox"
};
const _hoisted_3$7 = { class: "infobox-actions" };
const _hoisted_4$7 = {
  key: 1,
  class: "connection-row"
};
const _hoisted_5$7 = ["value"];
const _hoisted_6$7 = { class: "stage" };
const _hoisted_7$7 = ["open"];
const _hoisted_8$6 = { class: "crumb" };
const _hoisted_9$5 = { class: "crumb" };
const _hoisted_10$5 = {
  key: 1,
  class: "badge ok"
};
const _hoisted_11$5 = { class: "form" };
const _hoisted_12$5 = { class: "scope-row" };
const _hoisted_13$3 = { id: "atlas-scopes" };
const _hoisted_14$2 = ["value"];
const _hoisted_15$1 = ["disabled"];
const _hoisted_16$1 = {
  key: 2,
  class: "error"
};
const _hoisted_17$1 = { class: "search" };
const _hoisted_18$1 = {
  key: 0,
  class: "loading"
};
const _hoisted_19 = {
  key: 1,
  class: "empty"
};
const _hoisted_20 = { class: "result-count" };
const _hoisted_21 = { class: "schema-list" };
const _hoisted_22 = ["disabled", "onClick"];
const _hoisted_23 = { class: "schema-icon" };
const _hoisted_24 = { class: "schema-text" };
const PAGE_SIZE = 20;
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "AtlasSourceTab",
  emits: ["packages-loaded"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const tsm = inject("tsm", void 0);
    const geneBrowser = tsm?.getService?.("gene.atlas.browser") ?? null;
    const openAtlasBrowser = tsm?.getService?.("ui.atlas-browser.open") ?? null;
    const connected = ref(false);
    const error = ref("");
    const schemas = ref([]);
    const loading = ref(false);
    const loadingSchema = ref("");
    const query = ref("");
    const source = shallowRef();
    let searchTimer;
    const connectionsTick = ref(0);
    const activeConnections = computed(() => {
      void connectionsTick.value;
      return (geneBrowser?.connections.value ?? []).filter((c) => c.status === "connected");
    });
    const selectedConnectionId = ref("");
    const stage = ref("release");
    const effectiveStage = computed(
      () => geneBrowser ? stage.value.trim() || "release" : connection.stage.trim() || "release"
    );
    function refreshConnections() {
      connectionsTick.value++;
      if (!selectedConnectionId.value && activeConnections.value.length) {
        selectedConnectionId.value = activeConnections.value[0].id;
        onConnectionChange();
      }
    }
    watch(activeConnections, (connections) => {
      if (!selectedConnectionId.value && connections.length) {
        selectedConnectionId.value = connections[0].id;
        onConnectionChange();
      } else if (selectedConnectionId.value && !connections.some((c) => c.id === selectedConnectionId.value)) {
        selectedConnectionId.value = "";
        connected.value = false;
        schemas.value = [];
      }
    });
    async function onConnectionChange() {
      error.value = "";
      const conn = activeConnections.value.find((c) => c.id === selectedConnectionId.value);
      const client = conn ? geneBrowser?.getClient(conn.id) : void 0;
      if (!conn || !client) {
        connected.value = false;
        return;
      }
      source.value = new AtlasModelSource(client, conn.scopeName, effectiveStage.value);
      atlasSource.value = source.value;
      connected.value = true;
      await refreshList();
    }
    const connection = reactive(loadStoredConnection());
    const connecting = ref(false);
    const scopes = ref([]);
    function newStandaloneSource() {
      const client = createAtlasClient({
        baseUrl: connection.baseUrl,
        token: connection.token || void 0
      });
      return new AtlasModelSource(client, connection.scope.trim(), effectiveStage.value);
    }
    async function connect() {
      error.value = "";
      connecting.value = true;
      connected.value = false;
      try {
        const probe = newStandaloneSource();
        scopes.value = await probe.listScopes();
        if (scopes.value.length === 0) {
          throw new Error("Der Atlas-Server ist erreichbar, liefert aber keine Scopes.");
        }
        if (!connection.scope.trim()) {
          connection.scope = scopes.value[0];
        }
        source.value = newStandaloneSource();
        atlasSource.value = source.value;
        await refreshList();
        connected.value = true;
        storeConnection({ ...connection });
      } catch (e) {
        error.value = toMessage(e);
      } finally {
        connecting.value = false;
      }
    }
    async function refreshList() {
      if (!source.value) return;
      loading.value = true;
      try {
        schemas.value = query.value.trim().length >= 2 ? await source.value.searchSchemas(query.value.trim()) : await source.value.listSchemas();
      } catch (e) {
        error.value = toMessage(e);
      } finally {
        loading.value = false;
      }
    }
    const visibleCount = ref(PAGE_SIZE);
    const filteredSchemas = computed(() => {
      const q = query.value.trim().toLowerCase();
      if (!q) return schemas.value;
      return schemas.value.filter(
        (s) => s.name.toLowerCase().includes(q) || s.nsUri.toLowerCase().includes(q)
      );
    });
    const visibleSchemas = computed(() => filteredSchemas.value.slice(0, visibleCount.value));
    watch([filteredSchemas, () => query.value], () => {
      visibleCount.value = PAGE_SIZE;
    });
    function onSearch() {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(refreshList, 300);
    }
    async function pick(schema) {
      if (!source.value) return;
      error.value = "";
      loadingSchema.value = schema.nsUri;
      try {
        const result = await loadSchemaWithDependencies(source.value, schema.nsUri);
        const warnings = result.unresolved.map(
          (ref2) => `Referenziertes Modell „${ref2}" konnte nicht aus dem Atlas geladen werden — zugehörige Felder fehlen eventuell.`
        );
        emit("packages-loaded", [result.rootPackage], warnings);
      } catch (e) {
        error.value = toMessage(e);
      } finally {
        loadingSchema.value = "";
      }
    }
    function toMessage(e) {
      if (e instanceof TypeError) {
        return "Der Atlas-Server ist nicht erreichbar.";
      }
      return e instanceof Error ? e.message : String(e);
    }
    onMounted(() => {
      if (geneBrowser) refreshConnections();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$7, [
        createCommentVNode(" gene-Betrieb: bestehende Verbindungen des Atlas-Browser-Plugins "),
        unref(geneBrowser) ? (openBlock(), createElementBlock(
          Fragment,
          { key: 0 },
          [
            activeConnections.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_2$7, [
              _cache[13] || (_cache[13] = createElementVNode(
                "i",
                {
                  class: "pi pi-info-circle",
                  "aria-hidden": "true"
                },
                null,
                -1
                /* CACHED */
              )),
              createElementVNode("div", null, [
                _cache[11] || (_cache[11] = createElementVNode(
                  "p",
                  null,
                  "Keine aktive Modelatlas-Verbindung.",
                  -1
                  /* CACHED */
                )),
                _cache[12] || (_cache[12] = createElementVNode(
                  "p",
                  { class: "muted" },
                  "Verbinden Sie sich im Atlas Browser — der Assistent nutzt die bestehende Verbindung.",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_3$7, [
                  unref(openAtlasBrowser) ? (openBlock(), createElementBlock("button", {
                    key: 0,
                    type: "button",
                    class: "btn",
                    onClick: _cache[0] || (_cache[0] = ($event) => unref(openAtlasBrowser)())
                  }, [..._cache[9] || (_cache[9] = [
                    createElementVNode(
                      "i",
                      {
                        class: "pi pi-globe",
                        "aria-hidden": "true"
                      },
                      null,
                      -1
                      /* CACHED */
                    ),
                    createTextVNode(
                      " Atlas Browser öffnen ",
                      -1
                      /* CACHED */
                    )
                  ])])) : createCommentVNode("v-if", true),
                  createElementVNode("button", {
                    type: "button",
                    class: "btn",
                    onClick: refreshConnections
                  }, [..._cache[10] || (_cache[10] = [
                    createElementVNode(
                      "i",
                      {
                        class: "pi pi-refresh",
                        "aria-hidden": "true"
                      },
                      null,
                      -1
                      /* CACHED */
                    ),
                    createTextVNode(
                      " Erneut prüfen ",
                      -1
                      /* CACHED */
                    )
                  ])])
                ])
              ])
            ])) : (openBlock(), createElementBlock("div", _hoisted_4$7, [
              createElementVNode("label", null, [
                _cache[14] || (_cache[14] = createTextVNode(
                  " Verbindung ",
                  -1
                  /* CACHED */
                )),
                withDirectives(createElementVNode(
                  "select",
                  {
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => selectedConnectionId.value = $event),
                    onChange: onConnectionChange
                  },
                  [
                    (openBlock(true), createElementBlock(
                      Fragment,
                      null,
                      renderList(activeConnections.value, (c) => {
                        return openBlock(), createElementBlock("option", {
                          key: c.id,
                          value: c.id
                        }, toDisplayString(c.label) + " — Scope „" + toDisplayString(c.scopeName) + "“ ", 9, _hoisted_5$7);
                      }),
                      128
                      /* KEYED_FRAGMENT */
                    ))
                  ],
                  544
                  /* NEED_HYDRATION, NEED_PATCH */
                ), [
                  [vModelSelect, selectedConnectionId.value]
                ])
              ]),
              createElementVNode("label", _hoisted_6$7, [
                _cache[15] || (_cache[15] = createTextVNode(
                  " Stage ",
                  -1
                  /* CACHED */
                )),
                withDirectives(createElementVNode(
                  "input",
                  {
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => stage.value = $event),
                    type: "text",
                    placeholder: "release",
                    onChange: onConnectionChange
                  },
                  null,
                  544
                  /* NEED_HYDRATION, NEED_PATCH */
                ), [
                  [vModelText, stage.value]
                ])
              ]),
              _cache[16] || (_cache[16] = createElementVNode(
                "span",
                { class: "badge ok" },
                [
                  createElementVNode("i", {
                    class: "pi pi-check",
                    "aria-hidden": "true"
                  }),
                  createTextVNode(" Atlas Browser")
                ],
                -1
                /* CACHED */
              ))
            ]))
          ],
          64
          /* STABLE_FRAGMENT */
        )) : (openBlock(), createElementBlock(
          Fragment,
          { key: 1 },
          [
            createCommentVNode(" Standalone: eigenes Verbindungsformular "),
            createElementVNode("details", {
              class: "connection",
              open: !connected.value
            }, [
              createElementVNode("summary", null, [
                _cache[18] || (_cache[18] = createElementVNode(
                  "i",
                  {
                    class: "pi pi-globe",
                    "aria-hidden": "true"
                  },
                  null,
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "code",
                  null,
                  toDisplayString(connection.baseUrl),
                  1
                  /* TEXT */
                ),
                connection.scope ? (openBlock(), createElementBlock(
                  Fragment,
                  { key: 0 },
                  [
                    createElementVNode(
                      "span",
                      _hoisted_8$6,
                      "Scope „" + toDisplayString(connection.scope) + "“",
                      1
                      /* TEXT */
                    ),
                    createElementVNode(
                      "span",
                      _hoisted_9$5,
                      "Stage „" + toDisplayString(connection.stage) + "“",
                      1
                      /* TEXT */
                    )
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : createCommentVNode("v-if", true),
                connected.value ? (openBlock(), createElementBlock("span", _hoisted_10$5, [..._cache[17] || (_cache[17] = [
                  createElementVNode(
                    "i",
                    {
                      class: "pi pi-check",
                      "aria-hidden": "true"
                    },
                    null,
                    -1
                    /* CACHED */
                  ),
                  createTextVNode(
                    " verbunden",
                    -1
                    /* CACHED */
                  )
                ])])) : createCommentVNode("v-if", true)
              ]),
              createElementVNode("div", _hoisted_11$5, [
                createElementVNode("label", null, [
                  _cache[19] || (_cache[19] = createTextVNode(
                    " Atlas-URL ",
                    -1
                    /* CACHED */
                  )),
                  withDirectives(createElementVNode(
                    "input",
                    {
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => connection.baseUrl = $event),
                      type: "url",
                      placeholder: "http://localhost:8185/rest"
                    },
                    null,
                    512
                    /* NEED_PATCH */
                  ), [
                    [vModelText, connection.baseUrl]
                  ])
                ]),
                createElementVNode("label", null, [
                  _cache[20] || (_cache[20] = createTextVNode(
                    " Zugriffs-Token (optional) ",
                    -1
                    /* CACHED */
                  )),
                  withDirectives(createElementVNode(
                    "input",
                    {
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => connection.token = $event),
                      type: "password",
                      autocomplete: "off"
                    },
                    null,
                    512
                    /* NEED_PATCH */
                  ), [
                    [vModelText, connection.token]
                  ])
                ]),
                createElementVNode("label", null, [
                  _cache[21] || (_cache[21] = createTextVNode(
                    " Scope ",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode("span", _hoisted_12$5, [
                    withDirectives(createElementVNode(
                      "input",
                      {
                        "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => connection.scope = $event),
                        type: "text",
                        list: "atlas-scopes",
                        placeholder: "z. B. sensors"
                      },
                      null,
                      512
                      /* NEED_PATCH */
                    ), [
                      [vModelText, connection.scope]
                    ]),
                    createElementVNode("datalist", _hoisted_13$3, [
                      (openBlock(true), createElementBlock(
                        Fragment,
                        null,
                        renderList(scopes.value, (s) => {
                          return openBlock(), createElementBlock("option", {
                            key: s,
                            value: s
                          }, null, 8, _hoisted_14$2);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ])
                  ])
                ]),
                createElementVNode("label", null, [
                  _cache[22] || (_cache[22] = createTextVNode(
                    " Stage ",
                    -1
                    /* CACHED */
                  )),
                  withDirectives(createElementVNode(
                    "input",
                    {
                      "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => connection.stage = $event),
                      type: "text",
                      placeholder: "release"
                    },
                    null,
                    512
                    /* NEED_PATCH */
                  ), [
                    [vModelText, connection.stage]
                  ])
                ]),
                createElementVNode("button", {
                  type: "button",
                  class: "btn primary",
                  disabled: connecting.value,
                  onClick: connect
                }, [
                  createElementVNode(
                    "i",
                    {
                      class: normalizeClass(connecting.value ? "pi pi-spinner pi-spin" : "pi pi-link"),
                      "aria-hidden": "true"
                    },
                    null,
                    2
                    /* CLASS */
                  ),
                  createTextVNode(
                    " " + toDisplayString(connecting.value ? "Verbinde …" : "Verbinden"),
                    1
                    /* TEXT */
                  )
                ], 8, _hoisted_15$1)
              ])
            ], 8, _hoisted_7$7)
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )),
        error.value ? (openBlock(), createElementBlock("p", _hoisted_16$1, [
          _cache[23] || (_cache[23] = createElementVNode(
            "i",
            {
              class: "pi pi-times-circle",
              "aria-hidden": "true"
            },
            null,
            -1
            /* CACHED */
          )),
          createTextVNode(
            " " + toDisplayString(error.value),
            1
            /* TEXT */
          )
        ])) : createCommentVNode("v-if", true),
        createCommentVNode(" Schema-Liste "),
        connected.value ? (openBlock(), createElementBlock(
          Fragment,
          { key: 3 },
          [
            createElementVNode("label", _hoisted_17$1, [
              _cache[24] || (_cache[24] = createElementVNode(
                "i",
                {
                  class: "pi pi-search",
                  "aria-hidden": "true"
                },
                null,
                -1
                /* CACHED */
              )),
              withDirectives(createElementVNode(
                "input",
                {
                  "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => query.value = $event),
                  type: "search",
                  placeholder: "Modell suchen, z. B. em310",
                  onInput: onSearch
                },
                null,
                544
                /* NEED_HYDRATION, NEED_PATCH */
              ), [
                [vModelText, query.value]
              ])
            ]),
            loading.value ? (openBlock(), createElementBlock("p", _hoisted_18$1, [..._cache[25] || (_cache[25] = [
              createElementVNode(
                "i",
                {
                  class: "pi pi-spinner pi-spin",
                  "aria-hidden": "true"
                },
                null,
                -1
                /* CACHED */
              ),
              createTextVNode(
                " Lade Modelle … ",
                -1
                /* CACHED */
              )
            ])])) : filteredSchemas.value.length === 0 ? (openBlock(), createElementBlock("p", _hoisted_19, [
              query.value.trim() ? (openBlock(), createElementBlock(
                Fragment,
                { key: 0 },
                [
                  createTextVNode(
                    " Kein Modell passt zu „" + toDisplayString(query.value) + "“. ",
                    1
                    /* TEXT */
                  )
                ],
                64
                /* STABLE_FRAGMENT */
              )) : (openBlock(), createElementBlock(
                Fragment,
                { key: 1 },
                [
                  createTextVNode(
                    "Keine Modelle gefunden (Stage „" + toDisplayString(effectiveStage.value) + "“).",
                    1
                    /* TEXT */
                  )
                ],
                64
                /* STABLE_FRAGMENT */
              ))
            ])) : (openBlock(), createElementBlock(
              Fragment,
              { key: 2 },
              [
                createElementVNode("p", _hoisted_20, [
                  createTextVNode(
                    toDisplayString(filteredSchemas.value.length) + " Modell" + toDisplayString(filteredSchemas.value.length === 1 ? "" : "e") + " ",
                    1
                    /* TEXT */
                  ),
                  visibleSchemas.value.length < filteredSchemas.value.length ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 0 },
                    [
                      createTextVNode(
                        " · " + toDisplayString(visibleSchemas.value.length) + " angezeigt ",
                        1
                        /* TEXT */
                      )
                    ],
                    64
                    /* STABLE_FRAGMENT */
                  )) : createCommentVNode("v-if", true)
                ]),
                createElementVNode("ul", _hoisted_21, [
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(visibleSchemas.value, (s) => {
                      return openBlock(), createElementBlock("li", {
                        key: s.objectId
                      }, [
                        createElementVNode("button", {
                          type: "button",
                          disabled: loadingSchema.value === s.nsUri,
                          onClick: ($event) => pick(s)
                        }, [
                          createElementVNode("span", _hoisted_23, [
                            createElementVNode(
                              "i",
                              {
                                class: normalizeClass(loadingSchema.value === s.nsUri ? "pi pi-spinner pi-spin" : "pi pi-box"),
                                "aria-hidden": "true"
                              },
                              null,
                              2
                              /* CLASS */
                            )
                          ]),
                          createElementVNode("span", _hoisted_24, [
                            createElementVNode(
                              "strong",
                              null,
                              toDisplayString(s.name),
                              1
                              /* TEXT */
                            ),
                            createElementVNode("small", null, [
                              createTextVNode(
                                toDisplayString(s.nsUri),
                                1
                                /* TEXT */
                              ),
                              s.version ? (openBlock(), createElementBlock(
                                Fragment,
                                { key: 0 },
                                [
                                  createTextVNode(
                                    " · v" + toDisplayString(s.version),
                                    1
                                    /* TEXT */
                                  )
                                ],
                                64
                                /* STABLE_FRAGMENT */
                              )) : createCommentVNode("v-if", true)
                            ])
                          ]),
                          _cache[26] || (_cache[26] = createElementVNode(
                            "i",
                            {
                              class: "pi pi-angle-right chevron",
                              "aria-hidden": "true"
                            },
                            null,
                            -1
                            /* CACHED */
                          ))
                        ], 8, _hoisted_22)
                      ]);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ]),
                visibleSchemas.value.length < filteredSchemas.value.length ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  type: "button",
                  class: "btn more",
                  onClick: _cache[8] || (_cache[8] = ($event) => visibleCount.value += PAGE_SIZE)
                }, [
                  _cache[27] || (_cache[27] = createElementVNode(
                    "i",
                    {
                      class: "pi pi-chevron-down",
                      "aria-hidden": "true"
                    },
                    null,
                    -1
                    /* CACHED */
                  )),
                  createTextVNode(
                    " Weitere " + toDisplayString(Math.min(PAGE_SIZE, filteredSchemas.value.length - visibleSchemas.value.length)) + " anzeigen ",
                    1
                    /* TEXT */
                  )
                ])) : createCommentVNode("v-if", true)
              ],
              64
              /* STABLE_FRAGMENT */
            ))
          ],
          64
          /* STABLE_FRAGMENT */
        )) : createCommentVNode("v-if", true)
      ]);
    };
  }
});

const AtlasSourceTab = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-faa78515"]]);

const _hoisted_1$6 = { class: "upload-tab" };
const _hoisted_2$6 = {
  key: 0,
  class: "workspace-card"
};
const _hoisted_3$6 = { class: "ws-list" };
const _hoisted_4$6 = ["value"];
const _hoisted_5$6 = { class: "ws-name" };
const _hoisted_6$6 = ["disabled"];
const _hoisted_7$6 = {
  key: 1,
  class: "files"
};
const _hoisted_8$5 = {
  key: 2,
  class: "error"
};
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "UploadSourceTab",
  emits: ["packages-loaded"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const error = ref("");
    const dragging = ref(false);
    const fileNames = ref([]);
    const tsm = inject("tsm", void 0);
    const geneFS = tsm?.getService?.("gene.filesystem") ?? null;
    const selectedPaths = ref([]);
    const loadingWorkspace = ref(false);
    function flatten(entries, out = []) {
      for (const entry of entries) {
        if (entry.isDirectory) {
          if (entry.children) flatten(entry.children, out);
        } else {
          out.push(entry);
        }
      }
      return out;
    }
    const workspaceEcores = computed(() => {
      if (!geneFS) return [];
      return flatten(geneFS.files.value ?? []).filter((f) => f.name.endsWith(".ecore"));
    });
    async function loadFromWorkspace() {
      if (!geneFS) return;
      error.value = "";
      loadingWorkspace.value = true;
      try {
        const selected = workspaceEcores.value.filter(
          (f) => selectedPaths.value.includes(`${f.sourceId}:${f.path}`)
        );
        const contents = await Promise.all(
          selected.map(async (f) => ({ name: f.name, content: await geneFS.readTextFile(f) }))
        );
        processContents(contents);
      } catch (e) {
        error.value = e instanceof Error ? e.message : String(e);
      } finally {
        loadingWorkspace.value = false;
      }
    }
    async function onFiles(event) {
      const input = event.target;
      await processFiles(Array.from(input.files ?? []));
    }
    async function onDrop(event) {
      dragging.value = false;
      const files = Array.from(event.dataTransfer?.files ?? []).filter(
        (f) => f.name.endsWith(".ecore")
      );
      await processFiles(files);
    }
    async function processFiles(files) {
      error.value = "";
      if (!files.length) return;
      fileNames.value = files.map((f) => f.name);
      try {
        const contents = await Promise.all(
          files.map(async (f) => ({ name: f.name, content: await f.text() }))
        );
        processContents(contents);
      } catch (e) {
        error.value = e instanceof Error ? e.message : String(e);
      }
    }
    function processContents(contents) {
      const missing = findMissingReferences(contents);
      const packages = registerEcoreFiles(contents);
      const warnings = missing.map(
        (ref2) => `Das Modell referenziert „${ref2}" — bitte die Datei mit laden oder den Modelatlas verbinden, sonst fehlen zugehörige Felder.`
      );
      emit("packages-loaded", packages, warnings);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$6, [
        createCommentVNode(" gene-Betrieb: .ecore-Dateien aus dem Workspace "),
        workspaceEcores.value.length ? (openBlock(), createElementBlock("div", _hoisted_2$6, [
          _cache[3] || (_cache[3] = createElementVNode(
            "h4",
            null,
            [
              createElementVNode("i", {
                class: "pi pi-folder-open",
                "aria-hidden": "true"
              }),
              createTextVNode(" Aus dem Workspace")
            ],
            -1
            /* CACHED */
          )),
          createElementVNode("ul", _hoisted_3$6, [
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(workspaceEcores.value, (f) => {
                return openBlock(), createElementBlock("li", {
                  key: f.sourceId + ":" + f.path
                }, [
                  createElementVNode("label", null, [
                    withDirectives(createElementVNode("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => selectedPaths.value = $event),
                      value: f.sourceId + ":" + f.path
                    }, null, 8, _hoisted_4$6), [
                      [vModelCheckbox, selectedPaths.value]
                    ]),
                    createElementVNode(
                      "span",
                      _hoisted_5$6,
                      toDisplayString(f.name),
                      1
                      /* TEXT */
                    ),
                    createElementVNode(
                      "small",
                      null,
                      toDisplayString(f.path),
                      1
                      /* TEXT */
                    )
                  ])
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]),
          createElementVNode("button", {
            type: "button",
            class: "btn primary",
            disabled: selectedPaths.value.length === 0 || loadingWorkspace.value,
            onClick: loadFromWorkspace
          }, [
            createElementVNode(
              "i",
              {
                class: normalizeClass(loadingWorkspace.value ? "pi pi-spinner pi-spin" : "pi pi-download"),
                "aria-hidden": "true"
              },
              null,
              2
              /* CLASS */
            ),
            createTextVNode(
              " " + toDisplayString(selectedPaths.value.length) + " Datei(en) laden ",
              1
              /* TEXT */
            )
          ], 8, _hoisted_6$6)
        ])) : createCommentVNode("v-if", true),
        createElementVNode(
          "label",
          {
            class: normalizeClass(["dropzone", { dragging: dragging.value }]),
            onDragover: _cache[1] || (_cache[1] = withModifiers(($event) => dragging.value = true, ["prevent"])),
            onDragleave: _cache[2] || (_cache[2] = withModifiers(($event) => dragging.value = false, ["prevent"])),
            onDrop: withModifiers(onDrop, ["prevent"])
          },
          [
            _cache[4] || (_cache[4] = createElementVNode(
              "i",
              {
                class: "pi pi-cloud-upload",
                "aria-hidden": "true"
              },
              null,
              -1
              /* CACHED */
            )),
            _cache[5] || (_cache[5] = createElementVNode(
              "strong",
              null,
              ".ecore-Dateien hierher ziehen",
              -1
              /* CACHED */
            )),
            _cache[6] || (_cache[6] = createElementVNode(
              "span",
              null,
              "oder klicken, um Dateien auszuwählen",
              -1
              /* CACHED */
            )),
            _cache[7] || (_cache[7] = createElementVNode(
              "small",
              null,
              " Verweist das Modell auf Basis-Modelle (z. B. ein gemeinsames LoRaWAN-Modell), laden Sie alle Dateien gemeinsam hoch. ",
              -1
              /* CACHED */
            )),
            createElementVNode(
              "input",
              {
                type: "file",
                accept: ".ecore",
                multiple: "",
                onChange: onFiles
              },
              null,
              32
              /* NEED_HYDRATION */
            )
          ],
          34
          /* CLASS, NEED_HYDRATION */
        ),
        fileNames.value.length ? (openBlock(), createElementBlock("p", _hoisted_7$6, [
          _cache[8] || (_cache[8] = createElementVNode(
            "i",
            {
              class: "pi pi-file",
              "aria-hidden": "true"
            },
            null,
            -1
            /* CACHED */
          )),
          createTextVNode(
            " " + toDisplayString(fileNames.value.join(", ")),
            1
            /* TEXT */
          )
        ])) : createCommentVNode("v-if", true),
        error.value ? (openBlock(), createElementBlock("p", _hoisted_8$5, [
          _cache[9] || (_cache[9] = createElementVNode(
            "i",
            {
              class: "pi pi-times-circle",
              "aria-hidden": "true"
            },
            null,
            -1
            /* CACHED */
          )),
          createTextVNode(
            " " + toDisplayString(error.value),
            1
            /* TEXT */
          )
        ])) : createCommentVNode("v-if", true)
      ]);
    };
  }
});

const UploadSourceTab = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-46231530"]]);

const _hoisted_1$5 = { class: "step" };
const _hoisted_2$5 = { class: "tabs" };
const _hoisted_3$5 = {
  key: 0,
  class: "warnbox"
};
const _hoisted_4$5 = {
  key: 1,
  class: "picked"
};
const _hoisted_5$5 = ["value"];
const _hoisted_6$5 = ["value"];
const _hoisted_7$5 = {
  key: 0,
  class: "summary-line"
};
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "ModelSourceStep",
  setup(__props) {
    const tab = ref("atlas");
    const warnings = ref([]);
    const loadedPackages = shallowRef([]);
    const setupValue = computed(() => setup.value);
    const selectedNsUri = computed(() => setupValue.value?.modelPackage?.getNsURI() ?? "");
    function onPackagesLoaded(packages, newWarnings) {
      const candidates = packages.filter((p) => !(p.getNsURI() ?? "").includes("/atlas/"));
      loadedPackages.value = candidates;
      modelPackages.value = candidates;
      warnings.value = newWarnings;
      if (candidates.length) initSetup(candidates[0]);
    }
    function onPackageChange(event) {
      const nsUri = event.target.value;
      const pkg = loadedPackages.value.find((p) => p.getNsURI() === nsUri);
      if (pkg) initSetup(pkg);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$5, [
        _cache[5] || (_cache[5] = createElementVNode(
          "h2",
          null,
          "EMF-Modell laden",
          -1
          /* CACHED */
        )),
        _cache[6] || (_cache[6] = createElementVNode(
          "p",
          { class: "lead" },
          " Wählen Sie das Modell, dessen Klassen in der Datenbank gespeichert werden sollen. ",
          -1
          /* CACHED */
        )),
        createElementVNode("nav", _hoisted_2$5, [
          createElementVNode(
            "button",
            {
              type: "button",
              class: normalizeClass({ active: tab.value === "atlas" }),
              onClick: _cache[0] || (_cache[0] = ($event) => tab.value = "atlas")
            },
            " Modelatlas ",
            2
            /* CLASS */
          ),
          createElementVNode(
            "button",
            {
              type: "button",
              class: normalizeClass({ active: tab.value === "upload" }),
              onClick: _cache[1] || (_cache[1] = ($event) => tab.value = "upload")
            },
            " Datei / Workspace ",
            2
            /* CLASS */
          )
        ]),
        withDirectives(createVNode(
          AtlasSourceTab,
          { onPackagesLoaded },
          null,
          512
          /* NEED_PATCH */
        ), [
          [vShow, tab.value === "atlas"]
        ]),
        withDirectives(createVNode(
          UploadSourceTab,
          { onPackagesLoaded },
          null,
          512
          /* NEED_PATCH */
        ), [
          [vShow, tab.value === "upload"]
        ]),
        warnings.value.length ? (openBlock(), createElementBlock("div", _hoisted_3$5, [
          _cache[2] || (_cache[2] = createElementVNode(
            "i",
            {
              class: "pi pi-exclamation-triangle",
              "aria-hidden": "true"
            },
            null,
            -1
            /* CACHED */
          )),
          createElementVNode("ul", null, [
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(warnings.value, (w, i) => {
                return openBlock(), createElementBlock(
                  "li",
                  { key: i },
                  toDisplayString(w),
                  1
                  /* TEXT */
                );
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ])
        ])) : createCommentVNode("v-if", true),
        loadedPackages.value.length ? (openBlock(), createElementBlock("div", _hoisted_4$5, [
          _cache[4] || (_cache[4] = createElementVNode(
            "h3",
            null,
            "Gewähltes Modell",
            -1
            /* CACHED */
          )),
          createElementVNode("select", {
            value: selectedNsUri.value,
            onChange: onPackageChange
          }, [
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(loadedPackages.value, (p) => {
                return openBlock(), createElementBlock("option", {
                  key: p.getNsURI() ?? "",
                  value: p.getNsURI() ?? ""
                }, toDisplayString(p.getName()) + " — " + toDisplayString(p.getNsURI()), 9, _hoisted_6$5);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ], 40, _hoisted_5$5),
          setupValue.value ? (openBlock(), createElementBlock("p", _hoisted_7$5, [
            _cache[3] || (_cache[3] = createElementVNode(
              "i",
              {
                class: "pi pi-table",
                "aria-hidden": "true"
              },
              null,
              -1
              /* CACHED */
            )),
            createTextVNode(
              " " + toDisplayString(setupValue.value.entities.length) + " speicherbare Klasse(n) gefunden ",
              1
              /* TEXT */
            )
          ])) : createCommentVNode("v-if", true)
        ])) : createCommentVNode("v-if", true)
      ]);
    };
  }
});

const ModelSourceStep = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-517ff75e"]]);

const _hoisted_1$4 = { class: "step" };
const _hoisted_2$4 = { class: "toolbar" };
const _hoisted_3$4 = { class: "counter" };
const _hoisted_4$4 = { class: "table-card" };
const _hoisted_5$4 = { class: "check" };
const _hoisted_6$4 = ["checked", "onChange"];
const _hoisted_7$4 = { class: "cls" };
const _hoisted_8$4 = ["value", "onInput"];
const _hoisted_9$4 = { class: "num" };
const _hoisted_10$4 = { class: "num" };
const _hoisted_11$4 = ["value", "onChange"];
const _hoisted_12$4 = {
  key: 0,
  class: "error"
};
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "EntitiesStep",
  setup(__props) {
    const entities = computed(() => {
      void version.value;
      return [...setup.value?.entities ?? []];
    });
    const selectedCount = computed(() => entities.value.filter((e) => e.selected).length);
    const anySelected = computed(() => selectedCount.value > 0);
    function str(event) {
      return event.target.value;
    }
    function toggle(e, event) {
      e.selected = event.target.checked;
      touch();
    }
    function setInheritance(e, event) {
      e.inheritance = event.target.value;
      touch();
    }
    function setAll(value) {
      for (const e of entities.value) e.selected = value;
      touch();
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$4, [
        _cache[7] || (_cache[7] = createElementVNode(
          "h2",
          null,
          "Klassen und Tabellen",
          -1
          /* CACHED */
        )),
        _cache[8] || (_cache[8] = createElementVNode(
          "p",
          { class: "lead" },
          " Welche Klassen sollen gespeichert werden, und unter welchem Tabellennamen? ",
          -1
          /* CACHED */
        )),
        createElementVNode("div", _hoisted_2$4, [
          createElementVNode("button", {
            type: "button",
            class: "btn small",
            onClick: _cache[0] || (_cache[0] = ($event) => setAll(true))
          }, [..._cache[2] || (_cache[2] = [
            createElementVNode(
              "i",
              {
                class: "pi pi-check-square",
                "aria-hidden": "true"
              },
              null,
              -1
              /* CACHED */
            ),
            createTextVNode(
              " Alle auswählen ",
              -1
              /* CACHED */
            )
          ])]),
          createElementVNode("button", {
            type: "button",
            class: "btn small",
            onClick: _cache[1] || (_cache[1] = ($event) => setAll(false))
          }, [..._cache[3] || (_cache[3] = [
            createElementVNode(
              "i",
              {
                class: "pi pi-stop",
                "aria-hidden": "true"
              },
              null,
              -1
              /* CACHED */
            ),
            createTextVNode(
              " Alle abwählen ",
              -1
              /* CACHED */
            )
          ])]),
          createElementVNode(
            "span",
            _hoisted_3$4,
            toDisplayString(selectedCount.value) + " von " + toDisplayString(entities.value.length) + " gewählt",
            1
            /* TEXT */
          )
        ]),
        createElementVNode("div", _hoisted_4$4, [
          createElementVNode("table", null, [
            _cache[5] || (_cache[5] = createElementVNode(
              "thead",
              null,
              [
                createElementVNode("tr", null, [
                  createElementVNode("th", { class: "check" }),
                  createElementVNode("th", null, "Klasse"),
                  createElementVNode("th", null, "Tabelle"),
                  createElementVNode("th", null, "Spalten"),
                  createElementVNode("th", null, "Beziehungen"),
                  createElementVNode("th", null, "Vererbung")
                ])
              ],
              -1
              /* CACHED */
            )),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(entities.value, (e, i) => {
                  return openBlock(), createElementBlock(
                    "tr",
                    {
                      key: i,
                      class: normalizeClass({ off: !e.selected })
                    },
                    [
                      createElementVNode("td", _hoisted_5$4, [
                        createElementVNode("input", {
                          type: "checkbox",
                          checked: e.selected,
                          onChange: ($event) => toggle(e, $event)
                        }, null, 40, _hoisted_6$4)
                      ]),
                      createElementVNode(
                        "td",
                        _hoisted_7$4,
                        toDisplayString(e.targetClass.getName()),
                        1
                        /* TEXT */
                      ),
                      createElementVNode("td", null, [
                        createElementVNode("input", {
                          type: "text",
                          value: e.tableName,
                          onInput: ($event) => e.tableName = str($event)
                        }, null, 40, _hoisted_8$4)
                      ]),
                      createElementVNode(
                        "td",
                        _hoisted_9$4,
                        toDisplayString(e.attributes.filter((a) => a.selected).length),
                        1
                        /* TEXT */
                      ),
                      createElementVNode(
                        "td",
                        _hoisted_10$4,
                        toDisplayString(e.relations.filter((r) => r.selected).length),
                        1
                        /* TEXT */
                      ),
                      createElementVNode("td", null, [
                        createElementVNode("select", {
                          value: e.inheritance,
                          onChange: ($event) => setInheritance(e, $event)
                        }, [..._cache[4] || (_cache[4] = [
                          createElementVNode(
                            "option",
                            { value: "NONE" },
                            "—",
                            -1
                            /* CACHED */
                          ),
                          createElementVNode(
                            "option",
                            { value: "SINGLE_TABLE" },
                            "eine Tabelle",
                            -1
                            /* CACHED */
                          ),
                          createElementVNode(
                            "option",
                            { value: "JOINED" },
                            "getrennte Tabellen",
                            -1
                            /* CACHED */
                          ),
                          createElementVNode(
                            "option",
                            { value: "TABLE_PER_CLASS" },
                            "Tabelle je Klasse",
                            -1
                            /* CACHED */
                          )
                        ])], 40, _hoisted_11$4)
                      ])
                    ],
                    2
                    /* CLASS */
                  );
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])
          ])
        ]),
        !anySelected.value ? (openBlock(), createElementBlock("p", _hoisted_12$4, [..._cache[6] || (_cache[6] = [
          createElementVNode(
            "i",
            {
              class: "pi pi-times-circle",
              "aria-hidden": "true"
            },
            null,
            -1
            /* CACHED */
          ),
          createTextVNode(
            " Bitte wählen Sie mindestens eine Klasse aus. ",
            -1
            /* CACHED */
          )
        ])])) : createCommentVNode("v-if", true)
      ]);
    };
  }
});

const EntitiesStep = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-e1efda72"]]);

const _hoisted_1$3 = { class: "step" };
const _hoisted_2$3 = { class: "entity-pick" };
const _hoisted_3$3 = ["value"];
const _hoisted_4$3 = {
  key: 0,
  class: "table-card"
};
const _hoisted_5$3 = { class: "check" };
const _hoisted_6$3 = ["checked", "onChange"];
const _hoisted_7$3 = { class: "feat" };
const _hoisted_8$3 = ["value", "onInput"];
const _hoisted_9$3 = ["value", "onChange"];
const _hoisted_10$3 = ["value", "onChange"];
const _hoisted_11$3 = {
  key: 1,
  class: "muted"
};
const _hoisted_12$3 = { class: "tight" };
const _hoisted_13$2 = ["checked", "onChange"];
const _hoisted_14$1 = { class: "tight" };
const _hoisted_15 = ["checked", "onChange"];
const _hoisted_16 = { class: "tight" };
const _hoisted_17 = ["value", "onInput"];
const _hoisted_18 = {
  key: 1,
  class: "warn"
};
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "ColumnsStep",
  setup(__props) {
    const entities = computed(() => {
      void version.value;
      return (setup.value?.entities ?? []).filter((e) => e.selected);
    });
    const selectedIndex = ref(0);
    const current = computed(() => entities.value[selectedIndex.value] ?? entities.value[0]);
    const hasId = computed(
      () => !!current.value?.attributes.some((a) => a.selected && a.role === AttributeRole.ID)
    );
    function typeName(a) {
      const t = a.feature.getEType?.();
      return t?.getName?.() ?? "";
    }
    function str(event) {
      return event.target.value;
    }
    function toggle(a, event) {
      a.selected = event.target.checked;
      touch();
    }
    function setRole(a, event) {
      a.role = event.target.value;
      if (a.role === AttributeRole.ID) {
        a.nullable = false;
        a.unique = true;
      }
      touch();
    }
    function setStrategy(a, event) {
      a.idStrategy = event.target.value;
      touch();
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$3, [
        _cache[6] || (_cache[6] = createElementVNode(
          "h2",
          null,
          "Spalten",
          -1
          /* CACHED */
        )),
        _cache[7] || (_cache[7] = createElementVNode(
          "p",
          { class: "lead" },
          " Prüfen Sie Spaltennamen, Schlüssel und Pflichtfelder. Die Vorschläge stammen aus dem Modell — Änderungen hier gelten nur für die Datenbank, das Modell bleibt unberührt. ",
          -1
          /* CACHED */
        )),
        createElementVNode("label", _hoisted_2$3, [
          _cache[1] || (_cache[1] = createTextVNode(
            " Klasse ",
            -1
            /* CACHED */
          )),
          withDirectives(createElementVNode(
            "select",
            {
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => selectedIndex.value = $event)
            },
            [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(entities.value, (e, i) => {
                  return openBlock(), createElementBlock("option", {
                    key: i,
                    value: i
                  }, toDisplayString(e.targetClass.getName()) + " → " + toDisplayString(e.tableName), 9, _hoisted_3$3);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ],
            512
            /* NEED_PATCH */
          ), [
            [vModelSelect, selectedIndex.value]
          ])
        ]),
        current.value ? (openBlock(), createElementBlock("div", _hoisted_4$3, [
          createElementVNode("table", null, [
            _cache[4] || (_cache[4] = createElementVNode(
              "thead",
              null,
              [
                createElementVNode("tr", null, [
                  createElementVNode("th", { class: "check" }),
                  createElementVNode("th", null, "Attribut"),
                  createElementVNode("th", null, "Spalte"),
                  createElementVNode("th", null, "Rolle"),
                  createElementVNode("th", null, "Schlüsselwert"),
                  createElementVNode("th", { class: "tight" }, "Pflicht"),
                  createElementVNode("th", { class: "tight" }, "Eindeutig"),
                  createElementVNode("th", { class: "tight" }, "Länge")
                ])
              ],
              -1
              /* CACHED */
            )),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(current.value.attributes, (a, i) => {
                  return openBlock(), createElementBlock(
                    "tr",
                    {
                      key: i,
                      class: normalizeClass({ off: !a.selected })
                    },
                    [
                      createElementVNode("td", _hoisted_5$3, [
                        createElementVNode("input", {
                          type: "checkbox",
                          checked: a.selected,
                          onChange: ($event) => toggle(a, $event)
                        }, null, 40, _hoisted_6$3)
                      ]),
                      createElementVNode("td", _hoisted_7$3, [
                        createTextVNode(
                          toDisplayString(a.feature.getName()) + " ",
                          1
                          /* TEXT */
                        ),
                        createElementVNode(
                          "small",
                          null,
                          toDisplayString(typeName(a)),
                          1
                          /* TEXT */
                        )
                      ]),
                      createElementVNode("td", null, [
                        createElementVNode("input", {
                          type: "text",
                          value: a.columnName,
                          onInput: ($event) => a.columnName = str($event)
                        }, null, 40, _hoisted_8$3)
                      ]),
                      createElementVNode("td", null, [
                        createElementVNode("select", {
                          value: a.role,
                          onChange: ($event) => setRole(a, $event)
                        }, [..._cache[2] || (_cache[2] = [
                          createElementVNode(
                            "option",
                            { value: "BASIC" },
                            "Wert",
                            -1
                            /* CACHED */
                          ),
                          createElementVNode(
                            "option",
                            { value: "ID" },
                            "Schlüssel",
                            -1
                            /* CACHED */
                          ),
                          createElementVNode(
                            "option",
                            { value: "VERSION" },
                            "Versionszähler",
                            -1
                            /* CACHED */
                          )
                        ])], 40, _hoisted_9$3)
                      ]),
                      createElementVNode("td", null, [
                        a.role === "ID" ? (openBlock(), createElementBlock("select", {
                          key: 0,
                          value: a.idStrategy,
                          onChange: ($event) => setStrategy(a, $event)
                        }, [..._cache[3] || (_cache[3] = [
                          createStaticVNode('<option value="NONE" data-v-ca738e18>selbst vergeben</option><option value="SEQUENCE" data-v-ca738e18>Sequenz</option><option value="IDENTITY" data-v-ca738e18>Auto-Wert der Datenbank</option><option value="UUID" data-v-ca738e18>UUID</option><option value="TABLE" data-v-ca738e18>Tabellen-Generator</option>', 5)
                        ])], 40, _hoisted_10$3)) : (openBlock(), createElementBlock("span", _hoisted_11$3, "—"))
                      ]),
                      createElementVNode("td", _hoisted_12$3, [
                        createElementVNode("input", {
                          type: "checkbox",
                          checked: !a.nullable,
                          onChange: ($event) => {
                            a.nullable = !$event.target.checked;
                            unref(touch)();
                          }
                        }, null, 40, _hoisted_13$2)
                      ]),
                      createElementVNode("td", _hoisted_14$1, [
                        createElementVNode("input", {
                          type: "checkbox",
                          checked: a.unique,
                          onChange: ($event) => {
                            a.unique = $event.target.checked;
                            unref(touch)();
                          }
                        }, null, 40, _hoisted_15)
                      ]),
                      createElementVNode("td", _hoisted_16, [
                        createElementVNode("input", {
                          type: "number",
                          min: "0",
                          value: a.length,
                          onInput: ($event) => a.length = Number(str($event)) || 0
                        }, null, 40, _hoisted_17)
                      ])
                    ],
                    2
                    /* CLASS */
                  );
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])
          ])
        ])) : createCommentVNode("v-if", true),
        current.value && !hasId.value ? (openBlock(), createElementBlock("p", _hoisted_18, [
          _cache[5] || (_cache[5] = createElementVNode(
            "i",
            {
              class: "pi pi-exclamation-triangle",
              "aria-hidden": "true"
            },
            null,
            -1
            /* CACHED */
          )),
          createTextVNode(
            " „" + toDisplayString(current.value.targetClass.getName()) + "“ hat keinen Schlüssel — ohne Schlüssel kann die Klasse nicht gespeichert werden. ",
            1
            /* TEXT */
          )
        ])) : createCommentVNode("v-if", true)
      ]);
    };
  }
});

const ColumnsStep = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-ca738e18"]]);

const _hoisted_1$2 = { class: "step" };
const _hoisted_2$2 = {
  key: 0,
  class: "empty"
};
const _hoisted_3$2 = {
  key: 1,
  class: "table-card"
};
const _hoisted_4$2 = { class: "check" };
const _hoisted_5$2 = ["checked", "onChange"];
const _hoisted_6$2 = { class: "feat" };
const _hoisted_7$2 = ["value", "onChange"];
const _hoisted_8$2 = ["value", "onChange"];
const _hoisted_9$2 = ["value", "placeholder", "onInput"];
const _hoisted_10$2 = ["value", "onChange"];
const _hoisted_11$2 = { class: "tight" };
const _hoisted_12$2 = ["checked", "onChange"];
const _hoisted_13$1 = {
  key: 2,
  class: "hintbox"
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "RelationsStep",
  setup(__props) {
    const rows = computed(() => {
      void version.value;
      const result = [];
      for (const entity of setup.value?.entities ?? []) {
        if (!entity.selected) continue;
        for (const relation of entity.relations) {
          result.push({
            key: `${entity.targetClass.getName()}.${relation.feature.getName()}`,
            entity,
            relation
          });
        }
      }
      return result;
    });
    const mappedByHint = computed(() => {
      const withMappedBy = rows.value.filter((r) => r.relation.mappedBy);
      return withMappedBy.length ? withMappedBy.map((r) => r.key).join(", ") : "";
    });
    function targetName(r) {
      return r.feature.getEReferenceType()?.getName() ?? "?";
    }
    function set(r, key, event) {
      const value = event.target.value;
      r[key] = value;
      touch();
    }
    function setCascade(r, event) {
      const checked = event.target.checked;
      r.cascadeAll = checked;
      r.orphanRemoval = checked;
      touch();
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$2, [
        _cache[5] || (_cache[5] = createElementVNode(
          "h2",
          null,
          [
            createTextVNode("Beziehungen "),
            createElementVNode("span", { class: "optional" }, "(optional)")
          ],
          -1
          /* CACHED */
        )),
        _cache[6] || (_cache[6] = createElementVNode(
          "p",
          { class: "lead" },
          " Referenzen zwischen Klassen werden als Fremdschlüssel oder Zwischentabelle gespeichert. Die Vorschläge folgen dem Modell: enthaltene Objekte hängen am Elternobjekt, freie Referenzen werden nur verknüpft. ",
          -1
          /* CACHED */
        )),
        rows.value.length === 0 ? (openBlock(), createElementBlock("p", _hoisted_2$2, " Die gewählten Klassen haben keine Referenzen — weiter zum nächsten Schritt. ")) : (openBlock(), createElementBlock("div", _hoisted_3$2, [
          createElementVNode("table", null, [
            _cache[3] || (_cache[3] = createElementVNode(
              "thead",
              null,
              [
                createElementVNode("tr", null, [
                  createElementVNode("th", { class: "check" }),
                  createElementVNode("th", null, "Referenz"),
                  createElementVNode("th", null, "Art"),
                  createElementVNode("th", null, "Speicherung"),
                  createElementVNode("th", null, "Name"),
                  createElementVNode("th", null, "Laden"),
                  createElementVNode("th", { class: "tight" }, "Mit Eltern")
                ])
              ],
              -1
              /* CACHED */
            )),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(rows.value, (row) => {
                  return openBlock(), createElementBlock(
                    "tr",
                    {
                      key: row.key,
                      class: normalizeClass({ off: !row.relation.selected })
                    },
                    [
                      createElementVNode("td", _hoisted_4$2, [
                        createElementVNode("input", {
                          type: "checkbox",
                          checked: row.relation.selected,
                          onChange: ($event) => {
                            row.relation.selected = $event.target.checked;
                            unref(touch)();
                          }
                        }, null, 40, _hoisted_5$2)
                      ]),
                      createElementVNode("td", _hoisted_6$2, [
                        createTextVNode(
                          toDisplayString(row.entity.targetClass.getName()) + "." + toDisplayString(row.relation.feature.getName()) + " ",
                          1
                          /* TEXT */
                        ),
                        createElementVNode(
                          "small",
                          null,
                          "→ " + toDisplayString(targetName(row.relation)),
                          1
                          /* TEXT */
                        )
                      ]),
                      createElementVNode("td", null, [
                        createElementVNode("select", {
                          value: row.relation.kind,
                          onChange: ($event) => set(row.relation, "kind", $event)
                        }, [..._cache[0] || (_cache[0] = [
                          createElementVNode(
                            "option",
                            { value: "ONE_TO_ONE" },
                            "1 : 1",
                            -1
                            /* CACHED */
                          ),
                          createElementVNode(
                            "option",
                            { value: "ONE_TO_MANY" },
                            "1 : n",
                            -1
                            /* CACHED */
                          ),
                          createElementVNode(
                            "option",
                            { value: "MANY_TO_ONE" },
                            "n : 1",
                            -1
                            /* CACHED */
                          ),
                          createElementVNode(
                            "option",
                            { value: "MANY_TO_MANY" },
                            "n : m",
                            -1
                            /* CACHED */
                          )
                        ])], 40, _hoisted_7$2)
                      ]),
                      createElementVNode("td", null, [
                        createElementVNode("select", {
                          value: row.relation.joinStrategy,
                          onChange: ($event) => set(row.relation, "joinStrategy", $event)
                        }, [..._cache[1] || (_cache[1] = [
                          createElementVNode(
                            "option",
                            { value: "JOIN_COLUMN" },
                            "Fremdschlüssel-Spalte",
                            -1
                            /* CACHED */
                          ),
                          createElementVNode(
                            "option",
                            { value: "JOIN_TABLE" },
                            "Zwischentabelle",
                            -1
                            /* CACHED */
                          )
                        ])], 40, _hoisted_8$2)
                      ]),
                      createElementVNode("td", null, [
                        createElementVNode("input", {
                          type: "text",
                          value: row.relation.joinName,
                          placeholder: row.relation.joinStrategy === "JOIN_TABLE" ? "automatisch" : "automatisch",
                          onInput: ($event) => row.relation.joinName = $event.target.value
                        }, null, 40, _hoisted_9$2)
                      ]),
                      createElementVNode("td", null, [
                        createElementVNode("select", {
                          value: row.relation.fetch,
                          onChange: ($event) => set(row.relation, "fetch", $event)
                        }, [..._cache[2] || (_cache[2] = [
                          createElementVNode(
                            "option",
                            { value: "LAZY" },
                            "bei Bedarf",
                            -1
                            /* CACHED */
                          ),
                          createElementVNode(
                            "option",
                            { value: "EAGER" },
                            "sofort",
                            -1
                            /* CACHED */
                          )
                        ])], 40, _hoisted_10$2)
                      ]),
                      createElementVNode("td", _hoisted_11$2, [
                        createElementVNode("input", {
                          type: "checkbox",
                          checked: row.relation.cascadeAll,
                          title: "Änderungen und Löschen an den verknüpften Objekten mitführen",
                          onChange: ($event) => setCascade(row.relation, $event)
                        }, null, 40, _hoisted_12$2)
                      ])
                    ],
                    2
                    /* CLASS */
                  );
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])
          ])
        ])),
        mappedByHint.value ? (openBlock(), createElementBlock("p", _hoisted_13$1, [
          _cache[4] || (_cache[4] = createElementVNode(
            "i",
            {
              class: "pi pi-info-circle",
              "aria-hidden": "true"
            },
            null,
            -1
            /* CACHED */
          )),
          createElementVNode(
            "span",
            null,
            " Bei zweiseitigen Beziehungen trägt nur eine Seite den Fremdschlüssel; die andere verweist darauf (" + toDisplayString(mappedByHint.value) + "). Das ist automatisch gesetzt. ",
            1
            /* TEXT */
          )
        ])) : createCommentVNode("v-if", true)
      ]);
    };
  }
});

const RelationsStep = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-ad58bc71"]]);

const EORM_NS_URI = "https://eclipse.org/fennec/persistence/eorm/1.0.0";
const ECORE_NS_URI = "http://www.eclipse.org/emf/2002/Ecore";
function escapeXml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function isReference(f) {
  return typeof f.isContainment === "function";
}
function featureHref(f) {
  const owner = f.getEContainingClass();
  const pkg = owner?.getEPackage();
  if (!owner || !pkg?.getNsURI()) {
    throw new Error(`Feature ${f.getName()} hat keine auflösbare deklarierende Klasse`);
  }
  return `${pkg.getNsURI()}#//${owner.getName()}/${f.getName()}`;
}
function eClassHref(eClass) {
  const pkg = eClass.getEPackage();
  if (!pkg?.getNsURI()) throw new Error(`Klasse ${eClass.getName()} hat kein Package mit nsURI`);
  return `${pkg.getNsURI()}#//${eClass.getName()}`;
}
function featureAccessor(f, indent) {
  const xsiType = isReference(f) ? "ecore:EReference" : "ecore:EAttribute";
  return [
    `${indent}<accessibleObject xsi:type="eorm:EFeatureObject" name="${escapeXml(f.getName() ?? "")}">`,
    `${indent}  <feature xsi:type="${xsiType}" href="${escapeXml(featureHref(f))}"/>`,
    `${indent}</accessibleObject>`
  ];
}
function columnElement(a, indent) {
  const name = a.columnName || a.feature.getName() || "value";
  const parts = [
    `insertable="true"`,
    `name="${escapeXml(name)}"`,
    `nullable="${a.nullable ? "true" : "false"}"`,
    `updatable="true"`
  ];
  if (a.unique) parts.push('unique="true"');
  if (a.length && a.length > 0) parts.push(`length="${a.length}"`);
  return `${indent}<column ${parts.join(" ")}/>`;
}
const RELATION_TAG = {
  [RelationKind.ONE_TO_ONE]: "oneToOne",
  [RelationKind.ONE_TO_MANY]: "oneToMany",
  [RelationKind.MANY_TO_ONE]: "manyToOne",
  [RelationKind.MANY_TO_MANY]: "manyToMany"
};
function relationElement(r, entity, indent) {
  const tag = RELATION_TAG[r.kind] ?? "oneToMany";
  const name = r.feature.getName() ?? "ref";
  const attrs = [`access="FIELD"`, `name="${escapeXml(name)}"`];
  if (r.fetch) attrs.push(`fetch="${r.fetch === FetchMode.EAGER ? "EAGER" : "LAZY"}"`);
  const supportsMappedBy = r.kind !== RelationKind.MANY_TO_ONE;
  if (supportsMappedBy && r.mappedBy) attrs.push(`mappedBy="${escapeXml(r.mappedBy)}"`);
  if (r.kind !== RelationKind.MANY_TO_ONE) {
    attrs.push(`orphanRemoval="${r.orphanRemoval ? "true" : "false"}"`);
  }
  if (r.batch) attrs.push(`batch="true"`);
  const lines = [`${indent}<${tag} ${attrs.join(" ")}>`];
  lines.push(...featureAccessor(r.feature, `${indent}  `));
  if (r.cascadeAll) {
    lines.push(`${indent}  <cascade>`, `${indent}    <cascadeAll/>`, `${indent}  </cascade>`);
  }
  if (!r.mappedBy) {
    const target = r.feature.getEReferenceType();
    const joinName = r.joinName || (r.joinStrategy === JoinStrategy.JOIN_TABLE ? `${(entity.tableName || entity.targetClass.getName() || "").toUpperCase()}__${(target?.getName() ?? "").toUpperCase()}` : `${name}_id`);
    if (r.joinStrategy === JoinStrategy.JOIN_TABLE) {
      lines.push(`${indent}  <joinTable name="${escapeXml(joinName)}">`);
      lines.push(`${indent}    <joinColumn name="${escapeXml(name)}_source"/>`);
      lines.push(`${indent}    <inverseJoinColumn name="${escapeXml(name)}_target"/>`);
      lines.push(`${indent}  </joinTable>`);
    } else {
      lines.push(`${indent}  <joinColumn name="${escapeXml(joinName)}"/>`);
    }
  }
  lines.push(`${indent}</${tag}>`);
  return lines;
}
const RESERVED_SQL = /* @__PURE__ */ new Set([
  "order",
  "user",
  "group",
  "key",
  "year",
  "month",
  "day",
  "date",
  "time",
  "timestamp",
  "value",
  "values",
  "table",
  "column",
  "select",
  "from",
  "where",
  "index",
  "check",
  "primary",
  "foreign",
  "default",
  "null",
  "level",
  "size",
  "start",
  "end",
  "position"
]);
function buildEormXmi(setup) {
  const warnings = [];
  const pkg = setup.modelPackage;
  if (!pkg?.getNsURI()) throw new Error("Es wurde kein EMF-Modell (EPackage) gewählt");
  const mappingName = setup.mappingName?.trim() || pkg.getName() || "mapping";
  const schema = setup.schema?.trim() || mappingName.toUpperCase();
  const eormFileName = `${mappingName}.eorm`;
  const entities = setup.entities.filter((e) => e.selected);
  if (entities.length === 0) throw new Error("Es wurde keine Klasse zum Speichern ausgewählt");
  const lines = [];
  lines.push('<?xml version="1.0" encoding="UTF-8"?>');
  lines.push("<eorm:EntityMappings");
  lines.push('    xmi:version="2.0"');
  lines.push('    xmlns:xmi="http://www.omg.org/XMI"');
  lines.push('    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"');
  lines.push(`    xmlns:ecore="${ECORE_NS_URI}"`);
  lines.push(`    xmlns:eorm="${EORM_NS_URI}"`);
  lines.push(`    name="${escapeXml(mappingName)}"`);
  lines.push(`    package="${escapeXml(pkg.getNsURI())}"`);
  lines.push(`    schema="${escapeXml(schema)}">`);
  if (setup.delimitedIdentifiers) {
    lines.push("  <persistenceUnitMetadata>");
    lines.push("    <persistenceUnitDefaults>");
    lines.push("      <delimitedIdentifiers/>");
    lines.push("    </persistenceUnitDefaults>");
    lines.push("  </persistenceUnitMetadata>");
  }
  for (const entity of entities) {
    const eClass = entity.targetClass;
    const entityName = entity.entityName || eClass.getName() || "Entity";
    const tableName = entity.tableName || (eClass.getName() ?? "TABLE").toUpperCase();
    if (RESERVED_SQL.has(tableName.toLowerCase())) {
      warnings.push(
        `Tabelle „${tableName}" ist ein SQL-Schlüsselwort — aktivieren Sie „Bezeichner in Anführungszeichen" oder wählen Sie einen anderen Namen.`
      );
    }
    lines.push(`  <entity access="FIELD" name="${escapeXml(entityName)}">`);
    lines.push(
      `    <accessibleObject xsi:type="eorm:EClassObject" name="${escapeXml(eClass.getName() ?? "")}">`
    );
    lines.push(`      <eclass href="${escapeXml(eClassHref(eClass))}"/>`);
    lines.push("    </accessibleObject>");
    lines.push(`    <table name="${escapeXml(tableName)}"/>`);
    if (entity.inheritance && entity.inheritance !== InheritanceStrategy.NONE) {
      lines.push(`    <inheritance strategy="${entity.inheritance}"/>`);
      lines.push(`    <discriminatorValue>${escapeXml(entityName)}</discriminatorValue>`);
      lines.push(
        `    <discriminatorColumn name="${escapeXml(entity.discriminatorColumn || "DTYPE")}" discriminatorType="STRING"/>`
      );
    }
    const attributes = entity.attributes.filter((a) => a.selected);
    const relations = entity.relations.filter((r) => r.selected);
    const ids = attributes.filter((a) => a.role === AttributeRole.ID);
    if (ids.length === 0) {
      warnings.push(
        `Klasse „${entityName}" hat keinen Schlüssel — bitte ein Attribut als Schlüssel markieren (im Ecore entspricht das einem iD-Attribut).`
      );
    }
    if (attributes.length || relations.length) {
      lines.push("    <attributes>");
      for (const a of attributes) {
        const columnName = a.columnName || a.feature.getName() || "value";
        if (RESERVED_SQL.has(columnName.toLowerCase())) {
          warnings.push(
            `Spalte „${columnName}" (${entityName}) ist ein SQL-Schlüsselwort — Bezeichner-Quoting aktivieren oder umbenennen.`
          );
        }
        const name = a.feature.getName() ?? "value";
        if (a.role === AttributeRole.ID) {
          lines.push(`      <id access="FIELD" name="${escapeXml(name)}">`);
          lines.push(...featureAccessor(a.feature, "        "));
          lines.push(columnElement(a, "        "));
          if (a.idStrategy === IdStrategy.SEQUENCE) {
            const seq = a.sequenceName || `SEQ_${(entity.targetClass.getName() ?? "").toUpperCase()}_${name.toUpperCase()}`;
            lines.push(`        <sequenceGenerator name="${escapeXml(seq)}" sequenceName="${escapeXml(seq)}"/>`);
            lines.push('        <generatedValue strategy="SEQUENCE"/>');
          } else if (a.idStrategy && a.idStrategy !== IdStrategy.NONE) {
            lines.push(`        <generatedValue strategy="${a.idStrategy}"/>`);
          }
          lines.push("      </id>");
        } else if (a.role === AttributeRole.VERSION) {
          lines.push(`      <version access="FIELD" name="${escapeXml(name)}">`);
          lines.push(...featureAccessor(a.feature, "        "));
          lines.push(columnElement(a, "        "));
          lines.push("      </version>");
        } else {
          lines.push(
            `      <basic access="FIELD" name="${escapeXml(name)}" fetch="EAGER" optional="${a.nullable ? "true" : "false"}">`
          );
          lines.push(...featureAccessor(a.feature, "        "));
          lines.push(columnElement(a, "        "));
          lines.push("      </basic>");
        }
      }
      for (const r of relations) {
        lines.push(...relationElement(r, entity, "      "));
      }
      lines.push("    </attributes>");
    }
    lines.push(`    <class xsi:type="ecore:EClass" href="${escapeXml(eClassHref(eClass))}"/>`);
    lines.push("  </entity>");
  }
  lines.push("</eorm:EntityMappings>");
  return { eormXmi: lines.join("\n") + "\n", eormFileName, warnings };
}

const _hoisted_1$1 = { class: "step" };
const _hoisted_2$1 = { class: "card" };
const _hoisted_3$1 = { class: "quoting" };
const _hoisted_4$1 = ["checked"];
const _hoisted_5$1 = {
  key: 0,
  class: "warnbox"
};
const _hoisted_6$1 = {
  key: 1,
  class: "publish-card"
};
const _hoisted_7$1 = { class: "publish-row" };
const _hoisted_8$1 = ["value"];
const _hoisted_9$1 = ["value"];
const _hoisted_10$1 = ["disabled"];
const _hoisted_11$1 = { class: "actions" };
const _hoisted_12$1 = { class: "filename" };
const _hoisted_13 = { class: "preview" };
const _hoisted_14 = {
  key: 1,
  class: "error"
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "SummaryStep",
  setup(__props) {
    const setupValue = computed(() => {
      void version.value;
      return setup.value;
    });
    const berechnet = computed(() => {
      void version.value;
      if (!setup.value) {
        return { wert: void 0, fehler: "Es wurde noch kein Modell geladen." };
      }
      try {
        return { wert: buildEormXmi(setup.value), fehler: "" };
      } catch (e) {
        return { wert: void 0, fehler: e instanceof Error ? e.message : String(e) };
      }
    });
    const result = computed(() => berechnet.value.wert);
    const error = computed(() => berechnet.value.fehler);
    const tableSummary = computed(() => {
      const entities = (setupValue.value?.entities ?? []).filter((e) => e.selected);
      return entities.map((e) => e.tableName).join(", ");
    });
    const relationCount = computed(() => {
      const entities = (setupValue.value?.entities ?? []).filter((e) => e.selected);
      const count = entities.reduce((n, e) => n + e.relations.filter((r) => r.selected).length, 0);
      return count === 0 ? "keine" : String(count);
    });
    function setQuoting(event) {
      if (!setup.value) return;
      setup.value.delimitedIdentifiers = event.target.checked;
      touch();
    }
    const registries = ref([]);
    const publishRegistry = ref("");
    const publishStage = ref("");
    const publishing = ref(false);
    const publishState = ref("");
    const publishMessage = ref("");
    const canPublish = computed(() => !!atlasSource.value?.canPublish && registries.value.length > 0);
    const writableStages = computed(
      () => registries.value.find((r) => r.name === publishRegistry.value)?.stages.filter((s) => s.writable) ?? []
    );
    onMounted(async () => {
      const source = atlasSource.value;
      if (!source?.canPublish) return;
      try {
        registries.value = await source.listRegistries();
        const preferred = registries.value.find((r) => r.name === "mappings") ?? registries.value[0];
        if (preferred) {
          publishRegistry.value = preferred.name;
          const stages = preferred.stages.filter((s) => s.writable);
          publishStage.value = (stages.find((s) => !s.final) ?? stages[0])?.name ?? "";
        }
      } catch {
        registries.value = [];
      }
    });
    watch(publishRegistry, () => {
      const stages = writableStages.value;
      publishStage.value = (stages.find((s) => !s.final) ?? stages[0])?.name ?? "";
    });
    async function publish(fileName, content) {
      const source = atlasSource.value;
      if (!source) return;
      publishing.value = true;
      publishState.value = "";
      try {
        await source.publishObject(publishRegistry.value, publishStage.value, fileName, content, {
          name: fileName,
          override: true
        });
        publishState.value = "ok";
        publishMessage.value = `${fileName} liegt jetzt in ${publishRegistry.value}/${publishStage.value}.`;
      } catch (e) {
        publishState.value = "error";
        publishMessage.value = e instanceof Error ? e.message : String(e);
      } finally {
        publishing.value = false;
      }
    }
    function download(fileName, content) {
      const blob = new Blob([content], { type: "application/xml" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      a.click();
      URL.revokeObjectURL(url);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$1, [
        _cache[20] || (_cache[20] = createElementVNode(
          "h2",
          null,
          "Zusammenfassung",
          -1
          /* CACHED */
        )),
        result.value ? (openBlock(), createElementBlock(
          Fragment,
          { key: 0 },
          [
            createElementVNode("div", _hoisted_2$1, [
              createElementVNode("dl", null, [
                _cache[5] || (_cache[5] = createElementVNode(
                  "dt",
                  null,
                  [
                    createElementVNode("i", {
                      class: "pi pi-box",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" Modell")
                  ],
                  -1
                  /* CACHED */
                )),
                createElementVNode("dd", null, [
                  createTextVNode(
                    toDisplayString(setupValue.value?.modelPackage?.getName()) + " ",
                    1
                    /* TEXT */
                  ),
                  createElementVNode(
                    "small",
                    null,
                    toDisplayString(setupValue.value?.modelPackage?.getNsURI()),
                    1
                    /* TEXT */
                  )
                ]),
                _cache[6] || (_cache[6] = createElementVNode(
                  "dt",
                  null,
                  [
                    createElementVNode("i", {
                      class: "pi pi-tag",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" Mapping-Name")
                  ],
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "dd",
                  null,
                  toDisplayString(setupValue.value?.mappingName),
                  1
                  /* TEXT */
                ),
                _cache[7] || (_cache[7] = createElementVNode(
                  "dt",
                  null,
                  [
                    createElementVNode("i", {
                      class: "pi pi-database",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" Schema")
                  ],
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "dd",
                  null,
                  toDisplayString(setupValue.value?.schema),
                  1
                  /* TEXT */
                ),
                _cache[8] || (_cache[8] = createElementVNode(
                  "dt",
                  null,
                  [
                    createElementVNode("i", {
                      class: "pi pi-table",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" Tabellen")
                  ],
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "dd",
                  null,
                  toDisplayString(tableSummary.value),
                  1
                  /* TEXT */
                ),
                _cache[9] || (_cache[9] = createElementVNode(
                  "dt",
                  null,
                  [
                    createElementVNode("i", {
                      class: "pi pi-link",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" Beziehungen")
                  ],
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "dd",
                  null,
                  toDisplayString(relationCount.value),
                  1
                  /* TEXT */
                )
              ])
            ]),
            createElementVNode("label", _hoisted_3$1, [
              createElementVNode("input", {
                type: "checkbox",
                checked: setupValue.value?.delimitedIdentifiers,
                onChange: _cache[0] || (_cache[0] = ($event) => setQuoting($event))
              }, null, 40, _hoisted_4$1),
              _cache[10] || (_cache[10] = createTextVNode(
                " Bezeichner in Anführungszeichen setzen ",
                -1
                /* CACHED */
              )),
              _cache[11] || (_cache[11] = createElementVNode(
                "small",
                null,
                'nötig, wenn Tabellen- oder Spaltennamen SQL-Schlüsselwörter sind (z. B. „order")',
                -1
                /* CACHED */
              ))
            ]),
            result.value.warnings.length ? (openBlock(), createElementBlock("div", _hoisted_5$1, [
              _cache[12] || (_cache[12] = createElementVNode(
                "i",
                {
                  class: "pi pi-exclamation-triangle",
                  "aria-hidden": "true"
                },
                null,
                -1
                /* CACHED */
              )),
              createElementVNode("ul", null, [
                (openBlock(true), createElementBlock(
                  Fragment,
                  null,
                  renderList(result.value.warnings, (w, i) => {
                    return openBlock(), createElementBlock(
                      "li",
                      { key: i },
                      toDisplayString(w),
                      1
                      /* TEXT */
                    );
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])
            ])) : createCommentVNode("v-if", true),
            createCommentVNode(" In den Modelatlas veröffentlichen "),
            canPublish.value ? (openBlock(), createElementBlock("div", _hoisted_6$1, [
              _cache[15] || (_cache[15] = createElementVNode(
                "h4",
                null,
                [
                  createElementVNode("i", {
                    class: "pi pi-cloud-upload",
                    "aria-hidden": "true"
                  }),
                  createTextVNode(" In den Modelatlas veröffentlichen")
                ],
                -1
                /* CACHED */
              )),
              createElementVNode("div", _hoisted_7$1, [
                createElementVNode("label", null, [
                  _cache[13] || (_cache[13] = createTextVNode(
                    " Registry ",
                    -1
                    /* CACHED */
                  )),
                  withDirectives(createElementVNode(
                    "select",
                    {
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => publishRegistry.value = $event)
                    },
                    [
                      (openBlock(true), createElementBlock(
                        Fragment,
                        null,
                        renderList(registries.value, (r) => {
                          return openBlock(), createElementBlock("option", {
                            key: r.name,
                            value: r.name
                          }, toDisplayString(r.name), 9, _hoisted_8$1);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ],
                    512
                    /* NEED_PATCH */
                  ), [
                    [vModelSelect, publishRegistry.value]
                  ])
                ]),
                createElementVNode("label", null, [
                  _cache[14] || (_cache[14] = createTextVNode(
                    " Stage ",
                    -1
                    /* CACHED */
                  )),
                  withDirectives(createElementVNode(
                    "select",
                    {
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => publishStage.value = $event)
                    },
                    [
                      (openBlock(true), createElementBlock(
                        Fragment,
                        null,
                        renderList(writableStages.value, (st) => {
                          return openBlock(), createElementBlock("option", {
                            key: st.name,
                            value: st.name
                          }, toDisplayString(st.name), 9, _hoisted_9$1);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ],
                    512
                    /* NEED_PATCH */
                  ), [
                    [vModelSelect, publishStage.value]
                  ])
                ]),
                createElementVNode("button", {
                  type: "button",
                  class: "btn primary",
                  disabled: publishing.value || !publishRegistry.value || !publishStage.value,
                  onClick: _cache[3] || (_cache[3] = ($event) => publish(result.value.eormFileName, result.value.eormXmi))
                }, [
                  createElementVNode(
                    "i",
                    {
                      class: normalizeClass(publishing.value ? "pi pi-spinner pi-spin" : "pi pi-cloud-upload"),
                      "aria-hidden": "true"
                    },
                    null,
                    2
                    /* CLASS */
                  ),
                  createTextVNode(
                    " " + toDisplayString(publishing.value ? "Veröffentliche …" : "Veröffentlichen"),
                    1
                    /* TEXT */
                  )
                ], 8, _hoisted_10$1)
              ]),
              publishState.value ? (openBlock(), createElementBlock(
                "p",
                {
                  key: 0,
                  class: normalizeClass(["publish-status", publishState.value])
                },
                [
                  createElementVNode(
                    "i",
                    {
                      class: normalizeClass(publishState.value === "ok" ? "pi pi-check-circle" : "pi pi-times-circle"),
                      "aria-hidden": "true"
                    },
                    null,
                    2
                    /* CLASS */
                  ),
                  createTextVNode(
                    " " + toDisplayString(publishMessage.value),
                    1
                    /* TEXT */
                  )
                ],
                2
                /* CLASS */
              )) : createCommentVNode("v-if", true)
            ])) : createCommentVNode("v-if", true),
            createElementVNode("div", _hoisted_11$1, [
              createElementVNode("button", {
                type: "button",
                class: "btn primary",
                onClick: _cache[4] || (_cache[4] = ($event) => download(result.value.eormFileName, result.value.eormXmi))
              }, [
                _cache[16] || (_cache[16] = createElementVNode(
                  "i",
                  {
                    class: "pi pi-download",
                    "aria-hidden": "true"
                  },
                  null,
                  -1
                  /* CACHED */
                )),
                _cache[17] || (_cache[17] = createTextVNode(
                  " Mapping herunterladen ",
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "span",
                  _hoisted_12$1,
                  toDisplayString(result.value.eormFileName),
                  1
                  /* TEXT */
                )
              ])
            ]),
            createElementVNode("details", _hoisted_13, [
              createElementVNode("summary", null, [
                _cache[18] || (_cache[18] = createElementVNode(
                  "i",
                  {
                    class: "pi pi-code",
                    "aria-hidden": "true"
                  },
                  null,
                  -1
                  /* CACHED */
                )),
                createTextVNode(
                  " " + toDisplayString(result.value.eormFileName) + " ansehen",
                  1
                  /* TEXT */
                )
              ]),
              createElementVNode(
                "pre",
                null,
                toDisplayString(result.value.eormXmi),
                1
                /* TEXT */
              )
            ])
          ],
          64
          /* STABLE_FRAGMENT */
        )) : (openBlock(), createElementBlock("p", _hoisted_14, [
          _cache[19] || (_cache[19] = createElementVNode(
            "i",
            {
              class: "pi pi-times-circle",
              "aria-hidden": "true"
            },
            null,
            -1
            /* CACHED */
          )),
          createTextVNode(
            " " + toDisplayString(error.value),
            1
            /* TEXT */
          )
        ]))
      ]);
    };
  }
});

const SummaryStep = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-e9a0b2b6"]]);

const _hoisted_1 = { class: "wizard" };
const _hoisted_2 = { class: "steps" };
const _hoisted_3 = ["onClick"];
const _hoisted_4 = { class: "dot" };
const _hoisted_5 = {
  key: 0,
  class: "pi pi-check",
  "aria-hidden": "true"
};
const _hoisted_6 = { class: "step-title" };
const _hoisted_7 = {
  key: 0,
  class: "connector",
  "aria-hidden": "true"
};
const _hoisted_8 = { class: "body" };
const _hoisted_9 = { class: "nav" };
const _hoisted_10 = ["disabled"];
const _hoisted_11 = {
  key: 0,
  class: "hint"
};
const _hoisted_12 = ["disabled"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "WizardShell",
  setup(__props) {
    const steps = [
      { id: "model", title: "Modell" },
      { id: "entities", title: "Klassen" },
      { id: "columns", title: "Spalten" },
      { id: "relations", title: "Beziehungen" },
      { id: "summary", title: "Zusammenfassung" }
    ];
    const current = ref(0);
    const currentStep = computed(() => steps[current.value]);
    const blockReason = computed(() => {
      void version.value;
      const s = setup.value;
      switch (currentStep.value.id) {
        case "model":
          return s ? "" : "Bitte laden Sie zuerst ein EMF-Modell.";
        case "entities": {
          const selected = (s?.entities ?? []).filter((e) => e.selected);
          if (selected.length === 0) return "Bitte wählen Sie mindestens eine Klasse aus.";
          const noTable = selected.find((e) => !e.tableName?.trim());
          return noTable ? `Bitte einen Tabellennamen für „${noTable.targetClass.getName()}" angeben.` : "";
        }
        case "columns": {
          const withoutId = (s?.entities ?? []).filter((e) => e.selected).find((e) => !e.attributes.some((a) => a.selected && a.role === AttributeRole.ID));
          return withoutId ? `„${withoutId.targetClass.getName()}" braucht einen Schlüssel — bitte ein Attribut als Schlüssel markieren.` : "";
        }
        default:
          return "";
      }
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createElementVNode("ol", _hoisted_2, [
          (openBlock(), createElementBlock(
            Fragment,
            null,
            renderList(steps, (s, i) => {
              return createElementVNode("li", {
                key: s.id,
                class: normalizeClass({ active: i === current.value, done: i < current.value, clickable: i < current.value }),
                onClick: ($event) => i < current.value ? current.value = i : void 0
              }, [
                createElementVNode("span", _hoisted_4, [
                  i < current.value ? (openBlock(), createElementBlock("i", _hoisted_5)) : (openBlock(), createElementBlock(
                    Fragment,
                    { key: 1 },
                    [
                      createTextVNode(
                        toDisplayString(i + 1),
                        1
                        /* TEXT */
                      )
                    ],
                    64
                    /* STABLE_FRAGMENT */
                  ))
                ]),
                createElementVNode(
                  "span",
                  _hoisted_6,
                  toDisplayString(s.title),
                  1
                  /* TEXT */
                ),
                i < steps.length - 1 ? (openBlock(), createElementBlock("span", _hoisted_7)) : createCommentVNode("v-if", true)
              ], 10, _hoisted_3);
            }),
            64
            /* STABLE_FRAGMENT */
          ))
        ]),
        createElementVNode("div", _hoisted_8, [
          currentStep.value.id === "model" ? (openBlock(), createBlock(ModelSourceStep, { key: 0 })) : currentStep.value.id === "entities" ? (openBlock(), createBlock(EntitiesStep, { key: 1 })) : currentStep.value.id === "columns" ? (openBlock(), createBlock(ColumnsStep, { key: 2 })) : currentStep.value.id === "relations" ? (openBlock(), createBlock(RelationsStep, { key: 3 })) : currentStep.value.id === "summary" ? (openBlock(), createBlock(SummaryStep, { key: 4 })) : createCommentVNode("v-if", true)
        ]),
        createElementVNode("nav", _hoisted_9, [
          createElementVNode("button", {
            type: "button",
            class: "btn",
            disabled: current.value === 0,
            onClick: _cache[0] || (_cache[0] = ($event) => current.value--)
          }, [..._cache[2] || (_cache[2] = [
            createElementVNode(
              "i",
              {
                class: "pi pi-arrow-left",
                "aria-hidden": "true"
              },
              null,
              -1
              /* CACHED */
            ),
            createTextVNode(
              " Zurück ",
              -1
              /* CACHED */
            )
          ])], 8, _hoisted_10),
          blockReason.value ? (openBlock(), createElementBlock("span", _hoisted_11, [
            _cache[3] || (_cache[3] = createElementVNode(
              "i",
              {
                class: "pi pi-info-circle",
                "aria-hidden": "true"
              },
              null,
              -1
              /* CACHED */
            )),
            createTextVNode(
              " " + toDisplayString(blockReason.value),
              1
              /* TEXT */
            )
          ])) : createCommentVNode("v-if", true),
          current.value < steps.length - 1 ? (openBlock(), createElementBlock("button", {
            key: 1,
            type: "button",
            class: "btn primary next",
            disabled: !!blockReason.value,
            onClick: _cache[1] || (_cache[1] = ($event) => current.value++)
          }, [..._cache[4] || (_cache[4] = [
            createTextVNode(
              " Weiter ",
              -1
              /* CACHED */
            ),
            createElementVNode(
              "i",
              {
                class: "pi pi-arrow-right",
                "aria-hidden": "true"
              },
              null,
              -1
              /* CACHED */
            )
          ])], 8, _hoisted_12)) : createCommentVNode("v-if", true)
        ])
      ]);
    };
  }
});

const WizardShell = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-83e093d8"]]);

const PERSPECTIVE_ID = "eorm-mapping";
const PANEL_ID = "eorm-wizard";
async function activate(context) {
  await setupPackages();
  registerWizardWidgets();
  const atlasModule = context.getModule("storage-model-atlas");
  if (atlasModule?.ModelAtlasClient) {
    const AtlasClient = atlasModule.ModelAtlasClient;
    setAtlasClientFactory((options) => new AtlasClient(options));
    context.log.info("[eorm-wizard] Verwende ModelAtlasClient aus storage-model-atlas");
  }
  const perspectives = context.services.get("ui.registry.perspectives");
  perspectives?.registry.register({
    id: PERSPECTIVE_ID,
    name: "eorm-Assistent",
    icon: "pi pi-database",
    requiresWorkspace: false,
    order: 85,
    defaultLayout: {
      left: [],
      center: [PANEL_ID],
      right: [],
      bottom: []
    },
    defaultVisibility: { left: false, right: false, bottom: false }
  });
  const panels = context.services.get("ui.registry.panels");
  panels?.register({
    id: PANEL_ID,
    title: "eorm-Assistent",
    icon: "pi pi-database",
    component: markRaw(WizardShell),
    perspectives: [PERSPECTIVE_ID],
    defaultLocation: "center",
    defaultOrder: 0
  });
  const activities = context.services.get("ui.registry.activities");
  activities?.register({
    id: "eorm-mapping-wizard",
    icon: "pi pi-database",
    label: "eorm-Mapping",
    tooltip: "SensiNact-Mapping aus Sensormodell erzeugen",
    panelId: PANEL_ID,
    perspectiveId: PERSPECTIVE_ID,
    order: 30,
    perspectives: [PERSPECTIVE_ID]
  });
  context.services.register("ui.eorm-wizard.open", () => {
    const manager = context.services.get("ui.registry.perspectives");
    if (manager?.switchTo) {
      void manager.switchTo(PERSPECTIVE_ID);
      return;
    }
    context.services.get("ui.perspectives")?.usePerspective?.().switchTo(PERSPECTIVE_ID);
  });
  context.log.info("[eorm-wizard] Perspective, Panel und Activity registriert");
}
async function deactivate(context) {
  resetAtlasClientFactory();
  context.services.get("ui.registry.panels")?.unregister?.(PANEL_ID);
  context.services.get("ui.registry.activities")?.unregister?.("eorm-mapping-wizard");
  context.services.get("ui.registry.perspectives")?.registry.unregister?.(PERSPECTIVE_ID);
  context.log.info("[eorm-wizard] deaktiviert");
}

export { activate, deactivate };
//# sourceMappingURL=index.js.map
