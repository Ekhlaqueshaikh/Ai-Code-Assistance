import { Sparkles, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router';

export function CTASection() {
  const navigate = useNavigate();

  return (
    <div className="w-full px-8 py-32">
      <div className="max-w-5xl mx-auto relative">
        <div className="absolute inset-0 bg-gradient-to-r from-[#A855F7] to-[#3B82F6] blur-[120px] opacity-30" />

        <div className="relative bg-gradient-to-br from-[#121212] to-[#0a0a0a] rounded-3xl border border-[#222222] p-16 text-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(168,85,247,0.1),transparent_50%)]" />

          <div className="relative z-10 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0a0a0a] border border-[#A855F7]/30">
              <Sparkles className="w-4 h-4 text-[#A855F7]" />
              <span className="text-sm text-[#999999]">Start Free Trial - No Credit Card Required</span>
            </div>

            <h2 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-white via-white to-[#999999] bg-clip-text text-transparent">
              Ready to Transform Your Development?
            </h2>

            <p className="text-xl text-[#999999] max-w-2xl mx-auto">
              Join millions of developers who code faster, smarter, and more efficiently with AI Code Pro.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={() => navigate('/signup')}
                className="group px-8 py-4 rounded-lg font-medium bg-gradient-to-r from-[#A855F7] to-[#3B82F6] text-white hover:shadow-[0_0_40px_rgba(168,85,247,0.6)] hover:scale-105 transition-all flex items-center gap-2"
              >
                Install Extension Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => navigate('/editor')}
                className="px-8 py-4 rounded-lg font-medium border border-[#222222] text-white hover:bg-[#121212] hover:scale-105 transition-all"
              >
                Schedule a Demo
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-8 pt-8 text-sm text-[#666666]">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#27c93f] flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>14-day free trial</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#27c93f] flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>Cancel anytime</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#27c93f] flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>Unlimited code suggestions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
