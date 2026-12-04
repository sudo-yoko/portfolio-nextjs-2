import 'client-only';

import client from '@/presentation/_system/client/client.c';
import { ACCEPT_APPLICATION_JSON } from '@/presentation/_system/client/client.constants';
import { Method } from '@/presentation/_system/client/client.types';
import { deserialize } from '@/presentation/_system/result/result.deserializer';
import { CrawlViewResult } from '@/presentation/crawl-view/models/crawl-view.types';

type Send = {
    (): Promise<CrawlViewResult>;
};

const viaRoute: Send = async () => {
    const res = await client.send({
        url: '/api/bff/crawl-view',
        method: Method.POST,
        headers: {
            ...ACCEPT_APPLICATION_JSON,
        },
    });
    const result = deserialize(res.rawBody);
    return result as CrawlViewResult;
};
export const send: Send = viaRoute;
