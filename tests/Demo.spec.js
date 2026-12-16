import { chromium, test } from "@playwright/test";

test("Demo pgm ", async ()=>{

    const browser = await chromium.launch({headless:false,args:['--start-maximized']})

    const context = await browser.newContext({viewport:null})

    const page = await context.newPage()

    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.waitForTimeout(3000);

    await page.mouse.wheel(0,300);

    await page.waitForTimeout(3000);

    const t1 = await page.locator("h1.title").textContent()

    console.log(t1)

    await page.close()

    await browser.close()

})