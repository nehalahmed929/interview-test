'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import AuthCard    from './components/layout/AuthCard';
import InputField  from './components/ui/InputField';
import Button      from './components/ui/Button';
import { tokenStorage } from './lib/token';
import styles from './page.module.css';

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors,   setErrors]   = useState<{ username?: string; password?: string }>({});
  const [apiError, setApiError] = useState('');
  const [loading,  setLoading]  = useState(false);

  /* Redirect away if already authenticated */
  useEffect(() => {
    if (tokenStorage.get()) router.replace('/profile');
  }, [router]);

  /* Client-side field validation */
  const validate = (): boolean => {
    const next: typeof errors = {};
    if (!username.trim()) next.username = 'Username is required.';
    if (!password)        next.password = 'Password is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setApiError('');

    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setApiError(data.message ?? 'Login failed. Please try again.');
        return;
      }

      tokenStorage.set(data.token);
      router.push('/profile');
    } catch {
      setApiError('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard>
      <header className={styles.header}>
        <div className={styles.logoMark} aria-hidden="true">A</div>
        <h1 className={styles.title}>Welcome back</h1>
        <p className={styles.subtitle}>Sign in to continue</p>
      </header>

      <form onSubmit={handleSubmit} noValidate className={styles.form}>
        <InputField
          label="Username"
          type="text"
          name="username"
          autoComplete="username"
          value={username}
          onChange={e => { setUsername(e.target.value); setErrors(p => ({ ...p, username: '' })); }}
          error={errors.username}
          autoFocus
        />

        <InputField
          label="Password"
          type="password"
          name="password"
          autoComplete="current-password"
          value={password}
          onChange={e => { setPassword(e.target.value); setErrors(p => ({ ...p, password: '' })); }}
          error={errors.password}
        />

        {/* API-level error banner */}
        {apiError && (
          <div className={styles.apiError} role="alert">
            <span className={styles.errorIcon} aria-hidden="true">!</span>
            {apiError}
          </div>
        )}

        <Button type="submit" loading={loading} className={styles.submitBtn}>
          Sign in
        </Button>
      </form>

      <p className={styles.hint}>
        Use <code>admin</code> / <code>password</code> to log in.
      </p>
    </AuthCard>
  );
}