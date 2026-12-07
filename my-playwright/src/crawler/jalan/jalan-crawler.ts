import { Page } from 'playwright';

import {
    iterateAllResultPages,
    iterateDetailPageLinks,
    processHotelDetails,
    searchHotels,
} from '@/crawler/jalan/jalan-crawler.steps';
import { logger } from '@/crawler/logger';

export async function crawlJalan(page: Page) {
    // ルートインホテルの一覧を表示する
    await searchHotels(page);
    // 検索結果のすべてのページを列挙する
    for await (const targetPage of iterateAllResultPages(page)) {
        // ページ内のすべての宿リンクを列挙する
        for await (const link of iterateDetailPageLinks(targetPage)) {
            try {
                // 宿ごとの処理
                await processHotelDetails(link, page);
            } catch (e) {
                logger.error('失敗。次を続行', e);
            }
        }
    }
}
