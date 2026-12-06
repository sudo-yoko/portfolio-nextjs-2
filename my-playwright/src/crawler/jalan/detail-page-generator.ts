import { Page } from 'playwright';

import { waitForLocatorVisible } from '../utils';

export async function* iterateDetailPageLink(page: Page) {
    const detail = page.locator('a[href^="javascript:openYadoSyosai"]');
    const count = await detail.count();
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
        yield link;

        // // クリックと「新しいタブ（pageイベント）」の発生を同時に待つ
        // const [newPage] = await Promise.all([page.context().waitForEvent('page'), link.click()]);
        // // 新しいタブの初期DOM読み込み完了を待つ
        // await waitUntilPageLoaded(newPage);
        // // await newPage.waitForLoadState('domcontentloaded', { timeout: 20000 });
        // await newPage.bringToFront();

        // yield newPage;
    }
}
