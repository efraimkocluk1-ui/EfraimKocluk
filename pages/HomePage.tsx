import React from 'react';
import { Link } from 'react-router-dom';

const ServiceCard: React.FC<{ title: string; description: string; icon: React.ReactNode }> = ({ title, description, icon }) => (
    <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-brand-light mx-auto mb-6 text-brand-primary">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-brand-dark mb-3">{title}</h3>
        <p className="text-gray-600">{description}</p>
    </div>
);

const ProcessStep: React.FC<{ number: string; title: string; description: string; }> = ({ number, title, description }) => (
    <div className="relative">
        <div className="flex items-center justify-center w-16 h-16 mx-auto bg-brand-secondary text-white rounded-full text-2xl font-bold">
            {number}
        </div>
        <h3 className="text-xl font-semibold text-center mt-6 text-brand-dark">{title}</h3>
        <p className="text-center text-gray-600 mt-2">{description}</p>
    </div>
);

const HomePage: React.FC = () => {
    return (
        <div>
            {/* Hero Section */}
            <section className="relative bg-brand-dark overflow-hidden">
                <div className="absolute inset-0">
                    <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?q=80&w=2070&auto=format&fit=crop" alt="Şehir Manzarası Arkaplan" />
                    <div className="absolute inset-0 bg-brand-primary opacity-60"></div>
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
                            Hayatınızda Anlamlı Bir Değişim Yaratın
                        </h1>
                        <p className="mt-6 max-w-2xl mx-auto text-xl text-blue-100">
                            İlişki, yaşam ve kariyer hedeflerinize ulaşmanız için profesyonel koçluk desteği.
                        </p>
                        <div className="mt-10">
                            <Link to="/iletisim" className="inline-block bg-brand-accent text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-amber-600 transition duration-300">
                                Ücretsiz Ön Görüşme
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-20 bg-brand-light">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-brand-dark sm:text-4xl">
                            Koçluk Alanları
                        </h2>
                        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                            Size özel çözümlerle potansiyelinizi en üst düzeye çıkarın.
                        </p>
                    </div>
                    <div className="mt-12 grid gap-8 md:grid-cols-3">
                        <ServiceCard 
                            title="İlişki Koçluğu" 
                            description="Daha sağlıklı ve mutlu ilişkiler kurmanıza yardımcı olur." 
                            icon={<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>}
                        />
                        <ServiceCard 
                            title="Yaşam Koçluğu" 
                            description="Kişisel hedeflerinizi belirleyip onlara ulaşmanız için yol haritası çizer." 
                            icon={<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>}
                        />
                        <ServiceCard 
                            title="Kariyer Koçluğu" 
                            description="Kariyerinizde bir sonraki adımı atmanız için stratejik planlama yapar." 
                            icon={<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6"></path><path d="M16 10a4 4 0 0 0-8 0"></path><path d="M2 10V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4"></path></svg>}
                        />
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-extrabold text-brand-dark sm:text-4xl">Koçluk Sürecimiz</h2>
                        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                            Hedeflerinize ulaşmak için izlediğimiz 4 basit adım.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-4 gap-8">
                        <ProcessStep number="1" title="Tanışma" description="Ücretsiz ön görüşme ile hedeflerinizi ve beklentilerinizi anlıyoruz." />
                        <ProcessStep number="2" title="Planlama" description="Size özel, ölçülebilir hedeflerle bir yol haritası oluşturuyoruz." />
                        <ProcessStep number="3" title="Eylem" description="Düzenli seanslarla ilerlemenizi takip ediyor ve sizi motive ediyoruz." />
                        <ProcessStep number="4" title="Başarı" description="Hedeflerinize ulaştığınızda başarıyı kutluyor ve sürdürülebilirliği sağlıyoruz." />
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="bg-brand-light py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <img src="https://picsum.photos/600/600?random=1" alt="Efraim Koçluk" className="rounded-lg shadow-2xl" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-extrabold text-brand-dark sm:text-4xl">Efraim Koçluk Kimdir?</h2>
                        <p className="mt-4 text-lg text-gray-600">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae vestibulum vestibulum. Cras venenatis euismod malesuada.
                        </p>
                        <p className="mt-4 text-gray-600">
                            Curabitur sit amet quam id libero tincidunt commodo. Integer ac leo ut eros ullamcorper consequat. Nulla facilisi. Proin eget tortor ris.
                        </p>
                        <Link to="/hakkinda" className="mt-8 inline-block bg-brand-secondary text-white font-bold py-3 px-6 rounded-lg hover:bg-brand-primary transition duration-300">
                            Daha Fazla Bilgi
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Us Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-brand-dark sm:text-4xl">
                            Neden Efraim Koçluk?
                        </h2>
                        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                            Fark yaratan değerlerimizle hedeflerinize daha hızlı ulaşın.
                        </p>
                    </div>
                    <div className="mt-12 grid gap-8 md:grid-cols-3">
                        <ServiceCard 
                            title="Kişiye Özel Yaklaşım" 
                            description="Her bireyin benzersiz olduğuna inanıyoruz. Programlarımız, tamamen sizin hedeflerinize ve ihtiyaçlarınıza göre şekillendirilir." 
                            icon={<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>}
                        />
                        <ServiceCard 
                            title="Sonuç Odaklı Metodoloji" 
                            description="Sadece konuşmakla kalmıyor, sizi harekete geçirecek somut adımlar ve ölçülebilir hedeflerle ilerlemenizi sağlıyoruz." 
                            icon={<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>}
                        />
                        <ServiceCard 
                            title="Sertifikalı Uzmanlık" 
                            description="Uluslararası geçerliliğe sahip sertifikalarım ve sürekli eğitimlerimle size en etkili yöntemlerle destek oluyorum." 
                            icon={<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 15l-3.5-3.5 1.5-1.5L12 12l4.5-4.5 1.5 1.5L12 15z"></path><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"></path></svg>}
                        />
                    </div>
                </div>
            </section>

            {/* Final CTA Section */}
            <section className="bg-brand-dark">
                <div className="max-w-4xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                        <span className="block">Değişime Hazır Mısınız?</span>
                    </h2>
                    <p className="mt-4 text-lg leading-6 text-blue-100">
                        Hayalinizdeki yaşama doğru ilk adımı bugün atın. Potansiyelinizi birlikte keşfedelim.
                    </p>
                    <Link to="/iletisim" className="mt-8 w-full inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-brand-primary bg-white hover:bg-blue-50 sm:w-auto">
                        Ücretsiz Ön Görüşme Yap
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default HomePage;