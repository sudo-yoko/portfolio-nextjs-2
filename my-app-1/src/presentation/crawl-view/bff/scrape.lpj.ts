// import 'server-only';

// import { getLinkPreview } from 'link-preview-js';

// import { Scrape } from '@/presentation/crawl-view/bff/scrape.adapter';
// import { LinkPreview } from '@/presentation/crawl-view/models/crawl-view.types';

// export const byLpj: Scrape = async (target) => {
//     const preview = await getLinkPreview(target);
//     const title = 'title' in preview ? preview.title : '';
//     const siteName = 'siteName' in preview ? preview.siteName : '';
//     const image = 'images' in preview ? (preview.images[0] ?? null) : '';
//     const url: LinkPreview = {
//         url: target,
//         title,
//         imageUrl: image,
//         siteName,
//     };
//     return url;
// };
