const {test,expect} = require('@playwright/test');
import {attachSS} from '../utils/attachSS';
//const {attachSS} = require('../utils/attachSS');

test("should be able to perform actions",async ({browser}, testInfo)=> {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    //Assert the radio button header is visible
    await expect(page.getByText("Radio Button Example")).toBeVisible();
    //click the radio button
    await page.locator("input[value='radio1']").click();

    //Assert the auto suggestion header is matched
    await expect(page.getByText("Suggession Class Example")).toHaveText("Suggession Class Example");
    //type the auto suggestions
    await page.getByPlaceholder("Type to Select Countries").click();
    await page.locator("#autocomplete.ui-autocomplete-input").pressSequentially("Ind");
    await page.locator("#ui-id-3").click();
    //full page screenshot
    await attachSS(page,testInfo,'Full Page');

    //Assert the dropdown header is visible
    await expect(page.getByText("Dropdown Example")).toBeVisible();
    //select the dropdown option
    await page.locator("#dropdown-class-example").selectOption("Option2");

    //Assrt the checkbox header text is matched
    await expect(page.getByText("Checkbox Example")).toHaveText("Checkbox Example");
    //take ss for specific locator
    const checkboxLocator = await page.locator("#checkbox-example");
    await attachSS(page,testInfo,'CheckBox Section',checkboxLocator);
    //Check the given checkboxes
    await page.locator("#checkBoxOption2").check();
    await page.locator("#checkBoxOption3").check();
    //Uncheck the box and check the other box   
    await page.locator("#checkBoxOption2").uncheck();
    await page.locator("#checkBoxOption1").check();

    //test step to switch window and print the block details in the report
        await test.step("Switch Window", async () => {
        //Assert the switch window header is visible
        await expect(page.getByText("Switch Window Example")).toBeVisible();
        //before clicking the new window,wait for new page to open otherwise it will throw error as there is no page to perform action
        const pagePromise = context.waitForEvent("page");
        //click the open window button
        await page.locator("#openwindow").click();        
        //get the new page
        const newPage = await pagePromise;
        await newPage.waitForLoadState('load');
        //get the title of the new page
        const title = await newPage.title();
        //get this text and match the expected text
        const getText = await newPage.locator("._title_yr8cq_26").textContent();
        console.log(getText);
        expect(getText).toBe("Foundations of Modern Higher Education");
        await attachSS(newPage,testInfo,'New Child Window');
        await newPage.close();
    });

    //test step to switch tab and print the block details in the report
        await test.step("Switch tab", async () => {
        //verify the switch tab header is visible
        await expect(page.locator(".switch-tab")).toBeVisible();    
        //wait for new tab to open
        const newTabPromise = context.waitForEvent("page");
        //click on open tab
        await page.locator("#opentab").click();
        const newTab = await newTabPromise;
        await newTab.waitForLoadState('load');
        //get the title of the new tab
        const newTabTitle = await newTab.title();
        const frames = newTab.frames();
        console.log("Total frames: " + frames.length);

        for(const frame of frames) {
        //get the block details
        const block = frame.locator("#adBlock a span");
        const count = await block.count();
        console.log(count);
        for(let i = 0; i< count;i++) {
            const blockText = await block.nth(i).textContent();
            console.log(blockText);
        }
        }
    });

    //Assert the alert header is visible
    await expect(page.getByText("Switch To Alert Example")).toBeVisible();
    //Input the name
    await page.locator("#name").click();
    await page.locator("#name").type("Test");
    //click the alert button and handle the alert
    await page.locator("#alertbtn").click();
    //accept the alert
    page.once("dialog", async dialog => {
        console.log("Alert message :" + dialog.message());
        dialog.accept()
    });
    //click on confirm button
    await page.locator("#confirmbtn").click();
    //click cancel on the alert
    page.once("dialog", async dialog => {
        dialog.dismiss();
    });
    await page.locator("#confirmbtn").click();
    //click on ok on the alert
    page.once("dialog", async dialog => {
        console.log("Alert message :" + dialog.message());
        page.on("dialog", dialog => dialog.accept());
    })

});