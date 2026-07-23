import{test,expect} from '@playwright/test';
import { lgn } from '../pages/LGN';
import loginData from '../testdata/loginData.json';
import orgdata from '../testdata/organizationData.json';

import{ Organization } from '../pages/org';
import OrgData from '../testdata/organizationData.json';

test('Login test', async({page})=>{

const loginpage = new lgn(page);

const organizationpage= new Organization(page)

await page.goto('https://admin.campuslink.pro/login', {

    waitUntil: 'domcontentloaded'
})

await loginpage.login(
        loginData.username,
        loginData.password
    );

    for(const org of orgdata){
await organizationpage.orgpage(
    org.orgName,
    org.regNo,
    org.since
)};

await page.waitForTimeout(3000)



})
    
    
