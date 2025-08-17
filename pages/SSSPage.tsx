
import React, { useState } from 'react';

const faqData = [
    {
        question: 'Koçluk ve terapi arasındaki fark nedir?',
        answer: 'Terapi genellikle geçmiş travmaları ve ruhsal sağlık sorunlarını çözmeye odaklanırken, koçluk geleceğe odaklıdır. Koçluk, bireylerin hedeflerine ulaşmaları ve potansiyellerini en üst düzeye çıkarmaları için eylem odaklı stratejiler geliştirir.'
    },
    {
        question: 'İlk seansta ne beklemeliyim?',
        answer: 'İlk seans genellikle bir tanışma ve keşif seansıdır. Bu seansta hedeflerinizi, beklentilerinizi ve koçluk sürecinden ne elde etmek istediğinizi konuşuruz. Bu, aramızdaki uyumu değerlendirmek ve yol haritamızı belirlemek için harika bir fırsattır.'
    },
    {
        question: 'Seanslar ne kadar sürer ve ne sıklıkla yapılır?',
        answer: 'Standart bir koçluk seansı genellikle 50-60 dakika sürer. Seans sıklığı, hedeflerinize ve ihtiyaçlarınıza bağlı olarak haftada bir veya iki haftada bir olarak belirlenir. Bu konuyu ilk görüşmemizde birlikte kararlaştırırız.'
    },
    {
        question: 'Görüşmeler online mı yapılıyor?',
        answer: 'Evet, seanslarımızın tamamı online olarak video konferans yoluyla yapılmaktadır. Bu sayede dünyanın her yerinden danışanlarıma esnek ve konforlu bir hizmet sunabiliyorum.'
    },
    {
        question: 'Koçluk sürecinin başarısı neye bağlıdır?',
        answer: 'Başarı, koç ve danışan arasındaki güçlü bir ortaklığa ve danışanın sürece olan bağlılığına bağlıdır. Açık iletişim, kararlılık ve belirlenen eylem adımlarını uygulama isteği, istenen sonuçlara ulaşmada kilit rol oynar.'
    }
];

const AccordionItem: React.FC<{ question: string; answer: string; }> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-gray-200 py-4">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center text-left text-lg font-medium text-brand-dark focus:outline-none"
                aria-expanded={isOpen}
            >
                <span>{question}</span>
                <svg
                    className={`w-5 h-5 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>
            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 mt-4' : 'max-h-0'}`}>
                 <p className="text-gray-600 pr-4">{answer}</p>
            </div>
        </div>
    );
};


const SSSPage: React.FC = () => {
    return (
        <div className="py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-brand-dark sm:text-5xl">Sıkça Sorulan Sorular</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                        Aklınızdaki soruların cevaplarını burada bulabilirsiniz.
                    </p>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-lg">
                    {faqData.map((item, index) => (
                        <AccordionItem key={index} question={item.question} answer={item.answer} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SSSPage;
