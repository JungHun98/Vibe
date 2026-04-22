'use client';

import { Suspense } from 'react';
import { signIn } from 'next-auth/react';
import { useSearchParams } from 'next/navigation';
import LoginForm from '@/src/components/features/LoginForm';

function LoginContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');

  const errorMessages: Record<string, string> = {
    OAuthAccountNotLinked: 'This email is already linked to another provider.',
    OAuthCallback: 'Authentication failed. Please try again.',
    default: 'An error occurred. Please try again.',
  };

  const handleSocialLogin = (provider: 'google' | 'github') => {
    signIn(provider, { callbackUrl: '/' });
  };

  return (
    <LoginForm
      onSocialLogin={handleSocialLogin}
      error={error ? (errorMessages[error] ?? errorMessages.default) : null}
    />
  );
}

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Suspense fallback={null}>
        <LoginContent />
      </Suspense>
    </main>
  );
}
