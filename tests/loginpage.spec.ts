import {test , expect}  from "@playwright/test";
import { LoginPage } from "../src/pages/LoginPage";
import { HomePage } from "../src/pages/HomePage";

let loginpage : LoginPage;
let homepage : HomePage;


test.beforeEach(async({page})=>{

    loginpage = new LoginPage(page);
    await loginpage.goToLoginPage();
    homepage = new HomePage(page);

});

test('login page test',async ({})=>{

    const pageTitle = await loginpage.getLoginPagetitle();
     console.log('logion page title',pageTitle);
      expect(pageTitle).toBe('Account Login');
     

});


test('forgot pwd link exist test' ,async ({})=>{
 
       await loginpage.goToLoginPage();
 
    expect( await loginpage.isForgotLinkExist()).toBeTruthy();


});

test('user is able to login to app test', async ({})=>{
    
    await loginpage.doLogin('pwtestbatch@open.com' , 'pw123');
    expect.soft(await homepage.isLogoutLinkExist()).toBeTruthy(); 
    expect.soft(await homepage.getHomePagetitle()).toBe('My Account');
     
} );




