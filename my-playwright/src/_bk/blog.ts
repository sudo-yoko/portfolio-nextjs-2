import { Page } from 'playwright';

export async function blogWithRetry(page: Page, cnt: number) {
    // const retryCnt = 10;
    // for (let i = 0; i < retryCnt; i++) {
    try {
        await blog(page, cnt);
        // break;
    } catch (e) {
        console.log(e);
        // console.log('リトライ:' + i);
        // await new Promise<void>((resolve) =>
        //     setTimeout(() => {
        //         resolve();
        //     }, 5000),
        // );
        // }
    }
}

async function blog(page: Page, i: number) {
    const targetLink = page.locator('a[href^="javascript:openYadoSyosai"]').nth(i);
    await targetLink.waitFor({ state: 'visible', timeout: 10000 });
    // クリックと「新しいタブ（pageイベント）」の発生を同時に待つ
    const [newPage] = await Promise.all([
        page.context().waitForEvent('page', { timeout: 15000 }),
        targetLink.click(),
    ]);

    // 新しいタブの初期DOM読み込み完了を待つ
    await newPage.waitForLoadState('domcontentloaded', { timeout: 20000 });
    await newPage.bringToFront();
    // console.log('[3]', newPage.url());

    // 宿ブログ
    const tab = newPage.locator('a[onclick^="javascript:staticChangeTab(\'7\'"]');
    // const cnt = await tab.count()
    // console.log(cnt)
    if ((await tab.count()) > 0) {
        await tab.first().click();
        await newPage.waitForLoadState('domcontentloaded', { timeout: 10000 }).catch(() => undefined);
        // console.log('[4]', newPage.url());

        const blog = newPage.locator('a[onclick*="staticChangePage(\'/"][onclick*="/blog/"]');
        if ((await blog.count()) > 0) {
            await blog.first().click({
                timeout: 10000,
            });
            await newPage.waitForLoadState('domcontentloaded', { timeout: 10000 }).catch(() => undefined);
            // } else {
            //     const topics = newPage.locator('a[onclick*="staticChangePage(\'/"][onclick*="/topics/"]');
            //     if ((await topics.count()) > 0) {
            //         await topics.first().click();
            //         await newPage.waitForLoadState('domcontentloaded').catch(() => undefined);
            //     } else {
            //         console.warn('ブログが見つかりません');
            //     }
        }
        console.log(`'${newPage.url()}',`);
    }
}
