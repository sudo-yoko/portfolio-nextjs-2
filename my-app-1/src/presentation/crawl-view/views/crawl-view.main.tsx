'use client';

import { useEffect, useState } from 'react';

import { isOkData } from '@/presentation/_system/result/result.helpers';
import { send } from '@/presentation/crawl-view/bff/crawl-view.client';
import { LinkPreview } from '@/presentation/crawl-view/models/crawl-view.types';

export function CrawlViewer() {
    const [items, setItems] = useState<LinkPreview[]>([]);

    useEffect(() => {
        void _();
        async function _() {
            const result = await send();
            if (isOkData(result)) {
                setItems(result.data);
            }
        }
    }, []);

    return (
        <>
            {items?.map((item) => {
                return (
                    <a
                        key={item.url}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xs transition hover:shadow-md"
                    >
                        {item.imageUrl ? (
                            <div className="bg-gray-100">
                                <img
                                    src={item.imageUrl}
                                    alt=""
                                    className="bg-muted block h-24 w-40 shrink-0 rounded object-cover"
                                />
                            </div>
                        ) : (
                            <div className="flex aspect-video w-full items-center justify-center bg-gray-100 text-xs text-gray-500">
                                No Image
                            </div>
                        )}

                        <div className="flex flex-1 flex-col gap-1.5 p-3">
                            {item.title && (
                                <h2 className="line-clamp-2 text-sm font-semibold text-blue-700">
                                    {item.title}
                                </h2>
                            )}

                            {item.url && (
                                <span className="mt-auto pt-2 text-[11px] break-all text-gray-400">
                                    {item.url}
                                </span>
                            )}
                        </div>
                    </a>
                );
            })}
        </>
    );
}
