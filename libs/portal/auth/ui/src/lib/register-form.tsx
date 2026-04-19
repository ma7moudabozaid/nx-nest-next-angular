'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@heroui/button';
import { Input } from '@heroui/input';
import { Card, CardHeader, CardBody } from '@heroui/card';
import { Alert } from '@heroui/alert';
import { RegisterDto } from '@saas/api-interfaces';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type RegisterFormData = z.infer<typeof registerSchema>;

interface RegisterFormProps {
  onSubmit: (dto: RegisterDto) => Promise<void>;
  loading?: boolean;
  error?: string | null;
}

export const RegisterForm = ({ onSubmit, loading, error }: RegisterFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onFormSubmit = (data: RegisterFormData) => {
    onSubmit(data);
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <Card className="w-96 shadow-lg border-none">
        <CardHeader className="flex flex-col gap-1 pb-0">
          <h2 className="text-2xl font-bold text-center text-gray-800">Create Account</h2>
          <p className="text-sm text-gray-500 text-center">Join our platform today</p>
        </CardHeader>
        <CardBody className="pt-6">
          <form onSubmit={handleSubmit(onFormSubmit)} className="flex flex-col gap-4">
            {error && (
              <Alert color="danger" variant="flat" title={error} />
            )}
            <Input
              type="text"
              label="Full Name"
              placeholder="John Doe"
              variant="bordered"
              {...register('name')}
              isInvalid={!!errors.name}
              errorMessage={errors.name?.message}
            />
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
              Sign Up
            </Button>
            <p className="text-center text-sm text-gray-500 mt-2">
              Already have an account?{' '}
              <a href="/login" className="text-primary hover:underline">
                Sign In
              </a>
            </p>
          </form>
        </CardBody>
      </Card>
    </div>
  );
};
