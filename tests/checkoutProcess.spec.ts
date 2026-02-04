import { test, expect } from '@playwright/test';
import { UserCredentials, testUser } from '../data/user';
import { LoginFlow } from '../page/LoginFlow';
import { CheckoutFlow } from '../page/Checkout';

test.beforeEach('Login into Swag Labs', async ({page}) => {
    const loginFlow = new LoginFlow(page)

    await page.goto('https://www.saucedemo.com/')
    await loginFlow.login()
})

test('Item purchase', async ({page}) => {
    const checkoutFlow = new CheckoutFlow(page)

    await checkoutFlow.addItemToCart()
    await checkoutFlow.checkoutPurchase()
    await expect(checkoutFlow.successMsg).toHaveText('Thank you for your order!')
})

