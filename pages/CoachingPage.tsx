import React from 'react';

const CoachingDetailCard: React.FC<{ title: string, content: string[], icon: React.ReactNode }> = ({ title, content, icon }) => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
        <div className="p-8">
            <div className="flex items-center">
                <div className="flex-shrink-0 h-12 w-12 rounded-md bg-brand-secondary text-white flex items-center justify-center">
                    {icon}
                </div>
                <h3 className="ml-4 text-2xl font-bold text-brand-dark">{title}</h3>
            </div>
            <div className="mt-6 text-gray-600 space-y-4">
                {content.map((text, index) => <p key={index}>{text}</p>)}
            </div>
        </div>
    </div>
);

const CoachingPage: React.FC = () => {
    return (
        <div className="bg-brand-light py-12 sm:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-brand-dark sm:text-5xl">Koçluk Hizmetleri</h1>
                    <p className="mt-4 max-w-3xl mx-auto text-xl text-gray-500">
                        Hayatınızın farklı alanlarında potansiyelinizi ortaya çıkarmak ve hedeflerinize ulaşmak için size özel tasarlanmış koçluk programları.
                    </p>
                </div>

                <div className="mt-16 space-y-12">
                    <CoachingDetailCard 
                        title="İlişki Koçluğu"
                        icon={<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>}
                        content={[
                            "İlişki Koçluğu, bireylerin ve çiftlerin daha sağlıklı, mutlu ve tatmin edici ilişkiler kurmalarına ve sürdürmelerine yardımcı olmayı hedefler. Bu süreçte iletişim becerilerini geliştirme, çatışma çözme stratejileri öğrenme ve duygusal bağları güçlendirme üzerine odaklanılır.",
                            "Mevcut ilişkinizdeki sorunları aşmak, partnerinizle daha derin bir bağ kurmak veya gelecekteki ilişkileriniz için sağlam bir temel oluşturmak istiyorsanız, ilişki koçluğu size rehberlik edebilir."
                        ]}
                    />

                    <CoachingDetailCard 
                        title="Yaşam Koçluğu"
                        icon={<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>}
                        content={[
                            "Yaşam Koçluğu, kişisel hedeflerinizi netleştirmeniz, potansiyelinizi en üst düzeye çıkarmanız ve hayallerinizdeki yaşama ulaşmanız için size yol arkadaşlığı yapar. Bu süreç, kendinize olan güveninizi artırmanıza, motivasyonunuzu yükseltmenize ve hayatınızdaki engelleri aşmanıza yardımcı olur.",
                            "Daha dengeli, anlamlı ve başarılı bir hayat sürmek için kişisel gelişim yolculuğunuzda size özel bir yol haritası sunar."
                        ]}
                    />

                    <CoachingDetailCard 
                        title="Kariyer Koçluğu"
                        icon={<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6"></path><path d="M16 10a4 4 0 0 0-8 0"></path><path d="M2 10V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4"></path></svg>}
                        content={[
                            "Kariyer Koçluğu, profesyonel hedeflerinize ulaşmanız, kariyerinizde bir sonraki adımı atmanız veya kariyer değişikliği yapmanız konusunda size stratejik destek sağlar. Yeteneklerinizi, ilgi alanlarınızı ve değerlerinizi analiz ederek size en uygun kariyer yolunu belirlemenize yardımcı olur.",
                            "İş arama süreçlerinden mülakat hazırlığına, liderlik becerilerinin geliştirilmesinden iş-yaşam dengesinin kurulmasına kadar geniş bir yelpazede destek sunar."
                        ]}
                    />
                </div>
            </div>
        </div>
    );
};

export default CoachingPage;