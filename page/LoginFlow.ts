import { Locator, Page } from '@playwright/test';
import { testUser } from '../data/user';

export class LoginFlow {
    readonly page: Page
    readonly usernameField: Locator
    readonly passwordField: Locator
    readonly loginBtn: Locator

    constructor(page: Page) {
        this.page = page
        this.usernameField = page.locator('[data-test="username"]')
        this.passwordField = page.locator('[data-test="password"]')
        this.loginBtn = page.locator('[data-test="login-button"]')
    }

    async login(){
        await this.usernameField.fill(testUser.username)
        await this.passwordField.fill(testUser.password)
        await this.loginBtn.click()
    }    

}