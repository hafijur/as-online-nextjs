interface Stat {
    value: string;
    label: string;
    icon: React.ReactNode;
}

interface StatsSectionProps {
    stats: Stat[];
}

export default function StatsSection({ stats }: StatsSectionProps) {
    return (
        <section className="py-16 bg-gradient-to-r from-orange-50 to-orange-100/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center group">
                            <div className="flex justify-center mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                <div className="w-16 h-16 flex items-center justify-center bg-white rounded-lg shadow-md group-hover:shadow-lg transition-shadow">
                                    {stat.icon}
                                </div>
                            </div>
                            <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">
                                {stat.value}
                            </div>
                            <p className="text-gray-700 font-semibold text-sm md:text-base">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
