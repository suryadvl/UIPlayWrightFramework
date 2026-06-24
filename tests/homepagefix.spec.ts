import {test , expect}  from '../src/fixtures/pagefixtures';



test.beforeEach(async({loginPage})=>{

   await loginPage.goToLoginPage();
   await loginPage.doLogin('pwtestbatch@open.com' , 'pw123');


});

test('home page title test',async({homePage})=>{

    const pageTitle = await homePage.getHomePagetitle();
    console.log('home page title ', pageTitle);
    expect(pageTitle).toBe('My Account');

});


test('logout link exist test' , async({homePage})=>{

expect(await homePage.isLogoutLinkExist()).toBeTruthy();

});


test('home page headers exist test', async({homePage})=>{

      let allheaders = await homePage.getHomePageheaders();
      console.log('home page headers ' , allheaders);
      expect.soft(allheaders).toHaveLength(4);
      expect.soft(allheaders).toEqual([

        'My Account',
        'My Orders',
        'My Affiliate Account',
        'Newsletter'

      ]);

});