import React, { useState } from 'react';
import { Search, ChevronRight } from 'lucide-react';
import { Input } from './ui/input';

interface BankSelectionScreenProps {
  onBankSelected: () => void;
}

export function BankSelectionScreen({ onBankSelected }: BankSelectionScreenProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const popularBanks = [
    { name: 'Chase Bank', logo: '🏦', color: 'bg-blue-600' },
    { name: 'Bank of America', logo: '🏛️', color: 'bg-red-600' },
    { name: 'Wells Fargo', logo: '🏦', color: 'bg-yellow-600' },
    { name: 'Citi Bank', logo: '🏛️', color: 'bg-blue-500' },
    { name: 'Capital One', logo: '🏦', color: 'bg-orange-600' },
    { name: 'US Bank', logo: '🏛️', color: 'bg-green-600' },
    { name: 'TD Bank', logo: '🏦', color: 'bg-green-500' },
    { name: 'PNC Bank', logo: '🏛️', color: 'bg-blue-700' },
  ];

  const filteredBanks = popularBanks.filter(bank =>
    bank.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-gray-100">
        <h1 className="text-xl font-semibold text-gray-900 mb-4">Select Your Bank</h1>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search for your bank..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-gray-50 border-gray-200 rounded-xl h-12"
          />
        </div>
      </div>

      {/* Bank List */}
      <div className="flex-1 px-6 py-4">
        <div className="space-y-3">
          {filteredBanks.map((bank, index) => (
            <button
              key={index}
              onClick={onBankSelected}
              className="w-full bg-white rounded-xl p-4 flex items-center justify-between border border-gray-100 hover:border-blue-200 hover:bg-blue-50 transition-all duration-200 active:scale-98"
            >
              <div className="flex items-center">
                <div className={`w-12 h-12 ${bank.color} rounded-xl flex items-center justify-center mr-4`}>
                  <span className="text-xl">{bank.logo}</span>
                </div>
                <span className="font-medium text-gray-900">{bank.name}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          ))}
        </div>

        {/* View All Banks */}
        <button className="w-full mt-6 py-4 text-blue-600 font-medium border border-blue-200 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors">
          View All Banks
        </button>
      </div>
    </div>
  );
}