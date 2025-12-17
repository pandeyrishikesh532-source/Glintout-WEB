import React from 'react';
import Button from '../components/ui/Button';
import {
    Car, Armchair, Droplets, Sparkles, Wind, Disc, Download, CheckCircle
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import exteriorImageRes from '../assets/exterior_cleaning.png';
import interiorImageRes from '../assets/interior_cleaning.png';

// Using placeholders for images
const exteriorImage = exteriorImageRes;
const interiorImage = interiorImageRes;

const Services = () => {
    const { t } = useLanguage();

    return (
        <div className="pt-24">
            {/* Page Header - Optional, adding for structure */}
            <section className="bg-gray-50 py-12 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl font-bold text-secondary mb-4">{t('our_services')}</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">{t('services_subtitle')}</p>
                </div>
            </section>

            {/* Our Services Details */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {/* Exterior */}
                        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 flex flex-col" id="exterior">
                            <div className="h-64 overflow-hidden">
                                <img src={exteriorImage} alt={t('exterior_cleaning')} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="p-8 flex-grow">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="bg-primary/10 p-2 rounded-lg">
                                        <Car className="text-primary w-6 h-6" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-secondary">{t('exterior_cleaning')}</h3>
                                </div>
                                <p className="text-gray-600 mb-6">{t('exterior_desc')}</p>
                                <ul className="space-y-3 mb-8">
                                    {["ext_feat_1", "ext_feat_2", "ext_feat_3"].map((item, index) => (
                                        <li key={index} className="flex items-center gap-3 text-gray-700">
                                            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                                            <span>{t(item)}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Interior */}
                        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 flex flex-col" id="interior">
                            <div className="h-64 overflow-hidden">
                                <img src={interiorImage} alt={t('interior_cleaning')} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="p-8 flex-grow">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="bg-secondary/10 p-2 rounded-lg">
                                        <Armchair className="text-secondary w-6 h-6" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-secondary">{t('interior_cleaning')}</h3>
                                </div>
                                <p className="text-gray-600 mb-6">{t('interior_desc')}</p>
                                <ul className="space-y-3 mb-8">
                                    {["int_feat_1", "int_feat_2", "int_feat_3"].map((item, index) => (
                                        <li key={index} className="flex items-center gap-3 text-gray-700">
                                            <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                                            <span>{t(item)}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Service Pricing */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-secondary text-center mb-12">{t('service_pricing')}</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                            <thead className="bg-secondary text-white">
                                <tr>
                                    <th className="py-5 px-6 text-left text-lg">{t('vehicle_type')}</th>
                                    <th className="py-5 px-6 text-left text-lg">{t('exterior')}</th>
                                    <th className="py-5 px-6 text-left text-lg">{t('interior')}</th>
                                    <th className="py-5 px-6 text-left text-lg">{t('complete')}</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {[
                                    { name: t('scooter'), ext: "CHF 25", int: "CHF 20", comp: "CHF 40" },
                                    { name: t('small_car'), ext: "CHF 40", int: "CHF 50", comp: "CHF 80" },
                                    { name: t('medium_car'), ext: "CHF 50", int: "CHF 60", comp: "CHF 100" },
                                    { name: t('large_car'), ext: "CHF 60", int: "CHF 70", comp: "CHF 120" },
                                ].map((row, index) => (
                                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                                        <td className="py-5 px-6 font-bold text-secondary">{row.name}</td>
                                        <td className="py-5 px-6 text-gray-600">{row.ext}</td>
                                        <td className="py-5 px-6 text-gray-600">{row.int}</td>
                                        <td className="py-5 px-6 text-primary font-bold text-lg">{row.comp}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Premium Add-Ons */}
            <section className="py-20 bg-white" id="addons">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-secondary text-center mb-12">{t('premium_addons')}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { icon: Droplets, title: "hydrophobic", desc: "hydrophobic_desc", price: "+CHF 30" },
                            { icon: Sparkles, title: "wax", desc: "wax_desc", price: "+CHF 25" },
                            { icon: Wind, title: "sanitizing", desc: "sanitizing_desc", price: "+CHF 20" },
                            { icon: Disc, title: "tire_shine", desc: "tire_shine_desc", price: "+CHF 15" },
                        ].map((addon, index) => (
                            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
                                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                                    <addon.icon className="text-primary w-6 h-6" />
                                </div>
                                <h3 className="font-bold text-secondary mb-2">{t(addon.title)}</h3>
                                <p className="text-gray-500 text-sm mb-4">{t(addon.desc)}</p>
                                <p className="text-primary font-bold">{addon.price}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-primary py-24 text-center">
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
            </section>
        </div>
    );
};

export default Services;
