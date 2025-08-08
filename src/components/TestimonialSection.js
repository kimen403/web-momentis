export default function TestimonialSection() {
  return (
    <section className="w-full py-20 bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Testimoni
            </span>
            <br />
            <span className="text-white">Pelanggan Kami</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-purple-800 to-indigo-900 p-8 rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-300 border border-purple-500/30">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-4">
                <span className="text-xl">⭐</span>
              </div>
              <div>
                <h4 className="font-bold text-yellow-400">Rina</h4>
                <p className="text-gray-300 text-sm">Jakarta</p>
              </div>
            </div>
            <p className="italic text-gray-200 text-lg leading-relaxed">
              &quot;Undangannya keren dan prosesnya cepat! Tim sangat responsif
              dan hasilnya melampaui ekspektasi.&quot;
            </p>
            <div className="flex mt-4">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-xl">
                  ★
                </span>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-800 to-blue-900 p-8 rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-300 border border-blue-500/30">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center mr-4">
                <span className="text-xl">⭐</span>
              </div>
              <div>
                <h4 className="font-bold text-yellow-400">Dedi</h4>
                <p className="text-gray-300 text-sm">Bandung</p>
              </div>
            </div>
            <p className="italic text-gray-200 text-lg leading-relaxed">
              &quot;Desainnya elegan, sangat puas dengan hasilnya. Video
              undangannya benar-benar memukau tamu!&quot;
            </p>
            <div className="flex mt-4">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-xl">
                  ★
                </span>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-pink-800 to-rose-900 p-8 rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-300 border border-pink-500/30">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-red-500 rounded-full flex items-center justify-center mr-4">
                <span className="text-xl">⭐</span>
              </div>
              <div>
                <h4 className="font-bold text-yellow-400">Sari</h4>
                <p className="text-gray-300 text-sm">Surabaya</p>
              </div>
            </div>
            <p className="italic text-gray-200 text-lg leading-relaxed">
              &quot;Mudah diakses dan responsif, recommended! Pelayanan customer
              service juga sangat baik.&quot;
            </p>
            <div className="flex mt-4">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-xl">
                  ★
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
