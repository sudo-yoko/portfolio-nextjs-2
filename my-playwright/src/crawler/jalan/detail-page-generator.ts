import { Page } from 'playwright';

import { waitForLocatorVisible, waitUntilPageLoaded } from '../utils';

/**
 * ページ内の宿詳細ページを返すジェネレータ
 *
 * @param page - 現在開いているページ
 * @returns 新しいタブで開かれた宿詳細ページを返す
 */
export async function* iterateDetailPage(page: Page) {
    const detail = page.locator('a[href^="javascript:openYadoSyosai"]');
    const count = await detail.count();
    console.log('[2]', count);
    if (count === 0) {
        return;
    }
    for (let i = 0; i < count; i++) {
        console.log(i);
        const link = detail.nth(i);
        await waitForLocatorVisible(link);
        // await link.waitFor({
        //     state: 'visible',
        // });
        // クリックと「新しいタブ（pageイベント）」の発生を同時に待つ
        const [newPage] = await Promise.all([page.context().waitForEvent('page'), link.click()]);
        // 新しいタブの初期DOM読み込み完了を待つ
        await waitUntilPageLoaded(newPage);
        // await newPage.waitForLoadState('domcontentloaded', { timeout: 20000 });
        await newPage.bringToFront();

        yield newPage;
    }
}
