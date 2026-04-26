import { Instagram, Linkedin, Twitter, Youtube, Heart, Facebook } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">

                          <img src="https://res.cloudinary.com/defswxqkw/image/upload/v1771946188/Showkase_white_hq_zynexw.png" alt="logo" />

            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              A creative powerhouse delivering exceptional experiences through advertising,
              branding, events, and celebrity collaborations.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/showkasehouse/"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://www.instagram.com/showkase_house/"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.linkedin.com/company/showkasehouse"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://twitter.com/SHOWKASEHOUSE"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="https://www.youtube.com/channel/UC75CyvcC6afvqy87Y9ZD9TQ"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Advertising
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Branding
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Celebrity Management
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Influencer Marketing
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Events & Shows
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#story" className="hover:text-white transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-white transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Get In Touch</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="tel:+917207607071" className="hover:text-white transition-colors">
                  +91 72076 07071
                </a>
              </li>
              <li>
                <a href="mailto:connect@showkasehouse.com" className="hover:text-white transition-colors">
                  connect@showkasehouse.com
                </a>
              </li>
              <li className="pt-2">
                Banjara Hills
                <br />
                Hyderabad, India
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © {currentYear} Showkase House. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>Crafted with</span>
              <Heart size={16} className="text-red-500 fill-current" />
              <span>in Hyderabad</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
