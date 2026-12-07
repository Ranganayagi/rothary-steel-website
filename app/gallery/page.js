"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function Gallery() {
  const [scrolled, setScrolled] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 80);
  };

  const disableRightClick = (e) => {
    e.preventDefault();
  };

  window.addEventListener("scroll", handleScroll);
  document.addEventListener("contextmenu", disableRightClick);

  handleScroll();

  return () => {
    window.removeEventListener("scroll", handleScroll);
    document.removeEventListener("contextmenu", disableRightClick);
  };
}, []);

  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
  "All",
  "Main Gate",
  "Safety Grill & Door",
  "Awning",
  "Railings",
  "Cage",
  "Custom Fabrication",
  "Structural Work",
  "Company",
  ];

const photos = [
  ...Array.from({ length: 25 }, (_, i) => ({
    src: `/a${i + 1}.jpg`,
    category: "Awning",
  })),

  ...Array.from({ length: 26 }, (_, i) => ({
    src: `/g${i + 1}.jpg`,
    category: "Main Gate",
  })),

  ...Array.from({ length: 25 }, (_, i) => ({
    src: `/sg${i + 1}.jpg`,
    category: "Safety Grill & Door",
  })),

  ...Array.from({ length: 6 }, (_, i) => ({
    src: `/w${i + 1}.jpg`,
    category: "Custom Fabrication",
  })),

  ...Array.from({ length: 1 }, (_, i) => ({
    src: `/r${i + 1}.jpg`,
    category: "Railings",
  })),

  ...Array.from({ length: 8 }, (_, i) => ({
    src: `/sw${i + 1}.jpg`,
    category: "Structural Work",
  })),

  ...Array.from({ length: 4 }, (_, i) => ({
    src: `/c${i + 1}.jpg`,
    category: "Cage",
  })),

  ...Array.from({ length: 7 }, (_, i) => ({
    src: `/sc${i + 1}.jpg`,
    category: "Company",
  })),
];

const filteredPhotos =
  activeCategory === "All"
    ? photos
    : photos.filter((photo) => photo.category === activeCategory);

  return (
    <main className="min-h-screen bg-gray-50 text-[#06142b]">
      {/* NAVBAR */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#06142b]/95 backdrop-blur-md shadow-xl border-b border-[#d4af37]/30"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 md:px-5 py-2 flex flex-row items-center justify-between gap-3">
          {/* LOGO + TITLE */}
          <div className="flex items-center justify-start gap-2 lg:gap-3 min-w-fit">
            <img
              src="/logo.png"
              alt="Rothary Steel Tech Engineering Logo"
              className="h-12 sm:h-14 lg:h-16 w-auto object-contain"
            />

            <div className="text-left">
              <h1 className="text-[#f8e08b] text-sm sm:text-lg lg:text-xl font-black tracking-wide leading-tight">
                <span className="block whitespace-nowrap">
                  ROTHARY STEEL TECH
                </span>
                <span className="block">ENGINEERING</span>
              </h1>

              <p className="text-white/90 text-[10px] sm:text-xs italic tracking-wide mt-1 whitespace-nowrap">
                Precision in Every Structure
              </p>
            </div>
          </div>

          {/* NAVIGATION */}
          <nav className="hidden md:flex items-center justify-center gap-2 lg:gap-4 whitespace-nowrap">
            {[
              ["home", "HOME"],
              ["about", "ABOUT"],
              ["services", "SERVICES"],
              ["testimonials", "TESTIMONIALS"],
              ["gallery", "GALLERY"],
            ].map(([id, label]) => (
              <a
                key={id}
                href={
                    id === "gallery"
                        ? "/gallery"
                        : id === "home"
                        ? "/#home"
                        : `/#${id}`
                }
                className={`px-2 lg:px-3 py-2 rounded-full text-xs lg:text-sm font-bold tracking-wide transition-all duration-300 ${
                  id === "gallery"
                    ? "bg-[#d4af37] text-black"
                    : "text-[#f5d76e] hover:bg-white/10 hover:text-white"
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* GET QUOTE */}
          <a
            href="/#contact"
            className="hidden md:block text-center bg-[#d4af37] hover:bg-[#f3d36b] text-black px-5 py-3 text-sm font-black rounded-full transition shadow-lg"
          >
            GET QUOTE
          </a>
        </div>

        {/* MOBILE MENU */}
        <div className="md:hidden px-3 pb-3">
          <nav className="flex justify-center items-center gap-2 whitespace-nowrap">
            {[
              ["home", "HOME"],
              ["about", "ABOUT"],
              ["services", "SERVICES"],
              ["testimonials", "TESTIMONIALS"],
              ["gallery", "GALLERY"],
            ].map(([id, label]) => (
              <a
                key={id}
                href={
                    id === "gallery"
                        ? "/gallery"
                        : id === "home"
                        ? "/#home"
                        : `/#${id}`
                }
                className={`px-2 py-1.5 rounded-full text-[9px] font-bold tracking-wide transition-all duration-300 ${
                  id === "gallery"
                    ? "bg-[#d4af37] text-black"
                    : "text-[#f5d76e] hover:bg-white/10 hover:text-white"
                }`}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* PAGE TITLE */}
      <section
        className="relative min-h-[70vh] flex items-center justify-center text-white text-center px-5 bg-cover bg-center"
        style={{ backgroundImage: "url('/image1.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 pt-32 max-w-4xl mx-auto">
          <p className="text-[#d4af37] font-black tracking-[0.3em] mb-4 text-sm">
            OUR PROJECT SHOWCASE
          </p>

          <h1 className="text-4xl md:text-6xl font-black">
            OUR PORTFOLIO
          </h1>

          <p className="mt-5 text-lg md:text-xl text-gray-200 leading-relaxed">
            Explore our completed projects, fabrication process, workshop activities and site installations.
          </p>

          <p className="mt-4 text-[#f5d76e] font-semibold">
            Free Site Visit • Free Quotation • Custom Design Available
          </p>
        </div>
      </section>

      {/* GALLERY */}
<section className="max-w-7xl mx-auto px-5 py-16">

  {/* CATEGORY BUTTONS */}
  <div className="flex flex-wrap justify-center gap-3 mb-10">
    {categories.map((category) => (
      <button
        key={category}
        type="button"
        onClick={() => setActiveCategory(category)}
        className={`px-5 py-2 rounded-full font-bold text-sm transition ${
          activeCategory === category
            ? "bg-[#d4af37] text-black"
            : "bg-[#06142b] text-[#f5d76e] hover:bg-[#d4af37] hover:text-black"
        }`}
      >
        {category}
      </button>
    ))}
  </div>

  {/* IMAGES */}
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {filteredPhotos.map((photo, index) => (
      <button
        key={index}
        type="button"
        onClick={() => setSelectedPhoto(photo.src)}
        className="bg-white rounded-3xl overflow-hidden shadow-lg text-left hover:shadow-2xl transition"
      >
        <div className="relative w-full h-80 overflow-hidden">
          <Image
            src={photo.src}
            alt={`${photo.category} Project`}
            fill
            sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
            className="object-cover hover:scale-110 transition duration-700 select-none"
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
          />
        </div>
      </button>
    ))}
  </div>
</section>

      {/* FOOTER */}
    <footer className="bg-[#06142b] text-white px-5 border-t-4 border-[#d4af37]">
    <div className="max-w-7xl mx-auto py-10 grid md:grid-cols-[1.6fr_1fr_1fr_1.2fr] gap-14 text-center md:text-left">
    
        {/* COMPANY */}
    <div>
      <img
        src="/logo.png"
        alt="Rothary Steel Tech Engineering Logo"
        className="h-20 w-auto mx-auto md:mx-0 md:-ml-4 mb-4 object-contain"
      />

      <div className="mt-2 md:-ml-4">
      <h3 className="font-black text-lg">
        ROTHARY STEEL TECH ENGINEERING
      </h3>

        <p className="text-xs text-gray-400 font-medium">
    (KT0609406-H)
  </p>
  </div>

      <p className="italic text-[#f5d76e] mt-1 md:-ml-4">
        Precision in Every Structure
      </p>

      <p className="text-sm text-gray-300 mt-3 md:-ml-4">
  Steel Fabrication, Welding & Structural Works
</p>

<p className="text-sm text-gray-300 mt-2 md:-ml-4">
  Main Gates • Safety Grills • Awning • Stair Railings • Stainless Steel Works
</p>
</div>

    {/* QUICK LINKS */}
    <div className="md:ml-16">
      <h4 className="text-[#f5d76e] font-black">
  QUICK LINKS
</h4>

<div className="w-12 h-1 bg-[#d4af37] mb-4 mt-2 mx-auto md:mx-0"></div>

      <div className="space-y-2 text-sm">
        <a href="/#home" className="block hover:text-[#f5d76e] transition">
          Home
        </a>
        <a href="/#about" className="block hover:text-[#f5d76e] transition">
          About Us
        </a>
        <a href="/#services" className="block hover:text-[#f5d76e] transition">
          Services
        </a>
        <a href="/#testimonials" className="block hover:text-[#f5d76e] transition">
          Testimonials
        </a>
        <a href="/gallery" className="block hover:text-[#f5d76e] transition">
          Gallery
        </a>
        <a href="/#contact" className="block hover:text-[#f5d76e] transition">
          Get Quote
        </a>
      </div>
    </div>

    {/* BUSINESS INFO */}
    <div>
      <h4 className="text-[#f5d76e] font-black">
  BUSINESS INFO
</h4>

<div className="w-12 h-1 bg-[#d4af37] mb-4 mt-2 mx-auto md:mx-0"></div>

      <div className="space-y-3 text-sm text-gray-300">
        <p>
  <span className="font-bold text-white">Business Hours:</span>
  <br />
  Monday - Saturday
  <br />
  8:30 AM - 6:00 PM
</p>

<p>
  <span className="font-bold text-white">WhatsApp Enquiries:</span>
  <br />
  Anytime
</p>

        <p>
          <span className="font-bold text-white">Service Coverage:</span>
          <br />
          Teluk Intan, Perak & Across Malaysia
        </p>

        <p>
          <span className="font-bold text-white">Services:</span>
          <br />
          Free Site Visit • Free Quotation • Custom Design Available
        </p>
      </div>
    </div>

    {/* CONTACT SHORTCUTS */}
    <div>
      <h4 className="text-[#f5d76e] font-black">
  CONTACT US
</h4>

<div className="w-12 h-1 bg-[#d4af37] mb-4 mt-2 mx-auto md:mx-0"></div>

      <div className="space-y-3 text-sm text-gray-300">
        <p>
          📍 Lot 4337, Batu 6, Jalan Maharajalela,
          Kampung Sri Jaya, 36000 Teluk Intan, Perak.
        </p>

        <div className="block">
          📞 <a
            href="tel:+601136023592"
            className="hover:text-[#f5d76e] transition"
          >
            +60 11 3602 3592
          </a>
          {" / "}
          <a
            href="tel:+601117792398"
            className="hover:text-[#f5d76e] transition"
          >
            +60 11 1779 2398
          </a>
        </div>

        <a
          href="mailto:rotharysteeltechengineering@gmail.com"
          className="block hover:text-[#f5d76e] transition break-words"
        >
          ✉️ rotharysteeltechengineering@gmail.com
        </a>

        <a
          href={`https://wa.me/601136023592?text=${encodeURIComponent(
            "Hi Rothary Steel Tech Engineering, I would like to request a free site visit and quotation."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#d4af37] hover:bg-[#f3d36b] text-black font-black px-5 py-3 rounded-full transition mt-2"
        >
          WhatsApp Now
        </a>
      </div>

      <div className="flex justify-center md:justify-start gap-5 mt-5">
        <a
          href="https://www.facebook.com/share/1BHgkLpX6h/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/facebook.png"
            alt="Facebook"
            className="w-8 h-8 hover:scale-110 transition object-contain"
          />
        </a>

        <a
          href="https://www.instagram.com/rotharysteeltechengineering"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/instagram.png"
            alt="Instagram"
            className="w-8 h-8 hover:scale-110 transition object-contain"
          />
        </a>

        <a
          href="https://www.tiktok.com/@rotharysteeltechengineer"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/tiktok.png"
            alt="TikTok"
            className="w-9 h-9 hover:scale-110 transition object-contain"
          />
        </a>
      </div>
    </div>
  </div>

  <div className="border-t border-white/10 py-4 text-center text-sm text-gray-400">
    © 2026 Rothary Steel Tech Engineering. All Rights Reserved.
  </div>
</footer>

{selectedPhoto && (
  <div
    className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center px-4"
    onClick={() => setSelectedPhoto(null)}
  >
    <button
      type="button"
      onClick={() => setSelectedPhoto(null)}
      className="absolute top-5 right-5 text-white text-4xl font-bold hover:text-[#d4af37] transition"
    >
      ×
    </button>

    <div
      className="relative w-full max-w-5xl h-[80vh]"
      onClick={(e) => e.stopPropagation()}
    >
      <Image
        src={selectedPhoto}
        alt="Selected project"
        fill
        sizes="100vw"
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
        className="object-contain select-none pointer-events-none"
      />
    </div>
  </div>
)}

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={`https://wa.me/601136023592?text=${encodeURIComponent(
          "Hi Rothary Steel Tech Engineering, I would like to request a free site visit and quotation."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-50 hover:scale-110 transition-transform duration-300"
      >
        <img
          src="/whatsappicon.png"
          alt="WhatsApp"
          className="w-20 h-20 object-contain"
        />
      </a>
    </main>
  );
}