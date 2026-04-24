import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { MapPin, Upload, CheckCircle } from 'lucide-react';

export default function LandAnalysisPage() {
  const { t } = useLanguage();

  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [file, setFile] = useState<File | null>(null); // ✅ ADDED

  const simulateAnalysis = () => {
    if (!file) {
      alert("Please upload a file first");
      return;
    }

    setTimeout(() => {
      setAnalysisResults({
        soilHealth: 'Good',
        soilHealthScore: 78,
        moisture: 'Optimal',
        moistureLevel: 65,
        nutrients: {
          nitrogen: 'High',
          phosphorus: 'Medium',
          potassium: 'High',
          organic: 'Good',
        },
        recommendations: [
          'Soil pH is slightly acidic. Consider lime application.',
          'Good organic matter content detected.',
          'Moisture levels are optimal for most crops.',
          'Consider nitrogen-fixing crops in rotation.',
        ],
      });
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{t('landAnalysis.title')}</h1>
        <p className="text-gray-600 mt-2">{t('landAnalysis.subtitle')}</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-600 rounded-full mb-6">
              <MapPin className="w-10 h-10 text-white" />
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">
              {t('landAnalysis.uploadImage')}
            </h3>

            {/* ✅ FILE UPLOAD FIXED */}
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 mb-6 hover:border-orange-500 transition-all text-center">

              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="hidden"
                id="fileUpload"
              />

              <label htmlFor="fileUpload" className="cursor-pointer">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">
                  Click to upload or drag and drop
                </p>
                <p className="text-sm text-gray-500">
                  PNG, JPG up to 10MB
                </p>
              </label>

              {file && (
                <p className="mt-4 text-green-600 text-sm">
                  Selected: {file.name}
                </p>
              )}
            </div>

            <button
              onClick={simulateAnalysis}
              className="w-full py-3 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-amber-700 transition-all shadow-lg hover:shadow-xl"
            >
              Analyze Land
            </button>
          </div>
        </div>

        <div>
          {analysisResults ? (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Analysis Results</h2>

              <div className="space-y-6">
                <div className="bg-green-50 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-gray-900">{t('landAnalysis.soilHealth')}</h3>
                    <span className="text-2xl font-bold text-green-600">
                      {analysisResults.soilHealthScore}%
                    </span>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-gray-900">{t('landAnalysis.moistureLevel')}</h3>
                    <span className="text-2xl font-bold text-blue-600">
                      {analysisResults.moistureLevel}%
                    </span>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-5">
                  <h3 className="font-bold text-gray-900 mb-4">{t('landAnalysis.nutrientStatus')}</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(analysisResults.nutrients).map(([key, value]) => (
                      <div key={key} className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                        <span className="text-sm text-gray-700 capitalize">
                          {key}: <span className="font-semibold">{value as string}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-2xl p-12 text-center">
              <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Upload land image to get detailed analysis</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}