import React from 'react';
import { 
  ArrowLeft, 
  ChevronRight, 
  Smartphone, 
  Building2, 
  Bell, 
  Shield, 
  HelpCircle, 
  Info,
  LogOut,
  User
} from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface SettingsScreenProps {
  userProfile: { name: string; email: string; avatar: string };
  onNavigate: (screen: string) => void;
}

export function SettingsScreen({ userProfile, onNavigate }: SettingsScreenProps) {
  const menuItems = [
    {
      icon: Smartphone,
      title: 'Connected Apps',
      subtitle: '3 apps connected',
      action: () => {}
    },
    {
      icon: Building2,
      title: 'Connected Banks',
      subtitle: '2 banks linked',
      action: () => {}
    },
    {
      icon: Bell,
      title: 'Notifications',
      subtitle: 'Push notifications enabled',
      action: () => {}
    },
    {
      icon: Shield,
      title: 'Security & Privacy',
      subtitle: 'Manage your security settings',
      action: () => {}
    },
    {
      icon: HelpCircle,
      title: 'Help & Support',
      subtitle: 'Get help when you need it',
      action: () => {}
    },
    {
      icon: Info,
      title: 'About BankPing',
      subtitle: 'Version 1.0.0',
      action: () => {}
    }
  ];

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-gray-100">
        <div className="flex items-center">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onNavigate('home-active')}
            className="mr-3 -ml-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-semibold text-gray-900">Settings</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Profile Section */}
        <div className="bg-white px-6 py-6 border-b border-gray-100">
          <div className="flex items-center">
            <Avatar className="w-16 h-16 mr-4">
              <AvatarImage src={userProfile.avatar} alt={userProfile.name} />
              <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold">
                {userProfile.name ? userProfile.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="font-semibold text-gray-900">{userProfile.name || 'User'}</h2>
              <p className="text-gray-500">{userProfile.email || 'user@example.com'}</p>
            </div>
            <Button variant="ghost" size="icon">
              <User className="w-5 h-5 text-gray-400" />
            </Button>
          </div>
        </div>

        {/* Menu Items */}
        <div className="px-6 py-4">
          <div className="space-y-1">
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={item.action}
                className="w-full bg-white rounded-xl p-4 flex items-center justify-between border border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center mr-4">
                    <item.icon className="w-5 h-5 text-gray-600" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-medium text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.subtitle}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            ))}
          </div>
        </div>

        {/* Sign Out */}
        <div className="px-6 pb-6">
          <button className="w-full bg-white rounded-xl p-4 flex items-center justify-center border border-gray-100 hover:bg-red-50 hover:border-red-200 transition-colors group">
            <LogOut className="w-5 h-5 text-red-600 mr-3" />
            <span className="font-medium text-red-600">Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
}