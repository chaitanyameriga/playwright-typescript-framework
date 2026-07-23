import{test as base} from '@playwright/test';

import { OrngLoginPage } from '../pages/OrgLoginPage';

import { OrngDashboardPage } from '../pages/OrngDashboardPage'; 

type MyFixtures={

ornglogin: OrngLoginPage;
orngdashboard: OrngDashboardPage;

}

export const test= base.extend<MyFixtures>({


ornglogin:async({page},use)=>{

const ornglogin= new OrngLoginPage(page);

await use(ornglogin);

},

orngdashboard:async({page},use)=>{


const orngdashboard= new OrngDashboardPage(page);

await use(orngdashboard);

}


});

export { expect } from '@playwright/test';