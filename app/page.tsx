'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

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
            <section className="relative h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden">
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
                    </div>
                ))}

                {/* Slider Dots */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`w-3 h-3 rounded-full transition-all ${index === currentSlide
                                ? 'bg-orange-600 w-8'
                                : 'bg-white/70 hover:bg-white'
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </section>

            {/* Services Section */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            <span className="border-r-2 border-blue-500 pr-6 mr-6 font-black">Services</span>
                            We Offer
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Service Box 1 */}
                        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-8 text-center group">
                            <i className="fa fa-at text-8xl text-green-600 group-hover:text-red-500 transition-colors my-4"></i>
                            <h2 className="text-xl font-medium text-gray-900 mb-3">Corporate Internet</h2>
                            <p className="text-gray-600">
                                We help our clients build, connect, operate and maintain their office network. We ensure the best quality services.
                            </p>
                        </div>

                        {/* Service Box 2 */}
                        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-8 text-center group">
                            <i className="fa fa-home text-8xl text-green-600 group-hover:text-red-500 transition-colors my-4"></i>
                            <h2 className="text-xl font-medium text-gray-900 mb-3">Home Internet</h2>
                            <p className="text-gray-600">
                                A.S Online provides easy solutions Small Office and House Office user with high quality bandwidth and unlimited download Speed.
                            </p>
                        </div>

                        {/* Service Box 3 */}
                        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-8 text-center group">
                            <i className="fa fa-headphones text-8xl text-green-600 group-hover:text-red-500 transition-colors my-4"></i>
                            <h2 className="text-xl font-medium text-gray-900 mb-3">Customer Support</h2>
                            <div className="text-left px-4">
                                <p className="text-gray-600 mb-2">
                                    <i className="fa fa-arrow-right text-orange-600 mr-2"></i>
                                    <a href="tel:+8801908843389" className="text-orange-600 hover:underline">01908-843389</a>
                                </p>
                                <p className="text-gray-600 mb-2">
                                    <i className="fa fa-arrow-right text-orange-600 mr-2"></i>
                                    <a href="tel:+8801571720762" className="text-orange-600 hover:underline">01571-720762</a>
                                </p>
                                <p className="text-gray-600">
                                    <i className="fa fa-arrow-right text-orange-600 mr-2"></i>
                                    <a href="tel:+8801516159183" className="text-orange-600 hover:underline">01516-159183</a>
                                </p>
                            </div>
                        </div>

                        {/* Service Box 4 */}
                        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-8 text-center group">
                            <i className="fa fa-sitemap text-8xl text-green-600 group-hover:text-red-500 transition-colors my-4"></i>
                            <h2 className="text-xl font-medium text-gray-900 mb-3">Network Solution</h2>
                            <p className="text-gray-600">
                                We can help you design, build and maintain your office network architecture as you need.
                            </p>
                        </div>

                        {/* Service Box 5 */}
                        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-8 text-center group">
                            <i className="fa fa-wifi text-8xl text-green-600 group-hover:text-red-500 transition-colors my-4"></i>
                            <h2 className="text-xl font-medium text-gray-900 mb-3">Biggest Ftp Server</h2>
                            <ul className="space-y-2">
                                <li>
                                    <h5>
                                        <a
                                            href="http://binodonmela.net/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-orange-600 hover:underline font-medium"
                                        >
                                            Server 1
                                        </a>
                                    </h5>
                                </li>
                                <li>
                                    <h5>
                                        <a
                                            href="http://10.100.100.10/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-orange-600 hover:underline font-medium"
                                        >
                                            Server 2
                                        </a>
                                    </h5>
                                </li>
                                <li>
                                    <h5>
                                        <a
                                            href="http://cinemabazar.net/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-orange-600 hover:underline font-medium"
                                        >
                                            Server 3
                                        </a>
                                    </h5>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}