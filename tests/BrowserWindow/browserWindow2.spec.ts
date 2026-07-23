import { test, expect } from '@playwright/test';
import { BrowserWindowPage } from '../../pages/BrowserWindowPage2';
test('Handle Multiple Browser Windows', async ({ page, context }) => {

    // Create Page Object
    const browserWindow = new BrowserWindowPage(page, context);

    // Open Application
    await browserWindow.open();

    // Open New Tab
    const tab = await browserWindow.OpenNewTab();

    // Open New Window
    const window = await browserWindow.NewWindow();

    // Print All URLs
    await browserWindow.printAllUrls();

    // Verify New Tab Heading
    await expect(tab.locator('#sampleHeading'))
        .toHaveText('This is a sample page');

    console.log(
        "New Tab Heading:",
        await tab.locator('#sampleHeading').textContent()
    );

    // Verify New Window Heading
    await expect(window.locator('#sampleHeading'))
        .toHaveText('This is a sample page');

    console.log(
        "New Window Heading:",
        await window.locator('#sampleHeading').textContent()
    );

    // Close Child Pages
    await browserWindow.closeChild(tab);

    await browserWindow.closeChild(window);

    // Switch Back to Parent Page
    await browserWindow.switchParent();

    // Verify Parent Page
    await expect(page.locator('#tabButton')).toBeVisible();

    console.log("Returned to Parent Page Successfully");

});