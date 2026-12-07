import 'server-only';

import ogs from 'open-graph-scraper';

import logger from '@/presentation/_system/logging/logger.s';
import { okData } from '@/presentation/_system/result/result.factories';
import { CrawlViewResult, Url } from '@/presentation/crawl-view/models/crawl-view.types';

const logPrefix = 'crawl-view.service.ts: ';

export async function execute(): Promise<CrawlViewResult> {
    const targets: string[] = [
        'https://www.jalan.net/yad349224/blog/entry0006373906.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=330202&',
        'https://www.jalan.net/yad300552/blog/entry0006691201.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=430202&',
        'https://www.jalan.net/yad339956/blog/entry0006780773.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=440502&',
        'https://www.jalan.net/yad328408/blog/entry0006770200.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=280802&',
        'https://www.jalan.net/yad329484/blog/entry0006630768.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=272902&',
        'https://www.jalan.net/yad312063/blog/entry0006696234.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=290205&',
        'https://www.jalan.net/yad373900/blog/entry0006683176.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=360202&',
        'https://www.jalan.net/yad366964/blog/entry0006783235.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=400105&',
        'https://www.jalan.net/yad331196/blog/entry0006766748.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=400302&',
        'https://www.jalan.net/yad374376/blog/entry0006769175.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=221102&',
        'https://www.jalan.net/yad323110/blog/entry0006782171.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=013202&',
        'https://www.jalan.net/yad317948/blog/entry0006773529.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=471405&',
        'https://www.jalan.net/yad383312/blog/entry0006774305.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=240202&',
        'https://www.jalan.net/yad327440/blog/entry0006747074.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=221102&',
        'https://www.jalan.net/yad389965/blog/entry0006773436.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=012305&',
        'https://www.jalan.net/yad388100/blog/entry0006741703.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=263902&',
        'https://www.jalan.net/yad321666/blog/entry0006743854.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=380202&',
        'https://www.jalan.net/yad366365/blog/entry0006783437.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=121705&',
        'https://www.jalan.net/yad384582/blog/entry0006782913.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=251402&',
        'https://www.jalan.net/yad318142/blog/entry0006772096.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=290502&',
        'https://www.jalan.net/yad386524/blog/entry0006772058.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=160802&',
        'https://www.jalan.net/yad325248/blog/entry0006780733.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=220205&',
        'https://www.jalan.net/yad339416/blog/entry0006770563.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=240508&',
        'https://www.jalan.net/yad389130/blog/entry0006767242.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=212905&',
        'https://www.jalan.net/yad397300/blog/entry0006772977.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=470202&',
        'https://www.jalan.net/yad309928/blog/entry0006774264.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=450202&',
        'https://www.jalan.net/yad307263/blog/entry0006771147.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=120202&',
        'https://www.jalan.net/yad302884/blog/entry0006768378.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=012305&',
        'https://www.jalan.net/yad310940/blog/entry0006783469.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=272005&',
        'https://www.jalan.net/yad390864/blog/entry0006778038.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=213508&',
        'https://www.jalan.net/yad350258/blog/entry0006770994.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=012602&',
        'https://www.jalan.net/yad308555/blog/entry0006771507.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=240202&',
        'https://www.jalan.net/yad323732/blog/entry0006776998.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=212912&',
        'https://www.jalan.net/yad344710/blog/entry0006773388.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=241002&',
        'https://www.jalan.net/yad316713/blog/entry0006780464.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=137702&',
        'https://www.jalan.net/yad373275/blog/entry0006780293.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=080602&',
        'https://www.jalan.net/yad333033/blog/entry0006780052.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=370508&',
        'https://www.jalan.net/yad394484/blog/entry0006727135.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=213509&',
        'https://www.jalan.net/yad381319/blog/entry0004159402.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=430308&',
        'https://www.jalan.net/yad376075/blog/entry0006781845.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=110502&',
        'https://www.jalan.net/yad374216/blog/entry0006773599.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=192002&',
        'https://www.jalan.net/yad336200/blog/entry0006778511.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=138602&',
        'https://www.jalan.net/yad393347/blog/entry0006776554.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=011402&',
        'https://www.jalan.net/yad312092/blog/entry0006780583.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=300202&',
        'https://www.jalan.net/yad302205/blog/entry0006775327.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=012005&',
        'https://www.jalan.net/yad376712/blog/entry0006739715.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=230203&',
        'https://www.jalan.net/yad319737/blog/entry0006778079.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=111105&',
        'https://www.jalan.net/yad335255/blog/entry0006739118.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=300302&',
        'https://www.jalan.net/yad375883/blog/entry0006780048.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=091405&',
        'https://www.jalan.net/yad360992/blog/entry0006778542.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=470202&',
        'https://www.jalan.net/yad351496/blog/entry0006766991.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=122002&',
        'https://www.jalan.net/yad354396/blog/entry0006782449.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=212910&',
        'https://www.jalan.net/yad361872/blog/entry0006782790.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=240208&',
        'https://www.jalan.net/yad312446/blog/entry0006773327.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=240208&',
        'https://www.jalan.net/yad335822/blog/entry0006783626.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=470202&',
        'https://www.jalan.net/yad390907/blog/entry0006780435.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=040202&',
        'https://www.jalan.net/yad300609/blog/entry0006777988.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=140202&',
        'https://www.jalan.net/yad356872/blog/entry0006779318.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=300202&',
        'https://www.jalan.net/yad366684/blog/entry0006779850.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=231102&',
        'https://www.jalan.net/yad339788/blog/entry0006773197.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=138905&',
        'https://www.jalan.net/yad370700/blog/entry0006779658.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=137405&',
        'https://www.jalan.net/yad384975/blog/entry0006780118.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=012005&',
        'https://www.jalan.net/yad359108/blog/entry0006780751.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=011402&',
        'https://www.jalan.net/yad360800/blog/entry0006774724.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=192602&',
        'https://www.jalan.net/yad378557/blog/entry0006776951.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=180802&',
        'https://www.jalan.net/yad384536/blog/entry0006779638.html?screenId=UWW3001&dateUndecided=1&minPrice=0&maxPrice=999999&rootCd=7701&callbackHistFlg=1&distCd=01&smlCd=160605&',
    ];

    console.log(targets.sort());

    const urlArr: Url[] = [];
    for (const target of targets) {
        const { result } = await ogs({
            url: target,
        });
        const url = {
            url: target,
            title: result.ogTitle,
            imageUrl: result.ogImage?.[0]?.url,
            siteName: result.ogSiteName,
        };
        urlArr.push(url);
    }
    logger.info(logPrefix + `urls=${JSON.stringify(urlArr, null, 2)}`);
    return okData(urlArr);
}
