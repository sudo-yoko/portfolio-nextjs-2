import { chromium, Page } from 'playwright';

const DOM_CONTENT_LOADED = 'domcontentloaded';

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

        await page.goto('https://www.jalan.net/', {
            waitUntil: DOM_CONTENT_LOADED,
        });

        // 検索キーワードを入力
        await processSearchAreaStn(page);
        // 検索ボタンを押す
        await processImage1(page);
        //
        await processDetail(page);

        while (true) {
            // 次へボタンを押す
            const { exit } = await processNext(page);
            if (exit) {
                break;
            }
            await processDetail(page);
        }
    } catch (e) {
        console.error('### エラーのため処理中断しました。', e);
    } finally {
        browser.close();
        console.log('### Crawling finished.');
    }
}

async function processSearchAreaStn(page: Page) {
    console.log('検索キーワードを入力');
    const searchAreaStn = page.locator('#searchAreaStn');
    if ((await searchAreaStn.count()) === 0) {
        throw new Error('続行不可エラー: #searchAreaStn が見つかりません');
    }
    await searchAreaStn.first().waitFor({
        state: 'visible',
    });
    await searchAreaStn.fill('ルートインホテル');
}

async function processImage1(page: Page) {
    // 検索ボタンを押す
    console.log('検索ボタンを押す');
    const image1 = page.locator('#image1');
    if ((await image1.count()) === 0) {
        throw new Error('続行不可エラー: #image1 が見つかりません');
    }
    console.log(3);
    await image1.first().waitFor({
        state: 'visible',
    });
    console.log(4);
    // 広告のオーバーレイが出現して検索ボタン押せないことがある。スクリーンショットを撮って画面の様子を確認する。
    // await page.screenshot({ path: 'before-click.png', fullPage: false });
    await image1.click();

    // 検索結果のページに遷移
    console.log(5);
    await wait(page);
    console.log('[1]', page.url());
}

/**
 * ページ内の各宿を返すジェネレータ
 *
 * @param page - 現在開いているページ
 * @returns
 */
async function* detailGenerator(page: Page) {
    const detail = page.locator('a[href^="javascript:openYadoSyosai"]');
    const count = await detail.count();
    console.log('[2]', count);
    if (count === 0) {
        return;
    }
    for (let i = 0; i < count; i++) {
        console.log(i);
        const link = detail.nth(i);
        await link.waitFor({
            state: 'visible',
        });
        // クリックと「新しいタブ（pageイベント）」の発生を同時に待つ
        const [newPage] = await Promise.all([page.context().waitForEvent('page'), link.click()]);
        // 新しいタブの初期DOM読み込み完了を待つ
        await wait(newPage);
        // await newPage.waitForLoadState('domcontentloaded', { timeout: 20000 });
        await newPage.bringToFront();

        yield newPage;
    }
}

async function processDetail(page: Page) {
    for await (const newPage of detailGenerator(page)) {
        try {
            // 宿ブログ
            const tab = newPage.locator('a[onclick^="javascript:staticChangeTab(\'7\'"]');
            if ((await tab.count()) === 0) {
                console.log('宿ブログなし');
                continue;
            }
            await tab.first().click();
            await wait(newPage);
            const blog = newPage.locator('a[onclick*="staticChangePage(\'/"][onclick*="/blog/"]');
            if ((await blog.count()) === 0) {
                continue;
            }
            await blog.first().click();
            await wait(newPage);
            console.log('[最新のブログ]', `'${newPage.url()}',`);
        } catch (e) {
            console.error('失敗。次を続行');
        } finally {
            if (!newPage.isClosed()) {
                newPage.close();
                console.log('タブを閉じました。');
            }
        }
    }
}

async function processNext(page: Page) {
    console.log('次へボタンを押す');
    const next = page.locator('a.next');
    if ((await next.count()) === 0) {
        return { exit: true };
    }
    await next.click();
    await wait(page);
    console.log('[3]', page.url());
    return { exit: false };
}

async function wait(page: Page) {
    await page.waitForLoadState(DOM_CONTENT_LOADED).catch((cause) => {
        throw new Error('続行不可エラー: ページ読み込みに失敗しました', { cause });
    });
}
