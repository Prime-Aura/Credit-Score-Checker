'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface CreditData {
  score: number;
  riskCategory: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  accountsOpen: number;
  onTimePayments: number;
  debtUtilization: number;
  openLoans: Array<{
    name: string;
    balance: number;
    limit: number;
    type: string;
  }>;
  paymentHistory: Array<{
    month: string;
    status: string;
  }>;
}

interface Recommendation {
  id: number;
  suggestionText: string;
  priority: 'high' | 'medium' | 'low';
  category: string;
  estimatedImpact: number;
}

interface DashboardData {
  hasReport: boolean;
  report?: {
    id: number;
    score: number;
    data: CreditData;
    recommendations: Recommendation[];
    createdAt: string;
  };
  message?: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [consentGiven, setConsentGiven] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      router.push('/login');
      return;
    }

    setUser(JSON.parse(userData));
    fetchDashboardData();
  }, [router]);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/dashboard', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        router.push('/login');
        return;
      }

      const data = await response.json();
      setDashboardData(data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !consentGiven) return;

    setIsUploading(true);
    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('consent', 'true');

      const response = await fetch('/api/credit-report/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      if (response.ok) {
        await fetchDashboardData();
        setSelectedFile(null);
        setConsentGiven(false);
      } else {
        const error = await response.json();
        alert(error.error || 'Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/');
  };

  const getScoreColor = (score: number) => {
    if (score >= 750) return 'text-green-600';
    if (score >= 700) return 'text-blue-600';
    if (score >= 650) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 750) return 'bg-green-100';
    if (score >= 700) return 'bg-blue-100';
    if (score >= 650) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
                             <h1 className="text-2xl font-bold text-indigo-600">CrediSure</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Welcome, {user?.name}</span>
              <button
                onClick={handleLogout}
                className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {!dashboardData?.hasReport ? (
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-center mb-8">
                             <h2 className="text-2xl font-bold text-gray-900 mb-2">
                 Welcome to CrediSure
               </h2>
              <p className="text-gray-600">
                Upload your credit report to get started with personalized insights and recommendations.
              </p>
            </div>

            <div className="max-w-md mx-auto">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                <div className="text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="mt-4">
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <span className="mt-2 block text-sm font-medium text-gray-900">
                        Upload your credit report
                      </span>
                      <span className="mt-1 block text-xs text-gray-500">
                        PDF, JPEG, PNG, or CSV files accepted
                      </span>
                    </label>
                    <input
                      id="file-upload"
                      name="file-upload"
                      type="file"
                      className="sr-only"
                      accept=".pdf,.jpg,.jpeg,.png,.csv"
                      onChange={handleFileChange}
                    />
                  </div>
                </div>
              </div>

              {selectedFile && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-md">
                  <p className="text-sm text-green-800">
                    Selected: {selectedFile.name}
                  </p>
                </div>
              )}

              <div className="mt-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={consentGiven}
                    onChange={(e) => setConsentGiven(e.target.checked)}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700">
                    I consent to share my credit report for analysis
                  </span>
                </label>
              </div>

              <button
                onClick={handleUpload}
                disabled={!selectedFile || !consentGiven || isUploading}
                className="mt-4 w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUploading ? 'Processing...' : 'Upload and Analyze'}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-medium text-gray-900">Your Credit Score</h2>
                  <p className="text-sm text-gray-500">Last updated: {new Date(dashboardData.report!.createdAt).toLocaleDateString()}</p>
                </div>
                <div className={`text-right ${getScoreBgColor(dashboardData.report!.data.score)} p-4 rounded-lg`}>
                  <div className={`text-3xl font-bold ${getScoreColor(dashboardData.report!.data.score)}`}>
                    {dashboardData.report!.data.score}
                  </div>
                  <div className="text-sm text-gray-600">
                    {dashboardData.report!.data.status}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Accounts Open</h3>
                <p className="text-3xl font-bold text-indigo-600">{dashboardData.report!.data.accountsOpen}</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-2">On-time Payments</h3>
                <p className="text-3xl font-bold text-green-600">{dashboardData.report!.data.onTimePayments}%</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Debt Utilization</h3>
                <p className="text-3xl font-bold text-orange-600">{dashboardData.report!.data.debtUtilization}%</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Recommendations</h2>
              <div className="space-y-4">
                {dashboardData.report!.recommendations.map((rec) => (
                  <div key={rec.id} className="border-l-4 border-indigo-500 pl-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-gray-900">{rec.suggestionText}</p>
                        <div className="mt-2 flex items-center space-x-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(rec.priority)}`}>
                            {rec.priority} priority
                          </span>
                          <span className="text-sm text-gray-500">
                            Estimated impact: +{rec.estimatedImpact} points
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Open Loans</h2>
              <div className="space-y-4">
                {dashboardData.report!.data.openLoans.map((loan, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-gray-900">{loan.name}</h3>
                        <p className="text-sm text-gray-500">Credit Account</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Balance</p>
                        <p className="font-medium text-gray-900">${loan.balance.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">Limit: ${loan.limit.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Data Management</h2>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">
                    You have full control over your data. You can delete your account and all associated data at any time.
                  </p>
                </div>
                <button className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 text-sm">
                  Delete My Data
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
