import { Page } from 'playwright';

import { waitUntilPageLoaded } from '../utils';

export async function* iterateNextPage(page: Page) {
    const next = page.locator('a.next');
    if ((await next.count()) === 0) {
        return;
    }
    await next.click();
    await waitUntilPageLoaded(page);
    yield page;
}
