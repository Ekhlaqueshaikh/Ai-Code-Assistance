import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Senior Software Engineer',
    company: 'TechCorp',
    avatar: 'SC',
    content: 'AI Code Pro has cut my development time by 40%. The code suggestions are incredibly accurate and the bug detection has saved me countless hours of debugging.',
    rating: 5,
  },
  {
    name: 'Michael Rodriguez',
    role: 'Full Stack Developer',
    company: 'StartupXYZ',
    avatar: 'MR',
    content: 'The natural language to code feature is a game-changer. I can describe what I need and get production-ready code instantly. Absolutely worth every penny.',
    rating: 5,
  },
  {
    name: 'Emily Taylor',
    role: 'Tech Lead',
    company: 'Enterprise Co',
    avatar: 'ET',
    content: 'Our entire team uses AI Code Pro now. The code quality has improved significantly and onboarding new developers is so much faster. Highly recommended!',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <div id="testimonials" className="w-full px-8 py-24 bg-gradient-to-b from-[#0a0a0a]/50 to-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-[#999999] bg-clip-text text-transparent">
            Loved by Developers Worldwide
          </h2>
          <p className="text-xl text-[#999999]">
            See what developers are saying about AI Code Pro
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative p-8 rounded-2xl bg-[#121212]/60 border border-[#222222] backdrop-blur-sm hover:border-[#A855F7]/30 transition-all duration-300"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-[#222222]" />

              <div className="relative z-10 space-y-6">
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#A855F7] text-[#A855F7]" />
                  ))}
                </div>

                <p className="text-[#cccccc] leading-relaxed">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center gap-4 pt-4 border-t border-[#222222]">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#A855F7] to-[#3B82F6] flex items-center justify-center font-bold text-white">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-medium text-white">{testimonial.name}</div>
                    <div className="text-sm text-[#666666]">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
