import React from 'react';
import Button from '../components/ui/Button';
import { Smartphone, Zap, MapPin, Shield, Star, MessageSquare, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const appImage = "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"; // Mockup phone
const qrCode = "https://via.placeholder.com/200x200?text=QR+Code";

const Download = () => {
    const { t } = useLanguage();

    return (
        <div className="pt-24 pb-20">
            <section className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16 mb-20">
                    <div className="lg:w-1/2">
                        <h1 className="text-4xl lg:text-5xl font-bold text-secondary mb-6 leading-tight">
                            {t('download_title')}
                        </h1>
                        <p className="text-xl text-gray-600 mb-8">
                            {t('download_subtitle')}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 mb-12">
                            <Button variant="primary" className="flex items-center gap-2">
                                <span>{t('download_app_store')}</span>
                            </Button>
                            <Button variant="secondary" className="flex items-center gap-2 !bg-secondary !border-secondary hover:!bg-secondary/90">
                                <span>{t('download_google_play')}</span>
                            </Button>
                        </div>

                        <div className="flex items-center gap-8 bg-gray-50 p-6 rounded-2xl border border-gray-100 max-w-md">
                            <img src={qrCode} alt="QR Code" className="w-24 h-24 rounded-lg mix-blend-multiply" />
                            <div>
                                <h3 className="font-bold text-secondary mb-1">{t('scan_download')}</h3>
                                <p className="text-sm text-gray-500">{t('scan_desc')}</p>
                            </div>
                        </div>
                    </div>
                    <div className="lg:w-1/2 flex justify-center">
                        <div className="relative">
                            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full translate-y-10"></div>
                            <img src={appImage} alt="App Mockup" className="relative rounded-3xl shadow-2xl max-w-xs md:max-w-sm" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="bg-gray-50 py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-secondary text-center mb-16">{t('app_features')}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { icon: Zap, title: "feat_quick_title", desc: "feat_quick_desc" },
                            { icon: MapPin, title: "feat_track_title", desc: "feat_track_desc" },
                            { icon: Shield, title: "feat_secure_title", desc: "feat_secure_desc" },
                            { icon: Calendar, title: "feat_schedule_title", desc: "feat_schedule_desc" },
                            { icon: Star, title: "feat_rate_title", desc: "feat_rate_desc" },
                            { icon: MessageSquare, title: "feat_support_title", desc: "feat_support_desc" },
                        ].map((feat, idx) => (
                            <div key={idx} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
                                <div className="bg-primary/10 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <feat.icon className="text-primary w-7 h-7" />
                                </div>
                                <h3 className="font-bold text-secondary text-lg mb-3">{t(feat.title)}</h3>
                                <p className="text-gray-500">{t(feat.desc)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* System Requirements */}
            <section className="py-20 text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-2xl font-bold text-secondary mb-12">{t('system_req')}</h2>
                    <div className="flex flex-col md:flex-row justify-center gap-8">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 max-w-sm w-full mx-auto md:mx-0">
                            <div className="bg-black text-white w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Smartphone className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-secondary mb-2">iOS</h3>
                            <p className="text-gray-500 text-sm">{t('req_ios')}</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 max-w-sm w-full mx-auto md:mx-0">
                            <div className="bg-black text-white w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Smartphone className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-secondary mb-2">Android</h3>
                            <p className="text-gray-500 text-sm">{t('req_android')}</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};
export default Download;
