import {test , expect}  from '@playwright/test';
import { json } from 'node:stream/consumers';

let AUTH_TOKEN = {Authorization : 'Bearer 34ff90e3113754d6ea941d1b7f217a200a1ca30f9252fc467e687b0657beff6a' };


test('get user test' ,async({page,request})=> {

 let apiresponse = await request.get('https://gorest.co.in//public/v2/users', {

   headers:AUTH_TOKEN

  });

console.log(apiresponse);
let jsonBody = await apiresponse.json();
console.log(jsonBody);
console.log(apiresponse.status());
})


test('create a user test' ,async({page,request})=> {

    let userData={

        name: 'Surya123',
        email: `automation_${Date.now()}@open.com`,
        gender:'Male',
        status:'active'
    };
// JS object to JSON is called serialization , 
// recvese it is deserialization.


 let apiresponse = await request.post('https://gorest.co.in//public/v2/users', {

   headers:AUTH_TOKEN,
   data:userData

  });

console.log(apiresponse);
let jsonBody = await apiresponse.json();
console.log(jsonBody);
console.log(apiresponse.status());
console.log(apiresponse.statusText());

});




test('Update the user test' , async({page,request})=> {

    let userData={

        name: 'Surya123',
        email: `automation_${Date.now()}@open.com`,
        gender:'Male',
        status:'Inactive'
    };
// JS object to JSON is called serialization , 
// recvese it is deserialization.


 let apiresponse = await request.put('https://gorest.co.in//public/v2/user/8501942', {

   headers:AUTH_TOKEN,
   data:userData

  });

console.log(apiresponse);
let jsonBody = await apiresponse.json();
console.log(jsonBody);
console.log(apiresponse.status());
console.log(apiresponse.statusText());

});


