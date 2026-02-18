'use client';

import { useState, useEffect } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { Listing } from '@/types';

interface FavoriteButtonProps {
    listing: Listing;
}

const FavoriteButton: React.FC<FavoriteButtonProps> = ({ listing }) => {
    const [isFavorite, setIsFavorite] = useState(false);

    const toggleFavorite = () => {
        setIsFavorite(!isFavorite);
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
