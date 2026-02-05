import React from "react";

import {
  Sprout,
  TreeDeciduous,
  Trees,
  Zap,
  Target,
  Sparkles as SparklesIcon,
  Trophy,
} from "lucide-react";

const values = [
  {
    icon: Zap,
    title: "Quality",
    description: "Uncompromising excellence in every project we deliver",
    gradient: "from-pink-500 to-purple-500",
  },
  {
    icon: Target,
    title: "Commitment",
    description: "Dedicated to your success from start to finish",
    gradient: "from-purple-500 to-cyan-400",
  },
  {
    icon: SparklesIcon,
    title: "Creativity",
    description: "Innovative solutions that set you apart",
    gradient: "from-cyan-400 to-pink-500",
  },
  {
    icon: Trophy,
    title: "Satisfaction",
    description: "Your happiness is our ultimate measure of success",
    gradient: "from-amber-400 to-rose-500",
  },
];

export default function Story() {
  return (
    <section
      id="story"
      className="relative py-16 sm:py-20 lg:py-28 bg-white overflow-hidden"
      aria-label="Our story"
    >
      {/* Soft background shapes */}
      <div className="absolute -left-8 -top-8 w-72 h-72 md:w-96 md:h-96 bg-gradient-to-tr from-pink-100 to-purple-50 rounded-full filter blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute -right-8 -bottom-8 w-72 h-72 md:w-96 md:h-96 bg-gradient-to-bl from-cyan-50 to-pink-50 rounded-full filter blur-3xl opacity-60 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <header className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-gradient-to-r from-pink-50 to-purple-50 text-pink-600 text-sm font-medium border border-pink-100 shadow-sm hover:-translate-y-1 transform transition">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white text-pink-500 shadow-sm">
              <Sprout size={14} aria-hidden="true" />
            </span>
            <span>Our Story</span>
          </span>

          <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            From Seed to
            <br />
            <span className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400">
              Creative Empire
            </span>
          </h2>

          <p className="mt-4 text-base md:text-lg text-gray-600 font-light">
            What started as a seed in Hyderabad has grown into a thriving creative
            ecosystem — transforming ambitious ideas into extraordinary
            experiences for the past 10 years.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Story + Timeline */}
          <div
            className="lg:col-span-7"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Growing Dreams Into Reality
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              From humble beginnings in 2014, our team cultivated ideas that
              turned into campaigns, products, and moments people remember.
            </p>

            <p className="text-gray-600 mb-8 leading-relaxed">
              Today we're a full-service creative powerhouse — combining
              advertising, branding, influencer marketing, celebrity
              management and event production into one seamless experience.
            </p>

            {/* Responsive timeline */}
            <div className="relative">
              <ol className="space-y-8 md:space-y-0 md:flex md:items-center md:justify-between md:gap-6">
                {[
                  { label: "Planted", year: "2014", icon: Sprout },
                  { label: "Growing", year: "2018", icon: TreeDeciduous },
                  { label: "Thriving", year: "Today", icon: Trees },
                ].map((step, idx) => (
                  <li key={idx} className="flex items-start md:flex-col md:items-center md:text-center gap-4">
                    <div className="flex items-center gap-4 md:flex-col md:gap-2">
                      <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center shadow-sm">
                        <step.icon size={24} className="text-gray-700" />
                      </div>

                      <div>
                        <div className="text-sm text-gray-500">{step.label}</div>
                        <div className="text-lg font-semibold text-gray-900">{step.year}</div>
                      </div>
                    </div>

                    {/* Connector for larger screens */}
                    {idx < 2 && (
                      <div className="hidden md:block flex-1 h-0.5 bg-gradient-to-r from-gray-200 to-gray-300 mx-6" />
                    )}
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8">
              <blockquote className="border-l-4 border-gray-200 pl-4 text-gray-700 italic">
                "Dream it. Make it real." — Our north star: creativity, precision
                and passion in every delivery.
              </blockquote>
            </div>
          </div>

          {/* Right: Values grid */}
          <div
            className="lg:col-span-5"
          >
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-4">
              {values.map((value, i) => {
                const Icon = value.icon;
                return (
                  <article
                    key={i}
                    className="p-5 rounded-2xl border border-gray-100 bg-white hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                    role="article"
                    aria-labelledby={`value-${i}-title`}
                  >
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center mb-3 bg-gradient-to-br ${value.gradient} text-white shadow`} 
                      aria-hidden
                    >
                      <Icon size={18} />
                    </div>

                    <h4 id={`value-${i}-title`} className="text-sm font-semibold text-gray-900">
                      {value.title}
                    </h4>
                    <p className="mt-1 text-xs text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 text-white shadow-lg">
              <h4 className="text-lg font-bold mb-2">Ready to Grow?</h4>
              <p className="text-sm text-gray-200 mb-4">
                Whether it’s a brand launch or a full-scale campaign, we’re
                ready to partner and bring your vision to life.
              </p>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white text-gray-900 font-medium hover:bg-gray-100 transition"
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
