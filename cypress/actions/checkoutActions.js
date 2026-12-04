import CheckoutPage from '../pages/CheckoutPage';

const checkoutPage = new CheckoutPage();

export const completeCheckout = (delivery) => {

    checkoutPage.clickCheckout();

    checkoutPage.enterFirstName(delivery.firstName);

    checkoutPage.enterLastName(delivery.lastName);

    checkoutPage.enterPostalCode(delivery.postalCode);

    checkoutPage.clickContinue();

};

export const finishOrder = () => {

    checkoutPage.clickFinish();

};