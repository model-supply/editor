import { BaseStorageAdapter, RepositoryState, StorageFactory, getFileState } from 'storage-core';
const { BasicEObject, createContainmentEList, BasicEFactory, BasicEPackage, EPackageRegistry, BasicEClass, BasicEAttribute, BasicEReference, getEcorePackage, URI, XMIResource, BasicResourceSet } = __tsm__.require('@emfts/core');

const ATLAS_MEDIA_TYPES = {
  ECORE_XMI: "application/xml",
  XMI: "application/xmi",
  JSON: "application/json",
  JSON_SCHEMA: "application/schema+json",
  XSD: "application/schema+xml",
  UML: "application/uml",
  TEXT: "text/plain"
};

function cacheKey(baseUrl, user) {
  return `${baseUrl}|${user ?? ""}`;
}
const secrets = /* @__PURE__ */ new Map();
let prompt = null;
function setCredentialPrompt(fn) {
  prompt = fn;
}
function setCredential(baseUrl, user, secret) {
  secrets.set(cacheKey(baseUrl, user), secret);
}
function getCredential(baseUrl, user) {
  return secrets.get(cacheKey(baseUrl, user));
}
function clearCredential(baseUrl, user) {
  secrets.delete(cacheKey(baseUrl, user));
}
function clearAllCredentials() {
  secrets.clear();
}
function authorizationHeader(auth, secret) {
  if (auth.kind === "none" || !secret) return void 0;
  if (auth.kind === "bearer") return `Bearer ${secret}`;
  if (!auth.user) return void 0;
  return `Basic ${btoa(`${auth.user}:${secret}`)}`;
}
async function resolveAuthorization(baseUrl, auth, options = {}) {
  if (auth.kind === "none") return void 0;
  if (options.retry) clearCredential(baseUrl, auth.user);
  let secret = getCredential(baseUrl, auth.user);
  if (!secret) {
    if (!prompt) {
      console.warn(
        `[atlas-auth] ${auth.kind} required for ${baseUrl}, no secret in this session and no login dialog registered`
      );
      return void 0;
    }
    const entered = await prompt({ baseUrl, auth, retry: !!options.retry });
    if (entered) {
      secret = entered;
      setCredential(baseUrl, auth.user, entered);
    }
  }
  return authorizationHeader(auth, secret);
}
function authFromToken(token) {
  const value = token?.trim();
  if (!value) return { auth: { kind: "none" } };
  return { auth: { kind: "bearer" }, secret: value };
}

const REST_NS_URI = "http://eclipse.org/fennec/model/atlas/rest/1.0";
function transitionRequestXmi(objectId, targetStage) {
  const esc = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rest:StageTransitionRequest xmlns:rest="${REST_NS_URI}" objectId="${esc(objectId)}" targetStage="${esc(targetStage)}"/>`;
}
class ModelAtlasClient {
  baseUrl;
  auth;
  constructor(options) {
    this.baseUrl = options.baseUrl.replace(/\/+$/, "");
    if (options.auth) {
      this.auth = options.auth;
    } else {
      const { auth, secret } = authFromToken(options.token);
      this.auth = auth;
      if (secret) setCredential(this.baseUrl, void 0, secret);
    }
  }
  /** How this connection authenticates — the secret lives elsewhere. */
  getAuth() {
    return this.auth;
  }
  // ============================================
  // Scopes
  // ============================================
  async listScopes() {
    const resp = await this.get("/scopes");
    if (resp.status === 200) return await resp.text();
    return "";
  }
  async getScope(scopeName) {
    const resp = await this.get(`/scopes/${enc(scopeName)}`);
    if (resp.status === 200) return await resp.text();
    return null;
  }
  // ============================================
  // Schema Packages
  // ============================================
  async listReleasedSchemas(scopeName) {
    const resp = await this.get(`/${enc(scopeName)}/schema`);
    if (resp.status === 200) return await resp.text();
    return "";
  }
  /**
   * List all schemas across all stages
   */
  async listAllSchemas(scopeName) {
    const resp = await this.get(`/${enc(scopeName)}/schema/all`);
    if (resp.status === 200) return await resp.text();
    return "";
  }
  /**
   * Search schemas using Lucene-based full-text search
   */
  async searchSchemas(scopeName, params) {
    const qs = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value !== void 0 && value !== null) qs.set(key, String(value));
    }
    const resp = await this.get(`/${enc(scopeName)}/schema/search?${qs.toString()}`);
    if (resp.status === 200) return await resp.text();
    return "";
  }
  async listSchemas(scopeName, stage) {
    const resp = await this.get(`/${enc(scopeName)}/schema/stages/${enc(stage)}`);
    if (resp.status === 200) return await resp.text();
    return "";
  }
  async getSchema(scopeName, stage, nsUri) {
    const resp = await this.get(
      `/${enc(scopeName)}/schema/stages/${enc(stage)}?nsUri=${enc(nsUri)}`
    );
    if (resp.status === 200) return await resp.text();
    return null;
  }
  async getSchemaContent(scopeName, stage, nsUri) {
    const resp = await this.get(
      `/${enc(scopeName)}/schema/stages/${enc(stage)}/content?nsUri=${enc(nsUri)}`
    );
    if (resp.status === 200) return await resp.text();
    return null;
  }
  /**
   * Ein Schema veroeffentlichen.
   *
   * Schemas nimmt der Server unter dem Kurzweg `/{scope}/schema/stages/{stage}`
   * entgegen; der Objekt-Pfad `/{scope}/registries/{registry}/stages/{stage}`
   * erlaubt dort **kein POST** (HTTP 405, `Allow: HEAD,DELETE,GET,OPTIONS`) —
   * er ist den Objekt-Registries vorbehalten.
   *
   * `options.registryName` bleibt nutzbar für Server, deren Schema-Registry
   * anders heisst: Dann wird der Registry-Pfad zuerst versucht und bei
   * 405/404/400 auf den Kurzweg zurueckgefallen.
   */
  async uploadSchema(scopeName, stage, content, options) {
    const params = new URLSearchParams();
    if (options?.nsUri) params.set("nsUri", options.nsUri);
    if (options?.name) params.set("name", options.name);
    if (options?.version) params.set("version", options.version);
    if (options?.overwrite) params.set("overwrite", "true");
    const qs = params.toString();
    const suffix = `/stages/${enc(stage)}${qs ? "?" + qs : ""}`;
    const shortPath = `/${enc(scopeName)}/schema${suffix}`;
    const registry = options?.registryName;
    const custom = registry && registry !== "schema" ? `/${enc(scopeName)}/registries/${enc(registry)}${suffix}` : null;
    let resp = await this.post(custom ?? shortPath, content);
    if (custom && [400, 404, 405].includes(resp.status)) {
      resp = await this.post(shortPath, content);
    }
    if (resp.status === 201 || resp.status === 200) return await resp.text();
    const errorText = await resp.text();
    throw new Error(`Upload schema failed (${resp.status}): ${errorText}`);
  }
  async updateSchemaContent(scopeName, stage, nsUri, content, options) {
    const params = new URLSearchParams();
    params.set("nsUri", nsUri);
    if (options?.version) params.set("version", options.version);
    const path = `/${enc(scopeName)}/schema/stages/${enc(stage)}/content?${params.toString()}`;
    const resp = await this.put(path, content);
    if (resp.status === 200) return await resp.text();
    const errorText = await resp.text();
    throw new Error(`Update schema failed (${resp.status}): ${errorText}`);
  }
  /**
   * Delete a schema. Throws with the server's reason when it refuses.
   *
   * A boolean used to come back here, and only for status 200 — a `204 No
   * Content`, the usual answer to a DELETE, counted as failure, and the reason
   * for a real refusal (403 on a read-only stage, say) was lost on the way.
   */
  async deleteSchema(scopeName, stage, nsUri) {
    const resp = await this.del(
      `/${enc(scopeName)}/schema/stages/${enc(stage)}?nsUri=${enc(nsUri)}`
    );
    await throwUnlessOk(resp, `Schema ${nsUri}`);
  }
  /**
   * Transition schema to another stage.
   */
  async transitionSchema(scopeName, fromStage, objectId, targetStage) {
    const resp = await this.request(
      "POST",
      `/${enc(scopeName)}/schema/stages/${enc(fromStage)}/actions/transition`,
      transitionRequestXmi(objectId, targetStage),
      { contentType: ATLAS_MEDIA_TYPES.ECORE_XMI }
    );
    if (resp.ok) {
      if (resp.status === 204) return "";
      return await resp.text();
    }
    return null;
  }
  // ============================================
  // Object Registries
  // ============================================
  /**
   * List all objects across all stages
   */
  async listAllObjects(scopeName, registryName) {
    const resp = await this.get(
      `/${enc(scopeName)}/registries/${enc(registryName)}/all`
    );
    if (resp.status === 200) return await resp.text();
    return "";
  }
  async listReleasedObjects(scopeName, registryName) {
    const resp = await this.get(
      `/${enc(scopeName)}/registries/${enc(registryName)}`
    );
    if (resp.status === 200) return await resp.text();
    return "";
  }
  async listObjects(scopeName, registryName, stage) {
    const resp = await this.get(
      `/${enc(scopeName)}/registries/${enc(registryName)}/stages/${enc(stage)}`
    );
    if (resp.status === 200) return await resp.text();
    return "";
  }
  async getObjectContent(scopeName, registryName, stage, objectId) {
    const resp = await this.get(
      `/${enc(scopeName)}/registries/${enc(registryName)}/stages/${enc(stage)}/content?objectId=${enc(objectId)}`
    );
    if (resp.status === 200) return await resp.text();
    return null;
  }
  async uploadObject(scopeName, registryName, stage, objectId, content, options) {
    const params = new URLSearchParams();
    if (options?.name) params.set("name", options.name);
    if (options?.version) params.set("version", options.version);
    if (options?.override) params.set("override", "true");
    const qs = params.toString();
    const path = `/${enc(scopeName)}/registries/${enc(registryName)}/stages/${enc(stage)}/${enc(objectId)}${qs ? "?" + qs : ""}`;
    const resp = await this.request("POST", path, content, {
      contentType: ATLAS_MEDIA_TYPES.XMI
    });
    if (resp.status === 201 || resp.status === 200) return await resp.text();
    const errorText = await resp.text();
    throw new Error(`Upload object failed (${resp.status}): ${errorText}`);
  }
  async updateObjectContent(scopeName, registryName, stage, objectId, content, options) {
    const params = new URLSearchParams();
    params.set("objectId", objectId);
    if (options?.version) params.set("version", options.version || "1.0.0");
    const path = `/${enc(scopeName)}/registries/${enc(registryName)}/stages/${enc(stage)}/content?${params.toString()}`;
    const resp = await this.request("PUT", path, content, {
      contentType: ATLAS_MEDIA_TYPES.XMI
    });
    if (resp.status === 200) return await resp.text();
    const errorText = await resp.text();
    throw new Error(`Update object failed (${resp.status}): ${errorText}`);
  }
  /** Delete an object. Throws with the server's reason when it refuses. */
  async deleteObject(scopeName, registryName, stage, objectId) {
    const resp = await this.del(
      `/${enc(scopeName)}/registries/${enc(registryName)}/stages/${enc(stage)}?objectId=${enc(objectId)}`
    );
    await throwUnlessOk(resp, objectId);
  }
  /**
   * Transition object to another stage.
   */
  async transitionObject(scopeName, registryName, fromStage, objectId, targetStage) {
    const resp = await this.request(
      "POST",
      `/${enc(scopeName)}/registries/${enc(registryName)}/stages/${enc(fromStage)}/actions/transition`,
      transitionRequestXmi(objectId, targetStage),
      { contentType: ATLAS_MEDIA_TYPES.ECORE_XMI }
    );
    if (resp.ok) {
      if (resp.status === 204) return "";
      return await resp.text();
    }
    return null;
  }
  // ============================================
  // Data Generation (Faker)
  // ============================================
  /**
   * Generate test data using the server-side DataGen service.
   * Sends a DataGenConfig as XMI and returns generated EObjects.
   *
   * @param configXmi - DataGenConfig serialized as XMI
   * @param accept - Response format: 'application/xmi' (default) or 'application/json'
   * @returns Generated instances as XMI or JSON string
   */
  /**
   * Generate test data from a named config stored on the server.
   *
   * @param configName - Name of the DataGenConfig stored in the Atlas registry
   * @param version - Optional version filter
   * @returns Generated instances as XMI string
   */
  async generateDataByName(configName, version) {
    const versionParam = version ? `?version=${enc(version)}` : "";
    const resp = await this.request("GET", `/datagen/${enc(configName)}${versionParam}`, void 0, {
      accept: ATLAS_MEDIA_TYPES.XMI
    });
    if (resp.status === 200) return await resp.text();
    if (resp.status === 204) throw new Error(`Config not found: ${configName}`);
    const errorText = await resp.text();
    throw new Error(`DataGen by name failed (${resp.status}): ${errorText}`);
  }
  async generateData(configXmi, accept) {
    const resp = await this.request("POST", "/datagen", configXmi, {
      contentType: ATLAS_MEDIA_TYPES.XMI,
      accept: accept || ATLAS_MEDIA_TYPES.XMI
    });
    if (resp.status === 200 || resp.status === 201) return await resp.text();
    const errorText = await resp.text();
    throw new Error(`DataGen failed (${resp.status}): ${errorText}`);
  }
  // ============================================
  // Conversion
  // ============================================
  async convert(content, fromType, toType) {
    const resp = await this.request("POST", "/convert", content, {
      contentType: fromType,
      accept: toType
    });
    if (resp.status === 200) return await resp.text();
    return null;
  }
  // ============================================
  // Health
  // ============================================
  async isHealthy() {
    try {
      const resp = await this.get("/system/health?tags=readiness");
      return resp.status === 200;
    } catch {
      return false;
    }
  }
  // ============================================
  // Validation
  // ============================================
  /**
   * Validate an EObject against its schema using the server-side validator.
   * Server uses EMF Diagnostician + OCL constraints.
   *
   * @param xmiContent - Serialized EObject as XMI
   * @param mediaType - Content type (default: application/xmi)
   * @returns Diagnostic result with type, message, and children
   */
  async validate(xmiContent, mediaType) {
    const resp = await this.request("POST", "/validate", xmiContent, {
      contentType: mediaType || "application/xmi",
      accept: "application/xmi"
    });
    if (resp.status === 200) {
      const responseText = await resp.text();
      const contentType = resp.headers.get("content-type") || "";
      if (contentType.includes("json")) {
        return JSON.parse(responseText);
      }
      return this.parseDiagnosticXmi(responseText);
    }
    if (resp.status === 415) {
      return {
        type: "ERROR",
        message: "Unsupported media type for validation",
        children: []
      };
    }
    const errorText = await resp.text().catch(() => "");
    return {
      type: "ERROR",
      message: `Validation request failed: ${resp.status} ${resp.statusText}`,
      source: errorText,
      children: []
    };
  }
  /**
   * Parse EMF Diagnostic XMI response into ValidationDiagnostic.
   * The server returns an XMI-serialized org.eclipse.emf.common.util.Diagnostic.
   */
  parseDiagnosticXmi(xmi) {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(xmi, "text/xml");
      const parseError = doc.querySelector("parsererror");
      if (parseError) {
        return { type: "ERROR", message: `Failed to parse diagnostic XMI: ${parseError.textContent}`, children: [] };
      }
      const root = doc.documentElement;
      if (root.localName === "XMI") {
        const children = [];
        for (const child of Array.from(root.children)) {
          children.push(this.parseDiagnosticElement(child));
        }
        const worstType = children.some((c) => c.type === "ERROR") ? "ERROR" : children.some((c) => c.type === "WARNING") ? "WARNING" : "OK";
        return { type: worstType, message: `Validation completed with ${children.length} result(s)`, children };
      }
      return this.parseDiagnosticElement(root);
    } catch (e) {
      return { type: "ERROR", message: `Failed to parse diagnostic response: ${e.message}`, children: [] };
    }
  }
  parseDiagnosticElement(el) {
    const severityAttr = el.getAttribute("severity") || el.getAttribute("type") || "";
    const message = el.getAttribute("message") || el.textContent?.trim() || "";
    const source = el.getAttribute("source") || void 0;
    const type = this.mapSeverity(severityAttr);
    const children = [];
    for (const child of Array.from(el.children)) {
      children.push(this.parseDiagnosticElement(child));
    }
    const data = [];
    for (const dataEl of Array.from(el.querySelectorAll(":scope > data"))) {
      if (dataEl.textContent) data.push(dataEl.textContent);
    }
    return { type, message, source, children, data: data.length > 0 ? data : void 0 };
  }
  mapSeverity(severity) {
    switch (severity) {
      case "0":
      case "OK":
        return "OK";
      case "1":
      case "INFO":
        return "INFO";
      case "2":
      case "WARNING":
        return "WARNING";
      case "4":
      case "ERROR":
        return "ERROR";
      case "8":
      case "CANCEL":
        return "CANCEL";
      default:
        return severity.includes("ERROR") ? "ERROR" : severity.includes("WARN") ? "WARNING" : "OK";
    }
  }
  /**
   * Validate an EObject with JSON content type
   */
  async validateJson(jsonContent) {
    return this.validate(jsonContent, "application/json");
  }
  /**
   * Validate with a specific C-OCL ConstraintSet.
   * Uses GET /validate/{oclId} with the EObject in the request body.
   *
   * @param xmiContent - Serialized EObject as XMI
   * @param oclId - ID of the OclConstraintSet in the cocl registry
   */
  async validateWithConstraints(xmiContent, oclId) {
    const resp = await this.request("POST", `/validate/${enc(oclId)}`, xmiContent, {
      contentType: "application/xmi",
      accept: "application/xmi"
    });
    if (resp.status === 200) {
      const responseText = await resp.text();
      return this.parseDiagnosticXmi(responseText);
    }
    if (resp.status === 404 || resp.status === 400) {
      const errorText = await resp.text();
      return { type: "ERROR", message: errorText, children: [] };
    }
    return { type: "ERROR", message: `Validation failed: ${resp.status}`, children: [] };
  }
  // ============================================
  // HTTP Methods
  // ============================================
  async get(path) {
    return this.request("GET", path);
  }
  async post(path, body) {
    return this.request("POST", path, body);
  }
  async put(path, body) {
    return this.request("PUT", path, body);
  }
  async del(path) {
    return this.request("DELETE", path);
  }
  async request(method, path, body, options) {
    const url = `${this.baseUrl}${path}`;
    const headers = {
      "Accept": options?.accept || ATLAS_MEDIA_TYPES.ECORE_XMI
    };
    if (body !== void 0) {
      headers["Content-Type"] = options?.contentType || ATLAS_MEDIA_TYPES.ECORE_XMI;
    }
    const init = { method, headers };
    if (body !== void 0) init.body = body;
    const authorization = await resolveAuthorization(this.baseUrl, this.auth);
    if (authorization) headers["Authorization"] = authorization;
    const resp = await fetch(url, init);
    if (resp.status === 401 && this.auth.kind !== "none") {
      const retryHeader = await resolveAuthorization(this.baseUrl, this.auth, { retry: true });
      if (retryHeader && retryHeader !== authorization) {
        headers["Authorization"] = retryHeader;
        return fetch(url, { ...init, headers });
      }
    }
    return resp;
  }
}
async function throwUnlessOk(resp, what) {
  if (resp.ok) return;
  let detail = "";
  try {
    detail = (await resp.text()).trim().slice(0, 300);
  } catch {
  }
  throw new Error(`${what}: HTTP ${resp.status}${detail ? ` — ${detail}` : ""}`);
}
function enc(s) {
  return encodeURIComponent(s);
}

const ObjectStatus = {
  DRAFT: "DRAFT",
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
  DEPLOYED: "DEPLOYED",
  ARCHIVED: "ARCHIVED"
};

class ObjectMetadataImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static UPLOAD_USER = 0;
  static UPLOAD_TIME = 1;
  static SOURCE_CHANNEL = 2;
  static CONTENT_HASH = 3;
  static OBJECT_TYPE = 4;
  static REVIEW_USER = 5;
  static REVIEW_TIME = 6;
  static REVIEW_REASON = 7;
  static GENERATION_TRIGGER_FINGERPRINT = 8;
  static COMPLIANCE_CHECK_TIME = 9;
  static COMPLIANCE_STATUS = 10;
  static GOVERNANCE_DOCUMENTATION_ID = 11;
  static PROPERTIES = 12;
  static LAST_CHANGE_USER = 13;
  static LAST_CHANGE_TIME = 14;
  static STATUS = 15;
  static VERSION = 16;
  static OBJECT_REF = 17;
  static OBJECT_ID = 18;
  static OBJECT_NAME = 19;
  static STAGE = 20;
  static LAST_CHANGE_REASON = 21;
  static SCOPE = 22;
  static IS_READ_ONLY = 23;
  static REGISTRY = 24;
  static FINGERPRINT = 25;
  static DIAGNOSTICS = 26;
  // Private fields
  _uploadUser = "";
  _uploadTime = "";
  _sourceChannel = "";
  _contentHash = "";
  _objectType = "";
  _reviewUser;
  _reviewTime;
  _reviewReason;
  _generationTriggerFingerprint;
  _complianceCheckTime;
  _complianceStatus;
  _governanceDocumentationId;
  _properties;
  _lastChangeUser;
  _lastChangeTime;
  _status = ObjectStatus.DRAFT;
  _version;
  _objectRef;
  _objectId = "";
  _objectName;
  _stage = "";
  _lastChangeReason;
  _scope = "";
  _isReadOnly;
  _registry = "";
  _fingerprint;
  _diagnostics;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return ManagementPackage.Literals.OBJECT_METADATA;
  }
  // Getters and Setters
  get uploadUser() {
    return this._uploadUser;
  }
  set uploadUser(value) {
    const oldValue = this._uploadUser;
    this._uploadUser = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.UPLOAD_USER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.UPLOAD_USER,
        merge: () => false
      });
    }
  }
  get uploadTime() {
    return this._uploadTime;
  }
  set uploadTime(value) {
    const oldValue = this._uploadTime;
    this._uploadTime = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.UPLOAD_TIME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.UPLOAD_TIME,
        merge: () => false
      });
    }
  }
  get sourceChannel() {
    return this._sourceChannel;
  }
  set sourceChannel(value) {
    const oldValue = this._sourceChannel;
    this._sourceChannel = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.SOURCE_CHANNEL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.SOURCE_CHANNEL,
        merge: () => false
      });
    }
  }
  get contentHash() {
    return this._contentHash;
  }
  set contentHash(value) {
    const oldValue = this._contentHash;
    this._contentHash = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.CONTENT_HASH),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.CONTENT_HASH,
        merge: () => false
      });
    }
  }
  get objectType() {
    return this._objectType;
  }
  set objectType(value) {
    const oldValue = this._objectType;
    this._objectType = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.OBJECT_TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.OBJECT_TYPE,
        merge: () => false
      });
    }
  }
  get reviewUser() {
    return this._reviewUser;
  }
  set reviewUser(value) {
    const oldValue = this._reviewUser;
    this._reviewUser = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.REVIEW_USER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.REVIEW_USER,
        merge: () => false
      });
    }
  }
  get reviewTime() {
    return this._reviewTime;
  }
  set reviewTime(value) {
    const oldValue = this._reviewTime;
    this._reviewTime = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.REVIEW_TIME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.REVIEW_TIME,
        merge: () => false
      });
    }
  }
  get reviewReason() {
    return this._reviewReason;
  }
  set reviewReason(value) {
    const oldValue = this._reviewReason;
    this._reviewReason = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.REVIEW_REASON),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.REVIEW_REASON,
        merge: () => false
      });
    }
  }
  get generationTriggerFingerprint() {
    return this._generationTriggerFingerprint;
  }
  set generationTriggerFingerprint(value) {
    const oldValue = this._generationTriggerFingerprint;
    this._generationTriggerFingerprint = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.GENERATION_TRIGGER_FINGERPRINT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.GENERATION_TRIGGER_FINGERPRINT,
        merge: () => false
      });
    }
  }
  get complianceCheckTime() {
    return this._complianceCheckTime;
  }
  set complianceCheckTime(value) {
    const oldValue = this._complianceCheckTime;
    this._complianceCheckTime = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.COMPLIANCE_CHECK_TIME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.COMPLIANCE_CHECK_TIME,
        merge: () => false
      });
    }
  }
  get complianceStatus() {
    return this._complianceStatus;
  }
  set complianceStatus(value) {
    const oldValue = this._complianceStatus;
    this._complianceStatus = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.COMPLIANCE_STATUS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.COMPLIANCE_STATUS,
        merge: () => false
      });
    }
  }
  get governanceDocumentationId() {
    return this._governanceDocumentationId;
  }
  set governanceDocumentationId(value) {
    const oldValue = this._governanceDocumentationId;
    this._governanceDocumentationId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.GOVERNANCE_DOCUMENTATION_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.GOVERNANCE_DOCUMENTATION_ID,
        merge: () => false
      });
    }
  }
  get properties() {
    if (!this._properties) {
      this._properties = createContainmentEList(this, this.eClass().getEStructuralFeature("properties"));
    }
    return this._properties;
  }
  get lastChangeUser() {
    return this._lastChangeUser;
  }
  set lastChangeUser(value) {
    const oldValue = this._lastChangeUser;
    this._lastChangeUser = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.LAST_CHANGE_USER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.LAST_CHANGE_USER,
        merge: () => false
      });
    }
  }
  get lastChangeTime() {
    return this._lastChangeTime;
  }
  set lastChangeTime(value) {
    const oldValue = this._lastChangeTime;
    this._lastChangeTime = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.LAST_CHANGE_TIME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.LAST_CHANGE_TIME,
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
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.STATUS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.STATUS,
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
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.VERSION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.VERSION,
        merge: () => false
      });
    }
  }
  get objectRef() {
    return this._objectRef;
  }
  set objectRef(value) {
    const oldValue = this._objectRef;
    this._objectRef = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.OBJECT_REF),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.OBJECT_REF,
        merge: () => false
      });
    }
  }
  get objectId() {
    return this._objectId;
  }
  set objectId(value) {
    const oldValue = this._objectId;
    this._objectId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.OBJECT_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.OBJECT_ID,
        merge: () => false
      });
    }
  }
  get objectName() {
    return this._objectName;
  }
  set objectName(value) {
    const oldValue = this._objectName;
    this._objectName = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.OBJECT_NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.OBJECT_NAME,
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
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.STAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.STAGE,
        merge: () => false
      });
    }
  }
  get lastChangeReason() {
    return this._lastChangeReason;
  }
  set lastChangeReason(value) {
    const oldValue = this._lastChangeReason;
    this._lastChangeReason = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.LAST_CHANGE_REASON),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.LAST_CHANGE_REASON,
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
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.SCOPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.SCOPE,
        merge: () => false
      });
    }
  }
  get isReadOnly() {
    return this._isReadOnly;
  }
  set isReadOnly(value) {
    const oldValue = this._isReadOnly;
    this._isReadOnly = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.IS_READ_ONLY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.IS_READ_ONLY,
        merge: () => false
      });
    }
  }
  get registry() {
    return this._registry;
  }
  set registry(value) {
    const oldValue = this._registry;
    this._registry = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.REGISTRY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.REGISTRY,
        merge: () => false
      });
    }
  }
  get fingerprint() {
    return this._fingerprint;
  }
  set fingerprint(value) {
    const oldValue = this._fingerprint;
    this._fingerprint = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataImpl.FINGERPRINT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataImpl.FINGERPRINT,
        merge: () => false
      });
    }
  }
  get diagnostics() {
    if (!this._diagnostics) {
      this._diagnostics = createContainmentEList(this, this.eClass().getEStructuralFeature("diagnostics"));
    }
    return this._diagnostics;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case ObjectMetadataImpl.UPLOAD_USER:
        return this.uploadUser;
      case ObjectMetadataImpl.UPLOAD_TIME:
        return this.uploadTime;
      case ObjectMetadataImpl.SOURCE_CHANNEL:
        return this.sourceChannel;
      case ObjectMetadataImpl.CONTENT_HASH:
        return this.contentHash;
      case ObjectMetadataImpl.OBJECT_TYPE:
        return this.objectType;
      case ObjectMetadataImpl.REVIEW_USER:
        return this.reviewUser;
      case ObjectMetadataImpl.REVIEW_TIME:
        return this.reviewTime;
      case ObjectMetadataImpl.REVIEW_REASON:
        return this.reviewReason;
      case ObjectMetadataImpl.GENERATION_TRIGGER_FINGERPRINT:
        return this.generationTriggerFingerprint;
      case ObjectMetadataImpl.COMPLIANCE_CHECK_TIME:
        return this.complianceCheckTime;
      case ObjectMetadataImpl.COMPLIANCE_STATUS:
        return this.complianceStatus;
      case ObjectMetadataImpl.GOVERNANCE_DOCUMENTATION_ID:
        return this.governanceDocumentationId;
      case ObjectMetadataImpl.PROPERTIES:
        return this.properties;
      case ObjectMetadataImpl.LAST_CHANGE_USER:
        return this.lastChangeUser;
      case ObjectMetadataImpl.LAST_CHANGE_TIME:
        return this.lastChangeTime;
      case ObjectMetadataImpl.STATUS:
        return this.status;
      case ObjectMetadataImpl.VERSION:
        return this.version;
      case ObjectMetadataImpl.OBJECT_REF:
        return this.objectRef;
      case ObjectMetadataImpl.OBJECT_ID:
        return this.objectId;
      case ObjectMetadataImpl.OBJECT_NAME:
        return this.objectName;
      case ObjectMetadataImpl.STAGE:
        return this.stage;
      case ObjectMetadataImpl.LAST_CHANGE_REASON:
        return this.lastChangeReason;
      case ObjectMetadataImpl.SCOPE:
        return this.scope;
      case ObjectMetadataImpl.IS_READ_ONLY:
        return this.isReadOnly;
      case ObjectMetadataImpl.REGISTRY:
        return this.registry;
      case ObjectMetadataImpl.FINGERPRINT:
        return this.fingerprint;
      case ObjectMetadataImpl.DIAGNOSTICS:
        return this.diagnostics;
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
      case ObjectMetadataImpl.UPLOAD_USER:
        this.uploadUser = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.UPLOAD_TIME:
        this.uploadTime = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.SOURCE_CHANNEL:
        this.sourceChannel = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.CONTENT_HASH:
        this.contentHash = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.OBJECT_TYPE:
        this.objectType = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.REVIEW_USER:
        this.reviewUser = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.REVIEW_TIME:
        this.reviewTime = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.REVIEW_REASON:
        this.reviewReason = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.GENERATION_TRIGGER_FINGERPRINT:
        this.generationTriggerFingerprint = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.COMPLIANCE_CHECK_TIME:
        this.complianceCheckTime = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.COMPLIANCE_STATUS:
        this.complianceStatus = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.GOVERNANCE_DOCUMENTATION_ID:
        this.governanceDocumentationId = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.PROPERTIES:
        this.properties.clear();
        this.properties.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.LAST_CHANGE_USER:
        this.lastChangeUser = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.LAST_CHANGE_TIME:
        this.lastChangeTime = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.STATUS:
        this.status = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.VERSION:
        this.version = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.OBJECT_REF:
        this.objectRef = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.OBJECT_ID:
        this.objectId = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.OBJECT_NAME:
        this.objectName = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.STAGE:
        this.stage = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.LAST_CHANGE_REASON:
        this.lastChangeReason = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.SCOPE:
        this.scope = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.IS_READ_ONLY:
        this.isReadOnly = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.REGISTRY:
        this.registry = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.FINGERPRINT:
        this.fingerprint = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataImpl.DIAGNOSTICS:
        this.diagnostics.clear();
        this.diagnostics.addAll(newValue);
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
      case ObjectMetadataImpl.UPLOAD_USER:
        return this._uploadUser !== "";
      case ObjectMetadataImpl.UPLOAD_TIME:
        return this._uploadTime !== "";
      case ObjectMetadataImpl.SOURCE_CHANNEL:
        return this._sourceChannel !== "";
      case ObjectMetadataImpl.CONTENT_HASH:
        return this._contentHash !== "";
      case ObjectMetadataImpl.OBJECT_TYPE:
        return this._objectType !== "";
      case ObjectMetadataImpl.REVIEW_USER:
        return this._reviewUser !== void 0;
      case ObjectMetadataImpl.REVIEW_TIME:
        return this._reviewTime !== void 0;
      case ObjectMetadataImpl.REVIEW_REASON:
        return this._reviewReason !== void 0;
      case ObjectMetadataImpl.GENERATION_TRIGGER_FINGERPRINT:
        return this._generationTriggerFingerprint !== void 0;
      case ObjectMetadataImpl.COMPLIANCE_CHECK_TIME:
        return this._complianceCheckTime !== void 0;
      case ObjectMetadataImpl.COMPLIANCE_STATUS:
        return this._complianceStatus !== void 0;
      case ObjectMetadataImpl.GOVERNANCE_DOCUMENTATION_ID:
        return this._governanceDocumentationId !== void 0;
      case ObjectMetadataImpl.PROPERTIES:
        return this._properties !== void 0 && !this._properties.isEmpty();
      case ObjectMetadataImpl.LAST_CHANGE_USER:
        return this._lastChangeUser !== void 0;
      case ObjectMetadataImpl.LAST_CHANGE_TIME:
        return this._lastChangeTime !== void 0;
      case ObjectMetadataImpl.STATUS:
        return this._status !== ObjectStatus.DRAFT;
      case ObjectMetadataImpl.VERSION:
        return this._version !== void 0;
      case ObjectMetadataImpl.OBJECT_REF:
        return this._objectRef !== void 0;
      case ObjectMetadataImpl.OBJECT_ID:
        return this._objectId !== "";
      case ObjectMetadataImpl.OBJECT_NAME:
        return this._objectName !== void 0;
      case ObjectMetadataImpl.STAGE:
        return this._stage !== "";
      case ObjectMetadataImpl.LAST_CHANGE_REASON:
        return this._lastChangeReason !== void 0;
      case ObjectMetadataImpl.SCOPE:
        return this._scope !== "";
      case ObjectMetadataImpl.IS_READ_ONLY:
        return this._isReadOnly !== void 0;
      case ObjectMetadataImpl.REGISTRY:
        return this._registry !== "";
      case ObjectMetadataImpl.FINGERPRINT:
        return this._fingerprint !== void 0;
      case ObjectMetadataImpl.DIAGNOSTICS:
        return this._diagnostics !== void 0 && !this._diagnostics.isEmpty();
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
      case ObjectMetadataImpl.UPLOAD_USER:
        this._uploadUser = "";
        return;
      case ObjectMetadataImpl.UPLOAD_TIME:
        this._uploadTime = "";
        return;
      case ObjectMetadataImpl.SOURCE_CHANNEL:
        this._sourceChannel = "";
        return;
      case ObjectMetadataImpl.CONTENT_HASH:
        this._contentHash = "";
        return;
      case ObjectMetadataImpl.OBJECT_TYPE:
        this._objectType = "";
        return;
      case ObjectMetadataImpl.REVIEW_USER:
        this._reviewUser = void 0;
        return;
      case ObjectMetadataImpl.REVIEW_TIME:
        this._reviewTime = void 0;
        return;
      case ObjectMetadataImpl.REVIEW_REASON:
        this._reviewReason = void 0;
        return;
      case ObjectMetadataImpl.GENERATION_TRIGGER_FINGERPRINT:
        this._generationTriggerFingerprint = void 0;
        return;
      case ObjectMetadataImpl.COMPLIANCE_CHECK_TIME:
        this._complianceCheckTime = void 0;
        return;
      case ObjectMetadataImpl.COMPLIANCE_STATUS:
        this._complianceStatus = void 0;
        return;
      case ObjectMetadataImpl.GOVERNANCE_DOCUMENTATION_ID:
        this._governanceDocumentationId = void 0;
        return;
      case ObjectMetadataImpl.PROPERTIES:
        if (this._properties) this._properties.clear();
        return;
      case ObjectMetadataImpl.LAST_CHANGE_USER:
        this._lastChangeUser = void 0;
        return;
      case ObjectMetadataImpl.LAST_CHANGE_TIME:
        this._lastChangeTime = void 0;
        return;
      case ObjectMetadataImpl.STATUS:
        this._status = ObjectStatus.DRAFT;
        return;
      case ObjectMetadataImpl.VERSION:
        this._version = void 0;
        return;
      case ObjectMetadataImpl.OBJECT_REF:
        this._objectRef = void 0;
        return;
      case ObjectMetadataImpl.OBJECT_ID:
        this._objectId = "";
        return;
      case ObjectMetadataImpl.OBJECT_NAME:
        this._objectName = void 0;
        return;
      case ObjectMetadataImpl.STAGE:
        this._stage = "";
        return;
      case ObjectMetadataImpl.LAST_CHANGE_REASON:
        this._lastChangeReason = void 0;
        return;
      case ObjectMetadataImpl.SCOPE:
        this._scope = "";
        return;
      case ObjectMetadataImpl.IS_READ_ONLY:
        this._isReadOnly = void 0;
        return;
      case ObjectMetadataImpl.REGISTRY:
        this._registry = "";
        return;
      case ObjectMetadataImpl.FINGERPRINT:
        this._fingerprint = void 0;
        return;
      case ObjectMetadataImpl.DIAGNOSTICS:
        if (this._diagnostics) this._diagnostics.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const DiagnosticSeverity = {
  INFO: "INFO"};

const DiagnosticStatus = {
  OPEN: "OPEN"};

class DiagnosticImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static ID = 0;
  static PRODUCER = 1;
  static SOURCE = 2;
  static CODE = 3;
  static SEVERITY = 4;
  static MESSAGE = 5;
  static CATEGORY = 6;
  static TARGET = 7;
  static STATUS = 8;
  static CREATED_TIME = 9;
  static LAST_CHANGE_TIME = 10;
  static VERSION = 11;
  static CHILDREN = 12;
  static HISTORY = 13;
  // Private fields
  _id = "";
  _producer = "";
  _source;
  _code = "";
  _severity = DiagnosticSeverity.INFO;
  _message = "";
  _category;
  _target;
  _status = DiagnosticStatus.OPEN;
  _createdTime = "";
  _lastChangeTime;
  _version = 0;
  _children;
  _history;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return ManagementPackage.Literals.DIAGNOSTIC;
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
        getFeature: () => this.eClass().getEStructuralFeature(DiagnosticImpl.ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DiagnosticImpl.ID,
        merge: () => false
      });
    }
  }
  get producer() {
    return this._producer;
  }
  set producer(value) {
    const oldValue = this._producer;
    this._producer = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DiagnosticImpl.PRODUCER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DiagnosticImpl.PRODUCER,
        merge: () => false
      });
    }
  }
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
        getFeature: () => this.eClass().getEStructuralFeature(DiagnosticImpl.SOURCE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DiagnosticImpl.SOURCE,
        merge: () => false
      });
    }
  }
  get code() {
    return this._code;
  }
  set code(value) {
    const oldValue = this._code;
    this._code = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DiagnosticImpl.CODE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DiagnosticImpl.CODE,
        merge: () => false
      });
    }
  }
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
        getFeature: () => this.eClass().getEStructuralFeature(DiagnosticImpl.SEVERITY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DiagnosticImpl.SEVERITY,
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
        getFeature: () => this.eClass().getEStructuralFeature(DiagnosticImpl.MESSAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DiagnosticImpl.MESSAGE,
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
        getFeature: () => this.eClass().getEStructuralFeature(DiagnosticImpl.CATEGORY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DiagnosticImpl.CATEGORY,
        merge: () => false
      });
    }
  }
  get target() {
    return this._target;
  }
  set target(value) {
    const oldValue = this._target;
    this._target = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DiagnosticImpl.TARGET),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DiagnosticImpl.TARGET,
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
        getFeature: () => this.eClass().getEStructuralFeature(DiagnosticImpl.STATUS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DiagnosticImpl.STATUS,
        merge: () => false
      });
    }
  }
  get createdTime() {
    return this._createdTime;
  }
  set createdTime(value) {
    const oldValue = this._createdTime;
    this._createdTime = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DiagnosticImpl.CREATED_TIME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DiagnosticImpl.CREATED_TIME,
        merge: () => false
      });
    }
  }
  get lastChangeTime() {
    return this._lastChangeTime;
  }
  set lastChangeTime(value) {
    const oldValue = this._lastChangeTime;
    this._lastChangeTime = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DiagnosticImpl.LAST_CHANGE_TIME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DiagnosticImpl.LAST_CHANGE_TIME,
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
        getFeature: () => this.eClass().getEStructuralFeature(DiagnosticImpl.VERSION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DiagnosticImpl.VERSION,
        merge: () => false
      });
    }
  }
  get children() {
    if (!this._children) {
      this._children = createContainmentEList(this, this.eClass().getEStructuralFeature("children"));
    }
    return this._children;
  }
  get history() {
    if (!this._history) {
      this._history = createContainmentEList(this, this.eClass().getEStructuralFeature("history"));
    }
    return this._history;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case DiagnosticImpl.ID:
        return this.id;
      case DiagnosticImpl.PRODUCER:
        return this.producer;
      case DiagnosticImpl.SOURCE:
        return this.source;
      case DiagnosticImpl.CODE:
        return this.code;
      case DiagnosticImpl.SEVERITY:
        return this.severity;
      case DiagnosticImpl.MESSAGE:
        return this.message;
      case DiagnosticImpl.CATEGORY:
        return this.category;
      case DiagnosticImpl.TARGET:
        return this.target;
      case DiagnosticImpl.STATUS:
        return this.status;
      case DiagnosticImpl.CREATED_TIME:
        return this.createdTime;
      case DiagnosticImpl.LAST_CHANGE_TIME:
        return this.lastChangeTime;
      case DiagnosticImpl.VERSION:
        return this.version;
      case DiagnosticImpl.CHILDREN:
        return this.children;
      case DiagnosticImpl.HISTORY:
        return this.history;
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
      case DiagnosticImpl.ID:
        this.id = newValue;
        super.eSet(feature, newValue);
        break;
      case DiagnosticImpl.PRODUCER:
        this.producer = newValue;
        super.eSet(feature, newValue);
        break;
      case DiagnosticImpl.SOURCE:
        this.source = newValue;
        super.eSet(feature, newValue);
        break;
      case DiagnosticImpl.CODE:
        this.code = newValue;
        super.eSet(feature, newValue);
        break;
      case DiagnosticImpl.SEVERITY:
        this.severity = newValue;
        super.eSet(feature, newValue);
        break;
      case DiagnosticImpl.MESSAGE:
        this.message = newValue;
        super.eSet(feature, newValue);
        break;
      case DiagnosticImpl.CATEGORY:
        this.category = newValue;
        super.eSet(feature, newValue);
        break;
      case DiagnosticImpl.TARGET:
        this.target = newValue;
        super.eSet(feature, newValue);
        break;
      case DiagnosticImpl.STATUS:
        this.status = newValue;
        super.eSet(feature, newValue);
        break;
      case DiagnosticImpl.CREATED_TIME:
        this.createdTime = newValue;
        super.eSet(feature, newValue);
        break;
      case DiagnosticImpl.LAST_CHANGE_TIME:
        this.lastChangeTime = newValue;
        super.eSet(feature, newValue);
        break;
      case DiagnosticImpl.VERSION:
        this.version = newValue;
        super.eSet(feature, newValue);
        break;
      case DiagnosticImpl.CHILDREN:
        this.children.clear();
        this.children.addAll(newValue);
        super.eSet(feature, newValue);
        break;
      case DiagnosticImpl.HISTORY:
        this.history.clear();
        this.history.addAll(newValue);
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
      case DiagnosticImpl.ID:
        return this._id !== "";
      case DiagnosticImpl.PRODUCER:
        return this._producer !== "";
      case DiagnosticImpl.SOURCE:
        return this._source !== void 0;
      case DiagnosticImpl.CODE:
        return this._code !== "";
      case DiagnosticImpl.SEVERITY:
        return this._severity !== DiagnosticSeverity.INFO;
      case DiagnosticImpl.MESSAGE:
        return this._message !== "";
      case DiagnosticImpl.CATEGORY:
        return this._category !== void 0;
      case DiagnosticImpl.TARGET:
        return this._target !== void 0;
      case DiagnosticImpl.STATUS:
        return this._status !== DiagnosticStatus.OPEN;
      case DiagnosticImpl.CREATED_TIME:
        return this._createdTime !== "";
      case DiagnosticImpl.LAST_CHANGE_TIME:
        return this._lastChangeTime !== void 0;
      case DiagnosticImpl.VERSION:
        return this._version !== 0;
      case DiagnosticImpl.CHILDREN:
        return this._children !== void 0 && !this._children.isEmpty();
      case DiagnosticImpl.HISTORY:
        return this._history !== void 0 && !this._history.isEmpty();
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
      case DiagnosticImpl.ID:
        this._id = "";
        return;
      case DiagnosticImpl.PRODUCER:
        this._producer = "";
        return;
      case DiagnosticImpl.SOURCE:
        this._source = void 0;
        return;
      case DiagnosticImpl.CODE:
        this._code = "";
        return;
      case DiagnosticImpl.SEVERITY:
        this._severity = DiagnosticSeverity.INFO;
        return;
      case DiagnosticImpl.MESSAGE:
        this._message = "";
        return;
      case DiagnosticImpl.CATEGORY:
        this._category = void 0;
        return;
      case DiagnosticImpl.TARGET:
        this._target = void 0;
        return;
      case DiagnosticImpl.STATUS:
        this._status = DiagnosticStatus.OPEN;
        return;
      case DiagnosticImpl.CREATED_TIME:
        this._createdTime = "";
        return;
      case DiagnosticImpl.LAST_CHANGE_TIME:
        this._lastChangeTime = void 0;
        return;
      case DiagnosticImpl.VERSION:
        this._version = 0;
        return;
      case DiagnosticImpl.CHILDREN:
        if (this._children) this._children.clear();
        return;
      case DiagnosticImpl.HISTORY:
        if (this._history) this._history.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class DiagnosticChangeImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static CHANGE_TIME = 0;
  static CHANGED_BY = 1;
  static OLD_SEVERITY = 2;
  static NEW_SEVERITY = 3;
  static OLD_STATUS = 4;
  static NEW_STATUS = 5;
  static REASON = 6;
  // Private fields
  _changeTime = "";
  _changedBy = "";
  _oldSeverity = DiagnosticSeverity.INFO;
  _newSeverity = DiagnosticSeverity.INFO;
  _oldStatus = DiagnosticStatus.OPEN;
  _newStatus = DiagnosticStatus.OPEN;
  _reason;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return ManagementPackage.Literals.DIAGNOSTIC_CHANGE;
  }
  // Getters and Setters
  get changeTime() {
    return this._changeTime;
  }
  set changeTime(value) {
    const oldValue = this._changeTime;
    this._changeTime = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DiagnosticChangeImpl.CHANGE_TIME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DiagnosticChangeImpl.CHANGE_TIME,
        merge: () => false
      });
    }
  }
  get changedBy() {
    return this._changedBy;
  }
  set changedBy(value) {
    const oldValue = this._changedBy;
    this._changedBy = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DiagnosticChangeImpl.CHANGED_BY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DiagnosticChangeImpl.CHANGED_BY,
        merge: () => false
      });
    }
  }
  get oldSeverity() {
    return this._oldSeverity;
  }
  set oldSeverity(value) {
    const oldValue = this._oldSeverity;
    this._oldSeverity = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DiagnosticChangeImpl.OLD_SEVERITY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DiagnosticChangeImpl.OLD_SEVERITY,
        merge: () => false
      });
    }
  }
  get newSeverity() {
    return this._newSeverity;
  }
  set newSeverity(value) {
    const oldValue = this._newSeverity;
    this._newSeverity = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DiagnosticChangeImpl.NEW_SEVERITY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DiagnosticChangeImpl.NEW_SEVERITY,
        merge: () => false
      });
    }
  }
  get oldStatus() {
    return this._oldStatus;
  }
  set oldStatus(value) {
    const oldValue = this._oldStatus;
    this._oldStatus = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DiagnosticChangeImpl.OLD_STATUS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DiagnosticChangeImpl.OLD_STATUS,
        merge: () => false
      });
    }
  }
  get newStatus() {
    return this._newStatus;
  }
  set newStatus(value) {
    const oldValue = this._newStatus;
    this._newStatus = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DiagnosticChangeImpl.NEW_STATUS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DiagnosticChangeImpl.NEW_STATUS,
        merge: () => false
      });
    }
  }
  get reason() {
    return this._reason;
  }
  set reason(value) {
    const oldValue = this._reason;
    this._reason = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(DiagnosticChangeImpl.REASON),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => DiagnosticChangeImpl.REASON,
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
      case DiagnosticChangeImpl.CHANGE_TIME:
        return this.changeTime;
      case DiagnosticChangeImpl.CHANGED_BY:
        return this.changedBy;
      case DiagnosticChangeImpl.OLD_SEVERITY:
        return this.oldSeverity;
      case DiagnosticChangeImpl.NEW_SEVERITY:
        return this.newSeverity;
      case DiagnosticChangeImpl.OLD_STATUS:
        return this.oldStatus;
      case DiagnosticChangeImpl.NEW_STATUS:
        return this.newStatus;
      case DiagnosticChangeImpl.REASON:
        return this.reason;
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
      case DiagnosticChangeImpl.CHANGE_TIME:
        this.changeTime = newValue;
        super.eSet(feature, newValue);
        break;
      case DiagnosticChangeImpl.CHANGED_BY:
        this.changedBy = newValue;
        super.eSet(feature, newValue);
        break;
      case DiagnosticChangeImpl.OLD_SEVERITY:
        this.oldSeverity = newValue;
        super.eSet(feature, newValue);
        break;
      case DiagnosticChangeImpl.NEW_SEVERITY:
        this.newSeverity = newValue;
        super.eSet(feature, newValue);
        break;
      case DiagnosticChangeImpl.OLD_STATUS:
        this.oldStatus = newValue;
        super.eSet(feature, newValue);
        break;
      case DiagnosticChangeImpl.NEW_STATUS:
        this.newStatus = newValue;
        super.eSet(feature, newValue);
        break;
      case DiagnosticChangeImpl.REASON:
        this.reason = newValue;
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
      case DiagnosticChangeImpl.CHANGE_TIME:
        return this._changeTime !== "";
      case DiagnosticChangeImpl.CHANGED_BY:
        return this._changedBy !== "";
      case DiagnosticChangeImpl.OLD_SEVERITY:
        return this._oldSeverity !== DiagnosticSeverity.INFO;
      case DiagnosticChangeImpl.NEW_SEVERITY:
        return this._newSeverity !== DiagnosticSeverity.INFO;
      case DiagnosticChangeImpl.OLD_STATUS:
        return this._oldStatus !== DiagnosticStatus.OPEN;
      case DiagnosticChangeImpl.NEW_STATUS:
        return this._newStatus !== DiagnosticStatus.OPEN;
      case DiagnosticChangeImpl.REASON:
        return this._reason !== void 0;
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
      case DiagnosticChangeImpl.CHANGE_TIME:
        this._changeTime = "";
        return;
      case DiagnosticChangeImpl.CHANGED_BY:
        this._changedBy = "";
        return;
      case DiagnosticChangeImpl.OLD_SEVERITY:
        this._oldSeverity = DiagnosticSeverity.INFO;
        return;
      case DiagnosticChangeImpl.NEW_SEVERITY:
        this._newSeverity = DiagnosticSeverity.INFO;
        return;
      case DiagnosticChangeImpl.OLD_STATUS:
        this._oldStatus = DiagnosticStatus.OPEN;
        return;
      case DiagnosticChangeImpl.NEW_STATUS:
        this._newStatus = DiagnosticStatus.OPEN;
        return;
      case DiagnosticChangeImpl.REASON:
        this._reason = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class StringToObjectMapEntryImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static KEY = 0;
  static VALUE = 1;
  // Private fields
  _key = "";
  _value = "";
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return ManagementPackage.Literals.STRING_TO_OBJECT_MAP_ENTRY;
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
        getFeature: () => this.eClass().getEStructuralFeature(StringToObjectMapEntryImpl.KEY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StringToObjectMapEntryImpl.KEY,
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
        getFeature: () => this.eClass().getEStructuralFeature(StringToObjectMapEntryImpl.VALUE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StringToObjectMapEntryImpl.VALUE,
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
      case StringToObjectMapEntryImpl.KEY:
        return this.key;
      case StringToObjectMapEntryImpl.VALUE:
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
      case StringToObjectMapEntryImpl.KEY:
        this.key = newValue;
        super.eSet(feature, newValue);
        break;
      case StringToObjectMapEntryImpl.VALUE:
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
      case StringToObjectMapEntryImpl.KEY:
        return this._key !== "";
      case StringToObjectMapEntryImpl.VALUE:
        return this._value !== "";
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
      case StringToObjectMapEntryImpl.KEY:
        this._key = "";
        return;
      case StringToObjectMapEntryImpl.VALUE:
        this._value = "";
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class ObjectQueryImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static UPLOAD_USER = 0;
  static SOURCE_CHANNEL = 1;
  static OBJECT_TYPE = 2;
  static STATUS = 3;
  static STAGE = 4;
  static SCOPE = 5;
  static NAME = 6;
  static REGISTRY = 7;
  // Private fields
  _uploadUser;
  _sourceChannel;
  _objectType;
  _status = ObjectStatus.DRAFT;
  _stage;
  _scope;
  _name;
  _registry;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return ManagementPackage.Literals.OBJECT_QUERY;
  }
  // Getters and Setters
  get uploadUser() {
    return this._uploadUser;
  }
  set uploadUser(value) {
    const oldValue = this._uploadUser;
    this._uploadUser = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectQueryImpl.UPLOAD_USER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectQueryImpl.UPLOAD_USER,
        merge: () => false
      });
    }
  }
  get sourceChannel() {
    return this._sourceChannel;
  }
  set sourceChannel(value) {
    const oldValue = this._sourceChannel;
    this._sourceChannel = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectQueryImpl.SOURCE_CHANNEL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectQueryImpl.SOURCE_CHANNEL,
        merge: () => false
      });
    }
  }
  get objectType() {
    return this._objectType;
  }
  set objectType(value) {
    const oldValue = this._objectType;
    this._objectType = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectQueryImpl.OBJECT_TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectQueryImpl.OBJECT_TYPE,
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
        getFeature: () => this.eClass().getEStructuralFeature(ObjectQueryImpl.STATUS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectQueryImpl.STATUS,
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
        getFeature: () => this.eClass().getEStructuralFeature(ObjectQueryImpl.STAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectQueryImpl.STAGE,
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
        getFeature: () => this.eClass().getEStructuralFeature(ObjectQueryImpl.SCOPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectQueryImpl.SCOPE,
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
        getFeature: () => this.eClass().getEStructuralFeature(ObjectQueryImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectQueryImpl.NAME,
        merge: () => false
      });
    }
  }
  get registry() {
    return this._registry;
  }
  set registry(value) {
    const oldValue = this._registry;
    this._registry = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectQueryImpl.REGISTRY),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectQueryImpl.REGISTRY,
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
      case ObjectQueryImpl.UPLOAD_USER:
        return this.uploadUser;
      case ObjectQueryImpl.SOURCE_CHANNEL:
        return this.sourceChannel;
      case ObjectQueryImpl.OBJECT_TYPE:
        return this.objectType;
      case ObjectQueryImpl.STATUS:
        return this.status;
      case ObjectQueryImpl.STAGE:
        return this.stage;
      case ObjectQueryImpl.SCOPE:
        return this.scope;
      case ObjectQueryImpl.NAME:
        return this.name;
      case ObjectQueryImpl.REGISTRY:
        return this.registry;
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
      case ObjectQueryImpl.UPLOAD_USER:
        this.uploadUser = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectQueryImpl.SOURCE_CHANNEL:
        this.sourceChannel = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectQueryImpl.OBJECT_TYPE:
        this.objectType = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectQueryImpl.STATUS:
        this.status = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectQueryImpl.STAGE:
        this.stage = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectQueryImpl.SCOPE:
        this.scope = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectQueryImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectQueryImpl.REGISTRY:
        this.registry = newValue;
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
      case ObjectQueryImpl.UPLOAD_USER:
        return this._uploadUser !== void 0;
      case ObjectQueryImpl.SOURCE_CHANNEL:
        return this._sourceChannel !== void 0;
      case ObjectQueryImpl.OBJECT_TYPE:
        return this._objectType !== void 0;
      case ObjectQueryImpl.STATUS:
        return this._status !== ObjectStatus.DRAFT;
      case ObjectQueryImpl.STAGE:
        return this._stage !== void 0;
      case ObjectQueryImpl.SCOPE:
        return this._scope !== void 0;
      case ObjectQueryImpl.NAME:
        return this._name !== void 0;
      case ObjectQueryImpl.REGISTRY:
        return this._registry !== void 0;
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
      case ObjectQueryImpl.UPLOAD_USER:
        this._uploadUser = void 0;
        return;
      case ObjectQueryImpl.SOURCE_CHANNEL:
        this._sourceChannel = void 0;
        return;
      case ObjectQueryImpl.OBJECT_TYPE:
        this._objectType = void 0;
        return;
      case ObjectQueryImpl.STATUS:
        this._status = ObjectStatus.DRAFT;
        return;
      case ObjectQueryImpl.STAGE:
        this._stage = void 0;
        return;
      case ObjectQueryImpl.SCOPE:
        this._scope = void 0;
        return;
      case ObjectQueryImpl.NAME:
        this._name = void 0;
        return;
      case ObjectQueryImpl.REGISTRY:
        this._registry = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

const GenerationStatus = {
  REQUESTED: "REQUESTED"};

class GenerationRequestImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static REQUEST_ID = 0;
  static JSON_SAMPLE = 1;
  static JSON_FINGERPRINT = 2;
  static SOURCE_CHANNEL = 3;
  static REQUESTING_USER = 4;
  static STATUS = 5;
  static REQUEST_TIME = 6;
  static START_TIME = 7;
  static COMPLETION_TIME = 8;
  static ERROR_MESSAGE = 9;
  static RESULT_PACKAGE_ID = 10;
  // Private fields
  _requestId = "";
  _jsonSample = "";
  _jsonFingerprint = "";
  _sourceChannel = "";
  _requestingUser = "";
  _status = GenerationStatus.REQUESTED;
  _requestTime = "";
  _startTime;
  _completionTime;
  _errorMessage;
  _resultPackageId;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return ManagementPackage.Literals.GENERATION_REQUEST;
  }
  // Getters and Setters
  get requestId() {
    return this._requestId;
  }
  set requestId(value) {
    const oldValue = this._requestId;
    this._requestId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(GenerationRequestImpl.REQUEST_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => GenerationRequestImpl.REQUEST_ID,
        merge: () => false
      });
    }
  }
  get jsonSample() {
    return this._jsonSample;
  }
  set jsonSample(value) {
    const oldValue = this._jsonSample;
    this._jsonSample = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(GenerationRequestImpl.JSON_SAMPLE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => GenerationRequestImpl.JSON_SAMPLE,
        merge: () => false
      });
    }
  }
  get jsonFingerprint() {
    return this._jsonFingerprint;
  }
  set jsonFingerprint(value) {
    const oldValue = this._jsonFingerprint;
    this._jsonFingerprint = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(GenerationRequestImpl.JSON_FINGERPRINT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => GenerationRequestImpl.JSON_FINGERPRINT,
        merge: () => false
      });
    }
  }
  get sourceChannel() {
    return this._sourceChannel;
  }
  set sourceChannel(value) {
    const oldValue = this._sourceChannel;
    this._sourceChannel = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(GenerationRequestImpl.SOURCE_CHANNEL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => GenerationRequestImpl.SOURCE_CHANNEL,
        merge: () => false
      });
    }
  }
  get requestingUser() {
    return this._requestingUser;
  }
  set requestingUser(value) {
    const oldValue = this._requestingUser;
    this._requestingUser = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(GenerationRequestImpl.REQUESTING_USER),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => GenerationRequestImpl.REQUESTING_USER,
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
        getFeature: () => this.eClass().getEStructuralFeature(GenerationRequestImpl.STATUS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => GenerationRequestImpl.STATUS,
        merge: () => false
      });
    }
  }
  get requestTime() {
    return this._requestTime;
  }
  set requestTime(value) {
    const oldValue = this._requestTime;
    this._requestTime = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(GenerationRequestImpl.REQUEST_TIME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => GenerationRequestImpl.REQUEST_TIME,
        merge: () => false
      });
    }
  }
  get startTime() {
    return this._startTime;
  }
  set startTime(value) {
    const oldValue = this._startTime;
    this._startTime = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(GenerationRequestImpl.START_TIME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => GenerationRequestImpl.START_TIME,
        merge: () => false
      });
    }
  }
  get completionTime() {
    return this._completionTime;
  }
  set completionTime(value) {
    const oldValue = this._completionTime;
    this._completionTime = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(GenerationRequestImpl.COMPLETION_TIME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => GenerationRequestImpl.COMPLETION_TIME,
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
        getFeature: () => this.eClass().getEStructuralFeature(GenerationRequestImpl.ERROR_MESSAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => GenerationRequestImpl.ERROR_MESSAGE,
        merge: () => false
      });
    }
  }
  get resultPackageId() {
    return this._resultPackageId;
  }
  set resultPackageId(value) {
    const oldValue = this._resultPackageId;
    this._resultPackageId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(GenerationRequestImpl.RESULT_PACKAGE_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => GenerationRequestImpl.RESULT_PACKAGE_ID,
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
      case GenerationRequestImpl.REQUEST_ID:
        return this.requestId;
      case GenerationRequestImpl.JSON_SAMPLE:
        return this.jsonSample;
      case GenerationRequestImpl.JSON_FINGERPRINT:
        return this.jsonFingerprint;
      case GenerationRequestImpl.SOURCE_CHANNEL:
        return this.sourceChannel;
      case GenerationRequestImpl.REQUESTING_USER:
        return this.requestingUser;
      case GenerationRequestImpl.STATUS:
        return this.status;
      case GenerationRequestImpl.REQUEST_TIME:
        return this.requestTime;
      case GenerationRequestImpl.START_TIME:
        return this.startTime;
      case GenerationRequestImpl.COMPLETION_TIME:
        return this.completionTime;
      case GenerationRequestImpl.ERROR_MESSAGE:
        return this.errorMessage;
      case GenerationRequestImpl.RESULT_PACKAGE_ID:
        return this.resultPackageId;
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
      case GenerationRequestImpl.REQUEST_ID:
        this.requestId = newValue;
        super.eSet(feature, newValue);
        break;
      case GenerationRequestImpl.JSON_SAMPLE:
        this.jsonSample = newValue;
        super.eSet(feature, newValue);
        break;
      case GenerationRequestImpl.JSON_FINGERPRINT:
        this.jsonFingerprint = newValue;
        super.eSet(feature, newValue);
        break;
      case GenerationRequestImpl.SOURCE_CHANNEL:
        this.sourceChannel = newValue;
        super.eSet(feature, newValue);
        break;
      case GenerationRequestImpl.REQUESTING_USER:
        this.requestingUser = newValue;
        super.eSet(feature, newValue);
        break;
      case GenerationRequestImpl.STATUS:
        this.status = newValue;
        super.eSet(feature, newValue);
        break;
      case GenerationRequestImpl.REQUEST_TIME:
        this.requestTime = newValue;
        super.eSet(feature, newValue);
        break;
      case GenerationRequestImpl.START_TIME:
        this.startTime = newValue;
        super.eSet(feature, newValue);
        break;
      case GenerationRequestImpl.COMPLETION_TIME:
        this.completionTime = newValue;
        super.eSet(feature, newValue);
        break;
      case GenerationRequestImpl.ERROR_MESSAGE:
        this.errorMessage = newValue;
        super.eSet(feature, newValue);
        break;
      case GenerationRequestImpl.RESULT_PACKAGE_ID:
        this.resultPackageId = newValue;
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
      case GenerationRequestImpl.REQUEST_ID:
        return this._requestId !== "";
      case GenerationRequestImpl.JSON_SAMPLE:
        return this._jsonSample !== "";
      case GenerationRequestImpl.JSON_FINGERPRINT:
        return this._jsonFingerprint !== "";
      case GenerationRequestImpl.SOURCE_CHANNEL:
        return this._sourceChannel !== "";
      case GenerationRequestImpl.REQUESTING_USER:
        return this._requestingUser !== "";
      case GenerationRequestImpl.STATUS:
        return this._status !== GenerationStatus.REQUESTED;
      case GenerationRequestImpl.REQUEST_TIME:
        return this._requestTime !== "";
      case GenerationRequestImpl.START_TIME:
        return this._startTime !== void 0;
      case GenerationRequestImpl.COMPLETION_TIME:
        return this._completionTime !== void 0;
      case GenerationRequestImpl.ERROR_MESSAGE:
        return this._errorMessage !== void 0;
      case GenerationRequestImpl.RESULT_PACKAGE_ID:
        return this._resultPackageId !== void 0;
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
      case GenerationRequestImpl.REQUEST_ID:
        this._requestId = "";
        return;
      case GenerationRequestImpl.JSON_SAMPLE:
        this._jsonSample = "";
        return;
      case GenerationRequestImpl.JSON_FINGERPRINT:
        this._jsonFingerprint = "";
        return;
      case GenerationRequestImpl.SOURCE_CHANNEL:
        this._sourceChannel = "";
        return;
      case GenerationRequestImpl.REQUESTING_USER:
        this._requestingUser = "";
        return;
      case GenerationRequestImpl.STATUS:
        this._status = GenerationStatus.REQUESTED;
        return;
      case GenerationRequestImpl.REQUEST_TIME:
        this._requestTime = "";
        return;
      case GenerationRequestImpl.START_TIME:
        this._startTime = void 0;
        return;
      case GenerationRequestImpl.COMPLETION_TIME:
        this._completionTime = void 0;
        return;
      case GenerationRequestImpl.ERROR_MESSAGE:
        this._errorMessage = void 0;
        return;
      case GenerationRequestImpl.RESULT_PACKAGE_ID:
        this._resultPackageId = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class ObjectMetadataContainerImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static CONTAINER_ID = 0;
  static METADATA = 1;
  // Private fields
  _containerId = "";
  _metadata;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return ManagementPackage.Literals.OBJECT_METADATA_CONTAINER;
  }
  // Getters and Setters
  get containerId() {
    return this._containerId;
  }
  set containerId(value) {
    const oldValue = this._containerId;
    this._containerId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ObjectMetadataContainerImpl.CONTAINER_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ObjectMetadataContainerImpl.CONTAINER_ID,
        merge: () => false
      });
    }
  }
  get metadata() {
    if (!this._metadata) {
      this._metadata = createContainmentEList(this, this.eClass().getEStructuralFeature("metadata"));
    }
    return this._metadata;
  }
  // Reflective API
  /**
   * Returns the value of the given feature
   */
  eGet(feature) {
    const featureID = this.eClass().getFeatureID(feature);
    switch (featureID) {
      case ObjectMetadataContainerImpl.CONTAINER_ID:
        return this.containerId;
      case ObjectMetadataContainerImpl.METADATA:
        return this.metadata;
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
      case ObjectMetadataContainerImpl.CONTAINER_ID:
        this.containerId = newValue;
        super.eSet(feature, newValue);
        break;
      case ObjectMetadataContainerImpl.METADATA:
        this.metadata.clear();
        this.metadata.addAll(newValue);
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
      case ObjectMetadataContainerImpl.CONTAINER_ID:
        return this._containerId !== "";
      case ObjectMetadataContainerImpl.METADATA:
        return this._metadata !== void 0 && !this._metadata.isEmpty();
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
      case ObjectMetadataContainerImpl.CONTAINER_ID:
        this._containerId = "";
        return;
      case ObjectMetadataContainerImpl.METADATA:
        if (this._metadata) this._metadata.clear();
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class ManagementFactory extends BasicEFactory {
  // Lazy singleton instance
  static _instance;
  static get eINSTANCE() {
    if (!this._instance) {
      this._instance = new ManagementFactory();
    }
    return this._instance;
  }
  constructor() {
    super();
    this.setEPackage(ManagementPackage.eINSTANCE);
  }
  /**
   * Create a new ObjectMetadata instance
   */
  createObjectMetadata() {
    return new ObjectMetadataImpl();
  }
  /**
   * Create a new Diagnostic instance
   */
  createDiagnostic() {
    return new DiagnosticImpl();
  }
  /**
   * Create a new DiagnosticChange instance
   */
  createDiagnosticChange() {
    return new DiagnosticChangeImpl();
  }
  /**
   * Create a new StringToObjectMapEntry instance
   */
  createStringToObjectMapEntry() {
    return new StringToObjectMapEntryImpl();
  }
  /**
   * Create a new ObjectQuery instance
   */
  createObjectQuery() {
    return new ObjectQueryImpl();
  }
  /**
   * Create a new GenerationRequest instance
   */
  createGenerationRequest() {
    return new GenerationRequestImpl();
  }
  /**
   * Create a new ObjectMetadataContainer instance
   */
  createObjectMetadataContainer() {
    return new ObjectMetadataContainerImpl();
  }
  /**
   * Create an instance of the given class
   */
  create(eClass) {
    switch (eClass.getName()) {
      case "ObjectMetadata":
        return this.createObjectMetadata();
      case "Diagnostic":
        return this.createDiagnostic();
      case "DiagnosticChange":
        return this.createDiagnosticChange();
      case "StringToObjectMapEntry":
        return this.createStringToObjectMapEntry();
      case "ObjectQuery":
        return this.createObjectQuery();
      case "GenerationRequest":
        return this.createGenerationRequest();
      case "ObjectMetadataContainer":
        return this.createObjectMetadataContainer();
      default:
        throw new Error(`Unknown class: ${eClass.getName()}`);
    }
  }
}

class ManagementPackage extends BasicEPackage {
  static eNAME = "management";
  static eNS_URI = "http://eclipse.org/fennec/model/atlas/management/1.0.0";
  static eNS_PREFIX = "mgmt";
  // Singleton instance
  static _instance;
  static get eINSTANCE() {
    if (!this._instance) {
      this._instance = new ManagementPackage();
      this._instance.init();
    }
    return this._instance;
  }
  /**
   * Literals for quick access to metaclasses and features
   */
  static Literals = {
    OBJECT_METADATA: null,
    OBJECT_METADATA__UPLOAD_USER: null,
    OBJECT_METADATA__UPLOAD_TIME: null,
    OBJECT_METADATA__SOURCE_CHANNEL: null,
    OBJECT_METADATA__CONTENT_HASH: null,
    OBJECT_METADATA__OBJECT_TYPE: null,
    OBJECT_METADATA__REVIEW_USER: null,
    OBJECT_METADATA__REVIEW_TIME: null,
    OBJECT_METADATA__REVIEW_REASON: null,
    OBJECT_METADATA__GENERATION_TRIGGER_FINGERPRINT: null,
    OBJECT_METADATA__COMPLIANCE_CHECK_TIME: null,
    OBJECT_METADATA__COMPLIANCE_STATUS: null,
    OBJECT_METADATA__GOVERNANCE_DOCUMENTATION_ID: null,
    OBJECT_METADATA__PROPERTIES: null,
    OBJECT_METADATA__LAST_CHANGE_USER: null,
    OBJECT_METADATA__LAST_CHANGE_TIME: null,
    OBJECT_METADATA__STATUS: null,
    OBJECT_METADATA__VERSION: null,
    OBJECT_METADATA__OBJECT_REF: null,
    OBJECT_METADATA__OBJECT_ID: null,
    OBJECT_METADATA__OBJECT_NAME: null,
    OBJECT_METADATA__STAGE: null,
    OBJECT_METADATA__LAST_CHANGE_REASON: null,
    OBJECT_METADATA__SCOPE: null,
    OBJECT_METADATA__IS_READ_ONLY: null,
    OBJECT_METADATA__REGISTRY: null,
    OBJECT_METADATA__FINGERPRINT: null,
    OBJECT_METADATA__DIAGNOSTICS: null,
    DIAGNOSTIC: null,
    DIAGNOSTIC__ID: null,
    DIAGNOSTIC__PRODUCER: null,
    DIAGNOSTIC__SOURCE: null,
    DIAGNOSTIC__CODE: null,
    DIAGNOSTIC__SEVERITY: null,
    DIAGNOSTIC__MESSAGE: null,
    DIAGNOSTIC__CATEGORY: null,
    DIAGNOSTIC__TARGET: null,
    DIAGNOSTIC__STATUS: null,
    DIAGNOSTIC__CREATED_TIME: null,
    DIAGNOSTIC__LAST_CHANGE_TIME: null,
    DIAGNOSTIC__VERSION: null,
    DIAGNOSTIC__CHILDREN: null,
    DIAGNOSTIC__HISTORY: null,
    DIAGNOSTIC_CHANGE: null,
    DIAGNOSTIC_CHANGE__CHANGE_TIME: null,
    DIAGNOSTIC_CHANGE__CHANGED_BY: null,
    DIAGNOSTIC_CHANGE__OLD_SEVERITY: null,
    DIAGNOSTIC_CHANGE__NEW_SEVERITY: null,
    DIAGNOSTIC_CHANGE__OLD_STATUS: null,
    DIAGNOSTIC_CHANGE__NEW_STATUS: null,
    DIAGNOSTIC_CHANGE__REASON: null,
    STRING_TO_OBJECT_MAP_ENTRY: null,
    STRING_TO_OBJECT_MAP_ENTRY__KEY: null,
    STRING_TO_OBJECT_MAP_ENTRY__VALUE: null,
    OBJECT_QUERY: null,
    OBJECT_QUERY__UPLOAD_USER: null,
    OBJECT_QUERY__SOURCE_CHANNEL: null,
    OBJECT_QUERY__OBJECT_TYPE: null,
    OBJECT_QUERY__STATUS: null,
    OBJECT_QUERY__STAGE: null,
    OBJECT_QUERY__SCOPE: null,
    OBJECT_QUERY__NAME: null,
    OBJECT_QUERY__REGISTRY: null,
    GENERATION_REQUEST: null,
    GENERATION_REQUEST__REQUEST_ID: null,
    GENERATION_REQUEST__JSON_SAMPLE: null,
    GENERATION_REQUEST__JSON_FINGERPRINT: null,
    GENERATION_REQUEST__SOURCE_CHANNEL: null,
    GENERATION_REQUEST__REQUESTING_USER: null,
    GENERATION_REQUEST__STATUS: null,
    GENERATION_REQUEST__REQUEST_TIME: null,
    GENERATION_REQUEST__START_TIME: null,
    GENERATION_REQUEST__COMPLETION_TIME: null,
    GENERATION_REQUEST__ERROR_MESSAGE: null,
    GENERATION_REQUEST__RESULT_PACKAGE_ID: null,
    OBJECT_METADATA_CONTAINER: null,
    OBJECT_METADATA_CONTAINER__CONTAINER_ID: null,
    OBJECT_METADATA_CONTAINER__METADATA: null
  };
  constructor() {
    super();
    this.setName(ManagementPackage.eNAME);
    this.setNsURI(ManagementPackage.eNS_URI);
    this.setNsPrefix(ManagementPackage.eNS_PREFIX);
  }
  /**
   * Initialize package contents
   */
  init() {
    EPackageRegistry.INSTANCE.set(ManagementPackage.eNS_URI, this);
    this.setEFactoryInstance(ManagementFactory.eINSTANCE);
    const objectMetadataClass = new BasicEClass();
    objectMetadataClass.setName("ObjectMetadata");
    objectMetadataClass.setAbstract(false);
    objectMetadataClass.setInterface(false);
    this.getEClassifiers().push(objectMetadataClass);
    objectMetadataClass.setEPackage(this);
    ManagementPackage.Literals.OBJECT_METADATA = objectMetadataClass;
    const objectMetadata_uploadUser = new BasicEAttribute();
    objectMetadata_uploadUser.setName("uploadUser");
    objectMetadata_uploadUser.setLowerBound(1);
    objectMetadata_uploadUser.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_uploadUser);
    ManagementPackage.Literals.OBJECT_METADATA__UPLOAD_USER = objectMetadata_uploadUser;
    const objectMetadata_uploadTime = new BasicEAttribute();
    objectMetadata_uploadTime.setName("uploadTime");
    objectMetadata_uploadTime.setLowerBound(1);
    objectMetadata_uploadTime.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_uploadTime);
    ManagementPackage.Literals.OBJECT_METADATA__UPLOAD_TIME = objectMetadata_uploadTime;
    const objectMetadata_sourceChannel = new BasicEAttribute();
    objectMetadata_sourceChannel.setName("sourceChannel");
    objectMetadata_sourceChannel.setLowerBound(1);
    objectMetadata_sourceChannel.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_sourceChannel);
    ManagementPackage.Literals.OBJECT_METADATA__SOURCE_CHANNEL = objectMetadata_sourceChannel;
    const objectMetadata_contentHash = new BasicEAttribute();
    objectMetadata_contentHash.setName("contentHash");
    objectMetadata_contentHash.setLowerBound(1);
    objectMetadata_contentHash.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_contentHash);
    ManagementPackage.Literals.OBJECT_METADATA__CONTENT_HASH = objectMetadata_contentHash;
    const objectMetadata_objectType = new BasicEAttribute();
    objectMetadata_objectType.setName("objectType");
    objectMetadata_objectType.setLowerBound(1);
    objectMetadata_objectType.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_objectType);
    ManagementPackage.Literals.OBJECT_METADATA__OBJECT_TYPE = objectMetadata_objectType;
    const objectMetadata_reviewUser = new BasicEAttribute();
    objectMetadata_reviewUser.setName("reviewUser");
    objectMetadata_reviewUser.setLowerBound(0);
    objectMetadata_reviewUser.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_reviewUser);
    ManagementPackage.Literals.OBJECT_METADATA__REVIEW_USER = objectMetadata_reviewUser;
    const objectMetadata_reviewTime = new BasicEAttribute();
    objectMetadata_reviewTime.setName("reviewTime");
    objectMetadata_reviewTime.setLowerBound(0);
    objectMetadata_reviewTime.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_reviewTime);
    ManagementPackage.Literals.OBJECT_METADATA__REVIEW_TIME = objectMetadata_reviewTime;
    const objectMetadata_reviewReason = new BasicEAttribute();
    objectMetadata_reviewReason.setName("reviewReason");
    objectMetadata_reviewReason.setLowerBound(0);
    objectMetadata_reviewReason.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_reviewReason);
    ManagementPackage.Literals.OBJECT_METADATA__REVIEW_REASON = objectMetadata_reviewReason;
    const objectMetadata_generationTriggerFingerprint = new BasicEAttribute();
    objectMetadata_generationTriggerFingerprint.setName("generationTriggerFingerprint");
    objectMetadata_generationTriggerFingerprint.setLowerBound(0);
    objectMetadata_generationTriggerFingerprint.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_generationTriggerFingerprint);
    ManagementPackage.Literals.OBJECT_METADATA__GENERATION_TRIGGER_FINGERPRINT = objectMetadata_generationTriggerFingerprint;
    const objectMetadata_complianceCheckTime = new BasicEAttribute();
    objectMetadata_complianceCheckTime.setName("complianceCheckTime");
    objectMetadata_complianceCheckTime.setLowerBound(0);
    objectMetadata_complianceCheckTime.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_complianceCheckTime);
    ManagementPackage.Literals.OBJECT_METADATA__COMPLIANCE_CHECK_TIME = objectMetadata_complianceCheckTime;
    const objectMetadata_complianceStatus = new BasicEAttribute();
    objectMetadata_complianceStatus.setName("complianceStatus");
    objectMetadata_complianceStatus.setLowerBound(0);
    objectMetadata_complianceStatus.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_complianceStatus);
    ManagementPackage.Literals.OBJECT_METADATA__COMPLIANCE_STATUS = objectMetadata_complianceStatus;
    const objectMetadata_governanceDocumentationId = new BasicEAttribute();
    objectMetadata_governanceDocumentationId.setName("governanceDocumentationId");
    objectMetadata_governanceDocumentationId.setLowerBound(0);
    objectMetadata_governanceDocumentationId.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_governanceDocumentationId);
    ManagementPackage.Literals.OBJECT_METADATA__GOVERNANCE_DOCUMENTATION_ID = objectMetadata_governanceDocumentationId;
    const objectMetadata_properties = new BasicEReference();
    objectMetadata_properties.setContainment(true);
    objectMetadata_properties.setName("properties");
    objectMetadata_properties.setLowerBound(0);
    objectMetadata_properties.setUpperBound(-1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_properties);
    ManagementPackage.Literals.OBJECT_METADATA__PROPERTIES = objectMetadata_properties;
    const objectMetadata_lastChangeUser = new BasicEAttribute();
    objectMetadata_lastChangeUser.setName("lastChangeUser");
    objectMetadata_lastChangeUser.setLowerBound(0);
    objectMetadata_lastChangeUser.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_lastChangeUser);
    ManagementPackage.Literals.OBJECT_METADATA__LAST_CHANGE_USER = objectMetadata_lastChangeUser;
    const objectMetadata_lastChangeTime = new BasicEAttribute();
    objectMetadata_lastChangeTime.setName("lastChangeTime");
    objectMetadata_lastChangeTime.setLowerBound(0);
    objectMetadata_lastChangeTime.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_lastChangeTime);
    ManagementPackage.Literals.OBJECT_METADATA__LAST_CHANGE_TIME = objectMetadata_lastChangeTime;
    const objectMetadata_status = new BasicEAttribute();
    objectMetadata_status.setName("status");
    objectMetadata_status.setLowerBound(1);
    objectMetadata_status.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_status);
    ManagementPackage.Literals.OBJECT_METADATA__STATUS = objectMetadata_status;
    const objectMetadata_version = new BasicEAttribute();
    objectMetadata_version.setName("version");
    objectMetadata_version.setLowerBound(0);
    objectMetadata_version.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_version);
    ManagementPackage.Literals.OBJECT_METADATA__VERSION = objectMetadata_version;
    const objectMetadata_objectRef = new BasicEReference();
    objectMetadata_objectRef.setContainment(false);
    objectMetadata_objectRef.setName("objectRef");
    objectMetadata_objectRef.setLowerBound(0);
    objectMetadata_objectRef.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_objectRef);
    ManagementPackage.Literals.OBJECT_METADATA__OBJECT_REF = objectMetadata_objectRef;
    const objectMetadata_objectId = new BasicEAttribute();
    objectMetadata_objectId.setName("objectId");
    objectMetadata_objectId.setLowerBound(1);
    objectMetadata_objectId.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_objectId);
    ManagementPackage.Literals.OBJECT_METADATA__OBJECT_ID = objectMetadata_objectId;
    const objectMetadata_objectName = new BasicEAttribute();
    objectMetadata_objectName.setName("objectName");
    objectMetadata_objectName.setLowerBound(0);
    objectMetadata_objectName.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_objectName);
    ManagementPackage.Literals.OBJECT_METADATA__OBJECT_NAME = objectMetadata_objectName;
    const objectMetadata_stage = new BasicEAttribute();
    objectMetadata_stage.setName("stage");
    objectMetadata_stage.setLowerBound(1);
    objectMetadata_stage.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_stage);
    ManagementPackage.Literals.OBJECT_METADATA__STAGE = objectMetadata_stage;
    const objectMetadata_lastChangeReason = new BasicEAttribute();
    objectMetadata_lastChangeReason.setName("lastChangeReason");
    objectMetadata_lastChangeReason.setLowerBound(0);
    objectMetadata_lastChangeReason.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_lastChangeReason);
    ManagementPackage.Literals.OBJECT_METADATA__LAST_CHANGE_REASON = objectMetadata_lastChangeReason;
    const objectMetadata_scope = new BasicEAttribute();
    objectMetadata_scope.setName("scope");
    objectMetadata_scope.setLowerBound(1);
    objectMetadata_scope.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_scope);
    ManagementPackage.Literals.OBJECT_METADATA__SCOPE = objectMetadata_scope;
    const objectMetadata_isReadOnly = new BasicEAttribute();
    objectMetadata_isReadOnly.setName("isReadOnly");
    objectMetadata_isReadOnly.setLowerBound(0);
    objectMetadata_isReadOnly.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_isReadOnly);
    ManagementPackage.Literals.OBJECT_METADATA__IS_READ_ONLY = objectMetadata_isReadOnly;
    const objectMetadata_registry = new BasicEAttribute();
    objectMetadata_registry.setName("registry");
    objectMetadata_registry.setLowerBound(1);
    objectMetadata_registry.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_registry);
    ManagementPackage.Literals.OBJECT_METADATA__REGISTRY = objectMetadata_registry;
    const objectMetadata_fingerprint = new BasicEAttribute();
    objectMetadata_fingerprint.setName("fingerprint");
    objectMetadata_fingerprint.setLowerBound(0);
    objectMetadata_fingerprint.setUpperBound(1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_fingerprint);
    ManagementPackage.Literals.OBJECT_METADATA__FINGERPRINT = objectMetadata_fingerprint;
    const objectMetadata_diagnostics = new BasicEReference();
    objectMetadata_diagnostics.setContainment(true);
    objectMetadata_diagnostics.setName("diagnostics");
    objectMetadata_diagnostics.setLowerBound(0);
    objectMetadata_diagnostics.setUpperBound(-1);
    objectMetadataClass.getEStructuralFeatures().push(objectMetadata_diagnostics);
    ManagementPackage.Literals.OBJECT_METADATA__DIAGNOSTICS = objectMetadata_diagnostics;
    const diagnosticClass = new BasicEClass();
    diagnosticClass.setName("Diagnostic");
    diagnosticClass.setAbstract(false);
    diagnosticClass.setInterface(false);
    this.getEClassifiers().push(diagnosticClass);
    diagnosticClass.setEPackage(this);
    ManagementPackage.Literals.DIAGNOSTIC = diagnosticClass;
    const diagnostic_id = new BasicEAttribute();
    diagnostic_id.setName("id");
    diagnostic_id.setLowerBound(1);
    diagnostic_id.setUpperBound(1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_id);
    ManagementPackage.Literals.DIAGNOSTIC__ID = diagnostic_id;
    const diagnostic_producer = new BasicEAttribute();
    diagnostic_producer.setName("producer");
    diagnostic_producer.setLowerBound(1);
    diagnostic_producer.setUpperBound(1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_producer);
    ManagementPackage.Literals.DIAGNOSTIC__PRODUCER = diagnostic_producer;
    const diagnostic_source = new BasicEAttribute();
    diagnostic_source.setName("source");
    diagnostic_source.setLowerBound(0);
    diagnostic_source.setUpperBound(1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_source);
    ManagementPackage.Literals.DIAGNOSTIC__SOURCE = diagnostic_source;
    const diagnostic_code = new BasicEAttribute();
    diagnostic_code.setName("code");
    diagnostic_code.setLowerBound(1);
    diagnostic_code.setUpperBound(1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_code);
    ManagementPackage.Literals.DIAGNOSTIC__CODE = diagnostic_code;
    const diagnostic_severity = new BasicEAttribute();
    diagnostic_severity.setName("severity");
    diagnostic_severity.setLowerBound(1);
    diagnostic_severity.setUpperBound(1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_severity);
    ManagementPackage.Literals.DIAGNOSTIC__SEVERITY = diagnostic_severity;
    const diagnostic_message = new BasicEAttribute();
    diagnostic_message.setName("message");
    diagnostic_message.setLowerBound(1);
    diagnostic_message.setUpperBound(1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_message);
    ManagementPackage.Literals.DIAGNOSTIC__MESSAGE = diagnostic_message;
    const diagnostic_category = new BasicEAttribute();
    diagnostic_category.setName("category");
    diagnostic_category.setLowerBound(0);
    diagnostic_category.setUpperBound(1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_category);
    ManagementPackage.Literals.DIAGNOSTIC__CATEGORY = diagnostic_category;
    const diagnostic_target = new BasicEAttribute();
    diagnostic_target.setName("target");
    diagnostic_target.setLowerBound(0);
    diagnostic_target.setUpperBound(1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_target);
    ManagementPackage.Literals.DIAGNOSTIC__TARGET = diagnostic_target;
    const diagnostic_status = new BasicEAttribute();
    diagnostic_status.setName("status");
    diagnostic_status.setLowerBound(1);
    diagnostic_status.setUpperBound(1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_status);
    ManagementPackage.Literals.DIAGNOSTIC__STATUS = diagnostic_status;
    const diagnostic_createdTime = new BasicEAttribute();
    diagnostic_createdTime.setName("createdTime");
    diagnostic_createdTime.setLowerBound(1);
    diagnostic_createdTime.setUpperBound(1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_createdTime);
    ManagementPackage.Literals.DIAGNOSTIC__CREATED_TIME = diagnostic_createdTime;
    const diagnostic_lastChangeTime = new BasicEAttribute();
    diagnostic_lastChangeTime.setName("lastChangeTime");
    diagnostic_lastChangeTime.setLowerBound(0);
    diagnostic_lastChangeTime.setUpperBound(1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_lastChangeTime);
    ManagementPackage.Literals.DIAGNOSTIC__LAST_CHANGE_TIME = diagnostic_lastChangeTime;
    const diagnostic_version = new BasicEAttribute();
    diagnostic_version.setName("version");
    diagnostic_version.setLowerBound(1);
    diagnostic_version.setUpperBound(1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_version);
    ManagementPackage.Literals.DIAGNOSTIC__VERSION = diagnostic_version;
    const diagnostic_children = new BasicEReference();
    diagnostic_children.setContainment(true);
    diagnostic_children.setName("children");
    diagnostic_children.setLowerBound(0);
    diagnostic_children.setUpperBound(-1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_children);
    ManagementPackage.Literals.DIAGNOSTIC__CHILDREN = diagnostic_children;
    const diagnostic_history = new BasicEReference();
    diagnostic_history.setContainment(true);
    diagnostic_history.setName("history");
    diagnostic_history.setLowerBound(0);
    diagnostic_history.setUpperBound(-1);
    diagnosticClass.getEStructuralFeatures().push(diagnostic_history);
    ManagementPackage.Literals.DIAGNOSTIC__HISTORY = diagnostic_history;
    const diagnosticChangeClass = new BasicEClass();
    diagnosticChangeClass.setName("DiagnosticChange");
    diagnosticChangeClass.setAbstract(false);
    diagnosticChangeClass.setInterface(false);
    this.getEClassifiers().push(diagnosticChangeClass);
    diagnosticChangeClass.setEPackage(this);
    ManagementPackage.Literals.DIAGNOSTIC_CHANGE = diagnosticChangeClass;
    const diagnosticChange_changeTime = new BasicEAttribute();
    diagnosticChange_changeTime.setName("changeTime");
    diagnosticChange_changeTime.setLowerBound(1);
    diagnosticChange_changeTime.setUpperBound(1);
    diagnosticChangeClass.getEStructuralFeatures().push(diagnosticChange_changeTime);
    ManagementPackage.Literals.DIAGNOSTIC_CHANGE__CHANGE_TIME = diagnosticChange_changeTime;
    const diagnosticChange_changedBy = new BasicEAttribute();
    diagnosticChange_changedBy.setName("changedBy");
    diagnosticChange_changedBy.setLowerBound(1);
    diagnosticChange_changedBy.setUpperBound(1);
    diagnosticChangeClass.getEStructuralFeatures().push(diagnosticChange_changedBy);
    ManagementPackage.Literals.DIAGNOSTIC_CHANGE__CHANGED_BY = diagnosticChange_changedBy;
    const diagnosticChange_oldSeverity = new BasicEAttribute();
    diagnosticChange_oldSeverity.setName("oldSeverity");
    diagnosticChange_oldSeverity.setLowerBound(0);
    diagnosticChange_oldSeverity.setUpperBound(1);
    diagnosticChangeClass.getEStructuralFeatures().push(diagnosticChange_oldSeverity);
    ManagementPackage.Literals.DIAGNOSTIC_CHANGE__OLD_SEVERITY = diagnosticChange_oldSeverity;
    const diagnosticChange_newSeverity = new BasicEAttribute();
    diagnosticChange_newSeverity.setName("newSeverity");
    diagnosticChange_newSeverity.setLowerBound(0);
    diagnosticChange_newSeverity.setUpperBound(1);
    diagnosticChangeClass.getEStructuralFeatures().push(diagnosticChange_newSeverity);
    ManagementPackage.Literals.DIAGNOSTIC_CHANGE__NEW_SEVERITY = diagnosticChange_newSeverity;
    const diagnosticChange_oldStatus = new BasicEAttribute();
    diagnosticChange_oldStatus.setName("oldStatus");
    diagnosticChange_oldStatus.setLowerBound(0);
    diagnosticChange_oldStatus.setUpperBound(1);
    diagnosticChangeClass.getEStructuralFeatures().push(diagnosticChange_oldStatus);
    ManagementPackage.Literals.DIAGNOSTIC_CHANGE__OLD_STATUS = diagnosticChange_oldStatus;
    const diagnosticChange_newStatus = new BasicEAttribute();
    diagnosticChange_newStatus.setName("newStatus");
    diagnosticChange_newStatus.setLowerBound(0);
    diagnosticChange_newStatus.setUpperBound(1);
    diagnosticChangeClass.getEStructuralFeatures().push(diagnosticChange_newStatus);
    ManagementPackage.Literals.DIAGNOSTIC_CHANGE__NEW_STATUS = diagnosticChange_newStatus;
    const diagnosticChange_reason = new BasicEAttribute();
    diagnosticChange_reason.setName("reason");
    diagnosticChange_reason.setLowerBound(0);
    diagnosticChange_reason.setUpperBound(1);
    diagnosticChangeClass.getEStructuralFeatures().push(diagnosticChange_reason);
    ManagementPackage.Literals.DIAGNOSTIC_CHANGE__REASON = diagnosticChange_reason;
    const stringToObjectMapEntryClass = new BasicEClass();
    stringToObjectMapEntryClass.setName("StringToObjectMapEntry");
    stringToObjectMapEntryClass.setAbstract(false);
    stringToObjectMapEntryClass.setInterface(false);
    this.getEClassifiers().push(stringToObjectMapEntryClass);
    stringToObjectMapEntryClass.setEPackage(this);
    ManagementPackage.Literals.STRING_TO_OBJECT_MAP_ENTRY = stringToObjectMapEntryClass;
    const stringToObjectMapEntry_key = new BasicEAttribute();
    stringToObjectMapEntry_key.setName("key");
    stringToObjectMapEntry_key.setLowerBound(1);
    stringToObjectMapEntry_key.setUpperBound(1);
    stringToObjectMapEntryClass.getEStructuralFeatures().push(stringToObjectMapEntry_key);
    ManagementPackage.Literals.STRING_TO_OBJECT_MAP_ENTRY__KEY = stringToObjectMapEntry_key;
    const stringToObjectMapEntry_value = new BasicEAttribute();
    stringToObjectMapEntry_value.setName("value");
    stringToObjectMapEntry_value.setLowerBound(1);
    stringToObjectMapEntry_value.setUpperBound(1);
    stringToObjectMapEntryClass.getEStructuralFeatures().push(stringToObjectMapEntry_value);
    ManagementPackage.Literals.STRING_TO_OBJECT_MAP_ENTRY__VALUE = stringToObjectMapEntry_value;
    const objectQueryClass = new BasicEClass();
    objectQueryClass.setName("ObjectQuery");
    objectQueryClass.setAbstract(false);
    objectQueryClass.setInterface(false);
    this.getEClassifiers().push(objectQueryClass);
    objectQueryClass.setEPackage(this);
    ManagementPackage.Literals.OBJECT_QUERY = objectQueryClass;
    const objectQuery_uploadUser = new BasicEAttribute();
    objectQuery_uploadUser.setName("uploadUser");
    objectQuery_uploadUser.setLowerBound(0);
    objectQuery_uploadUser.setUpperBound(1);
    objectQueryClass.getEStructuralFeatures().push(objectQuery_uploadUser);
    ManagementPackage.Literals.OBJECT_QUERY__UPLOAD_USER = objectQuery_uploadUser;
    const objectQuery_sourceChannel = new BasicEAttribute();
    objectQuery_sourceChannel.setName("sourceChannel");
    objectQuery_sourceChannel.setLowerBound(0);
    objectQuery_sourceChannel.setUpperBound(1);
    objectQueryClass.getEStructuralFeatures().push(objectQuery_sourceChannel);
    ManagementPackage.Literals.OBJECT_QUERY__SOURCE_CHANNEL = objectQuery_sourceChannel;
    const objectQuery_objectType = new BasicEAttribute();
    objectQuery_objectType.setName("objectType");
    objectQuery_objectType.setLowerBound(0);
    objectQuery_objectType.setUpperBound(1);
    objectQueryClass.getEStructuralFeatures().push(objectQuery_objectType);
    ManagementPackage.Literals.OBJECT_QUERY__OBJECT_TYPE = objectQuery_objectType;
    const objectQuery_status = new BasicEAttribute();
    objectQuery_status.setName("status");
    objectQuery_status.setLowerBound(0);
    objectQuery_status.setUpperBound(1);
    objectQueryClass.getEStructuralFeatures().push(objectQuery_status);
    ManagementPackage.Literals.OBJECT_QUERY__STATUS = objectQuery_status;
    const objectQuery_stage = new BasicEAttribute();
    objectQuery_stage.setName("stage");
    objectQuery_stage.setLowerBound(0);
    objectQuery_stage.setUpperBound(1);
    objectQueryClass.getEStructuralFeatures().push(objectQuery_stage);
    ManagementPackage.Literals.OBJECT_QUERY__STAGE = objectQuery_stage;
    const objectQuery_scope = new BasicEAttribute();
    objectQuery_scope.setName("scope");
    objectQuery_scope.setLowerBound(0);
    objectQuery_scope.setUpperBound(1);
    objectQueryClass.getEStructuralFeatures().push(objectQuery_scope);
    ManagementPackage.Literals.OBJECT_QUERY__SCOPE = objectQuery_scope;
    const objectQuery_name = new BasicEAttribute();
    objectQuery_name.setName("name");
    objectQuery_name.setLowerBound(0);
    objectQuery_name.setUpperBound(1);
    objectQueryClass.getEStructuralFeatures().push(objectQuery_name);
    ManagementPackage.Literals.OBJECT_QUERY__NAME = objectQuery_name;
    const objectQuery_registry = new BasicEAttribute();
    objectQuery_registry.setName("registry");
    objectQuery_registry.setLowerBound(0);
    objectQuery_registry.setUpperBound(1);
    objectQueryClass.getEStructuralFeatures().push(objectQuery_registry);
    ManagementPackage.Literals.OBJECT_QUERY__REGISTRY = objectQuery_registry;
    const generationRequestClass = new BasicEClass();
    generationRequestClass.setName("GenerationRequest");
    generationRequestClass.setAbstract(false);
    generationRequestClass.setInterface(false);
    this.getEClassifiers().push(generationRequestClass);
    generationRequestClass.setEPackage(this);
    ManagementPackage.Literals.GENERATION_REQUEST = generationRequestClass;
    const generationRequest_requestId = new BasicEAttribute();
    generationRequest_requestId.setName("requestId");
    generationRequest_requestId.setLowerBound(1);
    generationRequest_requestId.setUpperBound(1);
    generationRequestClass.getEStructuralFeatures().push(generationRequest_requestId);
    ManagementPackage.Literals.GENERATION_REQUEST__REQUEST_ID = generationRequest_requestId;
    const generationRequest_jsonSample = new BasicEAttribute();
    generationRequest_jsonSample.setName("jsonSample");
    generationRequest_jsonSample.setLowerBound(1);
    generationRequest_jsonSample.setUpperBound(1);
    generationRequestClass.getEStructuralFeatures().push(generationRequest_jsonSample);
    ManagementPackage.Literals.GENERATION_REQUEST__JSON_SAMPLE = generationRequest_jsonSample;
    const generationRequest_jsonFingerprint = new BasicEAttribute();
    generationRequest_jsonFingerprint.setName("jsonFingerprint");
    generationRequest_jsonFingerprint.setLowerBound(1);
    generationRequest_jsonFingerprint.setUpperBound(1);
    generationRequestClass.getEStructuralFeatures().push(generationRequest_jsonFingerprint);
    ManagementPackage.Literals.GENERATION_REQUEST__JSON_FINGERPRINT = generationRequest_jsonFingerprint;
    const generationRequest_sourceChannel = new BasicEAttribute();
    generationRequest_sourceChannel.setName("sourceChannel");
    generationRequest_sourceChannel.setLowerBound(1);
    generationRequest_sourceChannel.setUpperBound(1);
    generationRequestClass.getEStructuralFeatures().push(generationRequest_sourceChannel);
    ManagementPackage.Literals.GENERATION_REQUEST__SOURCE_CHANNEL = generationRequest_sourceChannel;
    const generationRequest_requestingUser = new BasicEAttribute();
    generationRequest_requestingUser.setName("requestingUser");
    generationRequest_requestingUser.setLowerBound(1);
    generationRequest_requestingUser.setUpperBound(1);
    generationRequestClass.getEStructuralFeatures().push(generationRequest_requestingUser);
    ManagementPackage.Literals.GENERATION_REQUEST__REQUESTING_USER = generationRequest_requestingUser;
    const generationRequest_status = new BasicEAttribute();
    generationRequest_status.setName("status");
    generationRequest_status.setLowerBound(1);
    generationRequest_status.setUpperBound(1);
    generationRequestClass.getEStructuralFeatures().push(generationRequest_status);
    ManagementPackage.Literals.GENERATION_REQUEST__STATUS = generationRequest_status;
    const generationRequest_requestTime = new BasicEAttribute();
    generationRequest_requestTime.setName("requestTime");
    generationRequest_requestTime.setLowerBound(1);
    generationRequest_requestTime.setUpperBound(1);
    generationRequestClass.getEStructuralFeatures().push(generationRequest_requestTime);
    ManagementPackage.Literals.GENERATION_REQUEST__REQUEST_TIME = generationRequest_requestTime;
    const generationRequest_startTime = new BasicEAttribute();
    generationRequest_startTime.setName("startTime");
    generationRequest_startTime.setLowerBound(0);
    generationRequest_startTime.setUpperBound(1);
    generationRequestClass.getEStructuralFeatures().push(generationRequest_startTime);
    ManagementPackage.Literals.GENERATION_REQUEST__START_TIME = generationRequest_startTime;
    const generationRequest_completionTime = new BasicEAttribute();
    generationRequest_completionTime.setName("completionTime");
    generationRequest_completionTime.setLowerBound(0);
    generationRequest_completionTime.setUpperBound(1);
    generationRequestClass.getEStructuralFeatures().push(generationRequest_completionTime);
    ManagementPackage.Literals.GENERATION_REQUEST__COMPLETION_TIME = generationRequest_completionTime;
    const generationRequest_errorMessage = new BasicEAttribute();
    generationRequest_errorMessage.setName("errorMessage");
    generationRequest_errorMessage.setLowerBound(0);
    generationRequest_errorMessage.setUpperBound(1);
    generationRequestClass.getEStructuralFeatures().push(generationRequest_errorMessage);
    ManagementPackage.Literals.GENERATION_REQUEST__ERROR_MESSAGE = generationRequest_errorMessage;
    const generationRequest_resultPackageId = new BasicEAttribute();
    generationRequest_resultPackageId.setName("resultPackageId");
    generationRequest_resultPackageId.setLowerBound(0);
    generationRequest_resultPackageId.setUpperBound(1);
    generationRequestClass.getEStructuralFeatures().push(generationRequest_resultPackageId);
    ManagementPackage.Literals.GENERATION_REQUEST__RESULT_PACKAGE_ID = generationRequest_resultPackageId;
    const objectMetadataContainerClass = new BasicEClass();
    objectMetadataContainerClass.setName("ObjectMetadataContainer");
    objectMetadataContainerClass.setAbstract(false);
    objectMetadataContainerClass.setInterface(false);
    this.getEClassifiers().push(objectMetadataContainerClass);
    objectMetadataContainerClass.setEPackage(this);
    ManagementPackage.Literals.OBJECT_METADATA_CONTAINER = objectMetadataContainerClass;
    const objectMetadataContainer_containerId = new BasicEAttribute();
    objectMetadataContainer_containerId.setName("containerId");
    objectMetadataContainer_containerId.setLowerBound(1);
    objectMetadataContainer_containerId.setUpperBound(1);
    objectMetadataContainerClass.getEStructuralFeatures().push(objectMetadataContainer_containerId);
    ManagementPackage.Literals.OBJECT_METADATA_CONTAINER__CONTAINER_ID = objectMetadataContainer_containerId;
    const objectMetadataContainer_metadata = new BasicEReference();
    objectMetadataContainer_metadata.setContainment(true);
    objectMetadataContainer_metadata.setName("metadata");
    objectMetadataContainer_metadata.setLowerBound(0);
    objectMetadataContainer_metadata.setUpperBound(-1);
    objectMetadataContainerClass.getEStructuralFeatures().push(objectMetadataContainer_metadata);
    ManagementPackage.Literals.OBJECT_METADATA_CONTAINER__METADATA = objectMetadataContainer_metadata;
    ManagementPackage.Literals.OBJECT_METADATA__UPLOAD_USER.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA__SOURCE_CHANNEL.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA__CONTENT_HASH.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA__OBJECT_TYPE.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA__REVIEW_USER.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA__REVIEW_REASON.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA__GENERATION_TRIGGER_FINGERPRINT.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA__COMPLIANCE_STATUS.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA__GOVERNANCE_DOCUMENTATION_ID.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA__PROPERTIES.setEType(ManagementPackage.Literals.STRING_TO_OBJECT_MAP_ENTRY);
    ManagementPackage.Literals.OBJECT_METADATA__LAST_CHANGE_USER.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA__VERSION.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA__OBJECT_REF.setEType(getEcorePackage().getEClassifier("EObject"));
    ManagementPackage.Literals.OBJECT_METADATA__OBJECT_ID.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA__OBJECT_NAME.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA__STAGE.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA__LAST_CHANGE_REASON.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA__SCOPE.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA__IS_READ_ONLY.setEType(getEcorePackage().getEClassifier("EBoolean"));
    ManagementPackage.Literals.OBJECT_METADATA__REGISTRY.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA__FINGERPRINT.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA__DIAGNOSTICS.setEType(ManagementPackage.Literals.DIAGNOSTIC);
    ManagementPackage.Literals.DIAGNOSTIC__ID.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.DIAGNOSTIC__PRODUCER.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.DIAGNOSTIC__SOURCE.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.DIAGNOSTIC__CODE.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.DIAGNOSTIC__MESSAGE.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.DIAGNOSTIC__CATEGORY.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.DIAGNOSTIC__TARGET.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.DIAGNOSTIC__VERSION.setEType(getEcorePackage().getEClassifier("ELong"));
    ManagementPackage.Literals.DIAGNOSTIC__CHILDREN.setEType(ManagementPackage.Literals.DIAGNOSTIC);
    ManagementPackage.Literals.DIAGNOSTIC__HISTORY.setEType(ManagementPackage.Literals.DIAGNOSTIC_CHANGE);
    ManagementPackage.Literals.DIAGNOSTIC_CHANGE__CHANGED_BY.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.DIAGNOSTIC_CHANGE__REASON.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.STRING_TO_OBJECT_MAP_ENTRY__KEY.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.STRING_TO_OBJECT_MAP_ENTRY__VALUE.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_QUERY__UPLOAD_USER.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_QUERY__SOURCE_CHANNEL.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_QUERY__OBJECT_TYPE.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_QUERY__STAGE.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_QUERY__SCOPE.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_QUERY__NAME.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_QUERY__REGISTRY.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.GENERATION_REQUEST__REQUEST_ID.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.GENERATION_REQUEST__JSON_SAMPLE.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.GENERATION_REQUEST__JSON_FINGERPRINT.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.GENERATION_REQUEST__SOURCE_CHANNEL.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.GENERATION_REQUEST__REQUESTING_USER.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.GENERATION_REQUEST__ERROR_MESSAGE.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.GENERATION_REQUEST__RESULT_PACKAGE_ID.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA_CONTAINER__CONTAINER_ID.setEType(getEcorePackage().getEClassifier("EString"));
    ManagementPackage.Literals.OBJECT_METADATA_CONTAINER__METADATA.setEType(ManagementPackage.Literals.OBJECT_METADATA);
  }
}

class WorkflowApiPackage extends BasicEPackage {
  static eNAME = "workflowapi";
  static eNS_URI = "http://eclipse.org/fennec/model/atlas/workflow/api/1.0.0";
  static eNS_PREFIX = "workflowapi";
  // Singleton instance
  static _instance;
  static get eINSTANCE() {
    if (!this._instance) {
      this._instance = new WorkflowApiPackage();
      this._instance.init();
    }
    return this._instance;
  }
  /**
   * Literals for quick access to metaclasses and features
   */
  static Literals = {
    STAGE: null,
    STAGE__NAME: null,
    STAGE__WRITABLE: null,
    STAGE__FINAL: null,
    REGISTRY: null,
    REGISTRY__NAME: null,
    REGISTRY__TYPE: null,
    REGISTRY__DESCRIPTION: null,
    REGISTRY__STAGES: null,
    REGISTRY__ALLOWED_TRANSITIONS: null,
    SCOPE: null,
    SCOPE__NAME: null,
    SCOPE__DESCRIPTION: null,
    SCOPE__PARENT_SCOPE: null,
    SCOPE__REGISTRIES: null,
    STAGE_TRANSITION: null,
    STAGE_TRANSITION__FROM_STAGE: null,
    STAGE_TRANSITION__TO_STAGE: null,
    SCOPE_LIST_RESPONSE: null,
    SCOPE_LIST_RESPONSE__SCOPES: null
  };
  constructor() {
    super();
    this.setName(WorkflowApiPackage.eNAME);
    this.setNsURI(WorkflowApiPackage.eNS_URI);
    this.setNsPrefix(WorkflowApiPackage.eNS_PREFIX);
  }
  /**
   * Initialize package contents
   */
  init() {
    const stageClass = new BasicEClass();
    stageClass.setName("Stage");
    stageClass.setAbstract(false);
    stageClass.setInterface(false);
    this.getEClassifiers().push(stageClass);
    stageClass.setEPackage(this);
    WorkflowApiPackage.Literals.STAGE = stageClass;
    const stage_name = new BasicEAttribute();
    stage_name.setName("name");
    stage_name.setLowerBound(0);
    stage_name.setUpperBound(1);
    stageClass.getEStructuralFeatures().push(stage_name);
    WorkflowApiPackage.Literals.STAGE__NAME = stage_name;
    const stage_writable = new BasicEAttribute();
    stage_writable.setName("writable");
    stage_writable.setLowerBound(0);
    stage_writable.setUpperBound(1);
    stageClass.getEStructuralFeatures().push(stage_writable);
    WorkflowApiPackage.Literals.STAGE__WRITABLE = stage_writable;
    const stage_final = new BasicEAttribute();
    stage_final.setName("final");
    stage_final.setLowerBound(0);
    stage_final.setUpperBound(1);
    stageClass.getEStructuralFeatures().push(stage_final);
    WorkflowApiPackage.Literals.STAGE__FINAL = stage_final;
    const registryClass = new BasicEClass();
    registryClass.setName("Registry");
    registryClass.setAbstract(false);
    registryClass.setInterface(false);
    this.getEClassifiers().push(registryClass);
    registryClass.setEPackage(this);
    WorkflowApiPackage.Literals.REGISTRY = registryClass;
    const registry_name = new BasicEAttribute();
    registry_name.setName("name");
    registry_name.setLowerBound(0);
    registry_name.setUpperBound(1);
    registryClass.getEStructuralFeatures().push(registry_name);
    WorkflowApiPackage.Literals.REGISTRY__NAME = registry_name;
    const registry_type = new BasicEAttribute();
    registry_type.setName("type");
    registry_type.setLowerBound(0);
    registry_type.setUpperBound(1);
    registryClass.getEStructuralFeatures().push(registry_type);
    WorkflowApiPackage.Literals.REGISTRY__TYPE = registry_type;
    const registry_description = new BasicEAttribute();
    registry_description.setName("description");
    registry_description.setLowerBound(0);
    registry_description.setUpperBound(1);
    registryClass.getEStructuralFeatures().push(registry_description);
    WorkflowApiPackage.Literals.REGISTRY__DESCRIPTION = registry_description;
    const registry_stages = new BasicEReference();
    registry_stages.setContainment(true);
    registry_stages.setName("stages");
    registry_stages.setLowerBound(0);
    registry_stages.setUpperBound(-1);
    registryClass.getEStructuralFeatures().push(registry_stages);
    WorkflowApiPackage.Literals.REGISTRY__STAGES = registry_stages;
    const registry_allowedTransitions = new BasicEReference();
    registry_allowedTransitions.setContainment(true);
    registry_allowedTransitions.setName("allowedTransitions");
    registry_allowedTransitions.setLowerBound(0);
    registry_allowedTransitions.setUpperBound(-1);
    registryClass.getEStructuralFeatures().push(registry_allowedTransitions);
    WorkflowApiPackage.Literals.REGISTRY__ALLOWED_TRANSITIONS = registry_allowedTransitions;
    const scopeClass = new BasicEClass();
    scopeClass.setName("Scope");
    scopeClass.setAbstract(false);
    scopeClass.setInterface(false);
    this.getEClassifiers().push(scopeClass);
    scopeClass.setEPackage(this);
    WorkflowApiPackage.Literals.SCOPE = scopeClass;
    const scope_name = new BasicEAttribute();
    scope_name.setName("name");
    scope_name.setLowerBound(0);
    scope_name.setUpperBound(1);
    scopeClass.getEStructuralFeatures().push(scope_name);
    WorkflowApiPackage.Literals.SCOPE__NAME = scope_name;
    const scope_description = new BasicEAttribute();
    scope_description.setName("description");
    scope_description.setLowerBound(0);
    scope_description.setUpperBound(1);
    scopeClass.getEStructuralFeatures().push(scope_description);
    WorkflowApiPackage.Literals.SCOPE__DESCRIPTION = scope_description;
    const scope_parentScope = new BasicEAttribute();
    scope_parentScope.setName("parentScope");
    scope_parentScope.setLowerBound(0);
    scope_parentScope.setUpperBound(1);
    scopeClass.getEStructuralFeatures().push(scope_parentScope);
    WorkflowApiPackage.Literals.SCOPE__PARENT_SCOPE = scope_parentScope;
    const scope_registries = new BasicEReference();
    scope_registries.setContainment(true);
    scope_registries.setName("registries");
    scope_registries.setLowerBound(0);
    scope_registries.setUpperBound(-1);
    scopeClass.getEStructuralFeatures().push(scope_registries);
    WorkflowApiPackage.Literals.SCOPE__REGISTRIES = scope_registries;
    const stageTransitionClass = new BasicEClass();
    stageTransitionClass.setName("StageTransition");
    stageTransitionClass.setAbstract(false);
    stageTransitionClass.setInterface(false);
    this.getEClassifiers().push(stageTransitionClass);
    stageTransitionClass.setEPackage(this);
    WorkflowApiPackage.Literals.STAGE_TRANSITION = stageTransitionClass;
    const stageTransition_fromStage = new BasicEAttribute();
    stageTransition_fromStage.setName("fromStage");
    stageTransition_fromStage.setLowerBound(0);
    stageTransition_fromStage.setUpperBound(1);
    stageTransitionClass.getEStructuralFeatures().push(stageTransition_fromStage);
    WorkflowApiPackage.Literals.STAGE_TRANSITION__FROM_STAGE = stageTransition_fromStage;
    const stageTransition_toStage = new BasicEAttribute();
    stageTransition_toStage.setName("toStage");
    stageTransition_toStage.setLowerBound(0);
    stageTransition_toStage.setUpperBound(1);
    stageTransitionClass.getEStructuralFeatures().push(stageTransition_toStage);
    WorkflowApiPackage.Literals.STAGE_TRANSITION__TO_STAGE = stageTransition_toStage;
    const scopeListResponseClass = new BasicEClass();
    scopeListResponseClass.setName("ScopeListResponse");
    scopeListResponseClass.setAbstract(false);
    scopeListResponseClass.setInterface(false);
    this.getEClassifiers().push(scopeListResponseClass);
    scopeListResponseClass.setEPackage(this);
    WorkflowApiPackage.Literals.SCOPE_LIST_RESPONSE = scopeListResponseClass;
    const scopeListResponse_scopes = new BasicEReference();
    scopeListResponse_scopes.setContainment(true);
    scopeListResponse_scopes.setName("scopes");
    scopeListResponse_scopes.setLowerBound(0);
    scopeListResponse_scopes.setUpperBound(-1);
    scopeListResponseClass.getEStructuralFeatures().push(scopeListResponse_scopes);
    WorkflowApiPackage.Literals.SCOPE_LIST_RESPONSE__SCOPES = scopeListResponse_scopes;
    WorkflowApiPackage.Literals.REGISTRY__STAGES.setEType(WorkflowApiPackage.Literals.STAGE);
    WorkflowApiPackage.Literals.REGISTRY__ALLOWED_TRANSITIONS.setEType(WorkflowApiPackage.Literals.STAGE_TRANSITION);
    WorkflowApiPackage.Literals.SCOPE__REGISTRIES.setEType(WorkflowApiPackage.Literals.REGISTRY);
    WorkflowApiPackage.Literals.SCOPE_LIST_RESPONSE__SCOPES.setEType(WorkflowApiPackage.Literals.SCOPE);
  }
}

class StageImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAME = 0;
  static WRITABLE = 1;
  static FINAL = 2;
  // Private fields
  _name;
  _writable;
  _final;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return WorkflowApiPackage.Literals.STAGE;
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
        getFeature: () => this.eClass().getEStructuralFeature(StageImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StageImpl.NAME,
        merge: () => false
      });
    }
  }
  get writable() {
    return this._writable;
  }
  set writable(value) {
    const oldValue = this._writable;
    this._writable = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StageImpl.WRITABLE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StageImpl.WRITABLE,
        merge: () => false
      });
    }
  }
  get final() {
    return this._final;
  }
  set final(value) {
    const oldValue = this._final;
    this._final = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StageImpl.FINAL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StageImpl.FINAL,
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
      case StageImpl.NAME:
        return this.name;
      case StageImpl.WRITABLE:
        return this.writable;
      case StageImpl.FINAL:
        return this.final;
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
      case StageImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case StageImpl.WRITABLE:
        this.writable = newValue;
        super.eSet(feature, newValue);
        break;
      case StageImpl.FINAL:
        this.final = newValue;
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
      case StageImpl.NAME:
        return this._name !== void 0;
      case StageImpl.WRITABLE:
        return this._writable !== void 0;
      case StageImpl.FINAL:
        return this._final !== void 0;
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
      case StageImpl.NAME:
        this._name = void 0;
        return;
      case StageImpl.WRITABLE:
        this._writable = void 0;
        return;
      case StageImpl.FINAL:
        this._final = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class RegistryImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAME = 0;
  static TYPE = 1;
  static DESCRIPTION = 2;
  static STAGES = 3;
  static ALLOWED_TRANSITIONS = 4;
  // Private fields
  _name;
  _type;
  _description;
  _stages = [];
  _allowedTransitions = [];
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return WorkflowApiPackage.Literals.REGISTRY;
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
        getFeature: () => this.eClass().getEStructuralFeature(RegistryImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RegistryImpl.NAME,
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
        getFeature: () => this.eClass().getEStructuralFeature(RegistryImpl.TYPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RegistryImpl.TYPE,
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
        getFeature: () => this.eClass().getEStructuralFeature(RegistryImpl.DESCRIPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RegistryImpl.DESCRIPTION,
        merge: () => false
      });
    }
  }
  get stages() {
    return this._stages;
  }
  set stages(value) {
    const oldValue = this._stages;
    this._stages = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RegistryImpl.STAGES),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RegistryImpl.STAGES,
        merge: () => false
      });
    }
  }
  get allowedTransitions() {
    return this._allowedTransitions;
  }
  set allowedTransitions(value) {
    const oldValue = this._allowedTransitions;
    this._allowedTransitions = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(RegistryImpl.ALLOWED_TRANSITIONS),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => RegistryImpl.ALLOWED_TRANSITIONS,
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
      case RegistryImpl.NAME:
        return this.name;
      case RegistryImpl.TYPE:
        return this.type;
      case RegistryImpl.DESCRIPTION:
        return this.description;
      case RegistryImpl.STAGES:
        return this.stages;
      case RegistryImpl.ALLOWED_TRANSITIONS:
        return this.allowedTransitions;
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
      case RegistryImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case RegistryImpl.TYPE:
        this.type = newValue;
        super.eSet(feature, newValue);
        break;
      case RegistryImpl.DESCRIPTION:
        this.description = newValue;
        super.eSet(feature, newValue);
        break;
      case RegistryImpl.STAGES:
        this.stages = newValue;
        super.eSet(feature, newValue);
        break;
      case RegistryImpl.ALLOWED_TRANSITIONS:
        this.allowedTransitions = newValue;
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
      case RegistryImpl.NAME:
        return this._name !== void 0;
      case RegistryImpl.TYPE:
        return this._type !== void 0;
      case RegistryImpl.DESCRIPTION:
        return this._description !== void 0;
      case RegistryImpl.STAGES:
        return this._stages !== void 0 && this._stages.length > 0;
      case RegistryImpl.ALLOWED_TRANSITIONS:
        return this._allowedTransitions !== void 0 && this._allowedTransitions.length > 0;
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
      case RegistryImpl.NAME:
        this._name = void 0;
        return;
      case RegistryImpl.TYPE:
        this._type = void 0;
        return;
      case RegistryImpl.DESCRIPTION:
        this._description = void 0;
        return;
      case RegistryImpl.STAGES:
        this._stages = [];
        return;
      case RegistryImpl.ALLOWED_TRANSITIONS:
        this._allowedTransitions = [];
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class ScopeImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAME = 0;
  static DESCRIPTION = 1;
  static PARENT_SCOPE = 2;
  static REGISTRIES = 3;
  // Private fields
  _name;
  _description;
  _parentScope;
  _registries = [];
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return WorkflowApiPackage.Literals.SCOPE;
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
        getFeature: () => this.eClass().getEStructuralFeature(ScopeImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ScopeImpl.NAME,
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
        getFeature: () => this.eClass().getEStructuralFeature(ScopeImpl.DESCRIPTION),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ScopeImpl.DESCRIPTION,
        merge: () => false
      });
    }
  }
  get parentScope() {
    return this._parentScope;
  }
  set parentScope(value) {
    const oldValue = this._parentScope;
    this._parentScope = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ScopeImpl.PARENT_SCOPE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ScopeImpl.PARENT_SCOPE,
        merge: () => false
      });
    }
  }
  get registries() {
    return this._registries;
  }
  set registries(value) {
    const oldValue = this._registries;
    this._registries = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ScopeImpl.REGISTRIES),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ScopeImpl.REGISTRIES,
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
      case ScopeImpl.NAME:
        return this.name;
      case ScopeImpl.DESCRIPTION:
        return this.description;
      case ScopeImpl.PARENT_SCOPE:
        return this.parentScope;
      case ScopeImpl.REGISTRIES:
        return this.registries;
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
      case ScopeImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case ScopeImpl.DESCRIPTION:
        this.description = newValue;
        super.eSet(feature, newValue);
        break;
      case ScopeImpl.PARENT_SCOPE:
        this.parentScope = newValue;
        super.eSet(feature, newValue);
        break;
      case ScopeImpl.REGISTRIES:
        this.registries = newValue;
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
      case ScopeImpl.NAME:
        return this._name !== void 0;
      case ScopeImpl.DESCRIPTION:
        return this._description !== void 0;
      case ScopeImpl.PARENT_SCOPE:
        return this._parentScope !== void 0;
      case ScopeImpl.REGISTRIES:
        return this._registries !== void 0 && this._registries.length > 0;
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
      case ScopeImpl.NAME:
        this._name = void 0;
        return;
      case ScopeImpl.DESCRIPTION:
        this._description = void 0;
        return;
      case ScopeImpl.PARENT_SCOPE:
        this._parentScope = void 0;
        return;
      case ScopeImpl.REGISTRIES:
        this._registries = [];
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class StageTransitionImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static FROM_STAGE = 0;
  static TO_STAGE = 1;
  // Private fields
  _fromStage;
  _toStage;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return WorkflowApiPackage.Literals.STAGE_TRANSITION;
  }
  // Getters and Setters
  get fromStage() {
    return this._fromStage;
  }
  set fromStage(value) {
    const oldValue = this._fromStage;
    this._fromStage = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StageTransitionImpl.FROM_STAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StageTransitionImpl.FROM_STAGE,
        merge: () => false
      });
    }
  }
  get toStage() {
    return this._toStage;
  }
  set toStage(value) {
    const oldValue = this._toStage;
    this._toStage = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StageTransitionImpl.TO_STAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StageTransitionImpl.TO_STAGE,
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
      case StageTransitionImpl.FROM_STAGE:
        return this.fromStage;
      case StageTransitionImpl.TO_STAGE:
        return this.toStage;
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
      case StageTransitionImpl.FROM_STAGE:
        this.fromStage = newValue;
        super.eSet(feature, newValue);
        break;
      case StageTransitionImpl.TO_STAGE:
        this.toStage = newValue;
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
      case StageTransitionImpl.FROM_STAGE:
        return this._fromStage !== void 0;
      case StageTransitionImpl.TO_STAGE:
        return this._toStage !== void 0;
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
      case StageTransitionImpl.FROM_STAGE:
        this._fromStage = void 0;
        return;
      case StageTransitionImpl.TO_STAGE:
        this._toStage = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class ScopeListResponseImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static SCOPES = 0;
  // Private fields
  _scopes = [];
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return WorkflowApiPackage.Literals.SCOPE_LIST_RESPONSE;
  }
  // Getters and Setters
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
        getFeature: () => this.eClass().getEStructuralFeature(ScopeListResponseImpl.SCOPES),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ScopeListResponseImpl.SCOPES,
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
      case ScopeListResponseImpl.SCOPES:
        return this.scopes;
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
      case ScopeListResponseImpl.SCOPES:
        this.scopes = newValue;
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
      case ScopeListResponseImpl.SCOPES:
        return this._scopes !== void 0 && this._scopes.length > 0;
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
      case ScopeListResponseImpl.SCOPES:
        this._scopes = [];
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class WorkflowApiFactory extends BasicEFactory {
  // Singleton instance
  static eINSTANCE = new WorkflowApiFactory();
  constructor() {
    super();
    this.setEPackage(WorkflowApiPackage.eINSTANCE);
  }
  /**
   * Create a new Stage instance
   */
  createStage() {
    return new StageImpl();
  }
  /**
   * Create a new Registry instance
   */
  createRegistry() {
    return new RegistryImpl();
  }
  /**
   * Create a new Scope instance
   */
  createScope() {
    return new ScopeImpl();
  }
  /**
   * Create a new StageTransition instance
   */
  createStageTransition() {
    return new StageTransitionImpl();
  }
  /**
   * Create a new ScopeListResponse instance
   */
  createScopeListResponse() {
    return new ScopeListResponseImpl();
  }
  /**
   * Create an instance of the given class
   */
  create(eClass) {
    switch (eClass.getName()) {
      case "Stage":
        return this.createStage();
      case "Registry":
        return this.createRegistry();
      case "Scope":
        return this.createScope();
      case "StageTransition":
        return this.createStageTransition();
      case "ScopeListResponse":
        return this.createScopeListResponse();
      default:
        throw new Error(`Unknown class: ${eClass.getName()}`);
    }
  }
}

class RestPackage extends BasicEPackage {
  static eNAME = "model";
  static eNS_URI = "http://eclipse.org/fennec/model/atlas/rest/1.0";
  static eNS_PREFIX = "rest";
  // Singleton instance
  static _instance;
  static get eINSTANCE() {
    if (!this._instance) {
      this._instance = new RestPackage();
      this._instance.init();
    }
    return this._instance;
  }
  /**
   * Literals for quick access to metaclasses and features
   */
  static Literals = {
    E_PACKAGE_INFO: null,
    E_PACKAGE_INFO__NAME: null,
    E_PACKAGE_INFO__NS_U_R_I: null,
    E_PACKAGE_INFO__NS_PREFIX: null,
    E_PACKAGE_INFO__CLASSIFIER_COUNT: null,
    E_PACKAGE_INFO__SUB_PACKAGE_COUNT: null,
    E_PACKAGE_LIST_RESPONSE: null,
    E_PACKAGE_LIST_RESPONSE__PACKAGES: null,
    E_PACKAGE_LIST_RESPONSE__TOTAL: null,
    E_PACKAGE_LIST_RESPONSE__SKIP: null,
    E_PACKAGE_LIST_RESPONSE__LIMIT: null,
    ERROR_RESPONSE: null,
    ERROR_RESPONSE__MESSAGE: null,
    ERROR_RESPONSE__CODE: null,
    ERROR_RESPONSE__TIMESTAMP: null,
    STAGE_TRANSITION_REQUEST: null,
    STAGE_TRANSITION_REQUEST__OBJECT_ID: null,
    STAGE_TRANSITION_REQUEST__TARGET_STAGE: null
  };
  constructor() {
    super();
    this.setName(RestPackage.eNAME);
    this.setNsURI(RestPackage.eNS_URI);
    this.setNsPrefix(RestPackage.eNS_PREFIX);
  }
  /**
   * Initialize package contents
   */
  init() {
    const ePackageInfoClass = new BasicEClass();
    ePackageInfoClass.setName("EPackageInfo");
    ePackageInfoClass.setAbstract(false);
    ePackageInfoClass.setInterface(false);
    this.getEClassifiers().push(ePackageInfoClass);
    ePackageInfoClass.setEPackage(this);
    RestPackage.Literals.E_PACKAGE_INFO = ePackageInfoClass;
    const ePackageInfo_name = new BasicEAttribute();
    ePackageInfo_name.setName("name");
    ePackageInfo_name.setLowerBound(0);
    ePackageInfo_name.setUpperBound(1);
    ePackageInfoClass.getEStructuralFeatures().push(ePackageInfo_name);
    RestPackage.Literals.E_PACKAGE_INFO__NAME = ePackageInfo_name;
    const ePackageInfo_nsURI = new BasicEAttribute();
    ePackageInfo_nsURI.setName("nsURI");
    ePackageInfo_nsURI.setLowerBound(0);
    ePackageInfo_nsURI.setUpperBound(1);
    ePackageInfoClass.getEStructuralFeatures().push(ePackageInfo_nsURI);
    RestPackage.Literals.E_PACKAGE_INFO__NS_U_R_I = ePackageInfo_nsURI;
    const ePackageInfo_nsPrefix = new BasicEAttribute();
    ePackageInfo_nsPrefix.setName("nsPrefix");
    ePackageInfo_nsPrefix.setLowerBound(0);
    ePackageInfo_nsPrefix.setUpperBound(1);
    ePackageInfoClass.getEStructuralFeatures().push(ePackageInfo_nsPrefix);
    RestPackage.Literals.E_PACKAGE_INFO__NS_PREFIX = ePackageInfo_nsPrefix;
    const ePackageInfo_classifierCount = new BasicEAttribute();
    ePackageInfo_classifierCount.setName("classifierCount");
    ePackageInfo_classifierCount.setLowerBound(0);
    ePackageInfo_classifierCount.setUpperBound(1);
    ePackageInfoClass.getEStructuralFeatures().push(ePackageInfo_classifierCount);
    RestPackage.Literals.E_PACKAGE_INFO__CLASSIFIER_COUNT = ePackageInfo_classifierCount;
    const ePackageInfo_subPackageCount = new BasicEAttribute();
    ePackageInfo_subPackageCount.setName("subPackageCount");
    ePackageInfo_subPackageCount.setLowerBound(0);
    ePackageInfo_subPackageCount.setUpperBound(1);
    ePackageInfoClass.getEStructuralFeatures().push(ePackageInfo_subPackageCount);
    RestPackage.Literals.E_PACKAGE_INFO__SUB_PACKAGE_COUNT = ePackageInfo_subPackageCount;
    const ePackageListResponseClass = new BasicEClass();
    ePackageListResponseClass.setName("EPackageListResponse");
    ePackageListResponseClass.setAbstract(false);
    ePackageListResponseClass.setInterface(false);
    this.getEClassifiers().push(ePackageListResponseClass);
    ePackageListResponseClass.setEPackage(this);
    RestPackage.Literals.E_PACKAGE_LIST_RESPONSE = ePackageListResponseClass;
    const ePackageListResponse_packages = new BasicEReference();
    ePackageListResponse_packages.setContainment(true);
    ePackageListResponse_packages.setName("packages");
    ePackageListResponse_packages.setLowerBound(0);
    ePackageListResponse_packages.setUpperBound(-1);
    ePackageListResponseClass.getEStructuralFeatures().push(ePackageListResponse_packages);
    RestPackage.Literals.E_PACKAGE_LIST_RESPONSE__PACKAGES = ePackageListResponse_packages;
    const ePackageListResponse_total = new BasicEAttribute();
    ePackageListResponse_total.setName("total");
    ePackageListResponse_total.setLowerBound(0);
    ePackageListResponse_total.setUpperBound(1);
    ePackageListResponseClass.getEStructuralFeatures().push(ePackageListResponse_total);
    RestPackage.Literals.E_PACKAGE_LIST_RESPONSE__TOTAL = ePackageListResponse_total;
    const ePackageListResponse_skip = new BasicEAttribute();
    ePackageListResponse_skip.setName("skip");
    ePackageListResponse_skip.setLowerBound(0);
    ePackageListResponse_skip.setUpperBound(1);
    ePackageListResponseClass.getEStructuralFeatures().push(ePackageListResponse_skip);
    RestPackage.Literals.E_PACKAGE_LIST_RESPONSE__SKIP = ePackageListResponse_skip;
    const ePackageListResponse_limit = new BasicEAttribute();
    ePackageListResponse_limit.setName("limit");
    ePackageListResponse_limit.setLowerBound(0);
    ePackageListResponse_limit.setUpperBound(1);
    ePackageListResponseClass.getEStructuralFeatures().push(ePackageListResponse_limit);
    RestPackage.Literals.E_PACKAGE_LIST_RESPONSE__LIMIT = ePackageListResponse_limit;
    const errorResponseClass = new BasicEClass();
    errorResponseClass.setName("ErrorResponse");
    errorResponseClass.setAbstract(false);
    errorResponseClass.setInterface(false);
    this.getEClassifiers().push(errorResponseClass);
    errorResponseClass.setEPackage(this);
    RestPackage.Literals.ERROR_RESPONSE = errorResponseClass;
    const errorResponse_message = new BasicEAttribute();
    errorResponse_message.setName("message");
    errorResponse_message.setLowerBound(0);
    errorResponse_message.setUpperBound(1);
    errorResponseClass.getEStructuralFeatures().push(errorResponse_message);
    RestPackage.Literals.ERROR_RESPONSE__MESSAGE = errorResponse_message;
    const errorResponse_code = new BasicEAttribute();
    errorResponse_code.setName("code");
    errorResponse_code.setLowerBound(0);
    errorResponse_code.setUpperBound(1);
    errorResponseClass.getEStructuralFeatures().push(errorResponse_code);
    RestPackage.Literals.ERROR_RESPONSE__CODE = errorResponse_code;
    const errorResponse_timestamp = new BasicEAttribute();
    errorResponse_timestamp.setName("timestamp");
    errorResponse_timestamp.setLowerBound(0);
    errorResponse_timestamp.setUpperBound(1);
    errorResponseClass.getEStructuralFeatures().push(errorResponse_timestamp);
    RestPackage.Literals.ERROR_RESPONSE__TIMESTAMP = errorResponse_timestamp;
    const stageTransitionRequestClass = new BasicEClass();
    stageTransitionRequestClass.setName("StageTransitionRequest");
    stageTransitionRequestClass.setAbstract(false);
    stageTransitionRequestClass.setInterface(false);
    this.getEClassifiers().push(stageTransitionRequestClass);
    stageTransitionRequestClass.setEPackage(this);
    RestPackage.Literals.STAGE_TRANSITION_REQUEST = stageTransitionRequestClass;
    const stageTransitionRequest_objectId = new BasicEAttribute();
    stageTransitionRequest_objectId.setName("objectId");
    stageTransitionRequest_objectId.setLowerBound(0);
    stageTransitionRequest_objectId.setUpperBound(1);
    stageTransitionRequestClass.getEStructuralFeatures().push(stageTransitionRequest_objectId);
    RestPackage.Literals.STAGE_TRANSITION_REQUEST__OBJECT_ID = stageTransitionRequest_objectId;
    const stageTransitionRequest_targetStage = new BasicEAttribute();
    stageTransitionRequest_targetStage.setName("targetStage");
    stageTransitionRequest_targetStage.setLowerBound(0);
    stageTransitionRequest_targetStage.setUpperBound(1);
    stageTransitionRequestClass.getEStructuralFeatures().push(stageTransitionRequest_targetStage);
    RestPackage.Literals.STAGE_TRANSITION_REQUEST__TARGET_STAGE = stageTransitionRequest_targetStage;
    RestPackage.Literals.E_PACKAGE_LIST_RESPONSE__PACKAGES.setEType(RestPackage.Literals.E_PACKAGE_INFO);
  }
}

class EPackageInfoImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static NAME = 0;
  static NS_U_R_I = 1;
  static NS_PREFIX = 2;
  static CLASSIFIER_COUNT = 3;
  static SUB_PACKAGE_COUNT = 4;
  // Private fields
  _name;
  _nsURI;
  _nsPrefix;
  _classifierCount;
  _subPackageCount;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return RestPackage.Literals.E_PACKAGE_INFO;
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
        getFeature: () => this.eClass().getEStructuralFeature(EPackageInfoImpl.NAME),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EPackageInfoImpl.NAME,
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
        getFeature: () => this.eClass().getEStructuralFeature(EPackageInfoImpl.NS_U_R_I),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EPackageInfoImpl.NS_U_R_I,
        merge: () => false
      });
    }
  }
  get nsPrefix() {
    return this._nsPrefix;
  }
  set nsPrefix(value) {
    const oldValue = this._nsPrefix;
    this._nsPrefix = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EPackageInfoImpl.NS_PREFIX),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EPackageInfoImpl.NS_PREFIX,
        merge: () => false
      });
    }
  }
  get classifierCount() {
    return this._classifierCount;
  }
  set classifierCount(value) {
    const oldValue = this._classifierCount;
    this._classifierCount = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EPackageInfoImpl.CLASSIFIER_COUNT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EPackageInfoImpl.CLASSIFIER_COUNT,
        merge: () => false
      });
    }
  }
  get subPackageCount() {
    return this._subPackageCount;
  }
  set subPackageCount(value) {
    const oldValue = this._subPackageCount;
    this._subPackageCount = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EPackageInfoImpl.SUB_PACKAGE_COUNT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EPackageInfoImpl.SUB_PACKAGE_COUNT,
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
      case EPackageInfoImpl.NAME:
        return this.name;
      case EPackageInfoImpl.NS_U_R_I:
        return this.nsURI;
      case EPackageInfoImpl.NS_PREFIX:
        return this.nsPrefix;
      case EPackageInfoImpl.CLASSIFIER_COUNT:
        return this.classifierCount;
      case EPackageInfoImpl.SUB_PACKAGE_COUNT:
        return this.subPackageCount;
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
      case EPackageInfoImpl.NAME:
        this.name = newValue;
        super.eSet(feature, newValue);
        break;
      case EPackageInfoImpl.NS_U_R_I:
        this.nsURI = newValue;
        super.eSet(feature, newValue);
        break;
      case EPackageInfoImpl.NS_PREFIX:
        this.nsPrefix = newValue;
        super.eSet(feature, newValue);
        break;
      case EPackageInfoImpl.CLASSIFIER_COUNT:
        this.classifierCount = newValue;
        super.eSet(feature, newValue);
        break;
      case EPackageInfoImpl.SUB_PACKAGE_COUNT:
        this.subPackageCount = newValue;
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
      case EPackageInfoImpl.NAME:
        return this._name !== void 0;
      case EPackageInfoImpl.NS_U_R_I:
        return this._nsURI !== void 0;
      case EPackageInfoImpl.NS_PREFIX:
        return this._nsPrefix !== void 0;
      case EPackageInfoImpl.CLASSIFIER_COUNT:
        return this._classifierCount !== void 0;
      case EPackageInfoImpl.SUB_PACKAGE_COUNT:
        return this._subPackageCount !== void 0;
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
      case EPackageInfoImpl.NAME:
        this._name = void 0;
        return;
      case EPackageInfoImpl.NS_U_R_I:
        this._nsURI = void 0;
        return;
      case EPackageInfoImpl.NS_PREFIX:
        this._nsPrefix = void 0;
        return;
      case EPackageInfoImpl.CLASSIFIER_COUNT:
        this._classifierCount = void 0;
        return;
      case EPackageInfoImpl.SUB_PACKAGE_COUNT:
        this._subPackageCount = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class EPackageListResponseImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static PACKAGES = 0;
  static TOTAL = 1;
  static SKIP = 2;
  static LIMIT = 3;
  // Private fields
  _packages = [];
  _total;
  _skip = 0;
  _limit = 100;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return RestPackage.Literals.E_PACKAGE_LIST_RESPONSE;
  }
  // Getters and Setters
  get packages() {
    return this._packages;
  }
  set packages(value) {
    const oldValue = this._packages;
    this._packages = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EPackageListResponseImpl.PACKAGES),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EPackageListResponseImpl.PACKAGES,
        merge: () => false
      });
    }
  }
  get total() {
    return this._total;
  }
  set total(value) {
    const oldValue = this._total;
    this._total = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EPackageListResponseImpl.TOTAL),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EPackageListResponseImpl.TOTAL,
        merge: () => false
      });
    }
  }
  get skip() {
    return this._skip;
  }
  set skip(value) {
    const oldValue = this._skip;
    this._skip = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EPackageListResponseImpl.SKIP),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EPackageListResponseImpl.SKIP,
        merge: () => false
      });
    }
  }
  get limit() {
    return this._limit;
  }
  set limit(value) {
    const oldValue = this._limit;
    this._limit = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(EPackageListResponseImpl.LIMIT),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => EPackageListResponseImpl.LIMIT,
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
      case EPackageListResponseImpl.PACKAGES:
        return this.packages;
      case EPackageListResponseImpl.TOTAL:
        return this.total;
      case EPackageListResponseImpl.SKIP:
        return this.skip;
      case EPackageListResponseImpl.LIMIT:
        return this.limit;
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
      case EPackageListResponseImpl.PACKAGES:
        this.packages = newValue;
        super.eSet(feature, newValue);
        break;
      case EPackageListResponseImpl.TOTAL:
        this.total = newValue;
        super.eSet(feature, newValue);
        break;
      case EPackageListResponseImpl.SKIP:
        this.skip = newValue;
        super.eSet(feature, newValue);
        break;
      case EPackageListResponseImpl.LIMIT:
        this.limit = newValue;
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
      case EPackageListResponseImpl.PACKAGES:
        return this._packages !== void 0 && this._packages.length > 0;
      case EPackageListResponseImpl.TOTAL:
        return this._total !== void 0;
      case EPackageListResponseImpl.SKIP:
        return this._skip !== 0;
      case EPackageListResponseImpl.LIMIT:
        return this._limit !== 100;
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
      case EPackageListResponseImpl.PACKAGES:
        this._packages = [];
        return;
      case EPackageListResponseImpl.TOTAL:
        this._total = void 0;
        return;
      case EPackageListResponseImpl.SKIP:
        this._skip = 0;
        return;
      case EPackageListResponseImpl.LIMIT:
        this._limit = 100;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class ErrorResponseImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static MESSAGE = 0;
  static CODE = 1;
  static TIMESTAMP = 2;
  // Private fields
  _message;
  _code;
  _timestamp;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return RestPackage.Literals.ERROR_RESPONSE;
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
        getFeature: () => this.eClass().getEStructuralFeature(ErrorResponseImpl.MESSAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ErrorResponseImpl.MESSAGE,
        merge: () => false
      });
    }
  }
  get code() {
    return this._code;
  }
  set code(value) {
    const oldValue = this._code;
    this._code = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(ErrorResponseImpl.CODE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ErrorResponseImpl.CODE,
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
        getFeature: () => this.eClass().getEStructuralFeature(ErrorResponseImpl.TIMESTAMP),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => ErrorResponseImpl.TIMESTAMP,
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
      case ErrorResponseImpl.MESSAGE:
        return this.message;
      case ErrorResponseImpl.CODE:
        return this.code;
      case ErrorResponseImpl.TIMESTAMP:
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
      case ErrorResponseImpl.MESSAGE:
        this.message = newValue;
        super.eSet(feature, newValue);
        break;
      case ErrorResponseImpl.CODE:
        this.code = newValue;
        super.eSet(feature, newValue);
        break;
      case ErrorResponseImpl.TIMESTAMP:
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
      case ErrorResponseImpl.MESSAGE:
        return this._message !== void 0;
      case ErrorResponseImpl.CODE:
        return this._code !== void 0;
      case ErrorResponseImpl.TIMESTAMP:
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
      case ErrorResponseImpl.MESSAGE:
        this._message = void 0;
        return;
      case ErrorResponseImpl.CODE:
        this._code = void 0;
        return;
      case ErrorResponseImpl.TIMESTAMP:
        this._timestamp = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class StageTransitionRequestImpl extends BasicEObject {
  // Feature ID Constants (eLiterals)
  static OBJECT_ID = 0;
  static TARGET_STAGE = 1;
  // Private fields
  _objectId;
  _targetStage;
  /**
   * Returns the EClass of this object
   */
  eClass() {
    return RestPackage.Literals.STAGE_TRANSITION_REQUEST;
  }
  // Getters and Setters
  get objectId() {
    return this._objectId;
  }
  set objectId(value) {
    const oldValue = this._objectId;
    this._objectId = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StageTransitionRequestImpl.OBJECT_ID),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StageTransitionRequestImpl.OBJECT_ID,
        merge: () => false
      });
    }
  }
  get targetStage() {
    return this._targetStage;
  }
  set targetStage(value) {
    const oldValue = this._targetStage;
    this._targetStage = value;
    if (this.eDeliver()) {
      this.eNotify({
        getNotifier: () => this,
        getEventType: () => 1,
        // SET
        getFeature: () => this.eClass().getEStructuralFeature(StageTransitionRequestImpl.TARGET_STAGE),
        getOldValue: () => oldValue,
        getNewValue: () => value,
        getPosition: () => -1,
        wasSet: () => true,
        isTouch: () => false,
        isReset: () => false,
        getFeatureID: () => StageTransitionRequestImpl.TARGET_STAGE,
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
      case StageTransitionRequestImpl.OBJECT_ID:
        return this.objectId;
      case StageTransitionRequestImpl.TARGET_STAGE:
        return this.targetStage;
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
      case StageTransitionRequestImpl.OBJECT_ID:
        this.objectId = newValue;
        super.eSet(feature, newValue);
        break;
      case StageTransitionRequestImpl.TARGET_STAGE:
        this.targetStage = newValue;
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
      case StageTransitionRequestImpl.OBJECT_ID:
        return this._objectId !== void 0;
      case StageTransitionRequestImpl.TARGET_STAGE:
        return this._targetStage !== void 0;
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
      case StageTransitionRequestImpl.OBJECT_ID:
        this._objectId = void 0;
        return;
      case StageTransitionRequestImpl.TARGET_STAGE:
        this._targetStage = void 0;
        return;
      default:
        super.eUnset(feature);
    }
  }
}

class RestFactory extends BasicEFactory {
  // Singleton instance
  static eINSTANCE = new RestFactory();
  constructor() {
    super();
    this.setEPackage(RestPackage.eINSTANCE);
  }
  /**
   * Create a new EPackageInfo instance
   */
  createEPackageInfo() {
    return new EPackageInfoImpl();
  }
  /**
   * Create a new EPackageListResponse instance
   */
  createEPackageListResponse() {
    return new EPackageListResponseImpl();
  }
  /**
   * Create a new ErrorResponse instance
   */
  createErrorResponse() {
    return new ErrorResponseImpl();
  }
  /**
   * Create a new StageTransitionRequest instance
   */
  createStageTransitionRequest() {
    return new StageTransitionRequestImpl();
  }
  /**
   * Create an instance of the given class
   */
  create(eClass) {
    switch (eClass.getName()) {
      case "EPackageInfo":
        return this.createEPackageInfo();
      case "EPackageListResponse":
        return this.createEPackageListResponse();
      case "ErrorResponse":
        return this.createErrorResponse();
      case "StageTransitionRequest":
        return this.createStageTransitionRequest();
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
    const registry = resourceSet.getPackageRegistry();
    registry.set(ManagementPackage.eNS_URI, ManagementPackage.eINSTANCE);
    registry.set(WorkflowApiPackage.eNS_URI, WorkflowApiPackage.eINSTANCE);
    registry.set(RestPackage.eNS_URI, RestPackage.eINSTANCE);
    EPackageRegistry.INSTANCE.set(ManagementPackage.eNS_URI, ManagementPackage.eINSTANCE);
    EPackageRegistry.INSTANCE.set(WorkflowApiPackage.eNS_URI, WorkflowApiPackage.eINSTANCE);
    EPackageRegistry.INSTANCE.set(RestPackage.eNS_URI, RestPackage.eINSTANCE);
    if (_canonicalRegistry && _canonicalRegistry !== EPackageRegistry.INSTANCE) {
      _canonicalRegistry.set(ManagementPackage.eNS_URI, ManagementPackage.eINSTANCE);
      _canonicalRegistry.set(WorkflowApiPackage.eNS_URI, WorkflowApiPackage.eINSTANCE);
      _canonicalRegistry.set(RestPackage.eNS_URI, RestPackage.eINSTANCE);
    }
  }
  return resourceSet;
}
function parseXMI(xmiString) {
  if (!xmiString || xmiString.trim() === "") return [];
  const rs = getResourceSet();
  const uri = URI.createURI(`atlas://response/${++resourceCounter}.xmi`);
  const resource = new XMIResource(uri);
  rs.getResources().push(resource);
  resource.setResourceSet(rs);
  resource.loadFromString(xmiString);
  const contents = resource.getContents();
  const result = typeof contents.toArray === "function" ? contents.toArray() : Array.from(contents);
  rs.getResources().remove(resource);
  return result;
}
function parseScopeXmi(xmiString) {
  const objects = parseXMI(xmiString);
  if (objects.length === 0) return null;
  const first = objects[0];
  if ("scopes" in first) {
    const response = first;
    return response.scopes.length > 0 ? response.scopes[0] : null;
  }
  return first;
}
function parseScopeListXmi(xmiString) {
  const objects = parseXMI(xmiString);
  if (objects.length === 0) return [];
  const first = objects[0];
  if ("scopes" in first) {
    return first.scopes;
  }
  return objects;
}
function parseMetadataListXmi(xmiString) {
  const objects = parseXMI(xmiString);
  if (objects.length === 0) return [];
  const first = objects[0];
  if ("metadata" in first) {
    return [...first.metadata];
  }
  return objects;
}
function parseMetadataXmi(xmiString) {
  const objects = parseXMI(xmiString);
  if (objects.length === 0) return null;
  return objects[0];
}
function serializeTransitionXmi(objectId, targetStage) {
  const factory = RestFactory.eINSTANCE;
  const request = factory.createStageTransitionRequest();
  request.objectId = objectId;
  request.targetStage = targetStage;
  const rs = getResourceSet();
  const uri = URI.createURI(`atlas://request/${++resourceCounter}.xmi`);
  const resource = new XMIResource(uri);
  rs.getResources().push(resource);
  resource.setResourceSet(rs);
  resource.getContents().push(request);
  const xmi = resource.saveToString();
  rs.getResources().remove(resource);
  return xmi;
}

class ModelAtlasAdapter extends BaseStorageAdapter {
  type = "model-atlas";
  displayName = "Model Atlas";
  clients = /* @__PURE__ */ new Map();
  configs = /* @__PURE__ */ new Map();
  fileInfoMap = /* @__PURE__ */ new Map();
  canHandle(repository) {
    return "scopeName" in repository && "atlasBaseUrl" in repository;
  }
  async connect(repository, options) {
    try {
      repository.state = RepositoryState.CONNECTING;
      const config = {
        baseUrl: repository.atlasBaseUrl || options?.baseUrl || "",
        scopeName: repository.scopeName || options?.scopeName || "",
        token: repository.atlasToken || options?.token
      };
      if (!config.baseUrl || !config.scopeName) {
        throw new Error("Model Atlas requires baseUrl and scopeName");
      }
      const client = new ModelAtlasClient({
        baseUrl: config.baseUrl,
        token: config.token
      });
      const scopeXmi = await client.getScope(config.scopeName);
      if (!scopeXmi) {
        throw new Error(`Scope '${config.scopeName}' not found on server`);
      }
      const scope = parseScopeXmi(scopeXmi);
      if (!scope) {
        throw new Error(`Failed to parse scope '${config.scopeName}' from server response`);
      }
      this.clients.set(repository.uri, client);
      this.configs.set(repository.uri, config);
      this.fileInfoMap.set(repository.uri, /* @__PURE__ */ new Map());
      await this.buildTree(repository, client, config, scope);
      repository.state = RepositoryState.CONNECTED;
      repository.errorMessage = "";
    } catch (error) {
      repository.state = RepositoryState.ERROR;
      repository.errorMessage = error instanceof Error ? error.message : "Unknown error";
      throw error;
    }
  }
  /**
   * Build the file tree from the parsed Scope EObject.
   * Uses registries and stages from the scope metadata.
   */
  async buildTree(repository, client, config, scope) {
    const factory = StorageFactory.eINSTANCE;
    const infoMap = this.fileInfoMap.get(repository.uri);
    const root = factory.createFolder();
    root.name = config.scopeName;
    root.path = "/";
    repository.root = root;
    const registries = scope.registries || [];
    const registryNames = registries.map((r) => r.name);
    if (!registryNames.includes("schema")) {
      registryNames.unshift("schema");
    }
    for (const registryName of registryNames) {
      const registryFolder = factory.createFolder();
      registryFolder.name = registryName;
      registryFolder.path = `/${registryName}`;
      registryFolder.parent = root;
      root.children.push(registryFolder);
      const registry = registries.find((r) => r.name === registryName);
      const stages = registry?.stages?.map((s) => s.name) || ["draft", "review", "approved", "release"];
      for (const stageName of stages) {
        const stageFolder = factory.createFolder();
        stageFolder.name = stageName;
        stageFolder.path = `/${registryName}/${stageName}`;
        stageFolder.parent = registryFolder;
        registryFolder.children.push(stageFolder);
        try {
          if (registryName === "schema") {
            await this.loadSchemaFiles(client, config, stageName, stageFolder, factory, infoMap);
          } else {
            await this.loadObjectFiles(client, config, registryName, stageName, stageFolder, factory, infoMap);
          }
        } catch {
        }
      }
    }
  }
  /**
   * Load schema packages as files using EMFTs to parse metadata XMI
   */
  async loadSchemaFiles(client, config, stage, parent, factory, infoMap) {
    const xmi = await client.listSchemas(config.scopeName, stage);
    const metadataList = parseMetadataListXmi(xmi);
    for (const meta of metadataList) {
      const fileName = this.schemaFileName(meta);
      const filePath = `${parent.path}/${fileName}`;
      const file = factory.createFile();
      file.name = fileName;
      file.path = filePath;
      file.hash = meta.contentHash || "";
      file.mimeType = "application/xml";
      file.state = getFileState("UNLOADED");
      file.parent = parent;
      parent.children.push(file);
      infoMap.set(filePath, {
        registry: "schema",
        stage,
        objectId: meta.objectId,
        metadata: meta,
        readOnly: meta.isReadOnly || false,
        isSchema: true
      });
    }
  }
  /**
   * Load registry objects as files using EMFTs to parse metadata XMI
   */
  async loadObjectFiles(client, config, registryName, stage, parent, factory, infoMap) {
    const xmi = await client.listObjects(config.scopeName, registryName, stage);
    const metadataList = parseMetadataListXmi(xmi);
    for (const meta of metadataList) {
      const fileName = this.objectFileName(meta);
      const filePath = `${parent.path}/${fileName}`;
      const file = factory.createFile();
      file.name = fileName;
      file.path = filePath;
      file.hash = meta.contentHash || "";
      file.mimeType = "application/xml";
      file.state = getFileState("UNLOADED");
      file.parent = parent;
      parent.children.push(file);
      infoMap.set(filePath, {
        registry: registryName,
        stage,
        objectId: meta.objectId,
        metadata: meta,
        readOnly: meta.isReadOnly || false,
        isSchema: false
      });
    }
  }
  schemaFileName(meta) {
    if (meta.objectName) return `${meta.objectName}.ecore`;
    const parts = meta.objectId.split("/").filter(Boolean);
    const name = parts.find((p) => !p.includes(".") && !p.match(/^\d/)) || parts[parts.length - 1] || "Unknown";
    return `${name}.ecore`;
  }
  objectFileName(meta) {
    if (meta.objectName) return `${meta.objectName}.xmi`;
    return `${meta.objectId}.xmi`;
  }
  async disconnect(repository) {
    this.clients.delete(repository.uri);
    this.configs.delete(repository.uri);
    this.fileInfoMap.delete(repository.uri);
    repository.state = RepositoryState.DISCONNECTED;
  }
  async list(repository, folder) {
  }
  async read(repository, file) {
    const client = this.getClient(repository);
    const config = this.getConfig(repository);
    const info = this.getFileInfo(repository, file);
    if (!info) throw new Error(`No Atlas metadata for file: ${file.path}`);
    let content = null;
    if (info.isSchema) {
      content = await client.getSchemaContent(config.scopeName, info.stage, info.objectId);
    } else {
      content = await client.getObjectContent(config.scopeName, info.registry, info.stage, info.objectId);
    }
    if (content === null) throw new Error(`File not found on Atlas: ${file.path}`);
    file.content = content;
    file.state = getFileState("LOADED");
    return content;
  }
  async write(repository, file, content) {
    const client = this.getClient(repository);
    const config = this.getConfig(repository);
    const info = this.getFileInfo(repository, file);
    if (!info) throw new Error(`No Atlas metadata for file: ${file.path}`);
    if (info.readOnly) throw new Error(`File is read-only (from parent scope): ${file.path}`);
    if (info.isSchema) {
      await client.updateSchemaContent(config.scopeName, info.stage, info.objectId, content);
    } else {
      await client.updateObjectContent(config.scopeName, info.registry, info.stage, info.objectId, content);
    }
    file.content = content;
    file.state = getFileState("LOADED");
  }
  async delete(repository, entry) {
    if ("children" in entry) {
      throw new Error("Cannot delete Atlas registry or stage folders");
    }
    const client = this.getClient(repository);
    const config = this.getConfig(repository);
    const info = this.getFileInfo(repository, entry);
    if (!info) throw new Error(`No Atlas metadata for file: ${entry.path}`);
    if (info.readOnly) throw new Error(`File is read-only (from parent scope): ${entry.path}`);
    if (info.isSchema) {
      await client.deleteSchema(config.scopeName, info.stage, info.objectId);
    } else {
      await client.deleteObject(config.scopeName, info.registry, info.stage, info.objectId);
    }
    const parent = entry.parent;
    if (parent) {
      const index = parent.children.indexOf(entry);
      if (index >= 0) parent.children.splice(index, 1);
    }
    this.fileInfoMap.get(repository.uri)?.delete(entry.path);
  }
  async createFolder(repository, parent, name) {
    throw new Error("Cannot create folders in Model Atlas (registries/stages are managed by the server)");
  }
  async createFile(repository, parent, name, content = "") {
    const client = this.getClient(repository);
    const config = this.getConfig(repository);
    const factory = StorageFactory.eINSTANCE;
    const infoMap = this.fileInfoMap.get(repository.uri);
    const pathParts = parent.path.split("/").filter(Boolean);
    if (pathParts.length < 2) {
      throw new Error("Files can only be created inside stage folders (e.g. /schema/draft/)");
    }
    const registryName = pathParts[0];
    const stage = pathParts[1];
    const isSchema = registryName === "schema";
    const filePath = `${parent.path}/${name}`;
    let metadataXmi;
    if (isSchema) {
      metadataXmi = await client.uploadSchema(config.scopeName, stage, content, {
        name: name.replace(/\.ecore$/, "")
      });
    } else {
      const objectId = name.replace(/\.xmi$/, "");
      metadataXmi = await client.uploadObject(config.scopeName, registryName, stage, objectId, content, {
        name: objectId
      });
    }
    const metadata = parseMetadataXmi(metadataXmi);
    if (!metadata) throw new Error(`Failed to parse upload response for: ${name}`);
    const file = factory.createFile();
    file.name = name;
    file.path = filePath;
    file.content = content;
    file.mimeType = "application/xml";
    file.size = new Blob([content]).size;
    file.state = getFileState("LOADED");
    file.hash = metadata.contentHash || "";
    file.parent = parent;
    parent.children.push(file);
    infoMap.set(filePath, {
      registry: registryName,
      stage,
      objectId: metadata.objectId,
      metadata,
      readOnly: false,
      isSchema
    });
    return file;
  }
  async sync(repository) {
    try {
      repository.state = RepositoryState.SYNCING;
      const client = this.getClient(repository);
      const config = this.getConfig(repository);
      const scopeXmi = await client.getScope(config.scopeName);
      if (scopeXmi) {
        const scope = parseScopeXmi(scopeXmi);
        if (scope) {
          await this.buildTree(repository, client, config, scope);
        }
      }
      repository.state = RepositoryState.CONNECTED;
      return { success: true, created: [], updated: [], deleted: [], errors: [] };
    } catch (error) {
      repository.state = RepositoryState.ERROR;
      repository.errorMessage = error instanceof Error ? error.message : "Sync failed";
      return {
        success: false,
        created: [],
        updated: [],
        deleted: [],
        errors: [{ file: null, message: repository.errorMessage || "Unknown error" }]
      };
    }
  }
  async exists(repository) {
    try {
      const baseUrl = repository.atlasBaseUrl;
      const scopeName = repository.scopeName;
      if (!baseUrl || !scopeName) return false;
      const client = new ModelAtlasClient({ baseUrl });
      const scopeXmi = await client.getScope(scopeName);
      return scopeXmi !== null;
    } catch {
      return false;
    }
  }
  // ============================================
  // Atlas-specific methods
  // ============================================
  getClientForRepo(repository) {
    return this.getClient(repository);
  }
  getAtlasFileInfo(repository, file) {
    return this.getFileInfo(repository, file);
  }
  async transitionFile(repository, file, targetStage) {
    const client = this.getClient(repository);
    const config = this.getConfig(repository);
    const info = this.getFileInfo(repository, file);
    if (!info) throw new Error(`No Atlas metadata for file: ${file.path}`);
    let resultXmi;
    if (info.isSchema) {
      resultXmi = await client.transitionSchema(config.scopeName, info.stage, info.objectId, targetStage);
    } else {
      resultXmi = await client.transitionObject(config.scopeName, info.registry, info.stage, info.objectId, targetStage);
    }
    if (!resultXmi) return null;
    return parseMetadataXmi(resultXmi);
  }
  // ============================================
  // Private helpers
  // ============================================
  getClient(repository) {
    const client = this.clients.get(repository.uri);
    if (!client) throw new Error(`Not connected to repository: ${repository.uri}`);
    return client;
  }
  getConfig(repository) {
    const config = this.configs.get(repository.uri);
    if (!config) throw new Error(`No config for repository: ${repository.uri}`);
    return config;
  }
  getFileInfo(repository, file) {
    return this.fileInfoMap.get(repository.uri)?.get(file.path);
  }
}

function decodeJavaSerializedString(hex) {
  if (!/^[0-9A-Fa-f]+$/.test(hex) || hex.length < 16) return null;
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.substr(i * 2, 2), 16);
  }
  if (bytes[0] !== 172 || bytes[1] !== 237 || bytes[4] !== 116) return null;
  const length = bytes[5] << 8 | bytes[6];
  const value = new TextDecoder().decode(bytes.subarray(7, 7 + length));
  return value || null;
}
function safeAtob(encoded) {
  if (!encoded) return encoded;
  try {
    const b64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
    const decoded = atob(b64);
    if (/^[\x20-\x7E]+$/.test(decoded) && decoded.includes(":")) return decoded;
    return encoded;
  } catch {
    return encoded;
  }
}
function schemaNsUri(metadata, objectId) {
  const raw = metadata?.properties?.find((p) => p.key === "nsUri")?.value;
  if (typeof raw === "string" && raw) {
    const decoded = decodeJavaSerializedString(raw);
    if (decoded) return decoded;
    if (raw.includes(":")) return raw;
  }
  return safeAtob(objectId ?? metadata?.objectId ?? "");
}

async function listingOf(p) {
  const map = /* @__PURE__ */ new Map();
  const xmi = p.registryName ? await p.client.listObjects(p.scopeName, p.registryName, p.stage) : await p.client.listSchemas(p.scopeName, p.stage);
  for (const meta of parseMetadataListXmi(xmi)) {
    const nsURI = schemaNsUri(meta, meta.objectId);
    if (nsURI) map.set(nsURI, meta.objectId);
  }
  return map;
}
async function schemaFrom(p, nsURI, listings) {
  let listing = listings.get(p);
  if (!listing) {
    listing = await listingOf(p);
    listings.set(p, listing);
  }
  const objectId = listing.get(nsURI);
  if (!objectId) return null;
  if (p.registryName) {
    return p.client.getObjectContent(p.scopeName, p.registryName, p.stage, objectId);
  }
  const byNsUri = await p.client.getSchemaContent(p.scopeName, p.stage, nsURI);
  if (byNsUri && byNsUri.trim()) return byNsUri;
  if (objectId === nsURI) return null;
  return p.client.getSchemaContent(p.scopeName, p.stage, objectId);
}
async function fetchSchemas(nsUris, providers, report, known) {
  const found = /* @__PURE__ */ new Map();
  const listings = /* @__PURE__ */ new Map();
  for (const nsURI of nsUris) {
    for (const p of providers) {
      try {
        const content = await schemaFrom(p, nsURI, listings);
        if (content && content.trim()) {
          found.set(nsURI, content);
          break;
        }
      } catch (e) {
        report?.push(`${describeProvider(p)}: ${e?.message || e}`);
      }
    }
  }
  for (const [p, listing] of listings) {
    report?.push(`${describeProvider(p)}: ${listing.size} Schema(s)`);
    for (const nsURI of listing.keys()) known?.add(nsURI);
  }
  return found;
}
function describeProvider(p) {
  return `${p.scopeName}/${p.registryName ?? "(shortcut)"}/${p.stage}`;
}
function providersForScope(client, scopeName, stages, preferred, registryName) {
  const ordered = preferred && (stages.length === 0 || stages.includes(preferred)) ? [preferred, ...stages.filter((s) => s !== preferred)] : [...stages];
  return ordered.map((stage) => ({ client, scopeName, stage, registryName }));
}
const MAX_SCOPE_DEPTH = 10;
async function providersForScopeChain(client, scopeName, preferredStage) {
  const providers = [];
  const seen = /* @__PURE__ */ new Set();
  let current = scopeName;
  for (let depth = 0; current && depth < MAX_SCOPE_DEPTH; depth++) {
    if (seen.has(current)) break;
    seen.add(current);
    let schemaRegistry;
    let stages = [];
    let parentScope;
    try {
      const scopeXmi = await client.getScope(current);
      const scope = scopeXmi ? parseScopeXmi(scopeXmi) : null;
      parentScope = scope?.parentScope || void 0;
      const registries = scope?.registries ?? [];
      schemaRegistry = registries.find((r) => r?.type === "SCHEMA")?.name;
      const own = registries.filter((r) => !schemaRegistry || r.name === schemaRegistry);
      stages = [
        ...new Set(
          own.flatMap((r) => (r.stages ?? []).map((st) => st.name).filter(Boolean))
        )
      ];
    } catch {
    }
    if (stages.length === 0 && preferredStage) stages = [preferredStage];
    providers.push(...providersForScope(client, current, stages, preferredStage, schemaRegistry));
    if (schemaRegistry && schemaRegistry !== "schema") {
      providers.push(...providersForScope(client, current, stages, preferredStage));
    }
    current = parentScope;
  }
  return providers;
}
function createAtlasURIConverter(providers, fallback) {
  return {
    normalize(uri) {
      return fallback?.normalize(uri) ?? uri;
    },
    async createInputStream(uri) {
      const nsURI = uri.toString();
      const found = await fetchSchemas([nsURI], providers);
      const content = found.get(nsURI);
      if (content !== void 0) {
        return new ReadableStream({
          start(controller) {
            controller.enqueue(new TextEncoder().encode(content));
            controller.close();
          }
        });
      }
      if (fallback) return fallback.createInputStream(uri);
      throw new Error(`Schema not found: ${nsURI}`);
    },
    async exists(uri) {
      const nsURI = uri.toString();
      const found = await fetchSchemas([nsURI], providers);
      if (found.has(nsURI)) return true;
      return fallback?.exists(uri) ?? false;
    },
    async createOutputStream(_uri) {
      throw new Error("Atlas URIConverter is read-only");
    },
    async delete(_uri) {
      throw new Error("Atlas URIConverter is read-only");
    },
    getURIMap() {
      return fallback?.getURIMap() ?? /* @__PURE__ */ new Map();
    }
  };
}

let adapter = null;
async function activate(context) {
  context.log.info("Activating Model Atlas Storage adapter...");
  const canonicalRegistry = context.services.get("gene.package.registry");
  if (canonicalRegistry) {
    setCanonicalPackageRegistry(canonicalRegistry);
  }
  EPackageRegistry.INSTANCE.set(ManagementPackage.eNS_URI, ManagementPackage.eINSTANCE);
  EPackageRegistry.INSTANCE.set(WorkflowApiPackage.eNS_URI, WorkflowApiPackage.eINSTANCE);
  EPackageRegistry.INSTANCE.set(RestPackage.eNS_URI, RestPackage.eINSTANCE);
  if (canonicalRegistry && canonicalRegistry !== EPackageRegistry.INSTANCE) {
    canonicalRegistry.set(ManagementPackage.eNS_URI, ManagementPackage.eINSTANCE);
    canonicalRegistry.set(WorkflowApiPackage.eNS_URI, WorkflowApiPackage.eINSTANCE);
    canonicalRegistry.set(RestPackage.eNS_URI, RestPackage.eINSTANCE);
  }
  const registry = context.services.getRequired("storage.registry");
  adapter = new ModelAtlasAdapter();
  registry.register(adapter);
  context.services.register("storage.adapter.model-atlas", adapter);
  context.log.info("Model Atlas adapter registered with EMFTs packages");
}
async function deactivate(context) {
  context.log.info("Deactivating Model Atlas Storage adapter...");
  if (adapter) {
    const registry = context.services.get("storage.registry");
    if (registry) registry.unregister(adapter.type);
    context.services.unregister("storage.adapter.model-atlas");
    adapter = null;
  }
  EPackageRegistry.INSTANCE.delete(ManagementPackage.eNS_URI);
  EPackageRegistry.INSTANCE.delete(WorkflowApiPackage.eNS_URI);
  EPackageRegistry.INSTANCE.delete(RestPackage.eNS_URI);
}

export { ATLAS_MEDIA_TYPES, ManagementFactory, ManagementPackage, ModelAtlasAdapter, ModelAtlasClient, ObjectStatus, RestFactory, RestPackage, WorkflowApiFactory, WorkflowApiPackage, activate, authFromToken, authorizationHeader, clearAllCredentials, clearCredential, createAtlasURIConverter, deactivate, describeProvider, fetchSchemas, getCredential, parseMetadataListXmi, parseMetadataXmi, parseScopeListXmi, parseScopeXmi, parseXMI, providersForScope, providersForScopeChain, resolveAuthorization, safeAtob, schemaNsUri, serializeTransitionXmi, setCredential, setCredentialPrompt };
//# sourceMappingURL=index.js.map
