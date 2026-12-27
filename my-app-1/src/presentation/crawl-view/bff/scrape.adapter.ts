import 'server-only';

import { byLpj } from '@/presentation/crawl-view/bff/scrape.lpj';
import { LinkPreview } from '@/presentation/crawl-view/models/crawl-view.types';

export type Scrape = {
    (target: string): Promise<LinkPreview>;
};

export const scrape: Scrape = byLpj;
