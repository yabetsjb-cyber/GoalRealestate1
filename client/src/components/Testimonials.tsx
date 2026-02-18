'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Testimonial } from '@/types';
import { getFullImageUrl } from '@/lib/utils';

const Testimonials = () => {
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

    useEffect(() => {
        const fetchTestimonials = async () => {
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
                const res = await fetch(`${apiUrl}/api/testimonials/`);
                const data = await res.json();
                setTestimonials(data);
            } catch (err) {
                console.error(err);
            }
        };

        fetchTestimonials();
    }, []);

    if (testimonials.length === 0) return null;

    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-12">
                    What Our Clients Say
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((t) => (
                        <div key={t.id} className="bg-gray-50 p-8 rounded-xl shadow-sm border border-gray-100 italic text-gray-600 relative">
                            <p className="mb-6 relative z-10">"{t.comment}"</p>
                            <div className="flex items-center justify-center space-x-4">
                                {t.photo && (
                                    <div className="relative h-12 w-12 rounded-full overflow-hidden">
                                        <Image src={getFullImageUrl(t.photo)} alt={t.name} fill className="object-cover" />
                                    </div>
                                )}
                                <div className="text-left not-italic">
                                    <h4 className="text-gray-900 font-bold">{t.name}</h4>
                                    <p className="text-sm text-gray-500">{t.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
