import { Locator, Page } from "playwright";

export const DOM_CONTENT_LOADED = 'domcontentloaded';

export async function waitUntilPageLoaded(page: Page) {
    await page.waitForLoadState(DOM_CONTENT_LOADED).catch((cause) => {
        throw new Error('続行不可エラー: ページ読み込みに失敗しました', { cause });
    });
}

export async function waitForLocatorVisible(locator: Locator) {
    await locator.waitFor({
        state: 'visible',
    });
}