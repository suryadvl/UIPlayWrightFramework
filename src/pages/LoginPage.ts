
import {Locator, Page} from "@playwright/test";
import { Basepage } from "./Basepage";


export class LoginPage extends Basepage  {

// private locators : 

private readonly emailId: Locator;
private readonly password:Locator;
private readonly loginBtn:Locator;
private readonly forgotpasswordLink:Locator;
private readonly logo:Locator;
private readonly loginErrorMessage:Locator;


// constructor of the class to intialize the locators
constructor(page:Page){

  super(page);  
  this.emailId = page.getByRole('textbox' , {name: 'E-Mail Address'});
  this.password =page.getByRole('textbox' , {name:  'Password'});
  this.loginBtn = page.getByRole('button' , {name: 'Login'});
  this.forgotpasswordLink = page.getByRole ('link' , {name:'Forgotten Password'}).first();
  this.logo =page.getByAltText('naveenopencart');
  this.loginErrorMessage=page.locator('.alert.alert-danger.alert-dismissible');
};


// public page actions (methods/behaviour)

async goToLoginPage(): Promise<void> {

 await this.page.goto('/opencart/index.php?route=account/login');

}

async getLoginPagetitle():Promise<string>{

   return await this.page.title();

}

async isForgotLinkExist():Promise<boolean>{

 return await this.forgotpasswordLink.isVisible();

}

async doLogin(username :string , password :string):Promise<void>{

    await this.emailId.fill(username);
    await this.password.fill(password);
    await this.loginBtn.click();


}

async isInvalidErrorMessageDisplayedt():Promise<boolean>{

 return await this.loginErrorMessage.isVisible();

}



}
