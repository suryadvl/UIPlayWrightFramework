import {test , expect}  from "@playwright/test";
import { LoginPage } from "../src/pages/LoginPage";
import { HomePage } from "../src/pages/HomePage";

let loginpage:LoginPage;
let homepage:HomePage;

test.beforeEach(async({page})=>{

   loginpage = new LoginPage(page);
   await loginpage.goToLoginPage();
   await loginpage.doLogin('pwtestbatch@open.com' , 'pw123');
   homepage = new HomePage(page);

});

test('home page title test',async()=>{

    const pageTitle = await homepage.getHomePagetitle();
    console.log('home page title ', pageTitle);
    expect(pageTitle).toBe('My Account');

});


test('logout link exist test' , async()=>{

expect(await homepage.isLogoutLinkExist()).toBeTruthy();

});


test('home page headers exist test', async()=>{

      let allheaders = await homepage.getHomePageheaders();
      console.log('home page headers ' , allheaders);
      expect.soft(allheaders).toHaveLength(4);
      expect.soft(allheaders).toEqual([

        'My Account',
        'My Orders',
        'My Affiliate Account',
        'Newsletter'

      ]);

});