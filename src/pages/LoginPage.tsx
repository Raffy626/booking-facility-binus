import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Lock, ShieldCheck, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_USERS } from '../data/mockData';

export const LoginPage: React.FC = () => {
  const { loginWithCredentials, loginAsDemo, navigate } = useApp();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = loginWithCredentials(identifier, password);
    if (!res.ok && res.error) {
      setError(res.error);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 pb-16 pt-6 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => navigate('landing')}
        className="mb-5 inline-flex h-11 items-center gap-2 rounded-full border border-[#E0E0D8] bg-white px-4 text-sm font-semibold text-[#111111] transition hover:border-[#111111]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </button>

      <div className="grid overflow-hidden rounded-[32px] border border-[#E0E0D8] bg-white card-shadow lg:grid-cols-12">
        <div className="relative min-h-[240px] lg:col-span-5 lg:min-h-[580px]">
          <img
            src="https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1000&q=80"
            alt="Campus basketball court"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/15" />
          <div className="relative z-10 flex h-full flex-col justify-between p-6 text-white sm:p-8">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-md">
              <ShieldCheck className="h-3.5 w-3.5 text-[#D2E34B]" />
              Campus Access Portal
            </span>
            <div>
              <h1 className="font-heading text-2xl font-semibold sm:text-3xl">
                Sign In to BINUS Sports Hub
              </h1>
              <p className="mt-2 text-sm text-white/85">
                Use a fictional demo account or enter a sample Campus ID/email to reserve campus
                sports facilities.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-10 lg:col-span-7">
          <h2 className="font-heading text-2xl font-semibold text-[#111111]">
            Student, Lecturer &amp; Admin Login
          </h2>
          <p className="mt-1 text-sm text-[#6B6F6A]">
            No-backend prototype mode — pick a quick demo role below or sign in manually.
          </p>

          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B6F6A]">
              Quick Sign-In (Demo Accounts)
            </p>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
              {DEMO_USERS.map((demo) => (
                <button
                  key={demo.id}
                  type="button"
                  onClick={() => loginAsDemo(demo.id)}
                  className="flex flex-col items-start rounded-2xl border border-[#E0E0D8] bg-[#F4F4F1] p-3.5 text-left transition hover:border-[#111111] hover:bg-[#E6EDE3]"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-2.5 py-0.5 text-[11px] font-semibold capitalize text-[#D2E34B]">
                    <UserCheck className="h-3 w-3" />
                    {demo.role}
                  </span>
                  <span className="mt-2 text-sm font-semibold text-[#111111]">{demo.name}</span>
                  <span className="text-xs text-[#6B6F6A]">ID: {demo.identifier}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#E0E0D8]" />
            <span className="text-xs font-medium text-[#6B6F6A]">or sign in manually</span>
            <div className="h-px flex-1 bg-[#E0E0D8]" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {error && (
              <div
                role="alert"
                className="rounded-2xl border border-[#D64545]/30 bg-[#D64545]/10 px-4 py-3 text-sm font-medium text-[#B12B2B]"
              >
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="login-identifier"
                className="mb-1.5 block text-sm font-semibold text-[#111111]"
              >
                Campus ID / Demo Email
              </label>
              <input
                id="login-identifier"
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="e.g. 2700000101 or nadia.demo@campus-mail.example"
                className="h-12 w-full rounded-[14px] border border-[#E0E0D8] bg-white px-4 text-sm text-[#111111] placeholder:text-[#6B6F6A] focus:border-[#111111]"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-sm font-semibold text-[#111111]"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B6F6A]" />
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 4 characters (e.g. demo123)"
                  className="h-12 w-full rounded-[14px] border border-[#E0E0D8] bg-white pl-11 pr-4 text-sm text-[#111111] placeholder:text-[#6B6F6A] focus:border-[#111111]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex h-12 w-full items-center justify-between rounded-full bg-[#111111] pl-6 pr-2 text-sm font-semibold text-white transition hover:bg-[#262626]"
            >
              <span>Sign In to Dashboard</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D2E34B] text-[#111111]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
