import React from 'react';
import { Shield, Lock, CheckCircle2 } from 'lucide-react';

export function BankConnectionLoadingScreen() {
  return (
    <div className="h-screen bg-white flex flex-col items-center justify-center px-6">
      {/* Bank Logo */}
      <div className="mb-8">
        <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mb-4">
          <span className="text-3xl">🏦</span>
        </div>
        <h2 className="text-lg font-medium text-gray-900 text-center">Chase Bank</h2>
      </div>

      {/* Loading Animation */}
      <div className="mb-8">
        <div className="relative w-24 h-24">
          <div className="absolute inset-0 border-4 border-blue-100 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Shield className="w-8 h-8 text-blue-600" />
          </div>
        </div>
      </div>

      {/* Status Text */}
      <div className="text-center mb-12">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Connecting to Chase Bank...
        </h3>
        <p className="text-gray-600">
          This may take a few seconds
        </p>
      </div>

      {/* Security Indicators */}
      <div className="space-y-4 w-full max-w-sm">
        <div className="flex items-center bg-green-50 p-4 rounded-xl border border-green-100">
          <Lock className="w-5 h-5 text-green-600 mr-3" />
          <span className="text-sm font-medium text-green-800">256-bit SSL Encryption</span>
        </div>
        
        <div className="flex items-center bg-green-50 p-4 rounded-xl border border-green-100">
          <CheckCircle2 className="w-5 h-5 text-green-600 mr-3" />
          <span className="text-sm font-medium text-green-800">Bank-grade Security</span>
        </div>
        
        <div className="flex items-center bg-green-50 p-4 rounded-xl border border-green-100">
          <Shield className="w-5 h-5 text-green-600 mr-3" />
          <span className="text-sm font-medium text-green-800">Read-only Access</span>
        </div>
      </div>
    </div>
  );
}