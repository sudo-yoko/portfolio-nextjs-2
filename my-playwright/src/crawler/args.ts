export type ArgsType = {
    crawl: string;
    debug?: boolean;
};
const argv = process.argv.slice(2);
const crawl = argv[0];
if (crawl) {
    throw Error('入力必須です');
}
const args: ArgsType = {
    crawl,
};
const debug = argv[1];
if (debug) {
    args.debug = true;
}
export default args;
