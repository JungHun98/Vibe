'use client';

import Button from '@/src/components/ui/Button';
import SocialIcon from '@/src/components/ui/SocialIcon';

interface LoginFormProps {
  onSocialLogin?: (provider: 'google' | 'github') => void;
  isLoading?: boolean;
  error?: string | null;
}

export default function LoginForm({
  onSocialLogin,
  isLoading = false,
  error = null,
}: LoginFormProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 w-full max-w-md p-6 sm:p-8">
      <h1 className="text-2xl font-bold text-gray-900 text-center mb-8">
        Login Page
      </h1>

      {error && (
        <div className="mb-4 text-sm text-red-600 text-center" role="alert">
          {error}
        </div>
      )}

      <div className="space-y-3">
        <Button
          type="button"
          variant="social"
          icon={<SocialIcon provider="google" />}
          onClick={() => onSocialLogin?.('google')}
          disabled={isLoading}
        >
          Continue with Google
        </Button>

        <Button
          type="button"
          variant="social"
          icon={<SocialIcon provider="github" />}
          onClick={() => onSocialLogin?.('github')}
          disabled={isLoading}
        >
          Continue with GitHub
        </Button>
      </div>
    </div>
  );
}
