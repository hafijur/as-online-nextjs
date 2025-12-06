import Image from 'next/image';
import Link from 'next/link';

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
            {/* Hero Section */}
            <section className="relative py-16 md:py-24 bg-gradient-to-r from-orange-600 to-orange-500 text-white overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -mr-48 -mt-48"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full -ml-48 -mb-48"></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
                    <p className="text-lg text-orange-100 max-w-2xl mx-auto">
                        Have questions? We&apos;d love to hear from you. Contact us through any channel below.
                    </p>
                </div>
            </section>

            {/* Care Values Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900">Our Values</h2>
                        <p className="text-gray-600 mt-2">How we serve you</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Listen */}
                        <div className="text-center group">
                            <div className="flex justify-center mb-6">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-orange-100 rounded-full scale-0 group-hover:scale-125 transition-transform duration-300"></div>
                                    <div className="relative w-20 h-20 flex items-center justify-center bg-orange-500 rounded-full text-white text-4xl group-hover:bg-orange-600 transition-colors">
                                        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v2a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm14 1a1 1 0 11-2 0 1 1 0 012 0z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">We Listen</h3>
                            <p className="text-gray-600">We carefully understand your needs and concerns</p>
                        </div>

                        {/* Care */}
                        <div className="text-center group">
                            <div className="flex justify-center mb-6">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-orange-100 rounded-full scale-0 group-hover:scale-125 transition-transform duration-300"></div>
                                    <div className="relative w-20 h-20 flex items-center justify-center bg-orange-500 rounded-full text-white text-4xl group-hover:bg-orange-600 transition-colors">
                                        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">We Care</h3>
                            <p className="text-gray-600">Your satisfaction is our priority always</p>
                        </div>

                        {/* Solve */}
                        <div className="text-center group">
                            <div className="flex justify-center mb-6">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-orange-100 rounded-full scale-0 group-hover:scale-125 transition-transform duration-300"></div>
                                    <div className="relative w-20 h-20 flex items-center justify-center bg-orange-500 rounded-full text-white text-4xl group-hover:bg-orange-600 transition-colors">
                                        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 10l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">We Solve</h3>
                            <p className="text-gray-600">We provide quick and effective solutions</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Channels Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Choose your preferred channel to <span className="text-orange-600">reach us</span>
                        </h2>
                        <p className="text-xl text-gray-600">via Email, Phone or Messenger. We are here for you</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        {/* Call Us Card */}
                        <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100 hover:border-orange-200 overflow-hidden">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-orange-100 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-300"></div>

                            <div className="relative z-10">
                                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg mb-4 text-white">
                                    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.482 1.448.949 2.922 1.518 4.031a7 7 0 004.471 4.471c1.109.569 2.583 1.036 4.031 1.518l.773-1.548a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Call Us</h3>
                                <p className="text-gray-600 mb-4">Available 24/7 for your queries</p>
                                <div className="space-y-2">
                                    <a href="tel:+8801732520606" className="block text-2xl font-bold text-orange-600 hover:text-orange-700 transition-colors">
                                        01732520606
                                    </a>
                                    <p className="text-xs text-gray-500">Primary Line</p>
                                </div>
                            </div>
                        </div>

                        {/* Mail Us Card */}
                        <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100 hover:border-orange-200 overflow-hidden">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-orange-100 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-300"></div>

                            <div className="relative z-10">
                                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg mb-4 text-white">
                                    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 6a1 1 0 011-1h12a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zm0 8a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Email Us</h3>
                                <p className="text-gray-600 mb-4">We&apos;ll respond within 24 hours</p>
                                <a href="mailto:asonlinesherpur@gmail.com" className="text-orange-600 hover:text-orange-700 font-semibold break-all transition-colors">
                                    asonlinesherpur@gmail.com
                                </a>
                            </div>
                        </div>

                        {/* Messenger Card */}
                        <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100 hover:border-orange-200 overflow-hidden">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-orange-100 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-300"></div>

                            <div className="relative z-10">
                                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg mb-4 text-white">
                                    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Messenger</h3>
                                <p className="text-gray-600 mb-4">Quick reply on Facebook Messenger</p>
                                <a
                                    href="https://web.facebook.com/messages/t/1377275255914229"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block px-4 py-2 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-colors"
                                >
                                    Send Message
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Additional Contact Info */}
                    <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl p-8 border border-orange-200">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Visit Us</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <p className="text-gray-700 text-lg mb-2">
                                    <span className="font-semibold">Address:</span>
                                </p>
                                <p className="text-gray-600 leading-relaxed">
                                    Munshi Bazar, Sherpur Town<br />
                                    Sherpur - 2100<br />
                                    Bangladesh
                                </p>
                            </div>
                            <div>
                                <p className="text-gray-700 text-lg mb-2">
                                    <span className="font-semibold">Business Hours:</span>
                                </p>
                                <p className="text-gray-600 leading-relaxed">
                                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                                    Saturday: 10:00 AM - 4:00 PM<br />
                                    Sunday: Closed
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to Get Started?</h2>
                    <p className="text-gray-600 text-lg mb-8">Join thousands of satisfied customers enjoying fast and reliable internet</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/packages"
                            className="px-8 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-lg hover:shadow-lg hover:from-orange-600 hover:to-orange-700 transition-all"
                        >
                            View Plans
                        </Link>
                        <a
                            href="https://shop.bkash.com/a-s-online1rm49791/paymentlink"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-3 border-2 border-orange-600 text-orange-600 font-semibold rounded-lg hover:bg-orange-50 transition-all"
                        >
                            Make Payment
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
