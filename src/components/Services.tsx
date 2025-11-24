import { Megaphone, Palette, Star, TrendingUp, Calendar, Lightbulb } from 'lucide-react';
import { useState } from 'react';

const services = [
  {
    icon: Megaphone,
    title: 'Advertising',
    description: 'Strategic campaigns across all media channels that capture attention and drive results.',
    details: ['Conceptual Campaigns', 'Print & Digital Media', 'Billboard & Transit Ads', 'Radio & Theater Ads']
  },
  {
    icon: Palette,
    title: 'Branding',
    description: 'Complete brand identity solutions that establish presence and build lasting recognition.',
    details: ['Brand Strategy', 'Visual Identity', 'Online Presence', 'Reputation Management']
  },
  {
    icon: Star,
    title: 'Celebrity Management',
    description: 'Access to top talent across entertainment, sports, and digital media for your campaigns.',
    details: ['Movie & TV Stars', 'Sports Figures', 'Musicians', 'Digital Influencers']
  },
  {
    icon: TrendingUp,
    title: 'Influencer Marketing',
    description: 'Data-driven influencer campaigns that amplify your message to the right audience.',
    details: ['Instagram Campaigns', 'YouTube Collaborations', 'Twitter Engagement', 'Content Creation']
  },
  {
    icon: Calendar,
    title: 'Events & Shows',
    description: 'Unforgettable experiences from concept to execution, creating moments that matter.',
    details: ['Corporate Events', 'Concerts & Shows', 'Product Launches', 'Award Ceremonies']
  },
  {
    icon: Lightbulb,
    title: 'Production',
    description: 'End-to-end production services including media, photography, and technical setup.',
    details: ['Photo & Video', 'Light & Sound', 'Media Planning', 'Live Coverage']
  }
];

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="services" className="relative py-20 md:py-28 lg:py-32 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(236, 72, 153, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(236, 72, 153, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      <div className="absolute top-20 right-[10%] w-64 md:w-96 h-64 md:h-96 bg-pink-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-[10%] w-64 md:w-96 h-64 md:h-96 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20 lg:mb-24">
          <div className="inline-flex items-center px-5 py-2.5 rounded-full glass border border-white/10 text-white text-sm font-medium mb-6">
            What We Do
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-tight px-4">
            We Create Brands
            <br />
            <span className="gradient-text">That Make Noise</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed px-4">
            From strategy to execution, we deliver experiences that dominate screens and stages
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20">
          {services.map((service, index) => {
            const Icon = service.icon;
            const gradients = [
              'from-pink-500/20 to-purple-500/20',
              'from-purple-500/20 to-cyan-400/20',
              'from-cyan-400/20 to-pink-500/20',
              'from-pink-500/20 to-cyan-400/20',
              'from-purple-500/20 to-pink-500/20',
              'from-cyan-400/20 to-purple-500/20'
            ];

            return (
              <div
                key={index}
                className="group relative p-6 md:p-8 rounded-3xl glass border border-white/10 hover:border-pink-500/30 transition-all duration-500 cursor-pointer overflow-hidden hover-lift"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Hover gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${gradients[index]} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* Glow effect */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    <Icon size={28} className="text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:gradient-text transition-all duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 group-hover:text-gray-300 mb-6 transition-colors duration-300 leading-relaxed text-sm md:text-base">
                    {service.description}
                  </p>

                  {/* Details */}
                  <ul className="space-y-2.5 md:space-y-3">
                    {service.details.map((detail, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-gray-500 group-hover:text-gray-400 flex items-center gap-3 transition-all duration-300"
                        style={{ transitionDelay: `${idx * 50}ms` }}
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex-shrink-0" />
                        <span className="leading-relaxed">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-8 md:px-10 py-4 md:py-5 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 text-white text-base md:text-lg font-bold rounded-full hover:shadow-2xl hover:shadow-pink-500/30 hover:scale-105 transition-all duration-300"
          >
            Let's Build Your Spotlight
          </a>
        </div>
      </div>
    </section>
  );
}
