import { AuthFormCard } from '@/components/auth/auth-form-card';
import { RegisterForm } from '@/components/auth/register-form';
import { GlobeAnimation } from '@/components/auth/globe-animation';

export default function RegisterPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background p-4">
      <GlobeAnimation />
      <AuthFormCard
        title="Create an Account"
        description="Get started with tracking your finances."
        form={<RegisterForm />}
        footerText="Already have an account?"
        footerLink="/"
        footerLinkText="Sign In"
      />
    </main>
  );
}
