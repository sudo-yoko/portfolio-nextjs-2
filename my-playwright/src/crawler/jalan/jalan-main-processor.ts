import { Page } from 'playwright';

import { processDetailPage } from './detail-page-processor';
import { iterateNextPage } from './next-page-generator';
import { DOM_CONTENT_LOADED, waitForLocatorVisible, waitUntilPageLoaded } from '../utils';

export async function processJalan(page: Page) {
    await page.goto('https://www.jalan.net/', {
        waitUntil: DOM_CONTENT_LOADED,
    });

    // 検索キーワードを入力
    await processSearchAreaStn(page);
    // 検索ボタンを押す
    await processImage1(page);
    //
    await processDetailPage(page);
    //
    for await (const nextPage of iterateNextPage(page)) {
        await processDetailPage(nextPage);
    }

    // while (true) {
    //     // 次へボタンを押す
    //     const { exit } = await processNext(page);
    //     if (exit) {
    //         break;
    //     }
    //     await processDetail(page);
    // }
}

async function processSearchAreaStn(page: Page) {
    console.log('検索キーワードを入力');
    const searchAreaStn = page.locator('#searchAreaStn');
    if ((await searchAreaStn.count()) === 0) {
        throw new Error('続行不可エラー: #searchAreaStn が見つかりません');
    }
    await waitForLocatorVisible(searchAreaStn.first());
    // await searchAreaStn.first().waitFor({
    //     state: 'visible',
    // });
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
    await waitForLocatorVisible(image1);
    // await image1.first().waitFor({
    //     state: 'visible',
    // });
    console.log(4);
    // 広告のオーバーレイが出現して検索ボタン押せないことがある。スクリーンショットを撮って画面の様子を確認する。
    // await page.screenshot({ path: 'before-click.png', fullPage: false });
    await image1.click();

    // 検索結果のページに遷移
    console.log(5);
    await waitUntilPageLoaded(page);
    console.log('[1]', page.url());
}
