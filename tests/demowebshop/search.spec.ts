import{test, expect} from '@playwright/test';

import { Homepage } from '../../pages/HomePage';

import { searchPage } from '../../pages/SearchPage';

import { testdata } from '../../testdata/testData';

test('Search Product', async({page})=>{

const home= new Homepage(page);

const search= new searchPage(page);

await home.openWebsite();

 await search.search(

    testdata.searchProduct
 )




})