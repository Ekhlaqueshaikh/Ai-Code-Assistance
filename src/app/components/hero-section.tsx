import { Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router';

export function HeroSection() {
  const navigate = useNavigate();

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center px-8 py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#A855F7]/20 via-transparent to-[#3B82F6]/20 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#121212]/60 border border-[#222222] backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-[#A855F7]" />
            <span className="text-sm text-[#999999]">AI-Powered Development</span>
          </div>

          <h1 className="text-6xl lg:text-7xl font-bold leading-tight bg-gradient-to-r from-white via-white to-[#999999] bg-clip-text text-transparent">
            Code at the Speed of Thought
          </h1>

          <p className="text-xl text-[#999999] max-w-xl">
            Transform your development workflow with AI-powered code completion,
            bug detection, and optimization. Write better code, faster.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => navigate('/signup')}
              className="group relative px-8 py-4 rounded-lg font-medium bg-gradient-to-r from-[#A855F7] to-[#3B82F6] text-white overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(168,85,247,0.6)] hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#A855F7] to-[#3B82F6] opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
              <span className="relative flex items-center gap-2">
                Install Extension
                <Sparkles className="w-5 h-5" />
              </span>
            </button>

            <button
              onClick={() => navigate('/editor')}
              className="px-8 py-4 rounded-lg font-medium border border-[#222222] text-white hover:bg-[#121212] hover:scale-105 transition-all"
            >
              View Documentation
            </button>
          </div>

          <div className="flex items-center gap-8 pt-8">
            <div>
              <div className="text-3xl font-bold text-white">2M+</div>
              <div className="text-sm text-[#999999]">Active Developers</div>
            </div>
            <div className="w-px h-12 bg-[#222222]" />
            <div>
              <div className="text-3xl font-bold text-white">500M+</div>
              <div className="text-sm text-[#999999]">Lines of Code</div>
            </div>
            <div className="w-px h-12 bg-[#222222]" />
            <div>
              <div className="text-3xl font-bold text-white">99.9%</div>
              <div className="text-sm text-[#999999]">Uptime</div>
            </div>
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#A855F7] to-[#3B82F6] blur-[80px] opacity-30" />
            <div className="relative w-full h-[500px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
