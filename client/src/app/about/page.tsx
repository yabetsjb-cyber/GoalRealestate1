import type { Metadata } from 'next';
import { CONTACT_INFO } from '@/lib/constants';

export const metadata: Metadata = {
    title: 'About Us | Goal Marketing',
    description: 'Learn about Goal Marketing, Addis Ababa premier real estate agency.',
};

export default function AboutPage() {
    return (
        <div className="min-h-[calc(100vh-80px)] bg-white dark:bg-gray-900">
            <div className="max-w-4xl mx-auto px-6 py-20">
                <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-10 border-b-4 border-blue-600 pb-4">
                    About Us
                </h1>

                <div className="space-y-10">
                    <section>
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 italic leading-relaxed">
                            "We don't sell what we don't believe in!" — የማናምንበትን አንሸጥም!
                        </p>
                    </section>

                    <section className="space-y-6">
                        <p className="text-xl text-gray-800 dark:text-gray-200 leading-relaxed">
                            Goal Marketing is a leading real estate agency based in Addis Ababa, Ethiopia. We specialize in helping our clients find the perfect homes, apartments, and commercial spaces with absolute transparency.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Our Mission</h2>
                        <p className="text-xl text-gray-800 dark:text-gray-200 leading-relaxed">
                            Our mission is to provide transparent and professional real estate services. We believe in building lasting relationships with our clients through honesty and deep market knowledge. We treat every transaction as if it were for our own family.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Why Choose Us</h2>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-4">
                                <div className="mt-1.5 w-3 h-3 bg-blue-600 rounded-full flex-shrink-0"></div>
                                <p className="text-xl text-gray-800 dark:text-gray-200">
                                    <strong className="text-gray-900 dark:text-white">Integrity:</strong> We only represent properties that meet our rigorous quality standards.
                                </p>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="mt-1.5 w-3 h-3 bg-blue-600 rounded-full flex-shrink-0"></div>
                                <p className="text-xl text-gray-800 dark:text-gray-200">
                                    <strong className="text-gray-900 dark:text-white">Local Expertise:</strong> Unmatched knowledge of Addis Ababa's growing market.
                                </p>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="mt-1.5 w-3 h-3 bg-blue-600 rounded-full flex-shrink-0"></div>
                                <p className="text-xl text-gray-800 dark:text-gray-200">
                                    <strong className="text-gray-900 dark:text-white">Global Support:</strong> Secure and transparent processes for the Ethiopian Diaspora.
                                </p>
                            </li>
                        </ul>
                    </section>

                    <section className="bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl border border-gray-100 dark:border-gray-700">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Contact Info</h2>
                        <div className="space-y-4 text-xl text-gray-800 dark:text-gray-200">
                            <p><strong>Address:</strong> {CONTACT_INFO.address}</p>
                            <p><strong>Email:</strong> {CONTACT_INFO.email}</p>
                            <p><strong>Phone:</strong> {CONTACT_INFO.phones[0]}</p>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
