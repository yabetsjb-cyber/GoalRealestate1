'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FaBars, FaTimes, FaSearch } from 'react-icons/fa';
import { useRouter } from 'next/navigation';

const SearchBar = ({ placeholder, className }: { placeholder: string; className?: string }) => {
    const [query, setQuery] = useState('');
    const router = useRouter();

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/listings?keywords=${encodeURIComponent(query)}`);
        }
    };

    return (
        <form onSubmit={onSubmit} className={`relative group ${className}`}>
            <input
                type="text"
                placeholder={placeholder}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm text-gray-900 font-medium placeholder:text-gray-400 group-hover:bg-white"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
        </form>
    );
};

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
        if (isSearchOpen) setIsSearchOpen(false);
    };

    const toggleSearch = () => {
        setIsSearchOpen(!isSearchOpen);
        if (isOpen) setIsOpen(false);
    };

    return (
        <nav className="bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 fixed w-full z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    <div className={`flex-shrink-0 flex items-center transition-opacity duration-300 ${isSearchOpen ? 'w-0 opacity-0 overflow-hidden' : 'w-auto opacity-100'}`}>
                        <Link href="/" className="text-lg font-bold tracking-tight text-black whitespace-nowrap">
                            Goal Marketing & Property Management
                        </Link>
                    </div>

                    {/* Mobile Search Input (Visible when toggled) */}
                    <div className={`lg:hidden flex-1 transition-all duration-300 ${isSearchOpen ? 'opacity-100 px-2' : 'max-w-0 opacity-0 overflow-hidden'}`}>
                        <SearchBar placeholder="Search properties..." className="w-full" />
                    </div>

                    <div className="hidden md:flex flex-1 max-w-lg mx-12">
                        <SearchBar placeholder="Search properties..." />
                    </div>

                    <div className="hidden lg:flex space-x-10 items-center">
                        <Link href="/" className="text-[15px] font-semibold text-gray-600 hover:text-blue-600 transition-all">
                            Home
                        </Link>
                        <Link href="/listings" className="text-[15px] font-semibold text-gray-600 hover:text-blue-600 transition-all">
                            Properties
                        </Link>
                        <Link href="/about" className="text-[15px] font-semibold text-gray-600 hover:text-blue-600 transition-all">
                            About
                        </Link>

                        <Link href="/contact" className="px-6 py-2.5 bg-blue-600 text-white text-[14px] font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 active:scale-95">
                            Contact Us
                        </Link>
                    </div>
                    <div className="lg:hidden flex items-center space-x-2">
                        <button
                            onClick={toggleSearch}
                            className={`p-2 transition-colors ${isSearchOpen ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
                        >
                            {isSearchOpen ? <FaTimes size={24} /> : <FaSearch size={24} />}
                        </button>
                        <button onClick={toggleMenu} className="p-2 text-gray-600 hover:text-blue-600 transition-colors">
                            {isOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="lg:hidden bg-white border-b border-gray-100">
                    <div className="px-6 pt-6 pb-12 space-y-4">
                        <Link href="/" onClick={toggleMenu} className="block px-4 py-3 rounded-xl text-lg font-bold text-gray-700 hover:bg-blue-50 hover:text-blue-600">
                            Home
                        </Link>
                        <Link href="/listings" onClick={toggleMenu} className="block px-4 py-3 rounded-xl text-lg font-bold text-gray-700 hover:bg-blue-50 hover:text-blue-600">
                            Properties
                        </Link>
                        <Link href="/about" onClick={toggleMenu} className="block px-4 py-3 rounded-xl text-lg font-bold text-gray-700 hover:bg-blue-50 hover:text-blue-600">
                            About Us
                        </Link>
                        <Link href="/contact" onClick={toggleMenu} className="block px-4 py-3 rounded-xl text-lg font-bold text-white bg-blue-600 text-center">
                            Contact Us
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
