export default function Footer() {
  return (
    <footer className="w-full bg-black text-white py-12 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-4">
              Momentis
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Solusi undangan digital terpercaya untuk momen spesial Anda.
              Memikat, hemat, dan ramah lingkungan.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-yellow-400 mb-4">Layanan</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-yellow-400 transition-colors">
                  Wedding Invitation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-400 transition-colors">
                  Engagement Invitation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-400 transition-colors">
                  Birthday Invitation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-400 transition-colors">
                  Aqiqah Invitation
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-yellow-400 mb-4">Bantuan</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-yellow-400 transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-400 transition-colors">
                  Cara Pemesanan
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-400 transition-colors">
                  Syarat & Ketentuan
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-400 transition-colors">
                  Kebijakan Privasi
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-yellow-400 mb-4">Kontak</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center">
                <span className="mr-3">📱</span>
                <span>+62 812-3456-7890</span>
              </div>
              <div className="flex items-center">
                <span className="mr-3">📧</span>
                <span>info@momentis.id</span>
              </div>
              <div className="flex items-center">
                <span className="mr-3">📍</span>
                <span>Jakarta, Indonesia</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Momentis. All rights reserved.
            </p>

            <div className="flex space-x-4 mt-4 md:mt-0">
              <a
                href="#"
                className="text-gray-400 hover:text-yellow-400 transition-colors"
              >
                <span className="text-xl">📘</span>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-yellow-400 transition-colors"
              >
                <span className="text-xl">📷</span>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-yellow-400 transition-colors"
              >
                <span className="text-xl">🐦</span>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-yellow-400 transition-colors"
              >
                <span className="text-xl">🎥</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
