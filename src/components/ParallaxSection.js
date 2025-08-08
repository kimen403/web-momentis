"use client";

import { useState, useEffect } from "react";

export default function ParallaxSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with parallax effect */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900"
        style={{
          transform: `translateY(${scrollY * -0.5}px)`,
        }}
      >
        {/* Animated background particles */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full opacity-30 animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Dark overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content - Fixed in center without parallax */}
      <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
            Wujudkan Impian
          </span>
        </h2>
        <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed text-gray-100 mb-8">
          Setiap undangan menceritakan kisah. Biarkan kami membantu Anda
          bercerita dengan elegan dan kreatif.
        </p>

        {/* CTA Button */}
        <div className="mt-8">
          <a
            href="#contact"
            className="inline-flex items-center bg-gradient-to-r from-orange-500 to-pink-600 text-white px-8 py-4 rounded-full font-semibold hover:from-orange-600 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            <span>Mulai Bercerita</span>
            <svg
              className="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </a>
        </div>
      </div>

      {/* Floating decorative elements with subtle parallax */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-20 left-20 w-32 h-32 bg-white/5 rounded-full blur-3xl"
          style={{
            transform: `translateY(${scrollY * -0.3}px)`,
          }}
        />
        <div
          className="absolute top-40 right-32 w-48 h-48 bg-blue-400/5 rounded-full blur-3xl"
          style={{
            transform: `translateY(${scrollY * -0.2}px)`,
          }}
        />
        <div
          className="absolute bottom-32 left-40 w-24 h-24 bg-purple-400/5 rounded-full blur-3xl"
          style={{
            transform: `translateY(${scrollY * -0.4}px)`,
          }}
        />
        <div
          className="absolute bottom-20 right-20 w-36 h-36 bg-pink-400/5 rounded-full blur-3xl"
          style={{
            transform: `translateY(${scrollY * -0.1}px)`,
          }}
        />
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center text-white/60 animate-bounce">
          <span className="text-sm mb-2">Scroll to Explore</span>
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
