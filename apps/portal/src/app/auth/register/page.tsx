'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@saas/portal-auth-data-access';
import { authApi } from '@saas/portal-auth-data-access';
import { RegisterDto } from '@saas/api-interfaces';
import { Input } from '@heroui/input';
import { Button } from '@heroui/button';
import { Link } from '@heroui/link';
import NextLink from 'next/link';

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const { control, handleSubmit, watch, formState: { errors } } = useForm<RegisterDto & { confirmPassword?: string }>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const pwd = watch('password');

  const onSubmit = async (data: RegisterDto & { confirmPassword?: string }) => {
    try {
      setLoading(true);
      setError(null);
      // Remap so we only send what API expects
      const { confirmPassword, ...registerData } = data;
      const res = await authApi.register(registerData);
      setAuth(res.user, res.accessToken);
      router.push('/');
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please check your inputs.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="mb-8 text-center lg:text-left">
        <h2 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Create an Account</h2>
        <p className="text-gray-500 font-medium">Join us today to manage your portal seamlessly.</p>
      </div>

      {error && (
        <div className="bg-danger-50 text-danger-600 p-4 rounded-xl mb-6 text-sm font-semibold border border-danger-100 flex items-center gap-3">
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
             <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
           </svg>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Controller
          name="name"
          control={control}
          rules={{ required: 'Full name is required' }}
          render={({ field }) => (
            <Input
              {...field}
              label="Full Name"
              placeholder="John Doe"
              variant="bordered"
              size="lg"
              labelPlacement="outside"
              isInvalid={!!errors.name}
              errorMessage={errors.name?.message}
              classNames={{
                inputWrapper: "border-gray-200 hover:border-gray-300 focus-within:!border-primary shadow-sm"
              }}
            />
          )}
        />

        <Controller
          name="email"
          control={control}
          rules={{ 
            required: 'Email is required',
            pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email address' }
          }}
          render={({ field }) => (
            <Input
              {...field}
              type="email"
              label="Email Address"
              placeholder="name@company.com"
              variant="bordered"
              size="lg"
              labelPlacement="outside"
              isInvalid={!!errors.email}
              errorMessage={errors.email?.message}
              classNames={{
                inputWrapper: "border-gray-200 hover:border-gray-300 focus-within:!border-primary shadow-sm"
              }}
            />
          )}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Controller
            name="password"
            control={control}
            rules={{ 
              required: 'Password is required',
              minLength: { value: 6, message: 'Must be 6 characters' }
            }}
            render={({ field }) => (
              <Input
                {...field}
                type="password"
                label="Password"
                placeholder="••••••••"
                variant="bordered"
                size="lg"
                labelPlacement="outside"
                isInvalid={!!errors.password}
                errorMessage={errors.password?.message}
                classNames={{
                  inputWrapper: "border-gray-200 hover:border-gray-300 focus-within:!border-primary shadow-sm"
                }}
              />
            )}
          />

          <Controller
            name="confirmPassword"
            control={control}
            rules={{ 
              required: 'Please confirm password',
              validate: value => value === pwd || 'Passwords do not match'
            }}
            render={({ field }) => (
              <Input
                {...field}
                type="password"
                label="Confirm Password"
                placeholder="••••••••"
                variant="bordered"
                size="lg"
                labelPlacement="outside"
                isInvalid={!!errors.confirmPassword}
                errorMessage={errors.confirmPassword?.message}
                classNames={{
                  inputWrapper: "border-gray-200 hover:border-gray-300 focus-within:!border-primary shadow-sm"
                }}
              />
            )}
          />
        </div>

        <Button
          type="submit"
          color="primary"
          size="lg"
          className="w-full font-bold shadow-lg shadow-primary/30 mt-4 text-base h-14"
          isLoading={loading}
        >
          {loading ? 'Creating account...' : 'Create Account'}
        </Button>
      </form>

      <div className="mt-8 text-center bg-gray-50/50 p-4 rounded-xl border border-gray-100">
        <p className="text-gray-600 font-medium text-sm">
          Already a member?{' '}
          <Link as={NextLink} href="/auth/login" className="font-bold text-primary hover:underline">
            Sign in to your account
          </Link>
        </p>
      </div>
    </div>
  );
}
