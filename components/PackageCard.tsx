interface PackageCardProps {
    title: string;
    bandwidth: string;
    price: string;
}

export default function PackageCard({ title, bandwidth, price }: PackageCardProps) {
    return (
        <div className="w-full sm:w-[370px] bg-white rounded-lg shadow-lg p-6 mb-4 hover:shadow-xl transition-shadow duration-300">
            <div className="relative">
                {/* Top Content */}
                <div className="flex items-center justify-center mb-6">
                    {/* Bandwidth */}
                    <div className="w-1/2 text-center p-4 border-r border-gray-400">
                        <h2 className="text-gray-900 font-semibold">
                            <span className="text-6xl font-bold block mb-1">{bandwidth}</span>
                            <span className="text-2xl">Mbps</span>
                        </h2>
                    </div>

                    {/* Price */}
                    <div className="w-1/2 text-center p-4">
                        <h3 className="text-gray-900 font-semibold">
                            <span className="text-lg block">BDT</span>
                            <span className="text-4xl font-bold block mb-1">{price}</span>
                        </h3>
                        <p className="text-xl font-medium text-gray-600">Per Month</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
