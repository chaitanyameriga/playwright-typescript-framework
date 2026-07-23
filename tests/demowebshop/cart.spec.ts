import {test, expect } from "@playwright/test";

import { Homepage } from "../../pages/HomePage";


 import { CartPage } from "../../pages/CartPage";

 test('Add to Cart', async({page})=>{

    const home= new Homepage(page);

    const addcart= new CartPage(page);

    await home. openWebsite();

    await addcart.addcart()
 })