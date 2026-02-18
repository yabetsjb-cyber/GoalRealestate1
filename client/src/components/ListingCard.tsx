import Image from 'next/image';
import Link from 'next/link';
import { Listing } from '@/types';
import { FaBed, FaBath, FaRulerCombined } from 'react-icons/fa';
import { getFullImageUrl, formatPrice, formatArea } from '@/lib/utils';
import FavoriteButton from './FavoriteButton';

interface ListingCardProps {
    listing: Listing;
}

const ListingCard: React.FC<ListingCardProps> = ({ listing }) => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="relative h-52 w-full">
                <FavoriteButton listing={listing} />
                <Image
                    src={getFullImageUrl(listing.photo_main)}
                    alt={listing.title}
                    fill
                    className="object-cover"
                />
                <div className="absolute top-0 right-0 bg-blue-600 text-white px-3 py-1 m-2 rounded-md font-semibold text-sm">
                    {listing.sale_type}
                </div>
            </div>
            <div className="p-4">
                <div className="flex justify-between items-baseline gap-2">
                    <h3 className="text-lg font-bold text-gray-900 truncate">{listing.title}</h3>
                    <span className="text-base font-bold text-blue-600 shrink-0">{formatPrice(listing.price)}</span>
                </div>
                <p className="text-gray-600 mt-1 truncate">{listing.address}, {listing.city}, {listing.state}</p>
                <div className="flex justify-between items-center mt-4 text-gray-500 text-sm">
                    <span className="flex items-center gap-1"><FaBed className="text-blue-600" /> {listing.bedrooms}</span>
                    <span className="text-gray-300">|</span>
                    <span className="flex items-center gap-1"><FaBath className="text-blue-600" /> {Number(listing.bathrooms)}</span>
                    <span className="text-gray-300">|</span>
                    <span className="flex items-center gap-1"><FaRulerCombined className="text-blue-600" /> {formatArea(listing.sqft)}</span>
                </div>
                <div className="mt-4">
                    <Link href={`/listings/${listing.slug}`} className="block w-full text-center bg-gray-900 text-white py-2 rounded-md hover:bg-gray-800 transition duration-300">
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ListingCard;
