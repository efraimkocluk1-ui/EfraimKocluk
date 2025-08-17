
import React from 'react';

const AboutPage: React.FC = () => {
    return (
        <div className="bg-white py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-brand-dark sm:text-5xl">Efraim Koçluk Hakkında</h1>
                    <p className="mt-4 text-xl text-gray-500">Potansiyelinizi keşfetmeniz için tutkuyla çalışan bir yol arkadaşı.</p>
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                    <div className="md:col-span-1">
                        <img src="https://picsum.photos/400/400?random=2" alt="Efraim Koçluk" className="rounded-full shadow-2xl mx-auto" />
                    </div>
                    <div className="md:col-span-2">
                        <h2 className="text-2xl font-bold text-brand-dark mb-4">Benim Hikayem</h2>
                        <p className="text-gray-600 mb-4">
                            Yıllar boyunca insan davranışlarına, potansiyeline ve kişisel gelişime duyduğum derin ilgi, beni koçluk mesleğine yönlendirdi. Her bireyin içinde keşfedilmeyi bekleyen bir güç olduğuna ve doğru rehberlikle bu gücün ortaya çıkarılabileceğine inanıyorum. Misyonum, danışanlarımın kendi içsel kaynaklarına ulaşmalarını, hedeflerini netleştirmelerini ve hayallerindeki yaşama doğru somut adımlar atmalarını sağlamaktır.
                        </p>
                        <p className="text-gray-600">
                            Uluslararası akreditasyona sahip koçluk eğitimlerimi tamamladıktan sonra ilişki, yaşam ve kariyer alanlarında uzmanlaştım. Sürekli öğrenmeye ve kendimi geliştirmeye olan bağlılığımla, en güncel ve etkili koçluk tekniklerini seanslarıma entegre ediyorum.
                        </p>
                    </div>
                </div>

                <div className="mt-20">
                    <h3 className="text-3xl font-bold text-center text-brand-dark mb-8">Felsefem</h3>
                    <div className="grid md:grid-cols-3 gap-8 text-center">
                        <div className="bg-brand-light p-6 rounded-lg">
                            <h4 className="text-xl font-semibold text-brand-primary mb-2">Empati</h4>
                            <p className="text-gray-700">Sizi yargılamadan dinler, durumunuzu anlamaya çalışırım.</p>
                        </div>
                        <div className="bg-brand-light p-6 rounded-lg">
                            <h4 className="text-xl font-semibold text-brand-primary mb-2">Gizlilik</h4>
                            <p className="text-gray-700">Tüm görüşmelerimiz tamamen gizli ve güvenli bir ortamda gerçekleşir.</p>
                        </div>
                        <div className="bg-brand-light p-6 rounded-lg">
                            <h4 className="text-xl font-semibold text-brand-primary mb-2">Eylem Odaklılık</h4>
                            <p className="text-gray-700">Sadece konuşmakla kalmaz, hedeflerinize yönelik adımlar atmanızı sağlarım.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
