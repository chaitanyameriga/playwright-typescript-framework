import { test, expect } from '@playwright/test';

test('Campuslink', async ({ page }) => {

    test.setTimeout(60000); // 60 seconds

  await page.goto('https://admin.campuslink.pro/login');


  await page.locator('input[type="email"]').fill("admin@admin.com");

  await page.locator('input[type="password"]').fill("p!.s8:reWh~9),DP-*%>^X");

  await page.locator('button[type="submit"]').click();

  await page.getByText('Academic Session').click();

async function selectOrganization(orgName: string) {
  await page.locator('.css-13cymwt-control').click();

  await page.locator('[id^="react-select"][id*="option"]')
    .filter({ hasText: orgName })
    .click();
}
async function addSession(
  orgName: string,
  sessionName: string,
  startDate: string,
  endDate: string
) {
  await page.getByText('Add Session').click();

  await selectOrganization(orgName);

  await page.getByPlaceholder('Enter Session name')
    .fill(sessionName);

  await page.locator("//input[@name='start_date']")
    .fill(startDate);

  await page.locator("//input[@name='end_date']")
    .fill(endDate);

  await page.locator("//span[@class='custom-switch-indicator']")
    .click();

  await page.getByText('Save').click();

  await page.locator("//button[@class='swal2-confirm swal2-styled']")
    .click();

  await page.getByText('OK').click();

  // Wait until Add Session button is available again
  await page.waitForLoadState('networkidle');
}

const sessions = [
  {
    org: 'Global High School',
    name: 'Academic Year 2026-2027',
    start: '2026-06-08',
    end: '2027-05-31'
  },
  {
    org: 'Global High School',
    name: 'Academic Year 2027-2028',
    start: '2027-06-01',
    end: '2028-05-31'
  },
  {
    org: 'Global High School',
    name: 'Academic Year 2028-2029',
    start: '2028-06-01',
    end: '2029-05-31'
  }
];

for (const session of sessions) {
  console.log(`Creating Session: ${session.name}`);

  await addSession(
    session.org,
    session.name,
    session.start,
    session.end
  );
}


await page.waitForTimeout(3000);

})
