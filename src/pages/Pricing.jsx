import React from 'react';
import { CreditCard, Wallet, Smartphone, ShieldCheck, RefreshCcw, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Pricing = () => {
    const { t } = useLanguage();

    return (
        <div className="pt-24 pb-20">
            {/* Header */}
            <section className="bg-gray-50 py-16 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl font-bold text-secondary mb-4">{t('transparent_pricing')}</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        {t('transparent_desc')}
                    </p>
                </div>
            </section>

            {/* Pricing Table */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="overflow-x-auto">
                        <table className="w-full bg-white rounded-xl shadow-sm border border-gray-100">
                            <thead className="bg-secondary text-white">
                                <tr>
                                    <th className="py-4 px-6 text-left">{t('vehicle_type')}</th>
                                    <th className="py-4 px-6 text-left">{t('exterior_only')}</th>
                                    <th className="py-4 px-6 text-left">{t('interior_only')}</th>
                                    <th className="py-4 px-6 text-left">{t('complete_pkg')}</th>
                                    <th className="py-4 px-6 text-left">{t('duration')}</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {[
                                    { name: t('scooter'), desc: t('scooter_desc'), ext: "CHF 25", int: "CHF 20", comp: "CHF 40", save: "CHF 5", time: "20-30 min" },
                                    { name: t('small_car'), desc: t('small_car_desc'), ext: "CHF 40", int: "CHF 50", comp: "CHF 80", save: "CHF 10", time: "30-45 min" },
                                    { name: t('medium_car'), desc: t('medium_car_desc'), ext: "CHF 50", int: "CHF 60", comp: "CHF 100", save: "CHF 10", time: "45-60 min" },
                                    { name: t('large_car'), desc: t('large_car_desc'), ext: "CHF 60", int: "CHF 70", comp: "CHF 120", save: "CHF 10", time: "60-90 min" },
                                ].map((row, index) => (
                                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                                        <td className="py-4 px-6">
                                            <div className="font-bold text-secondary">{row.name}</div>
                                            <div className="text-xs text-gray-500">{row.desc}</div>
                                        </td>
                                        <td className="py-4 px-6 font-bold text-secondary">{row.ext}</td>
                                        <td className="py-4 px-6 font-bold text-secondary">{row.int}</td>
                                        <td className="py-4 px-6">
                                            <div className="font-bold text-primary">{row.comp}</div>
                                            <div className="text-xs text-green-600 font-medium">{t('save')} {row.save}</div>
                                        </td>
                                        <td className="py-4 px-6 text-gray-600 text-sm">{row.time}</td>
                                    </tr>
                                ))}
                                <tr className="bg-primary/5">
                                    <td className="py-4 px-6">
                                        <div className="font-bold text-secondary">{t('premium_pkg')}</div>
                                        <div className="text-xs text-gray-500">{t('premium_desc')}</div>
                                    </td>
                                    <td colSpan="4" className="py-4 px-6 text-gray-600 italic">
                                        {t('contact_custom')}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Detail Add-Ons List */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-secondary mb-12">{t('premium_addons')}</h2>
                    <div className="bg-secondary rounded-xl overflow-hidden text-white">
                        <div className="grid grid-cols-12 bg-secondary-800 p-4 font-bold border-b border-white/10">
                            <div className="col-span-4 pl-4">Add-On Service</div>
                            <div className="col-span-6">Description</div>
                            <div className="col-span-2 text-right pr-4">Price</div>
                        </div>
                        <div className="divide-y divide-white/10">
                            {[
                                { name: t('hydrophobic'), desc: t('hydrophobic_desc'), price: "+CHF 30" },
                                { name: t('wax'), desc: t('wax_desc'), price: "+CHF 25" },
                                { name: t('sanitizing'), desc: t('sanitizing_desc'), price: "+CHF 20" },
                                { name: t('tire_shine'), desc: t('tire_shine_desc'), price: "+CHF 15" },
                            ].map((item, idx) => (
                                <div key={idx} className="grid grid-cols-12 p-4 items-center hover:bg-white/5 transition-colors">
                                    <div className="col-span-4 pl-4 font-bold">{item.name}</div>
                                    <div className="col-span-6 text-gray-300 text-sm">{item.desc}</div>
                                    <div className="col-span-2 text-right pr-4 font-bold text-primary">{item.price}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Payment Methods */}
            <section className="py-20 text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-2xl font-bold text-secondary mb-8">{t('payment_methods')}</h2>
                    <p className="text-gray-600 mb-8">{t('payment_desc')}</p>
                    <div className="flex gap-4 justify-center mb-4">
                        <div className="p-4 bg-gray-100 rounded-lg text-secondary"><CreditCard /></div>
                        <div className="p-4 bg-gray-100 rounded-lg text-secondary"><Wallet /></div>
                        <div className="p-4 bg-gray-100 rounded-lg text-secondary"><Smartphone /></div>
                    </div>
                    <p className="text-xs text-gray-400">{t('payment_secure')}</p>
                </div>
            </section>

            {/* Guarantees */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-6 border border-gray-100 rounded-xl hover:shadow-lg transition-shadow">
                            <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                                <span className="text-green-600 font-bold text-xl">$</span>
                            </div>
                            <h3 className="font-bold text-secondary mb-2">{t('no_hidden_fees')}</h3>
                            <p className="text-gray-500 text-sm">{t('no_hidden_fees_desc')}</p>
                        </div>
                        <div className="p-6 border border-gray-100 rounded-xl hover:shadow-lg transition-shadow">
                            <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                                <ShieldCheck className="text-primary w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-secondary mb-2">{t('money_back')}</h3>
                            <p className="text-gray-500 text-sm">{t('money_back_desc')}</p>
                        </div>
                        <div className="p-6 border border-gray-100 rounded-xl hover:shadow-lg transition-shadow">
                            <div className="bg-secondary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                                <Calendar className="text-secondary w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-secondary mb-2">{t('flexible_cancel')}</h3>
                            <p className="text-gray-500 text-sm">{t('flexible_cancel_desc')}</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Pricing;
