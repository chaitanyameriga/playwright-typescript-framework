import { Page , Locator} from "@playwright/test";        

import { BasePage } from "../BasePage/BasePage";

export class OrngLoginPage extends BasePage{

constructor(page: Page) {
        super(page);
    }

username= this.page.getByPlaceholder('Username');

password= this.page.getByPlaceholder('Password');

loginbtn= this.page.getByRole('button',{name:' Login '});

async lgn(username:string, password:string){

    await this.navigate('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await this.fill(this.username, username);

    await this.fill(this.password, password);

    await this.click(this.loginbtn);


}



}