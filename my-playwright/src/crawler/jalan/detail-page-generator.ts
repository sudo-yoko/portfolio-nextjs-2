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
    }
}
