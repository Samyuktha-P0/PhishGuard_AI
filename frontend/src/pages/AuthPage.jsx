import React, { useEffect, useState } from 'react';
import {
  FiAlertCircle,
  FiArrowRight,
  FiBriefcase,
  FiCalendar,
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiShield,
  FiUser,
} from 'react-icons/fi';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const { user, isAuthenticated, authLoading, signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const pendingUrl = location.state?.pendingUrl || '';

  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Sign In form state: Username, Email ID, Password only
  const [signInForm, setSignInForm] = useState({
    username: '',
    email: '',
    password: '',
  });

  // Sign Up form state: Username, User Email ID, User Age, User Profession, User Password, Confirm Password
  const [signUpForm, setSignUpForm] = useState({
    username: '',
    email: '',
    age: '',
    profession: '',
    password: '',
    confirmPassword: '',
  });

  useEffect(() => {
    setError('');
    setShowPassword(false);
    setShowConfirmPassword(false);
  }, [mode]);

  if (!authLoading && isAuthenticated && user) {
    return (
      <Navigate
        to={`/workspace/${encodeURIComponent(user.username)}`}
        state={pendingUrl ? { pendingUrl } : undefined}
        replace
      />
    );
  }

  const handleSignInSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const username = signInForm.username.trim();
    const email = signInForm.email.trim();
    const password = signInForm.password;

    if (!username || !email || !password) {
      setError('Please enter your username, email ID, and password.');
      return;
    }

    setSubmitting(true);
    try {
      const loggedUser = await signIn({ username, email, password });
      navigate(`/workspace/${encodeURIComponent(loggedUser.username)}`, {
        state: pendingUrl ? { pendingUrl } : undefined,
        replace: true,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignUpSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const username = signUpForm.username.trim();
    const email = signUpForm.email.trim();
    const age = signUpForm.age;
    const profession = signUpForm.profession.trim();
    const password = signUpForm.password;
    const confirmPassword = signUpForm.confirmPassword;

    if (!username || !email || !age || !profession || !password || !confirmPassword) {
      setError('Please complete all required registration fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('User password and confirm password do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const createdUser = await signUp({
        username,
        email,
        age: Number(age),
        profession,
        password,
        confirmPassword,
      });
      navigate(`/workspace/${encodeURIComponent(createdUser.username)}`, {
        state: pendingUrl ? { pendingUrl } : undefined,
        replace: true,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="relative py-12 sm:py-20">
      <div className="pointer-events-none absolute left-1/2 top-12 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-md px-4 sm:px-6">
        <div className="glass-card rounded-2xl p-6 shadow-glow sm:p-8">
          {/* Header */}
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
              <FiShield className="h-6 w-6" />
            </div>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-white">
              {mode === 'signin' ? 'Sign In to PhishGuard AI' : 'Create Your Account'}
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">
              {mode === 'signin'
                ? 'Access your personal URL testing workspace and dataset.'
                : 'Register to get your dedicated URL inspection interface.'}
            </p>
          </div>

          {/* Mode Tabs */}
          <div className="mt-6 grid grid-cols-2 rounded-xl border border-slate-800 bg-navy-950 p-1">
            <button
              type="button"
              onClick={() => setMode('signin')}
              className={`rounded-lg py-2 text-sm font-semibold transition-colors ${
                mode === 'signin'
                  ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/20 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`rounded-lg py-2 text-sm font-semibold transition-colors ${
                mode === 'signup'
                  ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/20 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign Up
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-300"
            >
              <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {/* SIGN IN FORM: Username, Email ID, Password */}
          {mode === 'signin' ? (
            <form onSubmit={handleSignInSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="signin-username"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Username
                </label>
                <div className="relative">
                  <FiUser className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="signin-username"
                    type="text"
                    autoComplete="username"
                    value={signInForm.username}
                    onChange={(e) =>
                      setSignInForm((prev) => ({ ...prev, username: e.target.value }))
                    }
                    placeholder="e.g., Sam"
                    className="w-full rounded-xl border border-slate-700/80 bg-navy-950/90 py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-cyan-400/70 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="signin-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Email ID
                </label>
                <div className="relative">
                  <FiMail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="signin-email"
                    type="email"
                    autoComplete="email"
                    value={signInForm.email}
                    onChange={(e) =>
                      setSignInForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="e.g., sam@example.com"
                    className="w-full rounded-xl border border-slate-700/80 bg-navy-950/90 py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-cyan-400/70 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="signin-password"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Password
                </label>
                <div className="relative">
                  <FiLock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="signin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={signInForm.password}
                    onChange={(e) =>
                      setSignInForm((prev) => ({ ...prev, password: e.target.value }))
                    }
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-slate-700/80 bg-navy-950/90 py-3 pl-10 pr-10 text-sm text-white placeholder-slate-500 focus:border-cyan-400/70 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-glow-sm transition-all hover:from-cyan-400 hover:to-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? 'Signing In...' : 'Sign In'}
                <FiArrowRight className="h-4 w-4" />
              </button>
            </form>
          ) : (
            /* SIGN UP FORM: Username, User Email ID, User Age, User Profession, User Password, Confirm Password */
            <form onSubmit={handleSignUpSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="signup-username"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Username
                </label>
                <div className="relative">
                  <FiUser className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="signup-username"
                    type="text"
                    value={signUpForm.username}
                    onChange={(e) =>
                      setSignUpForm((prev) => ({ ...prev, username: e.target.value }))
                    }
                    placeholder="e.g., Sam"
                    className="w-full rounded-xl border border-slate-700/80 bg-navy-950/90 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-cyan-400/70 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="signup-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  User Email ID
                </label>
                <div className="relative">
                  <FiMail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="signup-email"
                    type="email"
                    value={signUpForm.email}
                    onChange={(e) =>
                      setSignUpForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="e.g., sam@example.com"
                    className="w-full rounded-xl border border-slate-700/80 bg-navy-950/90 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-cyan-400/70 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="signup-age"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    User Age
                  </label>
                  <div className="relative">
                    <FiCalendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="signup-age"
                      type="number"
                      min="13"
                      max="120"
                      value={signUpForm.age}
                      onChange={(e) =>
                        setSignUpForm((prev) => ({ ...prev, age: e.target.value }))
                      }
                      placeholder="e.g., 22"
                      className="w-full rounded-xl border border-slate-700/80 bg-navy-950/90 py-2.5 pl-10 pr-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400/70 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="signup-profession"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    User Profession
                  </label>
                  <div className="relative">
                    <FiBriefcase className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      id="signup-profession"
                      type="text"
                      value={signUpForm.profession}
                      onChange={(e) =>
                        setSignUpForm((prev) => ({ ...prev, profession: e.target.value }))
                      }
                      placeholder="e.g., Student"
                      className="w-full rounded-xl border border-slate-700/80 bg-navy-950/90 py-2.5 pl-10 pr-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400/70 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="signup-password"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  User Password
                </label>
                <div className="relative">
                  <FiLock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="signup-password"
                    type={showPassword ? 'text' : 'password'}
                    value={signUpForm.password}
                    onChange={(e) =>
                      setSignUpForm((prev) => ({ ...prev, password: e.target.value }))
                    }
                    placeholder="Minimum 6 characters"
                    className="w-full rounded-xl border border-slate-700/80 bg-navy-950/90 py-2.5 pl-10 pr-10 text-sm text-white placeholder-slate-500 focus:border-cyan-400/70 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="signup-confirm-password"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <FiLock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="signup-confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={signUpForm.confirmPassword}
                    onChange={(e) =>
                      setSignUpForm((prev) => ({ ...prev, confirmPassword: e.target.value }))
                    }
                    placeholder="Re-enter your password"
                    className="w-full rounded-xl border border-slate-700/80 bg-navy-950/90 py-2.5 pl-10 pr-10 text-sm text-white placeholder-slate-500 focus:border-cyan-400/70 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                    aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                  >
                    {showConfirmPassword ? (
                      <FiEyeOff className="h-4 w-4" />
                    ) : (
                      <FiEye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-glow-sm transition-all hover:from-cyan-400 hover:to-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? 'Creating Account...' : 'Sign Up'}
                <FiArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
