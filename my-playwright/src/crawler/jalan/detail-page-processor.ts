import { Page } from 'playwright';

import { iterateDetailPage } from './detail-page-generator';
import { waitUntilPageLoaded } from '../utils';

export async function processDetailPage(page: Page) {
    for await (const newPage of iterateDetailPage(page)) {
        try {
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
