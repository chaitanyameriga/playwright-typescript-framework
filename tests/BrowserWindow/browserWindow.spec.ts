import{test, expect} from '@playwright/test';

import { BrowserWindowPage } from '../../pages/BrowserWindowPage';

test('Browser Window Test', async({page, context })=>{

    const browserWindow = new BrowserWindowPage(page);

    await browserWindow.open();

        // Wait for new tab
    const newPagePromise = context.waitForEvent('page');

        // Click New Tab button

    await browserWindow.clickNewTab();


  // Switch to new tab

     const child = await newPagePromise;

      // Wait until page loads

     await child.waitForLoadState();

         // Print title
    console.log("Title :", await child.title());

        // Verify heading

await expect(child.locator('#sampleHeading'))
    .toHaveText('This is a sample page');
    
     // Close new tab
    await child.close();

    // Bring parent page to front
    await page.bringToFront();

})