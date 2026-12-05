
import CheckoutPage from '../pages/CheckoutPage';

const checkoutPage = new CheckoutPage();

export const startCheckout = () => {
    checkoutPage.clickCheckout();
};

export const enterDeliveryDetails = (delivery) => {
    checkoutPage.enterFirstName(delivery.firstName);
    checkoutPage.enterLastName(delivery.lastName);
    checkoutPage.enterPostalCode(delivery.postalCode);
    checkoutPage.clickContinue();
};

export const completeCheckout = (delivery) => {
    startCheckout();
    enterDeliveryDetails(delivery);
};

export const finishOrder = () => {
    checkoutPage.clickFinish();
};
