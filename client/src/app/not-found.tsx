import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
            <div className="bg-blue-50 p-6 rounded-3xl mb-8">
                <svg className="w-16 h-16 text-blue-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>
            <h1 className="text-4xl font-black text-black tracking-tighter uppercase mb-2">
                Page <span className="text-blue-600">Not Found</span>
            </h1>
            <p className="text-gray-500 font-bold max-w-md mx-auto mb-10 leading-relaxed">
                The page you&apos;re looking for doesn&apos;t exist or has been moved.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
                <Link
                    href="/"
                    className="bg-blue-600 text-white font-bold py-4 px-10 rounded-2xl hover:bg-blue-700 transition duration-300 shadow-lg shadow-blue-600/30 active:scale-95"
                >
                    Go Home
                </Link>
                <Link
                    href="/listings"
                    className="bg-gray-100 text-gray-900 font-bold py-4 px-10 rounded-2xl hover:bg-gray-200 transition duration-300 active:scale-95"
                >
                    Browse Properties
                </Link>
            </div>
        </div>
    );
}
