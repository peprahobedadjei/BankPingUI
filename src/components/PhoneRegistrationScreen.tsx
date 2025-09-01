import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ArrowLeft, Phone } from 'lucide-react';

interface PhoneRegistrationScreenProps {
  onPhoneSubmit: (phone: string) => void;
}

export function PhoneRegistrationScreen({ onPhoneSubmit }: PhoneRegistrationScreenProps) {
  const [country, setCountry] = useState('US');
  const [phoneNumber, setPhoneNumber] = useState('');
  
  const isValidPhone = phoneNumber.length >= 10;
  
  return (
    <div className="h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-100">
        <Button variant="ghost" size="icon">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-lg font-semibold">Get Started</h1>
        <div className="w-10"></div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 px-6 py-8">
        {/* Icon */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
            <Phone className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        
        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-4">
          Enter your phone number
        </h2>
        <p className="text-gray-600 text-center mb-12 leading-relaxed">
          We'll send a verification code to confirm your number and keep your account secure.
        </p>
        
        {/* Phone Input Form */}
        <div className="space-y-6">
          {/* Country Selector */}
          <div className="space-y-2">
            <Label htmlFor="country">Country</Label>
            <Select value={country} onValueChange={setCountry}>
              <SelectTrigger className="h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="US">🇺🇸 United States (+1)</SelectItem>
                <SelectItem value="CA">🇨🇦 Canada (+1)</SelectItem>
                <SelectItem value="GB">🇬🇧 United Kingdom (+44)</SelectItem>
                <SelectItem value="DE">🇩🇪 Germany (+49)</SelectItem>
                <SelectItem value="FR">🇫🇷 France (+33)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {/* Phone Number Input */}
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                +1
              </div>
              <Input
                id="phone"
                type="tel"
                placeholder="(555) 123-4567"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="h-12 pl-12"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Section */}
      <div className="p-6 space-y-6">
        {/* Continue Button */}
        <Button 
          onClick={() => onPhoneSubmit(phoneNumber)}
          className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white"
          disabled={!isValidPhone}
        >
          Continue
        </Button>
        
        {/* Info Text */}
        <p className="text-sm text-gray-500 text-center leading-relaxed">
          We'll send a verification code to confirm your number
        </p>
        
        {/* Terms & Privacy */}
        <div className="text-xs text-gray-400 text-center space-x-4">
          <a href="#" className="underline">Terms of Service</a>
          <span>•</span>
          <a href="#" className="underline">Privacy Policy</a>
        </div>
      </div>
    </div>
  );
}