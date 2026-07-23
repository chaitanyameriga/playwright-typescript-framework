import { Locator, Page, expect } from "@playwright/test";

export class BasePage{

protected page:Page;

constructor(page:Page){

    this.page=page;

    console.log("Base Constructor called")
}

  // Navigate to URL
   async navigate(url: string) {
    await this.page.goto(url, {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });
}

//click element

async click(locator:Locator){

    await locator.click();
}

//Enter Text

async fill(locator:Locator, text:string){

    await locator.fill(text);

}

    // Get Text

    async getText(locator:Locator){

        await locator.textContent();
    }


    // Verify Title


    async VerifyTitle(expectedTitle:string){

        await expect(this.page).toHaveTitle(expectedTitle);

    }

     // Verify URL

     async VerifyURL(expectedURL:string){

        await expect(this.page).toHaveURL(expectedURL);

     }

     // Wait for Element

     async WaitForElement(locator:Locator){

        await locator.waitFor();
     }

      // Screenshot


      async Screenshot(name:string){

        await this.page.screenshot(

            {
                path:`screenshots/${name}.png`,

                fullPage:true
            }
        );
      }





}