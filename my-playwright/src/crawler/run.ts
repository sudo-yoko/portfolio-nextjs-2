import { chromium } from 'playwright';

import { resolveSiteCrawler } from './site-crawler';

await run();

async function run() {
    const browser = await chromium.launch({
        headless: true,
        args: ['--disable-dev-shm-usage'],
    });
    try {
        const context = await browser.newContext({
            locale: 'ja-JP',
            // userAgentを指定しないと広告のオーバーレイが出て検索ボタンが押せなくなる
            userAgent: 'Mozilla/5.0 (X11; Linux x86_64; rv:153.0) Gecko/20100101 Firefox/153.0',
        });
        const page = await context.newPage();

        const userAgent = await page.evaluate(() => navigator.userAgent);
        console.log(`### Starting crawling with User-Agent: ${userAgent}`);
        await resolveSiteCrawler(process.argv[2]).crawl(page);
    } catch (e) {
        console.error('### エラーのため処理中断しました。', e);
    } finally {
        await browser.close();
        console.log('### Crawling finished.');
    }
}

// async function processNext(page: Page) {
//     console.log('次へボタンを押す');
//     const next = page.locator('a.next');
//     if ((await next.count()) === 0) {
//         return { exit: true };
//     }
//     await next.click();
//     await waitUntilPageLoaded(page);
//     console.log('[3]', page.url());
//     return { exit: false };
// }
