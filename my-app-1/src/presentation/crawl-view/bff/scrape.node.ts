import 'server-only';

import { parse } from 'node-html-parser';

import logger from '@/presentation/_system/logging/logger.s';
import { Scrape } from '@/presentation/crawl-view/bff/scrape.adapter';

export const byNode: Scrape = async (target) => {
    const response = await fetch(target);
    if (!response.ok) {
        logger.error('失敗');
        return {
            url: target,
            title: '',
            imageUrl: '',
            siteName: '',
        };
    }
    const root = parse(await response.text());

    const results = ['og:title', 'og:image', 'og:site_name'].map((target) => {
        const el = root.querySelector(`meta[property="${target}"]`);
        const content = el?.getAttribute('content')?.trim();
        return content || '';
    });

    const baseUrl = response.url || target;
    return {
        url: target,
        title: results[0],
        imageUrl: results[1] ? new URL(results[1], baseUrl).toString() : "",
        siteName: results[2],
    };
};
