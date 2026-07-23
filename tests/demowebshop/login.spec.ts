import{test, expect} from '@playwright/test';

import { Homepage } from '../../pages/HomePage';

import { LoginPage } from '../../pages/loginpage';

import { testdata } from '../../testdata/testData';

test('Login Page', async({page})=>{

const home= new Homepage(page);

const login= new LoginPage(page);
await home.openWebsite();

await login.login(

    testdata.email,

testdata.password

)



})