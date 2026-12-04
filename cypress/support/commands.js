import { loginUser } from '../actions/loginActions';

Cypress.Commands.add('login', (user) => {
    loginUser(user);
});