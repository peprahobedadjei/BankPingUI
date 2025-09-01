import React from 'react';
import { Button } from './ui/button';
import { Shield, Home, Clock, Settings, Smartphone } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface HomeEmptyScreenProps {
  userProfile: { name: string; email: string; avatar: string };
  onNavigate: (screen: string) => void;
  onApprovalRequest: (request: any) => void;
}

export function HomeEmptyScreen({ userProfile, onNavigate, onApprovalRequest }: HomeEmptyScreenProps) {
  return (
    <div className="h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Shield className="w-6 h-6 text-blue-600" />
            <span className="text-lg font-bold text-gray-900">BankPing</span>
          </div>
        </div>
        <Avatar className="w-8 h-8">
          <AvatarImage src={userProfile.avatar} alt={userProfile.name} />
          <AvatarFallback className="bg-blue-100 text-blue-600 text-sm font-semibold">
            {userProfile.name ? userProfile.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U'}
          </AvatarFallback>
        </Avatar>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 px-6 py-12 flex flex-col items-center justify-center">
        {/* Illustration */}
        <div className="relative mb-12">
          {/* Main Phone */}
          <div className="w-32 h-48 bg-gradient-to-b from-blue-50 to-blue-100 rounded-2xl border-4 border-white shadow-lg flex items-center justify-center">
            <Smartphone className="w-16 h-16 text-blue-600" />
          </div>
          
          {/* Shield Overlay */}
          <div className="absolute -top-4 -right-4 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
            <Shield className="w-8 h-8 text-white" />
          </div>
          
          {/* Floating Icons */}
          <div className="absolute -left-6 top-8 w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-blue-600 rounded"></div>
          </div>
          <div className="absolute -right-2 bottom-8 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
          </div>
        </div>
        
        {/* Text Content */}
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-4">
          You're All Set!
        </h2>
        <p className="text-gray-600 text-center leading-relaxed max-w-sm mb-8">
          When apps request bank verification, you'll get notified here. Your financial data stays secure.
        </p>
        
        {/* Action Buttons */}
        <div className="space-y-3 w-full max-w-sm">
          <Button variant="outline" className="w-full border-blue-600 text-blue-600 hover:bg-blue-50">
            Learn More About BankPing
          </Button>
          <Button 
            onClick={() => onApprovalRequest({ app: 'CashApp', icon: '$', type: 'demo' })}
            className="w-full bg-green-600 hover:bg-green-700 text-white"
          >
            Try Demo Request
          </Button>
        </div>
      </div>
      
      {/* Bottom Navigation */}
      <div className="border-t border-gray-100 bg-white">
        <div className="flex items-center justify-around py-2">
          <button className="flex flex-col items-center py-3 px-6 text-blue-600">
            <Home className="w-5 h-5 mb-1" />
            <span className="text-xs font-medium">Home</span>
          </button>
          <button 
            onClick={() => onNavigate('history')}
            className="flex flex-col items-center py-3 px-6 text-gray-400 hover:text-blue-600 transition-colors"
          >
            <Clock className="w-5 h-5 mb-1" />
            <span className="text-xs">History</span>
          </button>
          <button 
            onClick={() => onNavigate('settings')}
            className="flex flex-col items-center py-3 px-6 text-gray-400 hover:text-blue-600 transition-colors"
          >
            <Settings className="w-5 h-5 mb-1" />
            <span className="text-xs">Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
}