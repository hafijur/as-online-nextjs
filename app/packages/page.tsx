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
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-8">
                    <button className="bg-orange-600 text-white px-8 py-3 rounded-full font-medium hover:bg-orange-700 transition-colors">
                        Packages
                    </button>
                </div>

                <div className="flex flex-wrap justify-center gap-6">
                    {packages.map((pkg, index) => (
                        <PackageCard
                            key={index}
                            title={pkg.title}
                            bandwidth={pkg.bandwidth}
                            price={pkg.price}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
