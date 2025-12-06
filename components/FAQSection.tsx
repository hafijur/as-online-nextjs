interface FAQItem {
    question: string;
    answer: string;
}

interface FAQProps {
    faqs: FAQItem[];
}

import { useState } from 'react';

export default function FAQSection({ faqs }: FAQProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-orange-600 font-semibold text-sm uppercase tracking-wide">FAQ</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
                        Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">Questions</span>
                    </h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-lg shadow-md border border-gray-100 hover:border-orange-200 transition-all duration-300 overflow-hidden"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full px-6 py-4 flex items-center justify-between hover:bg-orange-50 transition-colors"
                            >
                                <h3 className="text-lg font-semibold text-gray-900 text-left">
                                    {faq.question}
                                </h3>
                                <svg
                                    className={`w-6 h-6 text-orange-600 transition-transform duration-300 flex-shrink-0 ml-4 ${openIndex === index ? 'rotate-180' : ''
                                        }`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                                </svg>
                            </button>

                            {openIndex === index && (
                                <div className="px-6 py-4 border-t border-gray-100 bg-orange-50/50">
                                    <p className="text-gray-700 leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Additional Help CTA */}
                <div className="mt-12 text-center">
                    <p className="text-gray-600 mb-4">
                        Still have questions? We&apos;re here to help!
                    </p>
                    <a
                        href="mailto:asonlinesherpur@gmail.com"
                        className="inline-block px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-lg hover:shadow-lg hover:from-orange-600 hover:to-orange-700 transition-all"
                    >
                        Contact Support
                    </a>
                </div>
            </div>
        </section>
    );
}
