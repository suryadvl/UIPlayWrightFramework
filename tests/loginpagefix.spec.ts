import {test , expect}  from '../src/fixtures/pagefixtures';
import { LoginPage } from '../src/pages/LoginPage';
import { CsvHelper } from '../src/utils/CsvHelper';
import { HomePage } from '../src/pages/HomePage';



test.beforeEach(async({loginPage,homePage})=>{
   
    await loginPage.goToLoginPage();
    
});

test('login page test',async ({loginPage})=>{
    const pageTitle = await loginPage.getLoginPagetitle();
     console.log('logion page title',pageTitle);
      expect(pageTitle).toBe('Account Login');
     

});


test('forgot pwd link exist test' ,async ({loginPage})=>{
 
       await loginPage.goToLoginPage();
 
    expect( await loginPage.isForgotLinkExist()).toBeTruthy();


});

test('user is able to login to app test', async ({loginPage,homePage})=>{
    
    await loginPage.doLogin(process.env.QAUSERNAME! , process.env.QAPASSWORD!);
    expect.soft(await homePage.isLogoutLinkExist()).toBeTruthy(); 
    expect.soft(await homePage.getHomePagetitle()).toBe('My Account');
     
} );


// Data Driver 1 - sequence mode --1 test is running with test data one ny one
// in report also showing 1 test case but in later if any scernario fails , rest wont execeute.

test('login to app using wrong crudentials with data driven approach' , async ({loginPage,testData})=>{

    for(let row of testData){
    
        await loginPage.doLogin(row.username,row.password);
        expect(await loginPage.isInvalidErrorMessageDisplayedt()).toBeTruthy();
         
    }
   

})

// Data driver approach - 2  with out fixtures.
{

 let testData = CsvHelper.readCsv('src/data/loginData.csv');

 for(let row of testData){

   test(`invalid login test with - ${row.username}-${row.password}` , async ({loginPage})=>{

     await loginPage.doLogin(row.username,row.password);
     expect(await loginPage.isInvalidErrorMessageDisplayedt()).toBeTruthy();
     
   });
    
    
 }}

