import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { ArrowLeft, MessageSquare } from 'lucide-react';

interface SMSVerificationScreenProps {
  phoneNumber: string;
  onVerificationSubmit: (code: string) => void;
}

export function SMSVerificationScreen({ phoneNumber, onVerificationSubmit }: SMSVerificationScreenProps) {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [resendTimer, setResendTimer] = useState(30);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  
  useEffect(() => {
    const timer = setResendTimer > 0 && setInterval(() => {
      setResendTimer(prev => prev - 1);
    }, 1000);
    
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [resendTimer]);
  
  const handleCodeChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    
    // Auto-focus next input
    if (value !== '' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };
  
  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && code[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };
  
  const isCodeComplete = code.every(digit => digit !== '');
  
  return (
    <div className="h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-100">
        <Button variant="ghost" size="icon">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-lg font-semibold">Verification</h1>
        <div className="w-10"></div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 px-6 py-8">
        {/* Icon */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <MessageSquare className="w-8 h-8 text-green-600" />
          </div>
        </div>
        
        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-4">
          Enter Verification Code
        </h2>
        <p className="text-gray-600 text-center mb-12 leading-relaxed">
          We sent a 6-digit code to<br />
          <span className="font-semibold text-gray-900">+1 (555) 123-4567</span>
        </p>
        
        {/* Code Input */}
        <div className="flex justify-center space-x-3 mb-8">
          {code.map((digit, index) => (
            <input
              key={index}
              ref={el => inputRefs.current[index] = el}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleCodeChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-12 text-center text-xl font-semibold border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none transition-colors"
            />
          ))}
        </div>
        
        {/* Resend Code */}
        <div className="text-center">
          {resendTimer > 0 ? (
            <p className="text-gray-500">
              Resend code in <span className="font-semibold">{resendTimer}s</span>
            </p>
          ) : (
            <Button variant="ghost" className="text-blue-600 font-semibold">
              Resend Code
            </Button>
          )}
        </div>
      </div>
      
      {/* Bottom Section */}
      <div className="p-6">
        <Button 
          onClick={() => onVerificationSubmit(code.join(''))}
          className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white"
          disabled={!isCodeComplete}
        >
          Verify
        </Button>
      </div>
    </div>
  );
}