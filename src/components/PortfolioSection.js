import Image from "next/image";

export default function PortfolioSection() {
  return (
    <section className="w-full py-20 bg-gradient-to-b from-gray-800 to-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Pilihlah Tema Video
            </span>
            <br />
            <span className="text-white">Sesuai Undangan Impianmu</span>
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            "3D WEDDING INVITATION",
            "ENGAGEMENT INVITATION",
            "OTHER VIDEO INVITATION",
            "AQIQAH INVITATION",
            "BIRTHDAY INVITATION",
          ].map((category) => (
            <button
              key={category}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full text-sm font-bold hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              {category}
            </button>
          ))}
        </div>

        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-yellow-400 mb-8">
            Katalog Video
          </h3>
          <h4 className="text-2xl font-bold mb-8">3D Wedding Invitation</h4>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="group bg-gradient-to-br from-purple-800 to-indigo-900 p-6 rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-300 border border-purple-500/30">
            <div className="relative overflow-hidden rounded-2xl mb-4">
              <Image
                src="/portfolio1.jpg"
                alt="Islamic Wedding Video"
                width={300}
                height={200}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="bg-yellow-500 text-black px-6 py-2 rounded-full font-bold">
                  Play Video
                </button>
              </div>
            </div>
            <h3 className="text-xl font-bold text-center text-yellow-400">
              Islamic
            </h3>
          </div>

          <div className="group bg-gradient-to-br from-indigo-800 to-blue-900 p-6 rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-300 border border-blue-500/30">
            <div className="relative overflow-hidden rounded-2xl mb-4">
              <Image
                src="/portfolio2.jpg"
                alt="Elegant Wedding Video"
                width={300}
                height={200}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="bg-yellow-500 text-black px-6 py-2 rounded-full font-bold">
                  Play Video
                </button>
              </div>
            </div>
            <h3 className="text-xl font-bold text-center text-yellow-400">
              Elegant
            </h3>
          </div>

          <div className="group bg-gradient-to-br from-pink-800 to-rose-900 p-6 rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-300 border border-pink-500/30">
            <div className="relative overflow-hidden rounded-2xl mb-4">
              <Image
                src="/portfolio3.jpg"
                alt="Popup Book Wedding Video"
                width={300}
                height={200}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="bg-yellow-500 text-black px-6 py-2 rounded-full font-bold">
                  Play Video
                </button>
              </div>
            </div>
            <h3 className="text-xl font-bold text-center text-yellow-400">
              Popup Book
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
