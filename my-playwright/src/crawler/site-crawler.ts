import { Page } from 'playwright';

import { crawl } from './jalan/jalan-crawler';

export type SiteCrawler = {
    crawl: (page: Page) => Promise<void>;
};

export function resolveSiteCrawler(_target: string): SiteCrawler {
    return { crawl };
}
