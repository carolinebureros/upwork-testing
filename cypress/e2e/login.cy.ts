describe('Login Tests', () => {
  const loginEmail = 'caroline.bureros@gmail.com';
  const loginPassword = 'your-password'; // Update with actual password
  const baseUrl = 'https://evo.dev.theysaid.io/';

  beforeEach(() => {
    cy.visit(baseUrl);
  });

  it('should display login page with email input field', () => {
    cy.get('input[placeholder="Your email address"]').should('be.visible');
    cy.contains('button', 'Continue').should('be.visible');
  });

  it('should enter email and proceed to password step', () => {
    // Enter email in the input field
    cy.get('input[placeholder="Your email address"]').type(loginEmail);
    
    // Verify the email was entered correctly
    cy.get('input[placeholder="Your email address"]').should('have.value', loginEmail);
    
    // Click the Continue button
    cy.contains('button', 'Continue').click({ force: true });
    
    // Wait for password input to appear or page to change
    cy.get('input[type="password"]', { timeout: 10000 }).should('be.visible');
  });

  it('should enter password after clicking continue', () => {
    // Enter email
    cy.get('input[placeholder="Your email address"]').type(loginEmail);
    
    // Click continue
    cy.contains('button', 'Continue').click({ force: true });
    
    // Wait for password field to appear
    cy.get('input[type="password"]', { timeout: 10000 }).should('be.visible');
    
    // Enter password
    cy.get('input[type="password"]').type(loginPassword);
    
    // Verify password was entered
    cy.get('input[type="password"]').should('have.value', loginPassword);
  });

  it('should display social login options', () => {
    cy.contains('Continue with Google').should('be.visible');
    cy.contains('Continue with LinkedIn').should('be.visible');
  });

  it('should display sign up link', () => {
    cy.contains("Don't have an account?").should('be.visible');
    cy.contains('a', 'Sign up').should('be.visible');
  });
});
