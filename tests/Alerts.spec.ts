import {test,expect} from '@playwright/test';

test('Alerts', async({page})=>{

await page.goto('https://demoqa.com/alerts');

//Click Button to see alert

page.on('dialog', async dialog =>{

console.log(dialog.message());

await dialog.accept();

})

// await page.locator('#alertButton').click()

// await expect(page.locator('#alertButton')).toContainText('Click me');    

await page. locator('#timerAlertButton').click();

await expect(page.locator('#timerAlertButton')).toContainText('Click me');


await page.waitForTimeout(3000);






})
