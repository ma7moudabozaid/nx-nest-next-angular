'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@heroui/button';
import { Input } from '@heroui/input';
import { Card, CardHeader, CardBody } from '@heroui/card';
import { LoginDto } from '@saas/api-interfaces';
import { Alert } from '@heroui/alert';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

interface LoginFormProps {
  onSubmit: (dto: LoginDto) => Promise<void>;
  loading?: boolean;
  error?: string | null;
}

export const LoginForm = ({ onSubmit, loading, error }: LoginFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onFormSubmit = (data: LoginFormData) => {
    onSubmit(data);
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <Card className="w-96 shadow-lg border-none">
        <CardHeader className="flex flex-col gap-1 pb-0">
          <h2 className="text-2xl font-bold text-center text-gray-800">Welcome Back</h2>
          <p className="text-sm text-gray-500 text-center">Enter your credentials to continue</p>
        </CardHeader>
        <CardBody className="pt-6">
          <form onSubmit={handleSubmit(onFormSubmit)} className="flex flex-col gap-4">
            {error && (
              <Alert color="danger" variant="flat" title={error} />
            )}
            <Input
              type="email"
              label="Email"
              placeholder="name@company.com"
              variant="bordered"
              {...register('email')}
              isInvalid={!!errors.email}
              errorMessage={errors.email?.message}
            />
            <Input
              type="password"
              label="Password"
              placeholder="••••••••"
              variant="bordered"
              {...register('password')}
              isInvalid={!!errors.password}
              errorMessage={errors.password?.message}
            />
            <Button
              type="submit"
              color="primary"
              className="mt-2"
              isLoading={loading}
              isDisabled={loading}
              fullWidth
            >
              Sign In
            </Button>
            <p className="text-center text-sm text-gray-500 mt-2">
              Don't have an account?{' '}
              <a href="/register" className="text-primary hover:underline">
                Sign Up
              </a>
            </p>
          </form>
        </CardBody>
      </Card>
    </div>
  );
};

