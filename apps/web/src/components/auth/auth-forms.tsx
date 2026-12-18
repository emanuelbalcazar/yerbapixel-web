'use client';

import { useState } from 'react';
import { LoginForm } from '@/components/auth/login-form';
import { RegisterForm } from '@/components/auth/register-form';
import { REGISTER_ENABLED } from '@/config/auth';

type LoginCopy = {
  title: string;
  subtitle: string;
  email: string;
  password: string;
  submit: string;
  error: string;
  banned: string;
  notAdmin: string;
  switchToRegister: string;
};

type RegisterCopy = {
  title: string;
  subtitle: string;
  username: string;
  name: string;
  email: string;
  password: string;
  submit: string;
  error: string;
  confirmEmail: string;
  switchToLogin: string;
  notAdmin: string;
};

type AuthFormsProps = {
  login: LoginCopy;
  register: RegisterCopy;
};

export function AuthForms({ login, register }: AuthFormsProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');

  if (REGISTER_ENABLED && mode === 'register') {
    return (
      <RegisterForm
        copy={register}
        onSwitchToLogin={() => setMode('login')}
      />
    );
  }

  return (
    <LoginForm
      copy={login}
      onSwitchToRegister={
        REGISTER_ENABLED ? () => setMode('register') : undefined
      }
    />
  );
}
