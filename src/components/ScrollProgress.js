"use client";

import { useState, useEffect } from "react";

export default function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(parseFloat(scroll) * 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-1 bg-gray-800/50 backdrop-blur-sm z-50">
      <div
        className="h-full bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-600 transition-all duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Optional: Progress percentage indicator */}
      {scrollProgress > 5 && (
        <div className="absolute top-2 right-4 bg-black/80 backdrop-blur-md text-white text-xs px-2 py-1 rounded-full border border-gray-700/50">
          {Math.round(scrollProgress)}%
        </div>
      )}
    </div>
  );
}
