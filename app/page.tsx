'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import StatsSection from '@/components/StatsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import FAQSection from '@/components/FAQSection';
import CTASection from '@/components/CTASection';

const images = [
    '/images/image_1.jpg',
    '/images/image_2.jpg',
    '/images/image_3.jpg',
    '/images/image_4.jpg',
    '/images/image_5.jpg',
];

export default function Home() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % images.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const goToSlide = (index: number) => {
        setCurrentSlide(index);
    };

    return (
        <div className="min-h-screen">
            {/* Hero Slider */}
            <section className="relative h-[300px] md:h-[500px] lg:h-[600px] overflow-hidden group">
                {images.map((image, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'
                            }`}
                    >
                        <Image
                            src={image}
                            alt={`Slider ${index + 1}`}
                            fill
                            className="object-cover"
                            priority={index === 0}
                        />
                        <div className="absolute inset-0 bg-black/20"></div>
                    </div>
                ))}

                {/* Navigation Arrows */}
                <button
                    onClick={() =>
                        setCurrentSlide((prev) => (prev - 1 + images.length) % images.length)
                    }
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 hover:bg-white text-gray-900 p-2 rounded-full"
                    aria-label="Previous slide"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <button
                    onClick={() =>
                        setCurrentSlide((prev) => (prev + 1) % images.length)
                    }
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 hover:bg-white text-gray-900 p-2 rounded-full"
                    aria-label="Next slide"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>

                {/* Slider Dots */}
                <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`transition-all duration-300 rounded-full ${index === currentSlide
                                ? 'bg-orange-600 w-8 h-3'
                                : 'bg-white/60 hover:bg-white w-3 h-3'
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </section>

            {/* Services Section */}
            <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-orange-600 font-semibold text-sm uppercase tracking-wide">Premium Services</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
                            What We <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">Offer</span>
                        </h2>
                        <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
                            High-speed, reliable internet solutions tailored for your business and residential needs
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Service Box 1 */}
                        <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100 hover:border-orange-200 overflow-hidden">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-100 to-orange-50 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-300"></div>

                            <div className="relative z-10">
                                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg mb-4 text-white text-2xl">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.482 1.448.949 2.922 1.518 4.031a7 7 0 004.471 4.471c1.109.569 2.583 1.036 4.031 1.518l.773-1.548a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">Corporate Internet</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    We help our clients build, connect, operate and maintain their office network. We ensure the best quality services with 99.9% uptime guarantee.
                                </p>
                            </div>
                        </div>

                        {/* Service Box 2 */}
                        <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100 hover:border-orange-200 overflow-hidden">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-100 to-orange-50 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-300"></div>

                            <div className="relative z-10">
                                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg mb-4 text-white text-2xl">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">Home Internet</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    A.S Online provides easy solutions for Small Office and House Office users with high quality bandwidth and unlimited download speed.
                                </p>
                            </div>
                        </div>

                        {/* Service Box 3 */}
                        <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100 hover:border-orange-200 overflow-hidden">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-100 to-orange-50 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-300"></div>

                            <div className="relative z-10">
                                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg mb-4 text-white text-2xl">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.482 1.448.949 2.922 1.518 4.031a7 7 0 004.471 4.471c1.109.569 2.583 1.036 4.031 1.518l.773-1.548a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">24/7 Support</h3>
                                <div className="space-y-2">
                                    <p className="text-gray-600">
                                        <span className="font-semibold">Call us:</span><br />
                                        <a href="tel:+8801908843389" className="text-orange-600 hover:text-orange-700 font-medium">01908-843389</a><br />
                                        <a href="tel:+8801571720762" className="text-orange-600 hover:text-orange-700 font-medium">01571-720762</a>
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Service Box 4 */}
                        <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100 hover:border-orange-200 overflow-hidden">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-100 to-orange-50 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-300"></div>

                            <div className="relative z-10">
                                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg mb-4 text-white text-2xl">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M6.5 2a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM2 10a1 1 0 011-1h3V7a1 1 0 012 0v2h3a1 1 0 110 2H8v3a1 1 0 11-2 0v-3H3a1 1 0 01-1-1z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">Network Solution</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    We can help you design, build and maintain your office network architecture as you need with cutting-edge technology.
                                </p>
                            </div>
                        </div>

                        {/* Service Box 5 */}
                        <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100 hover:border-orange-200 overflow-hidden">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-100 to-orange-50 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-300"></div>

                            <div className="relative z-10">
                                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg mb-4 text-white text-2xl">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                                        <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">Content Server</h3>
                                <ul className="space-y-2">
                                    <li>
                                        <a
                                            href="http://binodonmela.net/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-orange-600 hover:text-orange-700 font-medium hover:underline"
                                        >
                                            → Binodmela Archive
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="http://cinemabazar.net/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-orange-600 hover:text-orange-700 font-medium hover:underline"
                                        >
                                            → Cinema Bazaar
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Service Box 6 */}
                        <div className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100 hover:border-orange-200 overflow-hidden">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-100 to-orange-50 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-300"></div>

                            <div className="relative z-10">
                                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg mb-4 text-white text-2xl">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a1 1 0 001 1h12a1 1 0 001-1V6a2 2 0 00-2-2H4zm12 4H4v4h12V8z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">Flexible Plans</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Choose from our affordable, flexible internet packages designed to fit every budget and requirement perfectly.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <div className="text-center mt-16">
                        <Link
                            href="/packages"
                            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-lg hover:shadow-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 group"
                        >
                            View All Packages
                            <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <StatsSection
                stats={[
                    {
                        value: '10K+',
                        label: 'Happy Customers',
                        icon: (
                            <svg className="w-8 h-8 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM9 12a6 6 0 11-12 0 6 6 0 0112 0zM16.35 5.65a3 3 0 11-4.24-4.24 3 3 0 014.24 4.24zM19 10a1 1 0 100-2 1 1 0 000 2zM16 15a1 1 0 11-2 0 1 1 0 012 0z" />
                            </svg>
                        ),
                    },
                    {
                        value: '99.9%',
                        label: 'Uptime',
                        icon: (
                            <svg className="w-8 h-8 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 3.062v6.050A6.067 6.067 0 0110 20.067 6.067 6.067 0 014.455 16.117V9.517a3.066 3.066 0 012.812-3.062zM9 13a1 1 0 11-2 0 1 1 0 012 0z" clipRule="evenodd" />
                            </svg>
                        ),
                    },
                    {
                        value: '24/7',
                        label: 'Support',
                        icon: (
                            <svg className="w-8 h-8 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                            </svg>
                        ),
                    },
                    {
                        value: '50+',
                        label: 'Internet Plans',
                        icon: (
                            <svg className="w-8 h-8 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4z" />
                            </svg>
                        ),
                    },
                ]}
            />

            {/* Testimonials Section */}
            <TestimonialsSection
                testimonials={[
                    {
                        quote: 'Excellent internet speed and amazing customer service. A.S Online has been reliable for over 2 years now!',
                        author: 'Mohammad Ahmed',
                        role: 'Business Owner',
                        avatar: 'MA',
                        rating: 5,
                    },
                    {
                        quote: 'Best ISP in Sherpur. The connection is stable, fast, and the support team is always helpful and responsive.',
                        author: 'Fatima Rahman',
                        role: 'Software Developer',
                        avatar: 'FR',
                        rating: 5,
                    },
                    {
                        quote: 'I switched to A.S Online for their home plan and never looked back. Great value for money!',
                        author: 'Karim Hassan',
                        role: 'Freelancer',
                        avatar: 'KH',
                        rating: 5,
                    },
                ]}
            />

            {/* FAQ Section */}
            <FAQSection
                faqs={[
                    {
                        question: 'What areas do you provide internet service?',
                        answer: 'We provide internet services across Sherpur and surrounding areas. You can check service availability at your address by contacting our support team at 01732520606.',
                    },
                    {
                        question: 'Do you offer installation service?',
                        answer: 'Yes! We provide free professional installation for all new connections. Our technicians will set up your modem and router at your convenience.',
                    },
                    {
                        question: 'Can I upgrade or downgrade my plan?',
                        answer: 'Absolutely! You can upgrade or downgrade your plan anytime without any penalties. Just contact our support team and we will assist you.',
                    },
                    {
                        question: 'Do you have data caps?',
                        answer: 'No! All our plans come with unlimited data. You can download as much as you want without worrying about hitting a cap.',
                    },
                    {
                        question: 'How do I pay my bills?',
                        answer: 'You can pay through bKash, bank transfer, or in person. We also offer automatic monthly payment options for your convenience.',
                    },
                ]}
            />

            {/* Final CTA */}
            <CTASection
                title="Ready to Experience Fast Internet?"
                description="Join thousands of happy customers enjoying reliable, fast internet from A.S Online. Get started today!"
                primaryButtonText="View Plans"
                primaryButtonHref="/packages"
                secondaryButtonText="Contact Us"
                secondaryButtonHref="/contact"
            />

        </div>
    );
}