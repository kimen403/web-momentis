"use client";

import { useState } from "react";

export default function InteractiveFaqSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const faqs = [
    {
      question: "Apa yang dimaksud dengan undangan digital?",
      answer:
        "Undangan digital adalah undangan dalam format video yang dapat dibagikan melalui WhatsApp, media sosial, atau platform digital lainnya. Lebih praktis, hemat biaya, dan ramah lingkungan.",
    },
    {
      question: "Apa jenis undangan digital yang ditawarkan?",
      answer:
        "Kami menyediakan berbagai jenis undangan: Wedding Invitation, Engagement, Birthday, Aqiqah, dan Other Video Invitation dengan berbagai tema menarik seperti Islamic, Elegant, dan Popup Book.",
    },
    {
      question: "Bagaimana cara memesan undangan digital?",
      answer:
        "Anda dapat memesan melalui form pemesanan di website kami atau langsung menghubungi WhatsApp kami. Tim akan membantu proses konsultasi hingga selesai.",
    },
    {
      question: "Berapa lama waktu produksi undangan digital?",
      answer:
        "Waktu produksi rata-rata 2-4 hari kerja untuk paket Basic, dan 3-5 hari kerja untuk paket Premium. Untuk pesanan urgent, kami menyediakan layanan ekspres dengan biaya tambahan.",
    },
    {
      question: "Apakah bisa disesuaikan dengan tema pernikahan saya?",
      answer:
        "Tentu saja! Kami menerima customization sesuai tema, warna, dan konsep acara Anda. Tim desainer kami akan membantu mewujudkan visi undangan impian Anda.",
    },
    {
      question: "Berapa biaya untuk membuat undangan digital?",
      answer:
        "Harga mulai dari Rp 50.000 untuk paket Basic hingga Rp 200.000 untuk paket Premium dengan fitur lengkap. Harga final tergantung kompleksitas design dan fitur yang dipilih.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    <section className="w-full py-20 bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              FAQ Interactive
            </span>
            <br />
            <span className="text-white">Pertanyaan Umum</span>
          </h2>
          <p className="text-xl text-gray-300">
            Klik pertanyaan di bawah untuk melihat jawabannya
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 backdrop-blur-sm rounded-2xl border border-purple-500/20 overflow-hidden transition-all duration-300 hover:border-purple-400/40"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors duration-300"
              >
                <div className="flex items-center">
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4">
                    {index + 1}
                  </span>
                  <h3 className="text-lg font-semibold text-white">
                    {faq.question}
                  </h3>
                </div>
                <div
                  className={`transform transition-transform duration-300 ${
                    activeIndex === index ? "rotate-180" : ""
                  }`}
                >
                  <svg
                    className="w-6 h-6 text-yellow-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </button>

              <div
                className={`transition-all duration-300 overflow-hidden ${
                  activeIndex === index
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-6 pl-18">
                  <p className="text-gray-200 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-gray-300 mb-6">
            Masih ada pertanyaan lain? Jangan ragu untuk menghubungi kami!
          </p>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-3 rounded-full font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.251" />
            </svg>
            Chat WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
