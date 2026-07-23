import{test, expect} from '@playwright/test';

import { Homepage } from '../../pages/HomePage';

import { LoginPage } from '../../pages/loginpage';

import { Registration } from '../../pages/RegisterPage';

import { searchPage } from '../../pages/SearchPage';

import { CartPage } from '../../pages/CartPage';

import { testdata } from '../../testdata/testData';

test("Complete E-Commerce Flow", async({page})=>{

    test.setTimeout(60000);

const home= new Homepage(page);

const login= new LoginPage(page);

const register= new Registration(page);

const search= new searchPage(page);

const addcart= new CartPage(page);

await home.openWebsite();

await register.register(

    testdata.firstName,

        testdata.lastName,

        testdata.email,

        testdata.password

 );

 await login.login(

    testdata.email,

testdata.password

);
await search.search(

    testdata.searchProduct
 );

 await home. openWebsite();

    await addcart.addcart();

   // await page.waitForTimeout(3000);

await login.logout();


});