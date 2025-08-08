export default function FaqSection() {
  return (
    <section className="w-full py-20 bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Hal Yang Sering
            </span>
            <br />
            <span className="text-white">Ditanyakan?</span>
          </h2>
          <p className="text-xl text-gray-300">
            Temukan jawaban untuk pertanyaan yang paling sering diajukan
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-purple-900/50 to-indigo-900/50 backdrop-blur-sm p-6 rounded-2xl border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300">
            <h3 className="text-xl font-bold text-yellow-400 mb-3 flex items-center">
              <span className="bg-yellow-400 text-black rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3">
                ?
              </span>
              Apa yang dimaksud dengan undangan digital?
            </h3>
            <p className="text-gray-200 leading-relaxed pl-9">
              Undangan digital adalah undangan dalam format video yang dapat
              dibagikan melalui WhatsApp, media sosial, atau platform digital
              lainnya. Lebih praktis, hemat biaya, dan ramah lingkungan.
            </p>
          </div>

          <div className="bg-gradient-to-br from-indigo-900/50 to-blue-900/50 backdrop-blur-sm p-6 rounded-2xl border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300">
            <h3 className="text-xl font-bold text-yellow-400 mb-3 flex items-center">
              <span className="bg-yellow-400 text-black rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3">
                ?
              </span>
              Apa jenis undangan digital yang ditawarkan?
            </h3>
            <p className="text-gray-200 leading-relaxed pl-9">
              Kami menyediakan berbagai jenis undangan: Wedding Invitation,
              Engagement, Birthday, Aqiqah, dan Other Video Invitation dengan
              berbagai tema menarik seperti Islamic, Elegant, dan Popup Book.
            </p>
          </div>

          <div className="bg-gradient-to-br from-pink-900/50 to-rose-900/50 backdrop-blur-sm p-6 rounded-2xl border border-pink-500/30 hover:border-pink-400/50 transition-all duration-300">
            <h3 className="text-xl font-bold text-yellow-400 mb-3 flex items-center">
              <span className="bg-yellow-400 text-black rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3">
                ?
              </span>
              Bagaimana cara memesan undangan digital?
            </h3>
            <p className="text-gray-200 leading-relaxed pl-9">
              Anda dapat memesan melalui form pemesanan di website kami atau
              langsung menghubungi WhatsApp kami. Tim akan membantu proses
              konsultasi hingga selesai.
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-900/50 to-teal-900/50 backdrop-blur-sm p-6 rounded-2xl border border-green-500/30 hover:border-green-400/50 transition-all duration-300">
            <h3 className="text-xl font-bold text-yellow-400 mb-3 flex items-center">
              <span className="bg-yellow-400 text-black rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3">
                ?
              </span>
              Berapa lama waktu produksi undangan digital?
            </h3>
            <p className="text-gray-200 leading-relaxed pl-9">
              Waktu produksi rata-rata 2-4 hari kerja untuk paket Basic, dan 3-5
              hari kerja untuk paket Premium. Untuk pesanan urgent, kami
              menyediakan layanan ekspres dengan biaya tambahan.
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-900/50 to-red-900/50 backdrop-blur-sm p-6 rounded-2xl border border-orange-500/30 hover:border-orange-400/50 transition-all duration-300">
            <h3 className="text-xl font-bold text-yellow-400 mb-3 flex items-center">
              <span className="bg-yellow-400 text-black rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3">
                ?
              </span>
              Apakah bisa disesuaikan dengan tema pernikahan saya?
            </h3>
            <p className="text-gray-200 leading-relaxed pl-9">
              Tentu saja! Kami menerima customization sesuai tema, warna, dan
              konsep acara Anda. Tim desainer kami akan membantu mewujudkan visi
              undangan impian Anda.
            </p>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-300 mb-6">Masih ada pertanyaan lain?</p>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-full shadow-2xl hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-300"
          >
            <span>💬</span>
            Hubungi Customer Service
          </a>
        </div>
      </div>
    </section>
  );
}
