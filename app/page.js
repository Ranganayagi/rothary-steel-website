"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import {
  BadgeCheck,
  DraftingCompass,
  Hammer,
  ShieldCheck,
} from "lucide-react";

export default function Home() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateActiveFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash) {
        setActive(hash);
      }
    };

    const handleScroll = () => {
      setScrolled(window.scrollY > 80);

      document
        .querySelectorAll(".reveal, .reveal-left, .reveal-right")
        .forEach((el) => {
          const top = el.getBoundingClientRect().top;
          if (top < window.innerHeight - 100) {
            el.classList.add("show");
          }
        });
    };

    updateActiveFromHash();
    handleScroll();

    window.addEventListener("hashchange", updateActiveFromHash);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("hashchange", updateActiveFromHash);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Rothary Steel Tech Engineering, I would like to request a free site visit and quotation.

Name: ${formData.name}
Address: ${formData.address}
Email: ${formData.email}
Phone: ${formData.phone}
Message: ${formData.message}`
  );

  const services = [
    {
      title: "Steel Fabrication",
      desc: "Custom steel fabrication for residential, commercial and industrial needs.",
      img: "/image2.jpg",
      icon: "🏗️",
    },
    {
      title: "Welding Works",
      desc: "Reliable welding, repair and metal joining works.",
      img: "/image10.jpg",
      icon: "🔥",
    },
    {
      title: "Awning & Roofing",
      desc: "ACP, PU metal awning, C roof and roof extension works.",
      img: "/image14.jpg",
      icon: "🏠",
    },
    {
      title: "Main Gate",
      desc: "Custom steel gates for homes, shops and commercial properties.",
      img: "/image4.jpg",
      icon: "🚪",
    },
    {
      title: "Safety Grill & Door",
      desc: "Strong safety grills and safety doors with durable finishing.",
      img: "/image5.jpg",
      icon: "🔒",
    },
    {
      title: "Structural Steel Work",
      desc: "Steel frames, structures and heavy-duty fabrication works.",
      img: "/image9.jpg",
      icon: "🏭",
    },
    {
      title: "Stainless Steel Work",
      desc: "Stainless steel railings, gates, frames and custom works.",
      img: "/image6.jpg",
      icon: "⚙️",
    },
    {
      title: "Stair Railing",
      desc: "Modern stainless steel and custom metal stair railings for homes, offices and commercial buildings.",
      img: "/image22.jpg",
      icon: "🪜",
    },
    {
      title: "Custom Metal Works",
      desc: "Iron works, roro bin repair and other custom metal solutions.",
      img: "/image8.jpg",
      icon: "🛠️",
    },
  ];


  return (
    <main className="min-h-screen bg-white text-[#064E3B] scroll-smooth">
      {/* NAVBAR */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#064E3B]/95 backdrop-blur-md shadow-xl border-b border-[#C0C0C0]/30"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 md:px-5 py-2 flex flex-row items-center justify-between gap-3">
          <div className="flex items-center justify-start gap-2 lg:gap-3 min-w-fit">
            <img
              src="/logo.png"
              alt="Rothary Steel Tech Engineering Logo"
              className="h-12 sm:h-14 lg:h-16 w-auto object-contain"
            />

            <div className="text-left">
              <h1 className="text-[#C0C0C0] text-sm sm:text-lg lg:text-xl font-black tracking-wide leading-tight">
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
                href={id === "gallery" ? "/gallery" : `#${id}`}
                onClick={() => setActive(id)}
                className={`px-2 lg:px-3 py-2 rounded-full text-xs lg:text-sm font-bold tracking-wide transition-all duration-300 ${
                  active === id
                    ? "bg-[#C0C0C0] text-black"
                    : "text-[#C0C0C0] hover:bg-white/10 hover:text-white"
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            onClick={() => setActive("contact")}
            className="hidden md:block text-center bg-[#C0C0C0] hover:bg-[#E8F0EC] text-black px-5 py-3 text-sm font-black rounded-full transition shadow-lg"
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
                href={id === "gallery" ? "/gallery" : `#${id}`}
                onClick={() => setActive(id)}
                className={`px-2 py-1.5 rounded-full text-[9px] font-bold tracking-wide transition-all duration-300 ${
                  active === id
                    ? "bg-[#C0C0C0] text-black"
                    : "text-[#C0C0C0] hover:bg-white/10 hover:text-white"
                }`}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative min-h-screen pt-48 sm:pt-52 lg:pt-28 flex items-center overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center scale-105 animate-[slowZoom_18s_ease-in-out_infinite_alternate]"
          style={{ backgroundImage: "url('/image1.jpg')" }}
        ></div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#064E3B]/95 via-[#064E3B]/80 to-black/75"></div>
        <div className="absolute inset-0 bg-black/15"></div>

        <div className="relative max-w-7xl mx-auto px-5 md:px-6 py-16 w-full grid lg:grid-cols-2 gap-10 items-center">
          <div className="animate-fadeInUp">
            <p className="text-[#C0C0C0] font-black tracking-[0.25em] mb-4 text-xs sm:text-sm">
              PREMIUM STEEL FABRICATION
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black text-white leading-tight drop-shadow-lg">
              BUILT STRONG,
              <br />
              BUILT RIGHT.
            </h1>

            <p className="mt-6 text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed max-w-2xl">
              Rothary Steel Tech Engineering provides quality steel fabrication,
              welding, structural works, awnings, gates, safety grills and metal
              engineering solutions with reliability and professionalism.
            </p>

            <p className="mt-4 text-[#C0C0C0] font-semibold text-sm sm:text-base leading-relaxed">
              ✓ Free Site Visit &nbsp;&nbsp;&nbsp;&nbsp;
              ✓ Free Quotation &nbsp;&nbsp;&nbsp;&nbsp;
              ✓ Custom Design Available
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#services"
                className="text-center px-8 py-4 border-2 border-[#C0C0C0] text-[#C0C0C0] font-black rounded-full hover:bg-[#C0C0C0]/20 transition duration-300"
              >
                OUR SERVICES
              </a>

              <a
                href="#contact"
                className="text-center px-8 py-4 bg-[#C0C0C0] text-black font-black rounded-full hover:bg-[#E8F0EC] transition duration-300 shadow-lg"
              >
                FREE QUOTATION
              </a>
            </div>

            <p className="mt-4 text-white font-semibold text-sm sm:text-base leading-relaxed">
              Custom-made gates, railings, awnings and steel works based on your
              preferred design. Free site visit and quotation available.
            </p>
          </div>

          <div className="hidden lg:block animate-fadeInRight">
            <img
              src="/image3.jpg"
              alt="Steel welding work"
              className="w-full h-[480px] object-cover object-center rounded-3xl border-4 border-[#C0C0C0]/40 shadow-2xl hover:scale-105 transition duration-700"
            />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="reveal py-16 md:py-24 px-5 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <img
            src="/image7.jpg"
            alt="Steel fabrication work"
            className="w-full h-80 md:h-[460px] object-cover object-center rounded-3xl shadow-xl"
          />

          <div>
            <h2 className="text-4xl md:text-5xl font-black text-[#087F5B]">
              ABOUT US
            </h2>
            <div className="w-28 h-1 bg-[#C0C0C0] mt-4 mb-8"></div>

            <p className="text-xl md:text-2xl font-bold leading-snug text-[#087F5B]">
              Reliable steel, stainless steel, welding and metal work solutions
              for residential, commercial and industrial projects.
            </p>

            <p className="mt-6 text-lg text-gray-700 leading-relaxed">
              We focus on practical workmanship, strong materials and dependable
              service. From custom gates and safety grills to awnings,
              structural steel and machinery repair, our goal is to deliver work
              that is durable, neat and trusted by customers.
            </p>

            <p className="mt-5 text-lg font-bold text-[#087F5B]">
              Customers can request a free site visit and quotation, and
              customize the design based on their preferred style, size, material
              and budget.
            </p>
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="reveal py-16 md:py-24 px-5 md:px-6 bg-[#064E3B]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center text-white mb-12">
            VISION & MISSION
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border-t-8 border-[#C0C0C0]">
              <h3 className="text-3xl font-black text-[#087F5B] mb-5">
                OUR VISION
              </h3>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                To become a leading and trusted steel fabrication and
                engineering company known for quality, reliability, and
                excellence.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border-t-8 border-[#C0C0C0]">
              <h3 className="text-3xl font-black text-[#087F5B] mb-5">
                OUR MISSION
              </h3>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                To deliver high-quality steel fabrication and engineering
                solutions through skilled workmanship, reliable service, safety,
                integrity and professionalism.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="reveal py-16 md:py-24 px-5 md:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center text-[#064E3B] mb-4">
            OUR SERVICES
          </h2>
          <p className="text-center text-gray-600 text-lg max-w-3xl mx-auto mb-12">
            Complete steel fabrication, welding and metal work solutions for
            homes, businesses and industrial projects. Free site visit,
            quotation and custom design options are available.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="reveal group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-500 border border-gray-200"
              >
                <div className="h-72 w-full bg-gray-100 overflow-hidden">
                  <Image
                    src={service.img}
                    alt={service.title}
                    width={600}
                    height={400}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                <div className="p-6">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-xl md:text-2xl font-black text-[#064E3B]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-gray-600 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER TESTIMONIALS */}
<section
  id="testimonials"
  className="reveal py-16 md:py-24 px-5 md:px-6 bg-white"
>
  <div className="max-w-7xl mx-auto">
    <h2 className="text-4xl md:text-5xl font-black text-center text-[#064E3B] mb-4">
      CUSTOMER TESTIMONIALS
    </h2>

    <p className="text-center text-gray-600 text-lg mb-12">
      What our customers say about our workmanship and service.
    </p>

    <div className="grid md:grid-cols-3 gap-8">

      <div className="bg-gray-50 p-8 rounded-3xl shadow-lg">
        <div className="text-[#C0C0C0] text-2xl mb-4">
          ★★★★★
        </div>

        <p className="text-gray-700 italic">
          "Very satisfied with the workmanship. The gate is strong,
          neat and completed on schedule."
        </p>

        <p className="mt-5 font-black text-[#064E3B]">
          - Residential Customer
        </p>
      </div>

      <div className="bg-gray-50 p-8 rounded-3xl shadow-lg">
        <div className="text-[#C0C0C0] text-2xl mb-4">
          ★★★★★
        </div>

        <p className="text-gray-700 italic">
          "Professional service and reasonable pricing.
          Highly recommended."
        </p>

        <p className="mt-5 font-black text-[#064E3B]">
          - Commercial Customer
        </p>
      </div>

      <div className="bg-gray-50 p-8 rounded-3xl shadow-lg">
        <div className="text-[#C0C0C0] text-2xl mb-4">
          ★★★★★
        </div>

        <p className="text-gray-700 italic">
          "Excellent welding and fabrication work.
          Quality exceeded expectations."
        </p>

        <p className="mt-5 font-black text-[#064E3B]">
          - Industrial Customer
        </p>
      </div>

    </div>
  </div>
</section>

      {/* WHY CHOOSE US */}
      <section className="reveal py-16 md:py-24 px-5 md:px-6 bg-[#064E3B] text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-12">
            WHY CHOOSE US
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                icon: <BadgeCheck size={48} className="text-[#C0C0C0]" />,
                title: "Quality Workmanship",
                desc: "We focus on neat, strong and long-lasting fabrication work.",
              },
              {
                icon: <DraftingCompass size={48} className="text-[#C0C0C0]" />,
                title: "Custom Design",
                desc: "Customers can customize the design based on style, size, material and budget.",
              },
              {
                icon: <Hammer size={48} className="text-[#C0C0C0]" />,
                title: "Free Site Visit & Quotation",
                desc: "We provide free site visits, consultation and quotations before starting any project.",
              },
              {
                icon: <ShieldCheck size={48} className="text-[#C0C0C0]" />,
                title: "Strong & Safe",
                desc: "We aim to deliver durable steel solutions with safety and professionalism.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/10 p-8 rounded-3xl border border-white/10 hover:bg-white/15 transition"
              >
                <div className="mb-5">{item.icon}</div>

                <h3 className="text-2xl font-black text-[#C0C0C0]">
                  {item.title}
                </h3>

                <p className="text-gray-300 mt-4">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="reveal py-16 md:py-24 px-5 md:px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-black text-[#087F5B]">
              GET A FREE QUOTATION
            </h2>

            <div className="w-28 h-1 bg-[#C0C0C0] mx-auto mt-5 mb-8"></div>

            <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
              Contact us for a free site visit and quotation. We provide custom
              design solutions for gates, awnings, railings, structural steel
              works, safety grills, stainless steel and other metal fabrication
              projects across Malaysia.
            </p>
          </div>

          {/* PROJECT PREVIEW IMAGES */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {["/image18.jpg", "/image13.jpg", "/image16.jpg", "/image20.jpg"].map(
              (img, index) => (
                <div
                  key={index}
                  className="h-40 w-full bg-gray-100 rounded-2xl overflow-hidden shadow-lg"
                >
                  <Image
                    src={img}
                    alt="Project"
                    width={600}
                    height={400}
                    className="h-full w-full object-cover object-center hover:scale-110 transition duration-700"
                  />
                </div>
              )
            )}
          </div>

          {/* CONTACT CARD */}
          <div className="mt-12 bg-[#064E3B] rounded-3xl p-6 md:p-10 shadow-2xl">
            <h3 className="text-3xl font-black text-white text-center mb-3">
              SEND INQUIRY
            </h3>

            <p className="text-center text-gray-300 mb-8">
              Fill in the details and send directly through WhatsApp.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="rounded-xl p-4 text-black bg-white border-2 border-gray-300 outline-none focus:border-[#C0C0C0] placeholder:text-gray-500"
                placeholder="Name"
              />

              <input
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="rounded-xl p-4 text-black bg-white border-2 border-gray-300 outline-none focus:border-[#C0C0C0] placeholder:text-gray-500"
                placeholder="Address"
              />

              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="rounded-xl p-4 text-black bg-white border-2 border-gray-300 outline-none focus:border-[#C0C0C0] placeholder:text-gray-500"
                placeholder="Email"
              />

              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="rounded-xl p-4 text-black bg-white border-2 border-gray-300 outline-none focus:border-[#C0C0C0] placeholder:text-gray-500"
                placeholder="Phone"
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="md:col-span-2 rounded-xl p-4 text-black bg-white border-2 border-gray-300 outline-none focus:border-[#C0C0C0] placeholder:text-gray-500"
                rows={5}
                placeholder="Message / Type of work needed"
              ></textarea>

              <a
                href={`https://wa.me/601136023592?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="md:col-span-2 bg-[#C0C0C0] hover:bg-[#E8F0EC] text-black py-4 text-center font-black rounded-xl transition"
              >
                SEND VIA WHATSAPP
              </a>
            </div>

            {/* GOOGLE MAP */}
            <div className="mt-10 rounded-3xl overflow-hidden shadow-xl border border-white/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3980.339582749128!2d100.96669177497499!3d3.950229596023524!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cb415a2cfccc9d%3A0x2592c7950c1acf53!2sRothary%20Steel%20Tech%20Engineering!5e0!3m2!1sen!2smy!4v1779567714298!5m2!1sen!2smy"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              ></iframe>
            </div>

            {/* COMPANY INFO */}
            <div className="mt-10 pt-8 border-t border-white/10 text-center text-gray-300 space-y-3">
              <p>
                📍 Lot 4337, Batu 6, Jalan Maharajalela, Kampung Sri Jaya,
                36000 Teluk Intan, Perak.
              </p>

              <p>📞 +60 11 3602 3592 / +60 11 1779 2398 </p>

              <p>✉️ rotharysteeltechengineering@gmail.com</p>

              <p>Service Area: Available across Malaysia.</p>
              <p>Free site visit, free quotation and custom design available.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#064E3B] text-white px-5 border-t-4 border-[#C0C0C0]">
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

            <p className="italic text-[#C0C0C0] mt-1 md:-ml-4">
              Precision in Every Structure
            </p>

            <p className="text-sm text-gray-300 mt-3 md:-ml-4">
              Steel Fabrication, Welding & Structural Works
            </p>

            <p className="text-sm text-gray-300 mt-2 md:-ml-4">
              Main Gates • Safety Grills • Awning • Stair Railings • Stainless
              Steel Works
            </p>
          </div>

          {/* QUICK LINKS */}
          <div className="md:ml-16">
            <h4 className="text-[#C0C0C0] font-black">QUICK LINKS</h4>

            <div className="w-12 h-1 bg-[#C0C0C0] mb-4 mt-2 mx-auto md:mx-0"></div>

            <div className="space-y-2 text-sm">
              <a href="#home" className="block hover:text-[#C0C0C0] transition">
                Home
              </a>
              <a href="#about" className="block hover:text-[#C0C0C0] transition">
                About Us
              </a>
              <a
                href="#services"
                className="block hover:text-[#C0C0C0] transition"
              >
                Services
              </a>
              <a
                href="#testimonials"
                className="block hover:text-[#C0C0C0] transition"
              >
                Testimonials
              </a>
              <a
                href="/gallery"
                className="block hover:text-[#C0C0C0] transition"
              >
                Gallery
              </a>
              <a
                href="#contact"
                className="block hover:text-[#C0C0C0] transition"
              >
                Get Quote
              </a>
            </div>
          </div>

          {/* BUSINESS INFO */}
          <div>
            <h4 className="text-[#C0C0C0] font-black">BUSINESS INFO</h4>

            <div className="w-12 h-1 bg-[#C0C0C0] mb-4 mt-2 mx-auto md:mx-0"></div>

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
            <h4 className="text-[#C0C0C0] font-black">CONTACT US</h4>

            <div className="w-12 h-1 bg-[#C0C0C0] mb-4 mt-2 mx-auto md:mx-0"></div>

            <div className="space-y-3 text-sm text-gray-300">
              <p>
                📍 Lot 4337, Batu 6, Jalan Maharajalela, Kampung Sri Jaya,
                36000 Teluk Intan, Perak.
              </p>

              <div className="block">
          📞 <a
            href="tel:+601136023592"
            className="hover:text-[#C0C0C0] transition"
          >
            +60 11 3602 3592
          </a>
          {" / "}
          <a
            href="tel:+601117792398"
            className="hover:text-[#C0C0C0] transition"
          >
            +60 11 1779 2398
          </a>
        </div>

              <a
                href="mailto:rotharysteeltechengineering@gmail.com"
                className="block hover:text-[#C0C0C0] transition break-words"
              >
                ✉️ rotharysteeltechengineering@gmail.com
              </a>

              <a
                href={`https://wa.me/601136023592?text=${encodeURIComponent(
                  "Hi Rothary Steel Tech Engineering, I would like to request a free site visit and quotation."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#C0C0C0] hover:bg-[#E8F0EC] text-black font-black px-5 py-3 rounded-full transition mt-2"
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