import React from 'react';
import Button from '../components/ui/Button';
import {
    Download, Calendar, CreditCard, CheckCircle,
    Leaf, Clock, UserCheck, Users, ShieldCheck, ThumbsUp, Sparkles, Car, Armchair
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router-dom';
import exteriorImageRes from '../assets/exterior_cleaning.png';

const exteriorImage = exteriorImageRes;


const Home = () => {
    const { t } = useLanguage();

    return (
        <div className="pt-24">

            {/* Hero Section */}
            <section className="pb-12 pt-8 lg:pt-12">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row items-center gap-12">
                        <div className="lg:w-1/2">
                            <h1 className="text-4xl lg:text-5xl font-bold text-secondary mb-6 leading-tight">
                                {t('hero_title')}
                            </h1>
                            <p className="text-gray-600 text-lg mb-8 max-w-xl">
                                {t('hero_subtitle')}
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Button variant="primary" className="flex items-center gap-2">
                                    <span>{t('download_app_store')}</span>
                                </Button>
                                <Button variant="outline" className="flex items-center gap-2">
                                    <span>{t('download_google_play')}</span>
                                </Button>
                            </div>
                        </div>
                        <div className="lg:w-1/2 w-full">
                            <img
                                src={exteriorImage}
                                alt="GlintOut Hero"
                                className="rounded-3xl shadow-2xl w-full h-[400px] lg:h-[500px] object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* The Glint Out Difference */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-secondary text-center mb-12">{t('diff_title')}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: Leaf, title: 'diff_1_title', desc: 'diff_1_desc' },
                            { icon: Clock, title: 'diff_2_title', desc: 'diff_2_desc' },
                            { icon: Sparkles, title: 'diff_3_title', desc: 'diff_3_desc' },
                            { icon: UserCheck, title: 'diff_4_title', desc: 'diff_4_desc' },
                        ].map((item, index) => (
                            <div key={index} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-all">
                                <div className="bg-primary/10 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                                    <item.icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-xl font-bold text-secondary mb-3">{t(item.title)}</h3>
                                <p className="text-gray-600">{t(item.desc)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-secondary text-center mb-12">{t('our_services')}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Exterior Card */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start hover:shadow-md transition-shadow">
                            <div className="bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                                <Car className="text-primary w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-secondary mb-3">{t('exterior_cleaning')}</h3>
                            <p className="text-gray-600 mb-8 text-left">{t('exterior_short')}</p>
                            <Link to="/services">
                                <Button variant="outline" className="px-6 border-primary text-primary hover:bg-primary hover:text-white">
                                    {t('learn_more')}
                                </Button>
                            </Link>
                        </div>

                        {/* Interior Card */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start hover:shadow-md transition-shadow">
                            <div className="bg-secondary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                                <Armchair className="text-secondary w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-secondary mb-3">{t('interior_cleaning')}</h3>
                            <p className="text-gray-600 mb-8 text-left">{t('interior_short')}</p>
                            <Link to="/services">
                                <Button variant="outline" className="px-6 border-primary text-primary hover:bg-primary hover:text-white">
                                    {t('learn_more')}
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>



            {/* Why Choose GlintOut */}
            < section className="py-20 bg-white" >
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-secondary text-center mb-12">{t('why_title')}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { icon: Users, title: 'why_1_title', desc: 'why_1_desc' },
                            { icon: ShieldCheck, title: 'why_2_title', desc: 'why_2_desc' },
                            { icon: Calendar, title: 'why_3_title', desc: 'why_3_desc' },
                            { icon: ThumbsUp, title: 'why_4_title', desc: 'why_4_desc' },
                        ].map((item, index) => (
                            <div key={index} className="bg-gray-50 p-8 rounded-xl shadow-sm flex items-start gap-4 hover:bg-gray-100 transition-colors">
                                <div className="bg-secondary/5 p-3 rounded-lg text-primary flex-shrink-0">
                                    <item.icon className="w-8 h-8" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-secondary mb-2">{t(item.title)}</h3>
                                    <p className="text-gray-600">{t(item.desc)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section >

            {/* CTA Section */}
            < section className="bg-primary py-24 text-center" >
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">{t('ready_to_book')}</h2>
                    <p className="text-white/90 mb-10 max-w-xl mx-auto text-lg leading-relaxed">
                        {t('cta_subtitle')}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button variant="white" className="flex items-center gap-3 px-8 py-3 text-lg">
                            <span>{t('download_app_store')}</span>
                        </Button>
                        <Button variant="white" className="flex items-center gap-3 px-8 py-3 text-lg">
                            <span>{t('download_google_play')}</span>
                        </Button>
                    </div>
                </div>
            </section >
        </div >
    );
};

export default Home;
