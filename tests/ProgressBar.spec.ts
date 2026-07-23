import{test, expect} from '@playwright/test';

test('Progerss Bar', async({page})=>{

await page.goto('https://demoqa.com/progress-bar');

await page.locator('#startStopButton') .click();

while(true){

     const value= await page.locator("[role='progressbar']").textContent();

     if(value === '58%'){

        await page.locator('#startStopButton') .click();

        break
     }
}
await page. waitForTimeout(3000);

})