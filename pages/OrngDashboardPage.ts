import { expect, Page } from "@playwright/test";

import { BasePage } from "../BasePage/BasePage";


export class OrngDashboardPage extends BasePage{

    constructor(page:Page){

        super(page);
    }

    DashboardingHeading= this.page.getByRole('heading', {name:'Dashboard'});

    async VerifyDashboard(){

        await expect(this.DashboardingHeading).toBeVisible();

          await this.WaitForElement(this.DashboardingHeading);

        await this.VerifyTitle("OrangeHRM");

        await this.VerifyURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");

    }
}