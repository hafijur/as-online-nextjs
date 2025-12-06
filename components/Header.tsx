'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-white'}`}>
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center justify-between py-3">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Link href="/">
                            <Image
                                src="/images/logo.png"
                                alt="AS Online Logo"
                                width={120}
                                height={48}
                                className="h-12 w-auto"
                                priority
                            />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link
                            href="/"
                            className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
                        >
                            Home
                        </Link>
                        <Link
                            href="/packages"
                            className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
                        >
                            Package
                        </Link>
                        <a
                            href="https://shop.bkash.com/a-s-online1rm49791/paymentlink"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
                        >
                            Make Payment
                        </a>
                        <Link
                            href="/contact"
                            className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
                        >
                            Contact us
                        </Link>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 text-gray-700 hover:text-orange-600"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden py-4 border-t">
                        <nav className="flex flex-col space-y-4">
                            <Link
                                href="/"
                                className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Home
                            </Link>
                            <Link
                                href="/packages"
                                className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Package
                            </Link>
                            <a
                                href="https://shop.bkash.com/a-s-online1rm49791/paymentlink"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
                            >
                                Make Payment
                            </a>
                            <Link
                                href="/contact"
                                className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Contact us
                            </Link>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
}
