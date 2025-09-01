import React from 'react';
import { Shield, Building2 } from 'lucide-react';

export function SplashScreen() {
  return (
    <div className="h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 flex flex-col items-center justify-center text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-32 right-8 w-24 h-24 border border-white/20 rounded-full"></div>
        <div className="absolute top-1/2 right-20 w-16 h-16 border border-white/20 rounded-full"></div>
      </div>
      
      {/* Logo */}
      <div className="relative z-10 mb-8">
        <div className="flex items-center justify-center w-24 h-24 bg-white/10 rounded-3xl backdrop-blur-sm border border-white/20">
          <div className="relative">
            <Shield className="w-12 h-12 text-white" />
            <Building2 className="w-6 h-6 text-white absolute -bottom-1 -right-1 bg-blue-900 rounded-full p-1" />
          </div>
        </div>
      </div>
      
      {/* App Name */}
      <h1 className="text-4xl font-bold mb-2 tracking-tight">BankPing</h1>
      
      {/* Tagline */}
      <p className="text-lg text-blue-100 text-center px-8 mb-12">
        Secure Bank Verification Made Simple
      </p>
      
      {/* Loading Animation */}
      <div className="flex space-x-2">
        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
    </div>
  );
}