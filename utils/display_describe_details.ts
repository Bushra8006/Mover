import { test } from '@playwright/test';

export function display_describe_details(describeName: string) {

  let total = 0;
  let passed = 0;
  let failed = 0;
  let failedTests: string[] = [];

  test.beforeAll(() => {
    console.log("______________________________________________________________________________________________________________________________________________________________________________");
    console.log(describeName);
  });

  test.afterEach(async ({}, testInfo) => {

    total++;

    if (testInfo.status === 'passed') {
      passed++;
    }

    if (testInfo.status === 'failed') {
      failed++;
      failedTests.push(testInfo.title);
    }

  });

  test.afterAll(() => {
    console.log("\n");

    console.log(`${describeName} Executed`);
    console.log(`Total test cases: ${total}`);
    console.log(`Passed: ${passed}`);
    console.log(`Failed: ${failed}`);

    if (failedTests.length > 0) {
      console.log("Failed Tests:");
      failedTests.forEach(test => console.log(`- ${test}`));
    }
    
  console.log("______________________________________________________________________________________________________________________________________________________________________________");
  console.log("\n");

  });

}