const { ref, computed, watch } = __tsm__.require('vue');

const count = ref(0);
const doubled = computed(() => count.value * 2);
const counter = {
  get value() {
    return count.value;
  },
  get doubled() {
    return doubled.value;
  },
  increment() {
    count.value++;
  },
  decrement() {
    count.value--;
  },
  reset() {
    count.value = 0;
  }
};
async function activate(context) {
  context.log.info("Test Plugin activating...");
  watch(count, (newVal, oldVal) => {
    context.log.info(`Counter changed: ${oldVal} -> ${newVal}`);
  });
  context.services.register("test.counter", counter);
  window.testCounter = counter;
  context.log.info("Test Plugin activated!");
  context.log.info("Try in console: testCounter.increment(), testCounter.value, testCounter.doubled");
}
async function deactivate(context) {
  context.log.info("Test Plugin deactivating...");
  context.services.unregister("test.counter");
  delete window.testCounter;
}

export { activate, counter, deactivate };
//# sourceMappingURL=index.js.map
