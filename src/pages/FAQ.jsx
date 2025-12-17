import React, { useState } from 'react';
import { Plus, Minus, Mail, Briefcase } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border border-gray-100 rounded-lg bg-white mb-4 overflow-hidden">
            <button
                className="w-full flex items-center justify-between p-4 text-left font-bold text-secondary hover:bg-gray-50 transition-colors"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span>{question}</span>
                {isOpen ? <Minus className="w-5 h-5 text-primary shrink-0" /> : <Plus className="w-5 h-5 text-primary shrink-0" />}
            </button>
            {isOpen && (
                <div className="p-4 pt-0 text-gray-600 text-sm border-t border-gray-50">
                    {answer}
                </div>
            )}
        </div>
    );
};

const FAQCategory = ({ title, questions }) => {
    return (
        <div className="mb-8">
            <h2 className="bg-primary text-white font-bold py-2 px-4 rounded-lg mb-4 text-sm uppercase tracking-wide">
                {title}
            </h2>
            <div>
                {questions.map((q, idx) => (
                    <FAQItem key={idx} question={q.question} answer={q.answer} />
                ))}
            </div>
        </div>
    );
};

const FAQ = () => {
    const { t } = useLanguage();

    const categories = [
        {
            title: t('cat_general'),
            questions: [
                { question: t('qa_area_q'), answer: t('qa_area_a') },
                { question: t('qa_hours_q'), answer: t('qa_hours_a') },
                { question: t('qa_where_q'), answer: t('qa_where_a') },
            ]
        },
        {
            title: t('cat_booking'),
            questions: [
                { question: t('qa_advance_q'), answer: t('qa_advance_a') },
                { question: t('qa_choose_q'), answer: t('qa_choose_a') },
                { question: t('qa_cancel_q'), answer: t('qa_cancel_a') },
                { question: t('qa_refund_q'), answer: t('qa_refund_a') },
            ]
        },
        {
            title: t('cat_process'),
            questions: [
                { question: t('qa_present_q'), answer: t('qa_present_a') },
                { question: t('qa_duration_q'), answer: t('qa_duration_a') },
                { question: t('qa_water_q'), answer: t('qa_water_a') },
                { question: t('qa_products_q'), answer: t('qa_products_a') },
                { question: t('qa_who_q'), answer: t('qa_who_a') },
            ]
        },
        {
            title: t('cat_payment'),
            questions: [
                { question: t('qa_cost_q'), answer: t('qa_cost_a') },
                { question: t('qa_pay_later_q'), answer: t('qa_pay_later_a') },
            ]
        },
        {
            title: t('cat_trouble'),
            questions: [
                { question: t('qa_login_q'), answer: t('qa_login_a') },
                { question: t('qa_late_q'), answer: t('qa_late_a') },
                { question: t('qa_notes_q'), answer: t('qa_notes_a') },
            ]
        },
    ];

    return (
        <div className="pt-24 min-h-screen bg-gray-50 pb-20">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-secondary mb-4">{t('faq_title')}</h1>
                    <p className="text-gray-600">{t('faq_subtitle')}</p>
                </div>

                {/* Categories */}
                {categories.map((cat, idx) => (
                    <FAQCategory key={idx} title={cat.title} questions={cat.questions} />
                ))}

                {/* Still Have Questions */}
                <div className="bg-white rounded-xl p-8 mt-12 shadow-sm text-center">
                    <h2 className="text-2xl font-bold text-secondary mb-4">{t('still_questions')}</h2>
                    <p className="text-gray-600 mb-8">{t('still_questions_desc')}</p>
                    <div className="flex flex-col md:flex-row justify-center gap-8">
                        <div className="flex flex-col items-center">
                            <div className="bg-primary text-white p-4 rounded-xl mb-4">
                                <Mail className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-secondary">{t('email_support')}</h3>
                            <a href="mailto:support@glintout.ch" className="text-gray-500 text-sm hover:text-primary">support@glintout.ch</a>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="bg-secondary text-white p-4 rounded-xl mb-4">
                                <Mail className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-secondary">{t('general_inquiries')}</h3>
                            <a href="mailto:info@glintout.ch" className="text-gray-500 text-sm hover:text-primary">info@glintout.ch</a>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="bg-primary/10 text-primary p-4 rounded-xl mb-4">
                                <Briefcase className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-secondary">{t('business')}</h3>
                            <a href="mailto:business@glintout.ch" className="text-gray-500 text-sm hover:text-primary">business@glintout.ch</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FAQ;
