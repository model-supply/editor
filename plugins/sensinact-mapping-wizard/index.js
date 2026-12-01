const { shallowRef, inject, provide, ref, computed, triggerRef, defineComponent, openBlock, createElementBlock, toDisplayString, createCommentVNode, createElementVNode, Fragment, renderList, createTextVNode, watch, onBeforeUnmount, createBlock, Teleport, withModifiers, normalizeStyle, normalizeClass, renderSlot, withCtx, withDirectives, vModelText, unref, isRef, vModelSelect, onMounted, vModelCheckbox, createVNode, markRaw } = __tsm__.require('vue');
const { BasicEPackage, BasicEClass, BasicEAttribute, BasicEReference, getEcorePackage, BasicEObject, BasicEFactory, BasicEEnum, BasicEEnumLiteral, registerEcorePackage, EPackageRegistry, BasicEDataType, URI, BasicResourceSet, XMIResourceFactory } = __tsm__.require('@emfts/core');
const { UimodelPackage, UimodelFactory, UIModelComposer } = __tsm__.require('@emfts/uimodel-composer');
const { componentRegistry } = __tsm__.require('@emfts/vue-registry');

class MappingwizardPackage extends BasicEPackage {
  static eNAME = "mappingwizard";
  static eNS_URI = "http://fennec/sensinact/mapping-wizard/1.0";
  static eNS_PREFIX = "mappingwizard";
  // Singleton instance
  static _instance;
  static get eINSTANCE() {
    if (!this._instance) {
      this._instance = new MappingwizardPackage();
      this._instance.init();
    }
    return this._instance;
  }
  /**
   * Literals for quick access to metaclasses and features
   */
  static Literals = {
    SENSOR_MAPPING_SETUP: null,
    SENSOR_MAPPING_SETUP__MAPPING_ID: null,
    SENSOR_MAPPING_SETUP__SENSOR_CLASS: null,
    SENSOR_MAPPING_SETUP__NAME_SOURCE: null,
    SENSOR_MAPPING_SETUP__NAME_PATH: null,
    SENSOR_MAPPING_SETUP__NAME_FALLBACK: null,
    SENSOR_MAPPING_SETUP__FRIENDLY_NAME_SOURCE: null,
    SENSOR_MAPPING_SETUP__FRIENDLY_NAME_PATH: null,
    SENSOR_MAPPING_SETUP__FRIENDLY_NAME: null,
    SENSOR_MAPPING_SETUP__TIMESTAMP: null,
    SENSOR_MAPPING_SETUP__LOCATION: null,
    SENSOR_MAPPING_SETUP__MEASUREMENTS: null,
    FEATURE_PATH: null,
    FEATURE_PATH__SEGMENTS: null,
    FEATURE_PATH__COLLECTION_INDEX: null,
    FEATURE_PATH__LABEL: null,
    TIMESTAMP_CHOICE: null,
    TIMESTAMP_CHOICE__SOURCE: null,
    TIMESTAMP_CHOICE__PATH: null,
    TIMESTAMP_CHOICE__FORMAT_HINT: null,
    LOCATION_CHOICE: null,
    LOCATION_CHOICE__MODE: null,
    LOCATION_CHOICE__LATITUDE: null,
    LOCATION_CHOICE__LONGITUDE: null,
    LOCATION_CHOICE__ELEVATION: null,
    LOCATION_CHOICE__LATITUDE_PATH: null,
    LOCATION_CHOICE__LONGITUDE_PATH: null,
    LOCATION_CHOICE__ELEVATION_PATH: null,
    MEASUREMENT: null,
    MEASUREMENT__SELECTED: null,
    MEASUREMENT__VALUE_PATH: null,
    MEASUREMENT__LABEL: null,
    MEASUREMENT__UNIT: null,
    MEASUREMENT__UNIT_PATH: null,
    MEASUREMENT__SERVICE_GROUP: null,
    MEASUREMENT__TARGET_TYPE: null,
    MEASUREMENT__STORAGE_PRESET: null,
    MEASUREMENT__RETENTION_PRESET: null
  };
  constructor() {
    super();
    this.setName(MappingwizardPackage.eNAME);
    this.setNsURI(MappingwizardPackage.eNS_URI);
    this.setNsPrefix(MappingwizardPackage.eNS_PREFIX);
  }
  /**
   * Initialize package contents
   */
  init() {
    const sensorMappingSetupClass = new BasicEClass();
    sensorMappingSetupClass.setName("SensorMappingSetup");
    sensorMappingSetupClass.setAbstract(false);
    sensorMappingSetupClass.setInterface(false);
    this.getEClassifiers().push(sensorMappingSetupClass);
    sensorMappingSetupClass.setEPackage(this);
    MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP = sensorMappingSetupClass;
    const sensorMappingSetup_mappingId = new BasicEAttribute();
    sensorMappingSetup_mappingId.setName("mappingId");
    sensorMappingSetup_mappingId.setLowerBound(1);
    sensorMappingSetup_mappingId.setUpperBound(1);
    sensorMappingSetupClass.getEStructuralFeatures().push(sensorMappingSetup_mappingId);
    MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP__MAPPING_ID = sensorMappingSetup_mappingId;
    const sensorMappingSetup_sensorClass = new BasicEReference();
    sensorMappingSetup_sensorClass.setContainment(false);
    sensorMappingSetup_sensorClass.setName("sensorClass");
    sensorMappingSetup_sensorClass.setLowerBound(1);
    sensorMappingSetup_sensorClass.setUpperBound(1);
    sensorMappingSetupClass.getEStructuralFeatures().push(sensorMappingSetup_sensorClass);
    MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP__SENSOR_CLASS = sensorMappingSetup_sensorClass;
    const sensorMappingSetup_nameSource = new BasicEAttribute();
    sensorMappingSetup_nameSource.setName("nameSource");
    sensorMappingSetup_nameSource.setLowerBound(1);
    sensorMappingSetup_nameSource.setUpperBound(1);
    sensorMappingSetupClass.getEStructuralFeatures().push(sensorMappingSetup_nameSource);
    MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP__NAME_SOURCE = sensorMappingSetup_nameSource;
    const sensorMappingSetup_namePath = new BasicEReference();
    sensorMappingSetup_namePath.setContainment(true);
    sensorMappingSetup_namePath.setName("namePath");
    sensorMappingSetup_namePath.setLowerBound(0);
    sensorMappingSetup_namePath.setUpperBound(1);
    sensorMappingSetupClass.getEStructuralFeatures().push(sensorMappingSetup_namePath);
    MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP__NAME_PATH = sensorMappingSetup_namePath;
    const sensorMappingSetup_nameFallback = new BasicEAttribute();
    sensorMappingSetup_nameFallback.setName("nameFallback");
    sensorMappingSetup_nameFallback.setLowerBound(0);
    sensorMappingSetup_nameFallback.setUpperBound(1);
    sensorMappingSetupClass.getEStructuralFeatures().push(sensorMappingSetup_nameFallback);
    MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP__NAME_FALLBACK = sensorMappingSetup_nameFallback;
    const sensorMappingSetup_friendlyNameSource = new BasicEAttribute();
    sensorMappingSetup_friendlyNameSource.setName("friendlyNameSource");
    sensorMappingSetup_friendlyNameSource.setLowerBound(1);
    sensorMappingSetup_friendlyNameSource.setUpperBound(1);
    sensorMappingSetupClass.getEStructuralFeatures().push(sensorMappingSetup_friendlyNameSource);
    MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP__FRIENDLY_NAME_SOURCE = sensorMappingSetup_friendlyNameSource;
    const sensorMappingSetup_friendlyNamePath = new BasicEReference();
    sensorMappingSetup_friendlyNamePath.setContainment(true);
    sensorMappingSetup_friendlyNamePath.setName("friendlyNamePath");
    sensorMappingSetup_friendlyNamePath.setLowerBound(0);
    sensorMappingSetup_friendlyNamePath.setUpperBound(1);
    sensorMappingSetupClass.getEStructuralFeatures().push(sensorMappingSetup_friendlyNamePath);
    MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP__FRIENDLY_NAME_PATH = sensorMappingSetup_friendlyNamePath;
    const sensorMappingSetup_friendlyName = new BasicEAttribute();
    sensorMappingSetup_friendlyName.setName("friendlyName");
    sensorMappingSetup_friendlyName.setLowerBound(0);
    sensorMappingSetup_friendlyName.setUpperBound(1);
    sensorMappingSetupClass.getEStructuralFeatures().push(sensorMappingSetup_friendlyName);
    MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP__FRIENDLY_NAME = sensorMappingSetup_friendlyName;
    const sensorMappingSetup_timestamp = new BasicEReference();
    sensorMappingSetup_timestamp.setContainment(true);
    sensorMappingSetup_timestamp.setName("timestamp");
    sensorMappingSetup_timestamp.setLowerBound(1);
    sensorMappingSetup_timestamp.setUpperBound(1);
    sensorMappingSetupClass.getEStructuralFeatures().push(sensorMappingSetup_timestamp);
    MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP__TIMESTAMP = sensorMappingSetup_timestamp;
    const sensorMappingSetup_location = new BasicEReference();
    sensorMappingSetup_location.setContainment(true);
    sensorMappingSetup_location.setName("location");
    sensorMappingSetup_location.setLowerBound(0);
    sensorMappingSetup_location.setUpperBound(1);
    sensorMappingSetupClass.getEStructuralFeatures().push(sensorMappingSetup_location);
    MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP__LOCATION = sensorMappingSetup_location;
    const sensorMappingSetup_measurements = new BasicEReference();
    sensorMappingSetup_measurements.setContainment(true);
    sensorMappingSetup_measurements.setName("measurements");
    sensorMappingSetup_measurements.setLowerBound(0);
    sensorMappingSetup_measurements.setUpperBound(-1);
    sensorMappingSetupClass.getEStructuralFeatures().push(sensorMappingSetup_measurements);
    MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP__MEASUREMENTS = sensorMappingSetup_measurements;
    const featurePathClass = new BasicEClass();
    featurePathClass.setName("FeaturePath");
    featurePathClass.setAbstract(false);
    featurePathClass.setInterface(false);
    this.getEClassifiers().push(featurePathClass);
    featurePathClass.setEPackage(this);
    MappingwizardPackage.Literals.FEATURE_PATH = featurePathClass;
    const featurePath_segments = new BasicEReference();
    featurePath_segments.setContainment(false);
    featurePath_segments.setName("segments");
    featurePath_segments.setLowerBound(0);
    featurePath_segments.setUpperBound(-1);
    featurePathClass.getEStructuralFeatures().push(featurePath_segments);
    MappingwizardPackage.Literals.FEATURE_PATH__SEGMENTS = featurePath_segments;
    const featurePath_collectionIndex = new BasicEAttribute();
    featurePath_collectionIndex.setName("collectionIndex");
    featurePath_collectionIndex.setLowerBound(0);
    featurePath_collectionIndex.setUpperBound(1);
    featurePathClass.getEStructuralFeatures().push(featurePath_collectionIndex);
    MappingwizardPackage.Literals.FEATURE_PATH__COLLECTION_INDEX = featurePath_collectionIndex;
    const featurePath_label = new BasicEAttribute();
    featurePath_label.setName("label");
    featurePath_label.setLowerBound(0);
    featurePath_label.setUpperBound(1);
    featurePathClass.getEStructuralFeatures().push(featurePath_label);
    MappingwizardPackage.Literals.FEATURE_PATH__LABEL = featurePath_label;
    const timestampChoiceClass = new BasicEClass();
    timestampChoiceClass.setName("TimestampChoice");
    timestampChoiceClass.setAbstract(false);
    timestampChoiceClass.setInterface(false);
    this.getEClassifiers().push(timestampChoiceClass);
    timestampChoiceClass.setEPackage(this);
    MappingwizardPackage.Literals.TIMESTAMP_CHOICE = timestampChoiceClass;
    const timestampChoice_source = new BasicEAttribute();
    timestampChoice_source.setName("source");
    timestampChoice_source.setLowerBound(1);
    timestampChoice_source.setUpperBound(1);
    timestampChoiceClass.getEStructuralFeatures().push(timestampChoice_source);
    MappingwizardPackage.Literals.TIMESTAMP_CHOICE__SOURCE = timestampChoice_source;
    const timestampChoice_path = new BasicEReference();
    timestampChoice_path.setContainment(true);
    timestampChoice_path.setName("path");
    timestampChoice_path.setLowerBound(0);
    timestampChoice_path.setUpperBound(1);
    timestampChoiceClass.getEStructuralFeatures().push(timestampChoice_path);
    MappingwizardPackage.Literals.TIMESTAMP_CHOICE__PATH = timestampChoice_path;
    const timestampChoice_formatHint = new BasicEAttribute();
    timestampChoice_formatHint.setName("formatHint");
    timestampChoice_formatHint.setLowerBound(0);
    timestampChoice_formatHint.setUpperBound(1);
    timestampChoiceClass.getEStructuralFeatures().push(timestampChoice_formatHint);
    MappingwizardPackage.Literals.TIMESTAMP_CHOICE__FORMAT_HINT = timestampChoice_formatHint;
    const locationChoiceClass = new BasicEClass();
    locationChoiceClass.setName("LocationChoice");
    locationChoiceClass.setAbstract(false);
    locationChoiceClass.setInterface(false);
    this.getEClassifiers().push(locationChoiceClass);
    locationChoiceClass.setEPackage(this);
    MappingwizardPackage.Literals.LOCATION_CHOICE = locationChoiceClass;
    const locationChoice_mode = new BasicEAttribute();
    locationChoice_mode.setName("mode");
    locationChoice_mode.setLowerBound(1);
    locationChoice_mode.setUpperBound(1);
    locationChoiceClass.getEStructuralFeatures().push(locationChoice_mode);
    MappingwizardPackage.Literals.LOCATION_CHOICE__MODE = locationChoice_mode;
    const locationChoice_latitude = new BasicEAttribute();
    locationChoice_latitude.setName("latitude");
    locationChoice_latitude.setLowerBound(0);
    locationChoice_latitude.setUpperBound(1);
    locationChoiceClass.getEStructuralFeatures().push(locationChoice_latitude);
    MappingwizardPackage.Literals.LOCATION_CHOICE__LATITUDE = locationChoice_latitude;
    const locationChoice_longitude = new BasicEAttribute();
    locationChoice_longitude.setName("longitude");
    locationChoice_longitude.setLowerBound(0);
    locationChoice_longitude.setUpperBound(1);
    locationChoiceClass.getEStructuralFeatures().push(locationChoice_longitude);
    MappingwizardPackage.Literals.LOCATION_CHOICE__LONGITUDE = locationChoice_longitude;
    const locationChoice_elevation = new BasicEAttribute();
    locationChoice_elevation.setName("elevation");
    locationChoice_elevation.setLowerBound(0);
    locationChoice_elevation.setUpperBound(1);
    locationChoiceClass.getEStructuralFeatures().push(locationChoice_elevation);
    MappingwizardPackage.Literals.LOCATION_CHOICE__ELEVATION = locationChoice_elevation;
    const locationChoice_latitudePath = new BasicEReference();
    locationChoice_latitudePath.setContainment(true);
    locationChoice_latitudePath.setName("latitudePath");
    locationChoice_latitudePath.setLowerBound(0);
    locationChoice_latitudePath.setUpperBound(1);
    locationChoiceClass.getEStructuralFeatures().push(locationChoice_latitudePath);
    MappingwizardPackage.Literals.LOCATION_CHOICE__LATITUDE_PATH = locationChoice_latitudePath;
    const locationChoice_longitudePath = new BasicEReference();
    locationChoice_longitudePath.setContainment(true);
    locationChoice_longitudePath.setName("longitudePath");
    locationChoice_longitudePath.setLowerBound(0);
    locationChoice_longitudePath.setUpperBound(1);
    locationChoiceClass.getEStructuralFeatures().push(locationChoice_longitudePath);
    MappingwizardPackage.Literals.LOCATION_CHOICE__LONGITUDE_PATH = locationChoice_longitudePath;
    const locationChoice_elevationPath = new BasicEReference();
    locationChoice_elevationPath.setContainment(true);
    locationChoice_elevationPath.setName("elevationPath");
    locationChoice_elevationPath.setLowerBound(0);
    locationChoice_elevationPath.setUpperBound(1);
    locationChoiceClass.getEStructuralFeatures().push(locationChoice_elevationPath);
    MappingwizardPackage.Literals.LOCATION_CHOICE__ELEVATION_PATH = locationChoice_elevationPath;
    const measurementClass = new BasicEClass();
    measurementClass.setName("Measurement");
    measurementClass.setAbstract(false);
    measurementClass.setInterface(false);
    this.getEClassifiers().push(measurementClass);
    measurementClass.setEPackage(this);
    MappingwizardPackage.Literals.MEASUREMENT = measurementClass;
    const measurement_selected = new BasicEAttribute();
    measurement_selected.setName("selected");
    measurement_selected.setLowerBound(0);
    measurement_selected.setUpperBound(1);
    measurementClass.getEStructuralFeatures().push(measurement_selected);
    MappingwizardPackage.Literals.MEASUREMENT__SELECTED = measurement_selected;
    const measurement_valuePath = new BasicEReference();
    measurement_valuePath.setContainment(true);
    measurement_valuePath.setName("valuePath");
    measurement_valuePath.setLowerBound(1);
    measurement_valuePath.setUpperBound(1);
    measurementClass.getEStructuralFeatures().push(measurement_valuePath);
    MappingwizardPackage.Literals.MEASUREMENT__VALUE_PATH = measurement_valuePath;
    const measurement_label = new BasicEAttribute();
    measurement_label.setName("label");
    measurement_label.setLowerBound(0);
    measurement_label.setUpperBound(1);
    measurementClass.getEStructuralFeatures().push(measurement_label);
    MappingwizardPackage.Literals.MEASUREMENT__LABEL = measurement_label;
    const measurement_unit = new BasicEAttribute();
    measurement_unit.setName("unit");
    measurement_unit.setLowerBound(0);
    measurement_unit.setUpperBound(1);
    measurementClass.getEStructuralFeatures().push(measurement_unit);
    MappingwizardPackage.Literals.MEASUREMENT__UNIT = measurement_unit;
    const measurement_unitPath = new BasicEReference();
    measurement_unitPath.setContainment(true);
    measurement_unitPath.setName("unitPath");
    measurement_unitPath.setLowerBound(0);
    measurement_unitPath.setUpperBound(1);
    measurementClass.getEStructuralFeatures().push(measurement_unitPath);
    MappingwizardPackage.Literals.MEASUREMENT__UNIT_PATH = measurement_unitPath;
    const measurement_serviceGroup = new BasicEAttribute();
    measurement_serviceGroup.setName("serviceGroup");
    measurement_serviceGroup.setLowerBound(0);
    measurement_serviceGroup.setUpperBound(1);
    measurementClass.getEStructuralFeatures().push(measurement_serviceGroup);
    MappingwizardPackage.Literals.MEASUREMENT__SERVICE_GROUP = measurement_serviceGroup;
    const measurement_targetType = new BasicEReference();
    measurement_targetType.setContainment(false);
    measurement_targetType.setName("targetType");
    measurement_targetType.setLowerBound(0);
    measurement_targetType.setUpperBound(1);
    measurementClass.getEStructuralFeatures().push(measurement_targetType);
    MappingwizardPackage.Literals.MEASUREMENT__TARGET_TYPE = measurement_targetType;
    const measurement_storagePreset = new BasicEAttribute();
    measurement_storagePreset.setName("storagePreset");
    measurement_storagePreset.setLowerBound(0);
    measurement_storagePreset.setUpperBound(1);
    measurementClass.getEStructuralFeatures().push(measurement_storagePreset);
    MappingwizardPackage.Literals.MEASUREMENT__STORAGE_PRESET = measurement_storagePreset;
    const measurement_retentionPreset = new BasicEAttribute();
    measurement_retentionPreset.setName("retentionPreset");
    measurement_retentionPreset.setLowerBound(0);
    measurement_retentionPreset.setUpperBound(1);
    measurementClass.getEStructuralFeatures().push(measurement_retentionPreset);
    MappingwizardPackage.Literals.MEASUREMENT__RETENTION_PRESET = measurement_retentionPreset;
    MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP__SENSOR_CLASS.setEType(getEcorePackage().getEClassifier("EClass"));
    MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP__NAME_PATH.setEType(MappingwizardPackage.Literals.FEATURE_PATH);
    MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP__FRIENDLY_NAME_PATH.setEType(MappingwizardPackage.Literals.FEATURE_PATH);
    MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP__TIMESTAMP.setEType(MappingwizardPackage.Literals.TIMESTAMP_CHOICE);
    MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP__LOCATION.setEType(MappingwizardPackage.Literals.LOCATION_CHOICE);
    MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP__MEASUREMENTS.setEType(MappingwizardPackage.Literals.MEASUREMENT);
    MappingwizardPackage.Literals.FEATURE_PATH__SEGMENTS.setEType(getEcorePackage().getEClassifier("EStructuralFeature"));
    MappingwizardPackage.Literals.TIMESTAMP_CHOICE__PATH.setEType(MappingwizardPackage.Literals.FEATURE_PATH);
    MappingwizardPackage.Literals.LOCATION_CHOICE__LATITUDE_PATH.setEType(MappingwizardPackage.Literals.FEATURE_PATH);
    MappingwizardPackage.Literals.LOCATION_CHOICE__LONGITUDE_PATH.setEType(MappingwizardPackage.Literals.FEATURE_PATH);
    MappingwizardPackage.Literals.LOCATION_CHOICE__ELEVATION_PATH.setEType(MappingwizardPackage.Literals.FEATURE_PATH);
    MappingwizardPackage.Literals.MEASUREMENT__VALUE_PATH.setEType(MappingwizardPackage.Literals.FEATURE_PATH);
    MappingwizardPackage.Literals.MEASUREMENT__UNIT_PATH.setEType(MappingwizardPackage.Literals.FEATURE_PATH);
    MappingwizardPackage.Literals.MEASUREMENT__TARGET_TYPE.setEType(getEcorePackage().getEClassifier("EDataType"));
  }
}

const NameSource = {
  FROM_FIELD: "FROM_FIELD",
  STATIC: "STATIC"
};

const FriendlyNameSource = {
  NONE: "NONE",
  FROM_FIELD: "FROM_FIELD",
  STATIC: "STATIC"
};

class SensorMappingSetupImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static MAPPING_ID = 0;
  static SENSOR_CLASS = 1;
  static NAME_SOURCE = 2;
  static NAME_PATH = 3;
  static NAME_FALLBACK = 4;
  static FRIENDLY_NAME_SOURCE = 5;
  static FRIENDLY_NAME_PATH = 6;
  static FRIENDLY_NAME = 7;
  static TIMESTAMP = 8;
  static LOCATION = 9;
  static MEASUREMENTS = 10;
  // Private fields
  _mappingId = "";
  _sensorClass;
  _nameSource = NameSource.FROM_FIELD;
  _namePath;
  _nameFallback;
  _friendlyNameSource = FriendlyNameSource.NONE;
  _friendlyNamePath;
  _friendlyName;
  _timestamp;
  _location;
  _measurements = [];
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP;
  }
  // Getters and Setters
  get mappingId() {
    return this._mappingId;
  }
  set mappingId(value) {
    const oldValue = this._mappingId;
    this._mappingId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(SensorMappingSetupImpl.MAPPING_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => SensorMappingSetupImpl.MAPPING_ID,
        merge: () => false
      });
    }
  }
  get sensorClass() {
    return this._sensorClass;
  }
  set sensorClass(value) {
    const oldValue = this._sensorClass;
    this._sensorClass = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(SensorMappingSetupImpl.SENSOR_CLASS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => SensorMappingSetupImpl.SENSOR_CLASS,
        merge: () => false
      });
    }
  }
  get nameSource() {
    return this._nameSource;
  }
  set nameSource(value) {
    const oldValue = this._nameSource;
    this._nameSource = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(SensorMappingSetupImpl.NAME_SOURCE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => SensorMappingSetupImpl.NAME_SOURCE,
        merge: () => false
      });
    }
  }
  get namePath() {
    return this._namePath;
  }
  set namePath(value) {
    const oldValue = this._namePath;
    this._namePath = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(SensorMappingSetupImpl.NAME_PATH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => SensorMappingSetupImpl.NAME_PATH,
        merge: () => false
      });
    }
  }
  get nameFallback() {
    return this._nameFallback;
  }
  set nameFallback(value) {
    const oldValue = this._nameFallback;
    this._nameFallback = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(SensorMappingSetupImpl.NAME_FALLBACK),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => SensorMappingSetupImpl.NAME_FALLBACK,
        merge: () => false
      });
    }
  }
  get friendlyNameSource() {
    return this._friendlyNameSource;
  }
  set friendlyNameSource(value) {
    const oldValue = this._friendlyNameSource;
    this._friendlyNameSource = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(SensorMappingSetupImpl.FRIENDLY_NAME_SOURCE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => SensorMappingSetupImpl.FRIENDLY_NAME_SOURCE,
        merge: () => false
      });
    }
  }
  get friendlyNamePath() {
    return this._friendlyNamePath;
  }
  set friendlyNamePath(value) {
    const oldValue = this._friendlyNamePath;
    this._friendlyNamePath = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(SensorMappingSetupImpl.FRIENDLY_NAME_PATH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => SensorMappingSetupImpl.FRIENDLY_NAME_PATH,
        merge: () => false
      });
    }
  }
  get friendlyName() {
    return this._friendlyName;
  }
  set friendlyName(value) {
    const oldValue = this._friendlyName;
    this._friendlyName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(SensorMappingSetupImpl.FRIENDLY_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => SensorMappingSetupImpl.FRIENDLY_NAME,
        merge: () => false
      });
    }
  }
  get timestamp() {
    return this._timestamp;
  }
  set timestamp(value) {
    const oldValue = this._timestamp;
    this._timestamp = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(SensorMappingSetupImpl.TIMESTAMP),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => SensorMappingSetupImpl.TIMESTAMP,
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
        getFeature: () => this.eClass().getEStructuralFeature(SensorMappingSetupImpl.LOCATION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => SensorMappingSetupImpl.LOCATION,
        merge: () => false
      });
    }
  }
  get measurements() {
    return this._measurements;
  }
  set measurements(value) {
    const oldValue = this._measurements;
    this._measurements = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(SensorMappingSetupImpl.MEASUREMENTS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => SensorMappingSetupImpl.MEASUREMENTS,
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
      case SensorMappingSetupImpl.MAPPING_ID:
        return this.mappingId;
      case SensorMappingSetupImpl.SENSOR_CLASS:
        return this.sensorClass;
      case SensorMappingSetupImpl.NAME_SOURCE:
        return this.nameSource;
      case SensorMappingSetupImpl.NAME_PATH:
        return this.namePath;
      case SensorMappingSetupImpl.NAME_FALLBACK:
        return this.nameFallback;
      case SensorMappingSetupImpl.FRIENDLY_NAME_SOURCE:
        return this.friendlyNameSource;
      case SensorMappingSetupImpl.FRIENDLY_NAME_PATH:
        return this.friendlyNamePath;
      case SensorMappingSetupImpl.FRIENDLY_NAME:
        return this.friendlyName;
      case SensorMappingSetupImpl.TIMESTAMP:
        return this.timestamp;
      case SensorMappingSetupImpl.LOCATION:
        return this.location;
      case SensorMappingSetupImpl.MEASUREMENTS:
        return this.measurements;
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
      case SensorMappingSetupImpl.MAPPING_ID:
        this.mappingId = newValue;
        super.eSet(feature, newValue);
        break;
      case SensorMappingSetupImpl.SENSOR_CLASS:
        this.sensorClass = newValue;
        super.eSet(feature, newValue);
        break;
      case SensorMappingSetupImpl.NAME_SOURCE:
        this.nameSource = newValue;
        super.eSet(feature, newValue);
        break;
      case SensorMappingSetupImpl.NAME_PATH:
        this.namePath = newValue;
        super.eSet(feature, newValue);
        break;
      case SensorMappingSetupImpl.NAME_FALLBACK:
        this.nameFallback = newValue;
        super.eSet(feature, newValue);
        break;
      case SensorMappingSetupImpl.FRIENDLY_NAME_SOURCE:
        this.friendlyNameSource = newValue;
        super.eSet(feature, newValue);
        break;
      case SensorMappingSetupImpl.FRIENDLY_NAME_PATH:
        this.friendlyNamePath = newValue;
        super.eSet(feature, newValue);
        break;
      case SensorMappingSetupImpl.FRIENDLY_NAME:
        this.friendlyName = newValue;
        super.eSet(feature, newValue);
        break;
      case SensorMappingSetupImpl.TIMESTAMP:
        this.timestamp = newValue;
        super.eSet(feature, newValue);
        break;
      case SensorMappingSetupImpl.LOCATION:
        this.location = newValue;
        super.eSet(feature, newValue);
        break;
      case SensorMappingSetupImpl.MEASUREMENTS:
        this.measurements = newValue;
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
      case SensorMappingSetupImpl.MAPPING_ID:
        return this._mappingId !== "";
      case SensorMappingSetupImpl.SENSOR_CLASS:
        return this._sensorClass !== void 0;
      case SensorMappingSetupImpl.NAME_SOURCE:
        return this._nameSource !== NameSource.FROM_FIELD;
      case SensorMappingSetupImpl.NAME_PATH:
        return this._namePath !== void 0;
      case SensorMappingSetupImpl.NAME_FALLBACK:
        return this._nameFallback !== void 0;
      case SensorMappingSetupImpl.FRIENDLY_NAME_SOURCE:
        return this._friendlyNameSource !== FriendlyNameSource.NONE;
      case SensorMappingSetupImpl.FRIENDLY_NAME_PATH:
        return this._friendlyNamePath !== void 0;
      case SensorMappingSetupImpl.FRIENDLY_NAME:
        return this._friendlyName !== void 0;
      case SensorMappingSetupImpl.TIMESTAMP:
        return this._timestamp !== void 0;
      case SensorMappingSetupImpl.LOCATION:
        return this._location !== void 0;
      case SensorMappingSetupImpl.MEASUREMENTS:
        return this._measurements !== void 0 && this._measurements.length > 0;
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
      case SensorMappingSetupImpl.MAPPING_ID:
        this._mappingId = "";
        return;
      case SensorMappingSetupImpl.SENSOR_CLASS:
        this._sensorClass = void 0;
        return;
      case SensorMappingSetupImpl.NAME_SOURCE:
        this._nameSource = NameSource.FROM_FIELD;
        return;
      case SensorMappingSetupImpl.NAME_PATH:
        this._namePath = void 0;
        return;
      case SensorMappingSetupImpl.NAME_FALLBACK:
        this._nameFallback = void 0;
        return;
      case SensorMappingSetupImpl.FRIENDLY_NAME_SOURCE:
        this._friendlyNameSource = FriendlyNameSource.NONE;
        return;
      case SensorMappingSetupImpl.FRIENDLY_NAME_PATH:
        this._friendlyNamePath = void 0;
        return;
      case SensorMappingSetupImpl.FRIENDLY_NAME:
        this._friendlyName = void 0;
        return;
      case SensorMappingSetupImpl.TIMESTAMP:
        this._timestamp = void 0;
        return;
      case SensorMappingSetupImpl.LOCATION:
        this._location = void 0;
        return;
      case SensorMappingSetupImpl.MEASUREMENTS:
        this._measurements = [];
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class FeaturePathImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static SEGMENTS = 0;
  static COLLECTION_INDEX = 1;
  static LABEL = 2;
  // Private fields
  _segments = [];
  _collectionIndex = 0;
  _label;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return MappingwizardPackage.Literals.FEATURE_PATH;
  }
  // Getters and Setters
  get segments() {
    return this._segments;
  }
  set segments(value) {
    const oldValue = this._segments;
    this._segments = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FeaturePathImpl.SEGMENTS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FeaturePathImpl.SEGMENTS,
        merge: () => false
      });
    }
  }
  get collectionIndex() {
    return this._collectionIndex;
  }
  set collectionIndex(value) {
    const oldValue = this._collectionIndex;
    this._collectionIndex = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(FeaturePathImpl.COLLECTION_INDEX),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FeaturePathImpl.COLLECTION_INDEX,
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
        getFeature: () => this.eClass().getEStructuralFeature(FeaturePathImpl.LABEL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => FeaturePathImpl.LABEL,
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
      case FeaturePathImpl.SEGMENTS:
        return this.segments;
      case FeaturePathImpl.COLLECTION_INDEX:
        return this.collectionIndex;
      case FeaturePathImpl.LABEL:
        return this.label;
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
      case FeaturePathImpl.SEGMENTS:
        this.segments = newValue;
        super.eSet(feature, newValue);
        break;
      case FeaturePathImpl.COLLECTION_INDEX:
        this.collectionIndex = newValue;
        super.eSet(feature, newValue);
        break;
      case FeaturePathImpl.LABEL:
        this.label = newValue;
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
      case FeaturePathImpl.SEGMENTS:
        return this._segments !== void 0 && this._segments.length > 0;
      case FeaturePathImpl.COLLECTION_INDEX:
        return this._collectionIndex !== 0;
      case FeaturePathImpl.LABEL:
        return this._label !== void 0;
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
      case FeaturePathImpl.SEGMENTS:
        this._segments = [];
        return;
      case FeaturePathImpl.COLLECTION_INDEX:
        this._collectionIndex = 0;
        return;
      case FeaturePathImpl.LABEL:
        this._label = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const TimestampSource = {
  RECEIVE_TIME: "RECEIVE_TIME",
  DEVICE_TIME: "DEVICE_TIME"
};

class TimestampChoiceImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static SOURCE = 0;
  static PATH = 1;
  static FORMAT_HINT = 2;
  // Private fields
  _source = TimestampSource.RECEIVE_TIME;
  _path;
  _formatHint;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return MappingwizardPackage.Literals.TIMESTAMP_CHOICE;
  }
  // Getters and Setters
  get source() {
    return this._source;
  }
  set source(value) {
    const oldValue = this._source;
    this._source = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(TimestampChoiceImpl.SOURCE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => TimestampChoiceImpl.SOURCE,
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
        getFeature: () => this.eClass().getEStructuralFeature(TimestampChoiceImpl.PATH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => TimestampChoiceImpl.PATH,
        merge: () => false
      });
    }
  }
  get formatHint() {
    return this._formatHint;
  }
  set formatHint(value) {
    const oldValue = this._formatHint;
    this._formatHint = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(TimestampChoiceImpl.FORMAT_HINT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => TimestampChoiceImpl.FORMAT_HINT,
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
      case TimestampChoiceImpl.SOURCE:
        return this.source;
      case TimestampChoiceImpl.PATH:
        return this.path;
      case TimestampChoiceImpl.FORMAT_HINT:
        return this.formatHint;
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
      case TimestampChoiceImpl.SOURCE:
        this.source = newValue;
        super.eSet(feature, newValue);
        break;
      case TimestampChoiceImpl.PATH:
        this.path = newValue;
        super.eSet(feature, newValue);
        break;
      case TimestampChoiceImpl.FORMAT_HINT:
        this.formatHint = newValue;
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
      case TimestampChoiceImpl.SOURCE:
        return this._source !== TimestampSource.RECEIVE_TIME;
      case TimestampChoiceImpl.PATH:
        return this._path !== void 0;
      case TimestampChoiceImpl.FORMAT_HINT:
        return this._formatHint !== void 0;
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
      case TimestampChoiceImpl.SOURCE:
        this._source = TimestampSource.RECEIVE_TIME;
        return;
      case TimestampChoiceImpl.PATH:
        this._path = void 0;
        return;
      case TimestampChoiceImpl.FORMAT_HINT:
        this._formatHint = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const LocationMode = {
  NONE: "NONE",
  STATIC: "STATIC",
  FROM_DATA: "FROM_DATA"
};

class LocationChoiceImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static MODE = 0;
  static LATITUDE = 1;
  static LONGITUDE = 2;
  static ELEVATION = 3;
  static LATITUDE_PATH = 4;
  static LONGITUDE_PATH = 5;
  static ELEVATION_PATH = 6;
  // Private fields
  _mode = LocationMode.NONE;
  _latitude;
  _longitude;
  _elevation;
  _latitudePath;
  _longitudePath;
  _elevationPath;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return MappingwizardPackage.Literals.LOCATION_CHOICE;
  }
  // Getters and Setters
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
        getFeature: () => this.eClass().getEStructuralFeature(LocationChoiceImpl.MODE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LocationChoiceImpl.MODE,
        merge: () => false
      });
    }
  }
  get latitude() {
    return this._latitude;
  }
  set latitude(value) {
    const oldValue = this._latitude;
    this._latitude = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LocationChoiceImpl.LATITUDE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LocationChoiceImpl.LATITUDE,
        merge: () => false
      });
    }
  }
  get longitude() {
    return this._longitude;
  }
  set longitude(value) {
    const oldValue = this._longitude;
    this._longitude = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LocationChoiceImpl.LONGITUDE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LocationChoiceImpl.LONGITUDE,
        merge: () => false
      });
    }
  }
  get elevation() {
    return this._elevation;
  }
  set elevation(value) {
    const oldValue = this._elevation;
    this._elevation = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LocationChoiceImpl.ELEVATION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LocationChoiceImpl.ELEVATION,
        merge: () => false
      });
    }
  }
  get latitudePath() {
    return this._latitudePath;
  }
  set latitudePath(value) {
    const oldValue = this._latitudePath;
    this._latitudePath = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LocationChoiceImpl.LATITUDE_PATH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LocationChoiceImpl.LATITUDE_PATH,
        merge: () => false
      });
    }
  }
  get longitudePath() {
    return this._longitudePath;
  }
  set longitudePath(value) {
    const oldValue = this._longitudePath;
    this._longitudePath = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LocationChoiceImpl.LONGITUDE_PATH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LocationChoiceImpl.LONGITUDE_PATH,
        merge: () => false
      });
    }
  }
  get elevationPath() {
    return this._elevationPath;
  }
  set elevationPath(value) {
    const oldValue = this._elevationPath;
    this._elevationPath = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(LocationChoiceImpl.ELEVATION_PATH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => LocationChoiceImpl.ELEVATION_PATH,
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
      case LocationChoiceImpl.MODE:
        return this.mode;
      case LocationChoiceImpl.LATITUDE:
        return this.latitude;
      case LocationChoiceImpl.LONGITUDE:
        return this.longitude;
      case LocationChoiceImpl.ELEVATION:
        return this.elevation;
      case LocationChoiceImpl.LATITUDE_PATH:
        return this.latitudePath;
      case LocationChoiceImpl.LONGITUDE_PATH:
        return this.longitudePath;
      case LocationChoiceImpl.ELEVATION_PATH:
        return this.elevationPath;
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
      case LocationChoiceImpl.MODE:
        this.mode = newValue;
        super.eSet(feature, newValue);
        break;
      case LocationChoiceImpl.LATITUDE:
        this.latitude = newValue;
        super.eSet(feature, newValue);
        break;
      case LocationChoiceImpl.LONGITUDE:
        this.longitude = newValue;
        super.eSet(feature, newValue);
        break;
      case LocationChoiceImpl.ELEVATION:
        this.elevation = newValue;
        super.eSet(feature, newValue);
        break;
      case LocationChoiceImpl.LATITUDE_PATH:
        this.latitudePath = newValue;
        super.eSet(feature, newValue);
        break;
      case LocationChoiceImpl.LONGITUDE_PATH:
        this.longitudePath = newValue;
        super.eSet(feature, newValue);
        break;
      case LocationChoiceImpl.ELEVATION_PATH:
        this.elevationPath = newValue;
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
      case LocationChoiceImpl.MODE:
        return this._mode !== LocationMode.NONE;
      case LocationChoiceImpl.LATITUDE:
        return this._latitude !== void 0;
      case LocationChoiceImpl.LONGITUDE:
        return this._longitude !== void 0;
      case LocationChoiceImpl.ELEVATION:
        return this._elevation !== void 0;
      case LocationChoiceImpl.LATITUDE_PATH:
        return this._latitudePath !== void 0;
      case LocationChoiceImpl.LONGITUDE_PATH:
        return this._longitudePath !== void 0;
      case LocationChoiceImpl.ELEVATION_PATH:
        return this._elevationPath !== void 0;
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
      case LocationChoiceImpl.MODE:
        this._mode = LocationMode.NONE;
        return;
      case LocationChoiceImpl.LATITUDE:
        this._latitude = void 0;
        return;
      case LocationChoiceImpl.LONGITUDE:
        this._longitude = void 0;
        return;
      case LocationChoiceImpl.ELEVATION:
        this._elevation = void 0;
        return;
      case LocationChoiceImpl.LATITUDE_PATH:
        this._latitudePath = void 0;
        return;
      case LocationChoiceImpl.LONGITUDE_PATH:
        this._longitudePath = void 0;
        return;
      case LocationChoiceImpl.ELEVATION_PATH:
        this._elevationPath = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const StoragePreset = {
  EVERY_CHANGE: "EVERY_CHANGE",
  CHANGED_5_PERCENT: "CHANGED_5_PERCENT",
  MAX_ONCE_10MIN: "MAX_ONCE_10MIN"
};

const RetentionPreset = {
  FOREVER: "FOREVER",
  DAYS_90: "DAYS_90",
  YEAR_1: "YEAR_1"
};

class MeasurementImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static SELECTED = 0;
  static VALUE_PATH = 1;
  static LABEL = 2;
  static UNIT = 3;
  static UNIT_PATH = 4;
  static SERVICE_GROUP = 5;
  static TARGET_TYPE = 6;
  static STORAGE_PRESET = 7;
  static RETENTION_PRESET = 8;
  // Private fields
  _selected = true;
  _valuePath;
  _label;
  _unit;
  _unitPath;
  _serviceGroup = "data";
  _targetType;
  _storagePreset = StoragePreset.EVERY_CHANGE;
  _retentionPreset = RetentionPreset.FOREVER;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return MappingwizardPackage.Literals.MEASUREMENT;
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
        getFeature: () => this.eClass().getEStructuralFeature(MeasurementImpl.SELECTED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => MeasurementImpl.SELECTED,
        merge: () => false
      });
    }
  }
  get valuePath() {
    return this._valuePath;
  }
  set valuePath(value) {
    const oldValue = this._valuePath;
    this._valuePath = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(MeasurementImpl.VALUE_PATH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => MeasurementImpl.VALUE_PATH,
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
        getFeature: () => this.eClass().getEStructuralFeature(MeasurementImpl.LABEL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => MeasurementImpl.LABEL,
        merge: () => false
      });
    }
  }
  get unit() {
    return this._unit;
  }
  set unit(value) {
    const oldValue = this._unit;
    this._unit = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(MeasurementImpl.UNIT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => MeasurementImpl.UNIT,
        merge: () => false
      });
    }
  }
  get unitPath() {
    return this._unitPath;
  }
  set unitPath(value) {
    const oldValue = this._unitPath;
    this._unitPath = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(MeasurementImpl.UNIT_PATH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => MeasurementImpl.UNIT_PATH,
        merge: () => false
      });
    }
  }
  get serviceGroup() {
    return this._serviceGroup;
  }
  set serviceGroup(value) {
    const oldValue = this._serviceGroup;
    this._serviceGroup = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(MeasurementImpl.SERVICE_GROUP),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => MeasurementImpl.SERVICE_GROUP,
        merge: () => false
      });
    }
  }
  get targetType() {
    return this._targetType;
  }
  set targetType(value) {
    const oldValue = this._targetType;
    this._targetType = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(MeasurementImpl.TARGET_TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => MeasurementImpl.TARGET_TYPE,
        merge: () => false
      });
    }
  }
  get storagePreset() {
    return this._storagePreset;
  }
  set storagePreset(value) {
    const oldValue = this._storagePreset;
    this._storagePreset = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(MeasurementImpl.STORAGE_PRESET),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => MeasurementImpl.STORAGE_PRESET,
        merge: () => false
      });
    }
  }
  get retentionPreset() {
    return this._retentionPreset;
  }
  set retentionPreset(value) {
    const oldValue = this._retentionPreset;
    this._retentionPreset = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(MeasurementImpl.RETENTION_PRESET),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => MeasurementImpl.RETENTION_PRESET,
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
      case MeasurementImpl.SELECTED:
        return this.selected;
      case MeasurementImpl.VALUE_PATH:
        return this.valuePath;
      case MeasurementImpl.LABEL:
        return this.label;
      case MeasurementImpl.UNIT:
        return this.unit;
      case MeasurementImpl.UNIT_PATH:
        return this.unitPath;
      case MeasurementImpl.SERVICE_GROUP:
        return this.serviceGroup;
      case MeasurementImpl.TARGET_TYPE:
        return this.targetType;
      case MeasurementImpl.STORAGE_PRESET:
        return this.storagePreset;
      case MeasurementImpl.RETENTION_PRESET:
        return this.retentionPreset;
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
      case MeasurementImpl.SELECTED:
        this.selected = newValue;
        super.eSet(feature, newValue);
        break;
      case MeasurementImpl.VALUE_PATH:
        this.valuePath = newValue;
        super.eSet(feature, newValue);
        break;
      case MeasurementImpl.LABEL:
        this.label = newValue;
        super.eSet(feature, newValue);
        break;
      case MeasurementImpl.UNIT:
        this.unit = newValue;
        super.eSet(feature, newValue);
        break;
      case MeasurementImpl.UNIT_PATH:
        this.unitPath = newValue;
        super.eSet(feature, newValue);
        break;
      case MeasurementImpl.SERVICE_GROUP:
        this.serviceGroup = newValue;
        super.eSet(feature, newValue);
        break;
      case MeasurementImpl.TARGET_TYPE:
        this.targetType = newValue;
        super.eSet(feature, newValue);
        break;
      case MeasurementImpl.STORAGE_PRESET:
        this.storagePreset = newValue;
        super.eSet(feature, newValue);
        break;
      case MeasurementImpl.RETENTION_PRESET:
        this.retentionPreset = newValue;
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
      case MeasurementImpl.SELECTED:
        return this._selected !== true;
      case MeasurementImpl.VALUE_PATH:
        return this._valuePath !== void 0;
      case MeasurementImpl.LABEL:
        return this._label !== void 0;
      case MeasurementImpl.UNIT:
        return this._unit !== void 0;
      case MeasurementImpl.UNIT_PATH:
        return this._unitPath !== void 0;
      case MeasurementImpl.SERVICE_GROUP:
        return this._serviceGroup !== "data";
      case MeasurementImpl.TARGET_TYPE:
        return this._targetType !== void 0;
      case MeasurementImpl.STORAGE_PRESET:
        return this._storagePreset !== StoragePreset.EVERY_CHANGE;
      case MeasurementImpl.RETENTION_PRESET:
        return this._retentionPreset !== RetentionPreset.FOREVER;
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
      case MeasurementImpl.SELECTED:
        this._selected = true;
        return;
      case MeasurementImpl.VALUE_PATH:
        this._valuePath = void 0;
        return;
      case MeasurementImpl.LABEL:
        this._label = void 0;
        return;
      case MeasurementImpl.UNIT:
        this._unit = void 0;
        return;
      case MeasurementImpl.UNIT_PATH:
        this._unitPath = void 0;
        return;
      case MeasurementImpl.SERVICE_GROUP:
        this._serviceGroup = "data";
        return;
      case MeasurementImpl.TARGET_TYPE:
        this._targetType = void 0;
        return;
      case MeasurementImpl.STORAGE_PRESET:
        this._storagePreset = StoragePreset.EVERY_CHANGE;
        return;
      case MeasurementImpl.RETENTION_PRESET:
        this._retentionPreset = RetentionPreset.FOREVER;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class MappingwizardFactory extends BasicEFactory {
  // Lazy singleton instance
  static _instance;
  static get eINSTANCE() {
    if (!this._instance) {
      this._instance = new MappingwizardFactory();
    }
    return this._instance;
  }
  constructor() {
    super();
    this.setEPackage(MappingwizardPackage.eINSTANCE);
  }
  /**
   * Create a new SensorMappingSetup instance
   */
  createSensorMappingSetup() {
    return new SensorMappingSetupImpl();
  }
  /**
   * Create a new FeaturePath instance
   */
  createFeaturePath() {
    return new FeaturePathImpl();
  }
  /**
   * Create a new TimestampChoice instance
   */
  createTimestampChoice() {
    return new TimestampChoiceImpl();
  }
  /**
   * Create a new LocationChoice instance
   */
  createLocationChoice() {
    return new LocationChoiceImpl();
  }
  /**
   * Create a new Measurement instance
   */
  createMeasurement() {
    return new MeasurementImpl();
  }
  /**
   * Create an instance of the given class
   */
  create(eClass) {
    switch (eClass.getName()) {
      case "SensorMappingSetup":
        return this.createSensorMappingSetup();
      case "FeaturePath":
        return this.createFeaturePath();
      case "TimestampChoice":
        return this.createTimestampChoice();
      case "LocationChoice":
        return this.createLocationChoice();
      case "Measurement":
        return this.createMeasurement();
      default:
        throw new Error(`Unknown class: ${eClass.getName()}`);
    }
  }
}

const ENUMS = {
  TimestampSource: ["RECEIVE_TIME", "DEVICE_TIME"],
  NameSource: ["FROM_FIELD", "STATIC"],
  FriendlyNameSource: ["NONE", "FROM_FIELD", "STATIC"],
  LocationMode: ["NONE", "STATIC", "FROM_DATA"],
  StoragePreset: ["EVERY_CHANGE", "CHANGED_5_PERCENT", "MAX_ONCE_10MIN"],
  RetentionPreset: ["FOREVER", "DAYS_90", "YEAR_1"]
};
const ATTRIBUTE_TYPES = {
  SensorMappingSetup: {
    mappingId: "EString",
    nameSource: "NameSource",
    nameFallback: "EString",
    friendlyNameSource: "FriendlyNameSource",
    friendlyName: "EString"
  },
  FeaturePath: { collectionIndex: "EInt", label: "EString" },
  TimestampChoice: { source: "TimestampSource", formatHint: "EString" },
  LocationChoice: {
    mode: "LocationMode",
    latitude: "EDouble",
    longitude: "EDouble",
    elevation: "EDouble"
  },
  Measurement: {
    selected: "EBoolean",
    label: "EString",
    unit: "EString",
    serviceGroup: "EString",
    storagePreset: "StoragePreset",
    retentionPreset: "RetentionPreset"
  }
};
let applied = false;
function fixupWizardPackage() {
  const pkg = MappingwizardPackage.eINSTANCE;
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

const mappingEcoreXml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ecore:EPackage xmi:version=\"2.0\" xmlns:xmi=\"http://www.omg.org/XMI\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:ecore=\"http://www.eclipse.org/emf/2002/Ecore\" name=\"mapping\" nsURI=\"https://fennec.eclipse.org/event.atlas/mapping/1.0\"\n    nsPrefix=\"mapping\">\n  <eAnnotations source=\"http://www.eclipse.org/OCL/Import\">\n    <details key=\"ecore\" value=\"http://www.eclipse.org/emf/2002/Ecore\"/>\n  </eAnnotations>\n  <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n    <details key=\"copyrightText\" value=\"Copyright (c) 2012 - 2025 Data In Motion and others.&#xA;All rights reserved. &#xA;&#xA;This program and the accompanying materials are made&#xA;available under the terms of the Eclipse Public License 2.0&#xA;which is available at https://www.eclipse.org/legal/epl-2.0/&#xA;&#xA;SPDX-License-Identifier: EPL-2.0&#xA;&#xA;Contributors:&#xA;     Mark Hoffmann - initial API and implementation\"/>\n    <details key=\"oSGiCompatible\" value=\"true\"/>\n    <details key=\"basePackage\" value=\"org.eclipse.fennec.event.atlas.model\"/>\n    <details key=\"resource\" value=\"XMI\"/>\n  </eAnnotations>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"EInstant\" instanceClassName=\"java.time.Instant\"/>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"MappingProfile\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Defines a reusable provider structure template that multiple mappings can conform to.&#xA;This enables different domain models to map to the same target provider structure.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"profileId\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" iD=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Unique identifier for this mapping profile.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Human-readable name for this mapping profile.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Optional description of this mapping profile's purpose and usage.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"version\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"\n        defaultValueLiteral=\"1.0\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Version of this mapping profile for compatibility tracking.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"providerStrategy\" eType=\"#//ProviderStrategy\"\n        defaultValueLiteral=\"SEPARATE\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Defines how providers are created when multiple mappings use this profile.&#xA;SEPARATE: Each mapping creates its own provider instance (default).&#xA;UNIFIED: All mappings using this profile contribute to a single unified provider.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"provider\" lowerBound=\"1\"\n        eType=\"#//ProfileProvider\" containment=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The provider structure definition for this profile.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ProfileProvider\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Defines the target provider structure that mappings must conform to.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"providerId\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" iD=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The expected provider ID structure (can contain placeholders).\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"services\" upperBound=\"-1\"\n        eType=\"#//ProfileService\" containment=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The services that must be present in mappings using this profile.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"admin\" eType=\"#//ProfileAdmin\"\n        containment=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The admin service structure for this profile.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ProfileService\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Defines a service structure that mappings must conform to.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"serviceId\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" iD=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The expected service ID.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"serviceName\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The expected service display name.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"required\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\"\n        defaultValueLiteral=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Whether this service is required in mappings using this profile.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"resources\" upperBound=\"-1\"\n        eType=\"#//ProfileResource\" containment=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The resources that must be present in this service.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ProfileResource\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Defines a resource structure that mappings must conform to.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"resourceId\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" iD=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The expected resource ID.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"resourceName\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The expected resource display name.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"required\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\"\n        defaultValueLiteral=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Whether this resource is required in mappings using this profile.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"expectedType\" eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EDataType\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The expected data type for this resource.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"expectedUnit\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The expected unit for this resource (if applicable).\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ProfileAdmin\" eSuperTypes=\"#//ProfileService\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Defines the admin service structure for a profile.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"requiresLocation\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\"\n        defaultValueLiteral=\"false\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Whether location information is required for this profile.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"requiresFriendlyName\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\"\n        defaultValueLiteral=\"false\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Whether friendly name is required for this profile.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ProviderMapping\" eSuperTypes=\"#//Mapping\">\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"providerClasses\" upperBound=\"-1\"\n        eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EClass\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"services\" upperBound=\"-1\"\n        eType=\"#//ServiceMapping\" containment=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"admin\" eType=\"#//AdminMapping\"\n        containment=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"providerTimestamp\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\"\n        defaultValueLiteral=\"false\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"If set to true, this means the provider timestamp is the same for all services and resources. Updates occur not resource individual.&#xA;This is usually the case when a provider reflects a more complex structure that contains many data / resources.&#xA;The default is false.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"profile\" eType=\"#//MappingProfile\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Optional reference to a mapping profile that defines the target provider structure.&#xA;When set, this mapping must conform to the profile's defined structure.&#xA;Multiple mappings can reference the same profile to ensure consistent target structures.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ServiceMapping\" eSuperTypes=\"#//Mapping\">\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"resources\" upperBound=\"-1\"\n        eType=\"#//ResourceMapping\" containment=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"referencedResource\" eType=\"#//ReferenceMapping\"\n        containment=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"temporaryResources\" upperBound=\"-1\"\n        eType=\"#//ResourceMapping\" transient=\"true\" containment=\"true\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ResourceMapping\" eSuperTypes=\"http://www.eclipse.org/emf/2002/Ecore#//EAttribute\">\n    <eOperations name=\"mapUnit\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"body\" value=\"&lt;%java.util.Objects%>.requireNonNull(unitFunction);&#xA;Objects.requireNonNull(eobject);&#xA;setUnit(unitFunction.apply(eobject));\"/>\n      </eAnnotations>\n      <eParameters name=\"eobject\" lowerBound=\"1\" eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EObject\"/>\n      <eParameters name=\"unitFunction\" lowerBound=\"1\" eType=\"#//JavaStringFunction\"/>\n    </eOperations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"unit\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"unitFeature\" upperBound=\"-1\"\n        eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"valueFeature\" upperBound=\"-1\"\n        eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"timestamp\" lowerBound=\"1\"\n        eType=\"#//TimestampMapping\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"mid\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"\n        iD=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"extraMetadata\" upperBound=\"-1\"\n        eType=\"#//StringToStringMap\" containment=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"descriptionMapping\" eType=\"#//NameMapping\"\n        derived=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"changeRule\" eType=\"#//ChangeRule\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Optional reference to a reusable change rule that decides whether a value change of this&#xA;resource is forwarded to the history provider. Non-containment: multiple resources may&#xA;reference the same shared rule owned by a PersistenceRuleRegistry.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"deletionRule\" eType=\"#//DeletionRule\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Optional reference to a reusable deletion rule that controls purging of this resource's&#xA;stored history data. Non-containment: multiple resources may reference the same shared rule&#xA;owned by a PersistenceRuleRegistry.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"AdminMapping\" eSuperTypes=\"#//ServiceMapping\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"friendlyName\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"friendlyNameFeature\" upperBound=\"-1\"\n        eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"providerPackage\" eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EPackage\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"latitude\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EDoubleObject\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"longitude\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EDoubleObject\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"elevation\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EDoubleObject\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"latitudeRef\" upperBound=\"-1\"\n        eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"longitudeRef\" upperBound=\"-1\"\n        eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"elevationRef\" upperBound=\"-1\"\n        eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"MetadataMapping\"/>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"JavaStringFunction\" instanceTypeName=\"java.util.function.Function&lt;org.eclipse.emf.ecore.EObject, java.lang.String>\"\n      serializable=\"false\"/>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Mapping\">\n    <eOperations name=\"mapId\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"body\" value=\"&lt;%java.util.Objects%>.requireNonNull(idFunction);&#xA;Objects.requireNonNull(eobject);&#xA;setMid(idFunction.apply(eobject));\"/>\n      </eAnnotations>\n      <eParameters name=\"idFunction\" lowerBound=\"1\" eType=\"#//JavaStringFunction\"/>\n      <eParameters name=\"eobject\" lowerBound=\"1\" eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EObject\"/>\n    </eOperations>\n    <eOperations name=\"mapName\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"body\" value=\"&lt;%java.util.Objects%>.requireNonNull(nameFunction);&#xA;Objects.requireNonNull(eobject);&#xA;NameMapping name = &lt;%org.eclipse.fennec.event.atlas.model.mapping.MappingFactory%>.eINSTANCE.createNameMapping();&#xA;name.setName(nameFunction.apply(eobject));&#xA;setName(name);\"/>\n      </eAnnotations>\n      <eParameters name=\"nameFunction\" lowerBound=\"1\" eType=\"#//JavaStringFunction\"/>\n      <eParameters name=\"eobject\" lowerBound=\"1\" eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EObject\"/>\n    </eOperations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"mid\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"\n        iD=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"timestamp\" eType=\"#//TimestampMapping\"\n        containment=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"name\" lowerBound=\"1\" eType=\"#//NameMapping\"\n        containment=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"fqMid\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"\n        changeable=\"false\" volatile=\"true\" transient=\"true\" derived=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"get\" value=\"if (&lt;%java.util.Objects%>.nonNull(eContainer())) {&#xA;  String fqId = ((Mapping)eContainer()).getFqMid();&#xA;  Objects.requireNonNull(fqId);&#xA;  return fqId += &quot;.&quot; + getMid();&#xA;} else {&#xA;  return getMid();&#xA;}\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"JavaInstantFunction\" instanceTypeName=\"java.util.function.Function&lt;org.eclipse.emf.ecore.EObject, java.time.Instant>\"\n      serializable=\"false\"/>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"JavaObjectFunction\" instanceTypeName=\"java.util.function.Function&lt;org.eclipse.emf.ecore.EObject, ?>\"\n      serializable=\"false\"/>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"TimestampStrategy\">\n    <eLiterals name=\"NOW\"/>\n    <eLiterals name=\"FEATURE\" value=\"1\"/>\n    <eLiterals name=\"FUNCTION\" value=\"2\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"ProviderStrategy\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Defines how providers are created when multiple mappings use the same profile.\"/>\n    </eAnnotations>\n    <eLiterals name=\"SEPARATE\" literal=\"SEPARATE\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Each mapping creates its own provider instance (default behavior).\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"UNIFIED\" value=\"1\" literal=\"UNIFIED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"All mappings using this profile contribute to a single unified provider.\"/>\n      </eAnnotations>\n    </eLiterals>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"FeatureMapping\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"functionId\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"featurePath\" upperBound=\"-1\"\n        eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EStructuralFeature\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"collectionIndex\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EInt\"\n        defaultValueLiteral=\"0\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"When a feature in the featurePath is a collection, specifies which element index to use during path traversal. Default is 0 (first element).&#xA;This applies to the first collection encountered during feature path traversal.&#xA;&#xA;Example: For a path WeatherReports.reports.weatherStation.id where 'reports' is a collection, setting collectionIndex=0 will navigate to reports[0].weatherStation.id, while collectionIndex=1 will navigate to reports[1].weatherStation.id.&#xA;&#xA;This attribute is inherited by NameMapping, TimestampMapping, and ValueMapping, allowing consistent collection navigation across all feature path uses.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"collectionFilter\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Optional filter expression to select a specific element from the collection instead of using a fixed index. The expression syntax and evaluation mechanism are implementation-specific.&#xA;If both collectionIndex and collectionFilter are set, collectionFilter takes precedence.&#xA;This allows for more dynamic selection criteria, such as 'select the element with the earliest timestamp' or 'select the element where type=CURRENT'.&#xA;This attribute is ignored if collectionFeature is not set.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"TimestampMapping\" eSuperTypes=\"#//FeatureMapping\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"strategy\" eType=\"#//TimestampStrategy\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"timestamp\" eType=\"#//EInstant\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"hint\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"A hint like a time-format pattern when converting a timestamp\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"NameMapping\" eSuperTypes=\"#//FeatureMapping\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ValueMapping\" eSuperTypes=\"#//FeatureMapping\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"value\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"StringToStringMap\" instanceClassName=\"java.util.Map$Entry\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"key\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"value\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ReferenceMapping\" eSuperTypes=\"#//FeatureMapping\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Defines a reference-based mapping that automatically generates resources from attributes of the referenced type.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"filter\" upperBound=\"-1\"\n        eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EAttribute\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"exclude\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\"\n        defaultValueLiteral=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"referenceMappings\" upperBound=\"-1\"\n        eType=\"#//ReferenceMapping\" containment=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"targetEClass\" eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EClass\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Optional specification of the concrete EClass to use for generating resources.&#xA;If not set, the declared type of the feature path's target will be used.&#xA;This is useful when the feature has a base type but you know instances will be of a specific subtype.&#xA;&#xA;Example: If 'reports' is declared as WeatherReport[] but you know instances are MOSMIXWeatherReport,&#xA;set targetEClass to MOSMIXWeatherReport to generate resources from its attributes.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"DurationUnit\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Time unit for a duration amount. Literal names match java.util.concurrent.TimeUnit so the&#xA;runtime proxy can convert an (amount, unit) pair with TimeUnit.valueOf(unit.getName()).\"/>\n    </eAnnotations>\n    <eLiterals name=\"MILLISECONDS\"/>\n    <eLiterals name=\"SECONDS\" value=\"1\"/>\n    <eLiterals name=\"MINUTES\" value=\"2\"/>\n    <eLiterals name=\"HOURS\" value=\"3\"/>\n    <eLiterals name=\"DAYS\" value=\"4\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"PersistenceRuleRegistry\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Container that owns reusable persistence rules. Change rules and deletion rules are&#xA;contained (defined once) here and referenced from ResourceMapping via non-containment&#xA;references, so multiple resources can share the same rule instance.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"changeRules\" upperBound=\"-1\"\n        eType=\"#//ChangeRule\" containment=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"deletionRules\" upperBound=\"-1\"\n        eType=\"#//DeletionRule\" containment=\"true\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"PersistenceRule\" abstract=\"true\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Common base for reusable persistence rules. Identified by id so a ResourceMapping can&#xA;reference it (also across files).\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"id\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"\n        iD=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Unique identifier for this rule, used as the reference target from resources.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ChangeRule\" abstract=\"true\" eSuperTypes=\"#//PersistenceRule\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Decides whether a resource value change is forwarded to the history provider.&#xA;Each concrete subtype carries exactly the parameter it needs; comparisons are made against&#xA;the last stored value, and the first value for a resource is always stored.\"/>\n    </eAnnotations>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"PercentageChangeRule\" eSuperTypes=\"#//ChangeRule\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Store only if the value changed by at least 'percentage' percent relative to the last&#xA;stored value.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"percentage\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EDoubleObject\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"AbsoluteChangeRule\" eSuperTypes=\"#//ChangeRule\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Store only if the absolute value change since the last stored value is at least 'delta'.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"delta\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EDoubleObject\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"CountChangeRule\" eSuperTypes=\"#//ChangeRule\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Store one value out of every 'n' notifications (n=1 stores every change).\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"n\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EIntegerObject\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"TimeThrottleChangeRule\" eSuperTypes=\"#//ChangeRule\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Store at most once per interval; changes arriving sooner than 'interval' 'intervalUnit'&#xA;after the last stored value are dropped (e.g. interval=5, intervalUnit=MINUTES).\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"interval\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EIntegerObject\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"intervalUnit\" lowerBound=\"1\"\n        eType=\"#//DurationUnit\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"DeletionRule\" eSuperTypes=\"#//PersistenceRule\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Controls purging of stored history data for a resource.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"retention\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EIntegerObject\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"History data older than this age ('retention' 'retentionUnit', e.g. 90 DAYS) is eligible&#xA;for deletion.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"retentionUnit\" lowerBound=\"1\"\n        eType=\"#//DurationUnit\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"cleanupInterval\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EIntegerObject\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"How often the cleanup runs ('cleanupInterval' 'cleanupIntervalUnit'). If unset, the&#xA;runtime decides the cadence.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"cleanupIntervalUnit\" eType=\"#//DurationUnit\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"maxCount\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EIntegerObject\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Optional cap on the number of samples kept per resource.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n</ecore:EPackage>\n";

const atlasManagementXml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ecore:EPackage xmi:version=\"2.0\" xmlns:xmi=\"http://www.omg.org/XMI\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:ecore=\"http://www.eclipse.org/emf/2002/Ecore\" name=\"management\" nsURI=\"http://eclipse.org/fennec/model/atlas/management/1.0.0\"\n    nsPrefix=\"mgmt\">\n  <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n    <details key=\"modelName\" value=\"Management\"/>\n    <details key=\"complianceLevel\" value=\"17.0\"/>\n    <details key=\"copyrightText\" value=\"Copyright (c) 2012 - 2025 Data In Motion and others.&#xA;All rights reserved.&#xA;&#xA;This program and the accompanying materials are made&#xA;available under the terms of the Eclipse Public License 2.0&#xA;which is available at https://www.eclipse.org/legal/epl-2.0/&#xA;&#xA;SPDX-License-Identifier: EPL-2.0&#xA;&#xA;Contributors:&#xA;     Data In Motion - initial API and implementation\"/>\n    <details key=\"resource\" value=\"XMI\"/>\n    <details key=\"oSGiCompatible\" value=\"true\"/>\n    <details key=\"prefix\" value=\"Management\"/>\n    <details key=\"basePackage\" value=\"org.eclipse.fennec.model.atlas.mgmt\"/>\n  </eAnnotations>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ObjectMetadata\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Generic metadata associated with uploaded EObject\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"uploadUser\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"User who uploaded the object\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"uploadTime\" lowerBound=\"1\"\n        eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Timestamp when object was uploaded\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"sourceChannel\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Source channel (e.g., AI_GENERATOR, MANUAL_UPLOAD, SENSINACT)\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"contentHash\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"SHA-256 hash of XMI content\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"objectType\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Type of the EObject (e.g., EPackage, Route, SensorModel)\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"reviewUser\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"User who reviewed the object (for approve/reject)\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"reviewTime\" eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Timestamp when object was reviewed\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"reviewReason\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Reason for approval or rejection\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"generationTriggerFingerprint\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"This is the fingerprint of the json which triggered the generation of this Object\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"complianceCheckTime\" eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Timestamp when compliance checks were last performed\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"complianceStatus\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Overall compliance check result (uses governance.ComplianceStatus values as strings)\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"governanceDocumentationId\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Reference to the governance documentation containing detailed compliance results\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"properties\" upperBound=\"-1\"\n        eType=\"#//StringToObjectMapEntry\" containment=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Additional metadata properties\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"lastChangeUser\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"User who last modified the object (only set when object is updated after initial upload)\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"lastChangeTime\" eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Timestamp when object was last modified (only set when object is updated after initial upload)\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"status\" lowerBound=\"1\"\n        eType=\"#//ObjectStatus\" defaultValueLiteral=\"DRAFT\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Object lifecycle status\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"version\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Object version for optimistic locking\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"objectRef\" eType=\"ecore:EClass http://www.eclipse.org/emf/2002/Ecore#//EObject\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Reference to the actual managed EObject\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"objectId\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" iD=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Unique metadata identifier (distinct from storage objectId key) for cross-referencing and registry lookups\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"objectName\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Human-readable object name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"stage\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The stage to which this metadata belongs (e.g. draft, approved, released, etc.)\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"lastChangeReason\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Reason for approval or rejection\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"scope\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The scope to which this metadata belongs (it's the tenant that own the object)\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"isReadOnly\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"This is to be set when an EObject is retrieved from a parent scope in its final stage and then cannot be modified.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"registry\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The registry to which this metadata belongs (e.g. schema, configuration, script, etc.)\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"fingerprint\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Content-derived model fingerprint (`emf.fingerprint` format, scheme-prefixed &#xA;e.g. `fp1:&lt;digest>`). Set for EPackage objects; computed server-side, never &#xA;taken from the client.&#xA;Distinct from contentHash, which hashes the stored XMI bytes.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"diagnostics\" upperBound=\"-1\"\n        eType=\"#//Diagnostic\" containment=\"true\" eKeys=\"#//Diagnostic/id\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Findings about this object, produced by stage actions, stage gates and other&#xA;modules (issue #290). Diagnostics are metadata, not content: writing them changes&#xA;neither contentHash nor version, fires no stage action, and is allowed in stages&#xA;that are otherwise read-only, because a refused transition records its veto on&#xA;the object in its source stage.&#xA;&#xA;Each entry is a root of a diagnostic tree owned by one producer. A producer&#xA;replaces only its own roots and never touches those of another producer. Keyed&#xA;by id, which is stable across re-validation (see Diagnostic).\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Diagnostic\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"One finding about an object, modelled on org.eclipse.emf.common.util.Diagnostic:&#xA;a severity, a message, a source and code that identify the kind of finding, and&#xA;children that refine it. Unlike the EMF type it is persisted with the object's&#xA;metadata and lives on: it has a stable identity, a status that is decided&#xA;separately from its severity, a history of the changes made to it, and a version&#xA;for optimistic locking (issue #291).&#xA;&#xA;Stable id rule: the id is deterministic, derived from producer, code and target&#xA;(for a child: from the parent's id, code and target). The same finding about the&#xA;same element therefore gets the same id on every validation run, so references&#xA;from outside - a GDPR report item, a UI bookmark - survive re-validation without a&#xA;matching step, and a producer's replace operation is a plain replace by id. Two&#xA;findings of the same kind about the same element are one finding; a producer&#xA;that needs to tell them apart puts the distinction into the target or the code.&#xA;The API that mints ids is part of the diagnostic service (#293); the rule is&#xA;fixed here so every producer arrives at the same id.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"id\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"\n        iD=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Unique and stable identifier of this diagnostic, derived from producer, code and&#xA;target (see the class documentation). Unique within the object's metadata; external&#xA;artifacts address a diagnostic by (scope, registry, stage, objectId, id).\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"producer\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The action, gate or module that created this diagnostic, for example&#xA;`QvtTransitionGate` or `gdpr.review`. Ownership: a producer's replace operation&#xA;replaces exactly the roots carrying its own producer value. Set on roots; children&#xA;inherit their parent's producer and carry the same value.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"source\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Identifies the origin of the finding within the producer, in the sense of&#xA;org.eclipse.emf.common.util.Diagnostic#getSource(): typically the validator, rule&#xA;set or compiler that raised it, for example `org.eclipse.fennec.m2x.qvto`. Optional;&#xA;a producer with a single source may leave it unset.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"code\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Producer-defined identifier of the kind of finding, stable across releases of the&#xA;producer, for example `unresolved-import` or `personal-data-without-purpose`. Part&#xA;of the id; a client may switch on it, the message is for people.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"severity\" lowerBound=\"1\"\n        eType=\"#//DiagnosticSeverity\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"How serious the finding is. Independent of status: a resolved error is still&#xA;recognisable as a former error. A module may raise or lower the severity later&#xA;(#293); every such change is recorded in the history.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"message\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Human-readable description of the finding, written for whoever looks at the&#xA;object. It travels to clients unchanged, so it carries no internal detail such as&#xA;storage paths.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"category\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Coarse classification a UI can filter and group by, across producers, for&#xA;example `compile`, `reference`, `compliance`. Optional. Not part of the id, so a&#xA;producer may recategorise without minting new ids.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"target\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The affected element inside the object, as a URI or URI fragment (for example&#xA;`//Person/birthDate` for an EStructuralFeature, or `line:12:col:4` for a text&#xA;position a producer defines). Optional; unset means the finding is about the object&#xA;as a whole. Part of the id, so the same finding about two elements yields two&#xA;diagnostics.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"status\" lowerBound=\"1\"\n        eType=\"#//DiagnosticStatus\" defaultValueLiteral=\"OPEN\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Where the finding stands in its life: OPEN when produced, ACKNOWLEDGED when&#xA;someone has seen it and accepts it for now, RESOLVED when it no longer applies&#xA;or was dealt with. Kept separate from severity on purpose. A status set by a&#xA;person is not silently reverted by an automatic re-validation (#293); the history&#xA;tells who set it.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"createdTime\" lowerBound=\"1\"\n        eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"When the diagnostic was first produced. A re-validation that yields the same id&#xA;keeps this value; the history records that it was seen again.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"lastChangeTime\" eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"When severity, status or message last changed; equals the time of the newest&#xA;history entry. Unset while the diagnostic is untouched since creation.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"version\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//ELong\" defaultValueLiteral=\"0\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Optimistic-locking counter, incremented on every change to this diagnostic&#xA;(#293). A change that names an older version is refused as a conflict. Starts at 0.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"children\" upperBound=\"-1\"\n        eType=\"#//Diagnostic\" containment=\"true\" eKeys=\"#//Diagnostic/id\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Findings that refine this one, as in an EMF diagnostic tree: a compile failure&#xA;with one child per error, a compliance finding with one child per affected&#xA;feature. Children share the parent's producer; their ids derive from the parent's&#xA;id.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"history\" upperBound=\"-1\"\n        eType=\"#//DiagnosticChange\" containment=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Every change made to this diagnostic after it was produced, oldest first: who,&#xA;when, what changed and why. Appended by the diagnostic service (#293), never&#xA;edited.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"DiagnosticChange\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"One entry in a Diagnostic's history: a change of severity or status, or a&#xA;re-validation that confirmed the finding, with who made it, when and why. Old and&#xA;new values are recorded per field so a reader can follow the diagnostic's life&#xA;without diffing; an unchanged field carries the same value on both sides.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"changeTime\" lowerBound=\"1\"\n        eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"When the change was made\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"changedBy\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Who made the change: a user name for a manual decision (acknowledge, resolve),&#xA;the producer or module name for an automatic one (re-validation, escalation).&#xA;Whether a change was manual matters, because a manual status is protected&#xA;against automatic reverts (#293).\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"oldSeverity\" eType=\"#//DiagnosticSeverity\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Severity before the change\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"newSeverity\" eType=\"#//DiagnosticSeverity\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Severity after the change\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"oldStatus\" eType=\"#//DiagnosticStatus\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Status before the change\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"newStatus\" eType=\"#//DiagnosticStatus\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Status after the change\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"reason\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Why the change was made, in the words of whoever made it: the GDPR officer's&#xA;note on a resolution, or the producer's explanation of an escalation. Optional.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"DiagnosticSeverity\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"How serious a finding is, in the order of org.eclipse.emf.common.util.Diagnostic.&#xA;There is no OK literal: a diagnostic exists because something was found; an object&#xA;without findings has no diagnostics.\"/>\n    </eAnnotations>\n    <eLiterals name=\"INFO\" literal=\"INFO\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Worth knowing, nothing to do\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"WARNING\" value=\"1\" literal=\"WARNING\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Something to look at; the object remains usable\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"ERROR\" value=\"2\" literal=\"ERROR\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"The object does not hold up as it stands; a gate may refuse an operation on it\"/>\n      </eAnnotations>\n    </eLiterals>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"DiagnosticStatus\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Where a finding stands in its life. Deliberately separate from severity: a&#xA;resolved warning is still a former warning.\"/>\n    </eAnnotations>\n    <eLiterals name=\"OPEN\" literal=\"OPEN\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Produced and not yet dealt with; the default\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"ACKNOWLEDGED\" value=\"1\" literal=\"ACKNOWLEDGED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Seen and accepted for now by a person; still applies\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"RESOLVED\" value=\"2\" literal=\"RESOLVED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"No longer applies, or was dealt with; kept for its history\"/>\n      </eAnnotations>\n    </eLiterals>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"StringToObjectMapEntry\" instanceClassName=\"java.util.Map$Entry\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"String Key - Object value map entry\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"key\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Property key\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"value\" lowerBound=\"1\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Property value, in its string form. It was an EJavaObject, which EMF converts to a string by Java-serializing the value and hex-encoding the bytes - so every property reached the stored metadata and the REST API as an opaque ACED0005... blob that no non-Java client could read and nobody could edit, and reading one back was Java deserialization of input that may come from outside the server (issue #354). A property whose value means something other than text - the dcat flag is the one today - is parsed from this string where it is used, by the code that knows what the key means.\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ObjectQuery\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Generic query criteria for searching objects\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"uploadUser\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Filter by upload user\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"sourceChannel\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Filter by source channel\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"objectType\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Filter by object type\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"status\" eType=\"#//ObjectStatus\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Filter by object status\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"stage\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Filter by object role\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"scope\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Filter by object scope\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Filter by object name\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"registry\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Filter by object scope\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"GenerationRequest\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Request for AI-based EPackage generation\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"requestId\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Unique request identifier\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"jsonSample\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"JSON sample used for generation\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"jsonFingerprint\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Structural fingerprint of JSON sample\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"sourceChannel\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Source channel that triggered generation\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"requestingUser\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"User who requested generation\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"status\" lowerBound=\"1\"\n        eType=\"#//GenerationStatus\" defaultValueLiteral=\"REQUESTED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Current generation status\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"requestTime\" lowerBound=\"1\"\n        eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"When generation was requested\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"startTime\" eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"When generation started\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"completionTime\" eType=\"#//Instant\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"When generation completed\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"errorMessage\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Error message if generation failed\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"resultPackageId\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Package ID of generated EPackage\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"ObjectStatus\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Generic object lifecycle status\"/>\n    </eAnnotations>\n    <eLiterals name=\"DRAFT\" literal=\"DRAFT\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Object is in draft state\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"APPROVED\" value=\"1\" literal=\"APPROVED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Object has been approved for release\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"REJECTED\" value=\"2\" literal=\"REJECTED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Object has been rejected during review\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"DEPLOYED\" value=\"3\" literal=\"DEPLOYED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Object has been deployed to production\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"ARCHIVED\" value=\"4\" literal=\"ARCHIVED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Object has been archived\"/>\n      </eAnnotations>\n    </eLiterals>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"PackageStatus\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Package lifecycle status\"/>\n    </eAnnotations>\n    <eLiterals name=\"DRAFT\" literal=\"DRAFT\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Package is in draft state\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"APPROVED\" value=\"1\" literal=\"APPROVED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Package has been approved\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"DEPLOYED\" value=\"2\" literal=\"DEPLOYED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Package has been deployed\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"ARCHIVED\" value=\"3\" literal=\"ARCHIVED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Package has been archived\"/>\n      </eAnnotations>\n    </eLiterals>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"StorageBackendType\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Storage backend types\"/>\n    </eAnnotations>\n    <eLiterals name=\"FILE\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"File object storage backend\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"MINIO\" value=\"1\" literal=\"MINIO\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"MinIO object storage backend\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"GIT\" value=\"2\" literal=\"GIT\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Git-based storage backend\"/>\n      </eAnnotations>\n    </eLiterals>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EEnum\" name=\"GenerationStatus\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Status of EPackage generation request\"/>\n    </eAnnotations>\n    <eLiterals name=\"REQUESTED\" literal=\"REQUESTED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Generation has been requested\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"IN_PROGRESS\" value=\"1\" literal=\"IN_PROGRESS\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"AI is actively generating the model\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"COMPLETED\" value=\"2\" literal=\"COMPLETED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Generation completed successfully\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"FAILED\" value=\"3\" literal=\"FAILED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Generation failed with error\"/>\n      </eAnnotations>\n    </eLiterals>\n    <eLiterals name=\"CANCELLED\" value=\"4\" literal=\"CANCELLED\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Generation was cancelled\"/>\n      </eAnnotations>\n    </eLiterals>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"Instant\" instanceClassName=\"java.time.Instant\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Java 8 Instant for precise timestamps\"/>\n    </eAnnotations>\n    <eAnnotations source=\"java.time.Instant\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"Promise\" instanceClassName=\"org.osgi.util.promise.Promise\"\n      serializable=\"false\">\n    <eTypeParameters name=\"T\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"List\" instanceClassName=\"java.util.List\"\n      serializable=\"false\">\n    <eTypeParameters name=\"T\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"Void\" instanceClassName=\"java.lang.Void\"\n      serializable=\"false\"/>\n  <eClassifiers xsi:type=\"ecore:EDataType\" name=\"Optional\" instanceClassName=\"java.util.Optional\"\n      serializable=\"false\">\n    <eTypeParameters name=\"T\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ObjectMetadataContainer\">\n    <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n      <details key=\"documentation\" value=\"Container for managing collections of ObjectMetadata with efficient keyed access. Note: With Lucene indexing, this container may not be necessary as the index serves as the registry.\"/>\n    </eAnnotations>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"containerId\" lowerBound=\"1\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" iD=\"true\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Unique container identifier\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"metadata\" upperBound=\"-1\"\n        eType=\"#//ObjectMetadata\" containment=\"true\" eKeys=\"#//ObjectMetadata/objectId\">\n      <eAnnotations source=\"http://www.eclipse.org/emf/2002/GenModel\">\n        <details key=\"documentation\" value=\"Collection of metadata objects with automatic keying by objectId for efficient lookups\"/>\n      </eAnnotations>\n    </eStructuralFeatures>\n  </eClassifiers>\n</ecore:EPackage>\n";

const atlasWorkflowXml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ecore:EPackage xmi:version=\"2.0\" xmlns:xmi=\"http://www.omg.org/XMI\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:ecore=\"http://www.eclipse.org/emf/2002/Ecore\" name=\"workflowapi\" nsURI=\"http://eclipse.org/fennec/model/atlas/workflow/api/1.0.0\"\n    nsPrefix=\"workflowapi\">\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Stage\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"writable\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"final\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EBoolean\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Registry\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"stages\" upperBound=\"-1\"\n        eType=\"#//Stage\" containment=\"true\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"allowedTransitions\" upperBound=\"-1\"\n        eType=\"#//StageTransition\" containment=\"true\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"Scope\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"name\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"description\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"parentScope\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"registries\" upperBound=\"-1\"\n        eType=\"#//Registry\" containment=\"true\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"StageTransition\">\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"fromStage\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n    <eStructuralFeatures xsi:type=\"ecore:EAttribute\" name=\"toStage\"\n        eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\"/>\n  </eClassifiers>\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"ScopeListResponse\">\n    <eStructuralFeatures xsi:type=\"ecore:EReference\" name=\"scopes\" upperBound=\"-1\"\n        eType=\"#//Scope\" containment=\"true\"/>\n  </eClassifiers>\n</ecore:EPackage>";

const MAPPING_NS_URI = "https://fennec.eclipse.org/event.atlas/mapping/1.0";
const LEGACY_MAPPING_NS_URI = "https://fennec.eclipse.org/sensinact/core/mapping/1.0";
let mappingPackage;
const ecoreAliases = /* @__PURE__ */ new Map();
function nsUriOf(ecoreXml) {
  return ecoreXml.match(/<ecore:EPackage[^>]*?\bnsURI="([^"]+)"/)?.[1];
}
function packageNameOf$1(ecoreXml) {
  return ecoreXml.match(/<ecore:EPackage[^>]*?\bname="([^"]+)"/)?.[1];
}
function registerEcoreAlias(fileName, nsUri) {
  const name = fileName.split("/").pop();
  if (name) ecoreAliases.set(name, nsUri);
}
function lastSegment(uriText) {
  return uriText.split("#")[0].split("?")[0].split("/").pop() ?? "";
}
function withEcoreAliases(base) {
  return {
    normalize(uri) {
      const text = uri.toString();
      const nsUri = ecoreAliases.get(lastSegment(text));
      if (nsUri) {
        const hash = text.indexOf("#");
        return URI.createURI(hash >= 0 ? `${nsUri}${text.substring(hash)}` : nsUri);
      }
      return base.normalize(uri);
    },
    createInputStream: (uri) => base.createInputStream(uri),
    createOutputStream: (uri) => base.createOutputStream(uri),
    exists: (uri) => base.exists(uri),
    delete: (uri) => base.delete(uri),
    getURIMap: () => base.getURIMap()
  };
}
function getMappingPackage() {
  if (!mappingPackage) {
    mappingPackage = EPackageRegistry.INSTANCE.get(MAPPING_NS_URI) ?? registerEcoreFromString(mappingEcoreXml, "event-atlas-mapping.ecore");
  }
  return mappingPackage;
}
function registerEcoreFromString(ecoreXml, uri, resourceSet) {
  const rs = resourceSet ?? newResourceSet();
  const nsUri = nsUriOf(ecoreXml);
  if (nsUri) {
    registerEcoreAlias(uri, nsUri);
    const name = packageNameOf$1(ecoreXml);
    if (name) registerEcoreAlias(`${name}.ecore`, nsUri);
  }
  const resource = rs.createResource(URI.createURI(nsUri ?? uri));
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
  for (const f of files) {
    const nsUri = nsUriOf(f.content);
    if (nsUri) {
      registerEcoreAlias(f.name, nsUri);
      const name = packageNameOf$1(f.content);
      if (name) registerEcoreAlias(`${name}.ecore`, nsUri);
    }
  }
  const resources = files.map((f) => {
    const resource = rs.createResource(URI.createURI(nsUriOf(f.content) ?? f.name));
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
  map.set("*", xmiFactory);
  rs.setURIConverter(withEcoreAliases(rs.getURIConverter()));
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
  const wizard = MappingwizardPackage.eINSTANCE;
  wizard.setEFactoryInstance(MappingwizardFactory.eINSTANCE);
  fixupWizardPackage();
  EPackageRegistry.INSTANCE.set(wizard.getNsURI(), wizard);
  if (!EPackageRegistry.INSTANCE.get(MAPPING_NS_URI)) {
    mappingPackage = registerEcoreFromString(mappingEcoreXml, "event-atlas-mapping.ecore");
    EPackageRegistry.INSTANCE.set(LEGACY_MAPPING_NS_URI, mappingPackage);
  } else {
    mappingPackage = EPackageRegistry.INSTANCE.get(MAPPING_NS_URI);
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

const ANNOTATION_MAPPING = "sensinact.mapping";
const KEY_UNIT = "sensinact.mapping.unit";
const KEY_DESCRIPTION = "sensinact.mapping.description";
const ANNOTATION_GENMODEL = "http://www.eclipse.org/emf/2002/GenModel";
const ANNOTATION_TYPE_MAPPING_PREFIX = "http://eclipse.org/fennec/codec/typeMapping/";
const KEY_TYPE_DISCRIMINATOR_PATH = "typeDiscriminatorPath";
const NUMERIC_TYPES = /* @__PURE__ */ new Set([
  "EInt",
  "EIntegerObject",
  "EDouble",
  "EDoubleObject",
  "EFloat",
  "EFloatObject",
  "ELong",
  "ELongObject",
  "EShort",
  "EShortObject",
  "EByte",
  "EByteObject",
  "EBigDecimal",
  "EBigInteger"
]);
const TEMPORAL_INSTANCE_CLASSES = /* @__PURE__ */ new Set(["java.time.Instant", "java.util.Date"]);
function classifyDataType(type) {
  if (!type) return "OTHER";
  const name = type.getName() ?? "";
  if (name === "EString") return "STRING";
  if (name === "EBoolean" || name === "EBooleanObject") return "BOOLEAN";
  if (NUMERIC_TYPES.has(name)) return "NUMERIC";
  if (name === "EDate" || TEMPORAL_INSTANCE_CLASSES.has(type.getInstanceClassName?.() ?? "")) {
    return "TEMPORAL";
  }
  return "OTHER";
}
function annotationDetail(f, source, key) {
  const ann = f.getEAnnotation(source);
  if (!ann) return void 0;
  const details = ann.getDetails?.();
  if (!details) return void 0;
  const value = details.getByKey?.(key);
  return typeof value === "string" ? value : void 0;
}
function discriminatorPathOf(eClass) {
  for (const candidate of selfAndSuperTypes(eClass)) {
    for (const ann of candidate.getEAnnotations()) {
      if (!ann.getSource()?.startsWith(ANNOTATION_TYPE_MAPPING_PREFIX)) continue;
      const path = ann.getDetails?.()?.getByKey?.(KEY_TYPE_DISCRIMINATOR_PATH);
      if (typeof path === "string" && path.length > 0) return path;
    }
  }
  return void 0;
}
function* selfAndSuperTypes(eClass) {
  const seen = /* @__PURE__ */ new Set();
  const queue = [eClass];
  while (queue.length > 0) {
    const current = queue.shift();
    if (seen.has(current) || typeof current.getEAnnotations !== "function") continue;
    seen.add(current);
    yield current;
    const supers = typeof current.getESuperTypes === "function" ? current.getESuperTypes() : [];
    for (const superType of supers ?? []) if (superType) queue.push(superType);
  }
}
function enumerateFeaturePaths(root, opts = {}) {
  const maxDepth = opts.maxDepth ?? 3;
  const result = [];
  const discriminatorPath = discriminatorPathOf(root);
  walk(root, [], [root], false);
  if (opts.kinds) {
    const kinds = new Set(opts.kinds);
    return result.filter((c) => kinds.has(c.kind));
  }
  return result;
  function walk(eClass, prefix, visited, crossesCollection) {
    for (const attr of eClass.getEAllAttributes()) {
      const kind = classifyDataType(attr.getEAttributeType());
      const segments = [...prefix, attr];
      const dottedPath = segments.map((s) => s.getName() ?? "?").join(".");
      result.push({
        segments,
        label: segments.map((s) => s.getName() ?? "?").join(" → "),
        kind,
        crossesCollection: crossesCollection || attr.isMany(),
        constant: discriminatorPath !== void 0 && dottedPath === discriminatorPath,
        unit: annotationDetail(attr, ANNOTATION_MAPPING, KEY_UNIT),
        description: annotationDetail(attr, ANNOTATION_MAPPING, KEY_DESCRIPTION) ?? annotationDetail(attr, ANNOTATION_GENMODEL, "documentation")
      });
    }
    if (prefix.length >= maxDepth) return;
    for (const ref of eClass.getEAllReferences()) {
      const target = ref.getEReferenceType();
      if (!target) continue;
      if (visited.includes(target)) continue;
      walk(target, [...prefix, ref], [...visited, target], crossesCollection || ref.isMany());
    }
  }
}
function suggestMeasurementPaths(root, maxDepth = 3) {
  return enumerateFeaturePaths(root, { kinds: ["NUMERIC", "BOOLEAN"], maxDepth });
}

function slug(value) {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "mapping";
}
function isValidMid(value) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}
function isReference(f) {
  return typeof f.isContainment === "function";
}
function mappingClass(name) {
  const c = getMappingPackage().getEClassifier(name);
  if (!c) throw new Error(`Das Mapping-Metamodell kennt keine Klasse ${name}`);
  return c;
}
function create(className) {
  const factory = getMappingPackage().getEFactoryInstance();
  if (!factory) throw new Error("Das Mapping-Metamodell hat keine Factory");
  return factory.create(mappingClass(className));
}
function featureOf(obj, name) {
  const f = obj.eClass().getEStructuralFeature(name);
  if (!f) throw new Error(`${obj.eClass().getName()} hat kein Feature ${name}`);
  return f;
}
function set(obj, name, value) {
  if (value === void 0 || value === null || value === "") return;
  obj.eSet(featureOf(obj, name), value);
}
function setEnum(obj, name, literal) {
  const f = featureOf(obj, name);
  const type = f.getEType();
  const value = type?.getEEnumLiteral?.(literal) ?? null;
  obj.eSet(f, value ?? literal);
}
function addAll(obj, name, values) {
  const list = obj.eGet(featureOf(obj, name));
  for (const v of values) list.add(v);
}
function pathSegments(path) {
  return [...path?.segments ?? []];
}
function resolveEType(m) {
  const ecore = getEcorePackage();
  const explicit = m.targetType;
  if (explicit?.getEPackage()?.getNsURI()) return explicit;
  const segments = pathSegments(m.valuePath);
  const last = segments[segments.length - 1];
  const sourceType = last && !isReference(last) ? last.getEType() : null;
  if (sourceType?.getEPackage() === ecore) return sourceType;
  const byKind = { NUMERIC: "EDouble", BOOLEAN: "EBoolean", TEMPORAL: "EDate" };
  const name = byKind[classifyDataType(sourceType)] ?? "EString";
  return ecore.getEClassifier(name);
}
const CHANGE_RULES = {
  [StoragePreset.CHANGED_5_PERCENT]: {
    id: "change-5-percent",
    className: "PercentageChangeRule",
    values: { name: "Nur bei Änderung ab 5 %", percentage: 5 }
  },
  [StoragePreset.MAX_ONCE_10MIN]: {
    id: "throttle-10min",
    className: "TimeThrottleChangeRule",
    values: { name: "Höchstens alle 10 Minuten", interval: 10 },
    enums: { intervalUnit: "MINUTES" }
  }
};
const DELETION_RULES = {
  [RetentionPreset.DAYS_90]: {
    id: "keep-90-days",
    className: "DeletionRule",
    values: { name: "90 Tage aufbewahren", retention: 90, cleanupInterval: 1 },
    enums: { retentionUnit: "DAYS", cleanupIntervalUnit: "DAYS" }
  },
  [RetentionPreset.YEAR_1]: {
    id: "keep-1-year",
    className: "DeletionRule",
    values: { name: "1 Jahr aufbewahren", retention: 365, cleanupInterval: 7 },
    enums: { retentionUnit: "DAYS", cleanupIntervalUnit: "DAYS" }
  }
};
function createRule(spec) {
  const rule = create(spec.className);
  set(rule, "id", spec.id);
  for (const [k, v] of Object.entries(spec.values)) set(rule, k, v);
  for (const [k, v] of Object.entries(spec.enums ?? {})) setEnum(rule, k, v);
  return rule;
}
function resourceIdOf(m) {
  const segments = pathSegments(m.valuePath);
  const last = segments[segments.length - 1];
  return slug(m.label || last?.getName() || "value");
}
function nameMapping(text, path) {
  const name = create("NameMapping");
  set(name, "name", text || void 0);
  const segments = pathSegments(path);
  if (segments.length) {
    addAll(name, "featurePath", segments);
    if (path?.collectionIndex) set(name, "collectionIndex", path.collectionIndex);
  }
  return name;
}
function serialize(resource) {
  const text = resource.saveToString();
  return text.endsWith("\n") ? text : `${text}
`;
}
function buildProviderMappingXmi(setup, options = {}) {
  const warnings = [];
  const mid = slug(setup.mappingId);
  const mappingFileName = `${mid}-mapping.xmi`;
  const rulesFileName = `${mid}-persistence-rules.xmi`;
  const sensorClass = setup.sensorClass;
  if (!sensorClass) throw new Error("Es wurde keine Sensor-Nachrichtenklasse gewählt");
  const sensorPkg = sensorClass.getEPackage();
  if (!sensorPkg?.getNsURI()) throw new Error("Die Sensorklasse hat kein Package mit nsURI");
  const measurements = setup.measurements.filter((m) => m.selected && pathSegments(m.valuePath).length);
  if (measurements.length === 0) {
    throw new Error("Es wurde kein Messwert ausgewählt");
  }
  const useNameField = setup.nameSource !== NameSource.STATIC;
  if (useNameField && !pathSegments(setup.namePath).length) {
    throw new Error("Es wurde kein Feld für den Namen des Sensors gewählt");
  }
  if (!useNameField && !setup.nameFallback) {
    throw new Error("Es wurde kein fester Name für den Sensor angegeben");
  }
  const rs = newResourceSet();
  const mappingResource = rs.createResource(URI.createURI(mappingFileName));
  const rules = /* @__PURE__ */ new Map();
  let rulesResource = null;
  const ruleFor = (spec, list) => {
    if (!spec) return void 0;
    let rule = rules.get(spec.id);
    if (!rule) {
      if (!rulesResource) {
        rulesResource = rs.createResource(URI.createURI(rulesFileName));
        rulesResource.getContents().add(create("PersistenceRuleRegistry"));
      }
      rule = createRule(spec);
      addAll(rulesResource.getContents().get(0), list, [rule]);
      rules.set(spec.id, rule);
    }
    return rule;
  };
  const root = create("ProviderMapping");
  mappingResource.getContents().add(root);
  set(root, "mid", mid);
  const timestamp = create("TimestampMapping");
  const ts = setup.timestamp;
  if (ts?.source === TimestampSource.DEVICE_TIME && pathSegments(ts.path).length) {
    setEnum(timestamp, "strategy", "FEATURE");
    set(timestamp, "hint", ts.formatHint || void 0);
    if (ts.path?.collectionIndex) set(timestamp, "collectionIndex", ts.path.collectionIndex);
    addAll(timestamp, "featurePath", pathSegments(ts.path));
  } else {
    setEnum(timestamp, "strategy", "NOW");
  }
  set(root, "timestamp", timestamp);
  set(root, "name", useNameField ? nameMapping(void 0, setup.namePath) : nameMapping(setup.nameFallback));
  addAll(root, "providerClasses", [sensorClass]);
  const groups = /* @__PURE__ */ new Map();
  for (const m of measurements) {
    const group = slug(m.serviceGroup || "data");
    const list = groups.get(group) ?? [];
    list.push(m);
    groups.set(group, list);
  }
  const usedResourceIds = /* @__PURE__ */ new Set();
  for (const [group, ms] of groups) {
    const service = create("ServiceMapping");
    set(service, "mid", group);
    set(service, "name", nameMapping(ms[0].serviceGroup || group));
    for (const m of ms) {
      let rid = resourceIdOf(m);
      while (usedResourceIds.has(`${group}/${rid}`)) rid = `${rid}-2`;
      usedResourceIds.add(`${group}/${rid}`);
      const valuePath = pathSegments(m.valuePath);
      if (valuePath.some((s) => s.isMany())) {
        warnings.push(
          `Messwert "${m.label ?? rid}": Der Pfad durchquert eine Sammlung — es wird immer das erste Element verwendet.`
        );
      }
      const resource = create("ResourceMapping");
      set(resource, "name", m.label || void 0);
      const unitPath = pathSegments(m.unitPath);
      if (unitPath.length) addAll(resource, "unitFeature", unitPath);
      else set(resource, "unit", m.unit || void 0);
      set(resource, "timestamp", timestamp);
      set(resource, "mid", rid);
      set(resource, "eType", resolveEType(m));
      addAll(resource, "valueFeature", valuePath);
      set(resource, "changeRule", ruleFor(CHANGE_RULES[m.storagePreset], "changeRules"));
      set(resource, "deletionRule", ruleFor(DELETION_RULES[m.retentionPreset], "deletionRules"));
      addAll(service, "resources", [resource]);
    }
    addAll(root, "services", [service]);
  }
  const admin = create("AdminMapping");
  set(admin, "mid", "admin");
  set(admin, "name", nameMapping("Admin"));
  if (setup.friendlyNameSource === FriendlyNameSource.STATIC && setup.friendlyName) {
    set(admin, "friendlyName", setup.friendlyName);
  } else if (setup.friendlyNameSource === FriendlyNameSource.FROM_FIELD) {
    addAll(admin, "friendlyNameFeature", pathSegments(setup.friendlyNamePath));
  }
  const loc = setup.location;
  if (loc?.mode === LocationMode.STATIC) {
    if (Number.isFinite(loc.latitude)) set(admin, "latitude", loc.latitude);
    if (Number.isFinite(loc.longitude)) set(admin, "longitude", loc.longitude);
    if (Number.isFinite(loc.elevation)) set(admin, "elevation", loc.elevation);
  } else if (loc?.mode === LocationMode.FROM_DATA) {
    addAll(admin, "latitudeRef", pathSegments(loc.latitudePath));
    addAll(admin, "longitudeRef", pathSegments(loc.longitudePath));
    addAll(admin, "elevationRef", pathSegments(loc.elevationPath));
  }
  set(admin, "providerPackage", sensorPkg);
  set(root, "admin", admin);
  if (options.profile) {
    const profile = create("MappingProfile");
    profile.eSetProxyURI?.(URI.createURI(`${options.profile.fileName}#${options.profile.profileId}`));
    set(root, "profile", profile);
  }
  const result = {
    mappingXmi: serialize(mappingResource),
    mappingFileName,
    warnings
  };
  if (rulesResource) {
    result.rulesXmi = serialize(rulesResource);
    result.rulesFileName = rulesFileName;
  }
  return result;
}
function buildMappingProfileXmi(providerName, setups) {
  if (setups.length === 0) throw new Error("Kein Nachrichtentyp für das Profil vorhanden");
  const profileId = slug(providerName);
  const profileFileName = `${profileId}-profile.xmi`;
  const services = /* @__PURE__ */ new Map();
  for (const setup of setups) {
    for (const m of setup.measurements) {
      if (!m.selected || !pathSegments(m.valuePath).length) continue;
      const group = slug(m.serviceGroup || "data");
      const service = services.get(group) ?? {
        name: m.serviceGroup || group,
        resources: /* @__PURE__ */ new Map()
      };
      const rid = resourceIdOf(m);
      const existing = service.resources.get(rid);
      if (existing) {
        existing.count++;
        if (!existing.unit && m.unit) existing.unit = m.unit;
      } else {
        service.resources.set(rid, {
          name: m.label || rid,
          unit: m.unit || void 0,
          type: resolveEType(m),
          count: 1
        });
      }
      services.set(group, service);
    }
  }
  const requiresFriendlyName = setups.some(
    (s) => s.friendlyNameSource && s.friendlyNameSource !== FriendlyNameSource.NONE
  );
  const requiresLocation = setups.some(
    (s) => s.location && s.location.mode !== LocationMode.NONE
  );
  const rs = newResourceSet();
  const resource = rs.createResource(URI.createURI(profileFileName));
  const profile = create("MappingProfile");
  resource.getContents().add(profile);
  set(profile, "profileId", profileId);
  set(profile, "name", providerName);
  set(
    profile,
    "description",
    `Gemeinsamer Provider aus ${setups.length} Nachrichtentyp(en), erzeugt vom SensiNact-Mapping-Assistenten.`
  );
  setEnum(profile, "providerStrategy", "UNIFIED");
  const provider = create("ProfileProvider");
  set(provider, "providerId", profileId);
  for (const [serviceId, service] of services) {
    const profileService = create("ProfileService");
    set(profileService, "serviceId", serviceId);
    set(profileService, "serviceName", service.name);
    for (const [rid, r] of service.resources) {
      const profileResource = create("ProfileResource");
      set(profileResource, "resourceId", rid);
      set(profileResource, "resourceName", r.name);
      set(profileResource, "expectedUnit", r.unit);
      if (r.count < setups.length) set(profileResource, "required", false);
      set(profileResource, "expectedType", r.type);
      addAll(profileService, "resources", [profileResource]);
    }
    addAll(provider, "services", [profileService]);
  }
  const admin = create("ProfileAdmin");
  set(admin, "serviceId", "admin");
  set(admin, "serviceName", "Admin");
  if (requiresFriendlyName) set(admin, "requiresFriendlyName", true);
  if (requiresLocation) set(admin, "requiresLocation", true);
  set(provider, "admin", admin);
  set(profile, "provider", provider);
  return { profileXmi: serialize(resource), profileFileName, profileId };
}

const atlasSource = shallowRef(void 0);
function candidateFromPath(c) {
  const f = MappingwizardFactory.eINSTANCE;
  const path = f.createFeaturePath();
  path.segments.push(...c.segments);
  path.label = c.label;
  return path;
}
function createWizardContext(tabId) {
  const mappingDocument = ref({ source: "new", name: "" });
  const editing = computed(() => {
    const doc = mappingDocument.value;
    if (doc.source !== "atlas" || !doc.objectId) return void 0;
    return {
      registry: doc.registry ?? "",
      stage: doc.stage ?? "",
      objectId: doc.objectId,
      objectName: doc.name
    };
  });
  const restoreWarnings = ref([]);
  const uploadDialogOpen = ref(false);
  const openDialogOpen = ref(false);
  const statusMessage = ref(void 0);
  function showStatus(text, kind = "ok") {
    statusMessage.value = { text, kind };
    const shown = statusMessage.value;
    setTimeout(() => {
      if (statusMessage.value === shown) statusMessage.value = void 0;
    }, kind === "ok" ? 6e3 : 12e3);
  }
  const sensorPackages = shallowRef([]);
  const sensorClass = shallowRef(void 0);
  const setup = shallowRef(void 0);
  const ready = computed(() => !!setup.value);
  const completedSetups = shallowRef([]);
  const providerName = ref("");
  const version = ref(0);
  function touch() {
    version.value++;
    triggerRef(setup);
  }
  function allSetups() {
    return setup.value ? [...completedSetups.value, setup.value] : [...completedSetups.value];
  }
  function freezeCurrentSetup() {
    if (!setup.value) return;
    completedSetups.value = [...completedSetups.value, setup.value];
    setup.value = void 0;
    sensorClass.value = void 0;
    sensorPackages.value = [];
    mappingDocument.value = { source: "new", name: "" };
    restoreWarnings.value = [];
    touch();
  }
  function initSetup(eClass) {
    const f = MappingwizardFactory.eINSTANCE;
    const s = f.createSensorMappingSetup();
    s.mappingId = slug(eClass.getName() ?? "sensor");
    s.sensorClass = eClass;
    s.nameSource = NameSource.FROM_FIELD;
    s.nameFallback = eClass.getName() ?? "";
    s.friendlyNameSource = FriendlyNameSource.NONE;
    const ts = f.createTimestampChoice();
    ts.source = TimestampSource.RECEIVE_TIME;
    s.timestamp = ts;
    const loc = f.createLocationChoice();
    loc.mode = LocationMode.NONE;
    s.location = loc;
    for (const candidate of suggestMeasurementPaths(eClass)) {
      const m = f.createMeasurement();
      m.selected = !candidate.crossesCollection;
      m.valuePath = candidateFromPath(candidate);
      const lastSegment = candidate.segments[candidate.segments.length - 1];
      m.label = lastSegment.getName() ?? candidate.label;
      if (candidate.unit) m.unit = candidate.unit;
      s.measurements.push(m);
    }
    sensorClass.value = eClass;
    setup.value = s;
    mappingDocument.value = { source: "new", name: "" };
    restoreWarnings.value = [];
    return s;
  }
  function startNewMapping() {
    setup.value = void 0;
    sensorClass.value = void 0;
    sensorPackages.value = [];
    completedSetups.value = [];
    providerName.value = "";
    mappingDocument.value = { source: "new", name: "" };
    restoreWarnings.value = [];
    touch();
  }
  function applyOpenedMapping(opened, document, packages = []) {
    const eClass = opened.setup.sensorClass;
    const own = eClass?.getEPackage();
    const list = packages.length ? packages : own ? [own] : [];
    sensorPackages.value = list;
    sensorClass.value = eClass;
    setup.value = opened.setup;
    completedSetups.value = [];
    if (opened.profile) providerName.value = opened.profile.name || opened.profile.profileId;
    mappingDocument.value = document;
    restoreWarnings.value = opened.warnings;
    touch();
  }
  return {
    tabId,
    mappingDocument,
    editing,
    restoreWarnings,
    uploadDialogOpen,
    openDialogOpen,
    statusMessage,
    showStatus,
    sensorPackages,
    sensorClass,
    setup,
    ready,
    completedSetups,
    providerName,
    allSetups,
    freezeCurrentSetup,
    initSetup,
    startNewMapping,
    applyOpenedMapping,
    version,
    touch
  };
}
const WIZARD_TAB_PREFIX = "sensinact:";
const DEFAULT_TAB_ID = `${WIZARD_TAB_PREFIX}default`;
const contexts = /* @__PURE__ */ new Map();
function wizardContextFor(tabId) {
  let ctx = contexts.get(tabId);
  if (!ctx) {
    ctx = createWizardContext(tabId);
    contexts.set(tabId, ctx);
  }
  return ctx;
}
function closeWizardContext(tabId) {
  contexts.delete(tabId);
}
const WIZARD_CONTEXT_KEY = /* @__PURE__ */ Symbol.for("sensinact:wizardContext");
function provideWizardContext(ctx) {
  provide(WIZARD_CONTEXT_KEY, ctx);
}
function useWizardContext() {
  return inject(WIZARD_CONTEXT_KEY, null) ?? wizardContextFor(DEFAULT_TAB_ID);
}

const _hoisted_1$f = { class: "fpp" };
const _hoisted_2$f = {
  key: 0,
  class: "fpp-label"
};
const _hoisted_3$d = ["value"];
const _hoisted_4$c = ["value"];
const _hoisted_5$a = {
  key: 1,
  class: "fpp-warn"
};
const _hoisted_6$a = {
  key: 2,
  class: "fpp-desc"
};
const _sfc_main$g = /* @__PURE__ */ defineComponent({
  __name: "FeaturePathPicker",
  props: {
    eObject: {},
    feature: {},
    eClass: {},
    custom: {}
  },
  setup(__props) {
    const ctx = useWizardContext();
    const { sensorClass, touch } = ctx;
    const props = __props;
    const label = computed(
      () => props.custom?.resolvedStyle?.label || props.custom?.rawWidget?.label || ""
    );
    const KIND_FILTER = {
      namePath: ["STRING"],
      friendlyNamePath: ["STRING"],
      path: ["TEMPORAL", "STRING", "NUMERIC"],
      valuePath: ["NUMERIC", "BOOLEAN"],
      latitudePath: ["NUMERIC"],
      longitudePath: ["NUMERIC"],
      elevationPath: ["NUMERIC"]
    };
    const NAME_HINTS = {
      namePath: ["name", "id", "label"],
      friendlyNamePath: ["name", "label", "title"],
      path: ["time", "date", "timestamp", "at"],
      latitudePath: ["lat"],
      longitudePath: ["lon", "lng"],
      elevationPath: ["elev", "alt", "height"]
    };
    function hintScore(leaf, hints, constant) {
      if (constant) return -1;
      let best = 0;
      for (const hint of hints) {
        if (leaf === hint) best = Math.max(best, 3);
        else if (new RegExp(`(^|[_-])${hint}$`).test(leaf)) best = Math.max(best, 2);
        else if (leaf.includes(hint)) best = Math.max(best, 1);
      }
      return best;
    }
    const candidates = computed(() => {
      const root = sensorClass.value;
      if (!root) return [];
      const featureName = props.feature.getName() ?? "";
      const kinds = KIND_FILTER[featureName] ?? void 0;
      const hints = NAME_HINTS[featureName] ?? [];
      return enumerateFeaturePaths(root, { kinds }).map((c) => ({
        ...c,
        key: c.segments.map((s) => s.getName()).join("/"),
        score: hintScore(
          (c.segments[c.segments.length - 1]?.getName() ?? "").toLowerCase(),
          hints,
          c.constant === true
        )
      })).sort((a, b) => b.score - a.score);
    });
    const currentPath = computed(() => {
      const value = props.eObject.eGet(props.feature);
      return value ?? void 0;
    });
    const currentKey = computed(
      () => currentPath.value ? currentPath.value.segments.map((s) => s.getName()).join("/") : ""
    );
    const currentIsConstant = computed(
      () => candidates.value.find((c) => c.key === currentKey.value)?.constant === true
    );
    const currentDescription = computed(() => {
      const key = currentKey.value;
      if (!key) return "";
      return candidates.value.find((c) => c.key === key)?.description ?? "";
    });
    function onChange(event) {
      const key = event.target.value;
      if (!key) {
        props.eObject.eUnset(props.feature);
      } else {
        const candidate = candidates.value.find((c) => c.key === key);
        if (!candidate) return;
        props.eObject.eSet(props.feature, candidateFromPath(candidate));
      }
      touch();
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$f, [
        label.value ? (openBlock(), createElementBlock(
          "label",
          _hoisted_2$f,
          toDisplayString(label.value),
          1
          /* TEXT */
        )) : createCommentVNode("v-if", true),
        createElementVNode("select", {
          class: "fpp-select",
          value: currentKey.value,
          onChange
        }, [
          _cache[0] || (_cache[0] = createElementVNode(
            "option",
            { value: "" },
            "— kein Feld —",
            -1
            /* CACHED */
          )),
          (openBlock(true), createElementBlock(
            Fragment,
            null,
            renderList(candidates.value, (c) => {
              return openBlock(), createElementBlock("option", {
                key: c.key,
                value: c.key
              }, toDisplayString(c.label) + toDisplayString(c.unit ? ` (${c.unit})` : "") + toDisplayString(c.constant ? " — konstant (Typkennung)" : ""), 9, _hoisted_4$c);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ], 40, _hoisted_3$d),
        currentIsConstant.value ? (openBlock(), createElementBlock("small", _hoisted_5$a, " Dieses Feld ist die Typkennung des Payloads und für jede Instanz gleich — alle Sensoren würden auf einen Provider zusammenfallen und sich gegenseitig überschreiben. ")) : createCommentVNode("v-if", true),
        currentDescription.value ? (openBlock(), createElementBlock(
          "small",
          _hoisted_6$a,
          toDisplayString(currentDescription.value),
          1
          /* TEXT */
        )) : createCommentVNode("v-if", true)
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

const FeaturePathPicker = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["__scopeId", "data-v-88977f91"]]);

const _hoisted_1$e = { class: "enum-chooser" };
const _hoisted_2$e = {
  key: 0,
  class: "enum-label"
};
const _hoisted_3$c = ["name", "value", "checked", "onChange"];
const _sfc_main$f = /* @__PURE__ */ defineComponent({
  __name: "EnumChooser",
  props: {
    eObject: {},
    feature: {},
    eClass: {},
    custom: {}
  },
  setup(__props) {
    const ctx = useWizardContext();
    const { touch } = ctx;
    const props = __props;
    const widgetLabel = computed(
      () => props.custom?.resolvedStyle?.label || props.custom?.rawWidget?.label || ""
    );
    const LABELS = {
      "SensorMappingSetup.nameSource": [
        { value: "FROM_FIELD", label: "Aus einem Feld der Sensordaten" },
        { value: "STATIC", label: "Fester Name für alle Nachrichten" }
      ],
      "SensorMappingSetup.friendlyNameSource": [
        { value: "NONE", label: "Kein Anzeigename" },
        { value: "FROM_FIELD", label: "Aus einem Feld der Sensordaten" },
        { value: "STATIC", label: "Fester Anzeigename" }
      ],
      "TimestampChoice.source": [
        { value: "RECEIVE_TIME", label: "Empfangszeit verwenden" },
        { value: "DEVICE_TIME", label: "Der Zeitpunkt steht in den Sensordaten" }
      ],
      "LocationChoice.mode": [
        { value: "NONE", label: "Keine Standortangabe" },
        { value: "STATIC", label: "Fester Standort (Koordinaten eingeben)" },
        { value: "FROM_DATA", label: "Der Standort steht in den Sensordaten" }
      ]
    };
    const key = computed(
      () => `${props.eObject.eClass().getName()}.${props.feature.getName()}`
    );
    const options = computed(() => LABELS[key.value] ?? []);
    const groupName = computed(() => `enum-${key.value}`);
    const current = computed(() => String(props.eObject.eGet(props.feature) ?? ""));
    function onSelect(value) {
      props.eObject.eSet(props.feature, value);
      touch();
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("fieldset", _hoisted_1$e, [
        widgetLabel.value ? (openBlock(), createElementBlock(
          "legend",
          _hoisted_2$e,
          toDisplayString(widgetLabel.value),
          1
          /* TEXT */
        )) : createCommentVNode("v-if", true),
        (openBlock(true), createElementBlock(
          Fragment,
          null,
          renderList(options.value, (opt) => {
            return openBlock(), createElementBlock("label", {
              key: opt.value,
              class: "enum-option"
            }, [
              createElementVNode("input", {
                type: "radio",
                name: groupName.value,
                value: opt.value,
                checked: current.value === opt.value,
                onChange: ($event) => onSelect(opt.value)
              }, null, 40, _hoisted_3$c),
              createElementVNode(
                "span",
                null,
                toDisplayString(opt.label),
                1
                /* TEXT */
              )
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ]);
    };
  }
});

const EnumChooser = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["__scopeId", "data-v-e8e6c910"]]);

const _hoisted_1$d = { class: "ifw" };
const _hoisted_2$d = ["for"];
const _hoisted_3$b = {
  key: 0,
  class: "required",
  "aria-hidden": "true"
};
const _hoisted_4$b = ["id", "type", "step", "placeholder", "readonly", "value"];
const _sfc_main$e = /* @__PURE__ */ defineComponent({
  __name: "InputFieldWidget",
  props: {
    eObject: {},
    feature: {},
    eClass: {},
    custom: {}
  },
  setup(__props) {
    const ctx = useWizardContext();
    const { touch } = ctx;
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
      return openBlock(), createElementBlock("div", _hoisted_1$d, [
        createElementVNode("label", { for: fieldId.value }, [
          createTextVNode(
            toDisplayString(label.value) + " ",
            1
            /* TEXT */
          ),
          required.value ? (openBlock(), createElementBlock("span", _hoisted_3$b, "*")) : createCommentVNode("v-if", true)
        ], 8, _hoisted_2$d),
        createElementVNode("input", {
          id: fieldId.value,
          type: inputType.value,
          step: inputType.value === "number" ? "any" : void 0,
          placeholder: placeholder.value,
          readonly: readOnly.value,
          value: displayValue.value,
          onInput,
          onChange: onCommit
        }, null, 40, _hoisted_4$b)
      ]);
    };
  }
});

const InputFieldWidget = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["__scopeId", "data-v-6339c967"]]);

function registerWizardWidgets() {
  void MappingwizardPackage.eINSTANCE;
  const featurePathClass = MappingwizardPackage.Literals.FEATURE_PATH;
  componentRegistry.registerForReference(FeaturePathPicker, {
    targetClass: featurePathClass,
    priority: 1e3,
    displayName: "FeaturePathPicker",
    description: "Feld-Auswahl im Sensormodell (SensiNact-Mapping-Assistent)"
  });
  componentRegistry.registerForFeature(
    MappingwizardPackage.Literals.TIMESTAMP_CHOICE,
    "source",
    EnumChooser,
    { priority: 1e3, displayName: "TimestampSourceChooser" }
  );
  componentRegistry.registerForFeature(
    MappingwizardPackage.Literals.LOCATION_CHOICE,
    "mode",
    EnumChooser,
    { priority: 1e3, displayName: "LocationModeChooser" }
  );
  for (const featureName of ["nameSource", "friendlyNameSource"]) {
    componentRegistry.registerForFeature(
      MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP,
      featureName,
      EnumChooser,
      { priority: 1e3, displayName: `Chooser:${featureName}` }
    );
  }
  for (const eClass of [
    MappingwizardPackage.Literals.SENSOR_MAPPING_SETUP,
    MappingwizardPackage.Literals.TIMESTAMP_CHOICE,
    MappingwizardPackage.Literals.LOCATION_CHOICE
  ]) {
    for (const featureName of [
      "mappingId",
      "nameFallback",
      "friendlyName",
      "formatHint",
      "latitude",
      "longitude",
      "elevation"
    ]) {
      if (eClass.getEStructuralFeature(featureName)) {
        componentRegistry.registerForFeature(eClass, featureName, InputFieldWidget, {
          priority: 900,
          displayName: `InputField:${featureName}`
        });
      }
    }
  }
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
function eget$1(obj, featureName) {
  const feature = obj.eClass()?.getEStructuralFeature(featureName);
  return feature ? obj.eGet(feature) : void 0;
}
function egetString$1(obj, featureName) {
  const value = eget$1(obj, featureName);
  return typeof value === "string" ? value : "";
}
function egetBoolean(obj, featureName) {
  const value = eget$1(obj, featureName);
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
  const properties = eget$1(metadata, "properties");
  if (properties) {
    for (const entry of properties) {
      if (egetString$1(entry, "key") !== "nsUri") continue;
      const raw = egetString$1(entry, "value");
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
      const list = eget$1(root, "metadata");
      if (list) {
        for (const entry of list) metadataObjects.push(entry);
      }
    } else if (className === "ObjectMetadata") {
      metadataObjects.push(root);
    }
  }
  return metadataObjects.map((m) => {
    const objectId = egetString$1(m, "objectId");
    const nsUri = schemaNsUriOf(m, objectId);
    return {
      objectId,
      name: egetString$1(m, "objectName") || nsUri,
      nsUri,
      stage: egetString$1(m, "stage"),
      version: egetString$1(m, "version") || void 0
    };
  });
}
function parseObjectList(xmi) {
  const roots = parseXmiObjects(xmi);
  const metadataObjects = [];
  for (const root of roots) {
    const className = root.eClass()?.getName();
    if (className === "ObjectMetadataContainer") {
      const list = eget$1(root, "metadata");
      if (list) {
        for (const entry of list) metadataObjects.push(entry);
      }
    } else if (className === "ObjectMetadata") {
      metadataObjects.push(root);
    }
  }
  return metadataObjects.map((m) => {
    const objectId = egetString$1(m, "objectId");
    return {
      objectId,
      name: egetString$1(m, "objectName") || objectId,
      objectType: egetString$1(m, "objectType") || void 0,
      stage: egetString$1(m, "stage"),
      version: egetString$1(m, "version") || void 0,
      uploadTime: egetString$1(m, "uploadTime") || void 0,
      uploadUser: egetString$1(m, "uploadUser") || void 0
    };
  }).filter((o) => !!o.objectId);
}
function parseScopeNames(xmi) {
  const roots = parseXmiObjects(xmi);
  const names = [];
  for (const root of roots) {
    if (root.eClass()?.getName() === "ScopeListResponse") {
      const scopes = eget$1(root, "scopes");
      if (scopes) {
        for (const scope of scopes) names.push(egetString$1(scope, "name"));
      }
    } else if (root.eClass()?.getName() === "Scope") {
      names.push(egetString$1(root, "name"));
    }
  }
  return names.filter(Boolean);
}
function parseScopeRegistries(xmi) {
  const roots = parseXmiObjects(xmi);
  const scope = roots.find((r) => r.eClass()?.getName() === "Scope");
  if (!scope) return [];
  const registries = eget$1(scope, "registries");
  if (!registries) return [];
  const result = [];
  for (const registry of registries) {
    const stages = [];
    const stageList = eget$1(registry, "stages");
    if (stageList) {
      for (const stage of stageList) {
        stages.push({
          name: egetString$1(stage, "name"),
          writable: egetBoolean(stage, "writable"),
          final: egetBoolean(stage, "final")
        });
      }
    }
    result.push({
      name: egetString$1(registry, "name"),
      description: egetString$1(registry, "description") || void 0,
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
    const name = content.match(/<ecore:EPackage[^>]*?\bname="([^"]+)"/)?.[1];
    const pkg = registerEcoreFromString(
      content,
      name ? `${name}.ecore` : `atlas/${encodeURIComponent(nsUri)}.ecore`
    );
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
  const ownName = packageNameOf(ecoreXml);
  if (!ownName) return false;
  const base = (ref.split("/").pop() ?? ref).replace(/\.ecore$/, "");
  return base === ownName;
}
function packageNameOf(ecoreXml) {
  return ecoreXml.match(/<ecore:EPackage[^>]*?\bname="([^"]+)"/)?.[1];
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
    const pkg = registerEcoreFromString(content, uri, sharedResourceSet);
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

const ECORE_NS_URI = "http://www.eclipse.org/emf/2002/Ecore";
function* referenceTokens(xmi) {
  for (const match of xmi.matchAll(/\s([A-Za-z_][\w.:-]*)="([^"]*)"/g)) {
    const [, name, value] = match;
    if (name.startsWith("xmlns") || name === "xsi:schemaLocation") continue;
    if (!value.includes("#")) continue;
    for (const token of value.split(/\s+/)) {
      if (token.includes("#")) yield token.trim();
    }
  }
}
function splitHref(href) {
  const hash = href.indexOf("#");
  if (hash < 0) return { document: href, fragment: "" };
  return { document: href.slice(0, hash), fragment: href.slice(hash + 1) };
}
function analyzeMappingXmi(xmi) {
  const nsUris = /* @__PURE__ */ new Set();
  const ecoreFiles = /* @__PURE__ */ new Set();
  const xmiFiles = /* @__PURE__ */ new Set();
  for (const token of referenceTokens(xmi)) {
    const { document } = splitHref(token);
    if (!document || document === ECORE_NS_URI) continue;
    if (/^\w+:\/\//.test(document)) {
      nsUris.add(document);
    } else if (document.endsWith(".ecore")) {
      ecoreFiles.add(document);
    } else if (document.endsWith(".xmi")) {
      xmiFiles.add(document);
    }
  }
  const rootMatch = xmi.match(/<(?:\w+:)?(ProviderMapping|MappingProfile|PersistenceRuleRegistry)\b/);
  const midMatch = xmi.match(/<(?:\w+:)?ProviderMapping\b[^>]*?\bmid="([^"]*)"/s);
  return {
    rootType: rootMatch?.[1] ?? "",
    mid: midMatch?.[1] ?? "",
    nsUris: [...nsUris],
    ecoreFiles: [...ecoreFiles],
    xmiFiles: [...xmiFiles]
  };
}
function referencedClassifiers(xmi) {
  const result = {};
  for (const token of referenceTokens(xmi)) {
    const { document, fragment } = splitHref(token);
    if (!document.endsWith(".ecore") || /^\w+:\/\//.test(document)) continue;
    const name = fragment.replace(/^\/\//, "").split("/").filter(Boolean)[0];
    if (!name) continue;
    (result[document] ??= /* @__PURE__ */ new Set()).add(name);
  }
  return Object.fromEntries(Object.entries(result).map(([key, set]) => [key, [...set]]));
}
function candidatePackages(extra = []) {
  const seen = /* @__PURE__ */ new Set();
  const result = [];
  const add = (pkg) => {
    const nsUri = pkg?.getNsURI();
    if (!pkg || !nsUri || nsUri === ECORE_NS_URI || seen.has(nsUri)) return;
    seen.add(nsUri);
    result.push(pkg);
  };
  for (const pkg of extra) add(pkg);
  const registry = EPackageRegistry.INSTANCE;
  if (typeof registry.keys === "function") {
    for (const nsUri of registry.keys()) add(registry.get(nsUri));
  }
  return result;
}
function resolveFragment(pkg, fragment) {
  const parts = fragment.replace(/^\/\//, "").split("/").filter(Boolean);
  if (parts.length === 0) return pkg;
  const classifier = pkg.getEClassifier(parts[0]);
  if (!classifier) return void 0;
  if (parts.length === 1) return classifier;
  const eClass = classifier;
  if (typeof eClass.getEStructuralFeature !== "function") return void 0;
  const feature = eClass.getEStructuralFeature(parts[1]);
  return feature ?? void 0;
}
function stripReferenceTypePrefixes(xmi) {
  return xmi.replace(/\s([A-Za-z_][\w.:-]*)="([^"]*)"/g, (whole, name, value) => {
    if (name.startsWith("xmlns") || name === "xsi:schemaLocation" || !value.includes("#")) {
      return whole;
    }
    const uris = value.trim().split(/\s+/).filter((token) => token.includes("#"));
    const cleaned = uris.join(" ");
    return cleaned === value ? whole : ` ${name}="${cleaned}"`;
  });
}
function rewriteEcoreFileHrefs(xmi, extraPackages = []) {
  const { ecoreFiles } = analyzeMappingXmi(xmi);
  if (ecoreFiles.length === 0) return { xmi, rewritten: {}, unresolved: [] };
  const packages = candidatePackages(extraPackages);
  const rewritten = {};
  const unresolved = [];
  for (const file of ecoreFiles) {
    const fragments = /* @__PURE__ */ new Set();
    for (const token of referenceTokens(xmi)) {
      const { document, fragment } = splitHref(token);
      if (document === file && fragment) fragments.add(fragment);
    }
    const matching = packages.filter(
      (pkg) => [...fragments].every((fragment) => fragment === "/" || !!resolveFragment(pkg, fragment))
    );
    const target = matching[0]?.getNsURI();
    if (!target) {
      unresolved.push(file);
      continue;
    }
    rewritten[file] = target;
  }
  let result = xmi;
  for (const [file, nsUri] of Object.entries(rewritten)) {
    result = result.replaceAll(`${file}#`, `${nsUri}#`);
  }
  return { xmi: result, rewritten, unresolved };
}
function isProxy(obj) {
  const candidate = obj;
  return typeof candidate?.eIsProxy === "function" && candidate.eIsProxy();
}
function proxyFragment(obj) {
  const candidate = obj;
  const href = candidate.eProxyURI?.()?.toString() ?? "";
  const hash = href.indexOf("#");
  return hash < 0 ? "" : href.slice(hash + 1);
}
function eget(obj, featureName) {
  if (isProxy(obj)) return void 0;
  const feature = obj.eClass()?.getEStructuralFeature(featureName);
  return feature ? obj.eGet(feature) : void 0;
}
function egetString(obj, featureName) {
  const value = eget(obj, featureName);
  if (value === null || value === void 0) return "";
  if (typeof value === "string") return value;
  const named = value;
  return typeof named.getName === "function" ? named.getName() : String(value);
}
function egetNumber(obj, featureName) {
  const value = eget(obj, featureName);
  if (value === null || value === void 0 || value === "") return void 0;
  const num = typeof value === "number" ? value : Number(value);
  return Number.isFinite(num) ? num : void 0;
}
function egetList(obj, featureName) {
  const value = eget(obj, featureName);
  if (!value) return [];
  return Array.from(value);
}
function egetFeatures(obj, featureName) {
  return egetList(obj, featureName);
}
function enumName(value) {
  if (value === null || value === void 0) return "";
  if (typeof value === "string") return value;
  const named = value;
  if (typeof named.getName === "function") return named.getName();
  if (typeof named.getLiteral === "function") return named.getLiteral();
  return String(value);
}
function ruleLabel(rule) {
  if (isProxy(rule)) return proxyFragment(rule) || "unbekannt";
  return egetString(rule, "id") || rule.eClass()?.getName() || "unbenannt";
}
function storagePresetOf(rule) {
  const id = isProxy(rule) ? proxyFragment(rule) : egetString(rule, "id");
  if (id === "change-5-percent") return StoragePreset.CHANGED_5_PERCENT;
  if (id === "throttle-10min") return StoragePreset.MAX_ONCE_10MIN;
  const kind = rule.eClass()?.getName();
  if (kind === "PercentageChangeRule" && egetNumber(rule, "percentage") === 5) {
    return StoragePreset.CHANGED_5_PERCENT;
  }
  if (kind === "TimeThrottleChangeRule" && egetNumber(rule, "interval") === 10 && enumName(eget(rule, "intervalUnit")) === "MINUTES") {
    return StoragePreset.MAX_ONCE_10MIN;
  }
  return void 0;
}
function retentionPresetOf(rule) {
  const id = isProxy(rule) ? proxyFragment(rule) : egetString(rule, "id");
  if (id === "keep-90-days") return RetentionPreset.DAYS_90;
  if (id === "keep-1-year") return RetentionPreset.YEAR_1;
  const retention = egetNumber(rule, "retention");
  if (enumName(eget(rule, "retentionUnit")) === "DAYS") {
    if (retention === 90) return RetentionPreset.DAYS_90;
    if (retention === 365) return RetentionPreset.YEAR_1;
  }
  return void 0;
}
function pathFrom(segments, collectionIndex = 0) {
  const usable = segments.filter((s) => typeof s?.getName === "function");
  if (usable.length === 0 || usable.length !== segments.length) return void 0;
  const path = MappingwizardFactory.eINSTANCE.createFeaturePath();
  path.segments.push(...usable);
  path.label = usable.map((s) => s.getName()).join(" → ");
  if (collectionIndex) path.collectionIndex = collectionIndex;
  return path;
}
function sameSegments(a, b) {
  return a.length === b.length && a.every((f, i) => f === b[i]);
}
function restoreSetupFromMappingXmi(xmi, options = {}) {
  const warnings = [];
  const analysis = analyzeMappingXmi(xmi);
  if (analysis.rootType && analysis.rootType !== "ProviderMapping") {
    throw new Error(
      `Das gewählte Objekt ist kein Sensor-Mapping, sondern „${analysis.rootType}".`
    );
  }
  const rewrite = rewriteEcoreFileHrefs(xmi, options.packages ?? []);
  for (const file of rewrite.unresolved) {
    warnings.push(
      `Das Mapping verweist über einen Dateipfad auf „${file}" — dieses Modell ist hier nicht bekannt. Laden Sie es zuerst (Schritt 1), sonst fehlen die betroffenen Felder.`
    );
  }
  const resourceSet = newResourceSet();
  const siblings = options.siblings ?? [];
  for (const sibling of siblings) {
    try {
      const resource2 = resourceSet.createResource(
        URI.createURI(sibling.fileName)
      );
      resource2.loadFromString(sibling.content);
    } catch (error) {
      warnings.push(
        `„${sibling.fileName}" konnte nicht gelesen werden: ${error.message}`
      );
    }
  }
  const resource = resourceSet.createResource(URI.createURI("opened-mapping.xmi"));
  resource.loadFromString(stripReferenceTypePrefixes(rewrite.xmi));
  if (resource.getContents().isEmpty()) {
    const declared = xmi.match(/xmlns:\w+="(https?:[^"]*mapping[^"]*)"/i)?.[1];
    throw new Error(
      declared ? `Das Objekt konnte nicht gelesen werden: Es nutzt das Mapping-Metamodell „${declared}", das der Assistent nicht kennt.` : "Das Objekt konnte nicht als Mapping gelesen werden (unbekanntes Format)."
    );
  }
  const root = resource.getContents().get(0);
  const sensorClasses = egetList(root, "providerClasses");
  const sensorClass = sensorClasses[0];
  const unresolved = !sensorClass || typeof sensorClass.getEPackage !== "function" || sensorClass.eIsProxy?.() === true;
  if (unresolved) {
    throw new Error(
      "Die Sensorklasse des Mappings konnte nicht aufgelöst werden. Vermutlich fehlt das zugehörige Modell — laden Sie es in Schritt 1."
    );
  }
  if (sensorClasses.length > 1) {
    warnings.push(
      `Das Mapping gilt für ${sensorClasses.length} Klassen; der Assistent arbeitet mit „${sensorClass.getName()}". Beim Speichern bleibt nur diese Klasse erhalten.`
    );
  }
  const f = MappingwizardFactory.eINSTANCE;
  const setup = f.createSensorMappingSetup();
  setup.mappingId = egetString(root, "mid") || (sensorClass.getName() ?? "mapping");
  setup.sensorClass = sensorClass;
  const nameMapping = eget(root, "name");
  const namePath = nameMapping ? egetFeatures(nameMapping, "featurePath") : [];
  const staticName = nameMapping ? egetString(nameMapping, "name") : "";
  if (namePath.length) {
    setup.nameSource = NameSource.FROM_FIELD;
    setup.namePath = pathFrom(namePath, nameMapping ? egetNumber(nameMapping, "collectionIndex") ?? 0 : 0);
    setup.nameFallback = staticName;
    if (staticName) {
      warnings.push(
        `Das Mapping enthält neben dem Namensfeld auch den festen Namen „${staticName}". Der Assistent verwendet nur das Feld — beim Speichern entfällt der feste Name.`
      );
    }
  } else {
    setup.nameSource = NameSource.STATIC;
    setup.nameFallback = staticName || (sensorClass.getName() ?? "");
  }
  const ts = f.createTimestampChoice();
  const tsMapping = eget(root, "timestamp");
  const tsStrategy = tsMapping ? enumName(eget(tsMapping, "strategy")) : "";
  const tsPath = tsMapping ? egetFeatures(tsMapping, "featurePath") : [];
  if (tsPath.length) {
    ts.source = TimestampSource.DEVICE_TIME;
    ts.path = pathFrom(tsPath, tsMapping ? egetNumber(tsMapping, "collectionIndex") ?? 0 : 0);
    const hint = tsMapping ? egetString(tsMapping, "hint") : "";
    if (hint) ts.formatHint = hint;
  } else {
    ts.source = TimestampSource.RECEIVE_TIME;
    if (tsStrategy === "FUNCTION") {
      warnings.push(
        "Der Messzeitpunkt wird im Mapping über eine Java-Funktion bestimmt. Der Assistent kennt diese Variante nicht — beim Speichern wird die Empfangszeit verwendet."
      );
    }
  }
  setup.timestamp = ts;
  const admin = eget(root, "admin");
  const friendlyPath = admin ? egetFeatures(admin, "friendlyNameFeature") : [];
  const friendlyStatic = admin ? egetString(admin, "friendlyName") : "";
  if (friendlyPath.length) {
    setup.friendlyNameSource = FriendlyNameSource.FROM_FIELD;
    setup.friendlyNamePath = pathFrom(friendlyPath);
    if (friendlyStatic) setup.friendlyName = friendlyStatic;
  } else if (friendlyStatic) {
    setup.friendlyNameSource = FriendlyNameSource.STATIC;
    setup.friendlyName = friendlyStatic;
  } else {
    setup.friendlyNameSource = FriendlyNameSource.NONE;
  }
  const location = f.createLocationChoice();
  const latitude = admin ? egetNumber(admin, "latitude") : void 0;
  const longitude = admin ? egetNumber(admin, "longitude") : void 0;
  const elevation = admin ? egetNumber(admin, "elevation") : void 0;
  const latRef = admin ? egetFeatures(admin, "latitudeRef") : [];
  const lonRef = admin ? egetFeatures(admin, "longitudeRef") : [];
  const elevRef = admin ? egetFeatures(admin, "elevationRef") : [];
  if (latRef.length || lonRef.length || elevRef.length) {
    location.mode = LocationMode.FROM_DATA;
    if (latRef.length) location.latitudePath = pathFrom(latRef);
    if (lonRef.length) location.longitudePath = pathFrom(lonRef);
    if (elevRef.length) location.elevationPath = pathFrom(elevRef);
  } else if (latitude !== void 0 || longitude !== void 0 || elevation !== void 0) {
    location.mode = LocationMode.STATIC;
    if (latitude !== void 0) location.latitude = latitude;
    if (longitude !== void 0) location.longitude = longitude;
    if (elevation !== void 0) location.elevation = elevation;
  } else {
    location.mode = LocationMode.NONE;
  }
  setup.location = location;
  for (const service of egetList(root, "services")) {
    const serviceNameMapping = eget(service, "name");
    const group = egetString(service, "mid") || (serviceNameMapping ? egetString(serviceNameMapping, "name") : "") || "data";
    if (egetList(service, "temporaryResources").length) {
      warnings.push(
        `Der Service „${group}" enthält temporäre Resources — der Assistent kennt diese nicht, sie gehen beim Speichern verloren.`
      );
    }
    if (eget(service, "referencedResource")) {
      warnings.push(
        `Der Service „${group}" nutzt einen Sammlungs-Selektor (referencedResource) — der Assistent kennt diese Variante nicht, sie geht beim Speichern verloren.`
      );
    }
    for (const resourceMapping of egetList(service, "resources")) {
      const valuePath = egetFeatures(resourceMapping, "valueFeature");
      if (valuePath.length === 0) {
        warnings.push(
          `Die Resource „${egetString(resourceMapping, "mid")}" im Service „${group}" hat kein auflösbares Quellfeld und wird übersprungen.`
        );
        continue;
      }
      const measurementPath = pathFrom(valuePath);
      if (!measurementPath) {
        warnings.push(
          `Das Quellfeld der Resource „${egetString(resourceMapping, "mid")}" im Service „${group}" ist nicht auflösbar (fehlendes Modell) — der Messwert wird übersprungen.`
        );
        continue;
      }
      const measurement = f.createMeasurement();
      measurement.selected = true;
      measurement.valuePath = measurementPath;
      measurement.label = egetString(resourceMapping, "name") || egetString(resourceMapping, "mid");
      measurement.serviceGroup = group;
      const unit = egetString(resourceMapping, "unit");
      if (unit) measurement.unit = unit;
      const unitPath = egetFeatures(resourceMapping, "unitFeature");
      if (unitPath.length) measurement.unitPath = pathFrom(unitPath);
      const eType = eget(resourceMapping, "eType");
      if (eType && typeof eType.getName === "function") {
        measurement.targetType = eType;
      }
      const changeRule = eget(resourceMapping, "changeRule");
      if (changeRule) {
        const preset = storagePresetOf(changeRule);
        if (preset) {
          measurement.storagePreset = preset;
        } else {
          warnings.push(
            `Die Speicher-Regel „${ruleLabel(changeRule)}" (Messwert „${measurement.label}") entspricht keiner Auswahl des Assistenten und geht beim Speichern verloren.`
          );
        }
      }
      const deletionRule = eget(resourceMapping, "deletionRule");
      if (deletionRule) {
        const preset = retentionPresetOf(deletionRule);
        if (preset) {
          measurement.retentionPreset = preset;
        } else {
          warnings.push(
            `Die Aufbewahrungs-Regel „${ruleLabel(deletionRule)}" (Messwert „${measurement.label}") entspricht keiner Auswahl des Assistenten und geht beim Speichern verloren.`
          );
        }
      }
      setup.measurements.push(measurement);
    }
  }
  const existing = setup.measurements.map((m) => m.valuePath.segments);
  for (const candidate of suggestMeasurementPaths(sensorClass)) {
    if (existing.some((segments) => sameSegments(segments, candidate.segments))) continue;
    const measurement = f.createMeasurement();
    measurement.selected = false;
    measurement.valuePath = pathFrom(candidate.segments);
    const last = candidate.segments[candidate.segments.length - 1];
    measurement.label = last.getName() ?? candidate.label;
    if (candidate.unit) measurement.unit = candidate.unit;
    setup.measurements.push(measurement);
  }
  let profile;
  const profileHref = rewrite.xmi.match(/<profile[^>]*href="([^"]+)"/)?.[1] ?? rewrite.xmi.match(/\sprofile="([^"]*#[^"]*)"/)?.[1];
  if (profileHref) {
    const { document, fragment } = splitHref(profileHref.trim().split(/\s+/).pop());
    const profileObject = eget(root, "profile");
    const resolved = profileObject && !isProxy(profileObject) ? profileObject : void 0;
    profile = {
      fileName: document,
      profileId: fragment || (resolved ? egetString(resolved, "profileId") : ""),
      name: resolved ? egetString(resolved, "name") : void 0
    };
  }
  return { setup, profile, warnings };
}

let resolver;
function setMetamodelResolver(service) {
  resolver = service;
}
function getMetamodelResolver() {
  return resolver;
}

function registeredPackage(nsUri) {
  const candidate = EPackageRegistry.INSTANCE.get(nsUri);
  return candidate && typeof candidate.getEClassifiers === "function" ? candidate : void 0;
}
async function openMappingContent(options) {
  const { content, document, source } = options;
  const analysis = analyzeMappingXmi(content);
  if (analysis.rootType && analysis.rootType !== "ProviderMapping") {
    throw new Error(
      `„${document.name || "Das Objekt"}" ist kein Sensor-Mapping, sondern ein ${analysis.rootType}-Objekt.`
    );
  }
  const warnings = [];
  const packages = [...options.packages ?? []];
  const siblings = [...options.siblings ?? []];
  const loadedModels = [];
  const hostResolver = getMetamodelResolver();
  const unknown = analysis.nsUris.filter((ns) => !registeredPackage(ns));
  if (hostResolver && unknown.length > 0) {
    try {
      const found = await hostResolver.resolve(unknown);
      loadedModels.push(...found.resolved.filter((ns) => unknown.includes(ns)));
    } catch (error) {
      warnings.push(`Die Metamodell-Auflösung des Hosts schlug fehl: ${error.message}`);
    }
  }
  for (const nsUri of analysis.nsUris) {
    const registered = registeredPackage(nsUri);
    if (registered) {
      packages.push(registered);
      continue;
    }
    if (!source) {
      warnings.push(
        `Das Mapping bezieht sich auf das Modell „${nsUri}", das hier nicht vorliegt — legen Sie die .ecore-Datei mit ab oder verbinden Sie den Modelatlas.`
      );
      continue;
    }
    try {
      const result = await loadSchemaWithDependencies(source, nsUri);
      packages.push(...result.loadedPackages);
      loadedModels.push(nsUri);
      for (const unresolvedRef of result.unresolved) {
        warnings.push(
          `Das Modell „${unresolvedRef}" ist im Atlas nicht verfügbar — davon abhängige Felder fehlen eventuell.`
        );
      }
    } catch (error) {
      warnings.push(
        `Das Modell „${nsUri}" konnte nicht geladen werden: ${error.message}`
      );
    }
  }
  if (source) {
    const byFile = referencedClassifiers(content);
    for (const file of rewriteEcoreFileHrefs(content, packages).unresolved) {
      for (const classifier of (byFile[file] ?? []).slice(0, 2)) {
        try {
          for (const hit of (await source.searchByClassifier(classifier)).slice(0, 3)) {
            if (registeredPackage(hit.nsUri)) continue;
            const result = await loadSchemaWithDependencies(source, hit.nsUri);
            packages.push(...result.loadedPackages);
            loadedModels.push(hit.nsUri);
          }
        } catch {
        }
      }
    }
  }
  if (source && document.source === "atlas" && document.registry && document.stage) {
    for (const fileName of analysis.xmiFiles) {
      if (siblings.some((s) => s.fileName === fileName)) continue;
      try {
        const siblingContent = await source.getObjectContent(
          document.registry,
          document.stage,
          fileName
        );
        if (siblingContent) siblings.push({ fileName, content: siblingContent });
      } catch {
      }
    }
  }
  const restored = restoreSetupFromMappingXmi(content, { siblings, packages });
  warnings.push(...restored.warnings);
  options.context.applyOpenedMapping({ setup: restored.setup, warnings, profile: restored.profile }, document);
  return { warnings, loadedModels };
}
async function openMappingFromAtlas(options) {
  const { source, registry, stage, object } = options;
  const content = await source.getObjectContent(registry, stage, object.objectId);
  if (!content) {
    throw new Error(`Das Objekt „${object.objectId}" konnte nicht geladen werden.`);
  }
  return openMappingContent({
    context: options.context,
    content,
    source,
    document: {
      source: "atlas",
      name: object.name || object.objectId,
      registry,
      stage,
      objectId: object.objectId
    }
  });
}

function buildArtifacts(ctx) {
  const { allSetups, editing, mappingDocument, providerName } = ctx;
  const all = allSetups();
  if (all.length === 0) {
    throw new Error("Es wurde noch kein Sensormodell geladen.");
  }
  const files = [];
  const warnings = [];
  let profileRef;
  if (all.length > 1) {
    const name = providerName.value.trim() || all[0].mappingId;
    const profile = buildMappingProfileXmi(name, all);
    profileRef = { fileName: profile.profileFileName, profileId: profile.profileId };
    files.push({
      title: "Provider-Profil",
      fileName: profile.profileFileName,
      content: profile.profileXmi,
      kind: "profile",
      primary: true
    });
  }
  for (const setup of all) {
    const mapping = buildProviderMappingXmi(setup, { profile: profileRef });
    warnings.push(...mapping.warnings);
    const single = all.length === 1;
    const openedObjectId = single ? editing.value?.objectId : void 0;
    const openedFile = single && mappingDocument.value.source === "file" ? mappingDocument.value.name : void 0;
    const fileName = openedObjectId ?? openedFile ?? mapping.mappingFileName;
    if (openedObjectId && !fileName.startsWith(slug(setup.mappingId))) {
      warnings.push(
        `Das Mapping wird unter seinem bisherigen Namen „${fileName}" gespeichert (der Bezeichner „${setup.mappingId}" ergäbe „${mapping.mappingFileName}").`
      );
    }
    files.push({
      title: `Mapping ${setup.sensorClass?.getName() ?? slug(setup.mappingId)}`,
      fileName,
      content: mapping.mappingXmi,
      kind: "mapping",
      primary: single
    });
    if (mapping.rulesXmi && mapping.rulesFileName) {
      files.push({
        title: "Speicher-Regeln",
        fileName: mapping.rulesFileName,
        content: mapping.rulesXmi,
        kind: "rules"
      });
    }
  }
  return { files, warnings };
}
function hasArtifacts(ctx) {
  try {
    return buildArtifacts(ctx).files.length > 0;
  } catch {
    return false;
  }
}
function downloadFile(fileName, content) {
  const blob = new Blob([content], { type: "application/xml" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(url);
}
let fileSystem;
function setFileSystem(fs) {
  fileSystem = fs;
}
function writableWorkspace() {
  return fileSystem?.sources.value.find((s) => s.type === "local");
}
function canSaveToWorkspace(ctx) {
  return !!writableWorkspace() && hasArtifacts(ctx);
}
async function saveToWorkspace(files) {
  const fs = fileSystem;
  const source = writableWorkspace();
  if (!fs || !source) {
    throw new Error("Kein beschreibbarer Workspace-Ordner geöffnet.");
  }
  const written = [];
  for (const file of files) {
    let entry = fs.getFileByPath(source.id, file.fileName);
    if (!entry) {
      await fs.createFile(source.id, "", file.fileName);
      entry = fs.getFileByPath(source.id, file.fileName);
    }
    if (!entry) {
      throw new Error(`„${file.fileName}" konnte im Workspace nicht angelegt werden.`);
    }
    await fs.writeTextFile(entry, file.content);
    written.push(file.fileName);
  }
  return written;
}
function canPublish(ctx) {
  return !!atlasSource.value?.canPublish && hasArtifacts(ctx);
}
async function publishToAtlas(registry, stage, files, onProgress) {
  const source = atlasSource.value;
  if (!source) throw new Error("Keine Modelatlas-Verbindung.");
  const rank = (f) => f.kind === "mapping" ? 1 : 0;
  const ordered = [...files].sort((a, b) => rank(a) - rank(b));
  const progress = ordered.map((f) => ({
    fileName: f.fileName,
    state: "pending"
  }));
  onProgress?.([...progress]);
  for (const file of ordered) {
    const entry = progress.find((p) => p.fileName === file.fileName);
    try {
      await source.publishObject(registry, stage, file.fileName, file.content, {
        name: file.title,
        override: true
      });
      entry.state = "ok";
    } catch (e) {
      entry.state = "error";
      entry.message = e instanceof Error ? e.message : String(e);
    }
    onProgress?.([...progress]);
  }
  return progress;
}

let browser;
const tick = ref(0);
const selectedId = ref("");
const stage = ref("release");
function setAtlasBrowser(service) {
  browser = service;
  tick.value++;
  apply();
}
const connections = computed(() => {
  void tick.value;
  return (browser?.connections.value ?? []).filter((c) => c.status === "connected");
});
const selectedConnectionId = computed({
  get: () => selectedId.value,
  set: (value) => {
    selectedId.value = value;
    apply();
  }
});
const selectedStage = computed({
  get: () => stage.value,
  set: (value) => {
    stage.value = value;
    apply();
  }
});
computed(
  () => connections.value.find((c) => c.id === selectedId.value)
);
function apply() {
  const connection = connections.value.find((c) => c.id === selectedId.value);
  const client = connection ? browser?.getClient(connection.id) : void 0;
  atlasSource.value = connection && client ? new AtlasModelSource(client, connection.scopeName, stage.value.trim() || "release") : void 0;
}
watch(
  connections,
  (list) => {
    if (!selectedId.value && list.length) {
      selectedId.value = list[0].id;
      apply();
    } else if (selectedId.value && !list.some((c) => c.id === selectedId.value)) {
      selectedId.value = list[0]?.id ?? "";
      apply();
    }
  },
  { immediate: true }
);
function refreshConnections() {
  tick.value++;
  if (!selectedId.value && connections.value.length) {
    selectedId.value = connections.value[0].id;
  }
  apply();
}

const _hoisted_1$c = ["aria-label"];
const _hoisted_2$c = {
  key: 0,
  class: "subtitle"
};
const _hoisted_3$a = { class: "content" };
const _hoisted_4$a = { key: 1 };
const _sfc_main$d = /* @__PURE__ */ defineComponent({
  __name: "BaseDialog",
  props: {
    open: { type: Boolean },
    title: {},
    subtitle: {},
    icon: {},
    width: { default: "46rem" }
  },
  emits: ["update:open"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    function close() {
      emit("update:open", false);
    }
    function onKeydown(event) {
      if (event.key === "Escape") close();
    }
    watch(
      () => props.open,
      (isOpen) => {
        if (isOpen) window.addEventListener("keydown", onKeydown);
        else window.removeEventListener("keydown", onKeydown);
      },
      { immediate: true }
    );
    onBeforeUnmount(() => window.removeEventListener("keydown", onKeydown));
    return (_ctx, _cache) => {
      return openBlock(), createBlock(Teleport, { to: "body" }, [
        __props.open ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "dialog-backdrop",
          onClick: withModifiers(close, ["self"])
        }, [
          createElementVNode("div", {
            class: "dialog",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": __props.title,
            style: normalizeStyle({ maxWidth: __props.width })
          }, [
            createElementVNode("header", null, [
              createElementVNode("h3", null, [
                __props.icon ? (openBlock(), createElementBlock(
                  "i",
                  {
                    key: 0,
                    class: normalizeClass(__props.icon),
                    "aria-hidden": "true"
                  },
                  null,
                  2
                  /* CLASS */
                )) : createCommentVNode("v-if", true),
                createTextVNode(
                  " " + toDisplayString(__props.title),
                  1
                  /* TEXT */
                )
              ]),
              createElementVNode("button", {
                type: "button",
                class: "close",
                "aria-label": "Schließen",
                onClick: close
              }, [..._cache[0] || (_cache[0] = [
                createElementVNode(
                  "i",
                  {
                    class: "pi pi-times",
                    "aria-hidden": "true"
                  },
                  null,
                  -1
                  /* CACHED */
                )
              ])])
            ]),
            __props.subtitle ? (openBlock(), createElementBlock(
              "p",
              _hoisted_2$c,
              toDisplayString(__props.subtitle),
              1
              /* TEXT */
            )) : createCommentVNode("v-if", true),
            createElementVNode("div", _hoisted_3$a, [
              renderSlot(_ctx.$slots, "default", {}, void 0, true)
            ]),
            _ctx.$slots.footer ? (openBlock(), createElementBlock("footer", _hoisted_4$a, [
              renderSlot(_ctx.$slots, "footer", {}, void 0, true)
            ])) : createCommentVNode("v-if", true)
          ], 12, _hoisted_1$c)
        ])) : createCommentVNode("v-if", true)
      ]);
    };
  }
});

const BaseDialog = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["__scopeId", "data-v-1486ad67"]]);

const _hoisted_1$b = {
  key: 0,
  class: "search"
};
const _hoisted_2$b = {
  key: 1,
  class: "empty"
};
const _hoisted_3$9 = {
  key: 2,
  class: "list"
};
const _hoisted_4$9 = ["onClick"];
const _hoisted_5$9 = { class: "text" };
const _hoisted_6$9 = {
  key: 0,
  class: "tag"
};
const _hoisted_7$8 = {
  key: 1,
  class: "pi pi-check current-mark",
  "aria-hidden": "true"
};
const _sfc_main$c = /* @__PURE__ */ defineComponent({
  __name: "ClassPickerDialog",
  props: {
    open: { type: Boolean },
    candidates: {},
    currentKey: {}
  },
  emits: ["update:open", "select"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const query = ref("");
    const filtered = computed(() => {
      const q = query.value.trim().toLowerCase();
      const list = q ? props.candidates.filter((c) => c.label.toLowerCase().includes(q)) : props.candidates;
      return [...list].sort((a, b) => Number(!!b.isRoot) - Number(!!a.isRoot));
    });
    function pick(candidate) {
      emit("select", candidate);
      emit("update:open", false);
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(BaseDialog, {
        open: __props.open,
        title: "Welche Nachricht sendet Ihr Sensor?",
        subtitle: "Die Klasse, die eine vollständige Nachricht beschreibt — Vorschläge stehen oben.",
        icon: "pi pi-sitemap",
        width: "38rem",
        "onUpdate:open": _cache[1] || (_cache[1] = ($event) => _ctx.$emit("update:open", $event))
      }, {
        default: withCtx(() => [
          __props.candidates.length > 8 ? (openBlock(), createElementBlock("label", _hoisted_1$b, [
            _cache[2] || (_cache[2] = createElementVNode(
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
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => query.value = $event),
                type: "search",
                placeholder: "Klasse suchen …"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vModelText, query.value]
            ])
          ])) : createCommentVNode("v-if", true),
          filtered.value.length === 0 ? (openBlock(), createElementBlock(
            "p",
            _hoisted_2$b,
            "Keine Klasse passt zu „" + toDisplayString(query.value) + "“.",
            1
            /* TEXT */
          )) : (openBlock(), createElementBlock("ul", _hoisted_3$9, [
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(filtered.value, (c) => {
                return openBlock(), createElementBlock("li", {
                  key: c.key
                }, [
                  createElementVNode("button", {
                    type: "button",
                    class: normalizeClass({ current: c.key === __props.currentKey }),
                    onClick: ($event) => pick(c)
                  }, [
                    _cache[3] || (_cache[3] = createElementVNode(
                      "span",
                      { class: "icon" },
                      [
                        createElementVNode("i", {
                          class: "pi pi-sitemap",
                          "aria-hidden": "true"
                        })
                      ],
                      -1
                      /* CACHED */
                    )),
                    createElementVNode("span", _hoisted_5$9, [
                      createElementVNode(
                        "strong",
                        null,
                        toDisplayString(c.eClass.getName()),
                        1
                        /* TEXT */
                      ),
                      createElementVNode("small", null, [
                        createTextVNode(
                          toDisplayString(c.eClass.getEPackage()?.getName()) + " ",
                          1
                          /* TEXT */
                        ),
                        c.measurementCount !== void 0 ? (openBlock(), createElementBlock(
                          Fragment,
                          { key: 0 },
                          [
                            createTextVNode(
                              " · " + toDisplayString(c.measurementCount === 0 ? "keine Messwerte" : `${c.measurementCount} Messwert(e)`),
                              1
                              /* TEXT */
                            )
                          ],
                          64
                          /* STABLE_FRAGMENT */
                        )) : createCommentVNode("v-if", true)
                      ])
                    ]),
                    c.isRoot ? (openBlock(), createElementBlock("span", _hoisted_6$9, "Nachricht")) : createCommentVNode("v-if", true),
                    c.key === __props.currentKey ? (openBlock(), createElementBlock("i", _hoisted_7$8)) : createCommentVNode("v-if", true)
                  ], 10, _hoisted_4$9)
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]))
        ]),
        _: 1
        /* STABLE */
      }, 8, ["open"]);
    };
  }
});

const ClassPickerDialog = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["__scopeId", "data-v-47f295fa"]]);

const _hoisted_1$a = { class: "connection-select" };
const _hoisted_2$a = { key: 0 };
const _hoisted_3$8 = ["value"];
const _hoisted_4$8 = {
  key: 1,
  class: "current"
};
const _hoisted_5$8 = {
  key: 2,
  class: "stage"
};
const _hoisted_6$8 = {
  key: 1,
  class: "muted"
};
const _sfc_main$b = /* @__PURE__ */ defineComponent({
  __name: "AtlasConnectionSelect",
  props: {
    showStage: { type: Boolean, default: true }
  },
  setup(__props) {
    const props = __props;
    const connectionId = selectedConnectionId;
    const stage = selectedStage;
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$a, [
        unref(connections).length ? (openBlock(), createElementBlock(
          Fragment,
          { key: 0 },
          [
            unref(connections).length > 1 ? (openBlock(), createElementBlock("label", _hoisted_2$a, [
              _cache[3] || (_cache[3] = createTextVNode(
                " Verbindung ",
                -1
                /* CACHED */
              )),
              withDirectives(createElementVNode(
                "select",
                {
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(connectionId) ? connectionId.value = $event : null)
                },
                [
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(unref(connections), (c) => {
                      return openBlock(), createElementBlock("option", {
                        key: c.id,
                        value: c.id
                      }, toDisplayString(c.label) + " — Scope „" + toDisplayString(c.scopeName) + "“ ", 9, _hoisted_3$8);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ],
                512
                /* NEED_PATCH */
              ), [
                [vModelSelect, unref(connectionId)]
              ])
            ])) : (openBlock(), createElementBlock("span", _hoisted_4$8, [
              _cache[4] || (_cache[4] = createElementVNode(
                "i",
                {
                  class: "pi pi-cloud",
                  "aria-hidden": "true"
                },
                null,
                -1
                /* CACHED */
              )),
              createTextVNode(
                " " + toDisplayString(unref(connections)[0].label) + " — Scope „" + toDisplayString(unref(connections)[0].scopeName) + "“ ",
                1
                /* TEXT */
              )
            ])),
            props.showStage ? (openBlock(), createElementBlock("label", _hoisted_5$8, [
              _cache[5] || (_cache[5] = createTextVNode(
                " Stage ",
                -1
                /* CACHED */
              )),
              withDirectives(createElementVNode(
                "input",
                {
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(stage) ? stage.value = $event : null),
                  type: "text",
                  placeholder: "release"
                },
                null,
                512
                /* NEED_PATCH */
              ), [
                [vModelText, unref(stage)]
              ])
            ])) : createCommentVNode("v-if", true)
          ],
          64
          /* STABLE_FRAGMENT */
        )) : (openBlock(), createElementBlock("span", _hoisted_6$8, [
          _cache[6] || (_cache[6] = createElementVNode(
            "i",
            {
              class: "pi pi-info-circle",
              "aria-hidden": "true"
            },
            null,
            -1
            /* CACHED */
          )),
          _cache[7] || (_cache[7] = createTextVNode(
            " Keine Modelatlas-Verbindung — im Atlas Browser einrichten. ",
            -1
            /* CACHED */
          )),
          createElementVNode("button", {
            type: "button",
            class: "link",
            onClick: _cache[2] || (_cache[2] = //@ts-ignore
            (...args) => unref(refreshConnections) && unref(refreshConnections)(...args))
          }, "Erneut prüfen")
        ]))
      ]);
    };
  }
});

const AtlasConnectionSelect = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["__scopeId", "data-v-eb2c00b2"]]);

const _hoisted_1$9 = { class: "schema-browser" };
const _hoisted_2$9 = { class: "search" };
const _hoisted_3$7 = {
  key: 0,
  class: "error"
};
const _hoisted_4$7 = {
  key: 1,
  class: "loading"
};
const _hoisted_5$7 = {
  key: 2,
  class: "empty"
};
const _hoisted_6$7 = { class: "result-count" };
const _hoisted_7$7 = { class: "list" };
const _hoisted_8$6 = ["disabled", "onClick"];
const _hoisted_9$5 = { class: "icon" };
const _hoisted_10$5 = { class: "text" };
const PAGE_SIZE$1 = 20;
const _sfc_main$a = /* @__PURE__ */ defineComponent({
  __name: "SchemaBrowser",
  props: {
    source: {}
  },
  emits: ["packages-loaded"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const schemas = ref([]);
    const loading = ref(false);
    const loadingSchema = ref("");
    const error = ref("");
    const query = ref("");
    const visibleCount = ref(PAGE_SIZE$1);
    let searchTimer;
    const filtered = computed(() => {
      const q = query.value.trim().toLowerCase();
      if (!q) return schemas.value;
      return schemas.value.filter(
        (s) => s.name.toLowerCase().includes(q) || s.nsUri.toLowerCase().includes(q)
      );
    });
    const visible = computed(() => filtered.value.slice(0, visibleCount.value));
    watch(filtered, () => {
      visibleCount.value = PAGE_SIZE$1;
    });
    watch(() => props.source, refresh);
    onMounted(refresh);
    async function refresh() {
      loading.value = true;
      error.value = "";
      try {
        schemas.value = query.value.trim().length >= 2 ? await props.source.searchSchemas(query.value.trim()) : await props.source.listSchemas();
      } catch (e) {
        error.value = toMessage(e);
      } finally {
        loading.value = false;
      }
    }
    function onSearch() {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(refresh, 300);
    }
    async function pick(schema) {
      error.value = "";
      if (!schema.nsUri.includes(":")) {
        error.value = `Für „${schema.name}" liefert der Atlas keine nsURI (nur die Objekt-ID ${schema.objectId}) — das Modell lässt sich so nicht laden. Bitte über „Datei / Workspace" laden.`;
        return;
      }
      loadingSchema.value = schema.nsUri;
      try {
        const result = await loadSchemaWithDependencies(props.source, schema.nsUri);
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
      if (e instanceof TypeError) return "Der Atlas-Server ist nicht erreichbar.";
      return e instanceof Error ? e.message : String(e);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$9, [
        createElementVNode("label", _hoisted_2$9, [
          _cache[2] || (_cache[2] = createElementVNode(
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
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => query.value = $event),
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
        error.value ? (openBlock(), createElementBlock("p", _hoisted_3$7, [
          _cache[3] || (_cache[3] = createElementVNode(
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
        loading.value ? (openBlock(), createElementBlock("p", _hoisted_4$7, [..._cache[4] || (_cache[4] = [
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
        ])])) : filtered.value.length === 0 ? (openBlock(), createElementBlock("p", _hoisted_5$7, [
          query.value.trim() ? (openBlock(), createElementBlock(
            Fragment,
            { key: 0 },
            [
              createTextVNode(
                "Kein Modell passt zu „" + toDisplayString(query.value) + "“.",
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
              createTextVNode("Keine Modelle in dieser Stage gefunden.")
            ],
            64
            /* STABLE_FRAGMENT */
          ))
        ])) : (openBlock(), createElementBlock(
          Fragment,
          { key: 3 },
          [
            createElementVNode("p", _hoisted_6$7, [
              createTextVNode(
                toDisplayString(filtered.value.length) + " Modell" + toDisplayString(filtered.value.length === 1 ? "" : "e") + " ",
                1
                /* TEXT */
              ),
              visible.value.length < filtered.value.length ? (openBlock(), createElementBlock(
                Fragment,
                { key: 0 },
                [
                  createTextVNode(
                    " · " + toDisplayString(visible.value.length) + " angezeigt",
                    1
                    /* TEXT */
                  )
                ],
                64
                /* STABLE_FRAGMENT */
              )) : createCommentVNode("v-if", true)
            ]),
            createElementVNode("ul", _hoisted_7$7, [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(visible.value, (s) => {
                  return openBlock(), createElementBlock("li", {
                    key: s.objectId
                  }, [
                    createElementVNode("button", {
                      type: "button",
                      disabled: loadingSchema.value === s.nsUri,
                      onClick: ($event) => pick(s)
                    }, [
                      createElementVNode("span", _hoisted_9$5, [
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
                      createElementVNode("span", _hoisted_10$5, [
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
                      _cache[5] || (_cache[5] = createElementVNode(
                        "i",
                        {
                          class: "pi pi-angle-right chevron",
                          "aria-hidden": "true"
                        },
                        null,
                        -1
                        /* CACHED */
                      ))
                    ], 8, _hoisted_8$6)
                  ]);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ]),
            visible.value.length < filtered.value.length ? (openBlock(), createElementBlock("button", {
              key: 0,
              type: "button",
              class: "btn more",
              onClick: _cache[1] || (_cache[1] = ($event) => visibleCount.value += PAGE_SIZE$1)
            }, [
              _cache[6] || (_cache[6] = createElementVNode(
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
                " Weitere " + toDisplayString(Math.min(PAGE_SIZE$1, filtered.value.length - visible.value.length)) + " anzeigen ",
                1
                /* TEXT */
              )
            ])) : createCommentVNode("v-if", true)
          ],
          64
          /* STABLE_FRAGMENT */
        ))
      ]);
    };
  }
});

const SchemaBrowser = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["__scopeId", "data-v-b404e4de"]]);

const _hoisted_1$8 = { class: "upload-tab" };
const _hoisted_2$8 = {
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
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "UploadSourceTab",
  emits: ["packages-loaded", "mapping-opened"],
  setup(__props, { emit: __emit }) {
    const ctx = useWizardContext();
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
    const workspaceFiles = computed(() => {
      if (!geneFS) return [];
      return flatten(geneFS.files.value ?? []).filter(
        (f) => f.name.endsWith(".ecore") || f.name.endsWith(".xmi")
      );
    });
    async function loadFromWorkspace() {
      if (!geneFS) return;
      error.value = "";
      loadingWorkspace.value = true;
      try {
        const selected = workspaceFiles.value.filter(
          (f) => selectedPaths.value.includes(`${f.sourceId}:${f.path}`)
        );
        const contents = await Promise.all(
          selected.map(async (f) => ({ name: f.name, content: await geneFS.readTextFile(f) }))
        );
        await processContents(contents);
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
        (f) => f.name.endsWith(".ecore") || f.name.endsWith(".xmi")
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
        await processContents(contents);
      } catch (e) {
        error.value = e instanceof Error ? e.message : String(e);
      }
    }
    async function processContents(contents) {
      const ecores = contents.filter((c) => c.name.endsWith(".ecore"));
      const others = contents.filter((c) => !c.name.endsWith(".ecore"));
      const mappings = others.filter((c) => analyzeMappingXmi(c.content).rootType === "ProviderMapping");
      const siblings = others.filter((c) => !mappings.includes(c));
      const packages = ecores.length ? registerEcoreFiles(ecores) : [];
      const missing = findMissingReferences(ecores);
      const warnings = missing.map(
        (ref2) => `Das Modell referenziert „${ref2}" — bitte die Datei mit laden oder den Modelatlas verbinden, sonst fehlen zugehörige Felder.`
      );
      if (mappings.length === 0) {
        if (packages.length === 0) {
          error.value = "Keine verwertbare Datei: erwartet werden ein Sensormodell (.ecore) oder ein Mapping (.xmi).";
          return;
        }
        emit("packages-loaded", packages, warnings);
        return;
      }
      if (mappings.length > 1) {
        warnings.push(
          `Es wurden ${mappings.length} Mappings abgelegt — geöffnet wird „${mappings[0].name}".`
        );
      }
      const result = await openMappingContent({
        context: ctx,
        content: mappings[0].content,
        document: { source: "file", name: mappings[0].name },
        packages,
        siblings: siblings.map((s) => ({ fileName: s.name, content: s.content })),
        // Fehlende Sensormodelle notfalls aus dem verbundenen Atlas nachladen.
        source: atlasSource.value
      });
      emit("mapping-opened", [...warnings, ...result.warnings]);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$8, [
        createCommentVNode(" gene-Betrieb: Modelle und Mappings aus dem Workspace "),
        workspaceFiles.value.length ? (openBlock(), createElementBlock("div", _hoisted_2$8, [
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
              renderList(workspaceFiles.value, (f) => {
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
              "Sensormodell (.ecore) oder Mapping (.xmi) hierher ziehen",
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
              " Ein Mapping-XMI wird zum Bearbeiten geöffnet; .ecore-Dateien legen ein neues Mapping an. Gehören mehrere Dateien zusammen (Basis-Modell, Profil, Speicher-Regeln), legen Sie sie gemeinsam ab. ",
              -1
              /* CACHED */
            )),
            createElementVNode(
              "input",
              {
                type: "file",
                accept: ".ecore,.xmi",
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

const UploadSourceTab = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["__scopeId", "data-v-d35a5112"]]);

const _hoisted_1$7 = { class: "tabs" };
const _hoisted_2$7 = {
  key: 1,
  class: "hint"
};
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "ModelPickerDialog",
  props: {
    open: { type: Boolean }
  },
  emits: ["update:open", "packages-loaded", "mapping-opened"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const tab = ref("atlas");
    function onPackages(packages, warnings) {
      emit("packages-loaded", packages, warnings);
      emit("update:open", false);
    }
    function onMappingOpened(warnings) {
      emit("mapping-opened", warnings);
      emit("update:open", false);
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(BaseDialog, {
        open: __props.open,
        title: "Sensormodell wählen",
        subtitle: "Aus dem Modelatlas oder als Datei — referenzierte Basis-Modelle werden automatisch mitgeladen.",
        icon: "pi pi-box",
        "onUpdate:open": _cache[2] || (_cache[2] = ($event) => _ctx.$emit("update:open", $event))
      }, {
        default: withCtx(() => [
          createElementVNode("nav", _hoisted_1$7, [
            createElementVNode(
              "button",
              {
                type: "button",
                class: normalizeClass({ active: tab.value === "atlas" }),
                onClick: _cache[0] || (_cache[0] = ($event) => tab.value = "atlas")
              },
              [..._cache[3] || (_cache[3] = [
                createElementVNode(
                  "i",
                  {
                    class: "pi pi-cloud",
                    "aria-hidden": "true"
                  },
                  null,
                  -1
                  /* CACHED */
                ),
                createTextVNode(
                  " Modelatlas ",
                  -1
                  /* CACHED */
                )
              ])],
              2
              /* CLASS */
            ),
            createElementVNode(
              "button",
              {
                type: "button",
                class: normalizeClass({ active: tab.value === "file" }),
                onClick: _cache[1] || (_cache[1] = ($event) => tab.value = "file")
              },
              [..._cache[4] || (_cache[4] = [
                createElementVNode(
                  "i",
                  {
                    class: "pi pi-folder-open",
                    "aria-hidden": "true"
                  },
                  null,
                  -1
                  /* CACHED */
                ),
                createTextVNode(
                  " Datei / Workspace ",
                  -1
                  /* CACHED */
                )
              ])],
              2
              /* CLASS */
            )
          ]),
          tab.value === "atlas" ? (openBlock(), createElementBlock(
            Fragment,
            { key: 0 },
            [
              createVNode(AtlasConnectionSelect),
              unref(atlasSource) ? (openBlock(), createBlock(SchemaBrowser, {
                key: 0,
                source: unref(atlasSource),
                onPackagesLoaded: onPackages
              }, null, 8, ["source"])) : (openBlock(), createElementBlock("p", _hoisted_2$7, [..._cache[5] || (_cache[5] = [
                createElementVNode(
                  "i",
                  {
                    class: "pi pi-info-circle",
                    "aria-hidden": "true"
                  },
                  null,
                  -1
                  /* CACHED */
                ),
                createTextVNode(
                  " Keine Modelatlas-Verbindung — wählen Sie eine Verbindung aus oder nutzen Sie „Datei / Workspace“. ",
                  -1
                  /* CACHED */
                )
              ])]))
            ],
            64
            /* STABLE_FRAGMENT */
          )) : (openBlock(), createBlock(UploadSourceTab, {
            key: 1,
            onPackagesLoaded: onPackages,
            onMappingOpened
          }))
        ]),
        _: 1
        /* STABLE */
      }, 8, ["open"]);
    };
  }
});

const ModelPickerDialog = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-9fb48df4"]]);

const _hoisted_1$6 = { class: "step" };
const _hoisted_2$6 = {
  key: 0,
  class: "editbox"
};
const _hoisted_3$5 = { class: "picks" };
const _hoisted_4$5 = {
  key: 1,
  class: "placeholder"
};
const _hoisted_5$5 = { key: 0 };
const _hoisted_6$5 = {
  key: 1,
  class: "placeholder"
};
const _hoisted_7$5 = {
  key: 1,
  class: "warnbox"
};
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "ModelSourceStep",
  setup(__props) {
    const ctx = useWizardContext();
    const { editing, initSetup, restoreWarnings, sensorPackages, setup } = ctx;
    const warnings = ref(restoreWarnings.value);
    const modelDialogOpen = ref(false);
    const pickerVisible = ref(false);
    const modelLabel = computed(() => {
      const pkg = setup.value?.sensorClass?.getEPackage() ?? sensorPackages.value[0];
      return pkg?.getName() ?? "";
    });
    const modelNsUri = computed(() => {
      const pkg = setup.value?.sensorClass?.getEPackage() ?? sensorPackages.value[0];
      return pkg?.getNsURI() ?? "";
    });
    const selectedClassLabel = computed(() => {
      const eClass = setup.value?.sensorClass;
      if (!eClass) return "";
      return `${eClass.getName()} (${eClass.getEPackage()?.getName() ?? "?"})`;
    });
    function onMappingOpened(openWarnings) {
      warnings.value = openWarnings;
    }
    function onPackagesLoaded(packages, newWarnings) {
      sensorPackages.value = packages;
      warnings.value = newWarnings;
      const roots = rootCandidates();
      if (roots.length >= 1) selectClass(roots[0]);
    }
    const currentClassKey = computed(() => {
      const eClass = setup.value?.sensorClass;
      if (!eClass) return "";
      return `${eClass.getEPackage()?.getNsURI()}#${eClass.getName()}`;
    });
    const classCandidates = computed(() => {
      const contained = containedClassNames();
      const candidates = [];
      for (const pkg of sensorPackages.value) {
        for (const classifier of pkg.getEClassifiers()) {
          const eClass = classifier;
          if (typeof eClass.isAbstract !== "function") continue;
          if (eClass.isAbstract() || eClass.isInterface?.()) continue;
          candidates.push({
            key: `${pkg.getNsURI()}#${eClass.getName()}`,
            label: `${eClass.getName()} (${pkg.getName()})`,
            eClass,
            isRoot: !contained.has(eClass.getName() ?? ""),
            // Wie viele Zahlen-/Wahrheitswerte liegen darunter? Eine Klasse ohne
            // solche Felder taugt nicht als Sensor-Nachricht (Schritt 4 bliebe leer).
            measurementCount: suggestMeasurementPaths(eClass).length
          });
        }
      }
      return candidates.sort((a, b) => a.label.localeCompare(b.label));
    });
    function containedClassNames() {
      const names = /* @__PURE__ */ new Set();
      for (const pkg of sensorPackages.value) {
        for (const classifier of pkg.getEClassifiers()) {
          const eClass = classifier;
          if (typeof eClass.getEAllReferences !== "function") continue;
          for (const ref2 of eClass.getEAllReferences()) {
            if (ref2.isContainment()) names.add(ref2.getEReferenceType()?.getName() ?? "");
          }
        }
      }
      return names;
    }
    function rootCandidates() {
      const roots = classCandidates.value.filter((c) => c.isRoot);
      const pool = roots.length ? roots : classCandidates.value;
      const withMeasurements = [...pool].filter((c) => (c.measurementCount ?? 0) > 0).sort((a, b) => (b.measurementCount ?? 0) - (a.measurementCount ?? 0));
      return withMeasurements.length ? withMeasurements : pool;
    }
    function selectClass(candidate) {
      initSetup(candidate.eClass);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$6, [
        _cache[12] || (_cache[12] = createElementVNode(
          "h2",
          null,
          "Sensormodell",
          -1
          /* CACHED */
        )),
        _cache[13] || (_cache[13] = createElementVNode(
          "p",
          { class: "lead" },
          " Welches Modell beschreibt die Daten Ihres Sensors — und welche Nachricht sendet er? ",
          -1
          /* CACHED */
        )),
        unref(editing) ? (openBlock(), createElementBlock("div", _hoisted_2$6, [
          _cache[6] || (_cache[6] = createElementVNode(
            "i",
            {
              class: "pi pi-pencil",
              "aria-hidden": "true"
            },
            null,
            -1
            /* CACHED */
          )),
          createElementVNode("div", null, [
            createElementVNode("p", null, [
              _cache[4] || (_cache[4] = createTextVNode(
                " Sie bearbeiten das Mapping ",
                -1
                /* CACHED */
              )),
              createElementVNode(
                "code",
                null,
                toDisplayString(unref(editing).objectId),
                1
                /* TEXT */
              ),
              createTextVNode(
                " aus „" + toDisplayString(unref(editing).registry) + "/" + toDisplayString(unref(editing).stage) + "“. ",
                1
                /* TEXT */
              )
            ]),
            _cache[5] || (_cache[5] = createElementVNode(
              "p",
              { class: "muted" },
              "Beim Speichern in der Zusammenfassung wird dieses Objekt überschrieben.",
              -1
              /* CACHED */
            ))
          ])
        ])) : createCommentVNode("v-if", true),
        createElementVNode("dl", _hoisted_3$5, [
          _cache[10] || (_cache[10] = createElementVNode(
            "dt",
            null,
            [
              createElementVNode("i", {
                class: "pi pi-box",
                "aria-hidden": "true"
              }),
              createTextVNode(" Sensormodell")
            ],
            -1
            /* CACHED */
          )),
          createElementVNode("dd", null, [
            modelLabel.value ? (openBlock(), createElementBlock(
              Fragment,
              { key: 0 },
              [
                createElementVNode(
                  "strong",
                  null,
                  toDisplayString(modelLabel.value),
                  1
                  /* TEXT */
                ),
                createElementVNode(
                  "small",
                  null,
                  toDisplayString(modelNsUri.value),
                  1
                  /* TEXT */
                )
              ],
              64
              /* STABLE_FRAGMENT */
            )) : (openBlock(), createElementBlock("span", _hoisted_4$5, "Noch kein Modell gewählt")),
            createElementVNode("button", {
              type: "button",
              class: "btn",
              onClick: _cache[0] || (_cache[0] = ($event) => modelDialogOpen.value = true)
            }, [
              _cache[7] || (_cache[7] = createElementVNode(
                "i",
                {
                  class: "pi pi-search",
                  "aria-hidden": "true"
                },
                null,
                -1
                /* CACHED */
              )),
              createTextVNode(
                " " + toDisplayString(modelLabel.value ? "Anderes Modell …" : "Modell wählen …"),
                1
                /* TEXT */
              )
            ])
          ]),
          classCandidates.value.length ? (openBlock(), createElementBlock(
            Fragment,
            { key: 0 },
            [
              _cache[9] || (_cache[9] = createElementVNode(
                "dt",
                null,
                [
                  createElementVNode("i", {
                    class: "pi pi-sitemap",
                    "aria-hidden": "true"
                  }),
                  createTextVNode(" Nachricht")
                ],
                -1
                /* CACHED */
              )),
              createElementVNode("dd", null, [
                selectedClassLabel.value ? (openBlock(), createElementBlock(
                  "strong",
                  _hoisted_5$5,
                  toDisplayString(selectedClassLabel.value),
                  1
                  /* TEXT */
                )) : (openBlock(), createElementBlock("span", _hoisted_6$5, "Noch keine Klasse gewählt")),
                createElementVNode("button", {
                  type: "button",
                  class: "btn",
                  onClick: _cache[1] || (_cache[1] = ($event) => pickerVisible.value = true)
                }, [
                  _cache[8] || (_cache[8] = createElementVNode(
                    "i",
                    {
                      class: "pi pi-search",
                      "aria-hidden": "true"
                    },
                    null,
                    -1
                    /* CACHED */
                  )),
                  createTextVNode(
                    " " + toDisplayString(selectedClassLabel.value ? "Andere Klasse …" : "Klasse wählen …"),
                    1
                    /* TEXT */
                  )
                ])
              ])
            ],
            64
            /* STABLE_FRAGMENT */
          )) : createCommentVNode("v-if", true)
        ]),
        warnings.value.length ? (openBlock(), createElementBlock("div", _hoisted_7$5, [
          _cache[11] || (_cache[11] = createElementVNode(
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
        createVNode(ClassPickerDialog, {
          open: pickerVisible.value,
          "onUpdate:open": _cache[2] || (_cache[2] = ($event) => pickerVisible.value = $event),
          candidates: classCandidates.value,
          "current-key": currentClassKey.value,
          onSelect: selectClass
        }, null, 8, ["open", "candidates", "current-key"]),
        createVNode(ModelPickerDialog, {
          open: modelDialogOpen.value,
          "onUpdate:open": _cache[3] || (_cache[3] = ($event) => modelDialogOpen.value = $event),
          onPackagesLoaded,
          onMappingOpened
        }, null, 8, ["open"])
      ]);
    };
  }
});

const ModelSourceStep = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-772e75b2"]]);

const _hoisted_1$5 = { class: "step" };
const _hoisted_2$5 = { class: "toolbar" };
const _hoisted_3$4 = { class: "counter" };
const _hoisted_4$4 = { class: "table-card" };
const _hoisted_5$4 = { class: "check" };
const _hoisted_6$4 = ["checked", "onChange"];
const _hoisted_7$4 = { class: "path" };
const _hoisted_8$4 = ["value", "onInput"];
const _hoisted_9$4 = { class: "unit" };
const _hoisted_10$4 = ["value", "disabled", "title", "onInput"];
const _hoisted_11$4 = { class: "unit-field" };
const _hoisted_12$3 = ["value", "onChange"];
const _hoisted_13$3 = ["value"];
const _hoisted_14$3 = { class: "group" };
const _hoisted_15$2 = ["value", "title", "onInput"];
const _hoisted_16$2 = ["value", "onChange"];
const _hoisted_17$1 = ["value", "onChange"];
const _hoisted_18$1 = {
  key: 0,
  class: "error"
};
const _hoisted_19 = {
  key: 1,
  class: "error"
};
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "MeasurementsStep",
  setup(__props) {
    const ctx = useWizardContext();
    const { sensorClass, setup, touch, version } = ctx;
    const sensorClassName = computed(() => sensorClass.value?.getName() ?? "dieser Klasse");
    const measurements = computed(() => {
      void version.value;
      return [...setup.value?.measurements ?? []];
    });
    const anySelected = computed(() => measurements.value.some((m) => m.selected));
    const selectedCount = computed(() => measurements.value.filter((m) => m.selected).length);
    const unitCandidates = computed(() => {
      const root = sensorClass.value;
      if (!root) return [];
      return enumerateFeaturePaths(root, { kinds: ["STRING"] }).map((c) => ({
        ...c,
        key: c.segments.map((s) => s.getName()).join("/")
      }));
    });
    function unitPathKey(m) {
      return m.unitPath ? m.unitPath.segments.map((s) => s.getName()).join("/") : "";
    }
    function setUnitPath(m, event) {
      const key = event.target.value;
      if (!key) {
        m.unitPath = void 0;
      } else {
        const candidate = unitCandidates.value.find((c) => c.key === key);
        if (candidate) m.unitPath = candidateFromPath(candidate);
      }
      touch();
    }
    function groupOk(m) {
      void version.value;
      return isValidMid((m.serviceGroup ?? "").trim());
    }
    function setGroup(m, event) {
      m.serviceGroup = str(event);
      touch();
    }
    function str(event) {
      return event.target.value;
    }
    function storage(event) {
      return event.target.value;
    }
    function retention(event) {
      return event.target.value;
    }
    function toggle(m, event) {
      m.selected = event.target.checked;
      touch();
    }
    function setAll(value) {
      for (const m of measurements.value) m.selected = value;
      touch();
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$5, [
        _cache[10] || (_cache[10] = createElementVNode(
          "h2",
          null,
          "Messwerte",
          -1
          /* CACHED */
        )),
        _cache[11] || (_cache[11] = createElementVNode(
          "p",
          { class: "lead" },
          " Diese Felder wurden im Sensormodell gefunden. Wählen Sie aus, welche Werte der Sensor bereitstellen soll, und vergeben Sie Anzeigenamen und Einheiten. ",
          -1
          /* CACHED */
        )),
        createElementVNode("div", _hoisted_2$5, [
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
            toDisplayString(selectedCount.value) + " von " + toDisplayString(measurements.value.length) + " ausgewählt",
            1
            /* TEXT */
          )
        ]),
        _cache[12] || (_cache[12] = createElementVNode(
          "p",
          { class: "unit-hint" },
          [
            createElementVNode("i", {
              class: "pi pi-info-circle",
              "aria-hidden": "true"
            }),
            createElementVNode("span", null, [
              createTextVNode(" Einheiten sind aus dem Sensormodell vorbelegt (Annotation "),
              createElementVNode("code", null, "sensinact.mapping.unit"),
              createTextVNode(") und frei überschreibbar. Steht die Einheit erst in den Messdaten, wählen Sie sie in der Spalte „Einheit aus Feld“. ")
            ])
          ],
          -1
          /* CACHED */
        )),
        _cache[13] || (_cache[13] = createElementVNode(
          "p",
          { class: "unit-hint" },
          [
            createElementVNode("i", {
              class: "pi pi-info-circle",
              "aria-hidden": "true"
            }),
            createElementVNode("span", null, [
              createTextVNode(" Die Gruppe ist die "),
              createElementVNode("code", null, "mid"),
              createTextVNode(" des Services — sie wird unverändert geschrieben. Erlaubt sind Kleinbuchstaben, Ziffern und Bindestriche, also etwa "),
              createElementVNode("code", null, "water-quality"),
              createTextVNode(". ")
            ])
          ],
          -1
          /* CACHED */
        )),
        createElementVNode("div", _hoisted_4$4, [
          createElementVNode("table", null, [
            _cache[7] || (_cache[7] = createElementVNode(
              "thead",
              null,
              [
                createElementVNode("tr", null, [
                  createElementVNode("th", { class: "check" }),
                  createElementVNode("th", null, "Feld im Sensormodell"),
                  createElementVNode("th", null, "Anzeigename"),
                  createElementVNode("th", null, "Einheit"),
                  createElementVNode("th", null, "Einheit aus Feld"),
                  createElementVNode("th", null, "Gruppe (mid)"),
                  createElementVNode("th", null, "Speichern"),
                  createElementVNode("th", null, "Aufbewahren")
                ])
              ],
              -1
              /* CACHED */
            )),
            createElementVNode("tbody", null, [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(measurements.value, (m, i) => {
                  return openBlock(), createElementBlock(
                    "tr",
                    {
                      key: i,
                      class: normalizeClass({ off: !m.selected })
                    },
                    [
                      createElementVNode("td", _hoisted_5$4, [
                        createElementVNode("input", {
                          type: "checkbox",
                          checked: m.selected,
                          onChange: ($event) => toggle(m, $event)
                        }, null, 40, _hoisted_6$4)
                      ]),
                      createElementVNode(
                        "td",
                        _hoisted_7$4,
                        toDisplayString(m.valuePath?.label ?? ""),
                        1
                        /* TEXT */
                      ),
                      createElementVNode("td", null, [
                        createElementVNode("input", {
                          type: "text",
                          value: m.label,
                          onInput: ($event) => m.label = str($event)
                        }, null, 40, _hoisted_8$4)
                      ]),
                      createElementVNode("td", _hoisted_9$4, [
                        createElementVNode("input", {
                          type: "text",
                          value: m.unit,
                          placeholder: "z. B. V",
                          disabled: !!m.unitPath,
                          title: m.unitPath ? "Die Einheit kommt aus einem Feld" : "",
                          onInput: ($event) => m.unit = str($event)
                        }, null, 40, _hoisted_10$4)
                      ]),
                      createElementVNode("td", _hoisted_11$4, [
                        createElementVNode("select", {
                          value: unitPathKey(m),
                          onChange: ($event) => setUnitPath(m, $event)
                        }, [
                          _cache[4] || (_cache[4] = createElementVNode(
                            "option",
                            { value: "" },
                            "— fest —",
                            -1
                            /* CACHED */
                          )),
                          (openBlock(true), createElementBlock(
                            Fragment,
                            null,
                            renderList(unitCandidates.value, (c) => {
                              return openBlock(), createElementBlock("option", {
                                key: c.key,
                                value: c.key
                              }, toDisplayString(c.label), 9, _hoisted_13$3);
                            }),
                            128
                            /* KEYED_FRAGMENT */
                          ))
                        ], 40, _hoisted_12$3)
                      ]),
                      createElementVNode("td", _hoisted_14$3, [
                        createElementVNode("input", {
                          type: "text",
                          value: m.serviceGroup,
                          class: normalizeClass({ invalid: m.selected && !groupOk(m) }),
                          title: m.selected && !groupOk(m) ? "Keine gültige mid: Kleinbuchstaben, Ziffern und Bindestriche, keine Leerzeichen" : "",
                          onInput: ($event) => setGroup(m, $event)
                        }, null, 42, _hoisted_15$2)
                      ]),
                      createElementVNode("td", null, [
                        createElementVNode("select", {
                          value: m.storagePreset,
                          onChange: ($event) => m.storagePreset = storage($event)
                        }, [..._cache[5] || (_cache[5] = [
                          createElementVNode(
                            "option",
                            { value: "EVERY_CHANGE" },
                            "jede Änderung",
                            -1
                            /* CACHED */
                          ),
                          createElementVNode(
                            "option",
                            { value: "CHANGED_5_PERCENT" },
                            "ab 5 % Änderung",
                            -1
                            /* CACHED */
                          ),
                          createElementVNode(
                            "option",
                            { value: "MAX_ONCE_10MIN" },
                            "max. alle 10 min",
                            -1
                            /* CACHED */
                          )
                        ])], 40, _hoisted_16$2)
                      ]),
                      createElementVNode("td", null, [
                        createElementVNode("select", {
                          value: m.retentionPreset,
                          onChange: ($event) => m.retentionPreset = retention($event)
                        }, [..._cache[6] || (_cache[6] = [
                          createElementVNode(
                            "option",
                            { value: "FOREVER" },
                            "unbegrenzt",
                            -1
                            /* CACHED */
                          ),
                          createElementVNode(
                            "option",
                            { value: "DAYS_90" },
                            "90 Tage",
                            -1
                            /* CACHED */
                          ),
                          createElementVNode(
                            "option",
                            { value: "YEAR_1" },
                            "1 Jahr",
                            -1
                            /* CACHED */
                          )
                        ])], 40, _hoisted_17$1)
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
        createCommentVNode(" Klasse ohne Zahlen-/Wahrheitswerte: der Nutzer braucht den Weg zurück,\n         nicht die Aufforderung, etwas auszuwählen, das es nicht gibt. "),
        measurements.value.length === 0 ? (openBlock(), createElementBlock("p", _hoisted_18$1, [
          _cache[8] || (_cache[8] = createElementVNode(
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
            " In „" + toDisplayString(sensorClassName.value) + '" wurden keine Zahlen- oder Wahrheitswerte gefunden, die als Messwert taugen. Wählen Sie in Schritt 1 eine andere Nachricht — der Klassen-Dialog zeigt je Klasse, wie viele Messwerte sie enthält. ',
            1
            /* TEXT */
          )
        ])) : !anySelected.value ? (openBlock(), createElementBlock("p", _hoisted_19, [..._cache[9] || (_cache[9] = [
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
            " Bitte wählen Sie mindestens einen Messwert aus. ",
            -1
            /* CACHED */
          )
        ])])) : createCommentVNode("v-if", true)
      ]);
    };
  }
});

const MeasurementsStep = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-8483bf76"]]);

const _hoisted_1$4 = { class: "step" };
const _hoisted_2$4 = {
  key: 0,
  class: "types-card"
};
const _hoisted_3$3 = { class: "muted" };
const _hoisted_4$3 = {
  key: 1,
  class: "editbox"
};
const _hoisted_5$3 = {
  key: 2,
  class: "editbox"
};
const _hoisted_6$3 = { class: "card" };
const _hoisted_7$3 = { class: "unified-card" };
const _hoisted_8$3 = { class: "unified-row" };
const _hoisted_9$3 = ["placeholder"];
const _hoisted_10$3 = {
  key: 0,
  class: "warnbox"
};
const _hoisted_11$3 = { class: "menu-hint" };
const _hoisted_12$2 = { class: "actions" };
const _hoisted_13$2 = ["onClick"];
const _hoisted_14$2 = { class: "filename" };
const _hoisted_15$1 = {
  key: 0,
  class: "sr-only"
};
const _hoisted_16$1 = {
  key: 5,
  class: "error"
};
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "SummaryStep",
  emits: ["add-type"],
  setup(__props, { emit: __emit }) {
    const ctx = useWizardContext();
    const { allSetups, editing, freezeCurrentSetup, mappingDocument, providerName, setup, uploadDialogOpen } = ctx;
    const emit = __emit;
    const current = computed(() => setup.value);
    const setups = computed(() => allSetups());
    const selectedMeasurements = computed(
      () => setup.value?.measurements.filter((m) => m.selected) ?? []
    );
    const defaultProviderName = computed(
      () => providerName.value || setups.value[0]?.mappingId || "mein-provider"
    );
    const providerNameLocal = computed({
      get: () => providerName.value,
      set: (value) => {
        providerName.value = value;
      }
    });
    function addAnotherType() {
      if (!providerName.value.trim()) {
        providerName.value = defaultProviderName.value;
      }
      freezeCurrentSetup();
      emit("add-type");
    }
    const berechnet = computed(() => {
      try {
        return { wert: buildArtifacts(ctx), fehler: "" };
      } catch (e) {
        return { wert: void 0, fehler: e instanceof Error ? e.message : String(e) };
      }
    });
    const result = computed(() => berechnet.value.wert);
    const error = computed(() => berechnet.value.fehler);
    const publishable = computed(() => canPublish(ctx));
    function openUpload() {
      uploadDialogOpen.value = true;
    }
    function download(fileName, content) {
      downloadFile(fileName, content);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$4, [
        _cache[22] || (_cache[22] = createElementVNode(
          "h2",
          null,
          "Zusammenfassung",
          -1
          /* CACHED */
        )),
        createCommentVNode(" Übersicht aller Nachrichtentypen dieses Providers "),
        setups.value.length > 1 ? (openBlock(), createElementBlock("div", _hoisted_2$4, [
          _cache[1] || (_cache[1] = createElementVNode(
            "h4",
            null,
            [
              createElementVNode("i", {
                class: "pi pi-sitemap",
                "aria-hidden": "true"
              }),
              createTextVNode(" Nachrichtentypen dieses Providers")
            ],
            -1
            /* CACHED */
          )),
          createElementVNode("ul", null, [
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(setups.value, (s, i) => {
                return openBlock(), createElementBlock("li", { key: i }, [
                  createElementVNode(
                    "i",
                    {
                      class: normalizeClass(i === setups.value.length - 1 ? "pi pi-pencil" : "pi pi-check"),
                      "aria-hidden": "true"
                    },
                    null,
                    2
                    /* CLASS */
                  ),
                  createElementVNode(
                    "strong",
                    null,
                    toDisplayString(s.sensorClass?.getName()),
                    1
                    /* TEXT */
                  ),
                  createElementVNode(
                    "span",
                    _hoisted_3$3,
                    " — " + toDisplayString(s.measurements.filter((m) => m.selected).length) + " Messwert(e), Mapping „" + toDisplayString(s.mappingId) + "“ ",
                    1
                    /* TEXT */
                  )
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ])
        ])) : createCommentVNode("v-if", true),
        unref(editing) ? (openBlock(), createElementBlock("div", _hoisted_4$3, [
          _cache[3] || (_cache[3] = createElementVNode(
            "i",
            {
              class: "pi pi-pencil",
              "aria-hidden": "true"
            },
            null,
            -1
            /* CACHED */
          )),
          createElementVNode("span", null, [
            _cache[2] || (_cache[2] = createTextVNode(
              " Geöffnet aus dem Modelatlas: ",
              -1
              /* CACHED */
            )),
            createElementVNode(
              "code",
              null,
              toDisplayString(unref(editing).objectId),
              1
              /* TEXT */
            ),
            createTextVNode(
              " („" + toDisplayString(unref(editing).registry) + "/" + toDisplayString(unref(editing).stage) + "“) ",
              1
              /* TEXT */
            )
          ])
        ])) : unref(mappingDocument).source === "file" ? (openBlock(), createElementBlock("div", _hoisted_5$3, [
          _cache[6] || (_cache[6] = createElementVNode(
            "i",
            {
              class: "pi pi-file-edit",
              "aria-hidden": "true"
            },
            null,
            -1
            /* CACHED */
          )),
          createElementVNode("span", null, [
            _cache[4] || (_cache[4] = createTextVNode(
              " Geöffnet aus der Datei ",
              -1
              /* CACHED */
            )),
            createElementVNode(
              "code",
              null,
              toDisplayString(unref(mappingDocument).name),
              1
              /* TEXT */
            ),
            _cache[5] || (_cache[5] = createTextVNode(
              " — speichern Sie sie erneut herunter oder veröffentlichen Sie sie im Modelatlas. ",
              -1
              /* CACHED */
            ))
          ])
        ])) : createCommentVNode("v-if", true),
        current.value ? (openBlock(), createElementBlock(
          Fragment,
          { key: 3 },
          [
            createElementVNode("div", _hoisted_6$3, [
              createElementVNode("dl", null, [
                _cache[8] || (_cache[8] = createElementVNode(
                  "dt",
                  null,
                  [
                    createElementVNode("i", {
                      class: "pi pi-microchip",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" Sensor")
                  ],
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "dd",
                  null,
                  toDisplayString(current.value.sensorClass?.getName()),
                  1
                  /* TEXT */
                ),
                _cache[9] || (_cache[9] = createElementVNode(
                  "dt",
                  null,
                  [
                    createElementVNode("i", {
                      class: "pi pi-tag",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" Name des Sensors")
                  ],
                  -1
                  /* CACHED */
                )),
                createElementVNode("dd", null, [
                  current.value.nameSource === "STATIC" ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 0 },
                    [
                      createTextVNode(
                        "„" + toDisplayString(current.value.nameFallback) + "“",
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
                        "aus Feld „" + toDisplayString(current.value.namePath?.label ?? "—") + "“",
                        1
                        /* TEXT */
                      )
                    ],
                    64
                    /* STABLE_FRAGMENT */
                  ))
                ]),
                current.value.friendlyNameSource !== "NONE" ? (openBlock(), createElementBlock(
                  Fragment,
                  { key: 0 },
                  [
                    _cache[7] || (_cache[7] = createElementVNode(
                      "dt",
                      null,
                      [
                        createElementVNode("i", {
                          class: "pi pi-id-card",
                          "aria-hidden": "true"
                        }),
                        createTextVNode(" Anzeigename")
                      ],
                      -1
                      /* CACHED */
                    )),
                    createElementVNode("dd", null, [
                      current.value.friendlyNameSource === "STATIC" ? (openBlock(), createElementBlock(
                        Fragment,
                        { key: 0 },
                        [
                          createTextVNode(
                            "„" + toDisplayString(current.value.friendlyName) + "“",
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
                            "aus Feld „" + toDisplayString(current.value.friendlyNamePath?.label ?? "—") + "“",
                            1
                            /* TEXT */
                          )
                        ],
                        64
                        /* STABLE_FRAGMENT */
                      ))
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : createCommentVNode("v-if", true),
                _cache[10] || (_cache[10] = createElementVNode(
                  "dt",
                  null,
                  [
                    createElementVNode("i", {
                      class: "pi pi-clock",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" Messzeitpunkt")
                  ],
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "dd",
                  null,
                  toDisplayString(current.value.timestamp?.source === "DEVICE_TIME" ? `aus Feld „${current.value.timestamp?.path?.label ?? "—"}“` : "Empfangszeit"),
                  1
                  /* TEXT */
                ),
                _cache[11] || (_cache[11] = createElementVNode(
                  "dt",
                  null,
                  [
                    createElementVNode("i", {
                      class: "pi pi-chart-line",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" Messwerte")
                  ],
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "dd",
                  null,
                  toDisplayString(selectedMeasurements.value.map((m) => m.label || m.valuePath?.label).join(", ")),
                  1
                  /* TEXT */
                )
              ])
            ]),
            createCommentVNode(" Gemeinsamer Provider: weiteren Nachrichtentyp aufnehmen "),
            createElementVNode("div", _hoisted_7$3, [
              _cache[14] || (_cache[14] = createElementVNode(
                "h4",
                null,
                [
                  createElementVNode("i", {
                    class: "pi pi-plus-circle",
                    "aria-hidden": "true"
                  }),
                  createTextVNode(" Liefert dieser Provider Daten aus mehreren Nachrichtentypen?")
                ],
                -1
                /* CACHED */
              )),
              _cache[15] || (_cache[15] = createElementVNode(
                "p",
                { class: "muted" },
                " Fügen Sie weitere Nachrichtentypen hinzu (auch aus anderen Modellen) — alle speisen denselben digitalen Zwilling. ",
                -1
                /* CACHED */
              )),
              createElementVNode("div", _hoisted_8$3, [
                createElementVNode("label", null, [
                  _cache[12] || (_cache[12] = createTextVNode(
                    " Name des gemeinsamen Providers ",
                    -1
                    /* CACHED */
                  )),
                  withDirectives(createElementVNode("input", {
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => providerNameLocal.value = $event),
                    type: "text",
                    placeholder: defaultProviderName.value
                  }, null, 8, _hoisted_9$3), [
                    [vModelText, providerNameLocal.value]
                  ])
                ]),
                createElementVNode("button", {
                  type: "button",
                  class: "btn",
                  onClick: addAnotherType
                }, [..._cache[13] || (_cache[13] = [
                  createElementVNode(
                    "i",
                    {
                      class: "pi pi-plus",
                      "aria-hidden": "true"
                    },
                    null,
                    -1
                    /* CACHED */
                  ),
                  createTextVNode(
                    " Weiteren Nachrichtentyp hinzufügen ",
                    -1
                    /* CACHED */
                  )
                ])])
              ])
            ])
          ],
          64
          /* STABLE_FRAGMENT */
        )) : createCommentVNode("v-if", true),
        result.value ? (openBlock(), createElementBlock(
          Fragment,
          { key: 4 },
          [
            result.value.warnings.length ? (openBlock(), createElementBlock("div", _hoisted_10$3, [
              _cache[16] || (_cache[16] = createElementVNode(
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
            createElementVNode("p", _hoisted_11$3, [
              _cache[18] || (_cache[18] = createElementVNode(
                "i",
                {
                  class: "pi pi-info-circle",
                  "aria-hidden": "true"
                },
                null,
                -1
                /* CACHED */
              )),
              createElementVNode("span", null, [
                _cache[17] || (_cache[17] = createTextVNode(
                  ' Speichern und Veröffentlichen liegen in der Werkzeugleiste oben („Speichern", „In den Modelatlas") — ',
                  -1
                  /* CACHED */
                )),
                publishable.value ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  type: "button",
                  class: "link",
                  onClick: openUpload
                }, " jetzt in den Modelatlas hochladen ")) : (openBlock(), createElementBlock(
                  Fragment,
                  { key: 1 },
                  [
                    createTextVNode("oder hier als Datei herunterladen.")
                  ],
                  64
                  /* STABLE_FRAGMENT */
                ))
              ])
            ]),
            createElementVNode("div", _hoisted_12$2, [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(result.value.files, (file) => {
                  return openBlock(), createElementBlock("button", {
                    key: file.fileName,
                    type: "button",
                    class: normalizeClass(["btn", { primary: file.primary }]),
                    onClick: ($event) => download(file.fileName, file.content)
                  }, [
                    _cache[19] || (_cache[19] = createElementVNode(
                      "i",
                      {
                        class: "pi pi-download",
                        "aria-hidden": "true"
                      },
                      null,
                      -1
                      /* CACHED */
                    )),
                    createTextVNode(
                      " " + toDisplayString(file.title) + " ",
                      1
                      /* TEXT */
                    ),
                    createElementVNode(
                      "span",
                      _hoisted_14$2,
                      toDisplayString(file.fileName),
                      1
                      /* TEXT */
                    ),
                    unref(mappingDocument).source === "file" && file.kind === "mapping" ? (openBlock(), createElementBlock("span", _hoisted_15$1, " erneut speichern ")) : createCommentVNode("v-if", true)
                  ], 10, _hoisted_13$2);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ]),
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(result.value.files, (file) => {
                return openBlock(), createElementBlock("details", {
                  key: "preview-" + file.fileName,
                  class: "preview"
                }, [
                  createElementVNode("summary", null, [
                    _cache[20] || (_cache[20] = createElementVNode(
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
                      " " + toDisplayString(file.fileName) + " ansehen",
                      1
                      /* TEXT */
                    )
                  ]),
                  createElementVNode(
                    "pre",
                    null,
                    toDisplayString(file.content),
                    1
                    /* TEXT */
                  )
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ],
          64
          /* STABLE_FRAGMENT */
        )) : error.value ? (openBlock(), createElementBlock("p", _hoisted_16$1, [
          _cache[21] || (_cache[21] = createElementVNode(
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

const SummaryStep = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-1a0e9683"]]);

const identificationXmi = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<uimodel:UIModel\n    xmlns:xmi=\"http://www.omg.org/XMI\"\n    xmi:version=\"2.0\"\n    xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:uimodel=\"http://uimodel/1.0\"\n    name=\"IdentificationStep\">\n\n  <components xsi:type=\"uimodel:FormView\" name=\"IdentificationForm\">\n    <targetClasses href=\"http://fennec/sensinact/mapping-wizard/1.0#//SensorMappingSetup\"/>\n\n    <fields xsi:type=\"uimodel:InputWidget\"\n        name=\"mappingId\"\n        feature=\"http://fennec/sensinact/mapping-wizard/1.0#//SensorMappingSetup/mappingId\"\n        label=\"Technischer Name des Mappings\"\n        placeholder=\"z. B. em310udl-fuellstand\"\n        required=\"true\">\n      <validations language=\"JS\"\n          body=\"self.mappingId != null &amp;&amp; self.mappingId.length > 0\"\n          defaultMessage=\"Bitte geben Sie einen technischen Namen an.\"\n          severity=\"ERROR\"/>\n    </fields>\n\n    <!-- Name des Sensors: entweder aus einem Feld ODER fester Text -->\n    <fields xsi:type=\"uimodel:SelectWidget\"\n        name=\"nameSource\"\n        feature=\"http://fennec/sensinact/mapping-wizard/1.0#//SensorMappingSetup/nameSource\"\n        label=\"Woher kommt der Name des Sensors?\"/>\n\n    <fields xsi:type=\"uimodel:InputWidget\"\n        name=\"namePath\"\n        feature=\"http://fennec/sensinact/mapping-wizard/1.0#//SensorMappingSetup/namePath\"\n        label=\"Feld mit dem Namen des Sensors\">\n      <visibilityCondition language=\"JS\" body=\"self.nameSource !== 'STATIC'\"/>\n    </fields>\n\n    <fields xsi:type=\"uimodel:InputWidget\"\n        name=\"nameFallback\"\n        feature=\"http://fennec/sensinact/mapping-wizard/1.0#//SensorMappingSetup/nameFallback\"\n        label=\"Fester Name des Sensors\"\n        placeholder=\"z. B. Füllstandssensor Halle 3\">\n      <visibilityCondition language=\"JS\" body=\"self.nameSource === 'STATIC'\"/>\n    </fields>\n\n    <!-- Anzeigename (optional): keiner, aus einem Feld oder fester Text -->\n    <fields xsi:type=\"uimodel:SelectWidget\"\n        name=\"friendlyNameSource\"\n        feature=\"http://fennec/sensinact/mapping-wizard/1.0#//SensorMappingSetup/friendlyNameSource\"\n        label=\"Anzeigename im Zwilling (optional)\"/>\n\n    <fields xsi:type=\"uimodel:InputWidget\"\n        name=\"friendlyNamePath\"\n        feature=\"http://fennec/sensinact/mapping-wizard/1.0#//SensorMappingSetup/friendlyNamePath\"\n        label=\"Feld mit dem Anzeigenamen\">\n      <visibilityCondition language=\"JS\" body=\"self.friendlyNameSource === 'FROM_FIELD'\"/>\n    </fields>\n\n    <fields xsi:type=\"uimodel:InputWidget\"\n        name=\"friendlyName\"\n        feature=\"http://fennec/sensinact/mapping-wizard/1.0#//SensorMappingSetup/friendlyName\"\n        label=\"Fester Anzeigename\"\n        placeholder=\"z. B. Halle 3 – Nordseite\">\n      <visibilityCondition language=\"JS\" body=\"self.friendlyNameSource === 'STATIC'\"/>\n    </fields>\n  </components>\n</uimodel:UIModel>\n";

const timestampXmi = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<uimodel:UIModel\n    xmlns:xmi=\"http://www.omg.org/XMI\"\n    xmi:version=\"2.0\"\n    xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:uimodel=\"http://uimodel/1.0\"\n    name=\"TimestampStep\">\n\n  <components xsi:type=\"uimodel:FormView\" name=\"TimestampForm\">\n    <targetClasses href=\"http://fennec/sensinact/mapping-wizard/1.0#//TimestampChoice\"/>\n\n    <fields xsi:type=\"uimodel:SelectWidget\"\n        name=\"source\"\n        feature=\"http://fennec/sensinact/mapping-wizard/1.0#//TimestampChoice/source\"\n        label=\"Woher kommt der Messzeitpunkt?\"/>\n\n    <fields xsi:type=\"uimodel:InputWidget\"\n        name=\"path\"\n        feature=\"http://fennec/sensinact/mapping-wizard/1.0#//TimestampChoice/path\"\n        label=\"Feld mit dem Messzeitpunkt\">\n      <visibilityCondition language=\"JS\" body=\"self.source === 'DEVICE_TIME'\"/>\n    </fields>\n\n    <fields xsi:type=\"uimodel:InputWidget\"\n        name=\"formatHint\"\n        feature=\"http://fennec/sensinact/mapping-wizard/1.0#//TimestampChoice/formatHint\"\n        label=\"Formatmuster (nur bei Text-Zeitstempeln)\"\n        placeholder=\"z. B. yyyy-MM-dd'T'HH:mm:ssX\">\n      <visibilityCondition language=\"JS\" body=\"self.source === 'DEVICE_TIME'\"/>\n    </fields>\n  </components>\n</uimodel:UIModel>\n";

const locationXmi = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<uimodel:UIModel\n    xmlns:xmi=\"http://www.omg.org/XMI\"\n    xmi:version=\"2.0\"\n    xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:uimodel=\"http://uimodel/1.0\"\n    name=\"LocationStep\">\n\n  <components xsi:type=\"uimodel:FormView\" name=\"LocationForm\">\n    <targetClasses href=\"http://fennec/sensinact/mapping-wizard/1.0#//LocationChoice\"/>\n\n    <fields xsi:type=\"uimodel:SelectWidget\"\n        name=\"mode\"\n        feature=\"http://fennec/sensinact/mapping-wizard/1.0#//LocationChoice/mode\"\n        label=\"Wo befindet sich der Sensor?\"/>\n\n    <fields xsi:type=\"uimodel:NumberWidget\"\n        name=\"latitude\"\n        feature=\"http://fennec/sensinact/mapping-wizard/1.0#//LocationChoice/latitude\"\n        label=\"Breitengrad\" step=\"0.000001\">\n      <visibilityCondition language=\"JS\" body=\"self.mode === 'STATIC'\"/>\n    </fields>\n    <fields xsi:type=\"uimodel:NumberWidget\"\n        name=\"longitude\"\n        feature=\"http://fennec/sensinact/mapping-wizard/1.0#//LocationChoice/longitude\"\n        label=\"Längengrad\" step=\"0.000001\">\n      <visibilityCondition language=\"JS\" body=\"self.mode === 'STATIC'\"/>\n    </fields>\n    <fields xsi:type=\"uimodel:NumberWidget\"\n        name=\"elevation\"\n        feature=\"http://fennec/sensinact/mapping-wizard/1.0#//LocationChoice/elevation\"\n        label=\"Höhe (m, optional)\">\n      <visibilityCondition language=\"JS\" body=\"self.mode === 'STATIC'\"/>\n    </fields>\n\n    <fields xsi:type=\"uimodel:InputWidget\"\n        name=\"latitudePath\"\n        feature=\"http://fennec/sensinact/mapping-wizard/1.0#//LocationChoice/latitudePath\"\n        label=\"Feld mit dem Breitengrad\">\n      <visibilityCondition language=\"JS\" body=\"self.mode === 'FROM_DATA'\"/>\n    </fields>\n    <fields xsi:type=\"uimodel:InputWidget\"\n        name=\"longitudePath\"\n        feature=\"http://fennec/sensinact/mapping-wizard/1.0#//LocationChoice/longitudePath\"\n        label=\"Feld mit dem Längengrad\">\n      <visibilityCondition language=\"JS\" body=\"self.mode === 'FROM_DATA'\"/>\n    </fields>\n    <fields xsi:type=\"uimodel:InputWidget\"\n        name=\"elevationPath\"\n        feature=\"http://fennec/sensinact/mapping-wizard/1.0#//LocationChoice/elevationPath\"\n        label=\"Feld mit der Höhe (optional)\">\n      <visibilityCondition language=\"JS\" body=\"self.mode === 'FROM_DATA'\"/>\n    </fields>\n  </components>\n</uimodel:UIModel>\n";

async function loadWizardUiModels() {
  const rs = newResourceSet();
  const load = (name, content) => {
    const resource = rs.createResource(URI.createURI(name));
    resource.loadFromString(content);
    if (resource.getContents().isEmpty()) {
      throw new Error(`UIModel ${name} konnte nicht geladen werden`);
    }
    return resource.getContents().get(0);
  };
  return {
    identification: load("step-identification.xmi", identificationXmi),
    timestamp: load("step-timestamp.xmi", timestampXmi),
    location: load("step-location.xmi", locationXmi)
  };
}

const _hoisted_1$3 = { class: "mapping-browser" };
const _hoisted_2$3 = { class: "target-row" };
const _hoisted_3$2 = ["value"];
const _hoisted_4$2 = ["value"];
const _hoisted_5$2 = ["disabled"];
const _hoisted_6$2 = {
  key: 0,
  class: "error"
};
const _hoisted_7$2 = {
  key: 1,
  class: "search"
};
const _hoisted_8$2 = {
  key: 2,
  class: "loading"
};
const _hoisted_9$2 = {
  key: 3,
  class: "empty"
};
const _hoisted_10$2 = { class: "result-count" };
const _hoisted_11$2 = { class: "object-list" };
const _hoisted_12$1 = ["disabled", "onClick"];
const _hoisted_13$1 = { class: "object-icon" };
const _hoisted_14$1 = { class: "object-text" };
const PAGE_SIZE = 20;
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "MappingBrowser",
  props: {
    source: {}
  },
  emits: ["opened"],
  setup(__props, { emit: __emit }) {
    const ctx = useWizardContext();
    const props = __props;
    const emit = __emit;
    const registries = ref([]);
    const registry = ref("");
    const stage = ref("");
    const objects = ref([]);
    const loading = ref(false);
    const opening = ref("");
    const error = ref("");
    const query = ref("");
    const visibleCount = ref(PAGE_SIZE);
    const stages = computed(
      () => registries.value.find((r) => r.name === registry.value)?.stages ?? []
    );
    const filtered = computed(() => {
      const q = query.value.trim().toLowerCase();
      if (!q) return objects.value;
      return objects.value.filter(
        (o) => o.name.toLowerCase().includes(q) || o.objectId.toLowerCase().includes(q)
      );
    });
    const visible = computed(() => filtered.value.slice(0, visibleCount.value));
    watch(filtered, () => {
      visibleCount.value = PAGE_SIZE;
    });
    function iconFor(object) {
      if (object.objectType === "MappingProfile") return "pi pi-sitemap";
      if (object.objectType === "PersistenceRuleRegistry") return "pi pi-database";
      return "pi pi-file-edit";
    }
    onMounted(load);
    watch(() => props.source, load);
    async function load() {
      error.value = "";
      try {
        registries.value = await props.source.listRegistries();
        const preferred = registries.value.find((r) => /mapping/i.test(r.name)) ?? registries.value[0];
        registry.value = preferred?.name ?? "";
        stage.value = preferred ? await stageWithObjects(preferred) : "";
        await refresh();
      } catch (e) {
        error.value = toMessage(e);
      }
    }
    async function stageWithObjects(reg) {
      for (const st of reg.stages) {
        try {
          if ((await props.source.listObjects(reg.name, st.name)).length) return st.name;
        } catch {
        }
      }
      return (reg.stages.find((st) => st.writable) ?? reg.stages[0])?.name ?? "";
    }
    watch(registry, async (name) => {
      const reg = registries.value.find((r) => r.name === name);
      stage.value = reg ? await stageWithObjects(reg) : "";
    });
    watch(stage, refresh);
    async function refresh() {
      if (!registry.value || !stage.value) {
        objects.value = [];
        return;
      }
      loading.value = true;
      error.value = "";
      try {
        objects.value = await props.source.listObjects(registry.value, stage.value);
      } catch (e) {
        error.value = toMessage(e);
        objects.value = [];
      } finally {
        loading.value = false;
      }
    }
    async function open(object) {
      error.value = "";
      opening.value = object.objectId;
      try {
        const result = await openMappingFromAtlas({
          context: ctx,
          source: props.source,
          registry: registry.value,
          stage: stage.value,
          object
        });
        emit("opened", result.warnings);
      } catch (e) {
        error.value = toMessage(e);
      } finally {
        opening.value = "";
      }
    }
    function toMessage(e) {
      if (e instanceof TypeError) return "Der Atlas-Server ist nicht erreichbar.";
      return e instanceof Error ? e.message : String(e);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        createElementVNode("div", _hoisted_2$3, [
          createElementVNode("label", null, [
            _cache[4] || (_cache[4] = createTextVNode(
              " Registry ",
              -1
              /* CACHED */
            )),
            withDirectives(createElementVNode(
              "select",
              {
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => registry.value = $event)
              },
              [
                (openBlock(true), createElementBlock(
                  Fragment,
                  null,
                  renderList(registries.value, (r) => {
                    return openBlock(), createElementBlock("option", {
                      key: r.name,
                      value: r.name
                    }, [
                      createTextVNode(
                        toDisplayString(r.name),
                        1
                        /* TEXT */
                      ),
                      r.description ? (openBlock(), createElementBlock(
                        Fragment,
                        { key: 0 },
                        [
                          createTextVNode(
                            " — " + toDisplayString(r.description),
                            1
                            /* TEXT */
                          )
                        ],
                        64
                        /* STABLE_FRAGMENT */
                      )) : createCommentVNode("v-if", true)
                    ], 8, _hoisted_3$2);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ],
              512
              /* NEED_PATCH */
            ), [
              [vModelSelect, registry.value]
            ])
          ]),
          createElementVNode("label", null, [
            _cache[5] || (_cache[5] = createTextVNode(
              " Stage ",
              -1
              /* CACHED */
            )),
            withDirectives(createElementVNode(
              "select",
              {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => stage.value = $event)
              },
              [
                (openBlock(true), createElementBlock(
                  Fragment,
                  null,
                  renderList(stages.value, (st) => {
                    return openBlock(), createElementBlock("option", {
                      key: st.name,
                      value: st.name
                    }, toDisplayString(st.name) + toDisplayString(st.final ? " (final)" : ""), 9, _hoisted_4$2);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ],
              512
              /* NEED_PATCH */
            ), [
              [vModelSelect, stage.value]
            ])
          ]),
          createElementVNode("button", {
            type: "button",
            class: "btn",
            disabled: loading.value,
            onClick: refresh
          }, [
            createElementVNode(
              "i",
              {
                class: normalizeClass(loading.value ? "pi pi-spinner pi-spin" : "pi pi-refresh"),
                "aria-hidden": "true"
              },
              null,
              2
              /* CLASS */
            ),
            _cache[6] || (_cache[6] = createTextVNode(
              " Aktualisieren ",
              -1
              /* CACHED */
            ))
          ], 8, _hoisted_5$2)
        ]),
        error.value ? (openBlock(), createElementBlock("p", _hoisted_6$2, [
          _cache[7] || (_cache[7] = createElementVNode(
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
        objects.value.length > PAGE_SIZE || query.value ? (openBlock(), createElementBlock("label", _hoisted_7$2, [
          _cache[8] || (_cache[8] = createElementVNode(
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
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => query.value = $event),
              type: "search",
              placeholder: "Mapping suchen …"
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vModelText, query.value]
          ])
        ])) : createCommentVNode("v-if", true),
        loading.value ? (openBlock(), createElementBlock("p", _hoisted_8$2, [..._cache[9] || (_cache[9] = [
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
            " Lade Mappings … ",
            -1
            /* CACHED */
          )
        ])])) : filtered.value.length === 0 ? (openBlock(), createElementBlock("p", _hoisted_9$2, [
          query.value.trim() ? (openBlock(), createElementBlock(
            Fragment,
            { key: 0 },
            [
              createTextVNode(
                "Kein Mapping passt zu „" + toDisplayString(query.value) + "“.",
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
                " In „" + toDisplayString(registry.value) + "/" + toDisplayString(stage.value) + "“ liegen noch keine Mappings. ",
                1
                /* TEXT */
              )
            ],
            64
            /* STABLE_FRAGMENT */
          ))
        ])) : (openBlock(), createElementBlock(
          Fragment,
          { key: 4 },
          [
            createElementVNode("p", _hoisted_10$2, [
              createTextVNode(
                toDisplayString(filtered.value.length) + " Objekt" + toDisplayString(filtered.value.length === 1 ? "" : "e") + " ",
                1
                /* TEXT */
              ),
              visible.value.length < filtered.value.length ? (openBlock(), createElementBlock(
                Fragment,
                { key: 0 },
                [
                  createTextVNode(
                    " · " + toDisplayString(visible.value.length) + " angezeigt ",
                    1
                    /* TEXT */
                  )
                ],
                64
                /* STABLE_FRAGMENT */
              )) : createCommentVNode("v-if", true)
            ]),
            createElementVNode("ul", _hoisted_11$2, [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(visible.value, (o) => {
                  return openBlock(), createElementBlock("li", {
                    key: o.objectId
                  }, [
                    createElementVNode("button", {
                      type: "button",
                      disabled: !!opening.value,
                      onClick: ($event) => open(o)
                    }, [
                      createElementVNode("span", _hoisted_13$1, [
                        createElementVNode(
                          "i",
                          {
                            class: normalizeClass(opening.value === o.objectId ? "pi pi-spinner pi-spin" : iconFor(o)),
                            "aria-hidden": "true"
                          },
                          null,
                          2
                          /* CLASS */
                        )
                      ]),
                      createElementVNode("span", _hoisted_14$1, [
                        createElementVNode(
                          "strong",
                          null,
                          toDisplayString(o.name),
                          1
                          /* TEXT */
                        ),
                        createElementVNode("small", null, [
                          createTextVNode(
                            toDisplayString(o.objectId) + " ",
                            1
                            /* TEXT */
                          ),
                          o.version ? (openBlock(), createElementBlock(
                            Fragment,
                            { key: 0 },
                            [
                              createTextVNode(
                                " · v" + toDisplayString(o.version),
                                1
                                /* TEXT */
                              )
                            ],
                            64
                            /* STABLE_FRAGMENT */
                          )) : createCommentVNode("v-if", true),
                          o.uploadTime ? (openBlock(), createElementBlock(
                            Fragment,
                            { key: 1 },
                            [
                              createTextVNode(
                                " · " + toDisplayString(o.uploadTime),
                                1
                                /* TEXT */
                              )
                            ],
                            64
                            /* STABLE_FRAGMENT */
                          )) : createCommentVNode("v-if", true)
                        ])
                      ]),
                      _cache[10] || (_cache[10] = createElementVNode(
                        "i",
                        {
                          class: "pi pi-angle-right chevron",
                          "aria-hidden": "true"
                        },
                        null,
                        -1
                        /* CACHED */
                      ))
                    ], 8, _hoisted_12$1)
                  ]);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ]),
            visible.value.length < filtered.value.length ? (openBlock(), createElementBlock("button", {
              key: 0,
              type: "button",
              class: "btn more",
              onClick: _cache[3] || (_cache[3] = ($event) => visibleCount.value += PAGE_SIZE)
            }, [
              _cache[11] || (_cache[11] = createElementVNode(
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
                " Weitere " + toDisplayString(Math.min(PAGE_SIZE, filtered.value.length - visible.value.length)) + " anzeigen ",
                1
                /* TEXT */
              )
            ])) : createCommentVNode("v-if", true)
          ],
          64
          /* STABLE_FRAGMENT */
        ))
      ]);
    };
  }
});

const MappingBrowser = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-dc5a1618"]]);

const _hoisted_1$2 = { class: "tabs" };
const _hoisted_2$2 = {
  key: 1,
  class: "hint"
};
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "OpenMappingDialog",
  props: {
    open: { type: Boolean }
  },
  emits: ["update:open", "opened", "packages-loaded"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const tab = ref("atlas");
    function onOpened(warnings) {
      emit("opened", warnings);
      emit("update:open", false);
    }
    function onPackagesOnly(packages, warnings) {
      emit("packages-loaded", packages, warnings);
      emit("update:open", false);
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(BaseDialog, {
        open: __props.open,
        title: "Bestehendes Mapping öffnen",
        subtitle: "Zum Bearbeiten und Zurückschreiben — aus einer Registry des Modelatlas oder als Datei.",
        icon: "pi pi-file-edit",
        "onUpdate:open": _cache[2] || (_cache[2] = ($event) => _ctx.$emit("update:open", $event))
      }, {
        default: withCtx(() => [
          createElementVNode("nav", _hoisted_1$2, [
            createElementVNode(
              "button",
              {
                type: "button",
                class: normalizeClass({ active: tab.value === "atlas" }),
                onClick: _cache[0] || (_cache[0] = ($event) => tab.value = "atlas")
              },
              [..._cache[3] || (_cache[3] = [
                createElementVNode(
                  "i",
                  {
                    class: "pi pi-cloud",
                    "aria-hidden": "true"
                  },
                  null,
                  -1
                  /* CACHED */
                ),
                createTextVNode(
                  " Modelatlas ",
                  -1
                  /* CACHED */
                )
              ])],
              2
              /* CLASS */
            ),
            createElementVNode(
              "button",
              {
                type: "button",
                class: normalizeClass({ active: tab.value === "file" }),
                onClick: _cache[1] || (_cache[1] = ($event) => tab.value = "file")
              },
              [..._cache[4] || (_cache[4] = [
                createElementVNode(
                  "i",
                  {
                    class: "pi pi-folder-open",
                    "aria-hidden": "true"
                  },
                  null,
                  -1
                  /* CACHED */
                ),
                createTextVNode(
                  " Datei / Workspace ",
                  -1
                  /* CACHED */
                )
              ])],
              2
              /* CLASS */
            )
          ]),
          tab.value === "atlas" ? (openBlock(), createElementBlock(
            Fragment,
            { key: 0 },
            [
              createVNode(AtlasConnectionSelect, { "show-stage": false }),
              unref(atlasSource) ? (openBlock(), createBlock(MappingBrowser, {
                key: 0,
                source: unref(atlasSource),
                onOpened
              }, null, 8, ["source"])) : (openBlock(), createElementBlock("p", _hoisted_2$2, [..._cache[5] || (_cache[5] = [
                createElementVNode(
                  "i",
                  {
                    class: "pi pi-info-circle",
                    "aria-hidden": "true"
                  },
                  null,
                  -1
                  /* CACHED */
                ),
                createTextVNode(
                  " Keine Modelatlas-Verbindung — wählen Sie eine Verbindung aus oder öffnen Sie eine Datei. ",
                  -1
                  /* CACHED */
                )
              ])]))
            ],
            64
            /* STABLE_FRAGMENT */
          )) : (openBlock(), createBlock(UploadSourceTab, {
            key: 1,
            onMappingOpened: onOpened,
            onPackagesLoaded: onPackagesOnly
          }))
        ]),
        _: 1
        /* STABLE */
      }, 8, ["open"]);
    };
  }
});

const OpenMappingDialog = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-64925ef8"]]);

const _hoisted_1$1 = {
  key: 0,
  class: "error"
};
const _hoisted_2$1 = { class: "target" };
const _hoisted_3$1 = ["value"];
const _hoisted_4$1 = ["value"];
const _hoisted_5$1 = {
  key: 0,
  class: "note"
};
const _hoisted_6$1 = { class: "files" };
const _hoisted_7$1 = { class: "muted" };
const _hoisted_8$1 = {
  key: 0,
  class: "msg"
};
const _hoisted_9$1 = {
  key: 1,
  class: "warn"
};
const _hoisted_10$1 = {
  key: 2,
  class: "note"
};
const _hoisted_11$1 = ["disabled"];
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "UploadDialog",
  props: {
    open: { type: Boolean }
  },
  emits: ["update:open"],
  setup(__props) {
    const ctx = useWizardContext();
    const { editing } = ctx;
    const props = __props;
    const registries = ref([]);
    const registry = ref("");
    const stage = ref("");
    const uploading = ref(false);
    const progress = ref([]);
    const error = ref("");
    const files = ref([]);
    const warnings = ref([]);
    const writableStages = computed(
      () => registries.value.find((r) => r.name === registry.value)?.stages.filter((st) => st.writable) ?? []
    );
    const done = computed(
      () => progress.value.length > 0 && progress.value.every((p) => p.state === "ok")
    );
    function stateOf(fileName) {
      return progress.value.find((p) => p.fileName === fileName)?.state ?? "";
    }
    function messageOf(fileName) {
      return progress.value.find((p) => p.fileName === fileName)?.message;
    }
    function iconOf(fileName) {
      const state = stateOf(fileName);
      if (state === "ok") return "pi pi-check-circle";
      if (state === "error") return "pi pi-times-circle";
      if (state === "pending" && uploading.value) return "pi pi-spinner pi-spin";
      return "pi pi-file";
    }
    watch(
      () => props.open,
      async (isOpen) => {
        if (!isOpen) return;
        error.value = "";
        progress.value = [];
        try {
          const result = buildArtifacts(ctx);
          files.value = result.files;
          warnings.value = result.warnings;
        } catch (e) {
          error.value = e instanceof Error ? e.message : String(e);
          return;
        }
        const source = atlasSource.value;
        if (!source?.canPublish) {
          error.value = "Keine Modelatlas-Verbindung mit Schreibrecht.";
          return;
        }
        try {
          registries.value = await source.listRegistries();
        } catch (e) {
          error.value = e instanceof Error ? e.message : String(e);
          return;
        }
        const origin = editing.value;
        const preferred = registries.value.find((r) => r.name === origin?.registry) ?? registries.value.find((r) => /mapping/i.test(r.name)) ?? registries.value[0];
        registry.value = preferred?.name ?? "";
        const originStage = preferred?.stages.find((st) => st.name === origin?.stage && st.writable);
        const stages = preferred?.stages.filter((st) => st.writable) ?? [];
        stage.value = (originStage ?? stages.find((st) => !st.final) ?? stages[0])?.name ?? "";
      }
    );
    watch(registry, () => {
      if (registry.value === editing.value?.registry) return;
      const stages = writableStages.value;
      stage.value = (stages.find((st) => !st.final) ?? stages[0])?.name ?? "";
    });
    async function upload() {
      uploading.value = true;
      try {
        progress.value = await publishToAtlas(registry.value, stage.value, files.value, (entries) => {
          progress.value = entries;
        });
      } catch (e) {
        error.value = e instanceof Error ? e.message : String(e);
      } finally {
        uploading.value = false;
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createBlock(BaseDialog, {
        open: __props.open,
        title: "In den Modelatlas hochladen",
        subtitle: "Die SensiNact-Runtime lädt Mappings direkt aus dem Atlas — ein Deployen von Dateien entfällt.",
        icon: "pi pi-cloud-upload",
        width: "40rem",
        "onUpdate:open": _cache[3] || (_cache[3] = ($event) => _ctx.$emit("update:open", $event))
      }, {
        footer: withCtx(() => [
          createElementVNode("button", {
            type: "button",
            class: "btn",
            onClick: _cache[2] || (_cache[2] = ($event) => _ctx.$emit("update:open", false))
          }, "Schließen"),
          createElementVNode("button", {
            type: "button",
            class: "btn primary",
            disabled: uploading.value || !registry.value || !stage.value || !!error.value,
            onClick: upload
          }, [
            createElementVNode(
              "i",
              {
                class: normalizeClass(uploading.value ? "pi pi-spinner pi-spin" : "pi pi-cloud-upload"),
                "aria-hidden": "true"
              },
              null,
              2
              /* CLASS */
            ),
            createTextVNode(
              " " + toDisplayString(uploading.value ? "Lade hoch …" : unref(editing) ? "Änderungen speichern" : "Hochladen"),
              1
              /* TEXT */
            )
          ], 8, _hoisted_11$1)
        ]),
        default: withCtx(() => [
          createVNode(AtlasConnectionSelect, { "show-stage": false }),
          error.value ? (openBlock(), createElementBlock("p", _hoisted_1$1, [
            _cache[4] || (_cache[4] = createElementVNode(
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
          !error.value ? (openBlock(), createElementBlock(
            Fragment,
            { key: 1 },
            [
              createElementVNode("div", _hoisted_2$1, [
                createElementVNode("label", null, [
                  _cache[5] || (_cache[5] = createTextVNode(
                    " Registry ",
                    -1
                    /* CACHED */
                  )),
                  withDirectives(createElementVNode(
                    "select",
                    {
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => registry.value = $event)
                    },
                    [
                      (openBlock(true), createElementBlock(
                        Fragment,
                        null,
                        renderList(registries.value, (r) => {
                          return openBlock(), createElementBlock("option", {
                            key: r.name,
                            value: r.name
                          }, [
                            createTextVNode(
                              toDisplayString(r.name),
                              1
                              /* TEXT */
                            ),
                            r.description ? (openBlock(), createElementBlock(
                              Fragment,
                              { key: 0 },
                              [
                                createTextVNode(
                                  " — " + toDisplayString(r.description),
                                  1
                                  /* TEXT */
                                )
                              ],
                              64
                              /* STABLE_FRAGMENT */
                            )) : createCommentVNode("v-if", true)
                          ], 8, _hoisted_3$1);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ],
                    512
                    /* NEED_PATCH */
                  ), [
                    [vModelSelect, registry.value]
                  ])
                ]),
                createElementVNode("label", null, [
                  _cache[6] || (_cache[6] = createTextVNode(
                    " Stage ",
                    -1
                    /* CACHED */
                  )),
                  withDirectives(createElementVNode(
                    "select",
                    {
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => stage.value = $event)
                    },
                    [
                      (openBlock(true), createElementBlock(
                        Fragment,
                        null,
                        renderList(writableStages.value, (st) => {
                          return openBlock(), createElementBlock("option", {
                            key: st.name,
                            value: st.name
                          }, toDisplayString(st.name) + toDisplayString(st.final ? " (final)" : ""), 9, _hoisted_4$1);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ],
                    512
                    /* NEED_PATCH */
                  ), [
                    [vModelSelect, stage.value]
                  ])
                ])
              ]),
              unref(editing) ? (openBlock(), createElementBlock("p", _hoisted_5$1, [
                _cache[9] || (_cache[9] = createElementVNode(
                  "i",
                  {
                    class: "pi pi-info-circle",
                    "aria-hidden": "true"
                  },
                  null,
                  -1
                  /* CACHED */
                )),
                createElementVNode("span", null, [
                  _cache[7] || (_cache[7] = createTextVNode(
                    " Das geöffnete Objekt ",
                    -1
                    /* CACHED */
                  )),
                  createElementVNode(
                    "code",
                    null,
                    toDisplayString(unref(editing).objectId),
                    1
                    /* TEXT */
                  ),
                  _cache[8] || (_cache[8] = createTextVNode(
                    " wird überschrieben. ",
                    -1
                    /* CACHED */
                  ))
                ])
              ])) : createCommentVNode("v-if", true),
              createElementVNode("ul", _hoisted_6$1, [
                (openBlock(true), createElementBlock(
                  Fragment,
                  null,
                  renderList(files.value, (file) => {
                    return openBlock(), createElementBlock(
                      "li",
                      {
                        key: file.fileName,
                        class: normalizeClass(stateOf(file.fileName))
                      },
                      [
                        createElementVNode(
                          "i",
                          {
                            class: normalizeClass(iconOf(file.fileName)),
                            "aria-hidden": "true"
                          },
                          null,
                          2
                          /* CLASS */
                        ),
                        createElementVNode(
                          "code",
                          null,
                          toDisplayString(file.fileName),
                          1
                          /* TEXT */
                        ),
                        createElementVNode(
                          "span",
                          _hoisted_7$1,
                          toDisplayString(file.title),
                          1
                          /* TEXT */
                        ),
                        messageOf(file.fileName) ? (openBlock(), createElementBlock(
                          "small",
                          _hoisted_8$1,
                          toDisplayString(messageOf(file.fileName)),
                          1
                          /* TEXT */
                        )) : createCommentVNode("v-if", true)
                      ],
                      2
                      /* CLASS */
                    );
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ]),
              warnings.value.length ? (openBlock(), createElementBlock("p", _hoisted_9$1, [
                _cache[10] || (_cache[10] = createElementVNode(
                  "i",
                  {
                    class: "pi pi-exclamation-triangle",
                    "aria-hidden": "true"
                  },
                  null,
                  -1
                  /* CACHED */
                )),
                createElementVNode(
                  "span",
                  null,
                  toDisplayString(warnings.value.length) + " Hinweis(e) — siehe Zusammenfassung.",
                  1
                  /* TEXT */
                )
              ])) : createCommentVNode("v-if", true),
              done.value ? (openBlock(), createElementBlock("p", _hoisted_10$1, [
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
                createElementVNode("span", null, [
                  _cache[11] || (_cache[11] = createTextVNode(
                    " Damit die Runtime die Mappings findet, muss eine ",
                    -1
                    /* CACHED */
                  )),
                  _cache[12] || (_cache[12] = createElementVNode(
                    "code",
                    null,
                    "org.eclipse.fennec.event.atlas.mapping.atlas",
                    -1
                    /* CACHED */
                  )),
                  createTextVNode(
                    "-Konfiguration auf diesen Scope und die Registry „" + toDisplayString(registry.value) + "“ zeigen. ",
                    1
                    /* TEXT */
                  )
                ])
              ])) : createCommentVNode("v-if", true)
            ],
            64
            /* STABLE_FRAGMENT */
          )) : createCommentVNode("v-if", true)
        ]),
        _: 1
        /* STABLE */
      }, 8, ["open"]);
    };
  }
});

const UploadDialog = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-3abc953e"]]);

const _hoisted_1 = { class: "wizard" };
const _hoisted_2 = { class: "doc-bar" };
const _hoisted_3 = { key: 0 };
const _hoisted_4 = { key: 1 };
const _hoisted_5 = { class: "steps" };
const _hoisted_6 = ["onClick"];
const _hoisted_7 = { class: "dot" };
const _hoisted_8 = {
  key: 0,
  class: "pi pi-check",
  "aria-hidden": "true"
};
const _hoisted_9 = { class: "step-title" };
const _hoisted_10 = {
  key: 0,
  class: "connector",
  "aria-hidden": "true"
};
const _hoisted_11 = { class: "body" };
const _hoisted_12 = {
  key: 1,
  class: "composed"
};
const _hoisted_13 = {
  key: 2,
  class: "composed"
};
const _hoisted_14 = {
  key: 4,
  class: "composed"
};
const _hoisted_15 = { class: "nav" };
const _hoisted_16 = ["disabled"];
const _hoisted_17 = {
  key: 0,
  class: "hint"
};
const _hoisted_18 = ["disabled"];
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "WizardShell",
  setup(__props) {
    const ctx = useWizardContext();
    const { mappingDocument, openDialogOpen, restoreWarnings, sensorPackages, setup, statusMessage, uploadDialogOpen, version } = ctx;
    const steps = [
      { id: "model", title: "Sensormodell" },
      { id: "identification", title: "Identifikation" },
      { id: "timestamp", title: "Messzeitpunkt" },
      { id: "measurements", title: "Messwerte" },
      { id: "location", title: "Standort" },
      { id: "summary", title: "Zusammenfassung" }
    ];
    const current = ref(0);
    const doc = computed(() => mappingDocument.value);
    const docIcon = computed(
      () => doc.value.source === "atlas" ? "pi pi-cloud" : doc.value.source === "file" ? "pi pi-file-edit" : "pi pi-plus-circle"
    );
    const status = computed(() => statusMessage.value);
    const uploadOpen = uploadDialogOpen;
    const openMappingOpen = openDialogOpen;
    function onDocumentOpened(warnings) {
      restoreWarnings.value = warnings;
      current.value = 0;
    }
    function onPackagesLoaded(packages, warnings) {
      sensorPackages.value = packages;
      restoreWarnings.value = warnings;
      current.value = 0;
    }
    const currentStep = computed(() => steps[current.value]);
    const uiModels = shallowRef(void 0);
    const setupValue = computed(() => setup.value);
    onMounted(async () => {
      uiModels.value = await loadWizardUiModels();
    });
    function isDiscriminatorPath(path) {
      const root = setup.value?.sensorClass;
      if (!root) return false;
      const expected = discriminatorPathOf(root);
      if (!expected) return false;
      return path.segments.map((seg) => seg.getName() ?? "?").join(".") === expected;
    }
    const blockReason = computed(() => {
      const s = setup.value;
      switch (currentStep.value.id) {
        case "model":
          return s ? "" : "Bitte laden Sie zuerst ein Sensormodell.";
        case "identification":
          if (!s?.mappingId?.trim()) return "Bitte vergeben Sie einen technischen Namen.";
          if (s?.nameSource === NameSource.STATIC) {
            if (!s.nameFallback?.trim()) return "Bitte geben Sie einen festen Namen für den Sensor an.";
          } else if (!s?.namePath) {
            return "Bitte wählen Sie das Feld mit dem Namen des Sensors.";
          } else if (isDiscriminatorPath(s.namePath)) {
            return "Das gewählte Namensfeld ist die Typkennung des Payloads und damit für alle Sensoren gleich. Bitte wählen Sie ein Feld, das den einzelnen Sensor identifiziert.";
          }
          if (s?.friendlyNameSource === FriendlyNameSource.FROM_FIELD && !s.friendlyNamePath)
            return "Bitte wählen Sie das Feld mit dem Anzeigenamen.";
          if (s?.friendlyNameSource === FriendlyNameSource.STATIC && !s.friendlyName?.trim())
            return "Bitte geben Sie den festen Anzeigenamen an.";
          return "";
        case "timestamp":
          if (s?.timestamp?.source === TimestampSource.DEVICE_TIME && !s.timestamp.path)
            return "Bitte wählen Sie das Feld mit dem Messzeitpunkt.";
          return "";
        case "measurements": {
          const selected = s?.measurements.filter((m) => m.selected) ?? [];
          if (selected.length === 0) return "Bitte wählen Sie mindestens einen Messwert aus.";
          const badGroup = selected.find((m) => !isValidMid((m.serviceGroup ?? "").trim()));
          if (badGroup)
            return `Die Gruppe „${badGroup.serviceGroup ?? ""}" taugt nicht als mid. Erlaubt sind Kleinbuchstaben, Ziffern und Bindestriche — keine Leerzeichen.`;
          return "";
        }
        default:
          return "";
      }
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createCommentVNode(" Aktuelles Dokument: neues Mapping oder ein geöffnetes (T21/#192) "),
        createElementVNode("header", _hoisted_2, [
          createElementVNode(
            "span",
            {
              class: normalizeClass(["doc", doc.value.source])
            },
            [
              createElementVNode(
                "i",
                {
                  class: normalizeClass(docIcon.value),
                  "aria-hidden": "true"
                },
                null,
                2
                /* CLASS */
              ),
              createElementVNode(
                "strong",
                null,
                toDisplayString(doc.value.source === "new" ? "Neues Mapping" : doc.value.name),
                1
                /* TEXT */
              ),
              doc.value.source === "atlas" ? (openBlock(), createElementBlock(
                "small",
                _hoisted_3,
                "Modelatlas · " + toDisplayString(doc.value.registry) + "/" + toDisplayString(doc.value.stage),
                1
                /* TEXT */
              )) : doc.value.source === "file" ? (openBlock(), createElementBlock("small", _hoisted_4, "Datei")) : createCommentVNode("v-if", true)
            ],
            2
            /* CLASS */
          ),
          status.value ? (openBlock(), createElementBlock(
            "span",
            {
              key: 0,
              class: normalizeClass(["status", status.value.kind])
            },
            [
              createElementVNode(
                "i",
                {
                  class: normalizeClass(status.value.kind === "ok" ? "pi pi-check-circle" : "pi pi-times-circle"),
                  "aria-hidden": "true"
                },
                null,
                2
                /* CLASS */
              ),
              createTextVNode(
                " " + toDisplayString(status.value.text),
                1
                /* TEXT */
              )
            ],
            2
            /* CLASS */
          )) : createCommentVNode("v-if", true)
        ]),
        createElementVNode("ol", _hoisted_5, [
          (openBlock(), createElementBlock(
            Fragment,
            null,
            renderList(steps, (s, i) => {
              return createElementVNode("li", {
                key: s.id,
                class: normalizeClass({ active: i === current.value, done: i < current.value, clickable: i < current.value }),
                onClick: ($event) => i < current.value ? current.value = i : void 0
              }, [
                createElementVNode("span", _hoisted_7, [
                  i < current.value ? (openBlock(), createElementBlock("i", _hoisted_8)) : (openBlock(), createElementBlock(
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
                  _hoisted_9,
                  toDisplayString(s.title),
                  1
                  /* TEXT */
                ),
                i < steps.length - 1 ? (openBlock(), createElementBlock("span", _hoisted_10)) : createCommentVNode("v-if", true)
              ], 10, _hoisted_6);
            }),
            64
            /* STABLE_FRAGMENT */
          ))
        ]),
        createElementVNode("div", _hoisted_11, [
          currentStep.value.id === "model" ? (openBlock(), createBlock(ModelSourceStep, { key: 0 })) : currentStep.value.id === "identification" ? (openBlock(), createElementBlock("section", _hoisted_12, [
            _cache[5] || (_cache[5] = createElementVNode(
              "h2",
              null,
              "Identifikation",
              -1
              /* CACHED */
            )),
            _cache[6] || (_cache[6] = createElementVNode(
              "p",
              { class: "lead" },
              "Wie soll der Sensor benannt werden?",
              -1
              /* CACHED */
            )),
            uiModels.value && setupValue.value ? (openBlock(), createBlock(unref(UIModelComposer), {
              key: `ident-${unref(version)}`,
              "ui-model": uiModels.value.identification,
              model: setupValue.value
            }, null, 8, ["ui-model", "model"])) : createCommentVNode("v-if", true)
          ])) : currentStep.value.id === "timestamp" ? (openBlock(), createElementBlock("section", _hoisted_13, [
            _cache[7] || (_cache[7] = createElementVNode(
              "h2",
              null,
              "Messzeitpunkt",
              -1
              /* CACHED */
            )),
            uiModels.value && setupValue.value?.timestamp ? (openBlock(), createBlock(unref(UIModelComposer), {
              key: `ts-${unref(version)}`,
              "ui-model": uiModels.value.timestamp,
              model: setupValue.value.timestamp
            }, null, 8, ["ui-model", "model"])) : createCommentVNode("v-if", true)
          ])) : currentStep.value.id === "measurements" ? (openBlock(), createBlock(MeasurementsStep, { key: 3 })) : currentStep.value.id === "location" ? (openBlock(), createElementBlock("section", _hoisted_14, [
            _cache[8] || (_cache[8] = createElementVNode(
              "h2",
              null,
              [
                createTextVNode("Standort "),
                createElementVNode("span", { class: "optional" }, "(optional)")
              ],
              -1
              /* CACHED */
            )),
            uiModels.value && setupValue.value?.location ? (openBlock(), createBlock(unref(UIModelComposer), {
              key: `loc-${unref(version)}`,
              "ui-model": uiModels.value.location,
              model: setupValue.value.location
            }, null, 8, ["ui-model", "model"])) : createCommentVNode("v-if", true)
          ])) : currentStep.value.id === "summary" ? (openBlock(), createBlock(SummaryStep, {
            key: 5,
            onAddType: _cache[0] || (_cache[0] = ($event) => current.value = 0)
          })) : createCommentVNode("v-if", true)
        ]),
        createCommentVNode(" Aus der Menü-Toolbar geöffnet "),
        createVNode(OpenMappingDialog, {
          open: unref(openMappingOpen),
          "onUpdate:open": _cache[1] || (_cache[1] = ($event) => isRef(openMappingOpen) ? openMappingOpen.value = $event : null),
          onOpened: onDocumentOpened,
          onPackagesLoaded
        }, null, 8, ["open"]),
        createVNode(UploadDialog, {
          open: unref(uploadOpen),
          "onUpdate:open": _cache[2] || (_cache[2] = ($event) => isRef(uploadOpen) ? uploadOpen.value = $event : null)
        }, null, 8, ["open"]),
        createElementVNode("nav", _hoisted_15, [
          createElementVNode("button", {
            type: "button",
            class: "btn",
            disabled: current.value === 0,
            onClick: _cache[3] || (_cache[3] = ($event) => current.value--)
          }, [..._cache[9] || (_cache[9] = [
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
          ])], 8, _hoisted_16),
          blockReason.value ? (openBlock(), createElementBlock("span", _hoisted_17, [
            _cache[10] || (_cache[10] = createElementVNode(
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
            onClick: _cache[4] || (_cache[4] = ($event) => current.value++)
          }, [..._cache[11] || (_cache[11] = [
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
          ])], 8, _hoisted_18)) : createCommentVNode("v-if", true)
        ])
      ]);
    };
  }
});

const WizardShell = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-acba8c08"]]);

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "WizardTab",
  props: {
    tabId: {}
  },
  setup(__props) {
    const props = __props;
    provideWizardContext(wizardContextFor(props.tabId));
    return (_ctx, _cache) => {
      return openBlock(), createBlock(WizardShell);
    };
  }
});

const PERSPECTIVE_ID = "sensinact-mapping";
const EDITOR_ID = "sensinact-mapping";
const OBJECT_ACTION_ID = "sensinact-mapping-wizard.open";
const FILE_ACTION_ID = "sensinact-mapping-wizard.openFile";
let tabCloseWired = false;
let newMappingCount = 0;
function layoutOf(context) {
  return context.services.get("ui.layout.state")?.useLayoutState?.();
}
function openWizardTab(context, tabId, title, filePath) {
  const ctx = wizardContextFor(tabId);
  const layout = layoutOf(context);
  if (!layout) return ctx;
  const front = context.services.get("gene.editor.front");
  front?.bindTab?.(tabId, EDITOR_ID, filePath);
  if (!tabCloseWired && layout.onEditorClosed) {
    tabCloseWired = true;
    layout.onEditorClosed((closed) => {
      if (!closed.startsWith(WIZARD_TAB_PREFIX)) return;
      closeWizardContext(closed);
      front?.releaseTab?.(closed);
    });
  }
  layout.openEditor({
    id: tabId,
    title,
    icon: "pi pi-share-alt",
    component: markRaw(_sfc_main),
    props: { tabId }
  });
  return ctx;
}
function openNewMappingTab(context) {
  newMappingCount += 1;
  return openWizardTab(context, `${WIZARD_TAB_PREFIX}neu-${newMappingCount}`, `Neues Mapping ${newMappingCount}`);
}
function frontContext(context) {
  const front = context.services.get("gene.editor.front");
  const tabId = front?.frontTabId?.() ?? layoutOf(context)?.state.activeEditorTabId ?? null;
  return tabId && tabId.startsWith(WIZARD_TAB_PREFIX) ? wizardContextFor(tabId) : void 0;
}
async function activate(context) {
  await setupPackages();
  registerWizardWidgets();
  context.services.register(
    "ui.sensinact-wizard.open",
    (file, content) => {
      if (file && content !== void 0) {
        const ctx = openWizardTab(context, `${WIZARD_TAB_PREFIX}${file.path ?? file.name}`, file.name, file.path);
        void openWorkspaceMapping(ctx, file.name, content);
      } else {
        openNewMappingTab(context);
      }
    }
  );
  adoptHostServices(context);
  registerMenu(context);
  registerFileAction(context);
  registerAtlasObjectAction(context);
  context.log.info("[sensinact-wizard] Oeffner, Menue und Aktionen registriert");
}
let hostServiceRetry;
function adoptHostServices(context, attempt = 0) {
  const browser = context.services.get("gene.atlas.browser");
  const files = context.services.get("gene.filesystem");
  const resolver = context.services.get("gene.metamodel.resolver");
  if (browser) setAtlasBrowser(browser);
  if (files) setFileSystem(files);
  if (resolver) setMetamodelResolver(resolver);
  if (browser && files && resolver || attempt >= 20) return;
  hostServiceRetry = setTimeout(() => adoptHostServices(context, attempt + 1), 250);
}
function createFileAction(context) {
  return {
    id: FILE_ACTION_ID,
    label: "Im Mapping-Assistenten öffnen",
    icon: "pi pi-share-alt",
    order: 50,
    matches: (entry) => (entry.extension?.toLowerCase() ?? "") === ".xmi" || entry.name.toLowerCase().endsWith(".xmi"),
    run: async ({ entry, content }) => {
      const analysis = analyzeMappingXmi(content);
      if (analysis.rootType && analysis.rootType !== "ProviderMapping") {
        window.alert(
          `„${entry.name}" ist kein Sensor-Mapping, sondern ein ${analysis.rootType}-Objekt.`
        );
        return;
      }
      const ctx = openWizardTab(context, `${WIZARD_TAB_PREFIX}${entry.path}`, entry.name, entry.path);
      await openWorkspaceMapping(ctx, entry.name, content);
    }
  };
}
async function openWorkspaceMapping(ctx, name, content) {
  try {
    await openMappingContent({
      context: ctx,
      content,
      // Fehlende Sensormodelle notfalls aus dem verbundenen Atlas nachladen.
      source: atlasSource.value,
      document: { source: "file", name }
    });
  } catch (error) {
    ctx.showStatus(error.message, "error");
  }
}
let fileActionRetry;
function registerFileAction(context, attempt = 0) {
  const registry = context.services.get("gene.file.actions");
  if (registry) {
    registry.register(createFileAction(context));
    context.log.info("[sensinact-wizard] Datei-Aktion registriert");
    return;
  }
  if (attempt >= 20) return;
  fileActionRetry = setTimeout(() => registerFileAction(context, attempt + 1), 250);
}
function registerMenu(context) {
  const menu = context.services.get("gene.menu.registry");
  if (!menu) return;
  menu.registerMenu(PERSPECTIVE_ID, [
    {
      id: "sensinact.new",
      icon: "pi pi-file",
      label: "Neues Mapping",
      action: () => {
        openNewMappingTab(context);
      }
    },
    {
      id: "sensinact.open",
      icon: "pi pi-folder-open",
      label: "Mapping öffnen",
      action: () => {
        const ctx = frontContext(context) ?? openNewMappingTab(context);
        ctx.openDialogOpen.value = true;
      }
    },
    { id: "sensinact.sep1", separator: true, icon: "", label: "", action: () => {
    } },
    {
      id: "sensinact.save",
      icon: "pi pi-save",
      label: "Speichern",
      disabled: () => {
        const ctx = frontContext(context);
        return !ctx || !canSaveToWorkspace(ctx);
      },
      action: async () => {
        const ctx = frontContext(context);
        if (!ctx) return;
        try {
          const written = await saveToWorkspace(buildArtifacts(ctx).files);
          ctx.showStatus(
            written.length === 1 ? `„${written[0]}" im Workspace gespeichert.` : `${written.length} Dateien im Workspace gespeichert.`
          );
        } catch (error) {
          ctx.showStatus(error.message, "error");
        }
      }
    },
    {
      id: "sensinact.publish",
      icon: "pi pi-cloud-upload",
      label: "In den Modelatlas",
      disabled: () => {
        const ctx = frontContext(context);
        return !ctx || !canPublish(ctx);
      },
      action: () => {
        const ctx = frontContext(context);
        if (ctx) ctx.uploadDialogOpen.value = true;
      }
    }
  ]);
  context.log.info("[sensinact-wizard] Menü registriert");
}
function createObjectAction(context) {
  return {
    id: OBJECT_ACTION_ID,
    label: "Im Mapping-Assistenten öffnen",
    icon: "pi pi-share-alt",
    order: 50,
    matches: (detail, nodeData) => !nodeData.isSchemaRegistry && /ProviderMapping$/.test(detail.objectType ?? ""),
    run: async ({
      detail,
      nodeData,
      content
    }) => {
      const browser = context.services.get("gene.atlas.browser");
      const client = browser?.getClient(nodeData.connectionId);
      const source = client && nodeData.scopeName ? new AtlasModelSource(client, nodeData.scopeName, nodeData.stageName ?? "release") : void 0;
      if (source) atlasSource.value = source;
      const objectId = nodeData.objectId ?? detail.objectId ?? "mapping";
      const registry = nodeData.registryName ?? detail.registry ?? "";
      const title = detail.objectName || detail.objectId || "Mapping";
      const ctx = openWizardTab(context, `${WIZARD_TAB_PREFIX}atlas/${registry}/${objectId}`, title);
      await openMappingContent({
        context: ctx,
        content,
        source,
        document: {
          source: "atlas",
          name: detail.objectName || detail.objectId || "Mapping",
          registry: nodeData.registryName ?? detail.registry,
          stage: nodeData.stageName ?? detail.stage,
          objectId: nodeData.objectId ?? detail.objectId
        }
      });
    }
  };
}
let objectActionRetry;
function registerAtlasObjectAction(context, attempt = 0) {
  const registry = context.services.get("gene.atlas.objectActions");
  if (registry) {
    registry.register(createObjectAction(context));
    context.log.info("[sensinact-wizard] Atlas-Browser-Aktion registriert");
    return;
  }
  if (attempt >= 20) return;
  objectActionRetry = setTimeout(() => registerAtlasObjectAction(context, attempt + 1), 250);
}
async function deactivate(context) {
  clearTimeout(objectActionRetry);
  clearTimeout(hostServiceRetry);
  clearTimeout(fileActionRetry);
  context.services.get("gene.file.actions")?.unregister(FILE_ACTION_ID);
  context.services.get("gene.menu.registry")?.unregisterMenu?.(PERSPECTIVE_ID);
  setAtlasBrowser(void 0);
  setFileSystem(void 0);
  context.services.get("gene.atlas.objectActions")?.unregister(OBJECT_ACTION_ID);
  context.services.unregister("ui.sensinact-wizard.open");
  context.log.info("[sensinact-wizard] deaktiviert");
}

export { activate, deactivate };
//# sourceMappingURL=index.js.map
