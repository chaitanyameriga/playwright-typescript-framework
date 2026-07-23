import{test} from '../Fixtures/fixture';

test('login test', async({ornglogin,orngdashboard})=>{

await ornglogin.lgn('Admin', 'admin123');

await orngdashboard.VerifyDashboard();

await orngdashboard.Screenshot('Dashboard');




})