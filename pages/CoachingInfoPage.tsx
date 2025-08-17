
import React from 'react';

const CoachingInfoPage: React.FC = () => {
    return (
        <div className="py-20 bg-brand-light">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-brand-dark sm:text-5xl">Koçluk Nedir?</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                        Koçluk, bugününüzden hayalinizdeki geleceğe uzanan bir köprüdür.
                    </p>
                </div>
                
                <div className="bg-white p-8 rounded-lg shadow-lg space-y-6 text-lg text-gray-700">
                    <p>
                        <strong>Koçluk</strong>; terapi, danışmanlık veya mentorluk değildir. Geçmişe odaklanmak yerine, şu anki durumunuzu analiz ederek gelecekte olmak istediğiniz yere ulaşmanız için size özel bir yol haritası çizen, eylem odaklı bir ortaklık sürecidir.
                    </p>
                    <p>
                        Bir koç olarak benim görevim, size ne yapmanız gerektiğini söylemek değil, doğru sorularla kendi cevaplarınızı bulmanızı sağlamaktır. Potansiyelinizi en üst düzeye çıkarmanız, hedeflerinizi netleştirmeniz ve bu hedeflere ulaşmanızı engelleyen iç ve dış engelleri aşmanız için size destek olurum.
                    </p>
                    
                    <div>
                        <h2 className="text-2xl font-bold text-brand-dark mt-8 mb-4">Koçluk Süreci Nasıl İşler?</h2>
                        <ul className="list-disc list-inside space-y-2">
                            <li><strong>Keşif:</strong> Değerlerinizi, güçlü yönlerinizi ve hedeflerinizi belirleriz.</li>
                            <li><strong>Planlama:</strong> Hedeflerinize ulaşmak için somut, ölçülebilir ve gerçekçi adımlar içeren bir eylem planı oluştururuz.</li>
                            <li><strong>Eylem:</strong> Planınızı hayata geçirirken sizi motive eder, destekler ve sorumluluk almanızı sağlarım.</li>
                            <li><strong>Değerlendirme:</strong> İlerlemenizi düzenli olarak gözden geçirir, stratejileri günceller ve başarılarınızı kutlarız.</li>
                        </ul>
                    </div>

                     <div>
                        <h2 className="text-2xl font-bold text-brand-dark mt-8 mb-4">Kimler Koçluk Almalıdır?</h2>
                        <p>
                            Hayatında veya kariyerinde bir dönüm noktasında olan, hedeflerine ulaşmakta zorlanan, potansiyelini tam olarak kullanamadığını hisseden veya sadece daha tatmin edici bir yaşam sürmek isteyen herkes koçluk hizmetinden faydalanabilir.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoachingInfoPage;
