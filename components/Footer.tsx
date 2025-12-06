import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
    return (
        <footer className="bg-gray-100 pt-12 pb-6">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* Left Column - Company Info */}
                    <div className="md:col-span-2">
                        <div className="flex items-start gap-4 mb-4">
                            <Image
                                src="/images/logo.png"
                                alt="AS Online Logo"
                                width={120}
                                height={48}
                                className="h-12 w-auto"
                            />
                            <div>
                                <h2 className="text-2xl font-semibold text-gray-900 mb-2">A.S Online</h2>
                                <p className="text-gray-600">Munshi bazar, Sherpur Town, Sherpur-2100</p>
                            </div>
                        </div>

                        <div className="mt-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-2">QUALITY POLICY</h3>
                            <p className="text-gray-600">
                                Facilitate seamless information flow through innovative ICT Infrastructure and services.
                            </p>
                        </div>
                    </div>

                    {/* Right Column - Contact Us */}
                    <div>
                        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3">
                                <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-orange-100 rounded-full">
                                    <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                <a href="tel:+8801732520606" className="text-gray-600 hover:text-orange-600">
                                    01732520606
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-orange-100 rounded-full">
                                    <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <a href="mailto:asonlinesherpur@gmail.com" className="text-gray-600 hover:text-orange-600">
                                    asonlinesherpur@gmail.com
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-orange-100 rounded-full">
                                    <svg className="w-4 h-4 text-orange-600" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                    </svg>
                                </div>
                                <a href="https://www.facebook.com/support.asonline" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-orange-600">
                                    FB/support.asonline
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Copyright */}
                <div className="border-t border-gray-300 pt-6 text-center">
                    <p className="text-gray-600 text-sm">
                        &copy; {new Date().getFullYear()} A.S Online. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
