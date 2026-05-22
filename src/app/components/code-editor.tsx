import { FileCode, Search, FolderTree, GitBranch, Settings, Sparkles, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';

export function CodeEditor() {
  const [isFixing, setIsFixing] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsFixing(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full max-w-6xl mx-auto px-8 py-24">
      <div className="text-center mb-12">
        <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-[#999999] bg-clip-text text-transparent">
          AI Magic in Action
        </h2>
        <p className="text-xl text-[#999999]">
          Watch AI detect, analyze, and fix your code in real-time
        </p>
      </div>

      <div className="relative">
        <div className="absolute -inset-8 bg-gradient-to-r from-[#A855F7]/30 to-[#3B82F6]/30 blur-[100px]" />

        <div className="relative bg-[#121212] rounded-xl border border-[#222222] overflow-hidden shadow-2xl">
          <div className="flex items-center gap-2 px-4 py-3 bg-[#0a0a0a] border-b border-[#222222]">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
            </div>
            <div className="flex-1 text-center text-sm text-[#999999]">
              main.tsx - AI Code Assistant
            </div>
          </div>

          <div className="flex h-[500px]">
            <div className="w-16 bg-[#0a0a0a] border-r border-[#222222] flex flex-col items-center py-4 gap-6">
              <FileCode className="w-6 h-6 text-[#A855F7]" />
              <Search className="w-6 h-6 text-[#666666] hover:text-white cursor-pointer transition-colors" />
              <FolderTree className="w-6 h-6 text-[#666666] hover:text-white cursor-pointer transition-colors" />
              <GitBranch className="w-6 h-6 text-[#666666] hover:text-white cursor-pointer transition-colors" />
              <Settings className="w-6 h-6 text-[#666666] hover:text-white cursor-pointer transition-colors mt-auto" />
            </div>

            <div className="flex-1 relative">
              <div className="p-6 font-mono text-sm">
                <div className="flex gap-3 mb-3">
                  <span className="text-[#666666]">1</span>
                  <span className="text-[#999999]">
                    <span className="text-[#C678DD]">import</span>{' '}
                    <span className="text-white">React</span>{' '}
                    <span className="text-[#C678DD]">from</span>{' '}
                    <span className="text-[#98C379]">'react'</span>;
                  </span>
                </div>

                <div className="flex gap-3 mb-3">
                  <span className="text-[#666666]">2</span>
                  <span className="text-[#999999]" />
                </div>

                <div className="flex gap-3 mb-3">
                  <span className="text-[#666666]">3</span>
                  <span className="text-[#999999]">
                    <span className="text-[#C678DD]">function</span>{' '}
                    <span className="text-[#61AFEF]">fetchUserData</span>
                    <span className="text-white">(userId) {'{'}</span>
                  </span>
                </div>

                <div className="flex gap-3 mb-3 bg-[#ff5f5620] border-l-2 border-[#ff5f56] pl-3 -ml-3">
                  <span className="text-[#666666]">4</span>
                  <span className="text-[#999999]">
                    {'  '}<span className="text-[#C678DD]">const</span>{' '}
                    <span className="text-white">response</span> ={' '}
                    <span className="text-[#C678DD]">await</span>{' '}
                    <span className="text-[#61AFEF]">fetch</span>
                    <span className="text-white">(</span>
                    <span className="text-[#98C379]">{"`/api/user/${userId}`"}</span>
                    <span className="text-white">);</span>
                  </span>
                </div>

                <div className="flex gap-3 mb-3 bg-[#A855F720] border-l-2 border-[#A855F7] pl-3 -ml-3">
                  <span className="text-[#666666]">5</span>
                  <span className="text-[#999999]">
                    {'  '}<span className="text-[#C678DD]">try</span> <span className="text-white">{'{'}</span>
                  </span>
                </div>

                <div className="flex gap-3 mb-3 bg-[#A855F720] border-l-2 border-[#A855F7] pl-3 -ml-3">
                  <span className="text-[#666666]">6</span>
                  <span className="text-[#999999]">
                    {'    '}<span className="text-[#C678DD]">const</span>{' '}
                    <span className="text-white">response</span> ={' '}
                    <span className="text-[#C678DD]">await</span>{' '}
                    <span className="text-[#61AFEF]">fetch</span>
                    <span className="text-white">(</span>
                    <span className="text-[#98C379]">{"`/api/user/${userId}`"}</span>
                    <span className="text-white">);</span>
                  </span>
                </div>

                <div className="flex gap-3 mb-3">
                  <span className="text-[#666666]">7</span>
                  <span className="text-[#999999]">
                    {'  '}<span className="text-[#C678DD]">return</span>{' '}
                    <span className="text-[#C678DD]">await</span>{' '}
                    <span className="text-white">response</span>.
                    <span className="text-[#61AFEF]">json</span>
                    <span className="text-white">();</span>
                  </span>
                </div>

                <div className="flex gap-3 mb-3 bg-[#A855F720] border-l-2 border-[#A855F7] pl-3 -ml-3">
                  <span className="text-[#666666]">8</span>
                  <span className="text-[#999999]">
                    {'  '}<span className="text-white">{'}'}</span>{' '}
                    <span className="text-[#C678DD]">catch</span>{' '}
                    <span className="text-white">(error) {'{'}</span>
                  </span>
                </div>

                <div className="flex gap-3 mb-3 bg-[#A855F720] border-l-2 border-[#A855F7] pl-3 -ml-3">
                  <span className="text-[#666666]">9</span>
                  <span className="text-[#999999]">
                    {'    '}<span className="text-white">console</span>.
                    <span className="text-[#61AFEF]">error</span>
                    <span className="text-white">(</span>
                    <span className="text-[#98C379]">'Failed to fetch user:'</span>
                    <span className="text-white">, error);</span>
                  </span>
                </div>

                <div className="flex gap-3 mb-3 bg-[#A855F720] border-l-2 border-[#A855F7] pl-3 -ml-3">
                  <span className="text-[#666666]">10</span>
                  <span className="text-[#999999]">
                    {'  '}<span className="text-white">{'}'}</span>
                  </span>
                </div>

                <div className="flex gap-3">
                  <span className="text-[#666666]">11</span>
                  <span className="text-white">{'}'}</span>
                </div>
              </div>

              {isFixing && (
                <div className="absolute top-32 left-1/2 -translate-x-1/2 bg-[#0a0a0a] border border-[#A855F7] rounded-lg px-6 py-3 flex items-center gap-3 shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                  <div className="w-2 h-2 rounded-full bg-[#A855F7] animate-pulse" />
                  <span className="text-sm text-white">Fixing Error...</span>
                  <Sparkles className="w-4 h-4 text-[#A855F7] animate-pulse" />
                </div>
              )}

              {!isFixing && (
                <div className="absolute top-32 left-1/2 -translate-x-1/2 bg-[#0a0a0a] border border-[#27c93f] rounded-lg px-6 py-3 flex items-center gap-3 shadow-[0_0_30px_rgba(39,201,63,0.4)]">
                  <CheckCircle2 className="w-5 h-5 text-[#27c93f]" />
                  <span className="text-sm text-white">Error Fixed! Try-catch added</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
