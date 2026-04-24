import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { DollarSign, Loader2, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export default function LoanPredictionPage() {
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    monthlyIncome: '',
    creditScore: '',
    loanAmount: '',
    landSize: '',
    tenure: '60',
  });

  const [prediction, setPrediction] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ reset old result
    setPrediction(null);
    setError('');
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:5001/loan", {
        method: "POST",
        cache: "no-store",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          income: Number(formData.monthlyIncome),
          creditScore: Number(formData.creditScore),
          loanAmount: Number(formData.loanAmount),
          landSize: Number(formData.landSize),
          tenure: Number(formData.tenure)
        })
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      const data = await response.json();
      console.log(data);

      setPrediction({
        approvalStatus: data.status.toLowerCase(),
        emiAmount: data.emi,
        interestRate: data.interestRate,
        riskLevel: data.riskLevel.toLowerCase(),
        totalAmount: data.emi * Number(formData.tenure),
        totalInterest:
          (data.emi * Number(formData.tenure)) -
          Number(formData.loanAmount),
        recommendations: [
          "Maintain good credit score",
          "Pay EMI on time"
        ]
      });

    } catch (err: any) {
      setError("Backend connection failed");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-8 h-8 text-green-600" />;
      case 'rejected':
        return <XCircle className="w-8 h-8 text-red-600" />;
      case 'conditional':
        return <AlertCircle className="w-8 h-8 text-yellow-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'conditional':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'high':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{t('loan.title')}</h1>
        <p className="text-gray-600 mt-2">{t('loan.subtitle')}</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">

            <input
              type="number"
              placeholder="Monthly Income"
              value={formData.monthlyIncome}
              onChange={(e) => handleChange('monthlyIncome', e.target.value)}
              className="w-full px-4 py-3 border rounded-lg"
              required
            />

            <input
              type="number"
              placeholder="Credit Score"
              value={formData.creditScore}
              onChange={(e) => handleChange('creditScore', e.target.value)}
              className="w-full px-4 py-3 border rounded-lg"
              required
            />

            <input
              type="number"
              placeholder="Loan Amount"
              value={formData.loanAmount}
              onChange={(e) => handleChange('loanAmount', e.target.value)}
              className="w-full px-4 py-3 border rounded-lg"
              required
            />

            <input
              type="number"
              placeholder="Land Size"
              value={formData.landSize}
              onChange={(e) => handleChange('landSize', e.target.value)}
              className="w-full px-4 py-3 border rounded-lg"
              required
            />

            <select
              value={formData.tenure}
              onChange={(e) => handleChange('tenure', e.target.value)}
              className="w-full px-4 py-3 border rounded-lg"
            >
              <option value="12">12 months</option>
              <option value="24">24 months</option>
              <option value="36">36 months</option>
              <option value="60">60 months</option>
            </select>

            {error && (
              <div className="p-4 bg-red-50 text-red-700 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-600 text-white rounded-lg flex items-center justify-center"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  {t('loan.predicting')}
                </>
              ) : (
                <>
                  <DollarSign className="w-5 h-5 mr-2" />
                  {t('loan.predict')}
                </>
              )}
            </button>

          </form>
        </div>

        <div>
          {prediction && (
            <div className="bg-white rounded-2xl shadow-lg p-8">

              <div className={`border-2 rounded-xl p-6 mb-6 ${getStatusColor(prediction.approvalStatus)}`}>
                <div className="flex justify-between items-center">
                  <div>
                    <p>Status</p>
                    <p className="text-2xl font-bold capitalize">
                      {prediction.approvalStatus}
                    </p>
                  </div>
                  {getStatusIcon(prediction.approvalStatus)}
                </div>
              </div>

              <p className="mb-3 text-xl font-bold">
                EMI: ₹{prediction.emiAmount.toLocaleString()}
              </p>

              <p className="mb-3">
                Interest Rate: {prediction.interestRate}%
              </p>

              <p className="mb-3">
                Risk Level:
                <span className={`ml-2 px-2 py-1 rounded ${getRiskColor(prediction.riskLevel)}`}>
                  {prediction.riskLevel}
                </span>
              </p>

              <p className="mb-3">
                Total Amount: ₹{prediction.totalAmount.toLocaleString()}
              </p>

              <p className="mb-3">
                Total Interest: ₹{prediction.totalInterest.toLocaleString()}
              </p>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}