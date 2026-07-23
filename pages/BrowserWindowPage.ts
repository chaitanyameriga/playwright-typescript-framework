import { Page,expect } from "@playwright/test";

export class BrowserWindowPage {

    constructor(private page:Page){}

    async open(){

        await this.page.goto('https://demoqa.com/browser-windows');
    }

    async clickNewTab(){

        await this.page.locator('#tabButton').click();
    }
}