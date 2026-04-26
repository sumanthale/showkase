import { Linkedin, Twitter, Instagram } from 'lucide-react';

const team = [
  {
    name: 'Rajesh Kumar',
    role: 'Founder & Creative Director',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=800',
    bio: 'Visionary leader with 15+ years in entertainment and advertising',
    linkedin: '#',
    twitter: '#',
    instagram: '#'
  },
  {
    name: 'Priya Sharma',
    role: 'Head of Celebrity Management',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=800',
    bio: 'Expert in building bridges between brands and top celebrities',
    linkedin: '#',
    twitter: '#',
    instagram: '#'
  },
  {
    name: 'Arjun Reddy',
    role: 'Creative Strategy Lead',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=800',
    bio: 'Crafting campaigns that resonate and drive measurable impact',
    linkedin: '#',
    twitter: '#',
    instagram: '#'
  },
  {
    name: 'Ananya Patel',
    role: 'Head of Production',
    image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=800',
    bio: 'Transforming creative visions into flawless executions',
    linkedin: '#',
    twitter: '#',
    instagram: '#'
  },
  {
    name: 'Vikram Singh',
    role: 'Director of Events',
    image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=800',
    bio: 'Creating unforgettable experiences that leave lasting impressions',
    linkedin: '#',
    twitter: '#',
    instagram: '#'
  },
  {
    name: 'Meera Nair',
    role: 'Head of Digital Marketing',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=800',
    bio: 'Amplifying brand stories across digital platforms with precision',
    linkedin: '#',
    twitter: '#',
    instagram: '#'
  }
];

export default function Team() {
  return (
    <section id="team" className="relative py-20 md:py-32 bg-gradient-to-b from-gray-900 via-black to-gray-900 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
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

      <div className="absolute top-20 right-[15%] w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-[15%] w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-5 py-2.5 rounded-full glass border border-white/10 text-white text-sm font-medium mb-8">
            Meet Our Team
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
            The Creative
            <br />
            <span className="gradient-text">Masterminds</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
            Talented individuals united by passion, creativity, and the drive to make brands unforgettable
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {team.map((member, index) => (
            <div
              key={index}
              className="group relative glass rounded-3xl p-8 border border-white/10 hover:border-pink-500/30 transition-all duration-500 hover-lift"
              style={{
                animationDelay: `${index * 100}ms`
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-cyan-400/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative">
                <div className="relative w-full aspect-square mb-6 overflow-hidden rounded-2xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-cyan-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                <h3 className="text-2xl font-bold text-white mb-2 group-hover:gradient-text transition-all duration-300">
                  {member.name}
                </h3>
                <p className="text-pink-400 font-medium mb-4">
                  {member.role}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {member.bio}
                </p>

                <div className="flex items-center gap-3">
                  <a
                    href={member.linkedin}
                    className="w-10 h-10 rounded-full glass border border-white/10 hover:border-pink-500/50 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-pink-500/10"
                    aria-label={`${member.name} LinkedIn`}
                  >
                    <Linkedin size={18} className="text-white/70 group-hover:text-white" />
                  </a>
                  <a
                    href={member.twitter}
                    className="w-10 h-10 rounded-full glass border border-white/10 hover:border-cyan-400/50 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-cyan-400/10"
                    aria-label={`${member.name} Twitter`}
                  >
                    <Twitter size={18} className="text-white/70 group-hover:text-white" />
                  </a>
                  <a
                    href={member.instagram}
                    className="w-10 h-10 rounded-full glass border border-white/10 hover:border-purple-500/50 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-purple-500/10"
                    aria-label={`${member.name} Instagram`}
                  >
                    <Instagram size={18} className="text-white/70 group-hover:text-white" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 text-white text-lg font-bold rounded-full shadow-xl shadow-pink-500/30 hover:shadow-2xl hover:shadow-pink-500/40 hover:scale-105 transition-all duration-300"
          >
            Join Our Team
          </a>
        </div>
      </div>
    </section>
  );
}
