export default function FeaturesSection() {
  return (
    <section className="w-full py-20 bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              3 Alasan Kenapa Anda Butuh
            </span>
            <br />
            <span className="text-white">Layanan Video Kami?</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-purple-800 to-indigo-900 p-8 rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-300 border border-purple-500/30">
            <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mb-6 mx-auto">
              <span className="text-2xl">✨</span>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-center text-yellow-400">
              Memikat & Efektif
            </h3>
            <p className="text-gray-300 text-center leading-relaxed">
              Penggunanaan undangan digital lebih memikat karena menggunakan
              animasi serta visualisasi kreatif yang memukau.
            </p>
          </div>

          <div className="bg-gradient-to-br from-indigo-800 to-blue-900 p-8 rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-300 border border-blue-500/30">
            <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mb-6 mx-auto">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-center text-yellow-400">
              Hemat & Cepat
            </h3>
            <p className="text-gray-300 text-center leading-relaxed">
              Anda bisa menghemat waktu, biaya dan tenaga dalam pembuatan serta
              distribusi undangan Anda.
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-800 to-teal-900 p-8 rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-300 border border-green-500/30">
            <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center mb-6 mx-auto">
              <span className="text-2xl">🌱</span>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-center text-yellow-400">
              Ramah Lingkungan
            </h3>
            <p className="text-gray-300 text-center leading-relaxed">
              Dengan meminimalisir penggunaan kertas, anda bisa ikut serta dalam
              upaya melestarikan lingkungan
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
