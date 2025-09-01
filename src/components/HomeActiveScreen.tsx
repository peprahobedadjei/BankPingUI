import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Shield, Home, Clock, Settings, ChevronRight } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface HomeActiveScreenProps {
  userProfile: { name: string; email: string; avatar: string };
  onNavigate: (screen: string) => void;
}

export function HomeActiveScreen({ userProfile, onNavigate }: HomeActiveScreenProps) {
  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6 bg-white border-b border-gray-100">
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
      <div className="flex-1 p-6 space-y-6">
        {/* Welcome Section */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Good morning, {userProfile.name ? userProfile.name.split(' ')[0] : 'User'}
          </h1>
          <p className="text-gray-600">
            Your recent verification activity
          </p>
        </div>
        
        {/* Recent Verification Card */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-start space-x-4">
              {/* App Icon */}
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-lg">$</span>
              </div>
              
              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">CashApp</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Requested bank verification
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      2 minutes ago
                    </p>
                  </div>
                  <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                    Approved
                  </Badge>
                </div>
              </div>
            </div>
            
            {/* Bank Info */}
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">🏦</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Chase Bank</p>
                  <p className="text-xs text-gray-500">Checking •••• 4567</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Previous Verification */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-start space-x-4">
              {/* App Icon */}
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-lg">V</span>
              </div>
              
              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">Venmo</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Requested bank verification
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      1 hour ago
                    </p>
                  </div>
                  <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                    Approved
                  </Badge>
                </div>
              </div>
            </div>
            
            {/* Bank Info */}
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-yellow-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">🏦</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Wells Fargo</p>
                  <p className="text-xs text-gray-500">Savings •••• 8901</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* View All Activity */}
        <Button 
          variant="ghost" 
          className="w-full justify-between text-blue-600"
          onClick={() => onNavigate('history')}
        >
          View All Activity
          <ChevronRight className="w-4 h-4" />
        </Button>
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