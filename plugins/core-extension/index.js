class EnhancedCoreService {
  coreService;
  constructor(coreService) {
    this.coreService = coreService;
  }
  /**
   * Original getMessage mit Prefix
   */
  getEnhancedMessage() {
    return `[Enhanced] ${this.coreService.getMessage()}`;
  }
  /**
   * Neue Funktionalität
   */
  getTimestamp() {
    return (/* @__PURE__ */ new Date()).toISOString();
  }
  /**
   * Kombinierte Ausgabe
   */
  getFullStatus() {
    return {
      message: this.getEnhancedMessage(),
      timestamp: this.getTimestamp(),
      initialized: this.coreService.initialized
    };
  }
}
let enhancedService = null;
async function activate(context) {
  context.log.info("Activating Core Extension...");
  const coreService = context.services.getRequired("core.service");
  enhancedService = new EnhancedCoreService(coreService);
  context.services.register("core.enhanced", enhancedService);
  context.log.info("Core Extension activated");
  context.log.info(`Status: ${JSON.stringify(enhancedService.getFullStatus())}`);
}
async function deactivate(context) {
  context.log.info("Deactivating Core Extension...");
  context.services.unregister("core.enhanced");
  enhancedService = null;
  context.log.info("Core Extension deactivated");
}

export { EnhancedCoreService, activate, deactivate };
//# sourceMappingURL=index.js.map
