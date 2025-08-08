"use client";

export default function ScrollToTop() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 w-12 h-12 bg-gradient-to-r from-orange-500 to-pink-600 text-white rounded-full shadow-2xl hover:from-orange-600 hover:to-pink-700 transform hover:scale-110 transition-all duration-300 z-40"
    >
      ↑
    </button>
  );
}
