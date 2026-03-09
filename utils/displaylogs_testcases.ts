import { test } from '@playwright/test';

//function to display logs , status after executing test case 
export function displaylogs_testcases(){
    let consoleLogs: string[] = [];
    let networkLogs: string[] = [];

    test.beforeEach(async ({ page }) => {

    consoleLogs = [];
    networkLogs = [];

    page.on('console', msg => {
        consoleLogs.push(msg.text());
    });

    page.on('requestfinished', request => {
        networkLogs.push(request.url());
    });

    });

    test.afterEach(async ({}, testInfo) => {

    const RED = "\x1b[31m";
    const GREEN = "\x1b[32m";
    const CYAN = "\x1b[36m";
    const RESET = "\x1b[0m";

    const statusColor = testInfo.status === "passed" ? GREEN : RED;

    console.log("........................................................................................................................................................................");
    console.log(`${CYAN}Test Case:${RESET} ${testInfo.title}`);
    console.log("........................................................................................................................................................................");

    console.log("Console Logs:");
    consoleLogs.forEach(log => console.log(log));

    console.log("Network Logs:");
    networkLogs.forEach(log => console.log(log));

    console.log("........................................................................................................................................................................");
    console.log(`STATUS: ${statusColor}${testInfo.status}${RESET}`);
    console.log(`Time Taken: ${testInfo.duration} ms`);

    if (testInfo.error) {
        console.log(`${RED}ERROR:${RESET}`);
        console.log(`${RED}${testInfo.error.message}${RESET}`);
        console.log(`${RED}${testInfo.error.stack}${RESET}`);
    }

    console.log("........................................................................................................................................................................");

    })
    }