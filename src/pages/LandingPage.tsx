import { useState } from 'react';
import { Sprout, TrendingUp, Award } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface LandingPageProps {
  onLevelSelect: (level: 'beginner' | 'intermediate' | 'experienced') => void;
}

export default function LandingPage({ onLevelSelect }: LandingPageProps) {
  const { t } = useLanguage();
  const [selectedLevel, setSelectedLevel] = useState<'beginner' | 'intermediate' | 'experienced' | null>(null);

  const levels = [
    {
      id: 'beginner' as const,
      icon: Sprout,
      title: t('landing.beginner'),
      description: t('landing.beginnerDesc'),
      color: 'from-green-400 to-emerald-500',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-300',
    },
    {
      id: 'intermediate' as const,
      icon: TrendingUp,
      title: t('landing.intermediate'),
      description: t('landing.intermediateDesc'),
      color: 'from-blue-400 to-cyan-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-300',
    },
    {
      id: 'experienced' as const,
      icon: Award,
      title: t('landing.experienced'),
      description: t('landing.experiencedDesc'),
      color: 'from-orange-400 to-amber-500',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-300',
    },
  ];

  const handleContinue = () => {
    if (selectedLevel) {
      onLevelSelect(selectedLevel);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            {t('landing.welcome')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('landing.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {levels.map((level) => {
            const Icon = level.icon;
            const isSelected = selectedLevel === level.id;

            return (
              <button
                key={level.id}
                onClick={() => setSelectedLevel(level.id)}
                className={`relative overflow-hidden rounded-2xl p-8 transition-all duration-300 transform hover:scale-105 border-4 ${
                  isSelected
                    ? `${level.borderColor} shadow-2xl scale-105`
                    : 'border-transparent shadow-lg hover:shadow-xl'
                } ${level.bgColor}`}
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${level.color} opacity-10 rounded-full -mr-8 -mt-8`} />

                <div className="relative z-10">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${level.color} mb-6`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {level.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {level.description}
                  </p>

                  {isSelected && (
                    <div className="mt-4">
                      <div className="inline-flex items-center px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-900 shadow-md">
                        Selected
                      </div>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="text-center">
          <button
            onClick={handleContinue}
            disabled={!selectedLevel}
            className={`px-12 py-4 rounded-full text-lg font-semibold transition-all duration-300 ${
              selectedLevel
                ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 shadow-lg hover:shadow-xl transform hover:scale-105'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {t('landing.continue')}
          </button>
        </div>
      </div>
    </div>
  );
}
