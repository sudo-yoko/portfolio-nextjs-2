export const CrawlType = {
    jalan: 'jalan',
} as const;
export type CrawlType = (typeof CrawlType)[keyof typeof CrawlType];

const crawlTypes: CrawlType[] = Object.values(CrawlType);

// export function isCrawlType(value: unknown): value is CrawlType {
    
// }
