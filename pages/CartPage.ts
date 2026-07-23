import { expect, Page } from "@playwright/test";

export class CartPage{

constructor(private page:Page){}

async addcart(){

    await this.page.getByRole('link',{name:'14.1-inch Laptop', exact: true}).click();

    await this.page.locator('#add-to-cart-button-31').click();

   const notification = this.page.locator('#bar-notification');

await expect(notification).toBeVisible();
await expect(notification).toContainText(
    'The product has been added to your shopping cart'
);

const successMessage = this.page.locator('p.content');

const text = await successMessage.innerText();

console.log("Success Message: " + text);

await expect(successMessage).toContainText(
    "The product has been added to your shopping cart"
);

await this.page.waitForTimeout(3000);

}


}