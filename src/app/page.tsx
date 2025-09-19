import { AuthFormCard } from '@/components/auth/auth-form-card';
import { LoginForm } from '@/components/auth/login-form';
import { GlobeAnimation } from '@/components/auth/globe-animation';

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background p-4">
      <GlobeAnimation />
      <AuthFormCard
        title="Welcome Back"
        description="Sign in to continue to FinTrack Lite"
        form={<LoginForm />}
        footerText="Don't have an account?"
        footerLink="/register"
        footerLinkText="Sign Up"
      />
    </main>
  );
}
