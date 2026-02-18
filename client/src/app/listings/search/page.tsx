import ListingCard from '@/components/ListingCard';
import { Listing } from '@/types';
import Link from 'next/link';
import { serverFetch } from '@/lib/server-fetch';

export const dynamic = 'force-dynamic';

async function searchListings(searchParams: { [key: string]: string | string[] | undefined }): Promise<Listing[]> {
    const query = new URLSearchParams();
    Object.entries(searchParams).forEach(([key, value]) => {
        if (value) {
            query.append(key, Array.isArray(value) ? value[0] : value);
        }
    });

    const data = await serverFetch(`/api/listings/search?${query.toString()}`);
    return Array.isArray(data) ? data : [];
}

export default async function SearchResultsPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const params = await searchParams;
    const listings = await searchListings(params);

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Search Results
                    </h1>
                    <Link href="/listings" className="text-blue-600 hover:text-blue-700 font-semibold">
                        Clear All Filters
                    </Link>
                </div>

                {listings.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {listings.map((listing) => (
                            <ListingCard key={listing.id} listing={listing} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-lg shadow-sm">
                        <h3 className="text-2xl font-bold text-gray-800">No properties found</h3>
                        <p className="text-gray-500 mt-2">Try adjusting your search filters to find what you're looking for.</p>
                        <Link href="/" className="mt-8 inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-md hover:bg-blue-700 transition duration-300">
                            Go Back Home
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
