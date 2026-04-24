import { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { Sprout, DollarSign, MapPin, Activity } from 'lucide-react';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const { t } = useLanguage();
  const { profile } = useAuth();

  const [stats, setStats] = useState({
    totalPredictions: 0,
    cropsPredicted: 0,
    loansEvaluated: 0,
  });

  const [recentCrops, setRecentCrops] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, [profile]);

  // ✅ Supabase removed
  const loadDashboardData = async () => {
    try {
      setStats({
        totalPredictions: 12,
        cropsPredicted: 7,
        loansEvaluated: 5,
      });

      setRecentCrops([]);
    } catch (error) {
      console.error("Dashboard error:", error);
    } finally {
      setLoading(false);
    }
  };

  const isExperienced = profile?.user_level === 'experienced';
  const isIntermediate =
    profile?.user_level === 'intermediate' || isExperienced;

  const quickActions = [
    {
      title: t('dashboard.predictCrop'),
      description: 'Find best crops for your land',
      icon: Sprout,
      color: 'from-green-500 to-emerald-600',
      page: 'crop',
    },
    {
      title: t('dashboard.checkLoan'),
      description: 'Calculate EMI and eligibility',
      icon: DollarSign,
      color: 'from-blue-500 to-cyan-600',
      page: 'loan',
    },
    {
      title: t('dashboard.analyzeLand'),
      description: 'Comprehensive land analysis',
      icon: MapPin,
      color: 'from-orange-500 to-amber-600',
      page: 'land',
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          {t('dashboard.welcome')}, {profile?.full_name || 'User'}!
        </h1>

        <p className="text-gray-600 mt-2">
          Level:{' '}
          <span className="font-semibold capitalize">
            {profile?.user_level || 'beginner'}
          </span>
        </p>
      </div>

      {/* Stats */}
      {isIntermediate && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

          <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">
                  {t('dashboard.totalPredictions')}
                </p>
                <p className="text-3xl font-bold mt-2">
                  {stats.totalPredictions}
                </p>
              </div>
              <Activity className="w-12 h-12 text-green-100 opacity-80" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">
                  {t('dashboard.cropsPredicted')}
                </p>
                <p className="text-3xl font-bold mt-2">
                  {stats.cropsPredicted}
                </p>
              </div>
              <Sprout className="w-12 h-12 text-blue-100 opacity-80" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm">
                  {t('dashboard.loansEvaluated')}
                </p>
                <p className="text-3xl font-bold mt-2">
                  {stats.loansEvaluated}
                </p>
              </div>
              <DollarSign className="w-12 h-12 text-orange-100 opacity-80" />
            </div>
          </div>

        </div>
      )}

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {t('dashboard.getStarted')}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <button
                key={action.page}
                onClick={() => onNavigate(action.page)}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105 text-left"
              >
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br ${action.color} mb-4`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {action.title}
                </h3>

                <p className="text-gray-600">
                  {action.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Predictions */}
      {isExperienced && recentCrops.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {t('dashboard.recentPredictions')}
          </h2>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <p>No recent predictions</p>
          </div>
        </div>
      )}

    </div>
  );
}