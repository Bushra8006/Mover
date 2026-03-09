import { links, text, data } from '../../test-data';
import {displaylogs_testcases , display_describe_details} from '../../utils';
import {test , expect} from '@playwright/test';


test.describe("INVALID CREDENTIALS", () => {

    display_describe_details("INVALID CREDENTIALS");
    displaylogs_testcases();

  //open mover before executing any test case
  test.beforeEach(async({ page }) => {
  await page.goto(links.moverURL);
  // await page.pause();
  })

  test('open mover project', async({ page})  =>{
  //await page.pause();
  })
  test('Has title: Mover', async ({ page }) => {
  await expect(page).toHaveTitle(text.title);
  //  await page.pause();
  })

  test('Has Heading: Welcome to Wondermove', async ({ page }) => {
  await expect(page.locator("//h3[@data-order='3']")).toHaveText(text.heading);
  })

  test ('Has a sign in with email text visible', async ({ page })=>{
      await expect(page.locator("//h1[@class='firebaseui-title']")).toHaveText(text.sign_in_heading);
  })

  test ('Email input field is present', async ({ page })=>{
      await expect(page.locator("//input[@type='email' and @id='ui-sign-in-email-input']")).toBeVisible();
  })

  test ('Email field accepts input ', async ({ page })=>{
      await page.fill("//input[@type='email' and @id='ui-sign-in-email-input']" , data.valid_credentials.email );
  })


  test ('Unregistered email --> Signup should trigger', async ({ page })=>{
      await page.fill("//input[@type='email' and @id='ui-sign-in-email-input']" , data.unregistered_email.email );
      await page.locator("//button[@type='submit' and @data-upgraded=',MaterialButton']").click();
      await expect(page.locator("//input[@type='text' and @name='name']")).toBeVisible();
      await expect(page.locator("//button[@data-upgraded=',MaterialButton' and text()='Cancel']")).toBeVisible();
      await expect(page.locator("//button[@data-upgraded=',MaterialButton' and text()='Save']")).toBeVisible();
  })

   test ('Password field is only visible after correct Email is provided and user taps on next', async ({ page })=>{
      await expect(page.locator("//input[@type='password' and @id= 'ui-sign-in-password-input']")).not.toBeVisible();
      await page.fill("//input[@type='email' and @id='ui-sign-in-email-input']" , data.valid_credentials.email );
      await page.locator("//button[@type='submit' and @data-upgraded=',MaterialButton']").click();
      await expect(page.locator("//input[@type='password' and @id= 'ui-sign-in-password-input']")).toBeVisible();

  })
   
//   test ('Password field accepts input', async ({ page })=>{
//       await page.fill("//input[@type='email' and @id='ui-sign-in-email-input']" , data.valid_credentials.email );
//       await page.locator("//button[@type='submit' and @data-upgraded=',MaterialButton']").click();
//       //await page.fill("//input[@type='password' and @id= 'ui-sign-in-password-input']" , data.valid_credentials.password) ;
//       await page.fill("//input[@type='password' and @id= 'ui-sign-in-password-input']" ,"hello") ;
//   })

//   test ('User is able to login using valid credentials', async ({ page })=>{
//       await page.fill("//input[@type='email' and @id='ui-sign-in-email-input']" , data.valid_credentials.email );
//       await page.locator("//button[@type='submit' and @data-upgraded=',MaterialButton']").click();
//       await page.fill("//input[@type='password' and @id= 'ui-sign-in-password-input']" , data.valid_credentials.password) ;
//       await page.click("//button[@type='submit' and @data-upgraded=',MaterialButton']");
//       await expect(page).toHaveURL('https://wondermove-project.web.app/');
//   })


})