import { Sparkles, Play, ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import { FlipWords } from "./ui/text-flip";
import { cn } from "../lib/utils";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="relative flex w-full items-center justify-center bg-white dark:bg-black">
      {/* subtle grid background */}
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]"
        )}
        aria-hidden
      />

      {/* vignette mask */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black"
        aria-hidden
      />

      <section className="relative min-h-[60vh] md:min-h-screen flex items-center justify-center overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-24 md:py-32 text-center">
          {/* Badge */}
          <div
            className={cn(
              "inline-flex items-center gap-2 rounded-full glass border text-white font-medium mt-10 md:mt-0 mb-8 sm:mb-10 transition-all duration-500",
              // responsive padding & text
              "px-3 py-1.5 text-xs sm:px-6 sm:py-3 sm:text-sm",
              "border-white/10 hover:border-pink-500/30",
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            )}
            style={{ transitionDelay: "80ms" }}
            aria-hidden={false}
          >
            <Sparkles size={16} className="text-pink-400 animate-pulse-glow" />
            <span className="font-semibold">
              10+ Years of Creative Excellence
            </span>
          </div>

          {/* Headline */}
          <h1
            className={cn(
              "font-bold mb-6 tracking-tight leading-[0.95] transition-all duration-1000",
              "text-3xl sm:text-5xl md:text-7xl lg:text-[5.5rem]",
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            )}
            style={{ lineHeight: 0.95 }}
          >
            <span className="block text-white text-glow-white">
              Where Brands
            </span>

            <span className="block mt-3 sm:mt-4">
              Meet&nbsp;
              {/* reserve space to avoid layout jump when FlipWords changes */}
              <span
                className="inline-block align-baseline"
                style={{ minHeight: "1.1em", verticalAlign: "middle" }}
                aria-live="polite"
              >
                <FlipWords
                  words={[
                    "Stardom",
                    "Influence",
                    "Reach",
                    "Visibility",
                    "Success",
                    "Fame",
                    "Impact",
                  ]}
                />
              </span>
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className={cn(
              "text-gray-300 max-w-3xl mx-auto mb-8 sm:mb-12 leading-relaxed font-light transition-all duration-1000",
              // responsive sizes
              "text-sm sm:text-lg md:text-xl",
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            )}
            style={{ transitionDelay: "200ms" }}
          >
            Turning creativity into spectacle. We craft unforgettable
            experiences that dominate screens, stages, and social feeds.
          </p>

          {/* CTA Buttons */}
          <div
            className={cn(
              "flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mb-10 sm:mb-20 transition-all duration-1000",
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            )}
            style={{ transitionDelay: "320ms" }}
          >
            {/* Primary CTA — Compact Magic Button */}
            <a
              href="#contact"
              className="
      group 
      w-full sm:w-auto 
      inline-flex items-center justify-center 

      /* compact on mobile */
      px-6 py-3 
      text-base 
      sm:px-10 sm:py-4 sm:text-lg

      font-semibold 
      rounded-full 
      text-white 
      overflow-hidden

      bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400
      
      shadow-[0_0_15px_rgba(236,72,153,0.25)]
      sm:hover:shadow-[0_0_25px_rgba(236,72,153,0.45)]
      transition-all duration-500 
      sm:hover:scale-105 active:scale-95
    "
            >
              <span className="relative z-10 flex items-center gap-2">
                 <Play
                size={16}
                className="transition-transform duration-300 sm:group-hover:scale-125"
              />
              <span>Watch Showreel</span>
                <Sparkles
                  size={16}
                  className="transition-transform duration-500 sm:group-hover:rotate-180"
                />
              </span>
              

              <div
                className="
        absolute inset-0 
        bg-gradient-to-r from-white/20 to-transparent
        opacity-0 sm:group-hover:opacity-100 
        transition-opacity duration-500
      "
              />
            </a>

            {/* Secondary CTA — Compact Glass Button */}
         
          </div>

          {/* Stats */}
          <div
            className={cn(
              "grid gap-6 mx-auto transition-all duration-1000",
              // responsive column counts
              "grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 max-w-4xl",
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            )}
            style={{ transitionDelay: "440ms" }}
          >
            {[
              {
                number: "10+",
                label: "Years of Excellence",
                gradient: "from-pink-500 to-purple-500",
              },
              {
                number: "500+",
                label: "Iconic Projects",
                gradient: "from-purple-500 to-cyan-400",
              },
              {
                number: "200+",
                label: "Global Clients",
                gradient: "from-cyan-400 to-pink-500",
              },
              {
                number: "50+",
                label: "Industry Awards",
                gradient: "from-pink-500 to-purple-500",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className="group text-center cursor-pointer hover-lift"
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <div
                  className={`text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2 sm:mb-3 group-hover:scale-105 transition-transform duration-300`}
                >
                  {stat.number}
                </div>
                <div className="text-xs sm:text-sm text-gray-400 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator - hide on very small screens */}
        <div className="absolute bottom-1  flex flex-col items-center gap-2 animate-bounce sm:flex ">
          <span className="text-xs text-gray-400 font-medium tracking-wider uppercase">
            Scroll to Explore
          </span>
          <ArrowDown size={18} className="text-pink-500" />
        </div>
      </section>
    </div>
  );
}
