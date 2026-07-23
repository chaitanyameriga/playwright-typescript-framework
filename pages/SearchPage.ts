import { Page } from "@playwright/test";

export class searchPage{

    constructor(private page:Page){}

    async search(searchProduct:string){

        await this.page.locator('#small-searchterms').fill(searchProduct);

        await this.page.locator('[value="Search"]').click();


    }
}