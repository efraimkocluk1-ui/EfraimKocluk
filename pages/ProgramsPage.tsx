
import React from 'react';
import { Link } from 'react-router-dom';

const ProgramCard: React.FC<{ title: string; duration: string; description: string; }> = ({ title, duration, description }) => (
    <div className="bg-white p-8 rounded-lg shadow-md flex flex-col">
        <h3 className="text-2xl font-bold text-brand-dark mb-2">{title}</h3>
        <p className="text-brand-secondary font-semibold mb-4">{duration}</p>
        <p className="text-gray-600 flex-grow">{description}</p>
        <div className="mt-6">
            <Link to="/iletisim" className="text-brand-primary font-semibold hover:underline">
                Detaylı Bilgi Al &rarr;
            </Link>
        </div>
    </div>
);


const ProgramsPage: React.FC = () => {
    return (
        <div className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-brand-dark sm:text-5xl">Programlar</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                        Hedeflerinize ulaşmanız için tasarlanmış yapılandırılmış koçluk programlarımız.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <ProgramCard 
                        title="Başlangıç Paketi"
                        duration="4 Seans / 1 Ay"
                        description="Koçluk sürecine harika bir başlangıç yapmak, hedeflerinizi netleştirmek ve ilk adımları atmak için ideal bir program."
                    />
                    <ProgramCard 
                        title="Dönüşüm Paketi"
                        duration="12 Seans / 3 Ay"
                        description="Hayatınızda kalıcı ve anlamlı değişiklikler yaratmak isteyenler için tasarlanmış kapsamlı bir koçluk yolculuğu."
                    />
                     <ProgramCard 
                        title="Ustalık Paketi"
                        duration="24 Seans / 6 Ay"
                        description="Potansiyelinizin zirvesine ulaşmak, derinlemesine bir kişisel gelişim sağlamak ve ustalık seviyesinde sonuçlar elde etmek için."
                    />
                     <ProgramCard 
                        title="Tek Seanslık Odak"
                        duration="1 Seans"
                        description="Belirli bir konuda hızlı bir şekilde netlik kazanmak, bir karar vermek veya acil bir soruna çözüm bulmak için yoğunlaştırılmış seans."
                    />
                </div>
            </div>
        </div>
    );
};

export default ProgramsPage;