/// <reference types="cypress" />

// Custom command to login with email
Cypress.Commands.add('loginWithEmail', (email: string) => {
  cy.get('input[placeholder="Your email address"]').type(email);
  cy.contains('button', 'Continue').click({ force: true });
});

// Custom command to complete login with email and password
Cypress.Commands.add('login', (email: string, password: string) => {
  cy.get('input[placeholder="Your email address"]').type(email);
  cy.contains('button', 'Continue').click({ force: true });
  cy.get('input[type="password"]', { timeout: 10000 }).type(password);
  cy.get('input[type="password"]').parent().parent().find('button[type="submit"]').click();
});

declare global {
  namespace Cypress {
    interface Chainable {
      loginWithEmail(email: string): Chainable<void>;
      login(email: string, password: string): Chainable<void>;
    }
  }
}
