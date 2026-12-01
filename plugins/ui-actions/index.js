const { BasicEPackage, BasicEClass, BasicEAttribute, BasicEReference, BasicEObject, BasicEFactory, URI, XMIResource, BasicResourceSet, EPackageRegistry } = __tsm__.require('@emfts/core');
const { ref, computed, inject: inject$1, onMounted, watch, onUnmounted, nextTick, markRaw, defineComponent: defineComponent$1, h } = __tsm__.require('vue');
const { injectable, singleton, inject } = __tsm__.require('@eclipse-daanse/tsm');
const { defineComponent, openBlock, createElementBlock, createCommentVNode, Fragment, renderList, unref, createElementVNode, createVNode, toDisplayString, normalizeClass, isRef, withCtx, resolveDirective, createBlock, withDirectives } = __tsm__.require('vue');
const { Checkbox, Dialog, InputText, Dropdown, Button, InputNumber, DataTable, Column, Select, Tag, ProgressBar, RadioButton } = __tsm__.require('primevue');

var __getOwnPropDesc$4 = Object.getOwnPropertyDescriptor;
var __decorateClass$4 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$4(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let ActionRegistryImpl = class {
  actions = /* @__PURE__ */ new Map();
  byClass = /* @__PURE__ */ new Map();
  byPerspective = /* @__PURE__ */ new Map();
  listeners = /* @__PURE__ */ new Set();
  keybindingService = null;
  setKeybindingService(svc) {
    this.keybindingService = svc;
  }
  register(action) {
    const id = action.definition.actionId;
    if (!id) {
      console.warn("[ActionRegistry] Action has no actionId, skipping");
      return;
    }
    this.actions.set(id, action);
    this.indexAction(action);
    const kb = action.definition.keybinding;
    if (kb && this.keybindingService) {
      this.keybindingService.register({
        keys: kb,
        commandId: action.definition.handlerId || id
      });
    }
    console.log(`[ActionRegistry] Registered action: ${id} (${action.source})${kb ? ` [${kb}]` : ""}`);
    this.notifyChange();
  }
  unregister(actionId) {
    const action = this.actions.get(actionId);
    if (action) {
      this.actions.delete(actionId);
      this.removeFromIndex(actionId);
      console.log(`[ActionRegistry] Unregistered action: ${actionId}`);
      this.notifyChange();
    }
  }
  unregisterBySource(source, moduleId) {
    const toRemove = [];
    for (const [id, action] of this.actions) {
      if (action.source === source && (!moduleId || action.moduleId === moduleId)) {
        toRemove.push(id);
      }
    }
    for (const id of toRemove) {
      this.unregister(id);
    }
  }
  getAction(actionId) {
    return this.actions.get(actionId);
  }
  getActionsForObject(obj, perspectiveId) {
    const result = [];
    for (const action of this.actions.values()) {
      if (!this.matchesAction(action, obj, perspectiveId)) continue;
      result.push(action);
    }
    return result.sort((a, b) => (a.definition.order ?? 0) - (b.definition.order ?? 0));
  }
  getActionsForPerspective(perspectiveId) {
    const result = [];
    for (const action of this.actions.values()) {
      const def = action.definition;
      if (def.actionScope === "OBJECT") continue;
      if (!this.matchesPerspective(def, perspectiveId)) continue;
      if (def.enabled === false) continue;
      result.push(action);
    }
    return result.sort((a, b) => (a.definition.order ?? 0) - (b.definition.order ?? 0));
  }
  getAllActions() {
    return Array.from(this.actions.values());
  }
  onChange(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  matchesAction(action, obj, perspectiveId) {
    const def = action.definition;
    if (def.enabled === false) return false;
    if (def.actionScope === "EDITOR") return false;
    if (!this.matchesPerspective(def, perspectiveId)) return false;
    if (def.targetTypeUri) {
      const eClass = obj.eClass();
      const objTypeUri = this.getTypeUri(eClass);
      if (def.targetScope === "TYPE_ONLY") {
        if (objTypeUri !== def.targetTypeUri) return false;
      } else {
        if (!this.isTypeOrSubtype(eClass, def.targetTypeUri)) return false;
      }
    }
    return true;
  }
  matchesPerspective(def, perspectiveId) {
    const ids = def.perspectiveIds;
    if (!ids || ids.length === 0) return true;
    return ids.includes(perspectiveId);
  }
  getTypeUri(eClass) {
    const pkg = eClass.getEPackage();
    const nsURI = pkg?.getNsURI() || "unknown";
    return `${nsURI}#//${eClass.getName()}`;
  }
  isTypeOrSubtype(eClass, targetTypeUri) {
    if (this.getTypeUri(eClass) === targetTypeUri) return true;
    const supers = eClass.getEAllSuperTypes?.() || [];
    for (const s of supers) {
      if (this.getTypeUri(s) === targetTypeUri) return true;
    }
    return false;
  }
  indexAction(action) {
    const def = action.definition;
    const id = def.actionId;
    if (def.targetTypeUri) {
      if (!this.byClass.has(def.targetTypeUri)) {
        this.byClass.set(def.targetTypeUri, /* @__PURE__ */ new Set());
      }
      this.byClass.get(def.targetTypeUri).add(id);
    }
    const perspectiveIds = def.perspectiveIds || [];
    for (const pid of perspectiveIds) {
      if (!this.byPerspective.has(pid)) {
        this.byPerspective.set(pid, /* @__PURE__ */ new Set());
      }
      this.byPerspective.get(pid).add(id);
    }
  }
  removeFromIndex(actionId) {
    for (const set of this.byClass.values()) set.delete(actionId);
    for (const set of this.byPerspective.values()) set.delete(actionId);
  }
  notifyChange() {
    for (const listener of this.listeners) {
      try {
        listener();
      } catch (e) {
        console.error("[ActionRegistry] Listener error:", e);
      }
    }
  }
};
ActionRegistryImpl = __decorateClass$4([
  injectable(),
  singleton()
], ActionRegistryImpl);

let _instance = null;
function createJobStore() {
  const jobs = ref([]);
  const runningJobs = computed(
    () => jobs.value.filter((j) => j.status === "QUEUED" || j.status === "RUNNING")
  );
  const runningCount = computed(() => runningJobs.value.length);
  const completedJobs = computed(
    () => jobs.value.filter((j) => j.status === "COMPLETED" || j.status === "FAILED" || j.status === "CANCELED")
  );
  function addJob(job) {
    jobs.value = [job, ...jobs.value];
  }
  function updateJob(jobId, updates) {
    const idx = jobs.value.findIndex((j) => j.id === jobId);
    if (idx >= 0) {
      jobs.value[idx] = { ...jobs.value[idx], ...updates };
      jobs.value = [...jobs.value];
    }
  }
  function getJob(jobId) {
    return jobs.value.find((j) => j.id === jobId);
  }
  function cancelJob(jobId) {
    updateJob(jobId, { status: "CANCELED", completedAt: /* @__PURE__ */ new Date() });
  }
  function clearCompleted() {
    jobs.value = jobs.value.filter((j) => j.status === "QUEUED" || j.status === "RUNNING");
  }
  return {
    jobs,
    runningJobs,
    runningCount,
    completedJobs,
    addJob,
    updateJob,
    getJob,
    cancelJob,
    clearCompleted
  };
}
function useJobStore() {
  if (!_instance) {
    _instance = createJobStore();
  }
  return _instance;
}

class ActionApiPackage extends BasicEPackage {
  static eNAME = "actionapi";
  static eNS_URI = "http://gene/model/action/api/1.0.0";
  static eNS_PREFIX = "actionapi";
  // Singleton instance
  static _instance;
  static get eINSTANCE() {
    if (!this._instance) {
      this._instance = new ActionApiPackage();
      this._instance.init();
    }
    return this._instance;
  }
  /**
   * Literals for quick access to metaclasses and features
   */
  static Literals = {
    SERVICE_CAPABILITIES: null,
    SERVICE_CAPABILITIES__NAME: null,
    SERVICE_CAPABILITIES__VERSION: null,
    SERVICE_CAPABILITIES__ENDPOINTS: null,
    SERVICE_CAPABILITIES__JOB_MANAGEMENT: null,
    ENDPOINT: null,
    ENDPOINT__ID: null,
    ENDPOINT__NAME: null,
    ENDPOINT__DESCRIPTION: null,
    ENDPOINT__PATH: null,
    ENDPOINT__HTTP_METHOD: null,
    ENDPOINT__INPUT_TYPE: null,
    ENDPOINT__OUTPUT_TYPE: null,
    ENDPOINT__ASYNC_SUPPORTED: null,
    ENDPOINT__PARAMETERS: null,
    ENDPOINT__CATEGORY: null,
    ENDPOINT_PARAMETER: null,
    ENDPOINT_PARAMETER__NAME: null,
    ENDPOINT_PARAMETER__TYPE: null,
    ENDPOINT_PARAMETER__REQUIRED: null,
    ENDPOINT_PARAMETER__DESCRIPTION: null,
    ENDPOINT_PARAMETER__DEFAULT_VALUE: null,
    JOB_MANAGEMENT: null,
    JOB_MANAGEMENT__STATUS_ENDPOINT: null,
    JOB_MANAGEMENT__CANCEL_ENDPOINT: null,
    JOB_MANAGEMENT__RESULT_ENDPOINT: null,
    JOB_MANAGEMENT__POLL_INTERVAL_MS: null,
    JOB_MANAGEMENT__MAX_JOB_DURATION_MS: null,
    JOB_STATUS: null,
    JOB_STATUS__JOB_ID: null,
    JOB_STATUS__STATUS: null,
    JOB_STATUS__PROGRESS: null,
    JOB_STATUS__PROGRESS_MESSAGE: null,
    JOB_STATUS__STARTED_AT: null,
    JOB_STATUS__LOGS: null,
    JOB_STATUS__RESULT: null,
    JOB_LOG_ENTRY: null,
    JOB_LOG_ENTRY__MESSAGE: null,
    JOB_LOG_ENTRY__LEVEL: null,
    JOB_LOG_ENTRY__TIMESTAMP: null,
    ACTION_RESULT: null,
    ACTION_RESULT__RESULT_STATUS: null,
    ACTION_RESULT__MESSAGE: null,
    ACTION_RESULT__ARTIFACTS: null,
    ACTION_RESULT__PROPOSED_ACTIONS: null,
    PROPOSED_ACTION: null,
    PROPOSED_ACTION__COMMAND_ID: null,
    PROPOSED_ACTION__LABEL: null,
    PROPOSED_ACTION__DESCRIPTION: null,
    PROPOSED_ACTION__ARGS: null,
    PROPOSED_ACTION__AUTO_EXECUTE: null,
    ARTIFACT: null,
    ARTIFACT__NAME: null,
    ARTIFACT__ARTIFACT_TYPE: null,
    ARTIFACT__CONTENT: null,
    ARTIFACT__MIME_TYPE: null,
    ARTIFACT__VALIDATION_MESSAGES: null,
    VALIDATION_MESSAGE: null,
    VALIDATION_MESSAGE__SEVERITY: null,
    VALIDATION_MESSAGE__MESSAGE: null,
    VALIDATION_MESSAGE__OBJECT_URI: null,
    VALIDATION_MESSAGE__CLASS_NAME: null,
    VALIDATION_MESSAGE__FEATURE_NAME: null
  };
  constructor() {
    super();
    this.setName(ActionApiPackage.eNAME);
    this.setNsURI(ActionApiPackage.eNS_URI);
    this.setNsPrefix(ActionApiPackage.eNS_PREFIX);
  }
  /**
   * Initialize package contents
   */
  init() {
    const serviceCapabilitiesClass = new BasicEClass();
    serviceCapabilitiesClass.setName("ServiceCapabilities");
    serviceCapabilitiesClass.setAbstract(false);
    serviceCapabilitiesClass.setInterface(false);
    this.getEClassifiers().push(serviceCapabilitiesClass);
    serviceCapabilitiesClass.setEPackage(this);
    ActionApiPackage.Literals.SERVICE_CAPABILITIES = serviceCapabilitiesClass;
    const serviceCapabilities_name = new BasicEAttribute();
    serviceCapabilities_name.setName("name");
    serviceCapabilities_name.setLowerBound(0);
    serviceCapabilities_name.setUpperBound(1);
    serviceCapabilitiesClass.getEStructuralFeatures().push(serviceCapabilities_name);
    ActionApiPackage.Literals.SERVICE_CAPABILITIES__NAME = serviceCapabilities_name;
    const serviceCapabilities_version = new BasicEAttribute();
    serviceCapabilities_version.setName("version");
    serviceCapabilities_version.setLowerBound(0);
    serviceCapabilities_version.setUpperBound(1);
    serviceCapabilitiesClass.getEStructuralFeatures().push(serviceCapabilities_version);
    ActionApiPackage.Literals.SERVICE_CAPABILITIES__VERSION = serviceCapabilities_version;
    const serviceCapabilities_endpoints = new BasicEReference();
    serviceCapabilities_endpoints.setContainment(true);
    serviceCapabilities_endpoints.setName("endpoints");
    serviceCapabilities_endpoints.setLowerBound(0);
    serviceCapabilities_endpoints.setUpperBound(-1);
    serviceCapabilitiesClass.getEStructuralFeatures().push(serviceCapabilities_endpoints);
    ActionApiPackage.Literals.SERVICE_CAPABILITIES__ENDPOINTS = serviceCapabilities_endpoints;
    const serviceCapabilities_jobManagement = new BasicEReference();
    serviceCapabilities_jobManagement.setContainment(true);
    serviceCapabilities_jobManagement.setName("jobManagement");
    serviceCapabilities_jobManagement.setLowerBound(0);
    serviceCapabilities_jobManagement.setUpperBound(1);
    serviceCapabilitiesClass.getEStructuralFeatures().push(serviceCapabilities_jobManagement);
    ActionApiPackage.Literals.SERVICE_CAPABILITIES__JOB_MANAGEMENT = serviceCapabilities_jobManagement;
    const endpointClass = new BasicEClass();
    endpointClass.setName("Endpoint");
    endpointClass.setAbstract(false);
    endpointClass.setInterface(false);
    this.getEClassifiers().push(endpointClass);
    endpointClass.setEPackage(this);
    ActionApiPackage.Literals.ENDPOINT = endpointClass;
    const endpoint_id = new BasicEAttribute();
    endpoint_id.setName("id");
    endpoint_id.setLowerBound(0);
    endpoint_id.setUpperBound(1);
    endpointClass.getEStructuralFeatures().push(endpoint_id);
    ActionApiPackage.Literals.ENDPOINT__ID = endpoint_id;
    const endpoint_name = new BasicEAttribute();
    endpoint_name.setName("name");
    endpoint_name.setLowerBound(0);
    endpoint_name.setUpperBound(1);
    endpointClass.getEStructuralFeatures().push(endpoint_name);
    ActionApiPackage.Literals.ENDPOINT__NAME = endpoint_name;
    const endpoint_description = new BasicEAttribute();
    endpoint_description.setName("description");
    endpoint_description.setLowerBound(0);
    endpoint_description.setUpperBound(1);
    endpointClass.getEStructuralFeatures().push(endpoint_description);
    ActionApiPackage.Literals.ENDPOINT__DESCRIPTION = endpoint_description;
    const endpoint_path = new BasicEAttribute();
    endpoint_path.setName("path");
    endpoint_path.setLowerBound(0);
    endpoint_path.setUpperBound(1);
    endpointClass.getEStructuralFeatures().push(endpoint_path);
    ActionApiPackage.Literals.ENDPOINT__PATH = endpoint_path;
    const endpoint_httpMethod = new BasicEAttribute();
    endpoint_httpMethod.setName("httpMethod");
    endpoint_httpMethod.setLowerBound(0);
    endpoint_httpMethod.setUpperBound(1);
    endpointClass.getEStructuralFeatures().push(endpoint_httpMethod);
    ActionApiPackage.Literals.ENDPOINT__HTTP_METHOD = endpoint_httpMethod;
    const endpoint_inputType = new BasicEAttribute();
    endpoint_inputType.setName("inputType");
    endpoint_inputType.setLowerBound(0);
    endpoint_inputType.setUpperBound(1);
    endpointClass.getEStructuralFeatures().push(endpoint_inputType);
    ActionApiPackage.Literals.ENDPOINT__INPUT_TYPE = endpoint_inputType;
    const endpoint_outputType = new BasicEAttribute();
    endpoint_outputType.setName("outputType");
    endpoint_outputType.setLowerBound(0);
    endpoint_outputType.setUpperBound(1);
    endpointClass.getEStructuralFeatures().push(endpoint_outputType);
    ActionApiPackage.Literals.ENDPOINT__OUTPUT_TYPE = endpoint_outputType;
    const endpoint_asyncSupported = new BasicEAttribute();
    endpoint_asyncSupported.setName("asyncSupported");
    endpoint_asyncSupported.setLowerBound(0);
    endpoint_asyncSupported.setUpperBound(1);
    endpointClass.getEStructuralFeatures().push(endpoint_asyncSupported);
    ActionApiPackage.Literals.ENDPOINT__ASYNC_SUPPORTED = endpoint_asyncSupported;
    const endpoint_parameters = new BasicEReference();
    endpoint_parameters.setContainment(true);
    endpoint_parameters.setName("parameters");
    endpoint_parameters.setLowerBound(0);
    endpoint_parameters.setUpperBound(-1);
    endpointClass.getEStructuralFeatures().push(endpoint_parameters);
    ActionApiPackage.Literals.ENDPOINT__PARAMETERS = endpoint_parameters;
    const endpoint_category = new BasicEAttribute();
    endpoint_category.setName("category");
    endpoint_category.setLowerBound(0);
    endpoint_category.setUpperBound(1);
    endpointClass.getEStructuralFeatures().push(endpoint_category);
    ActionApiPackage.Literals.ENDPOINT__CATEGORY = endpoint_category;
    const endpointParameterClass = new BasicEClass();
    endpointParameterClass.setName("EndpointParameter");
    endpointParameterClass.setAbstract(false);
    endpointParameterClass.setInterface(false);
    this.getEClassifiers().push(endpointParameterClass);
    endpointParameterClass.setEPackage(this);
    ActionApiPackage.Literals.ENDPOINT_PARAMETER = endpointParameterClass;
    const endpointParameter_name = new BasicEAttribute();
    endpointParameter_name.setName("name");
    endpointParameter_name.setLowerBound(0);
    endpointParameter_name.setUpperBound(1);
    endpointParameterClass.getEStructuralFeatures().push(endpointParameter_name);
    ActionApiPackage.Literals.ENDPOINT_PARAMETER__NAME = endpointParameter_name;
    const endpointParameter_type = new BasicEAttribute();
    endpointParameter_type.setName("type");
    endpointParameter_type.setLowerBound(0);
    endpointParameter_type.setUpperBound(1);
    endpointParameterClass.getEStructuralFeatures().push(endpointParameter_type);
    ActionApiPackage.Literals.ENDPOINT_PARAMETER__TYPE = endpointParameter_type;
    const endpointParameter_required = new BasicEAttribute();
    endpointParameter_required.setName("required");
    endpointParameter_required.setLowerBound(0);
    endpointParameter_required.setUpperBound(1);
    endpointParameterClass.getEStructuralFeatures().push(endpointParameter_required);
    ActionApiPackage.Literals.ENDPOINT_PARAMETER__REQUIRED = endpointParameter_required;
    const endpointParameter_description = new BasicEAttribute();
    endpointParameter_description.setName("description");
    endpointParameter_description.setLowerBound(0);
    endpointParameter_description.setUpperBound(1);
    endpointParameterClass.getEStructuralFeatures().push(endpointParameter_description);
    ActionApiPackage.Literals.ENDPOINT_PARAMETER__DESCRIPTION = endpointParameter_description;
    const endpointParameter_defaultValue = new BasicEAttribute();
    endpointParameter_defaultValue.setName("defaultValue");
    endpointParameter_defaultValue.setLowerBound(0);
    endpointParameter_defaultValue.setUpperBound(1);
    endpointParameterClass.getEStructuralFeatures().push(endpointParameter_defaultValue);
    ActionApiPackage.Literals.ENDPOINT_PARAMETER__DEFAULT_VALUE = endpointParameter_defaultValue;
    const jobManagementClass = new BasicEClass();
    jobManagementClass.setName("JobManagement");
    jobManagementClass.setAbstract(false);
    jobManagementClass.setInterface(false);
    this.getEClassifiers().push(jobManagementClass);
    jobManagementClass.setEPackage(this);
    ActionApiPackage.Literals.JOB_MANAGEMENT = jobManagementClass;
    const jobManagement_statusEndpoint = new BasicEAttribute();
    jobManagement_statusEndpoint.setName("statusEndpoint");
    jobManagement_statusEndpoint.setLowerBound(0);
    jobManagement_statusEndpoint.setUpperBound(1);
    jobManagementClass.getEStructuralFeatures().push(jobManagement_statusEndpoint);
    ActionApiPackage.Literals.JOB_MANAGEMENT__STATUS_ENDPOINT = jobManagement_statusEndpoint;
    const jobManagement_cancelEndpoint = new BasicEAttribute();
    jobManagement_cancelEndpoint.setName("cancelEndpoint");
    jobManagement_cancelEndpoint.setLowerBound(0);
    jobManagement_cancelEndpoint.setUpperBound(1);
    jobManagementClass.getEStructuralFeatures().push(jobManagement_cancelEndpoint);
    ActionApiPackage.Literals.JOB_MANAGEMENT__CANCEL_ENDPOINT = jobManagement_cancelEndpoint;
    const jobManagement_resultEndpoint = new BasicEAttribute();
    jobManagement_resultEndpoint.setName("resultEndpoint");
    jobManagement_resultEndpoint.setLowerBound(0);
    jobManagement_resultEndpoint.setUpperBound(1);
    jobManagementClass.getEStructuralFeatures().push(jobManagement_resultEndpoint);
    ActionApiPackage.Literals.JOB_MANAGEMENT__RESULT_ENDPOINT = jobManagement_resultEndpoint;
    const jobManagement_pollIntervalMs = new BasicEAttribute();
    jobManagement_pollIntervalMs.setName("pollIntervalMs");
    jobManagement_pollIntervalMs.setLowerBound(0);
    jobManagement_pollIntervalMs.setUpperBound(1);
    jobManagementClass.getEStructuralFeatures().push(jobManagement_pollIntervalMs);
    ActionApiPackage.Literals.JOB_MANAGEMENT__POLL_INTERVAL_MS = jobManagement_pollIntervalMs;
    const jobManagement_maxJobDurationMs = new BasicEAttribute();
    jobManagement_maxJobDurationMs.setName("maxJobDurationMs");
    jobManagement_maxJobDurationMs.setLowerBound(0);
    jobManagement_maxJobDurationMs.setUpperBound(1);
    jobManagementClass.getEStructuralFeatures().push(jobManagement_maxJobDurationMs);
    ActionApiPackage.Literals.JOB_MANAGEMENT__MAX_JOB_DURATION_MS = jobManagement_maxJobDurationMs;
    const jobStatusClass = new BasicEClass();
    jobStatusClass.setName("JobStatus");
    jobStatusClass.setAbstract(false);
    jobStatusClass.setInterface(false);
    this.getEClassifiers().push(jobStatusClass);
    jobStatusClass.setEPackage(this);
    ActionApiPackage.Literals.JOB_STATUS = jobStatusClass;
    const jobStatus_jobId = new BasicEAttribute();
    jobStatus_jobId.setName("jobId");
    jobStatus_jobId.setLowerBound(0);
    jobStatus_jobId.setUpperBound(1);
    jobStatusClass.getEStructuralFeatures().push(jobStatus_jobId);
    ActionApiPackage.Literals.JOB_STATUS__JOB_ID = jobStatus_jobId;
    const jobStatus_status = new BasicEAttribute();
    jobStatus_status.setName("status");
    jobStatus_status.setLowerBound(0);
    jobStatus_status.setUpperBound(1);
    jobStatusClass.getEStructuralFeatures().push(jobStatus_status);
    ActionApiPackage.Literals.JOB_STATUS__STATUS = jobStatus_status;
    const jobStatus_progress = new BasicEAttribute();
    jobStatus_progress.setName("progress");
    jobStatus_progress.setLowerBound(0);
    jobStatus_progress.setUpperBound(1);
    jobStatusClass.getEStructuralFeatures().push(jobStatus_progress);
    ActionApiPackage.Literals.JOB_STATUS__PROGRESS = jobStatus_progress;
    const jobStatus_progressMessage = new BasicEAttribute();
    jobStatus_progressMessage.setName("progressMessage");
    jobStatus_progressMessage.setLowerBound(0);
    jobStatus_progressMessage.setUpperBound(1);
    jobStatusClass.getEStructuralFeatures().push(jobStatus_progressMessage);
    ActionApiPackage.Literals.JOB_STATUS__PROGRESS_MESSAGE = jobStatus_progressMessage;
    const jobStatus_startedAt = new BasicEAttribute();
    jobStatus_startedAt.setName("startedAt");
    jobStatus_startedAt.setLowerBound(0);
    jobStatus_startedAt.setUpperBound(1);
    jobStatusClass.getEStructuralFeatures().push(jobStatus_startedAt);
    ActionApiPackage.Literals.JOB_STATUS__STARTED_AT = jobStatus_startedAt;
    const jobStatus_logs = new BasicEReference();
    jobStatus_logs.setContainment(true);
    jobStatus_logs.setName("logs");
    jobStatus_logs.setLowerBound(0);
    jobStatus_logs.setUpperBound(-1);
    jobStatusClass.getEStructuralFeatures().push(jobStatus_logs);
    ActionApiPackage.Literals.JOB_STATUS__LOGS = jobStatus_logs;
    const jobStatus_result = new BasicEReference();
    jobStatus_result.setContainment(true);
    jobStatus_result.setName("result");
    jobStatus_result.setLowerBound(0);
    jobStatus_result.setUpperBound(1);
    jobStatusClass.getEStructuralFeatures().push(jobStatus_result);
    ActionApiPackage.Literals.JOB_STATUS__RESULT = jobStatus_result;
    const jobLogEntryClass = new BasicEClass();
    jobLogEntryClass.setName("JobLogEntry");
    jobLogEntryClass.setAbstract(false);
    jobLogEntryClass.setInterface(false);
    this.getEClassifiers().push(jobLogEntryClass);
    jobLogEntryClass.setEPackage(this);
    ActionApiPackage.Literals.JOB_LOG_ENTRY = jobLogEntryClass;
    const jobLogEntry_message = new BasicEAttribute();
    jobLogEntry_message.setName("message");
    jobLogEntry_message.setLowerBound(0);
    jobLogEntry_message.setUpperBound(1);
    jobLogEntryClass.getEStructuralFeatures().push(jobLogEntry_message);
    ActionApiPackage.Literals.JOB_LOG_ENTRY__MESSAGE = jobLogEntry_message;
    const jobLogEntry_level = new BasicEAttribute();
    jobLogEntry_level.setName("level");
    jobLogEntry_level.setLowerBound(0);
    jobLogEntry_level.setUpperBound(1);
    jobLogEntryClass.getEStructuralFeatures().push(jobLogEntry_level);
    ActionApiPackage.Literals.JOB_LOG_ENTRY__LEVEL = jobLogEntry_level;
    const jobLogEntry_timestamp = new BasicEAttribute();
    jobLogEntry_timestamp.setName("timestamp");
    jobLogEntry_timestamp.setLowerBound(0);
    jobLogEntry_timestamp.setUpperBound(1);
    jobLogEntryClass.getEStructuralFeatures().push(jobLogEntry_timestamp);
    ActionApiPackage.Literals.JOB_LOG_ENTRY__TIMESTAMP = jobLogEntry_timestamp;
    const actionResultClass = new BasicEClass();
    actionResultClass.setName("ActionResult");
    actionResultClass.setAbstract(false);
    actionResultClass.setInterface(false);
    this.getEClassifiers().push(actionResultClass);
    actionResultClass.setEPackage(this);
    ActionApiPackage.Literals.ACTION_RESULT = actionResultClass;
    const actionResult_resultStatus = new BasicEAttribute();
    actionResult_resultStatus.setName("resultStatus");
    actionResult_resultStatus.setLowerBound(0);
    actionResult_resultStatus.setUpperBound(1);
    actionResultClass.getEStructuralFeatures().push(actionResult_resultStatus);
    ActionApiPackage.Literals.ACTION_RESULT__RESULT_STATUS = actionResult_resultStatus;
    const actionResult_message = new BasicEAttribute();
    actionResult_message.setName("message");
    actionResult_message.setLowerBound(0);
    actionResult_message.setUpperBound(1);
    actionResultClass.getEStructuralFeatures().push(actionResult_message);
    ActionApiPackage.Literals.ACTION_RESULT__MESSAGE = actionResult_message;
    const actionResult_artifacts = new BasicEReference();
    actionResult_artifacts.setContainment(true);
    actionResult_artifacts.setName("artifacts");
    actionResult_artifacts.setLowerBound(0);
    actionResult_artifacts.setUpperBound(-1);
    actionResultClass.getEStructuralFeatures().push(actionResult_artifacts);
    ActionApiPackage.Literals.ACTION_RESULT__ARTIFACTS = actionResult_artifacts;
    const actionResult_proposedActions = new BasicEReference();
    actionResult_proposedActions.setContainment(true);
    actionResult_proposedActions.setName("proposedActions");
    actionResult_proposedActions.setLowerBound(0);
    actionResult_proposedActions.setUpperBound(-1);
    actionResultClass.getEStructuralFeatures().push(actionResult_proposedActions);
    ActionApiPackage.Literals.ACTION_RESULT__PROPOSED_ACTIONS = actionResult_proposedActions;
    const proposedActionClass = new BasicEClass();
    proposedActionClass.setName("ProposedAction");
    proposedActionClass.setAbstract(false);
    proposedActionClass.setInterface(false);
    this.getEClassifiers().push(proposedActionClass);
    proposedActionClass.setEPackage(this);
    ActionApiPackage.Literals.PROPOSED_ACTION = proposedActionClass;
    const proposedAction_commandId = new BasicEAttribute();
    proposedAction_commandId.setName("commandId");
    proposedAction_commandId.setLowerBound(0);
    proposedAction_commandId.setUpperBound(1);
    proposedActionClass.getEStructuralFeatures().push(proposedAction_commandId);
    ActionApiPackage.Literals.PROPOSED_ACTION__COMMAND_ID = proposedAction_commandId;
    const proposedAction_label = new BasicEAttribute();
    proposedAction_label.setName("label");
    proposedAction_label.setLowerBound(0);
    proposedAction_label.setUpperBound(1);
    proposedActionClass.getEStructuralFeatures().push(proposedAction_label);
    ActionApiPackage.Literals.PROPOSED_ACTION__LABEL = proposedAction_label;
    const proposedAction_description = new BasicEAttribute();
    proposedAction_description.setName("description");
    proposedAction_description.setLowerBound(0);
    proposedAction_description.setUpperBound(1);
    proposedActionClass.getEStructuralFeatures().push(proposedAction_description);
    ActionApiPackage.Literals.PROPOSED_ACTION__DESCRIPTION = proposedAction_description;
    const proposedAction_args = new BasicEAttribute();
    proposedAction_args.setName("args");
    proposedAction_args.setLowerBound(0);
    proposedAction_args.setUpperBound(1);
    proposedActionClass.getEStructuralFeatures().push(proposedAction_args);
    ActionApiPackage.Literals.PROPOSED_ACTION__ARGS = proposedAction_args;
    const proposedAction_autoExecute = new BasicEAttribute();
    proposedAction_autoExecute.setName("autoExecute");
    proposedAction_autoExecute.setLowerBound(0);
    proposedAction_autoExecute.setUpperBound(1);
    proposedActionClass.getEStructuralFeatures().push(proposedAction_autoExecute);
    ActionApiPackage.Literals.PROPOSED_ACTION__AUTO_EXECUTE = proposedAction_autoExecute;
    const artifactClass = new BasicEClass();
    artifactClass.setName("Artifact");
    artifactClass.setAbstract(false);
    artifactClass.setInterface(false);
    this.getEClassifiers().push(artifactClass);
    artifactClass.setEPackage(this);
    ActionApiPackage.Literals.ARTIFACT = artifactClass;
    const artifact_name = new BasicEAttribute();
    artifact_name.setName("name");
    artifact_name.setLowerBound(0);
    artifact_name.setUpperBound(1);
    artifactClass.getEStructuralFeatures().push(artifact_name);
    ActionApiPackage.Literals.ARTIFACT__NAME = artifact_name;
    const artifact_artifactType = new BasicEAttribute();
    artifact_artifactType.setName("artifactType");
    artifact_artifactType.setLowerBound(0);
    artifact_artifactType.setUpperBound(1);
    artifactClass.getEStructuralFeatures().push(artifact_artifactType);
    ActionApiPackage.Literals.ARTIFACT__ARTIFACT_TYPE = artifact_artifactType;
    const artifact_content = new BasicEAttribute();
    artifact_content.setName("content");
    artifact_content.setLowerBound(0);
    artifact_content.setUpperBound(1);
    artifactClass.getEStructuralFeatures().push(artifact_content);
    ActionApiPackage.Literals.ARTIFACT__CONTENT = artifact_content;
    const artifact_mimeType = new BasicEAttribute();
    artifact_mimeType.setName("mimeType");
    artifact_mimeType.setLowerBound(0);
    artifact_mimeType.setUpperBound(1);
    artifactClass.getEStructuralFeatures().push(artifact_mimeType);
    ActionApiPackage.Literals.ARTIFACT__MIME_TYPE = artifact_mimeType;
    const artifact_validationMessages = new BasicEReference();
    artifact_validationMessages.setContainment(true);
    artifact_validationMessages.setName("validationMessages");
    artifact_validationMessages.setLowerBound(0);
    artifact_validationMessages.setUpperBound(-1);
    artifactClass.getEStructuralFeatures().push(artifact_validationMessages);
    ActionApiPackage.Literals.ARTIFACT__VALIDATION_MESSAGES = artifact_validationMessages;
    const validationMessageClass = new BasicEClass();
    validationMessageClass.setName("ValidationMessage");
    validationMessageClass.setAbstract(false);
    validationMessageClass.setInterface(false);
    this.getEClassifiers().push(validationMessageClass);
    validationMessageClass.setEPackage(this);
    ActionApiPackage.Literals.VALIDATION_MESSAGE = validationMessageClass;
    const validationMessage_severity = new BasicEAttribute();
    validationMessage_severity.setName("severity");
    validationMessage_severity.setLowerBound(0);
    validationMessage_severity.setUpperBound(1);
    validationMessageClass.getEStructuralFeatures().push(validationMessage_severity);
    ActionApiPackage.Literals.VALIDATION_MESSAGE__SEVERITY = validationMessage_severity;
    const validationMessage_message = new BasicEAttribute();
    validationMessage_message.setName("message");
    validationMessage_message.setLowerBound(0);
    validationMessage_message.setUpperBound(1);
    validationMessageClass.getEStructuralFeatures().push(validationMessage_message);
    ActionApiPackage.Literals.VALIDATION_MESSAGE__MESSAGE = validationMessage_message;
    const validationMessage_objectUri = new BasicEAttribute();
    validationMessage_objectUri.setName("objectUri");
    validationMessage_objectUri.setLowerBound(0);
    validationMessage_objectUri.setUpperBound(1);
    validationMessageClass.getEStructuralFeatures().push(validationMessage_objectUri);
    ActionApiPackage.Literals.VALIDATION_MESSAGE__OBJECT_URI = validationMessage_objectUri;
    const validationMessage_className = new BasicEAttribute();
    validationMessage_className.setName("className");
    validationMessage_className.setLowerBound(0);
    validationMessage_className.setUpperBound(1);
    validationMessageClass.getEStructuralFeatures().push(validationMessage_className);
    ActionApiPackage.Literals.VALIDATION_MESSAGE__CLASS_NAME = validationMessage_className;
    const validationMessage_featureName = new BasicEAttribute();
    validationMessage_featureName.setName("featureName");
    validationMessage_featureName.setLowerBound(0);
    validationMessage_featureName.setUpperBound(1);
    validationMessageClass.getEStructuralFeatures().push(validationMessage_featureName);
    ActionApiPackage.Literals.VALIDATION_MESSAGE__FEATURE_NAME = validationMessage_featureName;
    ActionApiPackage.Literals.SERVICE_CAPABILITIES__ENDPOINTS.setEType(ActionApiPackage.Literals.ENDPOINT);
    ActionApiPackage.Literals.SERVICE_CAPABILITIES__JOB_MANAGEMENT.setEType(ActionApiPackage.Literals.JOB_MANAGEMENT);
    ActionApiPackage.Literals.ENDPOINT__PARAMETERS.setEType(ActionApiPackage.Literals.ENDPOINT_PARAMETER);
    ActionApiPackage.Literals.JOB_STATUS__LOGS.setEType(ActionApiPackage.Literals.JOB_LOG_ENTRY);
    ActionApiPackage.Literals.JOB_STATUS__RESULT.setEType(ActionApiPackage.Literals.ACTION_RESULT);
    ActionApiPackage.Literals.ACTION_RESULT__ARTIFACTS.setEType(ActionApiPackage.Literals.ARTIFACT);
    ActionApiPackage.Literals.ACTION_RESULT__PROPOSED_ACTIONS.setEType(ActionApiPackage.Literals.PROPOSED_ACTION);
    ActionApiPackage.Literals.ARTIFACT__VALIDATION_MESSAGES.setEType(ActionApiPackage.Literals.VALIDATION_MESSAGE);
  }
}

class ServiceCapabilitiesImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAME = 0;
  static VERSION = 1;
  static ENDPOINTS = 2;
  static JOB_MANAGEMENT = 3;
  // Private fields
  _name;
  _version;
  _endpoints = [];
  _jobManagement;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return ActionApiPackage.Literals.SERVICE_CAPABILITIES;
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
        getFeature: () => this.eClass().getEStructuralFeature(ServiceCapabilitiesImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ServiceCapabilitiesImpl.NAME,
        merge: () => false
      });
    }
  }
  get version() {
    return this._version;
  }
  set version(value) {
    const oldValue = this._version;
    this._version = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ServiceCapabilitiesImpl.VERSION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ServiceCapabilitiesImpl.VERSION,
        merge: () => false
      });
    }
  }
  get endpoints() {
    return this._endpoints;
  }
  set endpoints(value) {
    const oldValue = this._endpoints;
    this._endpoints = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ServiceCapabilitiesImpl.ENDPOINTS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ServiceCapabilitiesImpl.ENDPOINTS,
        merge: () => false
      });
    }
  }
  get jobManagement() {
    return this._jobManagement;
  }
  set jobManagement(value) {
    const oldValue = this._jobManagement;
    this._jobManagement = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ServiceCapabilitiesImpl.JOB_MANAGEMENT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ServiceCapabilitiesImpl.JOB_MANAGEMENT,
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
      case ServiceCapabilitiesImpl.NAME:
        return this.name;
      case ServiceCapabilitiesImpl.VERSION:
        return this.version;
      case ServiceCapabilitiesImpl.ENDPOINTS:
        return this.endpoints;
      case ServiceCapabilitiesImpl.JOB_MANAGEMENT:
        return this.jobManagement;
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
      case ServiceCapabilitiesImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case ServiceCapabilitiesImpl.VERSION:
        this.version = newValue;
        super.eSet(feature, newValue);
        break;
      case ServiceCapabilitiesImpl.ENDPOINTS:
        this.endpoints = newValue;
        super.eSet(feature, newValue);
        break;
      case ServiceCapabilitiesImpl.JOB_MANAGEMENT:
        this.jobManagement = newValue;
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
      case ServiceCapabilitiesImpl.NAME:
        return this._name !== void 0;
      case ServiceCapabilitiesImpl.VERSION:
        return this._version !== void 0;
      case ServiceCapabilitiesImpl.ENDPOINTS:
        return this._endpoints !== void 0 && this._endpoints.length > 0;
      case ServiceCapabilitiesImpl.JOB_MANAGEMENT:
        return this._jobManagement !== void 0;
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
      case ServiceCapabilitiesImpl.NAME:
        this._name = void 0;
        return;
      case ServiceCapabilitiesImpl.VERSION:
        this._version = void 0;
        return;
      case ServiceCapabilitiesImpl.ENDPOINTS:
        this._endpoints = [];
        return;
      case ServiceCapabilitiesImpl.JOB_MANAGEMENT:
        this._jobManagement = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class EndpointImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static ID = 0;
  static NAME = 1;
  static DESCRIPTION = 2;
  static PATH = 3;
  static HTTP_METHOD = 4;
  static INPUT_TYPE = 5;
  static OUTPUT_TYPE = 6;
  static ASYNC_SUPPORTED = 7;
  static PARAMETERS = 8;
  static CATEGORY = 9;
  // Private fields
  _id;
  _name;
  _description;
  _path;
  _httpMethod;
  _inputType;
  _outputType;
  _asyncSupported;
  _parameters = [];
  _category;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return ActionApiPackage.Literals.ENDPOINT;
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
        getFeature: () => this.eClass().getEStructuralFeature(EndpointImpl.ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EndpointImpl.ID,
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
        getFeature: () => this.eClass().getEStructuralFeature(EndpointImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EndpointImpl.NAME,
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
        getFeature: () => this.eClass().getEStructuralFeature(EndpointImpl.DESCRIPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EndpointImpl.DESCRIPTION,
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
        getFeature: () => this.eClass().getEStructuralFeature(EndpointImpl.PATH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EndpointImpl.PATH,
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
        getFeature: () => this.eClass().getEStructuralFeature(EndpointImpl.HTTP_METHOD),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EndpointImpl.HTTP_METHOD,
        merge: () => false
      });
    }
  }
  get inputType() {
    return this._inputType;
  }
  set inputType(value) {
    const oldValue = this._inputType;
    this._inputType = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EndpointImpl.INPUT_TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EndpointImpl.INPUT_TYPE,
        merge: () => false
      });
    }
  }
  get outputType() {
    return this._outputType;
  }
  set outputType(value) {
    const oldValue = this._outputType;
    this._outputType = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EndpointImpl.OUTPUT_TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EndpointImpl.OUTPUT_TYPE,
        merge: () => false
      });
    }
  }
  get asyncSupported() {
    return this._asyncSupported;
  }
  set asyncSupported(value) {
    const oldValue = this._asyncSupported;
    this._asyncSupported = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EndpointImpl.ASYNC_SUPPORTED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EndpointImpl.ASYNC_SUPPORTED,
        merge: () => false
      });
    }
  }
  get parameters() {
    return this._parameters;
  }
  set parameters(value) {
    const oldValue = this._parameters;
    this._parameters = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EndpointImpl.PARAMETERS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EndpointImpl.PARAMETERS,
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
        getFeature: () => this.eClass().getEStructuralFeature(EndpointImpl.CATEGORY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EndpointImpl.CATEGORY,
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
      case EndpointImpl.ID:
        return this.id;
      case EndpointImpl.NAME:
        return this.name;
      case EndpointImpl.DESCRIPTION:
        return this.description;
      case EndpointImpl.PATH:
        return this.path;
      case EndpointImpl.HTTP_METHOD:
        return this.httpMethod;
      case EndpointImpl.INPUT_TYPE:
        return this.inputType;
      case EndpointImpl.OUTPUT_TYPE:
        return this.outputType;
      case EndpointImpl.ASYNC_SUPPORTED:
        return this.asyncSupported;
      case EndpointImpl.PARAMETERS:
        return this.parameters;
      case EndpointImpl.CATEGORY:
        return this.category;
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
      case EndpointImpl.ID:
        this.id = newValue;
        super.eSet(feature, newValue);
        break;
      case EndpointImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case EndpointImpl.DESCRIPTION:
        this.description = newValue;
        super.eSet(feature, newValue);
        break;
      case EndpointImpl.PATH:
        this.path = newValue;
        super.eSet(feature, newValue);
        break;
      case EndpointImpl.HTTP_METHOD:
        this.httpMethod = newValue;
        super.eSet(feature, newValue);
        break;
      case EndpointImpl.INPUT_TYPE:
        this.inputType = newValue;
        super.eSet(feature, newValue);
        break;
      case EndpointImpl.OUTPUT_TYPE:
        this.outputType = newValue;
        super.eSet(feature, newValue);
        break;
      case EndpointImpl.ASYNC_SUPPORTED:
        this.asyncSupported = newValue;
        super.eSet(feature, newValue);
        break;
      case EndpointImpl.PARAMETERS:
        this.parameters = newValue;
        super.eSet(feature, newValue);
        break;
      case EndpointImpl.CATEGORY:
        this.category = newValue;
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
      case EndpointImpl.ID:
        return this._id !== void 0;
      case EndpointImpl.NAME:
        return this._name !== void 0;
      case EndpointImpl.DESCRIPTION:
        return this._description !== void 0;
      case EndpointImpl.PATH:
        return this._path !== void 0;
      case EndpointImpl.HTTP_METHOD:
        return this._httpMethod !== void 0;
      case EndpointImpl.INPUT_TYPE:
        return this._inputType !== void 0;
      case EndpointImpl.OUTPUT_TYPE:
        return this._outputType !== void 0;
      case EndpointImpl.ASYNC_SUPPORTED:
        return this._asyncSupported !== void 0;
      case EndpointImpl.PARAMETERS:
        return this._parameters !== void 0 && this._parameters.length > 0;
      case EndpointImpl.CATEGORY:
        return this._category !== void 0;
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
      case EndpointImpl.ID:
        this._id = void 0;
        return;
      case EndpointImpl.NAME:
        this._name = void 0;
        return;
      case EndpointImpl.DESCRIPTION:
        this._description = void 0;
        return;
      case EndpointImpl.PATH:
        this._path = void 0;
        return;
      case EndpointImpl.HTTP_METHOD:
        this._httpMethod = void 0;
        return;
      case EndpointImpl.INPUT_TYPE:
        this._inputType = void 0;
        return;
      case EndpointImpl.OUTPUT_TYPE:
        this._outputType = void 0;
        return;
      case EndpointImpl.ASYNC_SUPPORTED:
        this._asyncSupported = void 0;
        return;
      case EndpointImpl.PARAMETERS:
        this._parameters = [];
        return;
      case EndpointImpl.CATEGORY:
        this._category = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class EndpointParameterImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAME = 0;
  static TYPE = 1;
  static REQUIRED = 2;
  static DESCRIPTION = 3;
  static DEFAULT_VALUE = 4;
  // Private fields
  _name;
  _type;
  _required;
  _description;
  _defaultValue;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return ActionApiPackage.Literals.ENDPOINT_PARAMETER;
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
        getFeature: () => this.eClass().getEStructuralFeature(EndpointParameterImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EndpointParameterImpl.NAME,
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
        getFeature: () => this.eClass().getEStructuralFeature(EndpointParameterImpl.TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EndpointParameterImpl.TYPE,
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
        getFeature: () => this.eClass().getEStructuralFeature(EndpointParameterImpl.REQUIRED),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EndpointParameterImpl.REQUIRED,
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
        getFeature: () => this.eClass().getEStructuralFeature(EndpointParameterImpl.DESCRIPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EndpointParameterImpl.DESCRIPTION,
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
        getFeature: () => this.eClass().getEStructuralFeature(EndpointParameterImpl.DEFAULT_VALUE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EndpointParameterImpl.DEFAULT_VALUE,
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
      case EndpointParameterImpl.NAME:
        return this.name;
      case EndpointParameterImpl.TYPE:
        return this.type;
      case EndpointParameterImpl.REQUIRED:
        return this.required;
      case EndpointParameterImpl.DESCRIPTION:
        return this.description;
      case EndpointParameterImpl.DEFAULT_VALUE:
        return this.defaultValue;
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
      case EndpointParameterImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case EndpointParameterImpl.TYPE:
        this.type = newValue;
        super.eSet(feature, newValue);
        break;
      case EndpointParameterImpl.REQUIRED:
        this.required = newValue;
        super.eSet(feature, newValue);
        break;
      case EndpointParameterImpl.DESCRIPTION:
        this.description = newValue;
        super.eSet(feature, newValue);
        break;
      case EndpointParameterImpl.DEFAULT_VALUE:
        this.defaultValue = newValue;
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
      case EndpointParameterImpl.NAME:
        return this._name !== void 0;
      case EndpointParameterImpl.TYPE:
        return this._type !== void 0;
      case EndpointParameterImpl.REQUIRED:
        return this._required !== void 0;
      case EndpointParameterImpl.DESCRIPTION:
        return this._description !== void 0;
      case EndpointParameterImpl.DEFAULT_VALUE:
        return this._defaultValue !== void 0;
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
      case EndpointParameterImpl.NAME:
        this._name = void 0;
        return;
      case EndpointParameterImpl.TYPE:
        this._type = void 0;
        return;
      case EndpointParameterImpl.REQUIRED:
        this._required = void 0;
        return;
      case EndpointParameterImpl.DESCRIPTION:
        this._description = void 0;
        return;
      case EndpointParameterImpl.DEFAULT_VALUE:
        this._defaultValue = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class JobManagementImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static STATUS_ENDPOINT = 0;
  static CANCEL_ENDPOINT = 1;
  static RESULT_ENDPOINT = 2;
  static POLL_INTERVAL_MS = 3;
  static MAX_JOB_DURATION_MS = 4;
  // Private fields
  _statusEndpoint;
  _cancelEndpoint;
  _resultEndpoint;
  _pollIntervalMs;
  _maxJobDurationMs;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return ActionApiPackage.Literals.JOB_MANAGEMENT;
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
        getFeature: () => this.eClass().getEStructuralFeature(JobManagementImpl.STATUS_ENDPOINT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => JobManagementImpl.STATUS_ENDPOINT,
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
        getFeature: () => this.eClass().getEStructuralFeature(JobManagementImpl.CANCEL_ENDPOINT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => JobManagementImpl.CANCEL_ENDPOINT,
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
        getFeature: () => this.eClass().getEStructuralFeature(JobManagementImpl.RESULT_ENDPOINT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => JobManagementImpl.RESULT_ENDPOINT,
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
        getFeature: () => this.eClass().getEStructuralFeature(JobManagementImpl.POLL_INTERVAL_MS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => JobManagementImpl.POLL_INTERVAL_MS,
        merge: () => false
      });
    }
  }
  get maxJobDurationMs() {
    return this._maxJobDurationMs;
  }
  set maxJobDurationMs(value) {
    const oldValue = this._maxJobDurationMs;
    this._maxJobDurationMs = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(JobManagementImpl.MAX_JOB_DURATION_MS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => JobManagementImpl.MAX_JOB_DURATION_MS,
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
      case JobManagementImpl.STATUS_ENDPOINT:
        return this.statusEndpoint;
      case JobManagementImpl.CANCEL_ENDPOINT:
        return this.cancelEndpoint;
      case JobManagementImpl.RESULT_ENDPOINT:
        return this.resultEndpoint;
      case JobManagementImpl.POLL_INTERVAL_MS:
        return this.pollIntervalMs;
      case JobManagementImpl.MAX_JOB_DURATION_MS:
        return this.maxJobDurationMs;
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
      case JobManagementImpl.STATUS_ENDPOINT:
        this.statusEndpoint = newValue;
        super.eSet(feature, newValue);
        break;
      case JobManagementImpl.CANCEL_ENDPOINT:
        this.cancelEndpoint = newValue;
        super.eSet(feature, newValue);
        break;
      case JobManagementImpl.RESULT_ENDPOINT:
        this.resultEndpoint = newValue;
        super.eSet(feature, newValue);
        break;
      case JobManagementImpl.POLL_INTERVAL_MS:
        this.pollIntervalMs = newValue;
        super.eSet(feature, newValue);
        break;
      case JobManagementImpl.MAX_JOB_DURATION_MS:
        this.maxJobDurationMs = newValue;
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
      case JobManagementImpl.STATUS_ENDPOINT:
        return this._statusEndpoint !== void 0;
      case JobManagementImpl.CANCEL_ENDPOINT:
        return this._cancelEndpoint !== void 0;
      case JobManagementImpl.RESULT_ENDPOINT:
        return this._resultEndpoint !== void 0;
      case JobManagementImpl.POLL_INTERVAL_MS:
        return this._pollIntervalMs !== void 0;
      case JobManagementImpl.MAX_JOB_DURATION_MS:
        return this._maxJobDurationMs !== void 0;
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
      case JobManagementImpl.STATUS_ENDPOINT:
        this._statusEndpoint = void 0;
        return;
      case JobManagementImpl.CANCEL_ENDPOINT:
        this._cancelEndpoint = void 0;
        return;
      case JobManagementImpl.RESULT_ENDPOINT:
        this._resultEndpoint = void 0;
        return;
      case JobManagementImpl.POLL_INTERVAL_MS:
        this._pollIntervalMs = void 0;
        return;
      case JobManagementImpl.MAX_JOB_DURATION_MS:
        this._maxJobDurationMs = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class JobStatusImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static JOB_ID = 0;
  static STATUS = 1;
  static PROGRESS = 2;
  static PROGRESS_MESSAGE = 3;
  static STARTED_AT = 4;
  static LOGS = 5;
  static RESULT = 6;
  // Private fields
  _jobId;
  _status;
  _progress;
  _progressMessage;
  _startedAt;
  _logs = [];
  _result;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return ActionApiPackage.Literals.JOB_STATUS;
  }
  // Getters and Setters
  get jobId() {
    return this._jobId;
  }
  set jobId(value) {
    const oldValue = this._jobId;
    this._jobId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(JobStatusImpl.JOB_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => JobStatusImpl.JOB_ID,
        merge: () => false
      });
    }
  }
  get status() {
    return this._status;
  }
  set status(value) {
    const oldValue = this._status;
    this._status = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(JobStatusImpl.STATUS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => JobStatusImpl.STATUS,
        merge: () => false
      });
    }
  }
  get progress() {
    return this._progress;
  }
  set progress(value) {
    const oldValue = this._progress;
    this._progress = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(JobStatusImpl.PROGRESS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => JobStatusImpl.PROGRESS,
        merge: () => false
      });
    }
  }
  get progressMessage() {
    return this._progressMessage;
  }
  set progressMessage(value) {
    const oldValue = this._progressMessage;
    this._progressMessage = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(JobStatusImpl.PROGRESS_MESSAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => JobStatusImpl.PROGRESS_MESSAGE,
        merge: () => false
      });
    }
  }
  get startedAt() {
    return this._startedAt;
  }
  set startedAt(value) {
    const oldValue = this._startedAt;
    this._startedAt = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(JobStatusImpl.STARTED_AT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => JobStatusImpl.STARTED_AT,
        merge: () => false
      });
    }
  }
  get logs() {
    return this._logs;
  }
  set logs(value) {
    const oldValue = this._logs;
    this._logs = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(JobStatusImpl.LOGS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => JobStatusImpl.LOGS,
        merge: () => false
      });
    }
  }
  get result() {
    return this._result;
  }
  set result(value) {
    const oldValue = this._result;
    this._result = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(JobStatusImpl.RESULT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => JobStatusImpl.RESULT,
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
      case JobStatusImpl.JOB_ID:
        return this.jobId;
      case JobStatusImpl.STATUS:
        return this.status;
      case JobStatusImpl.PROGRESS:
        return this.progress;
      case JobStatusImpl.PROGRESS_MESSAGE:
        return this.progressMessage;
      case JobStatusImpl.STARTED_AT:
        return this.startedAt;
      case JobStatusImpl.LOGS:
        return this.logs;
      case JobStatusImpl.RESULT:
        return this.result;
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
      case JobStatusImpl.JOB_ID:
        this.jobId = newValue;
        super.eSet(feature, newValue);
        break;
      case JobStatusImpl.STATUS:
        this.status = newValue;
        super.eSet(feature, newValue);
        break;
      case JobStatusImpl.PROGRESS:
        this.progress = newValue;
        super.eSet(feature, newValue);
        break;
      case JobStatusImpl.PROGRESS_MESSAGE:
        this.progressMessage = newValue;
        super.eSet(feature, newValue);
        break;
      case JobStatusImpl.STARTED_AT:
        this.startedAt = newValue;
        super.eSet(feature, newValue);
        break;
      case JobStatusImpl.LOGS:
        this.logs = newValue;
        super.eSet(feature, newValue);
        break;
      case JobStatusImpl.RESULT:
        this.result = newValue;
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
      case JobStatusImpl.JOB_ID:
        return this._jobId !== void 0;
      case JobStatusImpl.STATUS:
        return this._status !== void 0;
      case JobStatusImpl.PROGRESS:
        return this._progress !== void 0;
      case JobStatusImpl.PROGRESS_MESSAGE:
        return this._progressMessage !== void 0;
      case JobStatusImpl.STARTED_AT:
        return this._startedAt !== void 0;
      case JobStatusImpl.LOGS:
        return this._logs !== void 0 && this._logs.length > 0;
      case JobStatusImpl.RESULT:
        return this._result !== void 0;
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
      case JobStatusImpl.JOB_ID:
        this._jobId = void 0;
        return;
      case JobStatusImpl.STATUS:
        this._status = void 0;
        return;
      case JobStatusImpl.PROGRESS:
        this._progress = void 0;
        return;
      case JobStatusImpl.PROGRESS_MESSAGE:
        this._progressMessage = void 0;
        return;
      case JobStatusImpl.STARTED_AT:
        this._startedAt = void 0;
        return;
      case JobStatusImpl.LOGS:
        this._logs = [];
        return;
      case JobStatusImpl.RESULT:
        this._result = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class JobLogEntryImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static MESSAGE = 0;
  static LEVEL = 1;
  static TIMESTAMP = 2;
  // Private fields
  _message;
  _level;
  _timestamp;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return ActionApiPackage.Literals.JOB_LOG_ENTRY;
  }
  // Getters and Setters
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
        getFeature: () => this.eClass().getEStructuralFeature(JobLogEntryImpl.MESSAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => JobLogEntryImpl.MESSAGE,
        merge: () => false
      });
    }
  }
  get level() {
    return this._level;
  }
  set level(value) {
    const oldValue = this._level;
    this._level = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(JobLogEntryImpl.LEVEL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => JobLogEntryImpl.LEVEL,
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
        getFeature: () => this.eClass().getEStructuralFeature(JobLogEntryImpl.TIMESTAMP),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => JobLogEntryImpl.TIMESTAMP,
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
      case JobLogEntryImpl.MESSAGE:
        return this.message;
      case JobLogEntryImpl.LEVEL:
        return this.level;
      case JobLogEntryImpl.TIMESTAMP:
        return this.timestamp;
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
      case JobLogEntryImpl.MESSAGE:
        this.message = newValue;
        super.eSet(feature, newValue);
        break;
      case JobLogEntryImpl.LEVEL:
        this.level = newValue;
        super.eSet(feature, newValue);
        break;
      case JobLogEntryImpl.TIMESTAMP:
        this.timestamp = newValue;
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
      case JobLogEntryImpl.MESSAGE:
        return this._message !== void 0;
      case JobLogEntryImpl.LEVEL:
        return this._level !== void 0;
      case JobLogEntryImpl.TIMESTAMP:
        return this._timestamp !== void 0;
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
      case JobLogEntryImpl.MESSAGE:
        this._message = void 0;
        return;
      case JobLogEntryImpl.LEVEL:
        this._level = void 0;
        return;
      case JobLogEntryImpl.TIMESTAMP:
        this._timestamp = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class ActionResultImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static RESULT_STATUS = 0;
  static MESSAGE = 1;
  static ARTIFACTS = 2;
  static PROPOSED_ACTIONS = 3;
  // Private fields
  _resultStatus;
  _message;
  _artifacts = [];
  _proposedActions = [];
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return ActionApiPackage.Literals.ACTION_RESULT;
  }
  // Getters and Setters
  get resultStatus() {
    return this._resultStatus;
  }
  set resultStatus(value) {
    const oldValue = this._resultStatus;
    this._resultStatus = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ActionResultImpl.RESULT_STATUS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ActionResultImpl.RESULT_STATUS,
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
        getFeature: () => this.eClass().getEStructuralFeature(ActionResultImpl.MESSAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ActionResultImpl.MESSAGE,
        merge: () => false
      });
    }
  }
  get artifacts() {
    return this._artifacts;
  }
  set artifacts(value) {
    const oldValue = this._artifacts;
    this._artifacts = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ActionResultImpl.ARTIFACTS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ActionResultImpl.ARTIFACTS,
        merge: () => false
      });
    }
  }
  get proposedActions() {
    return this._proposedActions;
  }
  set proposedActions(value) {
    const oldValue = this._proposedActions;
    this._proposedActions = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ActionResultImpl.PROPOSED_ACTIONS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ActionResultImpl.PROPOSED_ACTIONS,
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
      case ActionResultImpl.RESULT_STATUS:
        return this.resultStatus;
      case ActionResultImpl.MESSAGE:
        return this.message;
      case ActionResultImpl.ARTIFACTS:
        return this.artifacts;
      case ActionResultImpl.PROPOSED_ACTIONS:
        return this.proposedActions;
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
      case ActionResultImpl.RESULT_STATUS:
        this.resultStatus = newValue;
        super.eSet(feature, newValue);
        break;
      case ActionResultImpl.MESSAGE:
        this.message = newValue;
        super.eSet(feature, newValue);
        break;
      case ActionResultImpl.ARTIFACTS:
        this.artifacts = newValue;
        super.eSet(feature, newValue);
        break;
      case ActionResultImpl.PROPOSED_ACTIONS:
        this.proposedActions = newValue;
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
      case ActionResultImpl.RESULT_STATUS:
        return this._resultStatus !== void 0;
      case ActionResultImpl.MESSAGE:
        return this._message !== void 0;
      case ActionResultImpl.ARTIFACTS:
        return this._artifacts !== void 0 && this._artifacts.length > 0;
      case ActionResultImpl.PROPOSED_ACTIONS:
        return this._proposedActions !== void 0 && this._proposedActions.length > 0;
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
      case ActionResultImpl.RESULT_STATUS:
        this._resultStatus = void 0;
        return;
      case ActionResultImpl.MESSAGE:
        this._message = void 0;
        return;
      case ActionResultImpl.ARTIFACTS:
        this._artifacts = [];
        return;
      case ActionResultImpl.PROPOSED_ACTIONS:
        this._proposedActions = [];
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class ProposedActionImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static COMMAND_ID = 0;
  static LABEL = 1;
  static DESCRIPTION = 2;
  static ARGS = 3;
  static AUTO_EXECUTE = 4;
  // Private fields
  _commandId;
  _label;
  _description;
  _args;
  _autoExecute;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return ActionApiPackage.Literals.PROPOSED_ACTION;
  }
  // Getters and Setters
  get commandId() {
    return this._commandId;
  }
  set commandId(value) {
    const oldValue = this._commandId;
    this._commandId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ProposedActionImpl.COMMAND_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ProposedActionImpl.COMMAND_ID,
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
        getFeature: () => this.eClass().getEStructuralFeature(ProposedActionImpl.LABEL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ProposedActionImpl.LABEL,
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
        getFeature: () => this.eClass().getEStructuralFeature(ProposedActionImpl.DESCRIPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ProposedActionImpl.DESCRIPTION,
        merge: () => false
      });
    }
  }
  get args() {
    return this._args;
  }
  set args(value) {
    const oldValue = this._args;
    this._args = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ProposedActionImpl.ARGS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ProposedActionImpl.ARGS,
        merge: () => false
      });
    }
  }
  get autoExecute() {
    return this._autoExecute;
  }
  set autoExecute(value) {
    const oldValue = this._autoExecute;
    this._autoExecute = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ProposedActionImpl.AUTO_EXECUTE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ProposedActionImpl.AUTO_EXECUTE,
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
      case ProposedActionImpl.COMMAND_ID:
        return this.commandId;
      case ProposedActionImpl.LABEL:
        return this.label;
      case ProposedActionImpl.DESCRIPTION:
        return this.description;
      case ProposedActionImpl.ARGS:
        return this.args;
      case ProposedActionImpl.AUTO_EXECUTE:
        return this.autoExecute;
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
      case ProposedActionImpl.COMMAND_ID:
        this.commandId = newValue;
        super.eSet(feature, newValue);
        break;
      case ProposedActionImpl.LABEL:
        this.label = newValue;
        super.eSet(feature, newValue);
        break;
      case ProposedActionImpl.DESCRIPTION:
        this.description = newValue;
        super.eSet(feature, newValue);
        break;
      case ProposedActionImpl.ARGS:
        this.args = newValue;
        super.eSet(feature, newValue);
        break;
      case ProposedActionImpl.AUTO_EXECUTE:
        this.autoExecute = newValue;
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
      case ProposedActionImpl.COMMAND_ID:
        return this._commandId !== void 0;
      case ProposedActionImpl.LABEL:
        return this._label !== void 0;
      case ProposedActionImpl.DESCRIPTION:
        return this._description !== void 0;
      case ProposedActionImpl.ARGS:
        return this._args !== void 0;
      case ProposedActionImpl.AUTO_EXECUTE:
        return this._autoExecute !== void 0;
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
      case ProposedActionImpl.COMMAND_ID:
        this._commandId = void 0;
        return;
      case ProposedActionImpl.LABEL:
        this._label = void 0;
        return;
      case ProposedActionImpl.DESCRIPTION:
        this._description = void 0;
        return;
      case ProposedActionImpl.ARGS:
        this._args = void 0;
        return;
      case ProposedActionImpl.AUTO_EXECUTE:
        this._autoExecute = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class ArtifactImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAME = 0;
  static ARTIFACT_TYPE = 1;
  static CONTENT = 2;
  static MIME_TYPE = 3;
  static VALIDATION_MESSAGES = 4;
  // Private fields
  _name;
  _artifactType;
  _content;
  _mimeType;
  _validationMessages = [];
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return ActionApiPackage.Literals.ARTIFACT;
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
        getFeature: () => this.eClass().getEStructuralFeature(ArtifactImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ArtifactImpl.NAME,
        merge: () => false
      });
    }
  }
  get artifactType() {
    return this._artifactType;
  }
  set artifactType(value) {
    const oldValue = this._artifactType;
    this._artifactType = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ArtifactImpl.ARTIFACT_TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ArtifactImpl.ARTIFACT_TYPE,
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
        getFeature: () => this.eClass().getEStructuralFeature(ArtifactImpl.CONTENT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ArtifactImpl.CONTENT,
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
        getFeature: () => this.eClass().getEStructuralFeature(ArtifactImpl.MIME_TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ArtifactImpl.MIME_TYPE,
        merge: () => false
      });
    }
  }
  get validationMessages() {
    return this._validationMessages;
  }
  set validationMessages(value) {
    const oldValue = this._validationMessages;
    this._validationMessages = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ArtifactImpl.VALIDATION_MESSAGES),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ArtifactImpl.VALIDATION_MESSAGES,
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
      case ArtifactImpl.NAME:
        return this.name;
      case ArtifactImpl.ARTIFACT_TYPE:
        return this.artifactType;
      case ArtifactImpl.CONTENT:
        return this.content;
      case ArtifactImpl.MIME_TYPE:
        return this.mimeType;
      case ArtifactImpl.VALIDATION_MESSAGES:
        return this.validationMessages;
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
      case ArtifactImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case ArtifactImpl.ARTIFACT_TYPE:
        this.artifactType = newValue;
        super.eSet(feature, newValue);
        break;
      case ArtifactImpl.CONTENT:
        this.content = newValue;
        super.eSet(feature, newValue);
        break;
      case ArtifactImpl.MIME_TYPE:
        this.mimeType = newValue;
        super.eSet(feature, newValue);
        break;
      case ArtifactImpl.VALIDATION_MESSAGES:
        this.validationMessages = newValue;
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
      case ArtifactImpl.NAME:
        return this._name !== void 0;
      case ArtifactImpl.ARTIFACT_TYPE:
        return this._artifactType !== void 0;
      case ArtifactImpl.CONTENT:
        return this._content !== void 0;
      case ArtifactImpl.MIME_TYPE:
        return this._mimeType !== void 0;
      case ArtifactImpl.VALIDATION_MESSAGES:
        return this._validationMessages !== void 0 && this._validationMessages.length > 0;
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
      case ArtifactImpl.NAME:
        this._name = void 0;
        return;
      case ArtifactImpl.ARTIFACT_TYPE:
        this._artifactType = void 0;
        return;
      case ArtifactImpl.CONTENT:
        this._content = void 0;
        return;
      case ArtifactImpl.MIME_TYPE:
        this._mimeType = void 0;
        return;
      case ArtifactImpl.VALIDATION_MESSAGES:
        this._validationMessages = [];
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class ValidationMessageImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static SEVERITY = 0;
  static MESSAGE = 1;
  static OBJECT_URI = 2;
  static CLASS_NAME = 3;
  static FEATURE_NAME = 4;
  // Private fields
  _severity;
  _message;
  _objectUri;
  _className;
  _featureName;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return ActionApiPackage.Literals.VALIDATION_MESSAGE;
  }
  // Getters and Setters
  get severity() {
    return this._severity;
  }
  set severity(value) {
    const oldValue = this._severity;
    this._severity = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ValidationMessageImpl.SEVERITY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ValidationMessageImpl.SEVERITY,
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
        getFeature: () => this.eClass().getEStructuralFeature(ValidationMessageImpl.MESSAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ValidationMessageImpl.MESSAGE,
        merge: () => false
      });
    }
  }
  get objectUri() {
    return this._objectUri;
  }
  set objectUri(value) {
    const oldValue = this._objectUri;
    this._objectUri = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ValidationMessageImpl.OBJECT_URI),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ValidationMessageImpl.OBJECT_URI,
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
        getFeature: () => this.eClass().getEStructuralFeature(ValidationMessageImpl.CLASS_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ValidationMessageImpl.CLASS_NAME,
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
        getFeature: () => this.eClass().getEStructuralFeature(ValidationMessageImpl.FEATURE_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ValidationMessageImpl.FEATURE_NAME,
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
      case ValidationMessageImpl.SEVERITY:
        return this.severity;
      case ValidationMessageImpl.MESSAGE:
        return this.message;
      case ValidationMessageImpl.OBJECT_URI:
        return this.objectUri;
      case ValidationMessageImpl.CLASS_NAME:
        return this.className;
      case ValidationMessageImpl.FEATURE_NAME:
        return this.featureName;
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
      case ValidationMessageImpl.SEVERITY:
        this.severity = newValue;
        super.eSet(feature, newValue);
        break;
      case ValidationMessageImpl.MESSAGE:
        this.message = newValue;
        super.eSet(feature, newValue);
        break;
      case ValidationMessageImpl.OBJECT_URI:
        this.objectUri = newValue;
        super.eSet(feature, newValue);
        break;
      case ValidationMessageImpl.CLASS_NAME:
        this.className = newValue;
        super.eSet(feature, newValue);
        break;
      case ValidationMessageImpl.FEATURE_NAME:
        this.featureName = newValue;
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
      case ValidationMessageImpl.SEVERITY:
        return this._severity !== void 0;
      case ValidationMessageImpl.MESSAGE:
        return this._message !== void 0;
      case ValidationMessageImpl.OBJECT_URI:
        return this._objectUri !== void 0;
      case ValidationMessageImpl.CLASS_NAME:
        return this._className !== void 0;
      case ValidationMessageImpl.FEATURE_NAME:
        return this._featureName !== void 0;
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
      case ValidationMessageImpl.SEVERITY:
        this._severity = void 0;
        return;
      case ValidationMessageImpl.MESSAGE:
        this._message = void 0;
        return;
      case ValidationMessageImpl.OBJECT_URI:
        this._objectUri = void 0;
        return;
      case ValidationMessageImpl.CLASS_NAME:
        this._className = void 0;
        return;
      case ValidationMessageImpl.FEATURE_NAME:
        this._featureName = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class ActionApiFactory extends BasicEFactory {
  // Singleton instance
  static eINSTANCE = new ActionApiFactory();
  constructor() {
    super();
    this.setEPackage(ActionApiPackage.eINSTANCE);
  }
  /**
   * Create a new ServiceCapabilities instance
   */
  createServiceCapabilities() {
    return new ServiceCapabilitiesImpl();
  }
  /**
   * Create a new Endpoint instance
   */
  createEndpoint() {
    return new EndpointImpl();
  }
  /**
   * Create a new EndpointParameter instance
   */
  createEndpointParameter() {
    return new EndpointParameterImpl();
  }
  /**
   * Create a new JobManagement instance
   */
  createJobManagement() {
    return new JobManagementImpl();
  }
  /**
   * Create a new JobStatus instance
   */
  createJobStatus() {
    return new JobStatusImpl();
  }
  /**
   * Create a new JobLogEntry instance
   */
  createJobLogEntry() {
    return new JobLogEntryImpl();
  }
  /**
   * Create a new ActionResult instance
   */
  createActionResult() {
    return new ActionResultImpl();
  }
  /**
   * Create a new ProposedAction instance
   */
  createProposedAction() {
    return new ProposedActionImpl();
  }
  /**
   * Create a new Artifact instance
   */
  createArtifact() {
    return new ArtifactImpl();
  }
  /**
   * Create a new ValidationMessage instance
   */
  createValidationMessage() {
    return new ValidationMessageImpl();
  }
  /**
   * Create an instance of the given class
   */
  create(eClass) {
    switch (eClass.getName()) {
      case "ServiceCapabilities":
        return this.createServiceCapabilities();
      case "Endpoint":
        return this.createEndpoint();
      case "EndpointParameter":
        return this.createEndpointParameter();
      case "JobManagement":
        return this.createJobManagement();
      case "JobStatus":
        return this.createJobStatus();
      case "JobLogEntry":
        return this.createJobLogEntry();
      case "ActionResult":
        return this.createActionResult();
      case "ProposedAction":
        return this.createProposedAction();
      case "Artifact":
        return this.createArtifact();
      case "ValidationMessage":
        return this.createValidationMessage();
      default:
        throw new Error(`Unknown class: ${eClass.getName()}`);
    }
  }
}

let resourceSet = null;
let resourceCounter = 0;
let _canonicalRegistry = null;
function setCanonicalPackageRegistry(registry) {
  _canonicalRegistry = registry;
}
function getResourceSet() {
  if (!resourceSet) {
    resourceSet = _canonicalRegistry ? new BasicResourceSet(_canonicalRegistry) : new BasicResourceSet();
    const pkg = ActionApiPackage.eINSTANCE;
    if (!pkg.getEFactoryInstance()) {
      pkg.setEFactoryInstance(ActionApiFactory.eINSTANCE);
    }
    const registry = resourceSet.getPackageRegistry();
    registry.set(ActionApiPackage.eNS_URI, pkg);
    EPackageRegistry.INSTANCE.set(ActionApiPackage.eNS_URI, pkg);
    if (_canonicalRegistry && _canonicalRegistry !== EPackageRegistry.INSTANCE) {
      _canonicalRegistry.set(ActionApiPackage.eNS_URI, pkg);
    }
  }
  return resourceSet;
}
function parseActionApiXmi(xmiString) {
  if (!xmiString || xmiString.trim() === "") return [];
  const rs = getResourceSet();
  const uri = URI.createURI(`actionapi://response/${++resourceCounter}.xmi`);
  const resource = new XMIResource(uri);
  rs.getResources().push(resource);
  resource.setResourceSet(rs);
  resource.loadFromString(xmiString);
  const contents = resource.getContents();
  const result = typeof contents.toArray === "function" ? contents.toArray() : Array.from(contents);
  const idx = rs.getResources().indexOf(resource);
  if (idx >= 0) rs.getResources().splice(idx, 1);
  return result;
}
function parseCapabilitiesXmi(xmiString) {
  const objects = parseActionApiXmi(xmiString);
  if (objects.length === 0) return null;
  return objects[0];
}
function parseJobStatusXmi(xmiString) {
  const objects = parseActionApiXmi(xmiString);
  if (objects.length === 0) return null;
  return objects[0];
}
function initActionApiPackage() {
  getResourceSet();
}

const tokenStore = /* @__PURE__ */ new Map();
let pendingFlow = null;
const refreshTimers = /* @__PURE__ */ new Map();
function generateCodeVerifier() {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return base64url(array);
}
async function generateCodeChallenge(verifier) {
  const data = new TextEncoder().encode(verifier);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return base64url(new Uint8Array(hash));
}
function base64url(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function generateState() {
  const array = new Uint8Array(16);
  crypto.getRandomValues(array);
  return base64url(array);
}
function extractOAuth2Config(auth) {
  const get = (name) => {
    if (auth[name] !== void 0) return auth[name];
    if (typeof auth.eGet === "function" && typeof auth.eClass === "function") {
      const f = auth.eClass().getEStructuralFeature?.(name);
      if (f) return auth.eGet(f);
    }
    return void 0;
  };
  const authorizationEndpoint = get("authorizationEndpoint");
  const tokenEndpoint = get("tokenEndpoint");
  const clientId = get("clientId");
  if (!authorizationEndpoint || !tokenEndpoint || !clientId) return null;
  return {
    authorizationEndpoint,
    tokenEndpoint,
    clientId,
    scopes: get("scopes") || "openid profile email",
    logoutEndpoint: get("logoutEndpoint")
  };
}
function getAccessToken(config) {
  const tokenSet = tokenStore.get(config.tokenEndpoint);
  if (!tokenSet) return null;
  if (tokenSet.expiresAt > Date.now() / 1e3 + 30) {
    return tokenSet.accessToken;
  }
  return null;
}
function isAuthenticated(config) {
  const tokenSet = tokenStore.get(config.tokenEndpoint);
  if (!tokenSet) return false;
  return tokenSet.expiresAt > Date.now() / 1e3 + 30 || !!tokenSet.refreshToken;
}
async function ensureAccessToken(config) {
  const cached = getAccessToken(config);
  if (cached) return cached;
  const tokenSet = tokenStore.get(config.tokenEndpoint);
  if (tokenSet?.refreshToken) {
    const refreshed = await refreshAccessToken(config, tokenSet.refreshToken);
    if (refreshed) return refreshed;
  }
  return null;
}
async function startAuthFlow(config) {
  const codeVerifier = generateCodeVerifier();
  const codeChallenge = await generateCodeChallenge(codeVerifier);
  const state = generateState();
  const redirectUri = `${window.location.origin}/oauth2-callback.html`;
  const params = new URLSearchParams({
    response_type: "code",
    client_id: config.clientId,
    redirect_uri: redirectUri,
    scope: config.scopes || "openid profile email",
    state,
    code_challenge: codeChallenge,
    code_challenge_method: "S256"
  });
  const authUrl = `${config.authorizationEndpoint}?${params.toString()}`;
  return new Promise((resolve) => {
    pendingFlow = { codeVerifier, state, redirectUri, config, resolve };
    const width = 500;
    const height = 650;
    const left = window.screenX + (window.outerWidth - width) / 2;
    const top = window.screenY + (window.outerHeight - height) / 2;
    const popup = window.open(
      authUrl,
      "oauth2-login",
      `width=${width},height=${height},left=${left},top=${top},menubar=no,toolbar=no`
    );
    if (!popup) {
      console.warn("[OAuth2] Popup blocked, using redirect flow");
      sessionStorage.setItem("oauth2_pending", JSON.stringify({
        codeVerifier,
        state,
        redirectUri,
        tokenEndpoint: config.tokenEndpoint,
        clientId: config.clientId
      }));
      window.location.href = authUrl;
      return;
    }
    const pollTimer = setInterval(() => {
      if (popup.closed) {
        clearInterval(pollTimer);
        if (pendingFlow) {
          pendingFlow = null;
          resolve(null);
        }
      }
    }, 500);
  });
}
async function handleCallback(code, state, config) {
  if (pendingFlow && pendingFlow.state === state) {
    const { codeVerifier, redirectUri, config: flowConfig, resolve } = pendingFlow;
    pendingFlow = null;
    const effectiveConfig = config || flowConfig;
    const token = await exchangeCode(effectiveConfig, code, codeVerifier, redirectUri);
    resolve(token);
    return token;
  }
  const stored = sessionStorage.getItem("oauth2_pending");
  if (stored) {
    sessionStorage.removeItem("oauth2_pending");
    const flow = JSON.parse(stored);
    if (flow.state !== state) {
      console.error("[OAuth2] State mismatch in redirect callback");
      return null;
    }
    const redirectConfig = config || {
      authorizationEndpoint: "",
      // not needed for exchange
      tokenEndpoint: flow.tokenEndpoint,
      clientId: flow.clientId
    };
    return exchangeCode(redirectConfig, code, flow.codeVerifier, flow.redirectUri);
  }
  console.error("[OAuth2] No pending flow found for callback");
  return null;
}
async function exchangeCode(config, code, codeVerifier, redirectUri) {
  try {
    const resp = await fetch(config.tokenEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        client_id: config.clientId,
        code,
        redirect_uri: redirectUri,
        code_verifier: codeVerifier
      })
    });
    if (!resp.ok) {
      const errorText = await resp.text().catch(() => "");
      console.error("[OAuth2] Token exchange failed:", resp.status, errorText);
      return null;
    }
    const json = await resp.json();
    storeTokens(config, json);
    return json.access_token;
  } catch (e) {
    console.error("[OAuth2] Token exchange error:", e.message);
    return null;
  }
}
async function refreshAccessToken(config, refreshToken) {
  try {
    const resp = await fetch(config.tokenEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        client_id: config.clientId,
        refresh_token: refreshToken
      })
    });
    if (!resp.ok) {
      console.warn("[OAuth2] Token refresh failed:", resp.status);
      tokenStore.delete(config.tokenEndpoint);
      return null;
    }
    const json = await resp.json();
    storeTokens(config, json);
    return json.access_token;
  } catch (e) {
    console.error("[OAuth2] Token refresh error:", e.message);
    tokenStore.delete(config.tokenEndpoint);
    return null;
  }
}
function storeTokens(config, tokenResponse) {
  const tokenSet = {
    accessToken: tokenResponse.access_token,
    refreshToken: tokenResponse.refresh_token,
    expiresAt: Date.now() / 1e3 + (tokenResponse.expires_in || 300),
    scope: tokenResponse.scope || ""
  };
  tokenStore.set(config.tokenEndpoint, tokenSet);
  const existingTimer = refreshTimers.get(config.tokenEndpoint);
  if (existingTimer) clearTimeout(existingTimer);
  if (tokenSet.refreshToken) {
    const refreshIn = Math.max((tokenResponse.expires_in || 300) - 60, 10) * 1e3;
    const timer = setTimeout(async () => {
      await refreshAccessToken(config, tokenSet.refreshToken);
    }, refreshIn);
    refreshTimers.set(config.tokenEndpoint, timer);
  }
}
function logout(config) {
  tokenStore.delete(config.tokenEndpoint);
  const timer = refreshTimers.get(config.tokenEndpoint);
  if (timer) {
    clearTimeout(timer);
    refreshTimers.delete(config.tokenEndpoint);
  }
  if (config.logoutEndpoint) {
    const params = new URLSearchParams({
      client_id: config.clientId,
      post_logout_redirect_uri: window.location.origin
    });
    window.open(`${config.logoutEndpoint}?${params}`, "_blank");
  }
}
function getUserInfo(config) {
  const tokenSet = tokenStore.get(config.tokenEndpoint);
  if (!tokenSet) return null;
  try {
    const parts = tokenSet.accessToken.split(".");
    if (parts.length !== 3) return null;
    const payload = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));
    return {
      sub: payload.sub,
      name: payload.name || payload.preferred_username,
      email: payload.email,
      roles: payload.realm_access?.roles
    };
  } catch {
    return null;
  }
}

const OAuth2Service = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  ensureAccessToken,
  extractOAuth2Config,
  getAccessToken,
  getUserInfo,
  handleCallback,
  isAuthenticated,
  logout,
  startAuthFlow
}, Symbol.toStringTag, { value: 'Module' }));

function feat$1(obj, name) {
  if (obj[name] !== void 0) return obj[name];
  if (obj.eClass && obj.eGet) {
    const features = obj.eClass().getEAllStructuralFeatures?.() || obj.eClass().getEStructuralFeatures?.() || [];
    for (const f of features) {
      if (f.getName() === name) return obj.eGet(f);
    }
  }
  return void 0;
}
function toArray$1(val) {
  if (!val) return [];
  if (Array.isArray(val)) return val;
  if (typeof val.toArray === "function") return val.toArray();
  if (typeof val[Symbol.iterator] === "function") return Array.from(val);
  return [];
}
class AsyncPoller {
  abortController;
  timerId = null;
  startTime;
  config;
  constructor(config) {
    this.config = config;
    this.abortController = new AbortController();
    this.startTime = Date.now();
  }
  async getAuthHeaders() {
    const headers = {
      "Accept": "application/xmi, application/xml, application/json"
    };
    const auth = this.config.authConfig;
    if (auth) {
      const authType = auth.authType || auth;
      if (authType === "OAUTH2") {
        const oauthConfig = extractOAuth2Config(auth);
        if (oauthConfig) {
          const token = await ensureAccessToken(oauthConfig);
          if (token) headers["Authorization"] = `Bearer ${token}`;
        }
      } else if (authType === "BEARER" && auth.credentialRef) {
        headers["Authorization"] = `Bearer ${auth.credentialRef}`;
      } else if (authType === "API_KEY" && auth.credentialRef) {
        headers[auth.apiKeyHeader || "X-API-Key"] = auth.credentialRef;
      }
    }
    return headers;
  }
  start() {
    this.poll();
  }
  stop() {
    this.abortController.abort();
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }
  async cancel() {
    this.stop();
    const store = useJobStore();
    try {
      const headers = await this.getAuthHeaders();
      await fetch(this.config.cancelUrl, {
        method: "DELETE",
        headers,
        signal: AbortSignal.timeout(5e3)
      });
    } catch {
    }
    store.cancelJob(this.config.localJobId);
  }
  async poll() {
    if (this.abortController.signal.aborted) return;
    const store = useJobStore();
    if (Date.now() - this.startTime > this.config.maxJobDurationMs) {
      store.updateJob(this.config.localJobId, {
        status: "FAILED",
        progressMessage: "Job timed out",
        completedAt: /* @__PURE__ */ new Date()
      });
      await this.cancelRemote();
      return;
    }
    try {
      const headers = await this.getAuthHeaders();
      const response = await fetch(this.config.statusUrl, {
        headers,
        signal: this.abortController.signal
      });
      if (!response.ok) {
        this.scheduleNext();
        return;
      }
      const status = await this.parseStatusResponse(response);
      if (!status) {
        this.scheduleNext();
        return;
      }
      store.updateJob(this.config.localJobId, {
        status: status.status,
        progress: status.progress,
        progressMessage: status.progressMessage,
        logs: status.logs || []
      });
      if (status.status === "COMPLETED") {
        await this.fetchResult();
        return;
      }
      if (status.status === "FAILED" || status.status === "CANCELED") {
        store.updateJob(this.config.localJobId, { completedAt: /* @__PURE__ */ new Date() });
        return;
      }
      this.scheduleNext();
    } catch (err) {
      if (err.name === "AbortError") return;
      this.scheduleNext();
    }
  }
  /**
   * Parse status response — XMI or JSON depending on content-type
   */
  async parseStatusResponse(response) {
    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("xml") || contentType.includes("xmi")) {
      const xmi = await response.text();
      const eObj = parseJobStatusXmi(xmi);
      if (!eObj) return null;
      return this.jobStatusEObjectToResponse(eObj);
    }
    return await response.json();
  }
  jobStatusEObjectToResponse(eObj) {
    return {
      jobId: feat$1(eObj, "jobId"),
      status: feat$1(eObj, "status"),
      progress: parseInt(feat$1(eObj, "progress"), 10) || 0,
      progressMessage: feat$1(eObj, "progressMessage"),
      startedAt: feat$1(eObj, "startedAt"),
      logs: toArray$1(feat$1(eObj, "logs")).map((l) => ({
        message: feat$1(l, "message"),
        level: feat$1(l, "level"),
        timestamp: feat$1(l, "timestamp")
      }))
    };
  }
  async fetchResult() {
    const store = useJobStore();
    try {
      const headers = await this.getAuthHeaders();
      const response = await fetch(this.config.resultUrl, {
        headers,
        signal: AbortSignal.timeout(3e4)
      });
      if (!response.ok) {
        store.updateJob(this.config.localJobId, { completedAt: /* @__PURE__ */ new Date() });
        return;
      }
      const contentType = response.headers.get("content-type") || "";
      let actionResult = null;
      if (contentType.includes("xml") || contentType.includes("xmi")) {
        const xmi = await response.text();
        const eObj = parseJobStatusXmi(xmi);
        if (eObj) {
          const resultObj = feat$1(eObj, "result");
          if (resultObj) {
            actionResult = this.extractActionResult(resultObj);
          }
        }
      } else {
        actionResult = await response.json();
      }
      if (actionResult) {
        store.updateJob(this.config.localJobId, {
          result: actionResult,
          completedAt: /* @__PURE__ */ new Date()
        });
        const proposedActions = actionResult.proposedActions;
        if (proposedActions?.length > 0 && this.config.eventBus) {
          this.config.eventBus.emit("action:proposedActions", {
            actionId: this.config.actionId,
            jobId: this.config.localJobId,
            resultStatus: actionResult.status || "SUCCESS",
            resultMessage: actionResult.logs?.[0]?.message || "Action completed",
            proposedActions,
            artifacts: actionResult.artifacts || []
          });
        }
      } else {
        store.updateJob(this.config.localJobId, { completedAt: /* @__PURE__ */ new Date() });
      }
    } catch {
      store.updateJob(this.config.localJobId, { completedAt: /* @__PURE__ */ new Date() });
    }
  }
  extractActionResult(resultObj) {
    const status = feat$1(resultObj, "resultStatus") || "SUCCESS";
    const message = feat$1(resultObj, "message") || "";
    const artifacts = toArray$1(feat$1(resultObj, "artifacts")).map((a) => {
      const artifactType = feat$1(a, "artifactType") || "XMI";
      const art = {
        type: artifactType,
        name: feat$1(a, "name") || "result",
        data: feat$1(a, "content")
      };
      if (artifactType === "XMI") {
        art.xmiContent = feat$1(a, "content");
      }
      if (artifactType === "VALIDATION_MESSAGES") {
        art.messages = toArray$1(feat$1(a, "validationMessages")).map((vm) => ({
          severity: feat$1(vm, "severity") || "INFO",
          message: feat$1(vm, "message") || "",
          objectUri: feat$1(vm, "objectUri"),
          className: feat$1(vm, "className"),
          featureName: feat$1(vm, "featureName")
        }));
      }
      return art;
    });
    const proposedActions = toArray$1(feat$1(resultObj, "proposedActions")).map((pa) => ({
      commandId: feat$1(pa, "commandId") || "",
      label: feat$1(pa, "label") || "",
      description: feat$1(pa, "description"),
      args: feat$1(pa, "args"),
      autoExecute: feat$1(pa, "autoExecute") === "true" || feat$1(pa, "autoExecute") === true
    }));
    const statusMap = { "SUCCESS": "SUCCESS", "WARNING": "WARNING", "ERROR": "ERROR" };
    return {
      status: statusMap[status] || "SUCCESS",
      logs: message ? [{ message, level: "INFO", timestamp: /* @__PURE__ */ new Date() }] : [],
      artifacts,
      ...proposedActions.length > 0 ? { proposedActions } : {}
    };
  }
  async cancelRemote() {
    try {
      const headers = await this.getAuthHeaders();
      await fetch(this.config.cancelUrl, {
        method: "DELETE",
        headers,
        signal: AbortSignal.timeout(5e3)
      });
    } catch {
    }
  }
  scheduleNext() {
    if (this.abortController.signal.aborted) return;
    this.timerId = setTimeout(() => this.poll(), this.config.pollIntervalMs);
  }
}

var __getOwnPropDesc$3 = Object.getOwnPropertyDescriptor;
var __decorateClass$3 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$3(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
var __decorateParam$1 = (index, decorator) => (target, key) => decorator(target, key, index);
let jobCounter = 0;
let ActionManagerImpl = class {
  registry;
  internalExecutor = null;
  remoteExecutor = null;
  eventBus = null;
  activePollers = /* @__PURE__ */ new Map();
  constructor(registry) {
    this.registry = registry;
  }
  setInternalExecutor(executor) {
    this.internalExecutor = executor;
  }
  setRemoteExecutor(executor) {
    this.remoteExecutor = executor;
  }
  setEventBus(eventBus) {
    this.eventBus = eventBus;
  }
  canExecute(actionId, context) {
    const registered = this.registry.getAction(actionId);
    if (!registered) return false;
    const def = registered.definition;
    if (def.enabled === false) return false;
    return true;
  }
  async execute(actionId, context, params) {
    const registered = this.registry.getAction(actionId);
    if (!registered) {
      return this.errorResult(`Action not found: ${actionId}`);
    }
    const def = registered.definition;
    const store = useJobStore();
    const jobId = `job-${++jobCounter}-${Date.now()}`;
    const job = {
      id: jobId,
      actionId,
      actionLabel: def.label || actionId,
      status: "QUEUED",
      progress: 0,
      progressMessage: "",
      startedAt: /* @__PURE__ */ new Date(),
      completedAt: null,
      logs: [],
      result: null,
      remoteJobId: null,
      asyncConfig: def.asyncConfig || null,
      cancelFn: null
    };
    store.addJob(job);
    this.eventBus?.emit("action:started", { actionId, jobId, context });
    try {
      const input = this.collectInput(def, context);
      const isRemote = def.eClass?.().getName?.() === "RemoteAction" || def.endpointUrl;
      const isAsync = def.executionMode === "ASYNC" && def.asyncConfig && isRemote;
      store.updateJob(jobId, { status: "RUNNING" });
      if (isAsync && this.remoteExecutor) {
        return await this.executeAsync(jobId, def, input, params || {});
      } else if (isRemote && this.remoteExecutor) {
        return await this.executeSync(jobId, actionId, def, input, params || {}, "remote");
      } else if (!isRemote && this.internalExecutor) {
        return await this.executeSync(jobId, actionId, def, input, params || {}, "internal");
      } else {
        const result = this.errorResult(`No executor available for action: ${actionId}`);
        store.updateJob(jobId, { status: "FAILED", result, completedAt: /* @__PURE__ */ new Date() });
        return result;
      }
    } catch (error) {
      const result = this.errorResult(error.message || String(error));
      store.updateJob(jobId, { status: "FAILED", result, completedAt: /* @__PURE__ */ new Date() });
      this.eventBus?.emit("action:failed", { actionId, jobId, error });
      return result;
    }
  }
  async executeSync(jobId, actionId, def, input, params, mode) {
    const store = useJobStore();
    let result;
    if (mode === "remote") {
      result = await this.remoteExecutor.execute(def, input, params);
    } else {
      const handlerId = def.handlerId || def.actionId;
      result = await this.internalExecutor.execute(handlerId, {
        input,
        parameters: params,
        actionId
      });
    }
    const finalStatus = result.status === "SUCCESS" || result.status === "WARNING" ? "COMPLETED" : "FAILED";
    store.updateJob(jobId, {
      status: finalStatus,
      progress: 100,
      result,
      completedAt: /* @__PURE__ */ new Date(),
      logs: result.logs.map((l) => ({ message: l.message, level: l.level, timestamp: l.timestamp.toISOString() }))
    });
    this.eventBus?.emit("action:completed", { actionId, jobId, result });
    if (result.proposedActions && result.proposedActions.length > 0) {
      this.eventBus?.emit("action:proposedActions", {
        actionId,
        jobId,
        resultStatus: result.status,
        resultMessage: result.logs[0]?.message || `Action ${actionId} completed`,
        proposedActions: result.proposedActions,
        artifacts: result.artifacts
      });
    }
    return result;
  }
  async executeAsync(jobId, def, input, params) {
    const store = useJobStore();
    const asyncConfig = def.asyncConfig;
    const response = await this.remoteExecutor.executeAsync(def, input, params);
    if ("status" in response) {
      const result = response;
      const finalStatus = result.status === "SUCCESS" || result.status === "WARNING" ? "COMPLETED" : "FAILED";
      store.updateJob(jobId, { status: finalStatus, progress: 100, result, completedAt: /* @__PURE__ */ new Date() });
      return result;
    }
    const remoteJobId = response.jobId;
    const statusUrl = asyncConfig.statusEndpoint.replace("{jobId}", remoteJobId);
    const cancelUrl = asyncConfig.cancelEndpoint.replace("{jobId}", remoteJobId);
    const resultUrl = asyncConfig.resultEndpoint.replace("{jobId}", remoteJobId);
    const poller = new AsyncPoller({
      statusUrl,
      cancelUrl,
      resultUrl,
      pollIntervalMs: asyncConfig.pollIntervalMs || 2e3,
      maxJobDurationMs: asyncConfig.maxJobDurationMs || 3e5,
      jobId: remoteJobId,
      localJobId: jobId,
      actionId: def.actionId,
      eventBus: this.eventBus,
      authConfig: def.authConfig
    });
    this.activePollers.set(jobId, poller);
    store.updateJob(jobId, {
      remoteJobId,
      cancelFn: () => {
        poller.cancel();
        this.activePollers.delete(jobId);
      }
    });
    poller.start();
    return {
      status: "SUCCESS",
      logs: [{ message: `Async job started: ${remoteJobId}`, level: "INFO", timestamp: /* @__PURE__ */ new Date() }],
      artifacts: []
    };
  }
  collectInput(def, context) {
    return {
      primaryObject: context.selectedObject,
      additionalObjects: context.selectedObjects || [],
      context
    };
  }
  errorResult(message) {
    return {
      status: "ERROR",
      logs: [{
        message,
        level: "ERROR",
        timestamp: /* @__PURE__ */ new Date()
      }],
      artifacts: []
    };
  }
};
ActionManagerImpl = __decorateClass$3([
  injectable(),
  singleton(),
  __decorateParam$1(0, inject("gene.action.registry"))
], ActionManagerImpl);

var __getOwnPropDesc$2 = Object.getOwnPropertyDescriptor;
var __decorateClass$2 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$2(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let InternalExecutorImpl = class {
  handlers = /* @__PURE__ */ new Map();
  registerHandler(handlerId, handler) {
    this.handlers.set(handlerId, handler);
    console.log(`[InternalExecutor] Handler registered: ${handlerId}`);
  }
  unregisterHandler(handlerId) {
    this.handlers.delete(handlerId);
    console.log(`[InternalExecutor] Handler unregistered: ${handlerId}`);
  }
  hasHandler(handlerId) {
    return this.handlers.has(handlerId);
  }
  getRegisteredHandlerIds() {
    return Array.from(this.handlers.keys());
  }
  async execute(handlerId, context) {
    const handler = this.handlers.get(handlerId);
    if (!handler) {
      return {
        status: "ERROR",
        logs: [{
          message: `Handler not found: ${handlerId}`,
          level: "ERROR",
          timestamp: /* @__PURE__ */ new Date()
        }],
        artifacts: []
      };
    }
    try {
      return await handler.execute(context);
    } catch (error) {
      return {
        status: "ERROR",
        logs: [{
          message: `Handler execution failed: ${error.message || String(error)}`,
          detail: error.stack,
          level: "ERROR",
          timestamp: /* @__PURE__ */ new Date()
        }],
        artifacts: []
      };
    }
  }
};
InternalExecutorImpl = __decorateClass$2([
  injectable(),
  singleton()
], InternalExecutorImpl);

var __getOwnPropDesc$1 = Object.getOwnPropertyDescriptor;
var __decorateClass$1 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$1(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
let RemoteExecutorImpl = class {
  async execute(action, input, params) {
    const url = this.buildUrl(action, input, params);
    const method = action.httpMethod || "POST";
    const headers = await this.buildHeaders(action);
    const body = this.buildBody(action, input, params);
    const timeoutMs = action.readTimeoutMs || 3e4;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const maxRetries = action.retryConfig?.maxRetries ?? 0;
      let lastError = null;
      for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
          const response = await fetch(url, {
            method,
            headers,
            body: method !== "GET" ? body : void 0,
            signal: controller.signal
          });
          clearTimeout(timeoutId);
          if (!response.ok) {
            const retryOn = action.retryConfig?.retryOnStatus || [];
            if (retryOn.includes(response.status) && attempt < maxRetries) {
              const delay = (action.retryConfig?.retryDelayMs || 1e3) * Math.pow(action.retryConfig?.backoffMultiplier || 2, attempt);
              await new Promise((r) => setTimeout(r, delay));
              continue;
            }
            const errorText = await response.text().catch(() => "");
            return {
              status: "ERROR",
              logs: [{
                message: `HTTP ${response.status}: ${response.statusText}`,
                detail: errorText,
                level: "ERROR",
                timestamp: /* @__PURE__ */ new Date()
              }],
              artifacts: []
            };
          }
          return await this.parseResponse(response, action);
        } catch (e) {
          lastError = e;
          if (e.name === "AbortError") break;
          if (attempt < maxRetries) {
            const delay = (action.retryConfig?.retryDelayMs || 1e3) * Math.pow(action.retryConfig?.backoffMultiplier || 2, attempt);
            await new Promise((r) => setTimeout(r, delay));
          }
        }
      }
      clearTimeout(timeoutId);
      return {
        status: "ERROR",
        logs: [{
          message: lastError?.name === "AbortError" ? "Request timeout" : `Network error: ${lastError?.message}`,
          level: "ERROR",
          timestamp: /* @__PURE__ */ new Date()
        }],
        artifacts: []
      };
    } finally {
      clearTimeout(timeoutId);
    }
  }
  buildUrl(action, input, params) {
    let url = action.endpointUrl || "";
    if (input.primaryObject) {
      const eClass = input.primaryObject.eClass();
      url = url.replace("{className}", eClass.getName() || "");
      url = url.replace("{nsUri}", eClass.getEPackage()?.getNsURI() || "");
    }
    url = url.replace("{perspectiveId}", input.context.perspectiveId || "");
    if (action.serialization === "QUERY_PARAMS") {
      const searchParams = new URLSearchParams();
      for (const [key, value] of Object.entries(params)) {
        if (value !== void 0 && value !== null) {
          searchParams.set(key, String(value));
        }
      }
      const qs = searchParams.toString();
      if (qs) url += (url.includes("?") ? "&" : "?") + qs;
    }
    return url;
  }
  async buildHeaders(action) {
    const headers = {};
    if (action.contentType) {
      headers["Content-Type"] = action.contentType;
    } else if (action.serialization === "JSON_BODY") {
      headers["Content-Type"] = "application/json";
    } else if (action.serialization === "XMI_BODY") {
      headers["Content-Type"] = "application/xml";
    }
    headers["Accept"] = "application/json, application/xml, text/plain, */*";
    if (action.authConfig) {
      await this.applyAuth(headers, action.authConfig);
    } else {
      console.log("[RemoteExecutor] No authConfig on action:", action.actionId || action.label);
    }
    return headers;
  }
  async applyAuth(headers, auth) {
    const authType = auth.authType || auth;
    console.log("[RemoteExecutor] applyAuth:", authType, auth);
    switch (authType) {
      case "BEARER":
        if (auth.credentialRef) {
          headers["Authorization"] = `Bearer ${auth.credentialRef}`;
        }
        break;
      case "API_KEY":
        if (auth.credentialRef) {
          headers[auth.apiKeyHeader || "X-API-Key"] = auth.credentialRef;
        }
        break;
      case "BASIC":
        if (auth.credentialRef) {
          headers["Authorization"] = `Basic ${btoa(auth.credentialRef)}`;
        }
        break;
      case "OAUTH2": {
        const config = extractOAuth2Config(auth);
        if (!config) break;
        let token = await ensureAccessToken(config);
        if (!token) {
          token = await startAuthFlow(config);
        }
        if (token) {
          headers["Authorization"] = `Bearer ${token}`;
        }
        break;
      }
    }
  }
  buildBody(action, input, params) {
    switch (action.serialization) {
      case "JSON_BODY": {
        const body = { ...params };
        if (input.primaryObject) {
          body.selection = {
            className: input.primaryObject.eClass().getName(),
            nsUri: input.primaryObject.eClass().getEPackage()?.getNsURI()
          };
        }
        body.context = {
          perspectiveId: input.context.perspectiveId,
          timestamp: input.context.timestamp.toISOString()
        };
        return JSON.stringify(body);
      }
      case "XMI_BODY":
        return this.buildXmiBody(input);
      case "QUERY_PARAMS":
        return void 0;
      default:
        return params ? JSON.stringify(params) : void 0;
    }
  }
  async parseResponse(response, action) {
    const contentType = response.headers.get("content-type") || "";
    const logs = [];
    const artifacts = [];
    if (contentType.includes("application/json")) {
      const json = await response.json();
      const mapping = action.responseMapping;
      if (mapping) {
        if (mapping.statusPath) {
          const status = this.extractPath(json, mapping.statusPath);
          if (status) logs.push({ message: `Status: ${status}`, level: "INFO", timestamp: /* @__PURE__ */ new Date() });
        }
        if (mapping.artifactMappings) {
          for (const am of mapping.artifactMappings) {
            const data = am.sourcePath ? this.extractPath(json, am.sourcePath) : json;
            artifacts.push({
              type: am.returnType || "JSON",
              name: "result",
              data
            });
          }
        }
      }
      if (artifacts.length === 0) {
        artifacts.push({ type: "JSON", name: "response", data: json });
      }
    } else if (contentType.includes("text/markdown")) {
      const text = await response.text();
      artifacts.push({ type: "MARKDOWN", name: "result", content: text, data: text });
    } else if (contentType.includes("text/html")) {
      const text = await response.text();
      artifacts.push({ type: "HTML", name: "result", data: text });
    } else if (contentType.includes("application/xml") || contentType.includes("application/xmi")) {
      const text = await response.text();
      const parsed = this.tryParseActionApiXmi(text);
      if (parsed) {
        return parsed;
      }
      artifacts.push({ type: "XMI", name: "result", xmiContent: text, data: text, importMode: "NEW_RESOURCE" });
    } else {
      const blob = await response.blob();
      artifacts.push({
        type: "FILE",
        name: "download",
        fileName: this.getFilenameFromResponse(response),
        mimeType: contentType,
        content: blob,
        data: blob,
        handling: "DOWNLOAD"
      });
    }
    return { status: "SUCCESS", logs, artifacts };
  }
  extractPath(obj, path) {
    const parts = path.replace(/^\$\./, "").split(".");
    let current = obj;
    for (const part of parts) {
      if (current == null) return void 0;
      current = current[part];
    }
    return current;
  }
  /**
   * Execute an async request — sends initial POST, returns remote job ID
   */
  async executeAsync(action, input, params) {
    const url = this.buildUrl(action, input, params);
    const method = action.httpMethod || "POST";
    const headers = await this.buildHeaders(action);
    headers["X-Async"] = "true";
    const body = this.buildBody(action, input, params);
    const timeoutMs = action.readTimeoutMs || 3e4;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, {
        method,
        headers,
        body: method !== "GET" ? body : void 0,
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      if (!response.ok) {
        const errorText = await response.text().catch(() => "");
        return {
          status: "ERROR",
          logs: [{
            message: `HTTP ${response.status}: ${response.statusText}`,
            detail: errorText,
            level: "ERROR",
            timestamp: /* @__PURE__ */ new Date()
          }],
          artifacts: []
        };
      }
      const contentType = response.headers.get("content-type") || "";
      if (contentType.includes("xml") || contentType.includes("xmi")) {
        const xmi = await response.text();
        const jobStatus = parseJobStatusXmi(xmi);
        const jobId = jobStatus ? jobStatus.jobId || this.featVal(jobStatus, "jobId") : null;
        if (jobId) {
          return { jobId };
        }
        return await this.parseResponse(new Response(xmi, {
          headers: { "content-type": contentType }
        }), action);
      }
      const json = await response.json();
      if (json.jobId) {
        return { jobId: json.jobId };
      }
      return await this.parseResponse(new Response(JSON.stringify(json), {
        headers: { "content-type": "application/json" }
      }), action);
    } catch (err) {
      clearTimeout(timeoutId);
      return {
        status: "ERROR",
        logs: [{
          message: err.name === "AbortError" ? "Request timeout" : `Network error: ${err.message}`,
          level: "ERROR",
          timestamp: /* @__PURE__ */ new Date()
        }],
        artifacts: []
      };
    }
  }
  buildXmiBody(input) {
    if (!input.primaryObject) return void 0;
    try {
      const core = globalThis.__emfts_core;
      if (core?.XMIResource) {
        const resource = new core.XMIResource();
        resource.getContents().push(input.primaryObject);
        return resource.saveToString();
      }
    } catch {
    }
    return void 0;
  }
  featVal(obj, name) {
    if (obj[name] !== void 0) return obj[name];
    if (obj.eClass && obj.eGet) {
      const features = obj.eClass().getEAllStructuralFeatures?.() || obj.eClass().getEStructuralFeatures?.() || [];
      for (const f of features) {
        if (f.getName() === name) return obj.eGet(f);
      }
    }
    return void 0;
  }
  /**
   * Try to parse XMI as an ActionApi JobStatus (with embedded ActionResult).
   * Extracts structured artifacts, logs, and proposedActions.
   */
  tryParseActionApiXmi(xmi) {
    try {
      const jobStatus = parseJobStatusXmi(xmi);
      if (!jobStatus) return null;
      const resultStatus = this.featVal(jobStatus, "resultStatus") || this.featVal(this.featVal(jobStatus, "result"), "resultStatus");
      const resultObj = this.featVal(jobStatus, "result");
      if (!resultObj && !resultStatus) return null;
      const source = resultObj || jobStatus;
      const status = this.featVal(source, "resultStatus") || "SUCCESS";
      const message = this.featVal(source, "message") || "";
      const logs = [];
      if (message) logs.push({ message, level: "INFO", timestamp: /* @__PURE__ */ new Date() });
      const rawLogs = this.toArray(this.featVal(jobStatus, "logs"));
      for (const l of rawLogs) {
        logs.push({
          message: this.featVal(l, "message") || "",
          level: this.featVal(l, "level") || "INFO",
          timestamp: new Date(this.featVal(l, "timestamp") || Date.now())
        });
      }
      const artifacts = [];
      const rawArtifacts = this.toArray(this.featVal(source, "artifacts"));
      for (const a of rawArtifacts) {
        const artifactType = this.featVal(a, "artifactType") || "XMI";
        const art = {
          type: artifactType,
          name: this.featVal(a, "name") || "result",
          data: this.featVal(a, "content")
        };
        if (artifactType === "XMI") {
          art.xmiContent = this.featVal(a, "content");
          art.importMode = "NEW_RESOURCE";
        }
        if (artifactType === "VALIDATION_MESSAGES") {
          art.messages = this.toArray(this.featVal(a, "validationMessages")).map((vm) => ({
            severity: this.featVal(vm, "severity") || "INFO",
            message: this.featVal(vm, "message") || "",
            objectUri: this.featVal(vm, "objectUri"),
            className: this.featVal(vm, "className"),
            featureName: this.featVal(vm, "featureName")
          }));
        }
        artifacts.push(art);
      }
      const proposedActions = [];
      const rawPA = this.toArray(this.featVal(source, "proposedActions"));
      for (const pa of rawPA) {
        proposedActions.push({
          commandId: this.featVal(pa, "commandId") || "",
          label: this.featVal(pa, "label") || "",
          description: this.featVal(pa, "description"),
          args: this.featVal(pa, "args"),
          autoExecute: this.featVal(pa, "autoExecute") === "true" || this.featVal(pa, "autoExecute") === true
        });
      }
      const statusMap = {
        "SUCCESS": "SUCCESS",
        "WARNING": "WARNING",
        "ERROR": "ERROR"
      };
      return {
        status: statusMap[status] || "SUCCESS",
        logs,
        artifacts,
        ...proposedActions.length > 0 ? { proposedActions } : {}
      };
    } catch (e) {
      console.warn("[RemoteExecutor] Failed to parse ActionApi XMI:", e);
      return null;
    }
  }
  toArray(val) {
    if (!val) return [];
    if (Array.isArray(val)) return val;
    if (typeof val.toArray === "function") return val.toArray();
    if (typeof val[Symbol.iterator] === "function") return Array.from(val);
    return [];
  }
  getFilenameFromResponse(response) {
    const disposition = response.headers.get("content-disposition");
    if (disposition) {
      const match = disposition.match(/filename="?([^";\s]+)"?/);
      if (match) return match[1];
    }
    return "download";
  }
};
RemoteExecutorImpl = __decorateClass$1([
  injectable(),
  singleton()
], RemoteExecutorImpl);

var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i = decorators.length - 1, decorator; i >= 0; i--)
    if (decorator = decorators[i])
      result = (decorator(result)) || result;
  return result;
};
var __decorateParam = (index, decorator) => (target, key) => decorator(target, key, index);
let EventDispatcherImpl = class {
  mappings = [];
  // EventActionMapping EMF instances
  debounceTimers = /* @__PURE__ */ new Map();
  registry;
  manager;
  constructor(registry, manager) {
    this.registry = registry;
    this.manager = manager;
  }
  /** Load event-action mappings (from EditorConfig) */
  loadMappings(mappings) {
    this.mappings = mappings || [];
    console.log(`[EventDispatcher] Loaded ${this.mappings.length} event-action mappings`);
  }
  /** Clear all mappings (on workspace close) */
  clearMappings() {
    for (const timer of this.debounceTimers.values()) {
      clearTimeout(timer);
    }
    this.debounceTimers.clear();
    this.mappings = [];
  }
  /** Dispatch an event — find matching mappings and execute actions */
  async dispatch(eventContext) {
    const matching = this.findMatchingMappings(eventContext);
    if (matching.length === 0) return;
    for (const mapping of matching) {
      const debounceMs = mapping.debounceMs || 0;
      if (debounceMs > 0) {
        const key = mapping.name || mapping.actionRefs?.join(",") || "default";
        const existing = this.debounceTimers.get(key);
        if (existing) clearTimeout(existing);
        this.debounceTimers.set(key, setTimeout(() => {
          this.debounceTimers.delete(key);
          this.executeMappingActions(mapping, eventContext);
        }, debounceMs));
      } else {
        await this.executeMappingActions(mapping, eventContext);
      }
    }
  }
  /** Dispatch a lifecycle event */
  async dispatchLifecycle(eventType, data) {
    await this.dispatch({
      type: "lifecycle",
      eventData: { eventType, ...data },
      timestamp: /* @__PURE__ */ new Date()
    });
  }
  /** Dispatch a domain change event */
  async dispatchDomain(changeType, sourceObject, featureName) {
    await this.dispatch({
      type: "domain",
      eventData: { changeType, featureName },
      sourceObject,
      timestamp: /* @__PURE__ */ new Date()
    });
  }
  /** Dispatch a custom plugin event */
  async dispatchCustom(eventId, sourceModuleId, data) {
    await this.dispatch({
      type: "custom",
      eventData: { eventId, sourceModuleId, ...data },
      timestamp: /* @__PURE__ */ new Date()
    });
  }
  findMatchingMappings(eventContext) {
    return this.mappings.filter((mapping) => {
      if (mapping.enabled === false) return false;
      const eventSpec = mapping.event;
      if (!eventSpec) return false;
      const specType = eventSpec.eClass?.()?.getName?.();
      switch (eventContext.type) {
        case "lifecycle":
          if (specType !== "LifecycleEvent") return false;
          return eventSpec.eventType === eventContext.eventData.eventType;
        case "domain":
          if (specType !== "DomainEvent") return false;
          if (eventSpec.changeType && eventSpec.changeType !== eventContext.eventData.changeType) return false;
          if (eventSpec.featureName && eventSpec.featureName !== eventContext.eventData.featureName) return false;
          if (eventSpec.targetTypeUri && eventContext.sourceObject) {
            const objClass = eventContext.sourceObject.eClass();
            const objUri = `${objClass.getEPackage()?.getNsURI()}#//${objClass.getName()}`;
            if (eventSpec.targetScope === "TYPE_ONLY") {
              if (objUri !== eventSpec.targetTypeUri) return false;
            } else {
              if (objUri !== eventSpec.targetTypeUri) {
                const supers = objClass.getEAllSuperTypes?.() || [];
                const match = supers.some((s) => {
                  const sUri = `${s.getEPackage()?.getNsURI()}#//${s.getName()}`;
                  return sUri === eventSpec.targetTypeUri;
                });
                if (!match) return false;
              }
            }
          }
          return true;
        case "custom":
          if (specType !== "CustomEvent") return false;
          if (eventSpec.eventId !== eventContext.eventData.eventId) return false;
          if (eventSpec.sourceModuleId && eventSpec.sourceModuleId !== eventContext.eventData.sourceModuleId) return false;
          return true;
        default:
          return false;
      }
    }).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }
  async executeMappingActions(mapping, eventContext) {
    const actionRefs = mapping.actionRefs || [];
    if (actionRefs.length === 0) return;
    const context = {
      selectedObject: eventContext.sourceObject || null,
      selectedObjects: eventContext.sourceObject ? [eventContext.sourceObject] : [],
      perspectiveId: eventContext.eventData.perspectiveId || "",
      timestamp: eventContext.timestamp
    };
    const params = {};
    if (mapping.parameterOverrides) {
      for (const override of mapping.parameterOverrides) {
        params[override.parameterName] = override.valueExpression;
      }
    }
    const executeMode = mapping.executeMode || "ALL";
    switch (executeMode) {
      case "SEQUENTIAL":
        for (const actionId of actionRefs) {
          const result = await this.manager.execute(actionId, context, params);
          if (result.status === "ERROR") {
            console.error(`[EventDispatcher] Sequential execution aborted at ${actionId}`);
            break;
          }
        }
        break;
      case "FIRST_MATCH":
        for (const actionId of actionRefs) {
          if (this.manager.canExecute(actionId, context)) {
            await this.manager.execute(actionId, context, params);
            break;
          }
        }
        break;
      case "ALL":
      default:
        await Promise.all(
          actionRefs.map((actionId) => this.manager.execute(actionId, context, params))
        );
        break;
    }
  }
};
EventDispatcherImpl = __decorateClass([
  injectable(),
  singleton(),
  __decorateParam(0, inject("gene.action.registry")),
  __decorateParam(1, inject("gene.action.manager"))
], EventDispatcherImpl);

const exportXmiHandler = {
  async execute(ctx) {
    const obj = ctx.input.primaryObject;
    if (!obj) {
      return { status: "ERROR", logs: [{ message: "No object selected", level: "ERROR", timestamp: /* @__PURE__ */ new Date() }], artifacts: [] };
    }
    try {
      const resource = new XMIResource();
      resource.getContents().push(obj);
      const xmiContent = resource.saveToString();
      return {
        status: "SUCCESS",
        logs: [{ message: "XMI exported successfully", level: "INFO", timestamp: /* @__PURE__ */ new Date() }],
        artifacts: [{
          type: "FILE",
          name: "export.xmi",
          fileName: `${obj.eClass().getName() || "export"}.xmi`,
          mimeType: "application/xml",
          content: xmiContent,
          data: xmiContent,
          handling: "DOWNLOAD"
        }]
      };
    } catch (e) {
      return { status: "ERROR", logs: [{ message: `Export failed: ${e.message}`, level: "ERROR", timestamp: /* @__PURE__ */ new Date() }], artifacts: [] };
    }
  }
};
const copyUriHandler = {
  async execute(ctx) {
    const obj = ctx.input.primaryObject;
    if (!obj) {
      return { status: "ERROR", logs: [{ message: "No object selected", level: "ERROR", timestamp: /* @__PURE__ */ new Date() }], artifacts: [] };
    }
    const eClass = obj.eClass();
    const uri = `${eClass.getEPackage()?.getNsURI()}#//${eClass.getName()}`;
    try {
      await navigator.clipboard.writeText(uri);
      return {
        status: "SUCCESS",
        logs: [{ message: `Copied to clipboard: ${uri}`, level: "INFO", timestamp: /* @__PURE__ */ new Date() }],
        artifacts: []
      };
    } catch (e) {
      return { status: "WARNING", logs: [{ message: `Clipboard write failed: ${e.message}. URI: ${uri}`, level: "WARN", timestamp: /* @__PURE__ */ new Date() }], artifacts: [] };
    }
  }
};
const copyJsonHandler = {
  async execute(ctx) {
    const obj = ctx.input.primaryObject;
    if (!obj) {
      return { status: "ERROR", logs: [{ message: "No object selected", level: "ERROR", timestamp: /* @__PURE__ */ new Date() }], artifacts: [] };
    }
    try {
      const json = serializeToJson(obj);
      await navigator.clipboard.writeText(JSON.stringify(json, null, 2));
      return {
        status: "SUCCESS",
        logs: [{ message: "JSON copied to clipboard", level: "INFO", timestamp: /* @__PURE__ */ new Date() }],
        artifacts: []
      };
    } catch (e) {
      return { status: "ERROR", logs: [{ message: `Copy failed: ${e.message}`, level: "ERROR", timestamp: /* @__PURE__ */ new Date() }], artifacts: [] };
    }
  }
};
function serializeToJson(obj, depth = 0) {
  if (depth > 5) return "...";
  const result = { _type: obj.eClass()?.getName() };
  const eClass = obj.eClass();
  if (!eClass) return result;
  for (const feature of eClass.getEAllStructuralFeatures?.() || []) {
    const name = feature.getName();
    if (!name) continue;
    try {
      const value = obj.eGet(feature);
      if (value === void 0 || value === null) continue;
      if (feature.eClass?.()?.getName?.() === "EReference") {
        if (feature.isContainment?.()) {
          if (Array.isArray(value)) {
            result[name] = value.map((v) => serializeToJson(v, depth + 1));
          } else {
            result[name] = serializeToJson(value, depth + 1);
          }
        }
      } else {
        result[name] = value;
      }
    } catch {
    }
  }
  return result;
}

const _hoisted_1$5 = { class: "mapping-list" };
const _hoisted_2$5 = { class: "mapping-info" };
const _hoisted_3$5 = { class: "mapping-header" };
const _hoisted_4$5 = { class: "mapping-label" };
const _hoisted_5$5 = { class: "mapping-detail" };
const _hoisted_6$5 = { class: "mapping-event" };
const _hoisted_7$4 = { class: "mapping-actions" };
const _hoisted_8$4 = { class: "mapping-buttons" };
const _hoisted_9$2 = ["onClick"];
const _hoisted_10$2 = ["onClick"];
const _hoisted_11$2 = {
  key: 0,
  class: "empty-hint"
};
const _hoisted_12$2 = { class: "dialog-form" };
const _hoisted_13$1 = { class: "form-section" };
const _hoisted_14$1 = { class: "form-row" };
const _hoisted_15$1 = { class: "form-row" };
const _hoisted_16$1 = { class: "form-row" };
const _hoisted_17$1 = { class: "form-section" };
const _hoisted_18$1 = { class: "form-row" };
const _hoisted_19$1 = {
  key: 0,
  class: "form-row"
};
const _hoisted_20$1 = { class: "form-row" };
const _hoisted_21$1 = { class: "form-row" };
const _hoisted_22$1 = { class: "form-row" };
const _hoisted_23$1 = { class: "form-row" };
const _hoisted_24$1 = { class: "form-row" };
const _hoisted_25$1 = { class: "form-row" };
const _hoisted_26$1 = { class: "form-row" };
const _hoisted_27$1 = { class: "form-section" };
const _hoisted_28$1 = { class: "action-refs-list" };
const _hoisted_29$1 = { class: "action-ref-label" };
const _hoisted_30 = {
  key: 0,
  class: "empty-hint"
};
const _hoisted_31 = { class: "form-row add-row" };
const _hoisted_32 = { class: "form-section" };
const _hoisted_33 = { class: "form-row" };
const _hoisted_34 = { class: "form-row" };
const _hoisted_35 = { class: "form-section" };
const _hoisted_36 = { class: "form-row add-row" };
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "EventMappingEditor",
  emits: ["dirty"],
  setup(__props, { emit: __emit }) {
    const tsm = inject$1("tsm");
    const editorConfig = inject$1("gene.editor.config");
    const emit = __emit;
    const mappings = ref([]);
    const selectedMapping = ref(null);
    const editDialogVisible = ref(false);
    const editingMapping = ref(createEmptyMapping());
    const isNewMapping = ref(false);
    const newActionRef = ref("");
    const newParamName = ref("");
    const newParamExpr = ref("");
    const eventTypeOptions = [
      { label: "Lifecycle", value: "LIFECYCLE" },
      { label: "Domain", value: "DOMAIN" },
      { label: "Custom", value: "CUSTOM" }
    ];
    const lifecycleEventOptions = [
      { label: "Workspace Opened", value: "WORKSPACE_OPENED" },
      { label: "Workspace Closed", value: "WORKSPACE_CLOSED" },
      { label: "Perspective Changed", value: "PERSPECTIVE_CHANGED" },
      { label: "File Saved", value: "FILE_SAVED" },
      { label: "File Loaded", value: "FILE_LOADED" },
      { label: "Selection Changed", value: "SELECTION_CHANGED" },
      { label: "Timer Tick", value: "TIMER_TICK" }
    ];
    const changeTypeOptions = [
      { label: "Created", value: "CREATED" },
      { label: "Deleted", value: "DELETED" },
      { label: "Changed", value: "CHANGED" },
      { label: "Any", value: "ANY" }
    ];
    const targetScopeOptions = [
      { label: "Type Only", value: "TYPE_ONLY" },
      { label: "Type and Subtypes", value: "TYPE_AND_SUBTYPES" }
    ];
    const executeModeOptions = [
      { label: "All", value: "ALL" },
      { label: "First Match", value: "FIRST_MATCH" },
      { label: "Sequential", value: "SEQUENTIAL" }
    ];
    const availableActions = computed(() => {
      try {
        const registry = tsm?.services?.get?.("gene.action.registry");
        if (!registry) return [];
        const all = registry.getAllActions();
        return all.map((a) => ({
          label: `${a.definition.actionId} (${a.source})`,
          value: a.definition.actionId
        }));
      } catch {
        return [];
      }
    });
    function loadMappings() {
      const config = editorConfig?.editorConfig?.value;
      if (!config) {
        mappings.value = [];
        return;
      }
      const emfMappings = config.eventMappings || [];
      mappings.value = emfMappings.map((m) => ({
        name: m.name || "",
        description: m.description || "",
        enabled: m.enabled !== false,
        eventType: m.eventType || "LIFECYCLE",
        lifecycleEventType: m.lifecycleEventType || "",
        changeType: m.changeType || "",
        featureName: m.featureName || "",
        targetTypeUri: m.targetTypeUri || "",
        targetScope: m.targetScope || "TYPE_AND_SUBTYPES",
        eventId: m.eventId || "",
        sourceModuleId: m.sourceModuleId || "",
        conditionOcl: m.conditionOcl || "",
        actionRefs: [...m.actionRefs || []],
        debounceMs: m.debounceMs ?? 0,
        executeMode: m.executeMode || "ALL",
        parameterOverrides: (m.parameterOverrides || []).map((po) => ({
          parameterName: po.parameterName || "",
          valueExpression: po.valueExpression || ""
        }))
      }));
    }
    onMounted(() => loadMappings());
    watch(() => editorConfig?.editorConfig?.value, () => loadMappings(), { deep: true });
    function persistMappings() {
      const config = editorConfig?.editorConfig?.value;
      if (!config) return;
      config.eventMappings = mappings.value.map((m) => ({
        name: m.name,
        description: m.description,
        enabled: m.enabled,
        eventType: m.eventType,
        lifecycleEventType: m.lifecycleEventType || void 0,
        changeType: m.changeType || void 0,
        featureName: m.featureName || void 0,
        targetTypeUri: m.targetTypeUri || void 0,
        targetScope: m.targetScope || void 0,
        eventId: m.eventId || void 0,
        sourceModuleId: m.sourceModuleId || void 0,
        conditionOcl: m.conditionOcl || void 0,
        actionRefs: [...m.actionRefs],
        debounceMs: m.debounceMs || void 0,
        executeMode: m.executeMode,
        parameterOverrides: m.parameterOverrides.map((po) => ({
          parameterName: po.parameterName,
          valueExpression: po.valueExpression
        }))
      }));
      if (editorConfig?.markDirty) editorConfig.markDirty();
      emit("dirty");
    }
    function createEmptyMapping() {
      return {
        name: "",
        description: "",
        enabled: true,
        eventType: "LIFECYCLE",
        lifecycleEventType: "",
        changeType: "",
        featureName: "",
        targetTypeUri: "",
        targetScope: "TYPE_AND_SUBTYPES",
        eventId: "",
        sourceModuleId: "",
        conditionOcl: "",
        actionRefs: [],
        debounceMs: 0,
        executeMode: "ALL",
        parameterOverrides: []
      };
    }
    function cloneMapping(m) {
      return {
        ...m,
        actionRefs: [...m.actionRefs],
        parameterOverrides: m.parameterOverrides.map((po) => ({ ...po }))
      };
    }
    function eventSummary(m) {
      switch (m.eventType) {
        case "LIFECYCLE":
          return m.lifecycleEventType || "(none)";
        case "DOMAIN":
          return `${m.changeType || "?"} on ${m.featureName || m.targetTypeUri || "?"}`;
        case "CUSTOM":
          return m.eventId || "(none)";
        default:
          return "?";
      }
    }
    function onAddMapping() {
      editingMapping.value = createEmptyMapping();
      isNewMapping.value = true;
      editDialogVisible.value = true;
    }
    function onEditMapping(mapping) {
      selectedMapping.value = mapping;
      editingMapping.value = cloneMapping(mapping);
      isNewMapping.value = false;
      editDialogVisible.value = true;
    }
    function onDeleteSelected() {
      if (!selectedMapping.value) return;
      const idx = mappings.value.indexOf(selectedMapping.value);
      if (idx >= 0) {
        mappings.value.splice(idx, 1);
        selectedMapping.value = null;
        persistMappings();
      }
    }
    function onSaveMapping() {
      if (isNewMapping.value) {
        mappings.value.push(cloneMapping(editingMapping.value));
      } else if (selectedMapping.value) {
        const idx = mappings.value.indexOf(selectedMapping.value);
        if (idx >= 0) {
          mappings.value.splice(idx, 1, cloneMapping(editingMapping.value));
        }
      }
      editDialogVisible.value = false;
      selectedMapping.value = null;
      persistMappings();
    }
    function onCancelEdit() {
      editDialogVisible.value = false;
    }
    function onToggleEnabled(mapping) {
      mapping.enabled = !mapping.enabled;
      persistMappings();
    }
    function addActionRef() {
      const val = newActionRef.value?.trim();
      if (val && !editingMapping.value.actionRefs.includes(val)) {
        editingMapping.value.actionRefs.push(val);
      }
      newActionRef.value = "";
    }
    function removeActionRef(index) {
      editingMapping.value.actionRefs.splice(index, 1);
    }
    function addParameterOverride() {
      const name = newParamName.value?.trim();
      const expr = newParamExpr.value?.trim();
      if (name && expr) {
        editingMapping.value.parameterOverrides.push({
          parameterName: name,
          valueExpression: expr
        });
        newParamName.value = "";
        newParamExpr.value = "";
      }
    }
    function removeParameterOverride(index) {
      editingMapping.value.parameterOverrides.splice(index, 1);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$5, [
        createCommentVNode(" Existing mappings "),
        (openBlock(true), createElementBlock(
          Fragment,
          null,
          renderList(unref(mappings), (mapping, idx) => {
            return openBlock(), createElementBlock("div", {
              key: mapping.name || idx,
              class: "mapping-item"
            }, [
              createElementVNode("div", _hoisted_2$5, [
                createElementVNode("div", _hoisted_3$5, [
                  createVNode(unref(Checkbox), {
                    modelValue: mapping.enabled,
                    binary: true,
                    "onUpdate:modelValue": () => onToggleEnabled(mapping)
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createElementVNode(
                    "span",
                    _hoisted_4$5,
                    toDisplayString(mapping.name || "(unnamed)"),
                    1
                    /* TEXT */
                  ),
                  createElementVNode(
                    "span",
                    {
                      class: normalizeClass(["mapping-badge", "badge-" + mapping.eventType.toLowerCase()])
                    },
                    toDisplayString(mapping.eventType),
                    3
                    /* TEXT, CLASS */
                  )
                ]),
                createElementVNode("div", _hoisted_5$5, [
                  createElementVNode(
                    "span",
                    _hoisted_6$5,
                    toDisplayString(eventSummary(mapping)),
                    1
                    /* TEXT */
                  ),
                  createElementVNode(
                    "span",
                    _hoisted_7$4,
                    toDisplayString(mapping.actionRefs.join(", ") || "(none)"),
                    1
                    /* TEXT */
                  )
                ])
              ]),
              createElementVNode("div", _hoisted_8$4, [
                createElementVNode("button", {
                  class: "icon-btn",
                  onClick: ($event) => onEditMapping(mapping),
                  title: "Edit"
                }, [..._cache[18] || (_cache[18] = [
                  createElementVNode(
                    "i",
                    { class: "pi pi-pencil" },
                    null,
                    -1
                    /* CACHED */
                  )
                ])], 8, _hoisted_9$2),
                createElementVNode("button", {
                  class: "icon-btn danger",
                  onClick: ($event) => {
                    selectedMapping.value = mapping;
                    onDeleteSelected();
                  },
                  title: "Delete"
                }, [..._cache[19] || (_cache[19] = [
                  createElementVNode(
                    "i",
                    { class: "pi pi-trash" },
                    null,
                    -1
                    /* CACHED */
                  )
                ])], 8, _hoisted_10$2)
              ])
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        )),
        unref(mappings).length === 0 ? (openBlock(), createElementBlock("div", _hoisted_11$2, "No event mappings configured.")) : createCommentVNode("v-if", true),
        createElementVNode("button", {
          class: "add-btn",
          onClick: onAddMapping
        }, [..._cache[20] || (_cache[20] = [
          createElementVNode(
            "i",
            { class: "pi pi-plus" },
            null,
            -1
            /* CACHED */
          ),
          createElementVNode(
            "span",
            null,
            "Add Mapping",
            -1
            /* CACHED */
          )
        ])]),
        createCommentVNode(" Edit / Create dialog "),
        createVNode(unref(Dialog), {
          visible: unref(editDialogVisible),
          "onUpdate:visible": _cache[17] || (_cache[17] = ($event) => isRef(editDialogVisible) ? editDialogVisible.value = $event : null),
          header: unref(isNewMapping) ? "New Event-Action Mapping" : "Edit Mapping",
          modal: "",
          style: { width: "48rem" },
          closable: true,
          class: "mapping-dialog"
        }, {
          footer: withCtx(() => [
            createVNode(unref(Button), {
              label: "Cancel",
              severity: "secondary",
              onClick: onCancelEdit
            }),
            createVNode(unref(Button), {
              label: "Save",
              severity: "primary",
              onClick: onSaveMapping,
              disabled: !unref(editingMapping).name
            }, null, 8, ["disabled"])
          ]),
          default: withCtx(() => [
            createElementVNode("div", _hoisted_12$2, [
              createCommentVNode(" Basic fields "),
              createElementVNode("div", _hoisted_13$1, [
                _cache[24] || (_cache[24] = createElementVNode(
                  "h4",
                  null,
                  "General",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_14$1, [
                  _cache[21] || (_cache[21] = createElementVNode(
                    "label",
                    null,
                    "Name",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    modelValue: unref(editingMapping).name,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(editingMapping).name = $event),
                    class: "form-input",
                    placeholder: "Mapping name"
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_15$1, [
                  _cache[22] || (_cache[22] = createElementVNode(
                    "label",
                    null,
                    "Description",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    modelValue: unref(editingMapping).description,
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(editingMapping).description = $event),
                    class: "form-input",
                    placeholder: "Optional description"
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_16$1, [
                  _cache[23] || (_cache[23] = createElementVNode(
                    "label",
                    null,
                    "Enabled",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(Checkbox), {
                    modelValue: unref(editingMapping).enabled,
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(editingMapping).enabled = $event),
                    binary: true
                  }, null, 8, ["modelValue"])
                ])
              ]),
              createCommentVNode(" Event configuration "),
              createElementVNode("div", _hoisted_17$1, [
                _cache[34] || (_cache[34] = createElementVNode(
                  "h4",
                  null,
                  "Event",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_18$1, [
                  _cache[25] || (_cache[25] = createElementVNode(
                    "label",
                    null,
                    "Event Type",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(Dropdown), {
                    modelValue: unref(editingMapping).eventType,
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(editingMapping).eventType = $event),
                    options: eventTypeOptions,
                    optionLabel: "label",
                    optionValue: "value",
                    class: "form-input"
                  }, null, 8, ["modelValue"])
                ]),
                createCommentVNode(" Lifecycle sub-fields "),
                unref(editingMapping).eventType === "LIFECYCLE" ? (openBlock(), createElementBlock("div", _hoisted_19$1, [
                  _cache[26] || (_cache[26] = createElementVNode(
                    "label",
                    null,
                    "Lifecycle Event",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(Dropdown), {
                    modelValue: unref(editingMapping).lifecycleEventType,
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(editingMapping).lifecycleEventType = $event),
                    options: lifecycleEventOptions,
                    optionLabel: "label",
                    optionValue: "value",
                    class: "form-input",
                    placeholder: "Select event..."
                  }, null, 8, ["modelValue"])
                ])) : createCommentVNode("v-if", true),
                createCommentVNode(" Domain sub-fields "),
                unref(editingMapping).eventType === "DOMAIN" ? (openBlock(), createElementBlock(
                  Fragment,
                  { key: 1 },
                  [
                    createElementVNode("div", _hoisted_20$1, [
                      _cache[27] || (_cache[27] = createElementVNode(
                        "label",
                        null,
                        "Change Type",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(Dropdown), {
                        modelValue: unref(editingMapping).changeType,
                        "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(editingMapping).changeType = $event),
                        options: changeTypeOptions,
                        optionLabel: "label",
                        optionValue: "value",
                        class: "form-input"
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_21$1, [
                      _cache[28] || (_cache[28] = createElementVNode(
                        "label",
                        null,
                        "Feature Name",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(InputText), {
                        modelValue: unref(editingMapping).featureName,
                        "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(editingMapping).featureName = $event),
                        class: "form-input",
                        placeholder: "e.g. name"
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_22$1, [
                      _cache[29] || (_cache[29] = createElementVNode(
                        "label",
                        null,
                        "Target Type URI",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(InputText), {
                        modelValue: unref(editingMapping).targetTypeUri,
                        "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => unref(editingMapping).targetTypeUri = $event),
                        class: "form-input",
                        placeholder: "e.g. http://example.org/model#//MyClass"
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_23$1, [
                      _cache[30] || (_cache[30] = createElementVNode(
                        "label",
                        null,
                        "Target Scope",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(Dropdown), {
                        modelValue: unref(editingMapping).targetScope,
                        "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => unref(editingMapping).targetScope = $event),
                        options: targetScopeOptions,
                        optionLabel: "label",
                        optionValue: "value",
                        class: "form-input"
                      }, null, 8, ["modelValue"])
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : createCommentVNode("v-if", true),
                createCommentVNode(" Custom sub-fields "),
                unref(editingMapping).eventType === "CUSTOM" ? (openBlock(), createElementBlock(
                  Fragment,
                  { key: 2 },
                  [
                    createElementVNode("div", _hoisted_24$1, [
                      _cache[31] || (_cache[31] = createElementVNode(
                        "label",
                        null,
                        "Event ID",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(InputText), {
                        modelValue: unref(editingMapping).eventId,
                        "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => unref(editingMapping).eventId = $event),
                        class: "form-input",
                        placeholder: "Custom event identifier"
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_25$1, [
                      _cache[32] || (_cache[32] = createElementVNode(
                        "label",
                        null,
                        "Source Module ID",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(InputText), {
                        modelValue: unref(editingMapping).sourceModuleId,
                        "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => unref(editingMapping).sourceModuleId = $event),
                        class: "form-input",
                        placeholder: "Optional source module"
                      }, null, 8, ["modelValue"])
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : createCommentVNode("v-if", true),
                createElementVNode("div", _hoisted_26$1, [
                  _cache[33] || (_cache[33] = createElementVNode(
                    "label",
                    null,
                    "Condition (OCL)",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputText), {
                    modelValue: unref(editingMapping).conditionOcl,
                    "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => unref(editingMapping).conditionOcl = $event),
                    class: "form-input",
                    placeholder: "Optional OCL guard expression"
                  }, null, 8, ["modelValue"])
                ])
              ]),
              createCommentVNode(" Action Refs "),
              createElementVNode("div", _hoisted_27$1, [
                _cache[35] || (_cache[35] = createElementVNode(
                  "h4",
                  null,
                  "Actions",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_28$1, [
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(unref(editingMapping).actionRefs, (actionId, idx) => {
                      return openBlock(), createElementBlock("div", {
                        key: idx,
                        class: "action-ref-item"
                      }, [
                        createElementVNode(
                          "span",
                          _hoisted_29$1,
                          toDisplayString(actionId),
                          1
                          /* TEXT */
                        ),
                        createVNode(unref(Button), {
                          icon: "pi pi-times",
                          severity: "danger",
                          text: "",
                          size: "small",
                          onClick: ($event) => removeActionRef(idx)
                        }, null, 8, ["onClick"])
                      ]);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  )),
                  unref(editingMapping).actionRefs.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_30, "No actions assigned")) : createCommentVNode("v-if", true)
                ]),
                createElementVNode("div", _hoisted_31, [
                  createVNode(unref(Dropdown), {
                    modelValue: unref(newActionRef),
                    "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => isRef(newActionRef) ? newActionRef.value = $event : null),
                    options: unref(availableActions),
                    optionLabel: "label",
                    optionValue: "value",
                    class: "form-input",
                    placeholder: "Select action...",
                    filter: true,
                    editable: ""
                  }, null, 8, ["modelValue", "options"]),
                  createVNode(unref(Button), {
                    icon: "pi pi-plus",
                    severity: "secondary",
                    size: "small",
                    onClick: addActionRef,
                    disabled: !unref(newActionRef)
                  }, null, 8, ["disabled"])
                ])
              ]),
              createCommentVNode(" Execution settings "),
              createElementVNode("div", _hoisted_32, [
                _cache[38] || (_cache[38] = createElementVNode(
                  "h4",
                  null,
                  "Execution",
                  -1
                  /* CACHED */
                )),
                createElementVNode("div", _hoisted_33, [
                  _cache[36] || (_cache[36] = createElementVNode(
                    "label",
                    null,
                    "Debounce (ms)",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(InputNumber), {
                    modelValue: unref(editingMapping).debounceMs,
                    "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => unref(editingMapping).debounceMs = $event),
                    min: 0,
                    step: 100,
                    class: "form-input"
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_34, [
                  _cache[37] || (_cache[37] = createElementVNode(
                    "label",
                    null,
                    "Execute Mode",
                    -1
                    /* CACHED */
                  )),
                  createVNode(unref(Dropdown), {
                    modelValue: unref(editingMapping).executeMode,
                    "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => unref(editingMapping).executeMode = $event),
                    options: executeModeOptions,
                    optionLabel: "label",
                    optionValue: "value",
                    class: "form-input"
                  }, null, 8, ["modelValue"])
                ])
              ]),
              createCommentVNode(" Parameter Overrides "),
              createElementVNode("div", _hoisted_35, [
                _cache[39] || (_cache[39] = createElementVNode(
                  "h4",
                  null,
                  "Parameter Overrides",
                  -1
                  /* CACHED */
                )),
                createVNode(unref(DataTable), {
                  value: unref(editingMapping).parameterOverrides,
                  size: "small",
                  class: "param-table"
                }, {
                  default: withCtx(() => [
                    createVNode(unref(Column), {
                      field: "parameterName",
                      header: "Parameter"
                    }),
                    createVNode(unref(Column), {
                      field: "valueExpression",
                      header: "Value Expression"
                    }),
                    createVNode(unref(Column), {
                      header: "",
                      style: { "width": "3rem" }
                    }, {
                      body: withCtx(({ index }) => [
                        createVNode(unref(Button), {
                          icon: "pi pi-times",
                          severity: "danger",
                          text: "",
                          size: "small",
                          onClick: ($event) => removeParameterOverride(index)
                        }, null, 8, ["onClick"])
                      ]),
                      _: 1
                      /* STABLE */
                    })
                  ]),
                  _: 1
                  /* STABLE */
                }, 8, ["value"]),
                createElementVNode("div", _hoisted_36, [
                  createVNode(unref(InputText), {
                    modelValue: unref(newParamName),
                    "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => isRef(newParamName) ? newParamName.value = $event : null),
                    placeholder: "Parameter name",
                    class: "form-input-half"
                  }, null, 8, ["modelValue"]),
                  createVNode(unref(InputText), {
                    modelValue: unref(newParamExpr),
                    "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => isRef(newParamExpr) ? newParamExpr.value = $event : null),
                    placeholder: "Value expression",
                    class: "form-input-half"
                  }, null, 8, ["modelValue"]),
                  createVNode(unref(Button), {
                    icon: "pi pi-plus",
                    severity: "secondary",
                    size: "small",
                    onClick: addParameterOverride,
                    disabled: !unref(newParamName) || !unref(newParamExpr)
                  }, null, 8, ["disabled"])
                ])
              ])
            ])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["visible", "header"])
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

const EventMappingEditor = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-996a5e7a"]]);

const _hoisted_1$4 = { class: "action-list" };
const _hoisted_2$4 = { class: "action-info" };
const _hoisted_3$4 = { class: "action-header" };
const _hoisted_4$4 = { class: "action-label" };
const _hoisted_5$4 = { class: "action-scope" };
const _hoisted_6$4 = { class: "action-detail" };
const _hoisted_7$3 = { class: "action-id" };
const _hoisted_8$3 = { class: "action-handler" };
const _hoisted_9$1 = { class: "action-buttons" };
const _hoisted_10$1 = ["onClick"];
const _hoisted_11$1 = ["onClick"];
const _hoisted_12$1 = {
  key: 0,
  class: "empty-hint"
};
const _hoisted_13 = { class: "dialog-form" };
const _hoisted_14 = { class: "field-grid" };
const _hoisted_15 = { class: "field" };
const _hoisted_16 = { class: "field" };
const _hoisted_17 = { class: "field" };
const _hoisted_18 = { class: "field-row" };
const _hoisted_19 = { class: "field" };
const _hoisted_20 = { class: "field" };
const _hoisted_21 = { class: "field" };
const _hoisted_22 = { class: "field-row" };
const _hoisted_23 = { class: "field" };
const _hoisted_24 = { class: "field" };
const _hoisted_25 = { class: "field" };
const _hoisted_26 = {
  key: 0,
  class: "field"
};
const _hoisted_27 = { class: "field" };
const _hoisted_28 = { class: "field" };
const _hoisted_29 = ["disabled"];
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "ActionEditor",
  emits: ["dirty"],
  setup(__props, { emit: __emit }) {
    const tsm = inject$1("tsm");
    const editorConfig = inject$1("gene.editor.config");
    const emit = __emit;
    const actions = ref([]);
    const selectedAction = ref(null);
    const editDialogVisible = ref(false);
    const editingAction = ref(createEmpty());
    const isNew = ref(false);
    const actionTypeOptions = [
      { label: "Query", value: "QUERY" },
      { label: "Validation", value: "VALIDATION" },
      { label: "Transformation", value: "TRANSFORMATION" },
      { label: "Documentation", value: "DOCUMENTATION" },
      { label: "Custom", value: "CUSTOM" }
    ];
    const actionScopeOptions = [
      { label: "Object (Context Menu)", value: "OBJECT" },
      { label: "Editor (Toolbar)", value: "EDITOR" },
      { label: "Both", value: "BOTH" }
    ];
    const targetScopeOptions = [
      { label: "Exact Type Only", value: "TYPE_ONLY" },
      { label: "Type and Subtypes", value: "TYPE_AND_SUBTYPES" }
    ];
    const typeOptions = [
      { label: "Internal (TypeScript Handler)", value: "internal" },
      { label: "Remote (HTTP Endpoint)", value: "remote" }
    ];
    const httpMethodOptions = [
      { label: "POST", value: "POST" },
      { label: "GET", value: "GET" },
      { label: "PUT", value: "PUT" }
    ];
    const availableHandlers = computed(() => {
      try {
        const executor = tsm?.getService("gene.action.executor.internal");
        if (!executor?.getRegisteredHandlerIds) return [];
        return executor.getRegisteredHandlerIds().map((id) => ({
          label: id,
          value: id
        }));
      } catch {
        return [];
      }
    });
    function loadActions() {
      const config = editorConfig?.editorConfig?.value;
      if (!config) {
        actions.value = [];
        return;
      }
      const emfActions = config.actions || [];
      actions.value = emfActions.map((a) => ({
        actionId: a.actionId || "",
        label: a.label || "",
        description: a.description || "",
        actionType: a.actionType || "CUSTOM",
        actionScope: a.actionScope || "OBJECT",
        targetTypeUri: a.targetTypeUri || "",
        targetScope: a.targetScope || "TYPE_AND_SUBTYPES",
        handlerId: a.handlerId || "",
        perspectiveIds: [...a.perspectiveIds || []],
        enabled: a.enabled !== false,
        order: a.order ?? 0,
        type: a.endpointUrl ? "remote" : "internal",
        endpointUrl: a.endpointUrl || "",
        httpMethod: a.httpMethod || "POST"
      }));
    }
    onMounted(() => loadActions());
    watch(() => editorConfig?.editorConfig?.value, () => loadActions(), { deep: true });
    function getFactory() {
      const config = editorConfig?.editorConfig?.value;
      if (!config) return null;
      const eClass = config.eClass?.();
      const ePackage = eClass?.getEPackage?.();
      return ePackage?.getEFactoryInstance?.() || null;
    }
    function persistActions() {
      const config = editorConfig?.editorConfig?.value;
      if (!config) return;
      const factory = getFactory();
      if (!factory) {
        console.warn("[ActionEditor] Cannot persist: no factory available");
        return;
      }
      const emfActions = actions.value.map((a) => {
        const action = a.type === "remote" ? factory.createRemoteAction() : factory.createInternalAction();
        const eClass = action.eClass();
        const setField = (name, value) => {
          if (value === void 0 || value === null || value === "") return;
          const feature = eClass.getEStructuralFeature(name);
          if (feature) action.eSet(feature, value);
        };
        setField("actionId", a.actionId);
        setField("label", a.label);
        setField("description", a.description);
        setField("actionType", a.actionType);
        setField("actionScope", a.actionScope);
        setField("targetTypeUri", a.targetTypeUri);
        setField("targetScope", a.targetScope);
        setField("enabled", a.enabled);
        setField("order", a.order);
        if (a.type === "internal") {
          setField("handlerId", a.handlerId);
        } else {
          setField("endpointUrl", a.endpointUrl);
          setField("httpMethod", a.httpMethod);
        }
        return action;
      });
      config.actions = emfActions;
      if (editorConfig?.markDirty) editorConfig.markDirty();
      emit("dirty");
      try {
        const registry = tsm?.getService("gene.action.registry");
        if (registry) {
          registry.unregisterBySource("workspace");
          for (const action of config.actions) {
            if (action.actionId) {
              registry.register({ definition: action, source: "workspace" });
            }
          }
        }
      } catch {
      }
    }
    function createEmpty() {
      return {
        actionId: "",
        label: "",
        description: "",
        actionType: "CUSTOM",
        actionScope: "OBJECT",
        targetTypeUri: "",
        targetScope: "TYPE_AND_SUBTYPES",
        handlerId: "",
        perspectiveIds: [],
        enabled: true,
        order: 0,
        type: "internal",
        endpointUrl: "",
        httpMethod: "POST"
      };
    }
    function clone(a) {
      return { ...a, perspectiveIds: [...a.perspectiveIds] };
    }
    function onAdd() {
      editingAction.value = createEmpty();
      isNew.value = true;
      editDialogVisible.value = true;
    }
    function onEdit(action) {
      selectedAction.value = action;
      editingAction.value = clone(action);
      isNew.value = false;
      editDialogVisible.value = true;
    }
    function onDelete() {
      if (!selectedAction.value) return;
      const idx = actions.value.indexOf(selectedAction.value);
      if (idx >= 0) {
        actions.value.splice(idx, 1);
        selectedAction.value = null;
        persistActions();
      }
    }
    function onSave() {
      if (isNew.value) {
        actions.value.push(clone(editingAction.value));
      } else if (selectedAction.value) {
        const idx = actions.value.indexOf(selectedAction.value);
        if (idx >= 0) {
          actions.value.splice(idx, 1, clone(editingAction.value));
        }
      }
      editDialogVisible.value = false;
      selectedAction.value = null;
      persistActions();
    }
    function onCancel() {
      editDialogVisible.value = false;
    }
    function onToggle(action) {
      action.enabled = !action.enabled;
      persistActions();
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(
        Fragment,
        null,
        [
          createElementVNode("div", _hoisted_1$4, [
            createCommentVNode(" Existing actions "),
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(unref(actions), (action, idx) => {
                return openBlock(), createElementBlock("div", {
                  key: action.actionId || idx,
                  class: "action-item"
                }, [
                  createElementVNode("div", _hoisted_2$4, [
                    createElementVNode("div", _hoisted_3$4, [
                      createVNode(unref(Checkbox), {
                        modelValue: action.enabled,
                        binary: true,
                        "onUpdate:modelValue": () => onToggle(action)
                      }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                      createElementVNode(
                        "span",
                        _hoisted_4$4,
                        toDisplayString(action.label || action.actionId),
                        1
                        /* TEXT */
                      ),
                      createElementVNode(
                        "span",
                        {
                          class: normalizeClass(["action-badge", "badge-" + action.type])
                        },
                        toDisplayString(action.type),
                        3
                        /* TEXT, CLASS */
                      ),
                      createElementVNode(
                        "span",
                        _hoisted_5$4,
                        toDisplayString(action.actionScope),
                        1
                        /* TEXT */
                      )
                    ]),
                    createElementVNode("div", _hoisted_6$4, [
                      createElementVNode(
                        "span",
                        _hoisted_7$3,
                        toDisplayString(action.actionId),
                        1
                        /* TEXT */
                      ),
                      createElementVNode(
                        "span",
                        _hoisted_8$3,
                        toDisplayString(action.type === "internal" ? action.handlerId : action.endpointUrl),
                        1
                        /* TEXT */
                      )
                    ])
                  ]),
                  createElementVNode("div", _hoisted_9$1, [
                    createElementVNode("button", {
                      class: "icon-btn",
                      onClick: ($event) => onEdit(action),
                      title: "Edit"
                    }, [..._cache[13] || (_cache[13] = [
                      createElementVNode(
                        "i",
                        { class: "pi pi-pencil" },
                        null,
                        -1
                        /* CACHED */
                      )
                    ])], 8, _hoisted_10$1),
                    createElementVNode("button", {
                      class: "icon-btn danger",
                      onClick: ($event) => {
                        selectedAction.value = action;
                        onDelete();
                      },
                      title: "Delete"
                    }, [..._cache[14] || (_cache[14] = [
                      createElementVNode(
                        "i",
                        { class: "pi pi-trash" },
                        null,
                        -1
                        /* CACHED */
                      )
                    ])], 8, _hoisted_11$1)
                  ])
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            )),
            unref(actions).length === 0 ? (openBlock(), createElementBlock("div", _hoisted_12$1, "No actions configured.")) : createCommentVNode("v-if", true),
            createCommentVNode(" Add button "),
            createElementVNode("button", {
              class: "add-btn",
              onClick: onAdd
            }, [..._cache[15] || (_cache[15] = [
              createElementVNode(
                "i",
                { class: "pi pi-plus" },
                null,
                -1
                /* CACHED */
              ),
              createElementVNode(
                "span",
                null,
                "Add Action",
                -1
                /* CACHED */
              )
            ])])
          ]),
          createCommentVNode(" Edit dialog "),
          createVNode(unref(Dialog), {
            visible: unref(editDialogVisible),
            "onUpdate:visible": _cache[12] || (_cache[12] = ($event) => isRef(editDialogVisible) ? editDialogVisible.value = $event : null),
            header: unref(isNew) ? "New Action" : "Edit Action",
            modal: "",
            style: { width: "36rem" },
            closable: true,
            class: "action-dialog"
          }, {
            footer: withCtx(() => [
              createElementVNode("button", {
                class: "dialog-btn",
                onClick: onCancel
              }, "Cancel"),
              createElementVNode("button", {
                class: "dialog-btn primary",
                onClick: onSave,
                disabled: !unref(editingAction).actionId || !unref(editingAction).label
              }, "Save", 8, _hoisted_29)
            ]),
            default: withCtx(() => [
              createElementVNode("div", _hoisted_13, [
                createElementVNode("div", _hoisted_14, [
                  createElementVNode("div", _hoisted_15, [
                    _cache[16] || (_cache[16] = createElementVNode(
                      "label",
                      null,
                      "Action ID",
                      -1
                      /* CACHED */
                    )),
                    createVNode(unref(InputText), {
                      modelValue: unref(editingAction).actionId,
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(editingAction).actionId = $event),
                      placeholder: "e.g. my.export-csv"
                    }, null, 8, ["modelValue"])
                  ]),
                  createElementVNode("div", _hoisted_16, [
                    _cache[17] || (_cache[17] = createElementVNode(
                      "label",
                      null,
                      "Label",
                      -1
                      /* CACHED */
                    )),
                    createVNode(unref(InputText), {
                      modelValue: unref(editingAction).label,
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(editingAction).label = $event),
                      placeholder: "Display name in menu"
                    }, null, 8, ["modelValue"])
                  ]),
                  createElementVNode("div", _hoisted_17, [
                    _cache[18] || (_cache[18] = createElementVNode(
                      "label",
                      null,
                      "Description",
                      -1
                      /* CACHED */
                    )),
                    createVNode(unref(InputText), {
                      modelValue: unref(editingAction).description,
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(editingAction).description = $event),
                      placeholder: "Optional"
                    }, null, 8, ["modelValue"])
                  ]),
                  createElementVNode("div", _hoisted_18, [
                    createElementVNode("div", _hoisted_19, [
                      _cache[19] || (_cache[19] = createElementVNode(
                        "label",
                        null,
                        "Scope",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(Dropdown), {
                        modelValue: unref(editingAction).actionScope,
                        "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(editingAction).actionScope = $event),
                        options: actionScopeOptions,
                        optionLabel: "label",
                        optionValue: "value"
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_20, [
                      _cache[20] || (_cache[20] = createElementVNode(
                        "label",
                        null,
                        "Type",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(Dropdown), {
                        modelValue: unref(editingAction).actionType,
                        "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(editingAction).actionType = $event),
                        options: actionTypeOptions,
                        optionLabel: "label",
                        optionValue: "value"
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_21, [
                    _cache[21] || (_cache[21] = createElementVNode(
                      "label",
                      null,
                      "Target Type URI",
                      -1
                      /* CACHED */
                    )),
                    createVNode(unref(InputText), {
                      modelValue: unref(editingAction).targetTypeUri,
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(editingAction).targetTypeUri = $event),
                      placeholder: "leer = alle Typen"
                    }, null, 8, ["modelValue"])
                  ]),
                  createElementVNode("div", _hoisted_22, [
                    createElementVNode("div", _hoisted_23, [
                      _cache[22] || (_cache[22] = createElementVNode(
                        "label",
                        null,
                        "Target Scope",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(Dropdown), {
                        modelValue: unref(editingAction).targetScope,
                        "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(editingAction).targetScope = $event),
                        options: targetScopeOptions,
                        optionLabel: "label",
                        optionValue: "value"
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_24, [
                      _cache[23] || (_cache[23] = createElementVNode(
                        "label",
                        null,
                        "Order",
                        -1
                        /* CACHED */
                      )),
                      createVNode(unref(InputNumber), {
                        modelValue: unref(editingAction).order,
                        "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => unref(editingAction).order = $event),
                        min: 0
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  _cache[28] || (_cache[28] = createElementVNode(
                    "div",
                    { class: "field-separator" },
                    null,
                    -1
                    /* CACHED */
                  )),
                  createElementVNode("div", _hoisted_25, [
                    _cache[24] || (_cache[24] = createElementVNode(
                      "label",
                      null,
                      "Handler Type",
                      -1
                      /* CACHED */
                    )),
                    createVNode(unref(Dropdown), {
                      modelValue: unref(editingAction).type,
                      "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => unref(editingAction).type = $event),
                      options: typeOptions,
                      optionLabel: "label",
                      optionValue: "value"
                    }, null, 8, ["modelValue"])
                  ]),
                  unref(editingAction).type === "internal" ? (openBlock(), createElementBlock("div", _hoisted_26, [
                    _cache[25] || (_cache[25] = createElementVNode(
                      "label",
                      null,
                      "Handler",
                      -1
                      /* CACHED */
                    )),
                    createVNode(unref(Dropdown), {
                      modelValue: unref(editingAction).handlerId,
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => unref(editingAction).handlerId = $event),
                      options: unref(availableHandlers),
                      optionLabel: "label",
                      optionValue: "value",
                      placeholder: "Select handler...",
                      editable: ""
                    }, null, 8, ["modelValue", "options"])
                  ])) : createCommentVNode("v-if", true),
                  unref(editingAction).type === "remote" ? (openBlock(), createElementBlock(
                    Fragment,
                    { key: 1 },
                    [
                      createElementVNode("div", _hoisted_27, [
                        _cache[26] || (_cache[26] = createElementVNode(
                          "label",
                          null,
                          "Endpoint URL",
                          -1
                          /* CACHED */
                        )),
                        createVNode(unref(InputText), {
                          modelValue: unref(editingAction).endpointUrl,
                          "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => unref(editingAction).endpointUrl = $event),
                          placeholder: "https://..."
                        }, null, 8, ["modelValue"])
                      ]),
                      createElementVNode("div", _hoisted_28, [
                        _cache[27] || (_cache[27] = createElementVNode(
                          "label",
                          null,
                          "HTTP Method",
                          -1
                          /* CACHED */
                        )),
                        createVNode(unref(Dropdown), {
                          modelValue: unref(editingAction).httpMethod,
                          "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => unref(editingAction).httpMethod = $event),
                          options: httpMethodOptions,
                          optionLabel: "label",
                          optionValue: "value"
                        }, null, 8, ["modelValue"])
                      ])
                    ],
                    64
                    /* STABLE_FRAGMENT */
                  )) : createCommentVNode("v-if", true)
                ])
              ])
            ]),
            _: 1
            /* STABLE */
          }, 8, ["visible", "header"])
        ],
        64
        /* STABLE_FRAGMENT */
      );
    };
  }
});

const ActionEditor = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-b1534f26"]]);

const _hoisted_1$3 = { class: "jobs-panel" };
const _hoisted_2$3 = { class: "jobs-toolbar" };
const _hoisted_3$3 = { class: "jobs-count" };
const _hoisted_4$3 = {
  key: 0,
  class: "jobs-empty"
};
const _hoisted_5$3 = {
  key: 0,
  class: "progress-cell"
};
const _hoisted_6$3 = {
  key: 0,
  class: "progress-msg"
};
const _hoisted_7$2 = {
  key: 4,
  class: "jobs-muted"
};
const _hoisted_8$2 = { class: "jobs-muted" };
const _hoisted_9 = { class: "job-logs" };
const _hoisted_10 = {
  key: 0,
  class: "job-logs-empty"
};
const _hoisted_11 = {
  key: 0,
  class: "log-timestamp"
};
const _hoisted_12 = { class: "log-message" };
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "JobsPanel",
  setup(__props) {
    const store = useJobStore();
    const statusFilter = ref("all");
    const statusOptions = [
      { label: "All", value: "all" },
      { label: "Running", value: "running" },
      { label: "Completed", value: "completed" }
    ];
    const filteredJobs = computed(() => {
      if (statusFilter.value === "running") {
        return store.jobs.value.filter((j) => j.status === "QUEUED" || j.status === "RUNNING");
      }
      if (statusFilter.value === "completed") {
        return store.jobs.value.filter((j) => j.status === "COMPLETED" || j.status === "FAILED" || j.status === "CANCELED");
      }
      return store.jobs.value;
    });
    const expandedRows = ref({});
    const now = ref(Date.now());
    const timerId = setInterval(() => {
      now.value = Date.now();
    }, 1e3);
    onUnmounted(() => clearInterval(timerId));
    function formatDuration(job) {
      const start = job.startedAt.getTime();
      const end = job.completedAt ? job.completedAt.getTime() : now.value;
      const ms = end - start;
      if (ms < 1e3) return `${ms}ms`;
      const seconds = Math.floor(ms / 1e3);
      if (seconds < 60) return `${seconds}s`;
      const minutes = Math.floor(seconds / 60);
      const remainSec = seconds % 60;
      return `${minutes}m ${remainSec}s`;
    }
    function statusSeverity(status) {
      switch (status) {
        case "COMPLETED":
          return "success";
        case "FAILED":
          return "danger";
        case "CANCELED":
          return "warn";
        case "RUNNING":
          return "info";
        case "QUEUED":
          return "secondary";
        default:
          return "secondary";
      }
    }
    function statusIcon(status) {
      switch (status) {
        case "COMPLETED":
          return "pi pi-check-circle";
        case "FAILED":
          return "pi pi-times-circle";
        case "CANCELED":
          return "pi pi-ban";
        case "RUNNING":
          return "pi pi-spin pi-spinner";
        case "QUEUED":
          return "pi pi-clock";
        default:
          return "pi pi-question";
      }
    }
    function canCancel(job) {
      return job.status === "QUEUED" || job.status === "RUNNING";
    }
    function handleCancel(job) {
      if (job.cancelFn) {
        job.cancelFn();
      } else {
        store.cancelJob(job.id);
      }
    }
    function logLevelSeverity(level) {
      switch (level) {
        case "ERROR":
          return "danger";
        case "WARN":
          return "warn";
        default:
          return "info";
      }
    }
    return (_ctx, _cache) => {
      const _directive_tooltip = resolveDirective("tooltip");
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        createCommentVNode(" Toolbar "),
        createElementVNode("div", _hoisted_2$3, [
          createVNode(unref(Select), {
            modelValue: unref(statusFilter),
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(statusFilter) ? statusFilter.value = $event : null),
            options: statusOptions,
            optionLabel: "label",
            optionValue: "value",
            class: "jobs-filter",
            size: "small"
          }, null, 8, ["modelValue"]),
          createElementVNode(
            "span",
            _hoisted_3$3,
            toDisplayString(unref(filteredJobs).length) + " job(s)",
            1
            /* TEXT */
          ),
          _cache[3] || (_cache[3] = createElementVNode(
            "div",
            { class: "jobs-toolbar-spacer" },
            null,
            -1
            /* CACHED */
          )),
          createVNode(unref(Button), {
            icon: "pi pi-trash",
            label: "Clear Completed",
            severity: "secondary",
            size: "small",
            text: "",
            disabled: unref(store).completedJobs.value.length === 0,
            onClick: _cache[1] || (_cache[1] = ($event) => unref(store).clearCompleted())
          }, null, 8, ["disabled"])
        ]),
        createCommentVNode(" Empty state "),
        unref(filteredJobs).length === 0 ? (openBlock(), createElementBlock("div", _hoisted_4$3, [..._cache[4] || (_cache[4] = [
          createElementVNode(
            "i",
            { class: "pi pi-bolt jobs-empty-icon" },
            null,
            -1
            /* CACHED */
          ),
          createElementVNode(
            "span",
            null,
            "No jobs yet",
            -1
            /* CACHED */
          ),
          createElementVNode(
            "small",
            null,
            "Actions executed via the context menu will appear here",
            -1
            /* CACHED */
          )
        ])])) : (openBlock(), createElementBlock(
          Fragment,
          { key: 1 },
          [
            createCommentVNode(" Jobs Table "),
            createVNode(unref(DataTable), {
              value: unref(filteredJobs),
              expandedRows: unref(expandedRows),
              "onUpdate:expandedRows": _cache[2] || (_cache[2] = ($event) => isRef(expandedRows) ? expandedRows.value = $event : null),
              dataKey: "id",
              size: "small",
              scrollable: "",
              scrollHeight: "flex",
              class: "jobs-table",
              stripedRows: ""
            }, {
              expansion: withCtx(({ data }) => [
                createElementVNode("div", _hoisted_9, [
                  data.logs.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_10, "No log entries")) : createCommentVNode("v-if", true),
                  (openBlock(true), createElementBlock(
                    Fragment,
                    null,
                    renderList(data.logs, (log, idx) => {
                      return openBlock(), createElementBlock("div", {
                        key: idx,
                        class: "job-log-entry"
                      }, [
                        createVNode(unref(Tag), {
                          severity: logLevelSeverity(log.level),
                          value: log.level,
                          class: "log-level-tag"
                        }, null, 8, ["severity", "value"]),
                        log.timestamp ? (openBlock(), createElementBlock(
                          "span",
                          _hoisted_11,
                          toDisplayString(log.timestamp),
                          1
                          /* TEXT */
                        )) : createCommentVNode("v-if", true),
                        createElementVNode(
                          "span",
                          _hoisted_12,
                          toDisplayString(log.message),
                          1
                          /* TEXT */
                        )
                      ]);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ])
              ]),
              default: withCtx(() => [
                createVNode(unref(Column), {
                  expander: "",
                  style: { "width": "2.5rem" }
                }),
                createVNode(unref(Column), {
                  header: "Status",
                  style: { "width": "7rem" }
                }, {
                  body: withCtx(({ data }) => [
                    createVNode(unref(Tag), {
                      severity: statusSeverity(data.status),
                      value: data.status
                    }, {
                      icon: withCtx(() => [
                        createElementVNode(
                          "i",
                          {
                            class: normalizeClass(statusIcon(data.status)),
                            style: { "margin-right": "0.25rem" }
                          },
                          null,
                          2
                          /* CLASS */
                        )
                      ]),
                      _: 2
                      /* DYNAMIC */
                    }, 1032, ["severity", "value"])
                  ]),
                  _: 1
                  /* STABLE */
                }),
                createVNode(unref(Column), {
                  header: "Action",
                  field: "actionLabel",
                  style: { "min-width": "12rem" }
                }),
                createVNode(unref(Column), {
                  header: "Progress",
                  style: { "min-width": "12rem" }
                }, {
                  body: withCtx(({ data }) => [
                    canCancel(data) ? (openBlock(), createElementBlock("div", _hoisted_5$3, [
                      createVNode(unref(ProgressBar), {
                        value: data.progress,
                        showValue: true,
                        style: { "height": "1.25rem" }
                      }, null, 8, ["value"]),
                      data.progressMessage ? (openBlock(), createElementBlock(
                        "small",
                        _hoisted_6$3,
                        toDisplayString(data.progressMessage),
                        1
                        /* TEXT */
                      )) : createCommentVNode("v-if", true)
                    ])) : data.status === "COMPLETED" ? (openBlock(), createBlock(unref(Tag), {
                      key: 1,
                      severity: "success",
                      value: "Done"
                    })) : data.status === "FAILED" ? (openBlock(), createBlock(unref(Tag), {
                      key: 2,
                      severity: "danger",
                      value: "Failed"
                    })) : data.status === "CANCELED" ? (openBlock(), createBlock(unref(Tag), {
                      key: 3,
                      severity: "warn",
                      value: "Canceled"
                    })) : (openBlock(), createElementBlock(
                      "span",
                      _hoisted_7$2,
                      toDisplayString(data.status),
                      1
                      /* TEXT */
                    ))
                  ]),
                  _: 1
                  /* STABLE */
                }),
                createVNode(unref(Column), {
                  header: "Duration",
                  style: { "width": "6rem" }
                }, {
                  body: withCtx(({ data }) => [
                    createElementVNode(
                      "span",
                      _hoisted_8$2,
                      toDisplayString(formatDuration(data)),
                      1
                      /* TEXT */
                    )
                  ]),
                  _: 1
                  /* STABLE */
                }),
                createVNode(unref(Column), {
                  header: "",
                  style: { "width": "3.5rem" }
                }, {
                  body: withCtx(({ data }) => [
                    canCancel(data) ? withDirectives((openBlock(), createBlock(unref(Button), {
                      key: 0,
                      icon: "pi pi-times",
                      severity: "danger",
                      size: "small",
                      text: "",
                      rounded: "",
                      onClick: ($event) => handleCancel(data)
                    }, null, 8, ["onClick"])), [
                      [
                        _directive_tooltip,
                        "Cancel",
                        void 0,
                        { top: true }
                      ]
                    ]) : createCommentVNode("v-if", true)
                  ]),
                  _: 1
                  /* STABLE */
                })
              ]),
              _: 1
              /* STABLE */
            }, 8, ["value", "expandedRows"])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        ))
      ]);
    };
  }
});

const JobsPanel = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-63ae1476"]]);

const _hoisted_1$2 = { class: "command-palette" };
const _hoisted_2$2 = { class: "command-palette-input" };
const _hoisted_3$2 = {
  key: 0,
  class: "command-palette-list"
};
const _hoisted_4$2 = { class: "command-palette-category" };
const _hoisted_5$2 = ["onClick", "onMouseenter"];
const _hoisted_6$2 = { class: "command-palette-item-label" };
const _hoisted_7$1 = {
  key: 1,
  class: "command-palette-item-keybinding"
};
const _hoisted_8$1 = {
  key: 1,
  class: "command-palette-empty"
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "CommandPalette",
  props: {
    commandRegistry: {},
    contextProvider: { type: Function }
  },
  setup(__props, { expose: __expose }) {
    const props = __props;
    const visible = ref(false);
    const query = ref("");
    const activeCommandId = ref("");
    const inputRef = ref(null);
    const allCommands = computed(() => {
      const context = props.contextProvider();
      return props.commandRegistry.getExecutableCommands(context);
    });
    const filteredCommands = computed(() => {
      if (!query.value) return allCommands.value;
      const q = query.value.toLowerCase();
      return allCommands.value.filter((cmd) => fuzzyMatch(cmd, q));
    });
    const groupedCommands = computed(() => {
      const groups = /* @__PURE__ */ new Map();
      for (const cmd of filteredCommands.value) {
        const cat = cmd.category || "Other";
        if (!groups.has(cat)) groups.set(cat, []);
        groups.get(cat).push(cmd);
      }
      return Array.from(groups.entries()).map(([category, commands]) => ({ category, commands }));
    });
    const flatCommandIds = computed(() => filteredCommands.value.map((c) => c.commandId));
    function open() {
      query.value = "";
      activeCommandId.value = flatCommandIds.value[0] || "";
      visible.value = true;
      nextTick(() => {
        const el = inputRef.value?.$el?.querySelector?.("input") || inputRef.value?.$el;
        if (el?.focus) el.focus();
      });
    }
    function close() {
      visible.value = false;
    }
    function onHide() {
      query.value = "";
      activeCommandId.value = "";
    }
    function onInputKeydown(e) {
      const ids = flatCommandIds.value;
      const currentIdx = ids.indexOf(activeCommandId.value);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        const next = currentIdx < ids.length - 1 ? currentIdx + 1 : 0;
        activeCommandId.value = ids[next] || "";
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prev = currentIdx > 0 ? currentIdx - 1 : ids.length - 1;
        activeCommandId.value = ids[prev] || "";
      } else if (e.key === "Enter") {
        e.preventDefault();
        const cmd = filteredCommands.value.find((c) => c.commandId === activeCommandId.value);
        if (cmd) executeCommand(cmd);
      } else if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    }
    function executeCommand(cmd) {
      close();
      props.commandRegistry.execute(cmd.commandId).catch((err) => {
        console.error(`[CommandPalette] Error executing ${cmd.commandId}:`, err);
      });
    }
    function fuzzyMatch(cmd, query2) {
      const target = `${cmd.label} ${cmd.category} ${cmd.commandId}`.toLowerCase();
      const terms = query2.split(/\s+/);
      return terms.every((t) => target.includes(t));
    }
    function formatKeybinding(kb) {
      return kb.split("+").map((k) => k.charAt(0).toUpperCase() + k.slice(1)).join("+");
    }
    watch(flatCommandIds, (ids) => {
      if (!ids.includes(activeCommandId.value)) {
        activeCommandId.value = ids[0] || "";
      }
    });
    __expose({ open, close, visible });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(unref(Dialog), {
        visible: unref(visible),
        "onUpdate:visible": _cache[1] || (_cache[1] = ($event) => isRef(visible) ? visible.value = $event : null),
        modal: "",
        closable: false,
        showHeader: false,
        position: "top",
        style: { width: "600px", marginTop: "80px" },
        contentStyle: { padding: 0 },
        onHide
      }, {
        default: withCtx(() => [
          createElementVNode("div", _hoisted_1$2, [
            createElementVNode("div", _hoisted_2$2, [
              _cache[2] || (_cache[2] = createElementVNode(
                "i",
                { class: "pi pi-search" },
                null,
                -1
                /* CACHED */
              )),
              createVNode(unref(InputText), {
                ref_key: "inputRef",
                ref: inputRef,
                modelValue: unref(query),
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(query) ? query.value = $event : null),
                placeholder: "Type a command...",
                class: "command-palette-search",
                onKeydown: onInputKeydown
              }, null, 8, ["modelValue"])
            ]),
            unref(filteredCommands).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_3$2, [
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(unref(groupedCommands), (group) => {
                  return openBlock(), createElementBlock("div", {
                    key: group.category
                  }, [
                    createElementVNode(
                      "div",
                      _hoisted_4$2,
                      toDisplayString(group.category),
                      1
                      /* TEXT */
                    ),
                    (openBlock(true), createElementBlock(
                      Fragment,
                      null,
                      renderList(group.commands, (cmd) => {
                        return openBlock(), createElementBlock("div", {
                          key: cmd.commandId,
                          class: normalizeClass(["command-palette-item", { "command-palette-item--active": cmd.commandId === unref(activeCommandId) }]),
                          onClick: ($event) => executeCommand(cmd),
                          onMouseenter: ($event) => activeCommandId.value = cmd.commandId
                        }, [
                          cmd.icon ? (openBlock(), createElementBlock(
                            "i",
                            {
                              key: 0,
                              class: normalizeClass([cmd.icon, "command-palette-item-icon"])
                            },
                            null,
                            2
                            /* CLASS */
                          )) : createCommentVNode("v-if", true),
                          createElementVNode(
                            "span",
                            _hoisted_6$2,
                            toDisplayString(cmd.label),
                            1
                            /* TEXT */
                          ),
                          cmd.keybinding ? (openBlock(), createElementBlock(
                            "span",
                            _hoisted_7$1,
                            toDisplayString(formatKeybinding(cmd.keybinding)),
                            1
                            /* TEXT */
                          )) : createCommentVNode("v-if", true)
                        ], 42, _hoisted_5$2);
                      }),
                      128
                      /* KEYED_FRAGMENT */
                    ))
                  ]);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])) : (openBlock(), createElementBlock("div", _hoisted_8$1, " No commands found "))
          ])
        ]),
        _: 1
        /* STABLE */
      }, 8, ["visible"]);
    };
  }
});

const CommandPalette = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-fcd6fe46"]]);

const _hoisted_1$1 = { class: "action-approval" };
const _hoisted_2$1 = { class: "action-approval-message-text" };
const _hoisted_3$1 = {
  key: 1,
  class: "action-approval-actions"
};
const _hoisted_4$1 = ["for"];
const _hoisted_5$1 = ["id", "checked", "onChange"];
const _hoisted_6$1 = { class: "action-approval-item-label" };
const _hoisted_7 = { class: "action-approval-item-name" };
const _hoisted_8 = {
  key: 0,
  class: "action-approval-item-desc"
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ActionApprovalDialog",
  props: {
    resultStatus: {},
    resultMessage: {},
    actions: {}
  },
  setup(__props, { expose: __expose }) {
    const props = __props;
    const tsm = inject$1("tsm");
    function getEventBus() {
      return tsm?.getService?.("gene.eventbus") || tsm?.service?.("gene.eventbus");
    }
    const visible = ref(false);
    const selected = ref([]);
    const proposedActions = computed(() => props.actions);
    const selectedCount = computed(() => selected.value.length);
    let dismissTimeout = null;
    function isSelected(id) {
      return selected.value.includes(id);
    }
    function toggleAction(id) {
      if (selected.value.includes(id)) {
        selected.value = selected.value.filter((s) => s !== id);
      } else {
        selected.value = [...selected.value, id];
      }
    }
    const dialogTitle = computed(() => {
      switch (props.resultStatus) {
        case "SUCCESS":
          return "Action Completed";
        case "WARNING":
          return "Action Completed with Warnings";
        case "ERROR":
          return "Action Failed";
        default:
          return "Action Result";
      }
    });
    const statusIcon = computed(() => {
      switch (props.resultStatus) {
        case "SUCCESS":
          return "pi pi-check-circle";
        case "WARNING":
          return "pi pi-exclamation-triangle";
        case "ERROR":
          return "pi pi-times-circle";
        default:
          return "pi pi-info-circle";
      }
    });
    const statusClass = computed(() => {
      switch (props.resultStatus) {
        case "SUCCESS":
          return "action-approval-message--success";
        case "WARNING":
          return "action-approval-message--warning";
        case "ERROR":
          return "action-approval-message--error";
        default:
          return "action-approval-message--info";
      }
    });
    function open() {
      selected.value = props.actions.filter((a) => a.autoExecute).map((a) => a.commandId);
      visible.value = true;
      dismissTimeout = setTimeout(() => {
        if (visible.value) onDismiss();
      }, 3e4);
    }
    function onExecute() {
      if (dismissTimeout) clearTimeout(dismissTimeout);
      const actions = props.actions.filter((a) => selected.value.includes(a.commandId));
      visible.value = false;
      getEventBus()?.emit("approval:execute", actions);
    }
    function onDismiss() {
      if (dismissTimeout) clearTimeout(dismissTimeout);
      visible.value = false;
    }
    __expose({ open, close: onDismiss, visible });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(unref(Dialog), {
        visible: unref(visible),
        "onUpdate:visible": _cache[0] || (_cache[0] = ($event) => isRef(visible) ? visible.value = $event : null),
        modal: "",
        header: unref(dialogTitle),
        style: { width: "500px" },
        onHide: onDismiss
      }, {
        footer: withCtx(() => [
          createVNode(unref(Button), {
            label: "Dismiss",
            severity: "secondary",
            onClick: onDismiss
          }),
          createVNode(unref(Button), {
            label: "Execute Selected",
            disabled: unref(selectedCount) === 0,
            onClick: onExecute
          }, null, 8, ["disabled"])
        ]),
        default: withCtx(() => [
          createElementVNode("div", _hoisted_1$1, [
            __props.resultMessage ? (openBlock(), createElementBlock(
              "div",
              {
                key: 0,
                class: normalizeClass(["action-approval-message", unref(statusClass)])
              },
              [
                createElementVNode(
                  "i",
                  {
                    class: normalizeClass([unref(statusIcon), "action-approval-status-icon"])
                  },
                  null,
                  2
                  /* CLASS */
                ),
                createElementVNode(
                  "span",
                  _hoisted_2$1,
                  toDisplayString(__props.resultMessage),
                  1
                  /* TEXT */
                )
              ],
              2
              /* CLASS */
            )) : createCommentVNode("v-if", true),
            unref(proposedActions).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_3$1, [
              _cache[1] || (_cache[1] = createElementVNode(
                "div",
                { class: "action-approval-label" },
                "Proposed follow-up actions:",
                -1
                /* CACHED */
              )),
              (openBlock(true), createElementBlock(
                Fragment,
                null,
                renderList(unref(proposedActions), (action, idx) => {
                  return openBlock(), createElementBlock("label", {
                    key: action.commandId,
                    for: "approval-cb-" + idx,
                    class: normalizeClass(["action-approval-item", { "action-approval-item--selected": isSelected(action.commandId) }])
                  }, [
                    createElementVNode("input", {
                      type: "checkbox",
                      id: "approval-cb-" + idx,
                      checked: isSelected(action.commandId),
                      class: "action-approval-checkbox",
                      onChange: ($event) => toggleAction(action.commandId)
                    }, null, 40, _hoisted_5$1),
                    createElementVNode("div", _hoisted_6$1, [
                      createElementVNode(
                        "span",
                        _hoisted_7,
                        toDisplayString(action.label),
                        1
                        /* TEXT */
                      ),
                      action.description ? (openBlock(), createElementBlock(
                        "span",
                        _hoisted_8,
                        toDisplayString(action.description),
                        1
                        /* TEXT */
                      )) : createCommentVNode("v-if", true)
                    ])
                  ], 10, _hoisted_4$1);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])) : createCommentVNode("v-if", true)
          ])
        ]),
        _: 1
        /* STABLE */
      }, 8, ["visible", "header"]);
    };
  }
});

const ActionApprovalDialog = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-8eba24c1"]]);

const _hoisted_1 = { class: "xmi-import-dialog" };
const _hoisted_2 = { class: "xmi-import-info" };
const _hoisted_3 = { class: "xmi-import-details" };
const _hoisted_4 = { class: "xmi-import-name" };
const _hoisted_5 = { class: "xmi-import-size" };
const _hoisted_6 = { class: "xmi-import-mode" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "XmiImportDialog",
  props: {
    xmiContent: {},
    name: {}
  },
  setup(__props, { expose: __expose }) {
    const props = __props;
    const tsm = inject$1("tsm");
    function getEventBus() {
      return tsm?.getService?.("gene.eventbus") || tsm?.service?.("gene.eventbus");
    }
    const visible = ref(false);
    const mode = ref("STANDALONE");
    const artifactName = computed(() => props.name || "Action Result");
    const objectCount = computed(() => {
      if (!props.xmiContent) return "";
      const matches = props.xmiContent.match(/<[a-zA-Z]+:/g);
      const count = matches ? matches.length : 0;
      return count > 0 ? `~${count} element(s)` : "XMI data";
    });
    function open() {
      mode.value = "STANDALONE";
      visible.value = true;
    }
    function onImport() {
      visible.value = false;
      getEventBus()?.emit("xmiImport:execute", { mode: mode.value, xmiContent: props.xmiContent });
    }
    function onCancel() {
      visible.value = false;
    }
    __expose({ open, close: onCancel, visible });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(unref(Dialog), {
        visible: unref(visible),
        "onUpdate:visible": _cache[6] || (_cache[6] = ($event) => isRef(visible) ? visible.value = $event : null),
        modal: "",
        header: "Import XMI Result",
        style: { width: "480px" },
        onHide: onCancel
      }, {
        footer: withCtx(() => [
          createVNode(unref(Button), {
            label: "Cancel",
            severity: "secondary",
            onClick: onCancel
          }),
          createVNode(unref(Button), {
            label: "Import",
            icon: "pi pi-file-import",
            onClick: onImport
          })
        ]),
        default: withCtx(() => [
          createElementVNode("div", _hoisted_1, [
            createElementVNode("div", _hoisted_2, [
              _cache[7] || (_cache[7] = createElementVNode(
                "i",
                { class: "pi pi-file-import xmi-import-icon" },
                null,
                -1
                /* CACHED */
              )),
              createElementVNode("div", _hoisted_3, [
                createElementVNode(
                  "div",
                  _hoisted_4,
                  toDisplayString(unref(artifactName)),
                  1
                  /* TEXT */
                ),
                createElementVNode(
                  "div",
                  _hoisted_5,
                  toDisplayString(unref(objectCount)),
                  1
                  /* TEXT */
                )
              ])
            ]),
            createElementVNode("div", _hoisted_6, [
              _cache[11] || (_cache[11] = createElementVNode(
                "div",
                { class: "xmi-import-mode-label" },
                "Import mode:",
                -1
                /* CACHED */
              )),
              createElementVNode(
                "div",
                {
                  class: normalizeClass(["xmi-import-option", { "xmi-import-option--selected": unref(mode) === "STANDALONE" }]),
                  onClick: _cache[1] || (_cache[1] = ($event) => mode.value = "STANDALONE")
                },
                [
                  createVNode(unref(RadioButton), {
                    modelValue: unref(mode),
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(mode) ? mode.value = $event : null),
                    value: "STANDALONE",
                    inputId: "mode-standalone"
                  }, null, 8, ["modelValue"]),
                  _cache[8] || (_cache[8] = createElementVNode(
                    "label",
                    {
                      for: "mode-standalone",
                      class: "xmi-import-option-content"
                    },
                    [
                      createElementVNode("span", { class: "xmi-import-option-title" }, "Open standalone"),
                      createElementVNode("span", { class: "xmi-import-option-desc" }, "Open as a fresh view, loading referenced resources too")
                    ],
                    -1
                    /* CACHED */
                  ))
                ],
                2
                /* CLASS */
              ),
              createElementVNode(
                "div",
                {
                  class: normalizeClass(["xmi-import-option", { "xmi-import-option--selected": unref(mode) === "MERGE" }]),
                  onClick: _cache[3] || (_cache[3] = ($event) => mode.value = "MERGE")
                },
                [
                  createVNode(unref(RadioButton), {
                    modelValue: unref(mode),
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => isRef(mode) ? mode.value = $event : null),
                    value: "MERGE",
                    inputId: "mode-merge-add"
                  }, null, 8, ["modelValue"]),
                  _cache[9] || (_cache[9] = createElementVNode(
                    "label",
                    {
                      for: "mode-merge-add",
                      class: "xmi-import-option-content"
                    },
                    [
                      createElementVNode("span", { class: "xmi-import-option-title" }, "Add to view"),
                      createElementVNode("span", { class: "xmi-import-option-desc" }, "Add as a resource to the current view")
                    ],
                    -1
                    /* CACHED */
                  ))
                ],
                2
                /* CLASS */
              ),
              createElementVNode(
                "div",
                {
                  class: normalizeClass(["xmi-import-option", { "xmi-import-option--selected": unref(mode) === "REPLACE" }]),
                  onClick: _cache[5] || (_cache[5] = ($event) => mode.value = "REPLACE")
                },
                [
                  createVNode(unref(RadioButton), {
                    modelValue: unref(mode),
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => isRef(mode) ? mode.value = $event : null),
                    value: "REPLACE",
                    inputId: "mode-replace"
                  }, null, 8, ["modelValue"]),
                  _cache[10] || (_cache[10] = createElementVNode(
                    "label",
                    {
                      for: "mode-replace",
                      class: "xmi-import-option-content"
                    },
                    [
                      createElementVNode("span", { class: "xmi-import-option-title" }, "Replace"),
                      createElementVNode("span", { class: "xmi-import-option-desc" }, "Replace the current view with only this file")
                    ],
                    -1
                    /* CACHED */
                  ))
                ],
                2
                /* CLASS */
              )
            ])
          ])
        ]),
        _: 1
        /* STABLE */
      }, 8, ["visible"]);
    };
  }
});

const XmiImportDialog = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d80d9360"]]);

function feat(obj, name) {
  if (obj[name] !== void 0) return obj[name];
  if (obj.eClass && obj.eGet) {
    const features = obj.eClass().getEAllStructuralFeatures?.() || obj.eClass().getEStructuralFeatures?.() || [];
    for (const f of features) {
      if (f.getName() === name) return obj.eGet(f);
    }
  }
  return void 0;
}
function toArray(val) {
  if (!val) return [];
  if (Array.isArray(val)) return val;
  if (typeof val.toArray === "function") return val.toArray();
  if (typeof val[Symbol.iterator] === "function") return Array.from(val);
  return [];
}
const _states = /* @__PURE__ */ new Map();
function createState() {
  return {
    capabilities: ref(null),
    loading: ref(false),
    error: ref(null)
  };
}
function getState(baseUrl) {
  if (!_states.has(baseUrl)) {
    _states.set(baseUrl, createState());
  }
  return _states.get(baseUrl);
}
function toServiceCapabilities(eObj) {
  const rawEndpoints = toArray(feat(eObj, "endpoints"));
  const endpoints = rawEndpoints.map((ep) => ({
    id: feat(ep, "id"),
    name: feat(ep, "name"),
    description: feat(ep, "description"),
    path: feat(ep, "path"),
    httpMethod: feat(ep, "httpMethod"),
    inputType: feat(ep, "inputType"),
    outputType: feat(ep, "outputType"),
    asyncSupported: feat(ep, "asyncSupported") === true || feat(ep, "asyncSupported") === "true",
    parameters: toArray(feat(ep, "parameters")).map((p) => ({
      name: feat(p, "name"),
      type: feat(p, "type"),
      required: feat(p, "required") === true || feat(p, "required") === "true",
      description: feat(p, "description"),
      defaultValue: feat(p, "defaultValue")
    })),
    category: feat(ep, "category")
  }));
  const jm = feat(eObj, "jobManagement");
  const ac = feat(eObj, "authConfig");
  const authConfig = ac ? {
    authMethod: feat(ac, "authMethod") || "NONE",
    authorizationEndpoint: feat(ac, "authorizationEndpoint"),
    tokenEndpoint: feat(ac, "tokenEndpoint"),
    logoutEndpoint: feat(ac, "logoutEndpoint"),
    clientId: feat(ac, "clientId"),
    scopes: feat(ac, "scopes"),
    issuer: feat(ac, "issuer")
  } : void 0;
  return {
    name: feat(eObj, "name"),
    version: feat(eObj, "version"),
    endpoints,
    jobManagement: jm ? {
      statusEndpoint: feat(jm, "statusEndpoint"),
      cancelEndpoint: feat(jm, "cancelEndpoint"),
      resultEndpoint: feat(jm, "resultEndpoint"),
      pollIntervalMs: parseInt(feat(jm, "pollIntervalMs"), 10) || 2e3,
      maxJobDurationMs: parseInt(feat(jm, "maxJobDurationMs"), 10) || 3e5
    } : void 0,
    authConfig
  };
}
async function fetchCapabilities(baseUrl) {
  const state = getState(baseUrl);
  state.loading.value = true;
  state.error.value = null;
  try {
    const url = baseUrl.replace(/\/$/, "") + "/capabilities";
    const response = await fetch(url, {
      headers: { "Accept": "application/xmi, application/xml, application/json" }
    });
    if (!response.ok) {
      state.error.value = `HTTP ${response.status}: ${response.statusText}`;
      return null;
    }
    const contentType = response.headers.get("content-type") || "";
    let data;
    if (contentType.includes("xml") || contentType.includes("xmi")) {
      const xmiString = await response.text();
      let eObj = null;
      try {
        eObj = parseCapabilitiesXmi(xmiString);
      } catch (parseErr) {
        console.error("[useCapabilities] XMI parse error:", parseErr);
        state.error.value = `XMI parse error: ${parseErr}`;
        return null;
      }
      if (!eObj) {
        state.error.value = "Failed to parse XMI capabilities response";
        return null;
      }
      data = toServiceCapabilities(eObj);
    } else {
      data = await response.json();
    }
    state.capabilities.value = data;
    return data;
  } catch (err) {
    state.error.value = err.message || String(err);
    return null;
  } finally {
    state.loading.value = false;
  }
}
function autoRegisterActions(baseUrl, capabilities, registry) {
  const base = baseUrl.replace(/\/$/, "");
  const ac = capabilities.authConfig;
  const authConfig = ac && ac.authMethod !== "NONE" ? {
    authType: ac.authMethod === "OAUTH2_PKCE" ? "OAUTH2" : ac.authMethod,
    authorizationEndpoint: ac.authorizationEndpoint,
    tokenEndpoint: ac.tokenEndpoint,
    logoutEndpoint: ac.logoutEndpoint,
    clientId: ac.clientId,
    scopes: ac.scopes
  } : void 0;
  for (const ep of capabilities.endpoints) {
    const actionId = `remote.${capabilities.name || "server"}.${ep.id}`;
    const httpMethod = ep.httpMethod || "POST";
    const serializationMap = {
      APPLICATION_JSON: "JSON_BODY",
      APPLICATION_XMI: "XMI_BODY",
      TEXT_PLAIN: "QUERY_PARAMS"
    };
    registry.register({
      definition: {
        actionId,
        label: ep.name || ep.id,
        description: ep.description || "",
        actionScope: "OBJECT",
        actionType: "CUSTOM",
        endpointUrl: base + ep.path,
        httpMethod,
        serialization: serializationMap[ep.inputType] || "JSON_BODY",
        contentType: ep.inputType === "APPLICATION_XMI" ? "application/xml" : "application/json",
        enabled: true,
        perspectiveIds: [],
        parameters: (ep.parameters || []).map((p) => ({
          name: p.name,
          type: p.type || "STRING",
          required: p.required || false,
          defaultValue: p.defaultValue
        })),
        returnTypes: [],
        executionMode: ep.asyncSupported ? "ASYNC" : "SYNC",
        asyncConfig: ep.asyncSupported && capabilities.jobManagement ? {
          pollIntervalMs: capabilities.jobManagement.pollIntervalMs || 2e3,
          maxJobDurationMs: capabilities.jobManagement.maxJobDurationMs || 3e5,
          statusEndpoint: base + (capabilities.jobManagement.statusEndpoint || ""),
          cancelEndpoint: base + (capabilities.jobManagement.cancelEndpoint || ""),
          resultEndpoint: base + (capabilities.jobManagement.resultEndpoint || "")
        } : void 0,
        authConfig,
        category: ep.category
      },
      source: "plugin",
      moduleId: `discovery:${capabilities.name || baseUrl}`
    });
  }
}
function useCapabilities(baseUrl) {
  const state = getState(baseUrl);
  return {
    capabilities: state.capabilities,
    loading: state.loading,
    error: state.error,
    fetch: () => fetchCapabilities(baseUrl)
  };
}

const COMMAND_ANNOTATION_SOURCE = "http://gene/model/command/Command";
const ECORE_TYPE_MAP = {
  "EString": "string",
  "EInt": "number",
  "EBoolean": "boolean",
  "EFloat": "number",
  "EDouble": "number",
  "ELong": "number"
};
function parseCommandEcore(ecoreXml, moduleId) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(ecoreXml, "text/xml");
  const parseError = doc.querySelector("parsererror");
  if (parseError) {
    console.error("[EcoreCommandParser] XML parse error:", parseError.textContent);
    return [];
  }
  const commands = [];
  const classifiers = doc.querySelectorAll("eClassifiers");
  for (const classifier of classifiers) {
    const type = classifier.getAttribute("xsi:type");
    if (type !== "ecore:EClass") continue;
    const superTypes = classifier.getAttribute("eSuperTypes") || "";
    if (!superTypes.includes("CommandInterface") && !superTypes.includes("command.ecore#//CommandInterface")) {
      continue;
    }
    const operations = classifier.querySelectorAll("eOperations");
    for (const op of operations) {
      const opName = op.getAttribute("name");
      if (!opName) continue;
      const annotation = findAnnotation(op, COMMAND_ANNOTATION_SOURCE);
      if (!annotation) continue;
      const details = parseAnnotationDetails(annotation);
      const commandId = details.commandId || `${moduleId}.${opName}`;
      const label = details.label || opName;
      const category = details.category || "TOOLS";
      const scope = details.scope || "GLOBAL";
      const parameters = [];
      const eParams = op.querySelectorAll("eParameters");
      for (const param of eParams) {
        const paramName = param.getAttribute("name");
        if (!paramName) continue;
        const eType = param.getAttribute("eType") || "";
        const tsType = mapEcoreType(eType);
        const lowerBound = param.getAttribute("lowerBound");
        const required = lowerBound ? parseInt(lowerBound, 10) > 0 : false;
        parameters.push({ name: paramName, type: tsType, required });
      }
      commands.push({
        commandId,
        label,
        category,
        scope,
        icon: details.icon || void 0,
        keybinding: details.keybinding || void 0,
        when: details.when || void 0,
        parameters,
        moduleId,
        enabled: true
      });
    }
  }
  return commands;
}
function findAnnotation(element, source) {
  const annotations = element.querySelectorAll("eAnnotations");
  for (const ann of annotations) {
    if (ann.getAttribute("source") === source) return ann;
  }
  return null;
}
function parseAnnotationDetails(annotation) {
  const details = {};
  const detailElements = annotation.querySelectorAll("details");
  for (const detail of detailElements) {
    const key = detail.getAttribute("key");
    const value = detail.getAttribute("value");
    if (key && value) details[key] = value;
  }
  return details;
}
function mapEcoreType(ecoreType) {
  const parts = ecoreType.split("#//");
  const typeName = parts.length > 1 ? parts[parts.length - 1] : ecoreType;
  return ECORE_TYPE_MAP[typeName] || "string";
}

class CommandRegistryImpl {
  commands = /* @__PURE__ */ new Map();
  handlers = /* @__PURE__ */ new Map();
  listeners = /* @__PURE__ */ new Set();
  actionRegistry = null;
  setActionRegistry(registry) {
    this.actionRegistry = registry;
  }
  registerCommand(cmd) {
    this.commands.set(cmd.definition.commandId, cmd);
    if (cmd.handler) {
      this.handlers.set(cmd.definition.commandId, cmd.handler);
    }
    this.notifyChange();
  }
  registerCommandsFromEcore(ecoreContent, moduleId) {
    const defs = parseCommandEcore(ecoreContent, moduleId);
    for (const def of defs) {
      this.commands.set(def.commandId, { definition: def });
    }
    if (defs.length > 0) this.notifyChange();
    return defs;
  }
  registerHandler(commandId, handler) {
    this.handlers.set(commandId, handler);
    const cmd = this.commands.get(commandId);
    if (cmd) cmd.handler = handler;
  }
  unregisterByModule(moduleId) {
    const toRemove = [];
    for (const [id, cmd] of this.commands) {
      if (cmd.definition.moduleId === moduleId) {
        toRemove.push(id);
      }
    }
    for (const id of toRemove) {
      this.commands.delete(id);
      this.handlers.delete(id);
    }
    if (toRemove.length > 0) this.notifyChange();
  }
  getCommand(commandId) {
    return this.commands.get(commandId)?.definition;
  }
  getAllCommands() {
    const cmds = Array.from(this.commands.values()).map((c) => c.definition);
    if (this.actionRegistry) {
      for (const action of this.actionRegistry.getAllActions()) {
        const def = action.definition;
        const actionId = def.actionId;
        if (!this.commands.has(actionId)) {
          cmds.push({
            commandId: actionId,
            label: def.label || actionId,
            category: def.actionType || "TOOLS",
            scope: def.actionScope || "GLOBAL",
            icon: def.icon,
            keybinding: void 0,
            when: void 0,
            parameters: [],
            moduleId: action.moduleId || "unknown",
            enabled: def.enabled !== false
          });
        }
      }
    }
    return cmds;
  }
  getCommandsByCategory(category) {
    return this.getAllCommands().filter((c) => c.category === category);
  }
  getExecutableCommands(context) {
    return this.getAllCommands().filter((cmd) => {
      if (!cmd.enabled) return false;
      if (cmd.when && !evaluateWhen(cmd.when, context)) return false;
      return true;
    });
  }
  async execute(commandId, args) {
    const handler = this.handlers.get(commandId);
    if (handler) {
      await handler(args);
      return;
    }
    console.warn(`[CommandRegistry] No handler for command: ${commandId}`);
  }
  hasHandler(commandId) {
    return this.handlers.has(commandId);
  }
  onChange(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  notifyChange() {
    for (const listener of this.listeners) {
      try {
        listener();
      } catch (e) {
        console.error("[CommandRegistry] Listener error:", e);
      }
    }
  }
}
function evaluateWhen(when, context) {
  const parts = when.split("&&").map((s) => s.trim());
  for (const part of parts) {
    const eqMatch = part.match(/^(\w+)\s*==\s*'([^']*)'$/);
    if (eqMatch) {
      const [, key, value] = eqMatch;
      if (String(context[key]) !== value) return false;
      continue;
    }
    const neqMatch = part.match(/^(\w+)\s*!=\s*'([^']*)'$/);
    if (neqMatch) {
      const [, key, value] = neqMatch;
      if (String(context[key]) === value) return false;
      continue;
    }
    const negMatch = part.match(/^!(\w+)$/);
    if (negMatch) {
      if (context[negMatch[1]]) return false;
      continue;
    }
    if (/^\w+$/.test(part)) {
      if (!context[part]) return false;
      continue;
    }
    console.warn(`[CommandRegistry] Unknown when-expression part: "${part}"`);
  }
  return true;
}

class KeybindingServiceImpl {
  bindings = /* @__PURE__ */ new Map();
  commandRegistry = null;
  contextProvider = () => ({
    perspectiveId: "",
    hasWorkspace: false,
    hasSelection: false
  });
  boundHandler = null;
  setCommandRegistry(registry) {
    this.commandRegistry = registry;
  }
  setContextProvider(provider) {
    this.contextProvider = provider;
  }
  registerFromCommands(commands) {
    for (const cmd of commands) {
      if (cmd.keybinding) {
        this.register({
          commandId: cmd.commandId,
          keys: cmd.keybinding,
          when: cmd.when
        });
      }
    }
  }
  register(entry) {
    const normalized = normalizeKeys(entry.keys);
    const existing = this.bindings.get(normalized) || [];
    existing.push({ ...entry, keys: normalized });
    this.bindings.set(normalized, existing);
  }
  unregister(commandId) {
    for (const [key, entries] of this.bindings) {
      const filtered = entries.filter((e) => e.commandId !== commandId);
      if (filtered.length === 0) {
        this.bindings.delete(key);
      } else {
        this.bindings.set(key, filtered);
      }
    }
  }
  unregisterByModule(moduleId) {
    if (!this.commandRegistry) return;
    for (const [key, entries] of this.bindings) {
      const filtered = entries.filter((e) => {
        const cmd = this.commandRegistry.getCommand(e.commandId);
        return !cmd || cmd.moduleId !== moduleId;
      });
      if (filtered.length === 0) {
        this.bindings.delete(key);
      } else {
        this.bindings.set(key, filtered);
      }
    }
  }
  getBindingForCommand(commandId) {
    for (const entries of this.bindings.values()) {
      const entry = entries.find((e) => e.commandId === commandId);
      if (entry) return entry.keys;
    }
    return void 0;
  }
  getAllBindings() {
    const result = [];
    for (const entries of this.bindings.values()) {
      result.push(...entries);
    }
    return result;
  }
  activate() {
    if (this.boundHandler) return;
    this.boundHandler = (e) => this.handleKeydown(e);
    document.addEventListener("keydown", this.boundHandler, true);
  }
  deactivate() {
    if (this.boundHandler) {
      document.removeEventListener("keydown", this.boundHandler, true);
      this.boundHandler = null;
    }
  }
  handleKeydown(e) {
    const target = e.target;
    if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable) {
      if (!e.ctrlKey && !e.metaKey && e.key !== "Escape") return;
    }
    const pressed = keyEventToString(e);
    const entries = this.bindings.get(pressed);
    if (!entries || entries.length === 0) return;
    const context = this.contextProvider();
    for (const entry of entries) {
      if (entry.when && !evaluateWhen(entry.when, context)) continue;
      e.preventDefault();
      e.stopPropagation();
      if (this.commandRegistry) {
        this.commandRegistry.execute(entry.commandId).catch((err) => {
          console.error(`[KeybindingService] Error executing ${entry.commandId}:`, err);
        });
      }
      return;
    }
  }
}
function normalizeKeys(keys) {
  return keys.toLowerCase().split("+").map((k) => k.trim()).map((k) => {
    if (k === "cmd" || k === "meta" || k === "command") return "ctrl";
    if (k === "option") return "alt";
    return k;
  }).sort((a, b) => {
    const order = { ctrl: 0, alt: 1, shift: 2 };
    return (order[a] ?? 3) - (order[b] ?? 3);
  }).join("+");
}
function keyEventToString(e) {
  const parts = [];
  if (e.ctrlKey || e.metaKey) parts.push("ctrl");
  if (e.altKey) parts.push("alt");
  if (e.shiftKey) parts.push("shift");
  const key = e.key.toLowerCase();
  if (!["control", "alt", "shift", "meta"].includes(key)) {
    parts.push(key);
  }
  return parts.sort((a, b) => {
    const order = { ctrl: 0, alt: 1, shift: 2 };
    return (order[a] ?? 3) - (order[b] ?? 3);
  }).join("+");
}

class ActionsPluginPackage extends BasicEPackage {
  static eNAME = "actionsplugin";
  static eNS_URI = "http://gene/plugin/actions/1.0";
  static eNS_PREFIX = "actions";
  // Singleton instance
  static _instance;
  static get eINSTANCE() {
    if (!this._instance) {
      this._instance = new ActionsPluginPackage();
      this._instance.init();
    }
    return this._instance;
  }
  /**
   * Literals for quick access to metaclasses and features
   */
  static Literals = {
    ACTIONS_PLUGIN_CONFIG: null,
    ACTIONS_PLUGIN_CONFIG__PLUGIN_ID: null,
    ACTIONS_PLUGIN_CONFIG__ENABLED: null,
    ACTIONS_PLUGIN_CONFIG__SERVER_URLS: null,
    ACTIONS_PLUGIN_CONFIG__DISCOVERY_TIMEOUT: null,
    ACTIONS_PLUGIN_CONFIG__MAX_RETRIES: null
  };
  constructor() {
    super();
    this.setName(ActionsPluginPackage.eNAME);
    this.setNsURI(ActionsPluginPackage.eNS_URI);
    this.setNsPrefix(ActionsPluginPackage.eNS_PREFIX);
  }
  /**
   * Initialize package contents
   */
  init() {
    const actionsPluginConfigClass = new BasicEClass();
    actionsPluginConfigClass.setName("ActionsPluginConfig");
    actionsPluginConfigClass.setAbstract(false);
    actionsPluginConfigClass.setInterface(false);
    this.getEClassifiers().push(actionsPluginConfigClass);
    actionsPluginConfigClass.setEPackage(this);
    ActionsPluginPackage.Literals.ACTIONS_PLUGIN_CONFIG = actionsPluginConfigClass;
    const actionsPluginConfig_pluginId = new BasicEAttribute();
    actionsPluginConfig_pluginId.setName("pluginId");
    actionsPluginConfig_pluginId.setLowerBound(0);
    actionsPluginConfig_pluginId.setUpperBound(1);
    actionsPluginConfigClass.getEStructuralFeatures().push(actionsPluginConfig_pluginId);
    ActionsPluginPackage.Literals.ACTIONS_PLUGIN_CONFIG__PLUGIN_ID = actionsPluginConfig_pluginId;
    const actionsPluginConfig_enabled = new BasicEAttribute();
    actionsPluginConfig_enabled.setName("enabled");
    actionsPluginConfig_enabled.setLowerBound(0);
    actionsPluginConfig_enabled.setUpperBound(1);
    actionsPluginConfigClass.getEStructuralFeatures().push(actionsPluginConfig_enabled);
    ActionsPluginPackage.Literals.ACTIONS_PLUGIN_CONFIG__ENABLED = actionsPluginConfig_enabled;
    const actionsPluginConfig_serverUrls = new BasicEAttribute();
    actionsPluginConfig_serverUrls.setName("serverUrls");
    actionsPluginConfig_serverUrls.setLowerBound(0);
    actionsPluginConfig_serverUrls.setUpperBound(-1);
    actionsPluginConfigClass.getEStructuralFeatures().push(actionsPluginConfig_serverUrls);
    ActionsPluginPackage.Literals.ACTIONS_PLUGIN_CONFIG__SERVER_URLS = actionsPluginConfig_serverUrls;
    const actionsPluginConfig_discoveryTimeout = new BasicEAttribute();
    actionsPluginConfig_discoveryTimeout.setName("discoveryTimeout");
    actionsPluginConfig_discoveryTimeout.setLowerBound(0);
    actionsPluginConfig_discoveryTimeout.setUpperBound(1);
    actionsPluginConfigClass.getEStructuralFeatures().push(actionsPluginConfig_discoveryTimeout);
    ActionsPluginPackage.Literals.ACTIONS_PLUGIN_CONFIG__DISCOVERY_TIMEOUT = actionsPluginConfig_discoveryTimeout;
    const actionsPluginConfig_maxRetries = new BasicEAttribute();
    actionsPluginConfig_maxRetries.setName("maxRetries");
    actionsPluginConfig_maxRetries.setLowerBound(0);
    actionsPluginConfig_maxRetries.setUpperBound(1);
    actionsPluginConfigClass.getEStructuralFeatures().push(actionsPluginConfig_maxRetries);
    ActionsPluginPackage.Literals.ACTIONS_PLUGIN_CONFIG__MAX_RETRIES = actionsPluginConfig_maxRetries;
  }
}

const jobCommandsEcore = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<ecore:EPackage xmi:version=\"2.0\" xmlns:xmi=\"http://www.omg.org/XMI\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n    xmlns:ecore=\"http://www.eclipse.org/emf/2002/Ecore\" name=\"jobcommands\" nsURI=\"http://gene/commands/jobs/1.0.0\"\n    nsPrefix=\"jobcommands\">\n\n  <eClassifiers xsi:type=\"ecore:EClass\" name=\"JobCommands\"\n      eSuperTypes=\"command-model.ecore#//CommandInterface\">\n\n    <eOperations name=\"cancelJob\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"jobs.cancelJob\"/>\n        <details key=\"label\" value=\"Cancel Job\"/>\n        <details key=\"category\" value=\"TOOLS\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-times\"/>\n      </eAnnotations>\n      <eParameters name=\"jobId\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" lowerBound=\"1\"/>\n    </eOperations>\n\n    <eOperations name=\"clearCompletedJobs\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"jobs.clearCompletedJobs\"/>\n        <details key=\"label\" value=\"Clear Completed Jobs\"/>\n        <details key=\"category\" value=\"TOOLS\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-eraser\"/>\n      </eAnnotations>\n    </eOperations>\n\n    <eOperations name=\"showJobsPanel\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"jobs.showJobsPanel\"/>\n        <details key=\"label\" value=\"Show Jobs Panel\"/>\n        <details key=\"category\" value=\"VIEW\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-bolt\"/>\n      </eAnnotations>\n    </eOperations>\n\n    <eOperations name=\"connectServer\">\n      <eAnnotations source=\"http://gene/model/command/Command\">\n        <details key=\"commandId\" value=\"jobs.connectServer\"/>\n        <details key=\"label\" value=\"Connect Action Server\"/>\n        <details key=\"category\" value=\"TOOLS\"/>\n        <details key=\"scope\" value=\"GLOBAL\"/>\n        <details key=\"icon\" value=\"pi pi-server\"/>\n      </eAnnotations>\n      <eParameters name=\"url\" eType=\"ecore:EDataType http://www.eclipse.org/emf/2002/Ecore#//EString\" lowerBound=\"1\"/>\n    </eOperations>\n\n  </eClassifiers>\n</ecore:EPackage>\n";

async function activate(context) {
  context.log.info("Activating Action System module...");
  const canonicalRegistry = context.services.get("gene.package.registry");
  if (canonicalRegistry) {
    setCanonicalPackageRegistry(canonicalRegistry);
  }
  initActionApiPackage();
  EPackageRegistry.INSTANCE.set(ActionsPluginPackage.eNS_URI, ActionsPluginPackage.eINSTANCE);
  if (canonicalRegistry && canonicalRegistry !== EPackageRegistry.INSTANCE) {
    canonicalRegistry.set(ActionsPluginPackage.eNS_URI, ActionsPluginPackage.eINSTANCE);
  }
  context.services.bindClass("gene.action.registry", ActionRegistryImpl);
  context.services.bindClass("gene.action.manager", ActionManagerImpl);
  context.services.bindClass("gene.action.executor.internal", InternalExecutorImpl);
  context.services.bindClass("gene.action.executor.remote", RemoteExecutorImpl);
  context.services.bindClass("gene.action.events", EventDispatcherImpl);
  const manager = context.services.getRequired("gene.action.manager");
  const internalExecutor = context.services.getRequired("gene.action.executor.internal");
  const remoteExecutor = context.services.getRequired("gene.action.executor.remote");
  manager.setInternalExecutor(internalExecutor);
  manager.setRemoteExecutor(remoteExecutor);
  function trySetEventBus() {
    const eventBus = context.services.get("gene.eventbus");
    if (eventBus) {
      manager.setEventBus(eventBus);
      return true;
    }
    return false;
  }
  if (!trySetEventBus()) {
    const interval = setInterval(() => {
      if (trySetEventBus()) clearInterval(interval);
    }, 100);
  }
  internalExecutor.registerHandler("gene.handler.export-xmi", exportXmiHandler);
  internalExecutor.registerHandler("gene.handler.copy-uri", copyUriHandler);
  internalExecutor.registerHandler("gene.handler.copy-json", copyJsonHandler);
  const registry = context.services.getRequired("gene.action.registry");
  registry.register({
    definition: {
      actionId: "gene.export-xmi",
      label: "Export as XMI",
      icon: "pi pi-file-export",
      actionScope: "OBJECT",
      actionType: "TRANSFORMATION",
      handlerId: "gene.handler.export-xmi",
      order: 100,
      enabled: true,
      perspectiveIds: [],
      parameters: [],
      returnTypes: ["FILE"]
    },
    source: "plugin",
    moduleId: "ui-actions"
  });
  registry.register({
    definition: {
      actionId: "gene.copy-uri",
      label: "Copy Type URI",
      actionScope: "OBJECT",
      actionType: "CUSTOM",
      handlerId: "gene.handler.copy-uri",
      order: 110,
      enabled: true,
      perspectiveIds: [],
      parameters: [],
      returnTypes: []
    },
    source: "plugin",
    moduleId: "ui-actions"
  });
  registry.register({
    definition: {
      actionId: "gene.copy-json",
      label: "Copy as JSON",
      actionScope: "OBJECT",
      actionType: "CUSTOM",
      handlerId: "gene.handler.copy-json",
      order: 120,
      enabled: true,
      perspectiveIds: [],
      parameters: [],
      returnTypes: []
    },
    source: "plugin",
    moduleId: "ui-actions"
  });
  const commandRegistry = new CommandRegistryImpl();
  commandRegistry.setActionRegistry(registry);
  context.services.register("gene.command.registry", commandRegistry);
  const keybindingService = new KeybindingServiceImpl();
  keybindingService.setCommandRegistry(commandRegistry);
  context.services.register("gene.keybindings", keybindingService);
  registry.setKeybindingService(keybindingService);
  const jobCmds = commandRegistry.registerCommandsFromEcore(jobCommandsEcore, "ui-actions");
  keybindingService.registerFromCommands(jobCmds);
  commandRegistry.registerHandler("jobs.cancelJob", async (args) => {
    const store = useJobStore();
    const jobId = args?.jobId;
    if (jobId) store.cancelJob(jobId);
  });
  commandRegistry.registerHandler("jobs.clearCompletedJobs", async () => {
    const store = useJobStore();
    store.clearCompleted();
  });
  commandRegistry.registerHandler("jobs.showJobsPanel", async () => {
    const ls = context.services.get("gene.layout.state");
    if (ls) {
      if (!ls.state?.visibility?.panelArea) ls.togglePanelArea?.();
      ls.selectPanelTab?.("action-jobs");
    }
  });
  keybindingService.activate();
  context.services.register("gene.action.components", {
    EventMappingEditor: markRaw(EventMappingEditor),
    ActionEditor: markRaw(ActionEditor),
    JobsPanel: markRaw(JobsPanel),
    CommandPalette: markRaw(CommandPalette),
    ActionApprovalDialog: markRaw(ActionApprovalDialog),
    XmiImportDialog: markRaw(XmiImportDialog)
  });
  context.services.register("gene.oauth2", OAuth2Service);
  window.addEventListener("message", (event) => {
    if (event.data?.type === "oauth2-callback" && event.data.code && event.data.state) {
      handleCallback(event.data.code, event.data.state);
    }
  });
  const jobStore = useJobStore();
  context.services.register("gene.jobs", jobStore);
  const panelRegistry = context.services.get("ui.registry.panels");
  if (panelRegistry) {
    panelRegistry.register({
      id: "action-jobs",
      title: "Jobs",
      icon: "pi pi-bolt",
      component: markRaw(JobsPanel),
      perspectives: "*",
      defaultLocation: "bottom",
      defaultOrder: 10
    });
    context.log.info("Jobs panel registered in PanelRegistry");
  }
  const layoutState = context.services.get("gene.layout.state");
  if (layoutState?.registerPanelTab) {
    const existingTabs = layoutState.state?.panelTabs || [];
    const alreadyRegistered = existingTabs.some((t) => t.id === "action-jobs");
    if (!alreadyRegistered) {
      layoutState.registerPanelTab({
        id: "action-jobs",
        title: "Jobs",
        icon: "pi pi-bolt",
        component: markRaw(JobsPanel)
      });
      context.log.info("Jobs panel tab injected into LayoutState");
    }
  }
  if (layoutState?.updateBadge) {
    watch(jobStore.runningCount, (count) => {
      layoutState.updateBadge("action-jobs", count > 0 ? count : void 0);
    });
  }
  if (layoutState?.registerStatusBarItem) {
    const JobsStatusBarItem = defineComponent$1({
      setup() {
        const count = jobStore.runningCount;
        const label = computed(() => {
          const n = count.value;
          return n === 1 ? "Running 1 Job" : `Running ${n} Jobs`;
        });
        return () => count.value > 0 ? h("span", { style: "display:flex;align-items:center;gap:5px" }, [
          h("i", { class: "pi pi-spin pi-spinner", style: "font-size:0.75rem" }),
          h("span", label.value)
        ]) : null;
      }
    });
    layoutState.registerStatusBarItem({
      id: "jobs-running",
      content: markRaw(JobsStatusBarItem),
      alignment: "right",
      priority: 100,
      tooltip: "Show running jobs",
      onClick: () => {
        if (!layoutState.state?.visibility?.panelArea) {
          layoutState.togglePanelArea?.();
        }
        layoutState.selectPanelTab?.("action-jobs");
      }
    });
  }
  discoverActionServers(registry, context);
  context.log.info("Action System module activated with built-in handlers");
}
async function discoverActionServers(registry, context) {
  const appConfig = context.services.get("gene.app.config");
  const pluginConfig = appConfig?.getPluginConfig?.("ui-actions");
  const servers = [];
  if (pluginConfig) {
    const feat = (obj, name) => {
      if (obj[name] !== void 0) return obj[name];
      if (typeof obj.eGet === "function" && typeof obj.eClass === "function") {
        const f = obj.eClass().getEStructuralFeature?.(name);
        if (f) return obj.eGet(f);
      }
      return void 0;
    };
    const urls = feat(pluginConfig, "serverUrls");
    if (urls) {
      const arr = Array.isArray(urls) ? urls : urls.data || (typeof urls === "string" ? urls.split(/[\s,]+/).filter(Boolean) : []);
      servers.push(...arr.map(String));
    }
  }
  if (servers.length === 0) {
    context.log.info("No action servers configured in AppConfig");
    return;
  }
  context.log.info(`Discovering ${servers.length} action server(s)...`);
  for (const baseUrl of servers) {
    try {
      const caps = await fetchCapabilities(baseUrl);
      if (caps) {
        autoRegisterActions(baseUrl, caps, registry);
        const authMethod = caps.authConfig?.authMethod || "NONE";
        context.log.info(`Discovered ${caps.endpoints.length} action(s) from ${caps.name || baseUrl} (auth: ${authMethod})`);
      }
    } catch (err) {
      context.log.warn(`Discovery failed for ${baseUrl}: ${err}`);
    }
  }
}
async function deactivate(context) {
  context.log.info("Deactivating Action System module...");
  const dispatcher = context.services.get("gene.action.events");
  if (dispatcher) dispatcher.clearMappings();
  context.services.unregister("gene.action.registry");
  context.services.unregister("gene.action.manager");
  context.services.unregister("gene.action.executor.internal");
  context.services.unregister("gene.action.executor.remote");
  context.services.unregister("gene.action.events");
  context.services.unregister("gene.action.components");
  context.services.unregister("gene.jobs");
  const keybindings = context.services.get("gene.keybindings");
  if (keybindings) keybindings.deactivate();
  context.services.unregister("gene.command.registry");
  context.services.unregister("gene.keybindings");
  const panelRegistry = context.services.get("ui.registry.panels");
  if (panelRegistry) panelRegistry.unregister("action-jobs");
  context.log.info("Action System module deactivated");
}

export { ActionApprovalDialog, ActionManagerImpl, ActionRegistryImpl, AsyncPoller, CommandPalette, CommandRegistryImpl, EventDispatcherImpl, EventMappingEditor, InternalExecutorImpl, JobsPanel, KeybindingServiceImpl, RemoteExecutorImpl, activate, autoRegisterActions, deactivate, evaluateWhen, fetchCapabilities, parseCommandEcore, useCapabilities, useJobStore };
//# sourceMappingURL=index.js.map
