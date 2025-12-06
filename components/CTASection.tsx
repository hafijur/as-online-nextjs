import Link from 'next/link';

interface CTAProps {
    title: string;
    description: string;
    primaryButtonText?: string;
    primaryButtonHref?: string;
    secondaryButtonText?: string;
    secondaryButtonHref?: string;
    variant?: 'gradient' | 'dark' | 'light';
}

export default function CTASection({
    title,
    description,
    primaryButtonText = 'Get Started',
    primaryButtonHref = '/packages',
    secondaryButtonText = 'Learn More',
    secondaryButtonHref = '/contact',
    variant = 'gradient',
}: CTAProps) {
    const variantClasses = {
        gradient: 'bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white',
        dark: 'bg-gray-900 text-white',
        light: 'bg-gray-100 text-gray-900',
    };

    return (
        <section className={`py-20 ${variantClasses[variant]} relative overflow-hidden`}>
            {/* Decorative elements */}
            {variant === 'gradient' && (
                <>
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full -ml-48 -mb-48"></div>
                </>
            )}

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                    {title}
                </h2>
                <p className={`text-lg md:text-xl max-w-2xl mx-auto mb-8 ${variant === 'light' ? 'text-gray-600' : 'text-white/90'
                    }`}>
                    {description}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href={primaryButtonHref}
                        className={`px-8 py-4 font-semibold rounded-lg transition-all duration-300 inline-block ${variant === 'gradient'
                                ? 'bg-white text-orange-600 hover:bg-gray-100 hover:shadow-lg'
                                : variant === 'dark'
                                    ? 'bg-orange-600 text-white hover:bg-orange-700 hover:shadow-lg'
                                    : 'bg-orange-600 text-white hover:bg-orange-700 hover:shadow-lg'
                            }`}
                    >
                        {primaryButtonText}
                    </Link>
                    <Link
                        href={secondaryButtonHref}
                        className={`px-8 py-4 font-semibold rounded-lg transition-all duration-300 inline-block border-2 ${variant === 'gradient'
                                ? 'border-white text-white hover:bg-white/10'
                                : variant === 'dark'
                                    ? 'border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white'
                                    : 'border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white'
                            }`}
                    >
                        {secondaryButtonText}
                    </Link>
                </div>
            </div>
        </section>
    );
}
