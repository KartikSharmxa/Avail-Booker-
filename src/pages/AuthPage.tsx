import React, { useState } from 'react';
import { LoginForm } from '@/components/auth/LoginForm';
import { SignupForm } from '@/components/auth/SignupForm';

export const AuthPage: React.FC = () => {
  const [isSignup, setIsSignup] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-secondary/20 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {isSignup ? (
          <SignupForm onToggleLogin={() => setIsSignup(false)} />
        ) : (
          <LoginForm onToggleSignup={() => setIsSignup(true)} />
        )}
      </div>
    </div>
  );
};