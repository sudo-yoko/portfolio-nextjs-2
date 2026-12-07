import { Page } from 'playwright';

import {
    iterateAllResultPages,
    iterateDetailPageLink,
    iterateNextPages,
    processHotelDetails,
    searchHotels,
} from './jalan-crawler.steps';

export async function crawlJalan(page: Page) {
    // ルートインホテルの一覧を表示する
    await searchHotels(page);

    // for await (const link of iterateDetailPageLink(page)) {
    //     await processHotelDetails(link, page);
    // }
    // for await (const nextPage of iterateNextPages(page)) {
    //     for await (const link of iterateDetailPageLink(nextPage)) {
    //         await processHotelDetails(link, nextPage);
    //     }
    // }

    // 検索結果のすべてのページを列挙する
    for await (const targetPage of iterateAllResultPages(page)) {
        // ページ内のすべての宿リンクを列挙する
        for await (const link of iterateDetailPageLink(targetPage)) {
            // 各宿を処理する
            await processHotelDetails(link, targetPage);
        }
    }
}
