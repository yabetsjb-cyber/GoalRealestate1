import ListingCard from '@/components/ListingCard';
import { Listing } from '@/types';
import { serverFetch } from '@/lib/server-fetch';

export const dynamic = 'force-dynamic';

async function getListings(searchParams?: any): Promise<Listing[]> {
    const params = new URLSearchParams(searchParams);
    const data = await serverFetch(`/api/listings/search?${params.toString()}`);
    return Array.isArray(data) ? data : [];
}

export default async function ListingsPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const resolvedSearchParams = await searchParams;
    const listings = await getListings(resolvedSearchParams);

    return (
        <div className="min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-black text-black dark:text-white mb-6 sm:text-5xl text-center uppercase tracking-tighter">
                    All <span className="text-blue-600">Listings</span>
                </h1>
                <div className="w-12 h-1 bg-blue-600 mx-auto mb-10 rounded-full"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {listings.map((listing) => (
                        <ListingCard key={listing.id} listing={listing} />
                    ))}
                </div>
            </div>
        </div>
    );
}
