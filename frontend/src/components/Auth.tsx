import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Sparkles, Mail, Lock, Loader2, Eye, EyeOff } from 'lucide-react';

interface AuthProps {
  isRecoveryMode: boolean;
  onPasswordResetComplete: () => void;
}

export const Auth: React.FC<AuthProps> = ({
  isRecoveryMode,
  onPasswordResetComplete,
}) => {
  const [isSignup, setIsSignup] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    try {
      if (isRecoveryMode) {
        if (password !== confirmPassword) {
          throw new Error('Passwords do not match.');
        }

        if (password.length < 6) {
          throw new Error('Password must contain at least 6 characters.');
        }

        const { error } = await supabase.auth.updateUser({ password });

        if (error) throw error;

        setPassword('');
        setConfirmPassword('');
        setMessage('Password updated successfully! You can now sign in.');

        await supabase.auth.signOut();
        onPasswordResetComplete();
      } else if (isForgotPassword) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin,
        });

        if (error) throw error;

        setMessage('Password reset instructions have been sent to your email.');
      } else if (isSignup) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin,
          },
        });

        if (error) throw error;

        setMessage('Account created! Check your email if confirmation is required.');
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full bg-slate-950 border border-slate-700 rounded-xl py-3 pl-11 pr-4 text-white outline-none focus:border-indigo-500';

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-600/20 mb-4">
            <Sparkles className="w-7 h-7 text-indigo-400" />
          </div>

          <h1 className="text-2xl font-bold text-white">
            Intelligent GitHub Repository Analysis
          </h1>

          <p className="text-slate-400 mt-2 text-sm">
            {isRecoveryMode
              ? 'Create your new password'
              : isForgotPassword
                ? 'Reset your password'
                : isSignup
                  ? 'Create your account'
                  : 'Sign in to continue'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isRecoveryMode && (
            <div>
              <label className="block text-sm text-slate-300 mb-2">
                Email
              </label>

              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-500" />

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {!isForgotPassword && (
            <>
              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  {isRecoveryMode ? 'New Password' : 'Password'}
                </label>

                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-500" />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={isRecoveryMode ? 'Enter new password' : 'Enter your password'}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl py-3 pl-11 pr-12 text-white outline-none focus:border-indigo-500"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-slate-400 hover:text-white"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {isRecoveryMode && (
                <div>
                  <label className="block text-sm text-slate-300 mb-2">
                    Confirm New Password
                  </label>

                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-500" />

                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm new password"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl py-3 pl-11 pr-12 text-white outline-none focus:border-indigo-500"
                    />

                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-white"
                      aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          {error && (
            <p className="text-sm text-red-400">{error}</p>
          )}

          {message && (
            <p className="text-sm text-emerald-400">{message}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition"
          >
            {loading && <Loader2 className="w-5 h-5 animate-spin" />}

            {loading
              ? 'Please wait...'
              : isRecoveryMode
                ? 'Update Password'
                : isForgotPassword
                  ? 'Send Reset Link'
                  : isSignup
                    ? 'Create Account'
                    : 'Sign In'}
          </button>
        </form>

        {!isRecoveryMode && (
          <div className="mt-6 text-center space-y-3 text-sm">
            {!isForgotPassword && !isSignup && (
              <button
                onClick={() => {
                  setIsForgotPassword(true);
                  setError('');
                  setMessage('');
                }}
                className="text-indigo-400 hover:text-indigo-300"
              >
                Forgot password?
              </button>
            )}

            <p className="text-slate-400">
              {isForgotPassword
                ? 'Remember your password?'
                : isSignup
                  ? 'Already have an account?'
                  : "Don't have an account?"}{' '}

              <button
                onClick={() => {
                  setIsForgotPassword(false);
                  setIsSignup(!isSignup);
                  setError('');
                  setMessage('');
                }}
                className="text-indigo-400 hover:text-indigo-300 font-semibold"
              >
                {isForgotPassword || isSignup ? 'Sign in' : 'Sign up'}
              </button>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};