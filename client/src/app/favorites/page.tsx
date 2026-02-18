'use client';

import { useState, useEffect } from 'react';
import ListingCard from '@/components/ListingCard';
import { Listing } from '@/types';
import Link from 'next/link';

export default function FavoritesPage() {
    const [favorites, setFavorites] = useState<Listing[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        setFavorites(storedFavorites);
        setLoading(false);
    }, []);

    // Listen for storage changes in other tabs
    useEffect(() => {
        const handleStorageChange = () => {
            const storedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
            setFavorites(storedFavorites);
        };
        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen py-24">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4 sm:text-6xl font-display">
                        Your <span className="text-blue-600">Favorites</span>
                    </h1>
                    <p className="text-xl text-gray-500">All the premium properties you've saved for future consideration.</p>
                </div>

                {favorites.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {favorites.map((listing) => (
                            <ListingCard key={listing.id} listing={listing} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-lg shadow-sm">
                        <h3 className="text-2xl font-bold text-gray-800">No favorites yet</h3>
                        <p className="text-gray-500 mt-2">Browse our listings and click the heart icon to save properties you love.</p>
                        <Link href="/listings" className="mt-8 inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-md hover:bg-blue-700 transition duration-300">
                            Explore Listings
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
