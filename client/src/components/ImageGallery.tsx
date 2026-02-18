'use client';

import { useState } from 'react';
import Image from 'next/image';
import { getFullImageUrl } from '@/lib/utils';

interface ImageGalleryProps {
    mainImage: string;
    additionalImages: (string | null)[];
    title: string;
    saleType: string;
}

export default function ImageGallery({ mainImage, additionalImages, title, saleType }: ImageGalleryProps) {
    // Combine all available images into one array, filter out nulls/undefineds, and ensure uniqueness
    const allImages = Array.from(new Set([
        mainImage,
        ...additionalImages.filter((img): img is string => !!img)
    ]));
    const [selectedImage, setSelectedImage] = useState(mainImage);
    const [isTransitioning, setIsTransitioning] = useState(false);

    const handleImageSelect = (photo: string) => {
        if (photo === selectedImage) return;
        setIsTransitioning(true);
        setTimeout(() => {
            setSelectedImage(photo);
            setIsTransitioning(false);
        }, 200);
    };

    return (
        <div className="w-full lg:w-3/5 h-[50vh] lg:h-full relative flex flex-col bg-gray-50 group">
            {/* Main Image Viewport */}
            <div className="flex-1 relative w-full h-full overflow-hidden">
                <div
                    className={`relative w-full h-full transition-all duration-300 ease-in-out ${isTransitioning ? 'opacity-0 scale-95 blur-sm' : 'opacity-100 scale-100 blur-0'
                        }`}
                >
                    <Image
                        src={getFullImageUrl(selectedImage)}
                        alt={title}
                        fill
                        className="object-contain p-4 transition-transform duration-700 hover:scale-105"
                        priority
                    />
                </div>

                {/* Badge Overlay */}
                <div className="absolute top-6 right-6 z-10">
                    <div className="bg-blue-600/90 backdrop-blur-md text-white px-5 py-2.5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl border border-white/20 select-none">
                        {saleType}
                    </div>
                </div>

                {/* Navigation Arrows (Optional but nice) */}
                {allImages.length > 1 && (
                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                            onClick={() => {
                                const index = allImages.indexOf(selectedImage);
                                const nextIndex = (index - 1 + allImages.length) % allImages.length;
                                handleImageSelect(allImages[nextIndex]);
                            }}
                            className="p-3 rounded-full bg-white/80 backdrop-blur-md text-gray-900 shadow-lg pointer-events-auto hover:bg-white transition-all active:scale-90"
                            aria-label="Previous image"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"></path></svg>
                        </button>
                        <button
                            onClick={() => {
                                const index = allImages.indexOf(selectedImage);
                                const nextIndex = (index + 1) % allImages.length;
                                handleImageSelect(allImages[nextIndex]);
                            }}
                            className="p-3 rounded-full bg-white/80 backdrop-blur-md text-gray-900 shadow-lg pointer-events-auto hover:bg-white transition-all active:scale-90"
                            aria-label="Next image"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 15l7-7-7-7"></path></svg>
                        </button>
                    </div>
                )}
            </div>

            {/* Thumbnails Strip */}
            {allImages.length > 1 && (
                <div className="h-28 min-h-[112px] bg-white border-t border-gray-100 overflow-x-auto flex items-center gap-3 px-6 py-4 scrollbar-hide">
                    {allImages.map((photo, index) => (
                        <div
                            key={index}
                            onClick={() => handleImageSelect(photo)}
                            className={`relative h-20 w-32 flex-shrink-0 cursor-pointer rounded-xl overflow-hidden transition-all duration-300 ${selectedImage === photo
                                ? 'ring-4 ring-blue-600/30 border-2 border-blue-600 shadow-lg'
                                : 'border-2 border-transparent opacity-60 hover:opacity-100 hover:scale-105'
                                }`}
                        >
                            <Image
                                src={getFullImageUrl(photo)}
                                alt={`View ${index + 1}`}
                                fill
                                className="object-cover"
                            />
                            {selectedImage === photo && (
                                <div className="absolute inset-0 bg-blue-600/10 flex items-center justify-center">
                                    <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
