import {test,expect} from '../../src/fixtures/apifixtures';

const Token = process.env.API_Token!;

let AUTH_HEADER = {Authorization : `Bearer ${Token}`};

// Get test :

test('GET API --- get all users', async({apiHelper})=>{

 let response =  await apiHelper.get('/public/v2/users',AUTH_HEADER);
    expect( response.status).toBe(200);
 //   expect( response.body.length).toBeGreaterThan(0);

});