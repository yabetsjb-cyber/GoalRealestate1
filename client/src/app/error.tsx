'use client';

import { useEffect } from 'react';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
            <div className="bg-red-50 p-6 rounded-3xl mb-8">
                <svg className="w-16 h-16 text-red-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
            </div>
            <h1 className="text-4xl font-black text-black tracking-tighter uppercase mb-2">
                Something went <span className="text-red-600">wrong</span>
            </h1>
            <p className="text-gray-500 font-bold max-w-md mx-auto mb-10 leading-relaxed">
                We encountered an error while trying to fetch the content. Our team has been notified.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
                <button
                    onClick={() => reset()}
                    className="bg-blue-600 text-white font-bold py-4 px-10 rounded-2xl hover:bg-blue-700 transition duration-300 shadow-lg shadow-blue-600/30 active:scale-95"
                >
                    Try Again
                </button>
                <button
                    onClick={() => window.location.href = '/'}
                    className="bg-gray-100 text-gray-900 font-bold py-4 px-10 rounded-2xl hover:bg-gray-200 transition duration-300 active:scale-95"
                >
                    Go Home
                </button>
            </div>
        </div>
    );
}
