import 'server-only';

import { withAdviceAsync } from '@/presentation/_system/aspect/aspect.route-handler';
import { execute } from '@/presentation/crawl-view/bff/crawl-view.service';

export async function POST(): Promise<Response> {
    return await withAdviceAsync(() => _());
    async function _() {
        return await execute();
    }
}
