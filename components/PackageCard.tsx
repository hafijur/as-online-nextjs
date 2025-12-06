interface PackageCardProps {
    title: string;
    bandwidth: string;
    price: string;
}

export default function PackageCard({ title, bandwidth, price }: PackageCardProps) {
    return (
        <div className="w-full sm:w-[280px] md:w-[320px] group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-orange-200">
            {/* Gradient Background */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-orange-600"></div>

            {/* Hover Background Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            <div className="relative p-6 md:p-8">
                {/* Package Title */}
                <div className="mb-6">
                    <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">{title}</span>
                </div>

                {/* Bandwidth and Price */}
                <div className="space-y-6 mb-8">
                    {/* Bandwidth */}
                    <div className="relative">
                        <div className="flex items-baseline gap-2">
                            <span className="text-5xl md:text-6xl font-bold text-gray-900">{bandwidth}</span>
                            <span className="text-xl md:text-2xl font-semibold text-gray-600">Mbps</span>
                        </div>
                        <p className="text-sm text-gray-500 mt-2">Download Speed</p>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-gradient-to-r from-gray-200 to-transparent"></div>

                    {/* Price */}
                    <div className="relative">
                        <div className="flex items-baseline gap-2">
                            <span className="text-sm font-medium text-gray-600">BDT</span>
                            <span className="text-4xl md:text-5xl font-bold text-orange-600">{price}</span>
                        </div>
                        <p className="text-sm text-gray-500 mt-2">Per Month</p>
                    </div>
                </div>

                {/* Features List */}
                <div className="space-y-3 mb-8 py-6 border-t border-gray-100">
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-600"></div>
                        <span className="text-sm text-gray-700">Unlimited Downloads</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-600"></div>
                        <span className="text-sm text-gray-700">24/7 Support</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-600"></div>
                        <span className="text-sm text-gray-700">No Data Cap</span>
                    </div>
                </div>

                {/* CTA Button */}
                <button className="w-full py-3 px-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-lg hover:shadow-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 group/btn">
                    <span className="inline-flex items-center gap-2">
                        Select Plan
                        <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </span>
                </button>
            </div>
        </div>
    );
}
