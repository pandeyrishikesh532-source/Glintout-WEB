import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import logo from '../assets/logo.png';
import Button from './ui/Button';
import { useLanguage } from '../context/LanguageContext';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
    const { language, setLanguage, t } = useLanguage();

    const languages = [
        { name: 'English', label: 'English' },
        { name: 'German', label: 'Deutsch' },
        { name: 'Italian', label: 'Italiano' }
    ];

    const navLinks = [
        { name: t('services'), path: '/services' },
        { name: t('how_it_works'), path: '/how-it-works' },
        { name: t('pricing'), path: '/pricing' },
        { name: t('faq'), path: '/faq' },
        { name: t('contact'), path: '/contact' },
    ];

    // Close dropdowns when clicking outside (simple handling)
    React.useEffect(() => {
        const handleClickOutside = (e) => {
            if (!e.target.closest('.lang-dropdown-container')) {
                setIsLangDropdownOpen(false);
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    return (
        <header className="fixed w-full top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <img src={logo} alt="GlintOut" className="h-12 w-auto object-contain" />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className="text-secondary font-medium hover:text-primary transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Desktop Actions */}
                <div className="hidden lg:flex items-center gap-4">
                    <div className="relative lang-dropdown-container">
                        <button
                            className="flex items-center gap-1 text-secondary font-medium hover:text-primary"
                            onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                        >
                            <Globe className="w-5 h-5" />
                            <span>{language}</span>
                        </button>

                        {/* Language Dropdown */}
                        {isLangDropdownOpen && (
                            <div className="absolute top-full right-0 mt-2 w-32 bg-white rounded-lg shadow-lg py-2 border border-gray-100 flex flex-col">
                                {languages.map((lang) => (
                                    <button
                                        key={lang.name}
                                        onClick={() => {
                                            setLanguage(lang.name);
                                            setIsLangDropdownOpen(false);
                                        }}
                                        className={`text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center gap-2 ${language === lang.name ? 'text-primary font-bold' : 'text-secondary font-medium'
                                            }`}
                                    >
                                        {lang.name}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                    <Button variant="primary">{t('download_app')}</Button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden text-secondary"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4 px-4 flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className="text-secondary font-medium hover:text-primary py-2"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <div className="h-px bg-gray-100 my-2"></div>

                    {/* Mobile Language Selector (Expanded) */}
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-secondary font-bold py-2">
                            <Globe className="w-5 h-5" />
                            <span>Language</span>
                        </div>
                        <div className="pl-7 flex flex-col gap-2">
                            {languages.map((lang) => (
                                <button
                                    key={lang.name}
                                    onClick={() => {
                                        setLanguage(lang.name);
                                        setIsMenuOpen(false);
                                    }}
                                    className={`text-left text-sm ${language === lang.name ? 'text-primary font-bold' : 'text-secondary font-medium'
                                        }`}
                                >
                                    {lang.name}
                                </button>
                            ))}
                        </div>
                    </div>
                    <Button variant="primary" className="w-full">{t('download_app')}</Button>
                </div>
            )}
        </header>
    );
};

export default Header;
