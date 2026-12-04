
import ProductsPage from '../pages/ProductsPage';

const productsPage = new ProductsPage();

export const selectProduct = (product) => {

    productsPage.verifyInventoryPageIsDisplayed();

    productsPage.verifyProductIsDisplayed(product.name);

};
