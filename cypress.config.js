const { defineConfig } = require("cypress");

module.exports = defineConfig({
  viewportWidth: 1366,
  viewportHeight: 768,
  video: false,
  screenshotOnRunFailure: true,

  e2e: {
    baseUrl: "https://front.serverest.dev",

    setupNodeEvents(on, config) {
      return config;
    },
  },

  env: {
    apiUrl: "https://serverest.dev",
  },
});