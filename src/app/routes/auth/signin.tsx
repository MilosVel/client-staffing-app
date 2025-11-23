import { AuthLayout } from '@/components/layouts';
import { SigninForm } from '@/features/auth/components/signin-form';

export function SigninRoute() {
  return (
    <AuthLayout title={`Staffing Client\nSign in with your credentials`}>
      <SigninForm />
    </AuthLayout>
  );
}
