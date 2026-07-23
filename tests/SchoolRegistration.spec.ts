import { test, expect } from '@playwright/test';

test('Campuslink', async ({ page }) => {

    test.setTimeout(60000); // 60 seconds

  await page.goto('https://admin.campuslink.pro/login');


  await page.locator('input[type="email"]').fill("admin@admin.com");

  await page.locator('input[type="password"]').fill("p!.s8:reWh~9),DP-*%>^X");

  await page.locator('button[type="submit"]').click();

  await page.getByText('School Registration').click();

    await page.getByText('Add School').click();


  await page.locator('.css-13cymwt-control').nth(0).click();

await page.getByText('Global High School', { exact: true }).click();

// async function selectOrganization(orgName: string) {
//   await page.locator('.css-13cymwt-control').click();

//   await page.getByRole('option', {
//     name: orgName
//   }).click();
// }

// await selectOrganization('Global High School');
  
await page.getByPlaceholder('Enter School Name')
    .fill("School_Name");

  await page.getByPlaceholder('Please Enter U-DISE Number')
    .fill("");

  await page.getByPlaceholder('Please Enter Student Initial')
    .fill("");

      await page.getByPlaceholder('Please Enter Empolyee Initial')
    .fill("");

    await page.locator("//span[@class='custom-switch-indicator']").nth(0).click();

    await page.getByPlaceholder('Enter Address')
    .fill("");

     await page.locator('.css-13cymwt-control').nth(1).click();

await page.getByText('Andhra Pradesh', { exact: true }).click();

await page.locator('.css-13cymwt-control').nth(2).click();

await page.getByText('Guntur', { exact: true }).click();

  await page.getByPlaceholder('Enter Pincode')
    .fill("");

     await page.locator('.css-13cymwt-control').nth(2).click();

 await page.getByPlaceholder('Enter Contact Person')
    .fill("");

     await page.getByPlaceholder('Enter Contact Number')
    .fill("");

     await page.getByPlaceholder('Enter Contact Email')
    .fill("");


//  Module Access: -


     async function enableModules(modules: string[]) {
  for (const moduleName of modules) {
    await page.locator('li')
      .filter({ hasText: moduleName })
      .locator('.custom-switch-indicator')
      .click();
  }
}

await enableModules([
  'Administration',
  'Admission',
  'Attendance',
  'Employee Portal',
  'Examination',
  'Fees',
  'Hostel'
]);




  
  await page.getByText('Save').click();

  await page.locator("//button[@class='swal2-confirm swal2-styled']")
    .click();

  await page.getByText('OK').click();

  // Wait until Add Session button is available again
  await page.waitForLoadState('networkidle');


await page.waitForTimeout(3000);

})