import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';

import { appRoutes } from '@/app/config/app-routes';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/form';
import { signinSchema, useSignin } from '@/features/auth/api/mutations';
import { useAuthActions, useTokenActions } from '@/store';
import { usePermissionsActions } from '@/store/permissions/permissions-store';

export function SigninForm() {
  const { setManager, setPermissions, setOutlet } = useAuthActions();
  const { setToken } = useTokenActions();
  const { mapPermissionsToGroup } = usePermissionsActions();

  const navigate = useNavigate();

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: zodResolver(signinSchema),
  });

  const { mutate, isPending } = useSignin({
    onSuccess: (data) => {
      if (data.outlet) {
        setOutlet(data.outlet);
      }
      setManager(data.manager);
      setPermissions(data.permissions);
      mapPermissionsToGroup(data.permissions);
      setToken({
        accessToken: data.access_token,
        refreshToken: data.refresh_token,
      });
      navigate(appRoutes.main.outletsList, {
        replace: true,
      });
    },
  });

  const handleFormSubmit = (data: { email: string; password: string }) => {
    mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <Input
        type="email"
        label="Email Address"
        error={errors?.email}
        registration={register('email')}
        placeholder="Enter your email"
      />
      <Input
        type="password"
        label="Password"
        error={errors.password}
        registration={register('password')}
        placeholder="Enter your password"
      />
      <Button
        isLoading={isPending}
        disabled={isPending}
        type="submit"
        className="w-full"
      >
        Sign in
      </Button>
    </form>
  );
}
