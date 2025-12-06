import PackageCard from '@/components/PackageCard';

const packages = [
    { title: 'Starter', price: '500', bandwidth: '10' },
    { title: 'Starter', price: '600', bandwidth: '15' },
    { title: 'Starter', price: '700', bandwidth: '20' },
    { title: 'Youth', price: '800', bandwidth: '25' },
    { title: 'Youth Plus', price: '1000', bandwidth: '40' },
    { title: 'Youth Plus', price: '1200', bandwidth: '50' },
    { title: 'Business', price: '1500', bandwidth: '60' },
    { title: 'Business Plus', price: '2000', bandwidth: '70' },
];

export default function PackagesPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-orange-600 font-semibold text-sm uppercase tracking-wide">Our Plans</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
                        Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">Perfect Plan</span>
                    </h1>
                    <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
                        Fast, reliable, and affordable internet packages tailored for everyone
                    </p>
                </div>

                {/* Filter Buttons */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    <button className="px-6 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300">
                        All Plans
                    </button>
                    <button className="px-6 py-2.5 bg-white text-gray-700 font-semibold rounded-full border-2 border-gray-200 hover:border-orange-600 hover:text-orange-600 transition-all duration-300">
                        Starter
                    </button>
                    <button className="px-6 py-2.5 bg-white text-gray-700 font-semibold rounded-full border-2 border-gray-200 hover:border-orange-600 hover:text-orange-600 transition-all duration-300">
                        Youth
                    </button>
                    <button className="px-6 py-2.5 bg-white text-gray-700 font-semibold rounded-full border-2 border-gray-200 hover:border-orange-600 hover:text-orange-600 transition-all duration-300">
                        Business
                    </button>
                </div>

                {/* Packages Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {packages.map((pkg, index) => (
                        <PackageCard
                            key={index}
                            title={pkg.title}
                            bandwidth={pkg.bandwidth}
                            price={pkg.price}
                        />
                    ))}
                </div>

                {/* Additional Info */}
                <div className="mt-20 bg-white rounded-xl shadow-lg p-8 md:p-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-lg mb-4">
                                <svg className="w-8 h-8 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Hidden Charges</h3>
                            <p className="text-gray-600">Transparent pricing with no setup fees or hidden costs</p>
                        </div>
                        <div className="text-center">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-lg mb-4">
                                <svg className="w-8 h-8 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v2h8v-2zM2 8a2 2 0 11-4 0 2 2 0 014 0zM5 15a4 4 0 00-8 0v2h8v-2z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">24/7 Support</h3>
                            <p className="text-gray-600">Expert support team available round the clock</p>
                        </div>
                        <div className="text-center">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-lg mb-4">
                                <svg className="w-8 h-8 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 000-2H6V3a1 1 0 01-1 1zm0 0a1 1 0 00-1 1v1H3a1 1 0 000 2h1v1a1 1 0 102 0V7h1a1 1 0 000-2H6V4a1 1 0 01-1-1zm6 6a3 3 0 110-6 3 3 0 010 6zm0 1a4 4 0 110-8 4 4 0 010 8zm0 1a5 5 0 110-10 5 5 0 010 10z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Easy Upgrade</h3>
                            <p className="text-gray-600">Upgrade your plan anytime without penalties</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
