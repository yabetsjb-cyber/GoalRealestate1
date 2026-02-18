'use client';

import { useRouter } from 'next/navigation';

const Hero = () => {
    const router = useRouter();

    return (
        <section className="relative h-[600px] flex items-center justify-center">
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2053&q=80"
                    alt="Real Estate Background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black opacity-50"></div>
            </div>

            <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">

                <div className="inline-block bg-blue-600/20 border-2 border-blue-500 px-8 py-4 rounded-2xl mb-12 backdrop-blur-sm">
                    <p className="text-xl md:text-2xl text-white font-bold">
                        We don't sell what we don't believe in! <br />
                        የማናምንበትን አንሸጥም!
                    </p>
                </div>
                <div className="flex justify-center space-x-4">
                    <button
                        onClick={() => router.push('/listings')}
                        className="bg-blue-600 text-white px-8 py-3 rounded-md font-bold hover:bg-blue-700 transition duration-300"
                    >
                        Browse Properties
                    </button>
                    <button
                        onClick={() => router.push('/contact')}
                        className="bg-white text-blue-600 px-8 py-3 rounded-md font-bold hover:bg-gray-100 transition duration-300"
                    >
                        Contact Us
                    </button>
                </div>
            </div>
        </section >
    );
};

export default Hero;
