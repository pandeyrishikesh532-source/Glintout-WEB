import React from 'react';
import Button from '../components/ui/Button';
import { Building, Headphones, Mail, Briefcase } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ContactCard = ({ icon: Icon, title, lines }) => (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
            <Icon className="text-primary w-6 h-6" />
        </div>
        <h3 className="font-bold text-secondary text-lg mb-4">{title}</h3>
        <div className="text-gray-500 text-sm space-y-1">
            {lines.map((line, idx) => (
                <p key={idx}>{line}</p>
            ))}
        </div>
    </div>
);

const Contact = () => {
    const { t } = useLanguage();

    return (
        <div className="pt-24 pb-20 bg-gray-50">
            {/* Header */}
            <section className="text-center mb-16">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl font-bold text-secondary mb-4">{t('get_in_touch')}</h1>
                    <p className="text-gray-600">{t('contact_desc')}</p>
                </div>
            </section>

            {/* Contact Cards */}
            <section className="mb-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <ContactCard
                            icon={Building}
                            title={t('headquarters')}
                            lines={["GlintOut AG", "Zurich, Switzerland"]}
                        />
                        <ContactCard
                            icon={Headphones}
                            title={t('customer_support')}
                            lines={["Email: support@glintout.ch", t('response_time')]}
                        />
                        <ContactCard
                            icon={Mail}
                            title={t('general_inquiries')}
                            lines={["Email: info@glintout.ch", "For general questions and information"]}
                        />
                        <ContactCard
                            icon={Briefcase}
                            title={t('partnerships')}
                            lines={["Email: business@glintout.ch", t('corporate_accts')]}
                        />
                    </div>
                </div>
            </section>

            {/* Form Section */}
            <section className="mb-20">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12">
                        <h2 className="text-2xl font-bold text-center text-secondary mb-12">{t('send_message')}</h2>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">{t('first_name')}</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" placeholder="Enter your first name" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">{t('last_name')}</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" placeholder="Enter your last name" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">{t('email')}</label>
                                <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" placeholder="Enter your email" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">{t('subject')}</label>
                                <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" placeholder="What is this regarding?" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">{t('message')}</label>
                                <textarea rows="4" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" placeholder="Tell us how we can help"></textarea>
                            </div>
                            <div className="text-center pt-4">
                                <Button variant="primary" className="mx-auto min-w-[200px]">{t('send_btn')}</Button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            {/* Service Hours */}
            <section>
                <div className="container mx-auto px-4 max-w-2xl">
                    <h2 className="text-2xl font-bold text-center text-secondary mb-12">{t('service_hours')}</h2>
                    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                        <div className="divide-y divide-gray-100">
                            <div className="flex justify-between p-6">
                                <span className="font-medium text-gray-900">{t('mon_fri')}</span>
                                <span className="font-bold text-primary">8:00 AM - 8:00 PM</span>
                            </div>
                            <div className="flex justify-between p-6">
                                <span className="font-medium text-gray-900">{t('sat')}</span>
                                <span className="font-bold text-primary">9:00 AM - 6:00 PM</span>
                            </div>
                            <div className="flex justify-between p-6">
                                <span className="font-medium text-gray-900">{t('sun')}</span>
                                <span className="font-bold text-primary">10:00 AM - 4:00 PM</span>
                            </div>
                            <div className="flex justify-between p-6">
                                <span className="font-medium text-gray-900">{t('public_holidays')}</span>
                                <span className="text-gray-500">{t('limited_service')}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
