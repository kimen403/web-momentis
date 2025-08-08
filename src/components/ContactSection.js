"use client";
import { useState } from "react";
import LoadingSpinner from "./LoadingSpinner";

export default function ContactSection() {
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitStatus(null);

    const formData = new FormData(e.target);
    const data = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      invitation_type: formData.get("invitation_type"),
      event_date: formData.get("event_date"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus("success");
        e.target.reset();
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {isLoading && <LoadingSpinner />}
      <section className="w-full py-20 bg-gradient-to-b from-gray-900 to-black text-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Cara Order Video
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Kami siap membantu anda membagikan momen bahagia ini dengan cara
              yang lebih mudah dan professional. Silahkan isikan data anda
              dibawah ini untuk proses pemesanan.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-900/50 to-indigo-900/50 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-purple-500/30">
            {submitStatus === "success" && (
              <div className="bg-green-600 text-white p-4 rounded-xl mb-6 text-center">
                ✅ Pesanan berhasil dikirim! Tim kami akan segera menghubungi
                Anda.
              </div>
            )}

            {submitStatus === "error" && (
              <div className="bg-red-600 text-white p-4 rounded-xl mb-6 text-center">
                ❌ Terjadi kesalahan. Silakan coba lagi atau hubungi WhatsApp
                kami.
              </div>
            )}

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 font-semibold text-yellow-400">
                    Nama Pemesan
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition-all duration-300"
                    placeholder="Masukkan nama lengkap"
                  />
                </div>
                <div>
                  <label className="block mb-2 font-semibold text-yellow-400">
                    No WA Pemesan *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    className="w-full bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition-all duration-300"
                    placeholder="08123456789"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 font-semibold text-yellow-400">
                    Jenis Undangan *
                  </label>
                  <select
                    name="invitation_type"
                    required
                    className="w-full bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-3 text-white focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition-all duration-300"
                  >
                    <option value="">Pilih jenis undangan</option>
                    <option value="wedding">Wedding Invitation</option>
                    <option value="engagement">Engagement Invitation</option>
                    <option value="birthday">Birthday Invitation</option>
                    <option value="aqiqah">Aqiqah Invitation</option>
                    <option value="other">Other Video Invitation</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-2 font-semibold text-yellow-400">
                    Tanggal Acara
                  </label>
                  <input
                    type="date"
                    name="event_date"
                    className="w-full bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-3 text-white focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition-all duration-300"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 font-semibold text-yellow-400">
                  Pesan Tambahan
                </label>
                <textarea
                  name="message"
                  rows="4"
                  className="w-full bg-gray-800/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition-all duration-300"
                  placeholder="Ceritakan detail acara atau permintaan khusus..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-pink-600 text-white font-bold py-4 rounded-xl shadow-2xl hover:from-orange-600 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 text-lg"
              >
                Pesan Sekarang
              </button>
            </form>
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-300 mb-6">Atau hubungi kami langsung:</p>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-full shadow-2xl hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-300"
            >
              <span>📱</span>
              Hubungi via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
