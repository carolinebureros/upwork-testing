import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'https://evo.dev.theysaid.io/',
    supportFile: 'cypress/support/e2e.ts',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
