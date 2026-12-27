import 'server-only';

import { byNode } from '@/presentation/crawl-view/bff/scrape.node';
import { LinkPreview } from '@/presentation/crawl-view/models/crawl-view.types';

export type Scrape = {
    (target: string): Promise<LinkPreview>;
};

export const scrape: Scrape = byNode;
