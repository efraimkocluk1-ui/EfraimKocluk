
import React from 'react';
import { Link } from 'react-router-dom';

const SeminarCard: React.FC<{ title: string; date: string; description: string; status: 'Yakında' | 'Geçmiş' }> = ({ title, date, description, status }) => {
    const isUpcoming = status === 'Yakında';
    return (
        <div className={`bg-white p-6 rounded-lg shadow-md border-l-4 ${isUpcoming ? 'border-brand-accent' : 'border-gray-300'}`}>
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-xl font-bold text-brand-dark">{title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{date}</p>
                </div>
                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${isUpcoming ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-800'}`}>
                    {status}
                </span>
            </div>
            <p className="text-gray-600 mt-4">{description}</p>
        </div>
    );
};

const SeminarsPage: React.FC = () => {
    return (
        <div className="py-20 bg-brand-light">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-brand-dark sm:text-5xl">Seminerler</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                        Bilgi ve deneyimlerimi paylaştığım, ilham veren ve bilgilendirici seminerler.
                    </p>
                </div>

                <div className="space-y-8">
                    <SeminarCard 
                        title="Etkili İletişim Sanatı"
                        date="25 Ekim 2024"
                        description="Kişisel ve profesyonel yaşamda daha güçlü bağlar kurmak için iletişimin sırlarını keşfedin."
                        status="Yakında"
                    />
                    <SeminarCard 
                        title="Stres Yönetimi ve Duygusal Zeka"
                        date="15 Kasım 2024"
                        description="Zorlu durumlarla başa çıkma, duygularınızı anlama ve yönetme becerilerinizi geliştirin."
                        status="Yakında"
                    />
                    <SeminarCard 
                        title="Hedef Belirleme ve Motivasyon"
                        date="12 Eylül 2024"
                        description="Hayallerinizi somut hedeflere dönüştürmenin ve bu hedeflere ulaşmak için motivasyonunuzu sürekli kılmanın yolları."
                        status="Geçmiş"
                    />
                    <SeminarCard 
                        title="İş ve Yaşam Dengesi"
                        date="20 Temmuz 2024"
                        description="Kariyer hedeflerinizi gerçekleştirirken kişisel yaşamınıza da zaman ayırmanın ve denge kurmanın pratik yöntemleri."
                        status="Geçmiş"
                    />
                </div>
                <div className="mt-16 text-center">
                    <Link
                        to="/iletisim"
                        className="inline-block bg-brand-primary text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-blue-800 transition duration-300"
                    >
                        İletişime Geç &rarr;
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default SeminarsPage;