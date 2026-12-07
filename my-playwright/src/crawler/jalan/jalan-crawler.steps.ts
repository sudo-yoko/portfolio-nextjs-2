import { Locator, Page } from 'playwright';

import { logger } from '@/crawler/logger';
import { DOM_CONTENT_LOADED, waitForLocatorVisible, waitUntilPageLoaded } from '@/crawler/utils';

/**
 * ルートインホテルの一覧を検索する
 */
export async function searchHotels(page: Page) {
    //
    //
    //
    await page.goto('https://www.jalan.net/', {
        waitUntil: DOM_CONTENT_LOADED,
    });
    //
    //
    //
    logger.debug('検索キーワードを入力');
    const searchAreaStn = page.locator('#searchAreaStn');
    if ((await searchAreaStn.count()) === 0) {
        throw new Error('続行不可エラー: #searchAreaStn が見つかりません');
    }
    await waitForLocatorVisible(searchAreaStn.first());
    await searchAreaStn.fill('ルートインホテル');
    //
    //
    //
    logger.debug('検索ボタンを押す');
    const image1 = page.locator('#image1');
    if ((await image1.count()) === 0) {
        throw new Error('続行不可エラー: #image1 が見つかりません');
    }
    logger.debug(3);
    await waitForLocatorVisible(image1);
    logger.debug(4);
    // 広告のオーバーレイが出現して検索ボタン押せないことがある。スクリーンショットを撮って画面の様子を確認する。
    // await page.screenshot({ path: 'before-click.png', fullPage: false });
    await image1.click();
    //
    // 検索結果のページに遷移
    //
    logger.debug(5);
    await waitUntilPageLoaded(page);
    logger.debug('[1]', page.url());
}

/**
 * 検索結果のすべてのページを列挙する
 */
export async function* iterateAllResultPages(firstPage: Page) {
    // 最初のページを返す
    yield firstPage;
    // ２ページ目以降を返す
    for await (const nextPage of iterateNextPages(firstPage)) {
        yield nextPage;
    }
}

/**
 * 検索結果の２ページ目以降を列挙する
 */
async function* iterateNextPages(page: Page) {
    while (true) {
        // 次へボタンを押してページの表示を切り替える
        const next = page.locator('a.next');
        if ((await next.count()) === 0) {
            return;
        }
        await next.click();
        await waitUntilPageLoaded(page);
        yield page;
    }
}

/**
 * ページ内の宿リンクを列挙する
 */
export async function* iterateDetailPageLinks(page: Page) {
    const detail = page.locator('a[href^="javascript:openYadoSyosai"]');
    const count = await detail.count();
    if (count === 0) {
        return;
    }
    for (let i = 0; i < count; i++) {
        logger.debug(i);
        const link = detail.nth(i);
        // await waitForLocatorVisible(link);
        // yield link;
        yield link;
    }
}

/**
 * 各宿の処理
 */
export async function processHotelDetails(link: Locator, page: Page) {
    // 宿リンクが表示されるのを待つ
    await waitForLocatorVisible(link);
    // 宿のリンクとクリックと「新しいタブ（pageイベント）」の発生を同時に待つ
    const [newPage] = await Promise.all([page.context().waitForEvent('page'), link.click()]);
    try {
        // 新しいタブの初期DOM読み込み完了を待つ
        await waitUntilPageLoaded(newPage);
        await newPage.bringToFront();

        // 「宿ブログ」タブをクリック
        const tab = newPage.locator('a[onclick^="javascript:staticChangeTab(\'7\'"]');
        if ((await tab.count()) === 0) {
            logger.debug('宿ブログなし');
            return;
        }
        await tab.first().click();
        await waitUntilPageLoaded(newPage);

        // ブログのリンクをクリック
        const blog = newPage.locator('a[onclick*="staticChangePage(\'/"][onclick*="/blog/"]');
        if ((await blog.count()) === 0) {
            return;
        }
        await blog.first().click();
        await waitUntilPageLoaded(newPage);

        // // 最新のブログのリンクを返す
        // return newPage.url();
        // 最新のブログのURLを出力する
        logger.log('[最新のブログ]', `'${newPage.url()}',`);
        // } catch (e) {
        //     logger.error('失敗。次を続行', e);
    } finally {
        if (!newPage.isClosed()) {
            await newPage.close();
            logger.debug('タブを閉じました。');
        }
    }
}
