export default function HeroSection() {
  return (
    <section className="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 relative overflow-hidden pt-16">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-15 animate-bounce"></div>
      </div>

      <div className="relative z-10 text-center text-white px-6 max-w-4xl">
        `
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 bg-clip-text text-transparent">
            BAGIKAN MOMEN SPESIAL
          </span>
          <br />
          <span className="text-white">DENGAN</span>
        </h1>
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-4">
            Video Undangan Digital
          </h2>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
            Saatnya beralih ke undangan digital yang memikat, hemat, dan ramah
            lingkungan
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <button className="px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-600 text-white font-bold text-lg rounded-full shadow-2xl hover:from-orange-600 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 animate-pulse">
            ORDER NOW
          </button>
          <div className="bg-red-600 text-white px-4 py-2 rounded-full font-bold text-sm">
            50% OFF
          </div>
        </div>
        <div className="text-sm text-gray-300">
          <span className="bg-yellow-500 text-black px-2 py-1 rounded font-bold mr-2">
            1 DAY
          </span>
          Services For You.
        </div>
      </div>
    </section>
  );
}
