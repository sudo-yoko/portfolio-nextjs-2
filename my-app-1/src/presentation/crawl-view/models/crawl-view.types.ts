import { OkData } from '@/presentation/_system/result/result.types';

export type Url = {
    url: string;
    title: string | undefined;
    imageUrl: string | undefined;
    siteName: string | undefined;
};

export type CrawlViewResult = OkData<Url[]>;
