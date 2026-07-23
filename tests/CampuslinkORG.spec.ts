import { test, expect } from '@playwright/test';

test('Campuslink', async ({ page }) => {

    test.setTimeout(60000); // 60 seconds

  await page.goto('https://admin.campuslink.pro/login');


  await page.locator('input[type="email"]').fill("admin@admin.com");

  await page.locator('input[type="password"]').fill("p!.s8:reWh~9),DP-*%>^X");

  await page.locator('button[type="submit"]').click();

  await page.getByText('Organization').nth(0).click();

  await page.getByPlaceholder('Enter Your Organization Name').type("Global High School");

  await page.getByPlaceholder('Enter Registration Number').type("ORG002");

  await page.getByPlaceholder('since').fill("2026-06-08");

    await page.getByText('+ ADD').click();

    await page.getByText('OK').click();

    //reusable for edit

    async function clickEdit(orgName: string) {
  await page
    .locator('tr')
    .filter({ hasText: orgName })
    .locator('a[title="Edit"]')
    .click();
}

await clickEdit('Global High School');

//edit any one of the three fields

async function editOrganization(
  orgName: string,
  newName: string,
  newRegNo: string,
  newSince: string
) {
  await clickEdit(orgName);

  await page.getByPlaceholder('Enter Your Organization Name')
    .fill(newName);

  await page.getByPlaceholder('Enter Registration Number')
    .fill(newRegNo);

  await page.getByPlaceholder('since')
    .fill(newSince);

  await page.getByText('UPDATE').click();

  await expect(
    page.getByText('Organization updated successfully.')
  ).toBeVisible();
      await page.getByText('OK').click();


}

await editOrganization(
  'Global High School',
  'Global High School',
  'ORG001',
  '2026-06-09'
);


  await page.waitForTimeout(3000);




})