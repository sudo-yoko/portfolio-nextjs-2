export type Logger = {
    log: (...data: Parameters<typeof console.log>) => void;
    error: (...data: Parameters<typeof console.error>) => void;
    debug: (...data: Parameters<typeof console.debug>) => void;
};

export function createLogger(debug: boolean) {
    return {
        log: (...data: Parameters<typeof console.log>) => {
            console.log(...data);
        },
        error: (...data: Parameters<typeof console.error>) => {
            console.error(...data);
        },
        debug: (...data: Parameters<typeof console.debug>) => {
            if (debug) {
                console.debug(...data);
            }
        },
    };
}

export const logger: Logger = createLogger(false);
