'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { authApi, useAuthStore } from '@saas/portal-auth-data-access';
import { LoginForm } from '@saas/portal-auth-ui';
import { LoginDto } from '@saas/api-interfaces';

export const LoginFeature = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleLogin = async (dto: LoginDto) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.login(dto);
      setAuth(res.user, res.accessToken);
      router.push('/');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return <LoginForm onSubmit={handleLogin} loading={loading} error={error} />;
};
