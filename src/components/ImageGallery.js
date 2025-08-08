"use client";

import { useState } from "react";

export default function ImageGallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentCategory, setCurrentCategory] = useState("all");

  const portfolioItems = [
    {
      id: 1,
      title: "Elegant Wedding Invitation",
      category: "wedding",
      image: "/api/placeholder/400/300",
      description: "Modern dan elegan untuk pernikahan mewah",
    },
    {
      id: 2,
      title: "Islamic Wedding Theme",
      category: "wedding",
      image: "/api/placeholder/400/300",
      description: "Design Islami yang syar'i dan indah",
    },
    {
      id: 3,
      title: "Birthday Party Invitation",
      category: "birthday",
      image: "/api/placeholder/400/300",
      description: "Colorful dan fun untuk pesta ulang tahun",
    },
    {
      id: 4,
      title: "Engagement Invitation",
      category: "engagement",
      image: "/api/placeholder/400/300",
      description: "Romantic theme untuk acara lamaran",
    },
    {
      id: 5,
      title: "Corporate Event",
      category: "corporate",
      image: "/api/placeholder/400/300",
      description: "Professional untuk acara perusahaan",
    },
    {
      id: 6,
      title: "Baby Shower Invitation",
      category: "other",
      image: "/api/placeholder/400/300",
      description: "Cute dan adorable untuk baby shower",
    },
  ];

  const categories = [
    { id: "all", name: "Semua", icon: "🎨" },
    { id: "wedding", name: "Wedding", icon: "💒" },
    { id: "birthday", name: "Birthday", icon: "🎂" },
    { id: "engagement", name: "Engagement", icon: "💍" },
    { id: "corporate", name: "Corporate", icon: "🏢" },
    { id: "other", name: "Lainnya", icon: "🎊" },
  ];

  const filteredItems =
    currentCategory === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === currentCategory);

  const openLightbox = (item) => {
    setSelectedImage(item);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = "unset";
  };

  return (
    <section className="w-full py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Portfolio Gallery
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Koleksi undangan digital terbaik yang telah kami buat untuk berbagai
            acara spesial
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setCurrentCategory(category.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 ${
                currentCategory === category.id
                  ? "bg-gradient-to-r from-orange-500 to-pink-600 text-white shadow-lg scale-105"
                  : "bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 hover:text-white"
              }`}
            >
              <span className="text-lg">{category.icon}</span>
              <span className="font-medium">{category.name}</span>
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group cursor-pointer"
              onClick={() => openLightbox(item)}
            >
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700/50 hover:border-orange-500/50 transition-all duration-300">
                <div className="aspect-[4/3] bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <div className="text-4xl mb-2">🎨</div>
                    <div className="text-sm">Portfolio Image</div>
                  </div>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center text-white p-6">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-200 text-sm mb-4">
                      {item.description}
                    </p>
                    <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                      Click to view
                    </div>
                  </div>
                </div>

                {/* Zoom Icon */}
                <div className="absolute top-4 right-4 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                    />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl w-full max-h-[90vh] bg-gray-900 rounded-2xl overflow-hidden">
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              {/* Image */}
              <div className="aspect-[4/3] bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <div className="text-6xl mb-4">🎨</div>
                  <div className="text-lg">{selectedImage.title}</div>
                </div>
              </div>

              {/* Info */}
              <div className="p-6 bg-gradient-to-r from-gray-800 to-gray-900">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {selectedImage.title}
                </h3>
                <p className="text-gray-300 mb-4">
                  {selectedImage.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="bg-gradient-to-r from-orange-500 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                    {
                      categories.find(
                        (cat) => cat.id === selectedImage.category
                      )?.name
                    }
                  </span>
                  <a
                    href="https://wa.me/6281234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-full transition-colors"
                  >
                    Pesan Sekarang
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-lg">
              Tidak ada portfolio untuk kategori ini
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
