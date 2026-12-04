class CartPage {

    addProductToCart(productName) {
        cy.contains('.inventory_item', productName)
            .find('button')
            .should('contain.text', 'Add to cart')
            .click();
    }

    clickShoppingCart() {
        cy.get('.shopping_cart_link').click();
    }

}

export default CartPage;