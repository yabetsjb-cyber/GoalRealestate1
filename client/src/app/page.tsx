import Hero from '@/components/Hero';
import ListingCard from '@/components/ListingCard';
import Testimonials from '@/components/Testimonials';
import { Listing } from '@/types';
import Link from 'next/link';
import { serverFetch } from '@/lib/server-fetch';

export const dynamic = 'force-dynamic';

async function getFeaturedListings(): Promise<Listing[]> {
  const data = await serverFetch('/api/listings/');
  if (!data || !Array.isArray(data)) return [];
  return data.slice(0, 3);
}

export default async function Home() {
  const featuredListings = await getFeaturedListings();

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 px-4">
            <h2 className="text-4xl font-black text-black dark:text-white sm:text-6xl tracking-tighter mb-4 uppercase">
              Latest <span className="text-blue-600">Listings</span>
            </h2>
            <div className="w-16 h-1.5 bg-blue-600 mx-auto mb-6 rounded-full"></div>
            <p className="max-w-2xl mx-auto text-xl font-bold text-gray-800 dark:text-gray-200 leading-tight">
              Explore our most recent additions to the market.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/listings"
              className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-md hover:bg-blue-700 transition duration-300"
            >
              View More Listings
            </Link>
          </div>
        </div>
      </section>

      <Testimonials />
    </div>
  );
}
