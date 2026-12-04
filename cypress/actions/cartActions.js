import CartPage from '../pages/CartPage';

const cartPage = new CartPage();

export const addToCart = (product) => {

    cartPage.addProductToCart(product.name);

};

export const viewCart = () => {

    cartPage.clickShoppingCart();

};