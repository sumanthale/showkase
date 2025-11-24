import { Sprout, TreeDeciduous, Trees, Zap, Target, Sparkles as SparklesIcon, Trophy } from 'lucide-react';

const values = [
  {
    icon: Zap,
    title: 'Quality',
    description: 'Uncompromising excellence in every project we deliver',
    gradient: 'from-pink-500 to-purple-500'
  },
  {
    icon: Target,
    title: 'Commitment',
    description: 'Dedicated to your success from start to finish',
    gradient: 'from-purple-500 to-cyan-400'
  },
  {
    icon: SparklesIcon,
    title: 'Creativity',
    description: 'Innovative solutions that set you apart',
    gradient: 'from-cyan-400 to-pink-500'
  },
  {
    icon: Trophy,
    title: 'Satisfaction',
    description: 'Your happiness is our ultimate measure of success',
    gradient: 'from-pink-500 to-purple-500'
  }
];

export default function Story() {
  return (
    <section id="story" className="relative py-20 md:py-28 lg:py-32 bg-white overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-20 left-[10%] w-64 md:w-96 h-64 md:h-96 bg-purple-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-[10%] w-64 md:w-96 h-64 md:h-96 bg-pink-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20 lg:mb-24">
          <div className="inline-flex items-center px-5 py-2.5 rounded-full bg-gradient-to-r from-pink-500/10 to-purple-500/10 border border-pink-500/20 text-gray-900 text-sm font-medium mb-6">
            Our Story
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 tracking-tight leading-tight px-4">
            From Seed to
            <br />
            <span className="gradient-text">Creative Empire</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto font-light leading-relaxed px-4">
            What started as a seed 10 years ago has grown into a thriving creative ecosystem,
            transforming ambitious ideas into extraordinary experiences.
          </p>
        </div>

        {/* Timeline */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 mb-16 md:mb-20 lg:mb-24 max-w-5xl mx-auto">
          <div>
            <div className="inline-block px-4 py-2 rounded-full bg-gray-100 text-gray-700 text-sm font-medium mb-4">
              Our Story
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
              Growing Dreams Into Reality
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              What started as a seed 10 years ago has grown into a thriving creative ecosystem.
              From humble beginnings in Hyderabad, we've evolved into a full-service agency that
              transforms ambitious ideas into extraordinary experiences.
            </p>
            <p className="text-lg text-gray-600 mb-12 leading-relaxed">
              Today, we're not just an agency—we're a creative powerhouse that brings together
              the best of advertising, branding, celebrity management, influencer marketing, and
              event production under one roof.
            </p>

            <div className="flex items-center gap-8 mb-12">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
                  <Sprout size={28} className="text-gray-700" />
                </div>
                <div className="text-sm text-gray-500">
                  Planted
                  <div className="text-gray-900 font-semibold">2014</div>
                </div>
              </div>

              <div className="w-12 h-0.5 bg-gradient-to-r from-gray-300 to-gray-200" />

              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
                  <TreeDeciduous size={28} className="text-gray-700" />
                </div>
                <div className="text-sm text-gray-500">
                  Growing
                  <div className="text-gray-900 font-semibold">2018</div>
                </div>
              </div>

              <div className="w-12 h-0.5 bg-gradient-to-r from-gray-300 to-gray-200" />

              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-gray-900 flex items-center justify-center">
                  <Trees size={28} className="text-white" />
                </div>
                <div className="text-sm text-gray-500">
                  Thriving
                  <div className="text-gray-900 font-semibold">Today</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="p-8 rounded-2xl bg-white border border-gray-100 hover:border-gray-900 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="w-12 h-12 rounded-xl bg-gray-900 flex items-center justify-center mb-4">
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-24 p-12 rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.05),transparent_50%)]" />
          <div className="relative z-10">
            <div className="max-w-3xl">
              <h3 className="text-3xl font-bold mb-4">
                Dream it. Make it real.
              </h3>
              <p className="text-lg text-gray-300 mb-8">
                Our mission is simple: bring your boldest ideas to life with creativity,
                precision, and passion. Whether it's a brand launch, a celebrity campaign,
                or a spectacular event, we're here to make it happen.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 rounded-full font-medium hover:bg-gray-100 transition-all duration-300"
              >
                Start Your Journey
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
