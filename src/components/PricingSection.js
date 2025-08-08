export default function PricingSection() {
  return (
    <section className="w-full py-20 bg-gradient-to-b from-gray-800 to-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Paket Harga
            </span>
            <br />
            <span className="text-white">Terjangkau</span>
          </h2>
          <p className="text-xl text-gray-300">
            Pilih paket yang sesuai dengan kebutuhan acara Anda
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-purple-800 to-indigo-900 p-8 rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-300 border border-purple-500/30">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-white mb-2">Basic</h3>
              <div className="flex items-center justify-center mb-4">
                <span className="text-4xl font-bold text-yellow-400">
                  Rp 150.000
                </span>
                <span className="text-gray-300 ml-2">/video</span>
              </div>
            </div>

            <ul className="space-y-3 mb-8">
              <li className="flex items-center">
                <span className="text-green-400 mr-3">✓</span>
                <span className="text-gray-200">1 Desain Video Undangan</span>
              </li>
              <li className="flex items-center">
                <span className="text-green-400 mr-3">✓</span>
                <span className="text-gray-200">RSVP Online</span>
              </li>
              <li className="flex items-center">
                <span className="text-green-400 mr-3">✓</span>
                <span className="text-gray-200">Galeri Foto</span>
              </li>
              <li className="flex items-center">
                <span className="text-green-400 mr-3">✓</span>
                <span className="text-gray-200">Revisi 2x</span>
              </li>
              <li className="flex items-center">
                <span className="text-green-400 mr-3">✓</span>
                <span className="text-gray-200">Durasi 1-2 menit</span>
              </li>
            </ul>

            <button className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-4 rounded-xl shadow-lg hover:from-purple-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300">
              Pilih Basic
            </button>
          </div>

          <div className="relative bg-gradient-to-br from-orange-600 to-pink-700 p-8 rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-300 border-2 border-yellow-400">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-yellow-400 text-black px-4 py-2 rounded-full font-bold text-sm">
                TERPOPULER
              </span>
            </div>

            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-white mb-2">Premium</h3>
              <div className="flex items-center justify-center mb-4">
                <span className="text-gray-300 line-through mr-2">
                  Rp 600.000
                </span>
                <span className="text-4xl font-bold text-yellow-400">
                  Rp 300.000
                </span>
                <span className="text-gray-200 ml-2">/video</span>
              </div>
              <div className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold inline-block">
                50% OFF
              </div>
            </div>

            <ul className="space-y-3 mb-8">
              <li className="flex items-center">
                <span className="text-green-400 mr-3">✓</span>
                <span className="text-gray-100">3 Desain Video Undangan</span>
              </li>
              <li className="flex items-center">
                <span className="text-green-400 mr-3">✓</span>
                <span className="text-gray-100">RSVP Online & Guestbook</span>
              </li>
              <li className="flex items-center">
                <span className="text-green-400 mr-3">✓</span>
                <span className="text-gray-100">Galeri Foto & Video</span>
              </li>
              <li className="flex items-center">
                <span className="text-green-400 mr-3">✓</span>
                <span className="text-gray-100">Custom Domain</span>
              </li>
              <li className="flex items-center">
                <span className="text-green-400 mr-3">✓</span>
                <span className="text-gray-100">Revisi Unlimited</span>
              </li>
              <li className="flex items-center">
                <span className="text-green-400 mr-3">✓</span>
                <span className="text-gray-100">Durasi 2-3 menit</span>
              </li>
              <li className="flex items-center">
                <span className="text-green-400 mr-3">✓</span>
                <span className="text-gray-100">Background Music Premium</span>
              </li>
            </ul>

            <button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold py-4 rounded-xl shadow-lg hover:from-yellow-600 hover:to-orange-600 transform hover:scale-105 transition-all duration-300">
              Pilih Premium
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
