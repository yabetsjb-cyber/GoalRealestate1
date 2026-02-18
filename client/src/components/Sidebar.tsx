'use client';

import Link from 'next/link';
import { FaBuilding, FaHome, FaMountain, FaSearch } from 'react-icons/fa';
import { usePathname, useSearchParams } from 'next/navigation';
import { useState } from 'react';

const categories = [
    { name: 'All Properties', icon: FaHome, value: '' },
    { name: 'Apartment', icon: FaBuilding, value: 'Apartment' },
    { name: 'Vila', icon: FaHome, value: 'House' },
    { name: 'Lands', icon: FaMountain, value: 'Land' },
];

const Sidebar = () => {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [isExpanded, setIsExpanded] = useState(false);
    const [isLocked, setIsLocked] = useState(false);

    const currentHomeType = searchParams.get('home_type');

    const handleMouseEnter = () => !isLocked && setIsExpanded(true);
    const handleMouseLeave = () => !isLocked && setIsExpanded(false);
    const handleToggleLock = () => {
        const nextLocked = !isLocked;
        setIsLocked(nextLocked);
        setIsExpanded(nextLocked);
    };

    return (
        <aside
            className="fixed left-0 top-[56%] -translate-y-1/2 z-40 hidden lg:flex flex-col items-start"
            onMouseLeave={handleMouseLeave}
        >
            {/* The "Dots" Trigger */}
            <button
                onMouseEnter={handleMouseEnter}
                onClick={handleToggleLock}
                className={`ml-4 w-12 h-20 bg-white shadow-xl shadow-black/5 border border-gray-100 rounded-2xl flex flex-col items-center justify-center space-y-2 transition-all duration-500 hover:bg-gray-50 group ${isExpanded ? 'opacity-0 -translate-x-full pointer-events-none' : 'opacity-100'
                    }`}
            >
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full group-hover:scale-125 transition-transform" />
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
            </button>

            {/* The Actual Panel */}
            <div
                className={`absolute left-0 top-1/2 -translate-y-1/2 transition-all duration-500 ease-in-out flex flex-col ${isExpanded ? 'translate-x-0 opacity-100 pointer-events-auto' : '-translate-x-full opacity-0 pointer-events-none'
                    }`}
                style={{
                    width: '230px',
                    boxShadow: isExpanded ? '20px 0 60px -15px rgba(0,0,0,0.1)' : 'none'
                }}
            >
                <div className="h-fit py-6 mx-3 bg-white/95 backdrop-blur-2xl border border-gray-100 rounded-[2rem] px-4 overflow-hidden flex flex-col">
                    <div className="flex flex-col items-center mb-6 cursor-pointer" onClick={handleToggleLock}>
                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center mb-2 shadow-lg shadow-blue-600/20">
                            <FaSearch className="text-white text-lg" />
                        </div>
                        <h3 className="text-[10px] font-black text-gray-900 uppercase tracking-[0.2em] whitespace-nowrap">
                            Categories
                        </h3>
                    </div>

                    <nav className="space-y-2 flex-1">
                        {categories.map((cat, idx) => {
                            const isActive = currentHomeType === cat.value || (!currentHomeType && cat.value === '');
                            const href = cat.value ? `/listings?home_type=${cat.value}` : '/listings';

                            return (
                                <Link
                                    key={cat.name}
                                    href={href}
                                    className={`flex items-center space-x-3 px-4 py-3 transition-all duration-500 rounded-xl group/item relative ${isActive
                                            ? 'bg-blue-600 text-white shadow-lg'
                                            : 'text-gray-500 hover:bg-gray-50 hover:text-blue-600'
                                        }`}
                                    style={{ transitionDelay: isExpanded ? `${idx * 40}ms` : '0ms' }}
                                >
                                    <cat.icon className={`text-xl flex-shrink-0 transition-transform duration-500 ${isActive ? 'scale-110' : 'group-hover/item:scale-110'
                                        }`} />
                                    <span className="font-bold text-[14px] whitespace-nowrap">
                                        {cat.name}
                                    </span>
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col items-center">
                        <button
                            onClick={handleToggleLock}
                            className={`flex items-center justify-center space-x-2 px-4 py-2 rounded-full transition-all text-[10px] font-black uppercase tracking-widest ${isLocked ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'
                                }`}
                        >
                            <span>{isLocked ? '🔒 Locked' : '🔓 Click to Lock'}</span>
                        </button>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
