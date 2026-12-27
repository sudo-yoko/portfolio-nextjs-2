// import 'server-only';

// import ogs from 'open-graph-scraper';

// import { Scrape } from '@/presentation/crawl-view/bff/scrape.adapter';
// import { LinkPreview } from '@/presentation/crawl-view/models/crawl-view.types';

// export const byOgs: Scrape = async (target) => {
//     // fetch + parse5に置き換える
//     /**
//      * 1. fetch でHTMLを取得
//      * 2. parse5 でHTMLを解析
//      * 3. og:title、og:image、og:site_name を抽出
//      * 4. OGPが存在しない場合のフォールバック処理
//      */
//     const { result } = await ogs({
//         url: target,
//     });
//     const url: LinkPreview = {
//         url: target,
//         title: result.ogTitle,
//         imageUrl: result.ogImage?.[0]?.url,
//         siteName: result.ogSiteName,
//     };
//     return url;
// };
