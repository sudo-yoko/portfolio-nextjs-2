import { chromium } from 'playwright';

import { blogWithRetry } from './blog';

const browser = await chromium.launch({
    headless: true,
    args: ['--disable-dev-shm-usage'],
});

try {
    const context = await browser.newContext({
        locale: 'ja-JP',
        userAgent: 'Mozilla/5.0 (compatible; ResearchClient/1.0)',
    });
    const page = await context.newPage();

    await page.goto('https://www.jalan.net/', {
        waitUntil: 'domcontentloaded',
        timeout: 20000,
    });
    page.locator('#searchAreaStn').fill('ルートインホテル');
    await page.locator('#image1').click();

    await page.waitForLoadState('domcontentloaded').catch(() => undefined);
    console.log('[1]', page.url());

    const links = page.locator('a[href^="javascript:openYadoSyosai"]');
    const count = await links.count();
    console.log('[2]', count);

    for (let i = 0; i < count; i++) {
        console.log('cnt=', i);
        await blogWithRetry(page, i);
    }
} finally {
    await browser.close();
}
