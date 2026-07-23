import{test,expect} from '@playwright/test';

test('Date Picker', async({page})=>{

await page.goto('https://demoqa.com/date-picker');

await page.locator('#datePickerMonthYearInput'). click();

await page.locator('.react-datepicker__year-select').selectOption('2026');

await page.locator('.react-datepicker__month-select').selectOption({label:'May'});

await page.getByText('25',{exact:true}).click();

await expect(page.locator('#datePickerMonthYearInput')).toHaveValue('05/25/2026');

 await page.waitForTimeout(300);




})