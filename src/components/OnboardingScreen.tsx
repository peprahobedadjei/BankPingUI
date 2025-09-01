import React, { useState } from 'react';
import { Button } from './ui/button';
import { Shield, Bell, Network, ChevronLeft, ChevronRight } from 'lucide-react';

const ONBOARDING_SLIDES = [
  {
    icon: Shield,
    title: "Secure Bank Connections",
    subtitle: "Never share your bank password with apps again",
    illustration: "lock-bank"
  },
  {
    icon: Bell,
    title: "Approve with One Tap", 
    subtitle: "Get notified when apps need bank verification",
    illustration: "notification"
  },
  {
    icon: Network,
    title: "Connect Safely",
    subtitle: "Use with CashApp, Venmo, and other trusted apps",
    illustration: "network"
  }
];

interface OnboardingScreenProps {
  onComplete: () => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const nextSlide = () => {
    if (currentSlide === ONBOARDING_SLIDES.length - 1) {
      onComplete();
    } else {
      setCurrentSlide((prev) => Math.min(prev + 1, ONBOARDING_SLIDES.length - 1));
    }
  };
  
  const prevSlide = () => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  };
  
  const slide = ONBOARDING_SLIDES[currentSlide];
  const IconComponent = slide.icon;
  
  return (
    <div className="h-screen bg-white flex flex-col">
      {/* Skip Button */}
      <div className="flex justify-end p-6">
        <Button variant="ghost" className="text-gray-500" onClick={onComplete}>
          Skip
        </Button>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        {/* Illustration */}
        <div className="w-64 h-64 mb-12 flex items-center justify-center">
          <div className="relative">
            {/* Background Circle */}
            <div className="w-48 h-48 bg-blue-50 rounded-full flex items-center justify-center">
              <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center">
                <IconComponent className="w-16 h-16 text-blue-600" />
              </div>
            </div>
            
            {/* Floating Elements based on slide */}
            {currentSlide === 0 && (
              <>
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-blue-600 rounded-sm"></div>
                </div>
              </>
            )}
            
            {currentSlide === 1 && (
              <>
                <div className="absolute -top-6 right-4 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center animate-pulse">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div className="absolute top-8 -right-8 w-6 h-6 bg-yellow-400 rounded-full"></div>
              </>
            )}
            
            {currentSlide === 2 && (
              <>
                <div className="absolute -top-2 -left-6 w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 bg-purple-600 rounded"></div>
                </div>
                <div className="absolute -bottom-2 -right-6 w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 bg-green-600 rounded"></div>
                </div>
                <div className="absolute top-4 right-12 w-6 h-6 bg-orange-100 rounded-lg flex items-center justify-center">
                  <div className="w-3 h-3 bg-orange-600 rounded"></div>
                </div>
              </>
            )}
          </div>
        </div>
        
        {/* Text Content */}
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-4">
          {slide.title}
        </h2>
        <p className="text-lg text-gray-600 text-center leading-relaxed max-w-sm">
          {slide.subtitle}
        </p>
      </div>
      
      {/* Bottom Navigation */}
      <div className="p-8">
        {/* Page Indicators */}
        <div className="flex justify-center space-x-2 mb-8">
          {ONBOARDING_SLIDES.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-blue-600 w-6' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
        
        {/* Navigation Buttons */}
        <div className="flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={currentSlide === 0 ? 'invisible' : ''}
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
          
          <Button
            onClick={nextSlide}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8"
          >
            {currentSlide === ONBOARDING_SLIDES.length - 1 ? 'Get Started' : 'Next'}
            {currentSlide !== ONBOARDING_SLIDES.length - 1 && <ChevronRight className="w-4 h-4 ml-1" />}
          </Button>
        </div>
      </div>
    </div>
  );
}