'use client';

import Image from 'next/image';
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
                        <div className="relative flex h-72 w-96 max-w-full items-center justify-center overflow-hidden rounded bg-gray-100">
                            {item.imageUrl ? (
                                <Image
                                    src={item.imageUrl}
                                    alt=""
                                    fill
                                    sizes="(max-width: 640px) 100vw, 384px"
                                    className="object-cover"
                                />
                            ) : (
                                <span className="text-xs text-gray-500">No Image</span>
                            )}
                        </div>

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
