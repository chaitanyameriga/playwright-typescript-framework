import{ Page } from '@playwright/test';

export class Homepage{

    constructor(private page: Page){}

    async openWebsite(){

        await this.page.goto('https://demowebshop.tricentis.com/');

        // await this.page.locator('').setInputFiles([


        // ])

        // const downloadPromise= this.page .waitForEvent('download');

        // await this.page.locator('').click();

        // const download= await downloadPromise;

        // await download.saveAs('');

        // //Verify Download:

        // console.log(await download.suggestedFilename())

        

    }
}