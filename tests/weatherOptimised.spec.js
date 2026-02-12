import { test, expect } from '@playwright/test'

test('Weather Validations', async ({ page }) => {
    await page.goto('https://www.timeanddate.com/weather/usa', {
        waitUntil: 'domcontentloaded'
    });

    await page.locator('table.zebra.fw.tb-wt.va-m td.rbi').first().waitFor();

    const results = await page.locator('table.zebra.fw.tb-wt.va-m tr')
        .evaluateAll(rows => {

            const data = [];

            rows.forEach(row => {
                const tempCell = row.querySelector('td.rbi');
                const cityLink = row.querySelector('a');

                if (!tempCell || !cityLink) return;

                const temp = parseInt(tempCell.textContent);
                const city = cityLink.textContent.trim();

                if (temp < 0) {
                    data.push({ city, temp });
                }
            });

            return data;
        });

    console.log(results);
})