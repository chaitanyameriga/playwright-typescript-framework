import{test, expect} from '@playwright/test';

import{LoginPage} from '../pages/loginpage';
import { OrganizationPage } from '../pages/OrganizationPage';
import { AcademicSessionPage } from '../pages/AcademicSessionPage';


test('Login Test', async({page})=>{

    const loginpage = new LoginPage(page);
    const organizationPage = new OrganizationPage(page);
    const academicPage = new AcademicSessionPage(page);


    await page.goto('https://admin.campuslink.pro/login')

    await loginpage. login("admin@admin.com", "p!.s8:reWh~9),DP-*%>^X");


await organizationPage.openOrganization();

await organizationPage.addOrganization(
    'Global High School',
    'ORG002',
    '2026-06-08'
);

await organizationPage.editOrganization(
    'Global High School',
    'Global High School',
    'ORG001',
    '2026-06-09'
);

    await academicPage.openAcademicSession();

    const sessions = [
        {
            org: 'Global High School',
            name: 'Academic Year 2026-2027',
            start: '2026-06-08',
            end: '2027-05-31'
        },
        {
            org: 'Global High School',
            name: 'Academic Year 2027-2028',
            start: '2027-06-01',
            end: '2028-05-31'
        }
    ];

    for (const session of sessions) {

        await academicPage.addSession(
            session.org,
            session.name,
            session.start,
            session.end
        );
    }
});