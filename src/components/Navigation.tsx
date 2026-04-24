import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { Sprout, Home, Leaf, DollarSign, MapPin, Info, LogOut, Globe } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const { t, language, setLanguage } = useLanguage();
  const { signOut, profile } = useAuth();

  const navItems = [
    { id: 'home', label: t('nav.home'), icon: Home },
    { id: 'crop', label: t('nav.cropPrediction'), icon: Leaf },
    { id: 'loan', label: t('nav.loanPrediction'), icon: DollarSign },
    { id: 'land', label: t('nav.landAnalysis'), icon: MapPin },
    { id: 'about', label: t('nav.about'), icon: Info },
  ];

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'ta', label: 'தமிழ்' },
    { code: 'hi', label: 'हिंदी' },
  ];

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <Sprout className="w-8 h-8 text-green-600" />
              <span className="ml-2 text-xl font-bold text-gray-900 hidden md:block">
                {t('app.title')}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center ${
                      currentPage === item.id
                        ? 'bg-green-100 text-green-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="relative group">
              <button className="flex items-center px-3 py-2 rounded-lg hover:bg-gray-100 transition-all">
                <Globe className="w-5 h-5 text-gray-600" />
              </button>
              <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code as any)}
                    className={`w-full text-left px-4 py-2 hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg transition-all ${
                      language === lang.code ? 'bg-green-50 text-green-700 font-semibold' : 'text-gray-700'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative group">
              <button className="flex items-center px-3 py-2 rounded-lg hover:bg-gray-100 transition-all">
                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {profile?.full_name.charAt(0).toUpperCase()}
                </div>
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <div className="px-4 py-3 border-b border-gray-200">
                  <p className="text-sm font-semibold text-gray-900">{profile?.full_name}</p>
                  <p className="text-xs text-gray-600 capitalize">{profile?.user_level}</p>
                </div>
                <button
                  onClick={signOut}
                  className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 rounded-b-lg transition-all flex items-center"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  {t('auth.logout')}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="md:hidden pb-3 flex overflow-x-auto space-x-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center whitespace-nowrap ${
                  currentPage === item.id
                    ? 'bg-green-100 text-green-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
