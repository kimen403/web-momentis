"use client";

import { useState, useEffect } from "react";

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      // Show banner after a short delay
      setTimeout(() => setShowBanner(true), 2000);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setShowBanner(false);
  };

  const declineCookies = () => {
    localStorage.setItem("cookieConsent", "declined");
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur-md border-t border-gray-700 p-6 z-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-start space-x-3">
              <div className="text-2xl">🍪</div>
              <div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  Cookie & Privacy Policy
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Kami menggunakan cookies untuk meningkatkan pengalaman
                  browsing Anda, menganalisis traffic website, dan memahami dari
                  mana asal pengunjung kami. Dengan mengklik &quot;Terima&quot;,
                  Anda menyetujui penggunaan cookies sesuai dengan{" "}
                  <a
                    href="#"
                    className="text-yellow-400 hover:text-yellow-300 underline"
                  >
                    Privacy Policy
                  </a>{" "}
                  kami.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 min-w-fit">
            <button
              onClick={declineCookies}
              className="px-6 py-2 text-gray-300 hover:text-white border border-gray-600 hover:border-gray-500 rounded-lg transition-colors"
            >
              Tolak
            </button>
            <button
              onClick={acceptCookies}
              className="px-6 py-2 bg-gradient-to-r from-orange-500 to-pink-600 text-white rounded-lg hover:from-orange-600 hover:to-pink-700 transition-all duration-300 font-medium"
            >
              Terima Semua
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
