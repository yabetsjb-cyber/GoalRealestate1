import { notFound } from 'next/navigation';
import { formatPrice, formatArea } from '@/lib/utils';
import { CONTACT_INFO } from '@/lib/constants';
import ImageGallery from '@/components/ImageGallery';
import { serverFetch } from '@/lib/server-fetch';

export const dynamic = 'force-dynamic';

async function getListing(slug: string) {
    return serverFetch(`/api/listings/${slug}/`);
}

export default async function ListingDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const listing = await getListing(slug);

    if (!listing) {
        notFound();
    }

    const photos = [
        listing.photo_1, listing.photo_2, listing.photo_3,
        listing.photo_4, listing.photo_5, listing.photo_6,
        listing.photo_7, listing.photo_8, listing.photo_9, listing.photo_10
    ].filter(photo => photo);

    return (
        <div className="flex flex-col lg:flex-row h-[calc(100vh-80px)] overflow-hidden bg-white">
            {/* Left Panel: Interactive Image Gallery */}
            <ImageGallery
                mainImage={listing.photo_main}
                additionalImages={photos}
                title={listing.title}
                saleType={listing.sale_type}
            />

            {/* Right Panel: Details & Contact */}
            <div className="w-full lg:w-2/5 h-1/2 lg:h-full overflow-y-auto bg-white border-l border-gray-50 custom-scrollbar">
                <div className="p-8 md:p-10 max-w-2xl mx-auto space-y-10 min-h-full flex flex-col">

                    {/* Header */}
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <h1 className="text-4xl font-black text-gray-900 tracking-tight leading-[1.1]">{listing.title}</h1>
                            <div className="flex items-center gap-2 text-gray-500 font-semibold text-sm">
                                <div className="p-1.5 bg-gray-100 rounded-lg">
                                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                </div>
                                {listing.address}, {listing.city}
                            </div>
                        </div>
                        <div className="flex items-center justify-between pt-2">
                            <span className="text-3xl font-black text-blue-600 tracking-tighter">{formatPrice(listing.price)}</span>
                        </div>
                    </div>

                    {/* Key Stats Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[
                            { label: 'Bedrooms', val: listing.bedrooms, icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 112 0v4a1 1 0 001 1m-6 0h6' },
                            { label: 'Bathrooms', val: Number(listing.bathrooms), icon: 'M8 14v20c0 4.418 7.163 8 16 8h1.053c8.837 0 16-3.582 16-8V14M8 14c0 4.418 7.163 8 16 8h1.053c8.837 0 16-3.582 16-8M8 14c0-4.418 7.163-8 16-8h1.053c8.837 0 16 3.582 16 8' },
                            { label: 'Area m²', val: formatArea(listing.sqft).replace(' m²', ''), icon: 'M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4' },
                            { label: 'Home Type', val: listing.home_type, icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' }
                        ].map((stat, i) => (
                            <div key={i} className="flex flex-col p-4 bg-gray-50/50 rounded-2xl border border-gray-100/50 hover:bg-blue-50/30 transition-all duration-300">
                                <svg className="w-5 h-5 text-blue-500 mb-2 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={stat.icon}></path>
                                </svg>
                                <div className="text-lg font-black text-gray-900">{stat.val}</div>
                                <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* Features List */}
                    {listing.features && listing.features.trim() && (() => {
                        const featureList = listing.features
                            .split(',')
                            .map((f: string) => f.trim())
                            .filter(Boolean);
                        return featureList.length > 0 ? (
                            <div className="space-y-4">
                                <h3 className="text-lg font-black text-gray-900 uppercase tracking-widest text-[11px]">Property Features</h3>
                                <div className="grid grid-cols-2 gap-y-3 gap-x-6">
                                    {featureList.map((feature: string, idx: number) => (
                                        <div key={idx} className="flex items-center gap-3 text-sm font-semibold text-gray-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                                            {feature}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : null;
                    })()}

                    {/* Description Section */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-black text-gray-900 uppercase tracking-widest text-[11px]">Property Description</h3>
                        <div className="bg-gray-50/80 p-6 rounded-3xl border border-gray-100 leading-relaxed text-gray-600 text-sm font-medium italic">
                            {listing.description}
                        </div>
                    </div>

                    {/* Action Card */}
                    <div className="mt-auto">
                        <div className="relative p-8 rounded-[2.5rem] bg-gray-900 text-white overflow-hidden shadow-2xl">
                            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl"></div>

                            <div className="relative z-10 text-center space-y-6">
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-black tracking-tight">Ready to view this home?</h3>
                                    <p className="text-gray-400 text-sm font-medium">Connect with our team to get priority access and professional guidance.</p>
                                </div>

                                <div className="flex flex-col gap-3">
                                    <a
                                        href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=I'm interested in ${listing.title}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-2xl font-bold text-md transition-all shadow-lg shadow-blue-600/30 active:scale-95 group"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="group-hover:rotate-12 transition-transform" viewBox="0 0 16 16">
                                            <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
                                        </svg>
                                        Chat on WhatsApp
                                    </a>
                                    <div className="flex items-center justify-center gap-6 pt-2">
                                        <div className="flex flex-col items-center">
                                            <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Office</span>
                                            <span className="text-xs font-semibold">{CONTACT_INFO.phones[2]}</span>
                                        </div>
                                        <div className="w-[1px] h-4 bg-gray-800"></div>
                                        <div className="flex flex-col items-center">
                                            <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Status</span>
                                            <span className="text-xs font-semibold text-green-500">Available</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
