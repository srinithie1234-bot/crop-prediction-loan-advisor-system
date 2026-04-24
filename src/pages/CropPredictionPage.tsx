import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Sprout, Loader, TrendingUp, Droplet, Calendar, DollarSign } from 'lucide-react';

export default function CropPredictionPage() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    landSize: '',
    soilType: 'loamy',
    temperature: '',
    humidity: '',
    rainfall: '',
    location: '',
  });
  const [predictions, setPredictions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const soilTypes = ['loamy', 'clay', 'sandy', 'black', 'red', 'alluvial'];

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setError('');
  setLoading(true);
  setPredictions([]);

  try {
    const response = await fetch("http://localhost:5000/api/crop", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        rainfall: parseFloat(formData.rainfall),
        temperature: parseFloat(formData.temperature),
        soil: formData.soilType === "loamy" ? 1 :
              formData.soilType === "clay" ? 2 : 3
      })
    });

    const data = await response.json();

    // convert your backend response → UI format
    setPredictions([
      {
        crop: data.recommended_crop,
        confidence: 90,
        expectedYield: "Good Yield",
        season: "Kharif",
        waterRequirement: "Medium",
        profitability: "High"
      }
    ]);

  } catch (err: any) {
    setError("Backend connection failed");
  } finally {
    setLoading(false);
  }
};

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{t('crop.title')}</h1>
        <p className="text-gray-600 mt-2">{t('crop.subtitle')}</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('crop.landSize')}
              </label>
              <input
                type="number"
                step="0.1"
                value={formData.landSize}
                onChange={(e) => handleChange('landSize', e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                placeholder="e.g., 5"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('crop.soilType')}
              </label>
              <select
                value={formData.soilType}
                onChange={(e) => handleChange('soilType', e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              >
                {soilTypes.map((soil) => (
                  <option key={soil} value={soil}>
                    {t(`crop.soilTypes.${soil}`)}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('crop.temperature')}
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.temperature}
                  onChange={(e) => handleChange('temperature', e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                  placeholder="25"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('crop.humidity')}
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.humidity}
                  onChange={(e) => handleChange('humidity', e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                  placeholder="70"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('crop.rainfall')}
              </label>
              <input
                type="number"
                step="0.1"
                value={formData.rainfall}
                onChange={(e) => handleChange('rainfall', e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                placeholder="800"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('crop.location')}
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => handleChange('location', e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                placeholder="e.g., Tamil Nadu"
              />
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <>
                  <Loader className="w-5 h-5 mr-2 animate-spin" />
                  {t('crop.predicting')}
                </>
              ) : (
                <>
                  <Sprout className="w-5 h-5 mr-2" />
                  {t('crop.predict')}
                </>
              )}
            </button>
          </form>
        </div>

        <div>
          {predictions.length > 0 && (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Sprout className="w-6 h-6 mr-2 text-green-600" />
                {t('crop.results')}
              </h2>

              <div className="space-y-4">
                {predictions.map((crop, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-bold text-gray-900">{crop.crop}</h3>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          crop.confidence >= 80
                            ? 'bg-green-100 text-green-800'
                            : crop.confidence >= 65
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {crop.confidence}% {t('crop.confidence')}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center text-gray-600">
                        <TrendingUp className="w-4 h-4 mr-2" />
                        {crop.expectedYield}
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Calendar className="w-4 h-4 mr-2" />
                        {crop.season}
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Droplet className="w-4 h-4 mr-2" />
                        {crop.waterRequirement}
                      </div>
                      <div className="flex items-center text-gray-600">
                        <DollarSign className="w-4 h-4 mr-2" />
                        {crop.profitability}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {predictions.length === 0 && !loading && (
            <div className="bg-gray-50 rounded-2xl p-12 text-center">
              <Sprout className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Enter your land details to get crop recommendations</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
