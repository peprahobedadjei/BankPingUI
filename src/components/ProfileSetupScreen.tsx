import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { ArrowLeft, Camera, User } from "lucide-react";

interface ProfileSetupScreenProps {
  onProfileSubmit: (profile: {
    name: string;
    email: string;
    avatar: string;
  }) => void;
}

export function ProfileSetupScreen({
  onProfileSubmit,
}: ProfileSetupScreenProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  const isFormValid =
    fullName.trim().length > 0 && email.includes("@");

  const handleSubmit = () => {
    if (isFormValid) {
      onProfileSubmit({
        name: fullName,
        email: email,
        avatar: "", // We can add avatar functionality later
      });
    }
  };

  return (
    <div className="h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-100">
        <Button variant="ghost" size="icon">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-lg font-semibold">Profile Setup</h1>
        <div className="w-10"></div>
      </div>

      {/* Progress Indicator */}
      <div className="px-6 py-4">
        <div className="flex items-center justify-center space-x-2 text-sm">
          <div className="w-6 h-6 bg-[#1E3A8A] text-white rounded-full flex items-center justify-center font-semibold">
            ✓
          </div>
          <div className="w-8 h-0.5 bg-[#1E3A8A]"></div>
          <div className="w-6 h-6 bg-[#1E3A8A] text-white rounded-full flex items-center justify-center font-semibold">
            ✓
          </div>
          <div className="w-8 h-0.5 bg-[#1E3A8A]"></div>
          <div className="w-6 h-6 bg-[#1E3A8A] text-white rounded-full flex items-center justify-center font-semibold">
            3
          </div>
        </div>
        <p className="text-center text-sm text-gray-500 mt-2">
          Final Step
        </p>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 py-8">
        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-4">
          Complete Your Profile
        </h2>
        <p className="text-gray-600 text-center mb-12 leading-relaxed">
          Add your details to finish setting up your secure
          BankPing account.
        </p>

        {/* Profile Photo */}
        <div className="flex justify-center mb-12">
          <div className="relative">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
              <User className="w-12 h-12 text-gray-400" />
            </div>
            <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#1E3A8A] text-white rounded-full flex items-center justify-center shadow-lg">
              <Camera className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-6">
          {/* Full Name */}
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="h-12"
            />
          </div>

          {/* Email Address */}
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12"
            />
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="p-6 space-y-4">
        {/* Create Account Button */}
        <Button
          className="w-full h-12 bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white"
          disabled={!isFormValid}
          onClick={handleSubmit}
        >
          Create Account
        </Button>

        {/* Terms */}
        <p className="text-xs text-gray-500 text-center leading-relaxed">
          By creating an account, you agree to our{" "}
          <a href="#" className="text-[#1E3A8A] underline">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="text-[#1E3A8A] underline">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  );
}