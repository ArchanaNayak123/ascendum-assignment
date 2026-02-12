import { test, expect } from '@playwright/test'


test('Print Cities', async ({ page }) => {

  await page.goto("https://www.timeanddate.com/weather/usa", { waitUntil: "domcontentloaded" });
  // Get all table rows
  const table = page.locator('table.zebra.fw.tb-wt.va-m')
  const rows = await table.locator('tr');

  const rowCount = await rows.count();

  for (let i = 0; i < rowCount; i++) {

    const row = rows.nth(i);

    // Each row has repeating pattern:
    // [city][time][icon][temp] → repeated 3 times

    const cities = row.locator('a');
    const temps = row.locator('td.rbi');

    const cityCount = await cities.count();

    for (let j = 0; j < cityCount; j++) {

      const cityName = await cities.nth(j).innerText();
      const tempCount = await row.innerHTML()

      const tempText = await temps.nth(j).innerText();   // e.g. "-6 °C"

      // Extract numeric temperature
      const temperature = parseInt(tempText);

      if (temperature < 0) {
        console.log(`City: ${cityName} | Temperature: ${temperature}°C`);
      }
    }
  }

});




