import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Linkedin, MapPin, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
    const { t } = useLanguage();

    return (
        <footer className="bg-secondary text-white pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Brand & Contact */}
                    <div>
                        <Link to="/" className="flex items-center gap-2 mb-6">
                            <span className="text-2xl font-bold text-primary">Glint</span>
                            <span className="text-2xl font-bold text-white">Out</span>
                        </Link>
                        <div className="space-y-4 text-gray-300 text-sm">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-primary shrink-0" />
                                <span>{t('hq')}: Zurich, Switzerland</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-primary shrink-0" />
                                <a href="mailto:support@glintout.ch" className="hover:text-primary">support@glintout.ch</a>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-primary shrink-0" />
                                <a href="mailto:info@glintout.ch" className="hover:text-primary">info@glintout.ch</a>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-primary shrink-0" />
                                <a href="mailto:business@glintout.ch" className="hover:text-primary">business@glintout.ch</a>
                            </div>
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-lg font-bold mb-6">{t('services')}</h3>
                        <ul className="space-y-4 text-gray-300 text-sm">
                            <li><Link to="/services#exterior" className="hover:text-primary">{t('exterior_cleaning')}</Link></li>
                            <li><Link to="/services#interior" className="hover:text-primary">{t('interior_cleaning')}</Link></li>
                            <li><Link to="/services#addons" className="hover:text-primary">{t('premium_addons')}</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="text-lg font-bold mb-6">{t('legal')}</h3>
                        <ul className="space-y-4 text-gray-300 text-sm">
                            <li><Link to="/privacy" className="hover:text-primary">{t('privacy_policy')}</Link></li>
                            <li><Link to="/terms" className="hover:text-primary">{t('terms_of_service')}</Link></li>
                            <li><Link to="/cookie" className="hover:text-primary">{t('cookie_policy')}</Link></li>
                            <li><Link to="/cancellation" className="hover:text-primary">{t('cancellation_policy')}</Link></li>
                        </ul>
                    </div>

                    {/* Follow Us */}
                    <div>
                        <h3 className="text-lg font-bold mb-6">{t('follow_us')}</h3>
                        <div className="flex gap-4">
                            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-white transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-white transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-white transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-white transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10 text-center text-gray-400 text-sm">
                    <p>&copy; {new Date().getFullYear()} Glint Out. {t('rights_reserved')}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
