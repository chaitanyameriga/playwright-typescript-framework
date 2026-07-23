import{test, expect} from '@playwright/test'
test('Test Automation Pravtice', async({page})=>{

    await page.goto('https://demoqa.com/text-box')

    const title= await page.title();

    console .log(title);
    
// Title assertion: -

    await expect.soft(page).toHaveTitle('demosite')

    await page.getByPlaceholder('Full Name').fill('Chaitanya');

//Enter Name Assertion
    await expect(page.getByPlaceholder('Full Name')).toHaveValue('Chaitanya');

    await page.getByPlaceholder('name@example.com').fill('test123@gmail.com');

    //Email Assertion
    await expect(page.getByPlaceholder('name@example.com')). toHaveValue('test123@gmail.com');

    await page.getByPlaceholder('Current Address').fill('Test Address');

    //Address Assertion

    await expect(page.getByPlaceholder('Current Address')).toHaveValue('Test Address');

    await page.locator('#permanentAddress').fill('address');

    //Address Assertion

    await expect.soft(page.locator('#permanentAddress')).toHaveValue('address');

    await page.mouse.wheel(0, 200);

    await page. getByRole('button',{name:'Submit'}).click();

    await expect.soft(page.getByRole('button', {name:'Submit'})).toBeVisible();

    await page.getByText('Check Box').click();
await expect(
    page.getByRole('heading', { name: 'Check Box' })
).toBeVisible();

await page.locator("span[role='checkbox']").check();


await expect(page.locator("span[role='checkbox']")).toBeChecked();

await page.getByText('Radio Button').click();

await expect(page.getByRole('heading',{name:'Radio Button'})).toBeVisible();

await page.locator('#yesRadio').check();

await expect(page.locator('#yesRadio')).toBeChecked();

 const mesg = await page.locator('.mt-3').textContent();

console.log(mesg);

await page.getByRole('link',{name:'Web Tables'}).click();

await expect(page.getByRole('link', {name:'Web Tables'})).toBeVisible();

await expect(page).toHaveURL(/webtables/);

await page.locator('#addNewRecordButton').click();

await expect(page.locator('#addNewRecordButton')).toBeEnabled();

const add=await page.locator('#addNewRecordButton').textContent();
 console.log(add);

 const reg=await page.locator('#registration-form-modal').textContent();

console.log(reg);

await page.getByPlaceholder('First Name').fill('Chaitanya');

await page.getByPlaceholder('Last Name').fill('Krishna');

await page.getByPlaceholder('name@example.com').fill('test321@gmail.com');

await page.getByPlaceholder('Age').fill('26');


await page.getByPlaceholder('Salary').fill('56000');


await page.getByPlaceholder('Department').fill('EEE');

await page.locator('#submit').click();

await page.getByText('Buttons').click();

await page.getByRole('button', {name:'Double Click Me'}).dblclick();

await expect(page.locator('#doubleClickBtn')).toHaveText('Double Click Me');

await page.getByRole('button', {name:'Right Click Me'}).click({button:'right'});

await page.getByRole('button', {name:'Click Me'}).last().click();

await page.getByRole('link', {name:'Upload and Download'}).click();

await page.locator('#uploadFile').setInputFiles('C:/Users/chaitanya.meriga/Downloads/dummy_upload_file.txt');

const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('#downloadButton').click()
]);

const filename= await download.suggestedFilename();

console.log(filename);

await download.saveAs(`Downloads/${filename}`);    
await page.waitForTimeout(2000);


})

