import{test, expect} from '@playwright/test';

import { Homepage } from '../../pages/HomePage';

import{ Registration } from '../../pages/RegisterPage';

import { testdata } from '../../testdata/testData';

 test('Register User', async({page})=>{

const home= new Homepage(page);

const register = new Registration(page);

 await home.openWebsite();

 await register.register(

    testdata.firstName,

        testdata.lastName,

        testdata.email,

        testdata.password

 )


 })