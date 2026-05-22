import { Zap, Search, MessageSquare, Gauge } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Auto-completion',
    description: 'Lightning-fast code suggestions powered by advanced AI models. Complete functions, classes, and entire code blocks instantly.',
    gradient: 'from-[#A855F7] to-[#7c3aed]',
  },
  {
    icon: Search,
    title: 'Bug Detection',
    description: 'Identify and fix bugs before they reach production. Real-time analysis catches errors, security vulnerabilities, and performance issues.',
    gradient: 'from-[#3B82F6] to-[#2563eb]',
  },
  {
    icon: MessageSquare,
    title: 'Natural Language to Code',
    description: 'Describe what you want in plain English and watch AI transform your words into production-ready code. Programming made accessible.',
    gradient: 'from-[#A855F7] to-[#3B82F6]',
  },
  {
    icon: Gauge,
    title: 'Optimization',
    description: 'Automatically optimize your code for performance, readability, and best practices. Reduce complexity and improve efficiency.',
    gradient: 'from-[#8b5cf6] to-[#6366f1]',
  },
];

export function FeatureGrid() {
  return (
    <div className="w-full px-8 py-24 bg-gradient-to-b from-transparent via-[#0a0a0a]/50 to-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-[#999999] bg-clip-text text-transparent">
            Supercharge Your Workflow
          </h2>
          <p className="text-xl text-[#999999] max-w-2xl mx-auto">
            Powerful AI features designed to make you a more productive developer
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-[#121212]/60 border border-[#222222] backdrop-blur-sm hover:border-[#A855F7]/50 transition-all duration-300"
              style={{
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
              }}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#A855F7]/5 to-[#3B82F6]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${feature.gradient} mb-6 shadow-lg`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold mb-3 text-white">
                  {feature.title}
                </h3>

                <p className="text-[#999999] leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-10 blur-xl`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
