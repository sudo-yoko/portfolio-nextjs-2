import { Page } from 'playwright';

import { iterateDetailPageLink } from './detail-page-generator';
import { waitUntilPageLoaded } from '../utils';

/**
 * 
 * @param page - 検索結果の宿一覧ページ
 */
export async function processDetailPage(page: Page) {
    // 各宿のリンクを列挙する
    for await (const link of iterateDetailPageLink(page)) {
        // 宿のリンクとクリックと「新しいタブ（pageイベント）」の発生を同時に待つ
        const [newPage] = await Promise.all([page.context().waitForEvent('page'), link.click()]);
        try {
            // 新しいタブの初期DOM読み込み完了を待つ
            await waitUntilPageLoaded(newPage);
            // await newPage.waitForLoadState('domcontentloaded', { timeout: 20000 });
            await newPage.bringToFront();

            // 「宿ブログ」タブをクリック
            const tab = newPage.locator('a[onclick^="javascript:staticChangeTab(\'7\'"]');
            if ((await tab.count()) === 0) {
                console.log('宿ブログなし');
                continue;
            }
            await tab.first().click();
            await waitUntilPageLoaded(newPage);

            // ブログのリンクをクリック
            const blog = newPage.locator('a[onclick*="staticChangePage(\'/"][onclick*="/blog/"]');
            if ((await blog.count()) === 0) {
                continue;
            }
            await blog.first().click();
            await waitUntilPageLoaded(newPage);
            console.log('[最新のブログ]', `'${newPage.url()}',`);
        } catch (e) {
            console.error('失敗。次を続行', e);
        } finally {
            if (!newPage.isClosed()) {
                await newPage.close();
                console.log('タブを閉じました。');
            }
        }
    }
}
