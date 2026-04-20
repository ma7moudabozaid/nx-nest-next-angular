'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Input } from '@heroui/input';
import { Button } from '@heroui/button';
import { Link } from '@heroui/link';
import NextLink from 'next/link';

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data: { email: string }) => {
    // Mock functionality since there isn't a forgot password API built usually by default
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  if (success) {
    return (
      <div className="w-full text-center">
        <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-10 h-10">
            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
          </svg>
        </div>
        <h2 className="text-3xl font-black text-gray-900 tracking-tight mb-4">Check your email</h2>
        <p className="text-gray-500 font-medium mb-8">
          We've sent password reset instructions to your email address.
        </p>
        <Button
          as={NextLink}
          href="/auth/login"
          color="primary"
          variant="flat"
          size="lg"
          className="w-full font-bold text-base h-14"
        >
          Return to login
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mb-10 text-center lg:text-left">
        <h2 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Reset Password</h2>
        <p className="text-gray-500 font-medium">Enter your email and we'll send you a recovery link.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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

        <Button
          type="submit"
          color="primary"
          size="lg"
          className="w-full font-bold shadow-lg shadow-primary/30 text-base h-14"
          isLoading={loading}
        >
          {loading ? 'Sending link...' : 'Send Recovery Link'}
        </Button>
      </form>

      <div className="mt-8 text-center text-sm">
        <Link as={NextLink} href="/auth/login" className="font-semibold text-gray-500 hover:text-gray-800 flex items-center justify-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
          Back to login
        </Link>
      </div>
    </div>
  );
}
