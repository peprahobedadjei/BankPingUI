import React from 'react';
import { CheckCircle2, Share2 } from 'lucide-react';
import { Button } from './ui/button';

interface SuccessScreenProps {
  onComplete: () => void;
}

export function SuccessScreen({ onComplete }: SuccessScreenProps) {
  return (
    <div className="h-screen bg-white flex flex-col items-center justify-center px-6">
      {/* Success Icon */}
      <div className="mb-8">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-12 h-12 text-green-600" />
        </div>
      </div>

      {/* Success Message */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          Bank Account Verified!
        </h1>
        <p className="text-gray-600 px-4">
          CashApp can now access your account information
        </p>
      </div>

      {/* App Details */}
      <div className="w-full max-w-sm bg-gray-50 rounded-xl p-4 mb-8">
        <div className="flex items-center mb-3">
          <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center mr-3">
            <span className="text-white font-semibold">$</span>
          </div>
          <div>
            <h3 className="font-medium text-gray-900">CashApp</h3>
            <p className="text-sm text-gray-500">Connected to Chase Bank</p>
          </div>
        </div>
        
        <div className="space-y-2 text-sm">
          <div className="flex items-center text-green-600">
            <CheckCircle2 className="w-4 h-4 mr-2" />
            <span>Account ownership confirmed</span>
          </div>
          <div className="flex items-center text-green-600">
            <CheckCircle2 className="w-4 h-4 mr-2" />
            <span>Bank name shared</span>
          </div>
          <div className="flex items-center text-green-600">
            <CheckCircle2 className="w-4 h-4 mr-2" />
            <span>Account type verified</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full max-w-sm space-y-3">
        <Button
          onClick={onComplete}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl h-12"
        >
          Done
        </Button>
        
        <Button
          variant="outline"
          className="w-full border-blue-200 text-blue-600 py-3 rounded-xl h-12 hover:bg-blue-50"
        >
          <Share2 className="w-4 h-4 mr-2" />
          Share with another app
        </Button>
      </div>
    </div>
  );
}