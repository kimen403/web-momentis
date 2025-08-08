"use client";

import { useState, useEffect } from "react";

export default function AnimatedStats() {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    clients: 0,
    projects: 0,
    years: 0,
    rating: 0,
  });

  const stats = [
    {
      id: "clients",
      label: "Happy Clients",
      value: 2500,
      suffix: "+",
      color: "from-yellow-400 to-orange-500",
    },
    {
      id: "projects",
      label: "Projects Completed",
      value: 3800,
      suffix: "+",
      color: "from-pink-500 to-red-500",
    },
    {
      id: "years",
      label: "Years Experience",
      value: 8,
      suffix: "+",
      color: "from-blue-500 to-purple-500",
    },
    {
      id: "rating",
      label: "Client Rating",
      value: 4.9,
      suffix: "/5",
      color: "from-green-500 to-teal-500",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById("stats-section");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const statsData = [
        { id: "clients", value: 2500 },
        { id: "projects", value: 3800 },
        { id: "years", value: 8 },
        { id: "rating", value: 4.9 },
      ];

      statsData.forEach((stat) => {
        let startValue = 0;
        const increment = stat.value / 100;
        const timer = setInterval(() => {
          startValue += increment;
          if (startValue >= stat.value) {
            startValue = stat.value;
            clearInterval(timer);
          }
          setCounts((prev) => ({ ...prev, [stat.id]: startValue }));
        }, 20);
      });
    }
  }, [isVisible]);

  return (
    <section
      id="stats-section"
      className="py-20 bg-gradient-to-r from-gray-900 via-black to-gray-900"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Our Achievements
            </span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Numbers that speak for our commitment to excellence and customer
            satisfaction
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className="text-center group transform hover:scale-105 transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300">
                <div
                  className={`text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                >
                  {stat.id === "rating"
                    ? counts[stat.id].toFixed(1)
                    : Math.floor(counts[stat.id]).toLocaleString()}
                  {stat.suffix}
                </div>
                <div className="text-gray-300 font-medium text-sm md:text-base">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-yellow-400/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-orange-500/5 rounded-full blur-3xl"></div>
        </div>
      </div>
    </section>
  );
}
