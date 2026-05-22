import { Code2, Menu } from 'lucide-react';
import { useNavigate } from 'react-router';

export function Header() {
  const navigate = useNavigate();

  const smoothScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#222222] bg-[#050505]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#A855F7] to-[#3B82F6] flex items-center justify-center">
            <Code2 className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-white to-[#999999] bg-clip-text text-transparent">
            AI Code Pro
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => smoothScroll('features')}
            className="text-sm text-[#999999] hover:text-white transition-colors"
          >
            Features
          </button>
          <button
            onClick={() => smoothScroll('marketplace')}
            className="text-sm text-[#999999] hover:text-white transition-colors"
          >
            Pricing
          </button>
          <button
            onClick={() => smoothScroll('testimonials')}
            className="text-sm text-[#999999] hover:text-white transition-colors"
          >
            Reviews
          </button>
          <button
            onClick={() => navigate('/editor')}
            className="text-sm text-[#999999] hover:text-white transition-colors"
          >
            Try Editor
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/login')}
            className="hidden md:block px-6 py-2 text-sm font-medium text-white hover:text-[#A855F7] transition-colors"
          >
            Sign In
          </button>
          <button
            onClick={() => navigate('/signup')}
            className="px-6 py-2 text-sm font-medium rounded-lg bg-gradient-to-r from-[#A855F7] to-[#3B82F6] text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] hover:scale-105 transition-all"
          >
            Get Started
          </button>
          <button className="md:hidden text-white">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
