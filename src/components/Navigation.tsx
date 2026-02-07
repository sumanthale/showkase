import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Story", href: "#story" },
    { name: "Work", href: "#work" },
    { name: "Team", href: "#team" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "glass-dark shadow-lg py-3 md:py-4"
          : "bg-transparent py-4 md:py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-auto">
          {/* Logo */}
          <a href="#" className="flex items-center justify-center">
            <img
              src="https://showkasehouse.com/wp-content/uploads/2018/10/logo.png"
              alt="logo"
              className="
      w-28      /* default mobile width */
      sm:w-32   /* small screens */
      md:w-40   /* tablets */
      lg:w-48   /* desktops */
      xl:w-56   /* large desktops */

      h-auto    /* maintain aspect ratio */
      object-contain
      transition-transform duration-300
      hover:scale-105
    "
            />
          </a>
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-white/80 hover:text-white transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
            <a
              href="#contact"
              className="px-6 lg:px-7 py-2.5 lg:py-3 text-sm font-semibold rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 text-white hover:shadow-lg hover:shadow-pink-500/30 hover:scale-105 transition-all duration-300"
            >
              Let's Talk
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-dark border-t border-white/10 mt-2">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-white font-medium hover:text-pink-400 transition-colors py-2 px-4 rounded-lg hover:bg-white/5"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="block w-full px-6 py-3 mt-4 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 text-white text-center font-semibold rounded-full hover:shadow-lg hover:shadow-pink-500/30 transition-all"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Let's Talk
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
