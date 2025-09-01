import React, { useState } from 'react';
import { ArrowLeft, Filter, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { Button } from './ui/button';

interface VerificationHistoryScreenProps {
  onNavigate: (screen: string) => void;
}

export function VerificationHistoryScreen({ onNavigate }: VerificationHistoryScreenProps) {
  const [filter, setFilter] = useState('all');

  const verifications = [
    {
      id: 1,
      app: 'CashApp',
      appIcon: '$',
      bank: 'Chase Bank',
      bankIcon: '🏦',
      status: 'approved',
      date: '2 minutes ago',
      color: 'bg-green-600'
    },
    {
      id: 2,
      app: 'Venmo',
      appIcon: 'V',
      bank: 'Wells Fargo',
      bankIcon: '🏦',
      status: 'approved',
      date: '1 hour ago',
      color: 'bg-blue-500'
    },
    {
      id: 3,
      app: 'PayPal',
      appIcon: 'P',
      bank: 'Bank of America',
      bankIcon: '🏛️',
      status: 'denied',
      date: 'Yesterday',
      color: 'bg-blue-600'
    },
    {
      id: 4,
      app: 'Zelle',
      appIcon: 'Z',
      bank: 'Chase Bank',
      bankIcon: '🏦',
      status: 'pending',
      date: '2 days ago',
      color: 'bg-purple-600'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case 'denied':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'denied':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredVerifications = filter === 'all' 
    ? verifications 
    : verifications.filter(v => v.status === filter);

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-gray-100">
        <div className="flex items-center mb-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onNavigate('home-active')}
            className="mr-3 -ml-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-semibold text-gray-900">Verification History</h1>
        </div>

        {/* Filter Buttons */}
        <div className="flex space-x-2">
          {['all', 'approved', 'denied', 'pending'].map((filterOption) => (
            <Button
              key={filterOption}
              variant={filter === filterOption ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(filterOption)}
              className={`px-4 py-2 rounded-full text-sm ${
                filter === filterOption 
                  ? 'bg-blue-600 text-white' 
                  : 'border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {filterOption === 'all' ? 'All' : getStatusText(filterOption)}
            </Button>
          ))}
        </div>
      </div>

      {/* Verification List */}
      <div className="flex-1 px-6 py-4 overflow-y-auto">
        <div className="space-y-3">
          {filteredVerifications.map((verification) => (
            <div
              key={verification.id}
              className="bg-white rounded-xl p-4 border border-gray-100"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center">
                  <div className={`w-12 h-12 ${verification.color} rounded-xl flex items-center justify-center mr-3`}>
                    <span className="text-white font-semibold">{verification.appIcon}</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{verification.app}</h3>
                    <p className="text-sm text-gray-500">requested verification</p>
                  </div>
                </div>
                <div className="flex items-center">
                  {getStatusIcon(verification.status)}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-lg mr-2">{verification.bankIcon}</span>
                  <span className="text-sm font-medium text-gray-700">{verification.bank}</span>
                </div>
                <div className="text-right">
                  <div className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(verification.status)}`}>
                    {getStatusText(verification.status)}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{verification.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredVerifications.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Filter className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-medium text-gray-900 mb-2">No verifications found</h3>
            <p className="text-gray-500 text-sm">No verifications match the selected filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}