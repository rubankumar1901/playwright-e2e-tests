import { test, expect, devices } from "@playwright/test";
import constants from "../../data/constants.json";

test("Should load home page with correct title", async ({ page }) => {
    // Go to the home page
    await page.goto("https://katalon-demo-cura.herokuapp.com/");

    // Assert if the title is correct
    await expect(page).toHaveTitle("CURA Healthcare Service");
 
    // Assert header text
    await expect(page.locator('//h1')).toHaveText('CURA Healthcare Service')
});

test("basic test", {tag: "@smoke"}, async ({ page }, testInfo) => {
    
    //steps
    await page.locator("//h1").click();
});

test("Demo Locators", async ({ page }) => {

    // Go to the home page
    await page.goto("https://katalon-demo-cura.herokuapp.com/");

    // click on Make Appointment
    let makeappmtBtn = page.getByRole("link", {name: "make appointment"});
    //console.log(`>> The type of the loactor: ${typeof makeappmtBtn}, The value of the locator: ${JSON.stringify(makeappmtBtn)}`);
    await page.getByRole('heading', { name: 'We Care About Your Health' }).click();
});

test("Should demo devices", async ({ page }, testInfo) => {
    console.log(`>> The list of devices: ${Object.keys(devices)}`);
});

test("Should demo parallel execution 1", {tag: '@demo'}, async ({ page }, testInfo) => {
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
});

test("Should demo parallel execution 2", {tag: '@demo'}, async ({ page }, testInfo) => {
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
});

test.only("Should demo Constant", async ({ page }, testInfo) => {
    console.log(`>> The value of the constant: ${JSON.stringify(constants.STATUSCODES)}`);
});