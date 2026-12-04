class ProductsPage {

    verifyInventoryPageIsDisplayed() {
        cy.get('.inventory_list')
            .should('be.visible');
    }

    verifyProductIsDisplayed(productName) {
        cy.contains('.inventory_item_name', productName)
            .should('be.visible');
    }

}

export default ProductsPage;