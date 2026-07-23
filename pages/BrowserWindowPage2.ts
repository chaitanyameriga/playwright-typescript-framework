import { Page, BrowserContext,expect } from "@playwright/test";

export class BrowserWindowPage{

    constructor(
        private page:Page,
        private context: BrowserContext

    ){}

      // Open Application

      async open(){

        await this.page.goto('https://demoqa.com/browser-windows');

      }
 // Open New Tab
      async OpenNewTab(){

        const newPagePromise= this.context.waitForEvent('page');

        await this.page.locator('#tabButton').click();

        const newPage= await newPagePromise;

        await newPage.waitForLoadState();

        return newPage;

    
      }

       // Open New Window

       async NewWindow(){

        const newWindowPromise=  this.context.waitForEvent('page');

        await this.page.locator('#windowButton').click();

        const newWindow= await newWindowPromise;

        await newWindow.waitForLoadState();

        return newWindow;   
       }

         // Print All URLs

             async printAllUrls() {

         console.log("Total Urls:", this.context.pages().length);

         for( const p of this.context.pages()){
            console.log(await p.url());
         }
        }

        // Close Child Page
    async closeChild(childPage: Page) {

        await childPage.close();

    }

    // Switch Parent
    async switchParent() {

        await this.page.bringToFront();
    }
}