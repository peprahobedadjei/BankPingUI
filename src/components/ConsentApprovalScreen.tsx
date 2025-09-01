import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Check, X, Shield, Lock } from 'lucide-react';

interface ConsentApprovalScreenProps {
  request: any;
  onApprove: () => void;
  onDeny: () => void;
}

export function ConsentApprovalScreen({ request, onApprove, onDeny }: ConsentApprovalScreenProps) {
  return (
    <div className="h-screen bg-white flex flex-col">
      {/* App Header */}
      <div className="p-6 text-center border-b border-gray-100">
        <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-white font-bold text-2xl">{request?.icon || '$'}</span>
        </div>
        <h1 className="text-xl font-bold text-gray-900">{request?.app || 'CashApp'}</h1>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 px-6 py-8">
        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-6 leading-tight">
          {request?.app || 'CashApp'} wants to verify your bank account
        </h2>
        
        {/* Information Card */}
        <Card className="mb-8 border-green-200 bg-green-50">
          <CardContent className="p-6">
            <div className="flex items-start space-x-3 mb-4">
              <Shield className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <h3 className="font-semibold text-green-900">What will be shared:</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                <span className="text-sm text-green-800">Account ownership confirmation</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                <span className="text-sm text-green-800">Bank name</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                <span className="text-sm text-green-800">Account type (checking/savings)</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                <span className="text-sm text-green-800">Last 4 digits of account number</span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Bank Selection */}
        {/* <div className="mb-8">
          <h3 className="font-semibold text-gray-900 mb-4">Select bank account to verify:</h3>
          
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">🏦</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">Chase Bank</h4>
                  <p className="text-sm text-gray-600">Checking •••• 4567</p>
                  <p className="text-sm text-gray-600">Balance: $2,847.32</p>
                </div>
                <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div> */}
        
        {/* Action Buttons */}
        <div className="space-y-4">
          <Button 
            onClick={onApprove}
            className="w-full h-14 bg-green-600 hover:bg-green-700 text-white text-lg font-semibold"
          >
            Allow Verification
          </Button>
          
          <Button 
            variant="outline" 
            onClick={onDeny}
            className="w-full h-14 border-red-300 text-red-600 hover:bg-red-50 text-lg font-semibold"
          >
            <X className="w-5 h-5 mr-2" />
            Deny
          </Button>
        </div>
      </div>
      
      {/* Security Footer */}
      <div className="p-6 bg-gray-50 border-t border-gray-100">
        <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
          <Lock className="w-4 h-4" />
          <span>This connection is secure and encrypted</span>
        </div>
      </div>
    </div>
  );
}