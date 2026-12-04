import { chromium } from 'playwright';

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

    const targetLink = page.locator('a[href^="javascript:openYadoSyosai"]').nth(0);
    await targetLink.waitFor({ state: 'visible', timeout: 10000 });
    // クリックと「新しいタブ（pageイベント）」の発生を同時に待つ
    const [newPage] = await Promise.all([
        page.context().waitForEvent('page', { timeout: 15000 }),
        targetLink.click(),
    ]);

    // 新しいタブの初期DOM読み込み完了を待つ
    await newPage.waitForLoadState('domcontentloaded', { timeout: 20000 });
    await newPage.bringToFront();
    console.log('[3]', newPage.url());

    await newPage.locator('a[onclick^="javascript:staticChangeTab(\'7\'"]').first().click();
    await newPage.waitForLoadState('domcontentloaded').catch(() => undefined);
    console.log('[4]', newPage.url());

    await newPage.locator('a[onclick*="staticChangePage(\'/"][onclick*="/blog/"]').first().click();
    await newPage.waitForLoadState('domcontentloaded').catch(() => undefined);
    console.log('[5]', newPage.url());
} finally {
    await browser.close();
}
