
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="text-2xl font-bold mb-4 block">
                            Goal Real Estate
                        </Link>
                        <p className="text-gray-400 max-w-md">
                            Goal Real Estate Marketing & Property Management. <br />
                            We don't sell what we don't believe in! <br />
                            የማናምንበትን አንሸጥም!
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
                            <li><Link href="/listings" className="text-gray-400 hover:text-white transition-colors">Properties</Link></li>
                            <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-bold mb-4">Contact Info</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>Addis Ababa, Ethiopia</li>
                            <li>+251 900 000 000</li>
                            <li>info@goalmarketing.com</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Goal Marketing. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
