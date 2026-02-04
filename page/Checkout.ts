import { Locator, Page } from '@playwright/test';
import { testUser } from '../data/user';

export class CheckoutFlow {
    readonly inventoryItem: Locator
    readonly addCartBtn: Locator
    readonly shoppingCartBtn: Locator
    readonly checkoutBtn: Locator
    readonly firstNameField: Locator
    readonly lastNameField: Locator
    readonly zipField: Locator
    readonly continueBtn: Locator
    readonly finishBtn: Locator
    readonly successMsg: Locator

    constructor(page: Page) {
        this.inventoryItem = page.locator('[data-test = "inventory-item-name"]', {hasText: 'Sauce Labs Fleece Jacket'})
        this.addCartBtn = page.locator('[data-test = "add-to-cart"]')
        this.shoppingCartBtn = page.locator('[data-test = "shopping-cart-link"]')
        this.checkoutBtn = page.locator('[data-test = "checkout"]')
        this.firstNameField = page.locator('[data-test = "firstName"]')
        this.lastNameField = page.locator('[data-test = "lastName"]')
        this.zipField = page.locator('[data-test = "postalCode"]')
        this.continueBtn = page.locator('[data-test = "continue"]')
        this.finishBtn = page.locator('[data-test = "finish"]')
        this.successMsg = page.locator('[data-test="complete-header"]')
    }

    async addItemToCart(){
        await this.inventoryItem.click()
        await this.addCartBtn.click()
        await this.shoppingCartBtn.click()
        await this.checkoutBtn.click()
    }

    async checkoutPurchase(){
        await this.firstNameField.fill(testUser.firstName)
        await this.lastNameField.fill(testUser.lastName)
        await this.zipField.fill(testUser.postalCode)
        await this.continueBtn.click()
        await this.finishBtn.click()
    }
}