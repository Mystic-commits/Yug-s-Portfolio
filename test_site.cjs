const puppeteer = require('puppeteer');

(async () => {
    try {
        const browser = await puppeteer.launch();
        const page = await browser.newPage();

        page.on('console', msg => {
            console.log('BROWSER CONSOLE:', msg.type(), msg.text());
        });

        page.on('pageerror', error => {
            console.log('BROWSER PAGE ERROR:', error.message);
        });

        console.log("Navigating to http://127.0.0.1:5175 ...");
        await page.goto('http://127.0.0.1:5175', { waitUntil: 'domcontentloaded', timeout: 10000 });

        // Wait for 3 seconds to let React crash or render
        await new Promise(r => setTimeout(r, 2000));

        const bodyHTML = await page.evaluate(() => document.body.innerHTML);
        const rootLength = await page.evaluate(() => {
            const root = document.getElementById('root');
            return root ? root.innerHTML.length : -1;
        });

        console.log("Root div content length:", rootLength);
        console.log("Body excerpt:", bodyHTML.substring(0, 500));

        console.log("Successfully loaded page.");
        await browser.close();
    } catch (error) {
        console.log("Puppeteer Error:", error);
        process.exit(1);
    }
})();
