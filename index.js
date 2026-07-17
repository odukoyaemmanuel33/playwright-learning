const { chromium, firefox, webkit } = require("playwright");

const URL = "https://factory-mini-app-cashback.vercel.app/r/pmwbinb"; // Replace with your link

(async () => {
  const browsers = [
    { name: "Chromium", browserType: chromium },
    { name: "Firefox", browserType: firefox },
    { name: "WebKit", browserType: webkit }
  ];

  for (const browserInfo of browsers) {
    const browser = await browserInfo.browserType.launch({
      headless: false
    });

    const page = await browser.newPage();

    await page.goto(URL);

    console.log(`${browserInfo.name} opened ${URL}`);
  }

  console.log("All browsers have been launched.");
})();