import 'server-only';

import ogs from 'open-graph-scraper';

import logger from '@/presentation/_system/logging/logger.s';
import { okData } from '@/presentation/_system/result/result.factories';
import { CrawlViewResult } from '@/presentation/crawl-view/models/crawl-view.types';

const logPrefix = 'crawl-view.service.ts: ';

export async function execute(): Promise<CrawlViewResult> {
    const target =
        'https://www.jalan.net/yad349224/blog/entry0006373906.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=330202&';

    const { result } = await ogs({
        url: target,
    });

    const urls = {
        url: target,
        title: result.ogTitle,
        imageUrl: result.ogImage?.[0]?.url,
        siteName: result.ogSiteName,
    };
    logger.info(logPrefix + `urls=${JSON.stringify(urls)}`);
    return okData(urls);
}
