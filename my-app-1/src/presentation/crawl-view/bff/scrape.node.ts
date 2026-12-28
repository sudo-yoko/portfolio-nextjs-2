import 'server-only';

import { parse } from 'node-html-parser';
import { setTimeout as sleep } from 'node:timers/promises';

import logger from '@/presentation/_system/logging/logger.s';
import { Scrape } from '@/presentation/crawl-view/bff/scrape.adapter';

export const byNode: Scrape = async (target) => {
    // リクエスト間隔の調整
    await sleep(5000);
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
    const buffer = await response.arrayBuffer();
    const decoder = new TextDecoder('shift-jis');
    const html = decoder.decode(buffer);
    // logger.info('response text = ' + text);
    const root = parse(html);
    const [title, image, siteName] = await Promise.all(
        ['og:title', 'og:image', 'og:site_name'].map(async (meta) => {
            const el = root.querySelector(`meta[property="${meta}"]`);
            const content = el?.getAttribute('content')?.trim();
            return content || '';
        }),
    );

    const baseUrl = response.url || target;
    return {
        url: target,
        title,
        imageUrl: image ? new URL(image, baseUrl).toString() : '',
        siteName,
    };
};
