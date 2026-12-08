import { chromium } from 'playwright';

import { logger } from '@/crawler/logger';
import { resolveSiteCrawler } from '@/crawler/site-crawler';

await run();

async function run() {
    // 引数チェック
    const args = process.argv.slice(2);
    console.log('受け取った引数:', args);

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
        logger.log(`### Starting crawling with User-Agent: ${userAgent}`);

        await resolveSiteCrawler(process.argv[2]).crawl(page);
    } catch (e) {
        logger.error('### エラーのため処理中断しました。', e);
    } finally {
        await browser.close();
        logger.log('### Crawling finished.');
    }
}
