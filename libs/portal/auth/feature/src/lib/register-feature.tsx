'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { authApi, useAuthStore } from '@saas/portal-auth-data-access';
import { RegisterForm } from '@saas/portal-auth-ui';
import { RegisterDto } from '@saas/api-interfaces';

export const RegisterFeature = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleRegister = async (dto: RegisterDto) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.register(dto);
      setAuth(res.user, res.accessToken);
      router.push('/');
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return <RegisterForm onSubmit={handleRegister} loading={loading} error={error} />;
};
