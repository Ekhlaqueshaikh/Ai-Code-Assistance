import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Code2, Mail, Lock, Sparkles } from 'lucide-react';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    let isValid = true;
    const newErrors = { email: '', password: '' };

    if (!email) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
      isValid = false;
    }

    if (!password) {
      newErrors.password = 'Password is required';
      isValid = false;
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        navigate('/editor');
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-8 py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#A855F7]/20 via-transparent to-[#3B82F6]/20 blur-[120px]" />

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3 mb-8 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#A855F7] to-[#3B82F6] flex items-center justify-center group-hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all">
              <Code2 className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-white to-[#999999] bg-clip-text text-transparent">
              AI Code Pro
            </span>
          </Link>

          <h1 className="text-4xl font-bold mb-2 text-white">Welcome Back</h1>
          <p className="text-[#999999]">Sign in to continue coding smarter</p>
        </div>

        <div className="relative bg-[#121212]/60 border border-[#222222] rounded-2xl p-8 backdrop-blur-sm">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#A855F7]/5 to-[#3B82F6]/5" />

          <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#666666]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white placeholder-[#666666] focus:border-[#A855F7] focus:outline-none focus:ring-2 focus:ring-[#A855F7]/20 transition-all"
                  placeholder="you@example.com"
                />
              </div>
              {errors.email && (
                <p className="mt-2 text-sm text-red-400">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#666666]" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-[#0a0a0a] border border-[#222222] rounded-lg text-white placeholder-[#666666] focus:border-[#A855F7] focus:outline-none focus:ring-2 focus:ring-[#A855F7]/20 transition-all"
                  placeholder="••••••••"
                />
              </div>
              {errors.password && (
                <p className="mt-2 text-sm text-red-400">{errors.password}</p>
              )}
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded bg-[#0a0a0a] border-[#222222]" />
                <span className="text-[#999999]">Remember me</span>
              </label>
              <a href="#" className="text-[#A855F7] hover:text-[#9333ea] transition-colors">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-lg font-medium bg-gradient-to-r from-[#A855F7] to-[#3B82F6] text-white hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <Sparkles className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[#999999]">
              Don't have an account?{' '}
              <Link to="/signup" className="text-[#A855F7] hover:text-[#9333ea] transition-colors font-medium">
                Sign up
              </Link>
            </p>
          </div>
        </div>

        <p className="text-center text-sm text-[#666666] mt-8">
          By signing in, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
