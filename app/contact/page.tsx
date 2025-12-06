import Image from 'next/image';

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Care Icons Section */}
            <section className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-wrap justify-center gap-8 md:gap-16">
                        <div className="flex flex-col items-center text-center">
                            <div className="mb-4">
                                <Image
                                    src="/images/care-icon-1.png"
                                    alt="We Listen"
                                    width={80}
                                    height={80}
                                    className="h-20 w-auto"
                                />
                            </div>
                            <p className="text-xl font-medium text-gray-700">We Listen</p>
                        </div>

                        <div className="flex flex-col items-center text-center">
                            <div className="mb-4">
                                <Image
                                    src="/images/care-icon-2.png"
                                    alt="We Care"
                                    width={80}
                                    height={80}
                                    className="h-20 w-auto"
                                />
                            </div>
                            <p className="text-xl font-medium text-gray-700">We Care</p>
                        </div>

                        <div className="flex flex-col items-center text-center">
                            <div className="mb-4">
                                <Image
                                    src="/images/care-icon-2.png"
                                    alt="We Solve"
                                    width={80}
                                    height={80}
                                    className="h-20 w-auto"
                                />
                            </div>
                            <p className="text-xl font-medium text-gray-700">We Solve</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Reach Us Section */}
            <section className="py-16 mb-12">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Choose your preferred channel to <span className="text-orange-600">reach us.</span>
                        </h2>
                        <p className="text-xl text-gray-600">via Email, Text or Call. We are here for you</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Call Us Card */}
                        <div className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
                            <h3 className="text-lg font-medium text-gray-700 mb-4">Call us at</h3>
                            <h2 className="text-2xl font-bold text-orange-600 hover:text-orange-700">
                                <a href="tel:+8801732520606">01732520606</a>
                            </h2>
                        </div>

                        {/* Mail Us Card */}
                        <div className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
                            <h3 className="text-lg font-medium text-gray-700 mb-4">Mail us at</h3>
                            <h2 className="text-xl font-bold text-orange-600 hover:text-orange-700 break-words">
                                <a href="mailto:asonlinesherpur@gmail.com">asonlinesherpur@gmail.com</a>
                            </h2>
                        </div>

                        {/* Messenger Card */}
                        <div className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
                            <h3 className="text-lg font-medium text-gray-700 mb-4">Knock us at</h3>
                            <h2 className="text-2xl font-bold text-orange-600 hover:text-orange-700">
                                <a
                                    href="https://web.facebook.com/messages/t/1377275255914229"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Messenger
                                </a>
                            </h2>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
