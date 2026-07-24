import{test} from '../Fixtures/fixture';

// test('login test', async({ornglogin,orngdashboard})=>{

// await ornglogin.lgn('Admin', 'admin123');

// await orngdashboard.VerifyDashboard();

// await orngdashboard.Screenshot('Dashboard');

test.beforeEach(async ({ ornglogin }) => {

    await ornglogin.lgn('Admin', 'admin123');

});

test('Verify Dashboard', async ({ orngdashboard }) => {

    await orngdashboard.VerifyDashboard();

    await orngdashboard.Screenshot('Dashboard');

});