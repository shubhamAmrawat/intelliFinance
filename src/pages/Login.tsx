import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, User, Mail, Sparkles } from 'lucide-react';

export const Login: React.FC = () => {
  const { login, signup } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectPath = searchParams.get('redirect') || '/dashboard';

  const [isLoginTab, setIsLoginTab] = useState<boolean>(true);
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [agreeTerms, setAgreeTerms] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) {
      alert('Please fill out all fields.');
      return;
    }
    if (!isLoginTab && !agreeTerms) {
      alert('You must agree to the terms to proceed.');
      return;
    }

    setIsLoading(true);
    try {
      if (isLoginTab) {
        await login(name, email);
      } else {
        await signup(name, email);
      }
      navigate(redirectPath);
    } catch (err) {
      console.error(err);
      alert('An error occurred during verification.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageWrapper title={isLoginTab ? "Sign In to IntelliFinance" : "Create Your Account"}>
      <div className="mx-auto max-w-md px-4 py-16 sm:py-24 space-y-8">
        
        {/* Header Branding */}
        <div className="text-center space-y-3">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-950 dark:bg-neutral-100 text-white dark:text-neutral-950 shadow-md">
            <Sparkles className="h-6 w-6 text-amber-500 fill-amber-500" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
            {isLoginTab ? 'Welcome to IntelliFinance' : 'Start Your Savings Journey'}
          </h1>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-xs mx-auto">
            Book high-yield FDs/RDs and track maturities inside India's premier aggregator.
          </p>
        </div>

        {/* Auth form card */}
        <Card className="border border-neutral-100 dark:border-neutral-900 bg-white dark:bg-neutral-950 p-6 sm:p-8">
          {/* Tab Selector */}
          <div className="flex bg-neutral-100 dark:bg-neutral-900 p-0.5 rounded-lg text-xs border border-neutral-200/50 dark:border-neutral-800 mb-6">
            <button
              onClick={() => {
                setIsLoginTab(true);
                setName('');
                setEmail('');
              }}
              disabled={isLoading}
              className={`flex-1 py-2 rounded-md font-bold transition-all cursor-pointer ${
                isLoginTab
                  ? 'bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-800 dark:text-neutral-400'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => {
                setIsLoginTab(false);
                setName('');
                setEmail('');
              }}
              disabled={isLoading}
              className={`flex-1 py-2 rounded-md font-bold transition-all cursor-pointer ${
                !isLoginTab
                  ? 'bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-800 dark:text-neutral-400'
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            {/* Name Input */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">Full Name</label>
              <div className="relative flex items-center">
                <User className="absolute left-3 w-4 h-4 text-neutral-400" />
                <input
                  type="text"
                  required
                  placeholder={isLoginTab ? "Ramesh Kumar" : "Enter your full name"}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isLoading}
                  className="w-full h-11 pl-10 pr-3 rounded-lg border border-neutral-200 dark:border-neutral-800 text-sm font-semibold bg-transparent text-neutral-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-neutral-950 dark:focus:ring-neutral-200"
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">Email Address</label>
              <div className="relative flex items-center">
                <Mail className="absolute left-3 w-4 h-4 text-neutral-400" />
                <input
                  type="email"
                  required
                  placeholder="ramesh@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  className="w-full h-11 pl-10 pr-3 rounded-lg border border-neutral-200 dark:border-neutral-800 text-sm font-semibold bg-transparent text-neutral-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-neutral-950 dark:focus:ring-neutral-200"
                />
              </div>
            </div>

            {/* Terms checkbox for signup */}
            {!isLoginTab && (
              <div className="flex items-start space-x-2.5 pt-2">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  disabled={isLoading}
                  className="mt-0.5 h-4 w-4 rounded border-neutral-300 dark:border-neutral-800 text-neutral-950 focus:ring-neutral-950 cursor-pointer"
                />
                <label htmlFor="terms" className="text-[10px] text-neutral-500 dark:text-neutral-450 leading-relaxed cursor-pointer select-none">
                  I agree to IntelliFinance's Terms of Use, Privacy Policy, and authorize NSDL identity validation checks.
                </label>
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              fullWidth
              disabled={isLoading}
              className="mt-6 h-11 flex items-center justify-center font-bold cursor-pointer"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="h-4 w-4 border-2 border-neutral-450 border-t-white rounded-full animate-spin" />
                  <span>Verifying credentials...</span>
                </div>
              ) : (
                <span>{isLoginTab ? 'Verify & Sign In' : 'Create Account'}</span>
              )}
            </Button>
          </form>
        </Card>

        {/* Regulatory footer info */}
        <div className="flex items-center justify-center space-x-2 text-[10px] text-neutral-450 dark:text-neutral-550 font-semibold">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          <span>Sovereign DICGC Cover Protection active</span>
        </div>

      </div>
    </PageWrapper>
  );
};
