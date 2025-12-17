import React from 'react';
import Button from '../components/ui/Button';
import { Download, Calendar, CreditCard, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router-dom';

const HowItWorks = () => {
    const { t } = useLanguage();

    return (
        <div className="pt-24">
            <section className="bg-gray-50 py-12 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl font-bold text-secondary mb-4">{t('how_it_works')}</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">{t('download_subtitle')}</p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden lg:block absolute top-8 left-0 w-full h-0.5 bg-gray-200 -z-10"></div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { icon: Download, title: 'step1_title', desc: 'step1_desc' },
                                { icon: Calendar, title: 'step2_title', desc: 'step2_desc' },
                                { icon: CreditCard, title: 'step3_title', desc: 'step3_desc' },
                                { icon: CheckCircle, title: 'step4_title', desc: 'step4_desc' },
                            ].map((step, index) => (
                                <div key={index} className="flex flex-col items-center text-center bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                                    <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-white font-bold text-xl mb-6 shadow-lg relative z-10 border-4 border-white">
                                        {index + 1}
                                    </div>
                                    <h3 className="text-xl font-bold text-secondary mb-3 mt-2">{t(step.title)}</h3>
                                    <p className="text-gray-600 max-w-xs mx-auto text-sm">
                                        {t(step.desc)}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-center mt-16">
                        <Link to="/download">
                            <Button variant="primary" className="px-8 py-3 text-lg">
                                {t('download_app')}
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HowItWorks;
