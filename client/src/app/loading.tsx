export default function Loading() {
    return (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm z-50">
            <div className="relative w-20 h-20">
                <div className="absolute inset-0 border-4 border-blue-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
            </div>
            <h2 className="mt-6 text-xl font-black text-black tracking-tighter uppercase animate-pulse">
                Goal <span className="text-blue-600">Marketing</span>
            </h2>
            <p className="mt-2 text-sm font-bold text-gray-500 uppercase tracking-widest">
                Loading Excellence...
            </p>
        </div>
    );
}
