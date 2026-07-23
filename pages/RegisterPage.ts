import{Page, expect} from '@playwright/test';

export class Registration{

constructor(private page: Page){}

async register(firstName:string, lastName:string,
     email:string,password:string){

    await this.page.getByRole('link', {name:'Register'}).click();


    const gender= this.page.locator('#gender-male');

    await gender.check();

    await expect(gender).toBeChecked();

    await this.page.locator('#FirstName').fill(firstName);

    await this.page.locator('#LastName').fill(lastName);

    await this.page.locator('#Email').fill(email);

    await this.page.locator('#Password').fill('password');

    await this.page.locator('#ConfirmPassword').fill('password');

    await this.page.locator('#register-button').click();

}

}