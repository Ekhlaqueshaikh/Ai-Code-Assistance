import { Star, Download, Shield, Code2, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router';

export function MarketplaceSidebar() {
  const navigate = useNavigate();

  return (
    <div id="marketplace" className="w-full px-8 py-24">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#121212]/60 border border-[#222222] backdrop-blur-sm">
            <Shield className="w-4 h-4 text-[#3B82F6]" />
            <span className="text-sm text-[#999999]">Trusted by 2M+ Developers</span>
          </div>

          <h2 className="text-5xl font-bold bg-gradient-to-r from-white to-[#999999] bg-clip-text text-transparent">
            Available on Your Favorite IDE
          </h2>

          <p className="text-xl text-[#999999]">
            Seamlessly integrates with VS Code, JetBrains, Vim, and more.
            Install in seconds and start coding smarter immediately.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <div className="flex items-center gap-3 px-6 py-3 rounded-lg bg-[#121212] border border-[#222222]">
              <Code2 className="w-6 h-6 text-[#A855F7]" />
              <div>
                <div className="font-medium text-white">VS Code</div>
                <div className="text-sm text-[#666666]">Most Popular</div>
              </div>
            </div>

            <div className="flex items-center gap-3 px-6 py-3 rounded-lg bg-[#121212] border border-[#222222]">
              <Code2 className="w-6 h-6 text-[#3B82F6]" />
              <div>
                <div className="font-medium text-white">JetBrains</div>
                <div className="text-sm text-[#666666]">All IDEs</div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-[#A855F7]/20 to-[#3B82F6]/20 blur-[60px]" />

          <div className="relative bg-[#0a0a0a] rounded-2xl border border-[#222222] overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-[#222222]">
              <div className="flex items-start gap-4">
                <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-[#A855F7] to-[#3B82F6] flex items-center justify-center shadow-lg">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>

                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    AI Code Pro
                  </h3>

                  <div className="flex items-center gap-2 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#A855F7] text-[#A855F7]" />
                    ))}
                    <span className="text-sm text-[#999999] ml-2">
                      (24,891 reviews)
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-[#999999]">
                    <div className="flex items-center gap-1">
                      <Download className="w-4 h-4" />
                      <span>2.4M installs</span>
                    </div>
                    <div className="w-px h-4 bg-[#222222]" />
                    <div>Updated May 2026</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <button
                onClick={() => navigate('/signup')}
                className="w-full py-4 rounded-lg font-medium bg-gradient-to-r from-[#A855F7] to-[#3B82F6] text-white hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] hover:scale-105 transition-all"
              >
                Install Extension
              </button>

              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white mb-1">99.8%</div>
                  <div className="text-sm text-[#666666]">Accuracy</div>
                </div>
                <div className="text-center border-x border-[#222222]">
                  <div className="text-2xl font-bold text-white mb-1">50ms</div>
                  <div className="text-sm text-[#666666]">Response</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white mb-1">40%</div>
                  <div className="text-sm text-[#666666]">Time Saved</div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-[#121212]/60 border-t border-[#222222]">
              <h4 className="font-medium text-white mb-3">Key Features</h4>
              <div className="space-y-2">
                {[
                  'Real-time code suggestions',
                  'Multi-language support (50+ languages)',
                  'Privacy-first: Your code never leaves your machine',
                  'Offline mode available',
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-[#999999]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#A855F7]" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
