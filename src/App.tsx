import React, { useState, useEffect } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { PhoneRegistrationScreen } from './components/PhoneRegistrationScreen';
import { SMSVerificationScreen } from './components/SMSVerificationScreen';
import { ProfileSetupScreen } from './components/ProfileSetupScreen';
import { HomeEmptyScreen } from './components/HomeEmptyScreen';
import { HomeActiveScreen } from './components/HomeActiveScreen';
import { ConsentApprovalScreen } from './components/ConsentApprovalScreen';
import { BankSelectionScreen } from './components/BankSelectionScreen';
import { BankConnectionLoadingScreen } from './components/BankConnectionLoadingScreen';
import { SuccessScreen } from './components/SuccessScreen';
import { VerificationHistoryScreen } from './components/VerificationHistoryScreen';
import { SettingsScreen } from './components/SettingsScreen';

export type Screen = 
  | 'splash'
  | 'onboarding'
  | 'phone-registration'
  | 'sms-verification'
  | 'profile-setup'
  | 'home-empty'
  | 'home-active'
  | 'consent-approval'
  | 'bank-selection'
  | 'bank-loading'
  | 'success'
  | 'history'
  | 'settings';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [userProfile, setUserProfile] = useState({ name: '', email: '', avatar: '' });
  const [pendingRequest, setPendingRequest] = useState<any>(null);

  // Auto-advance from splash screen
  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        setCurrentScreen('onboarding');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const handlePhoneSubmit = (phone: string) => {
    setPhoneNumber(phone);
    setCurrentScreen('sms-verification');
  };

  const handleVerificationSubmit = (code: string) => {
    setVerificationCode(code);
    setCurrentScreen('profile-setup');
  };

  const handleProfileSubmit = (profile: { name: string; email: string; avatar: string }) => {
    setUserProfile(profile);
    setCurrentScreen('home-empty');
  };

  const handleApprovalRequest = (request: any) => {
    setPendingRequest(request);
    setCurrentScreen('consent-approval');
  };

  const handleApproval = () => {
    setCurrentScreen('bank-selection');
  };

  const handleBankSelected = () => {
    setCurrentScreen('bank-loading');
    setTimeout(() => {
      setCurrentScreen('success');
    }, 3000);
  };

  const handleBackToHome = () => {
    setCurrentScreen('home-active');
    setPendingRequest(null);
  };

  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  // Mobile viewport container
  const mobileContainer = "w-full max-w-sm mx-auto h-screen bg-white overflow-hidden";

  switch (currentScreen) {
    case 'splash':
      return (
        <div className={mobileContainer}>
          <SplashScreen />
        </div>
      );

    case 'onboarding':
      return (
        <div className={mobileContainer}>
          <OnboardingScreen onComplete={() => setCurrentScreen('phone-registration')} />
        </div>
      );

    case 'phone-registration':
      return (
        <div className={mobileContainer}>
          <PhoneRegistrationScreen onPhoneSubmit={handlePhoneSubmit} />
        </div>
      );

    case 'sms-verification':
      return (
        <div className={mobileContainer}>
          <SMSVerificationScreen 
            phoneNumber={phoneNumber}
            onVerificationSubmit={handleVerificationSubmit}
          />
        </div>
      );

    case 'profile-setup':
      return (
        <div className={mobileContainer}>
          <ProfileSetupScreen onProfileSubmit={handleProfileSubmit} />
        </div>
      );

    case 'home-empty':
      return (
        <div className={mobileContainer}>
          <HomeEmptyScreen 
            userProfile={userProfile}
            onNavigate={navigateTo}
            onApprovalRequest={handleApprovalRequest}
          />
        </div>
      );

    case 'home-active':
      return (
        <div className={mobileContainer}>
          <HomeActiveScreen 
            userProfile={userProfile}
            onNavigate={navigateTo}
          />
        </div>
      );

    case 'consent-approval':
      return (
        <div className={mobileContainer}>
          <ConsentApprovalScreen 
            request={pendingRequest}
            onApprove={handleApproval}
            onDeny={handleBackToHome}
          />
        </div>
      );

    case 'bank-selection':
      return (
        <div className={mobileContainer}>
          <BankSelectionScreen onBankSelected={handleBankSelected} />
        </div>
      );

    case 'bank-loading':
      return (
        <div className={mobileContainer}>
          <BankConnectionLoadingScreen />
        </div>
      );

    case 'success':
      return (
        <div className={mobileContainer}>
          <SuccessScreen onComplete={handleBackToHome} />
        </div>
      );

    case 'history':
      return (
        <div className={mobileContainer}>
          <VerificationHistoryScreen onNavigate={navigateTo} />
        </div>
      );

    case 'settings':
      return (
        <div className={mobileContainer}>
          <SettingsScreen 
            userProfile={userProfile}
            onNavigate={navigateTo}
          />
        </div>
      );

    default:
      return (
        <div className={mobileContainer}>
          <HomeEmptyScreen 
            userProfile={userProfile}
            onNavigate={navigateTo}
            onApprovalRequest={handleApprovalRequest}
          />
        </div>
      );
  }
}