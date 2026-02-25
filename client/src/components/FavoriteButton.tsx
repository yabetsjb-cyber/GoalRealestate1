'use client';

import { useState, useEffect } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { Listing } from '@/types';

const STORAGE_KEY = 'favorites';

function getFavoriteIds(): number[] {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]').map((l: Listing) => l.id);
    } catch {
        return [];
    }
}

function addFavorite(listing: Listing): void {
    try {
        const stored: Listing[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        if (!stored.find((l) => l.id === listing.id)) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify([...stored, listing]));
        }
    } catch { /* ignore */ }
}

function removeFavorite(listingId: number): void {
    try {
        const stored: Listing[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stored.filter((l) => l.id !== listingId)));
    } catch { /* ignore */ }
}

interface FavoriteButtonProps {
    listing: Listing;
}

const FavoriteButton: React.FC<FavoriteButtonProps> = ({ listing }) => {
    const [isFavorite, setIsFavorite] = useState(false);

    // Read from localStorage on mount (after hydration — avoids SSR mismatch)
    useEffect(() => {
        setIsFavorite(getFavoriteIds().includes(listing.id));
    }, [listing.id]);

    const toggleFavorite = () => {
        if (isFavorite) {
            removeFavorite(listing.id);
            setIsFavorite(false);
        } else {
            addFavorite(listing);
            setIsFavorite(true);
        }
    };

    return (
        <button
            onClick={toggleFavorite}
            className="absolute top-2 left-2 p-2 bg-white/80 rounded-full shadow-md hover:bg-white transition-colors duration-300 z-10"
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
            {isFavorite ? (
                <FaHeart className="text-red-500" size={20} />
            ) : (
                <FaRegHeart className="text-gray-600" size={20} />
            )}
        </button>
    );
};

export default FavoriteButton;
