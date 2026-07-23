import{test, expect, request} from '@playwright/test';

test('GET Api Testing', async({request})=>{

const response = await request.get('https://fakestoreapi.com/products');

expect(response.status()).toBe(200);

const data=await response.json();

console.log(data);




})