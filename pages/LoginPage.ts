import { Page } from "@playwright/test";

export class LoginPage{

    constructor(private page:Page){}

    async login(email:string, password:string){

await this.page.getByRole('link', {name:'Log in'}).click();

await this.page.locator('#Email').fill(email);

await this.page.locator('#Password').fill(password);

await this.page.locator('[value="Log in"]').click();


    }

     async logout(){

        await this.page.getByRole('link',{name:'Log out'}).click();
}}