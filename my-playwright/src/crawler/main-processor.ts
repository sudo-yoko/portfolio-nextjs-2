import { Page } from 'playwright';

import { processJalan } from './jalan/jalan-main-processor';

export type MainProcessor = (page: Page) => Promise<void>;

export const main: MainProcessor = processJalan;
