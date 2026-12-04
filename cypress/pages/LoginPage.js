class LoginPage {

    visit() {
        cy.visit('/');
    }

    enterUsername(username) {
        cy.get('[data-test="username"]').type(username);
    }

    enterPassword(password) {
        cy.get('[data-test="password"]').type(password);
    }

    clickLogin() {
        cy.get('[data-test="login-button"]').click();
    }

    verifySuccessfulLogin() {
        cy.url().should('include', '/inventory.html');
    }

}

export default LoginPage;