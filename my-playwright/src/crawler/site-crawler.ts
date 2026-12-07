import { Page } from 'playwright';

import { crawlJalan } from '@/crawler/jalan/jalan-crawler';

export type SiteCrawler = {
    crawl: (page: Page) => Promise<void>;
};

export function resolveSiteCrawler(_target: string): SiteCrawler {
    return { crawl: crawlJalan };
}
