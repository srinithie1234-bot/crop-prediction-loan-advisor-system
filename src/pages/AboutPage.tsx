import { useLanguage } from '../contexts/LanguageContext';
import { BookOpen, Calendar, Award, Lightbulb } from 'lucide-react';

export default function AboutPage() {
  const { t } = useLanguage();

  const farmingTips = [
    { icon: Lightbulb, text: t('about.tip1') },
    { icon: Lightbulb, text: t('about.tip2') },
    { icon: Lightbulb, text: t('about.tip3') },
    { icon: Lightbulb, text: t('about.tip4') },
  ];

  const seasonalCrops = [
    {
      season: t('about.kharif'),
      crops: t('about.kharifCrops'),
      color: 'from-green-500 to-emerald-600',
      icon: '🌾',
    },
    {
      season: t('about.rabi'),
      crops: t('about.rabiCrops'),
      color: 'from-blue-500 to-cyan-600',
      icon: '🌾',
    },
    {
      season: t('about.zaid'),
      crops: t('about.zaidCrops'),
      color: 'from-orange-500 to-amber-600',
      icon: '🍉',
    },
  ];

  const govSchemes = [
    { title: 'PM-KISAN', desc: t('about.scheme1') },
    { title: 'Soil Health Card', desc: t('about.scheme2') },
    { title: 'Fasal Bima Yojana', desc: t('about.scheme3') },
    { title: 'Kisan Credit Card', desc: t('about.scheme4') },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('about.title')}</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          {t('app.tagline')}
        </p>
      </div>

      <div className="mb-12">
        <div className="flex items-center mb-6">
          <BookOpen className="w-8 h-8 text-green-600 mr-3" />
          <h2 className="text-3xl font-bold text-gray-900">{t('about.farmingTips')}</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {farmingTips.map((tip, index) => {
            const Icon = tip.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all border-l-4 border-green-500"
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <Icon className="w-6 h-6 text-green-600 mt-1" />
                  </div>
                  <p className="ml-4 text-gray-700 leading-relaxed">{tip.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mb-12">
        <div className="flex items-center mb-6">
          <Calendar className="w-8 h-8 text-blue-600 mr-3" />
          <h2 className="text-3xl font-bold text-gray-900">{t('about.seasonalGuide')}</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {seasonalCrops.map((season, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105"
            >
              <div className={`bg-gradient-to-br ${season.color} p-6 text-white`}>
                <div className="text-4xl mb-3">{season.icon}</div>
                <h3 className="text-xl font-bold">{season.season}</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700 leading-relaxed">{season.crops}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center mb-6">
          <Award className="w-8 h-8 text-orange-600 mr-3" />
          <h2 className="text-3xl font-bold text-gray-900">{t('about.govSchemes')}</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {govSchemes.map((scheme, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all border border-orange-200"
            >
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-full flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{scheme.title}</h3>
                  <p className="text-gray-700">{scheme.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-8 text-white text-center shadow-xl">
        <h3 className="text-2xl font-bold mb-4">Need Help?</h3>
        <p className="text-green-100 mb-6">
          Our team is here to support you on your farming journey
        </p>
        <button className="px-8 py-3 bg-white text-green-600 rounded-lg font-semibold hover:bg-green-50 transition-all shadow-lg">
          {t('about.contactUs')}
        </button>
      </div>
    </div>
  );
}
