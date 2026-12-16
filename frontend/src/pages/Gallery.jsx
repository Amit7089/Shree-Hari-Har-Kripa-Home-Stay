
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  X,
  Expand,
} from "lucide-react";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

// Optimized and existing images
import bedroom from "../assets/images/room-bedroom-optimized.webp";
import exterior from "../assets/images/homestay-exterior-optimized.webp";
import corridor from "../assets/images/corridor-optimized.webp";
import deluxeBedroom1 from "../assets/images/deluxe-bedroom-orange-01-optimized.webp";
import deluxeBedroom2 from "../assets/images/deluxe-bedroom-orange-02.png";
import receptionLobby from "../assets/images/premium-reception-lobby-01.png";
import staircase from "../assets/images/staircase.webp";

// Gallery images
const galleryImages = [
  {
    src: exterior,
    filename: "homestay-exterior",
    title: "Welcome to Our Home",
    category: "Exterior",
    featured: true,
  },
  {
    src: receptionLobby,
    filename: "premium-reception-lobby",
    title: "Premium Reception & Waiting Area",
    category: "Reception",
  },
  {
    src: deluxeBedroom1,
    filename: "deluxe-bedroom-orange-01",
    title: "Deluxe Bedroom",
    category: "Rooms",
  },
  {
    src: deluxeBedroom2,
    filename: "deluxe-bedroom-orange-02",
    title: "Elegant Deluxe Bedroom",
    category: "Rooms",
  },
  {
    src: bedroom,
    filename: "room-bedroom",
    title: "Comfortable Guest Room",
    category: "Rooms",
  },
  {
    src: staircase,
    filename: "staircase",
    title: "Property Interior",
    category: "Interior",
  },
  {
    src: corridor,
    filename: "corridor",
    title: "Interior Spaces",
    category: "Interior",
  },
];

const filters = [
  "All Photos",
  "Exterior",
  "Rooms",
  "Reception",
  "Interior",
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All Photos");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages = useMemo(() => {
    if (activeFilter === "All Photos") return galleryImages;

    return galleryImages.filter(
      (image) => image.category === activeFilter
    );
  }, [activeFilter]);

  // Featured image
  const heroImage =
    galleryImages.find((image) => image.featured) ||
    galleryImages[0];

  const openImage = (index) => {
    setSelectedImage(index);
  };

  const openHeroImage = () => {
    if (!heroImage) return;

    setActiveFilter("All Photos");

    const index = galleryImages.findIndex(
      (image) => image.src === heroImage.src
    );

    if (index >= 0) setSelectedImage(index);
  };

  const nextImage = () => {
    setSelectedImage((current) =>
      current === null
        ? 0
        : (current + 1) % filteredImages.length
    );
  };

  const previousImage = () => {
    setSelectedImage((current) =>
      current === null
        ? 0
        : (current - 1 + filteredImages.length) %
          filteredImages.length
    );
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F8F7F2] text-[#263C2D]">

        {/* INTRO */}
        <section className="mx-auto max-w-[1400px] px-5 pb-10 pt-12 sm:px-8 sm:pt-20">
          <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-end">

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#B58A45]" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#A17B43] sm:text-xs">
                  Shree Hari Har Kripa Home Stay
                </span>
              </div>

              <h1 className="font-serif text-[43px] leading-[1.05] tracking-tight sm:text-6xl lg:text-[76px]">
                A little glimpse
                <span className="block italic text-[#A17B43]">
                  of our world.
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:pb-2"
            >
              <p className="text-sm leading-7 text-[#77796F]">
                Discover the spaces, rooms and thoughtful details
                that make your stay comfortable and memorable.
              </p>

              <div className="mt-5 flex items-center gap-2 text-[#A17B43]">
                <Camera size={16} />

                <span className="text-xs tracking-wide">
                  A look inside our property
                </span>
              </div>
            </motion.div>

          </div>
        </section>

        {/* FEATURED IMAGE */}
        {heroImage && (
          <section className="mx-auto max-w-[1400px] px-4 sm:px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="group relative h-[280px] overflow-hidden rounded-2xl bg-[#E6E4DB] sm:h-[430px] sm:rounded-[28px] lg:h-[530px]"
            >
              <img
                src={heroImage.src}
                alt={heroImage.title}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />

              <div className="absolute bottom-6 left-6 text-white sm:bottom-12 sm:left-12">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#E5C58C]">
                  The property
                </span>

                <h2 className="mt-2 font-serif text-3xl sm:text-5xl">
                  Feel at Home.
                </h2>

                <p className="mt-3 text-xs text-white/75 sm:text-sm">
                  Shree Hari Har Kripa Home Stay · Bamitha
                </p>
              </div>

              <button
                type="button"
                onClick={openHeroImage}
                className="absolute bottom-6 right-6 flex items-center gap-2 rounded-full bg-white/90 px-4 py-3 text-xs font-semibold text-[#263C2D] transition hover:bg-[#D7B77C] sm:bottom-10 sm:right-10"
              >
                <Expand size={15} />
                View Photo
              </button>
            </motion.div>
          </section>
        )}

        {/* GALLERY */}
        <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-8 sm:py-24">

          <div className="mb-9 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#A17B43]">
                The Gallery
              </span>

              <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
                Explore every detail
              </h2>
            </div>

            <p className="text-xs text-[#888A80]">
              {filteredImages.length} photographs
            </p>
          </div>

          {/* FILTERS */}
          <div className="mb-8 flex gap-2 overflow-x-auto pb-3">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                onClick={() => {
                  setActiveFilter(filter);
                  setSelectedImage(null);
                }}
                className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-medium transition ${
                  activeFilter === filter
                    ? "bg-[#294735] text-white"
                    : "border border-[#E8E5DA] bg-white text-[#77796F] hover:border-[#294735] hover:text-[#294735]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* PHOTO MOSAIC */}
          {filteredImages.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
              {filteredImages.map((image, index) => (
                <motion.button
                  type="button"
                  key={image.filename}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => openImage(index)}
                  className={`group relative overflow-hidden rounded-xl bg-[#EAE8DF] text-left sm:rounded-2xl ${
                    index % 5 === 0
                      ? "col-span-2 aspect-[16/9] md:aspect-[1.55/1]"
                      : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-70 transition group-hover:opacity-100" />

                  <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
                    <span className="text-[9px] uppercase tracking-[0.22em] text-[#E5C58C] sm:text-[10px]">
                      {image.category}
                    </span>

                    <h3 className="mt-1 font-serif text-lg text-white sm:text-2xl">
                      {image.title}
                    </h3>
                  </div>

                  <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100 sm:right-5 sm:top-5">
                    <Expand size={15} />
                  </div>
                </motion.button>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-white py-20 text-center">
              <Camera size={30} className="mx-auto text-[#A17B43]" />

              <h3 className="mt-4 font-serif text-xl">
                Photos coming soon
              </h3>

              <button
                type="button"
                onClick={() => setActiveFilter("All Photos")}
                className="mt-3 text-sm underline"
              >
                View all photos
              </button>
            </div>
          )}
        </section>

        {/* BOTTOM BANNER */}
        <section className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-8 sm:pb-24">
          <div className="relative overflow-hidden rounded-2xl bg-[#263F30] px-6 py-12 text-center sm:rounded-[28px] sm:px-14 sm:py-16">

            <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
            <div className="absolute -bottom-32 -left-16 h-80 w-80 rounded-full border border-white/10" />

            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#D7B77C]">
                Your stay awaits
              </span>

              <h2 className="mt-4 font-serif text-3xl text-white sm:text-5xl">
                Make yourself at home.
              </h2>

              <p className="mt-4 text-sm leading-7 text-white/65">
                We would be delighted to welcome you to
                Shree Hari Har Kripa Home Stay.
              </p>

              <Link
                to="/booking"
                className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-[#D7B77C] px-7 py-3.5 text-xs font-semibold text-[#263F30] transition hover:bg-white"
              >
                Enquire for a Stay
                <ArrowRight size={16} />
              </Link>
            </div>

          </div>
        </section>

      </main>

      {/* FULL SCREEN IMAGE PREVIEW */}
      <AnimatePresence>
        {selectedImage !== null && filteredImages[selectedImage] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101510]/95 p-4 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
              aria-label="Close preview"
            >
              <X size={21} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                previousImage();
              }}
              className="absolute left-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:left-8"
              aria-label="Previous photo"
            >
              <ChevronLeft size={25} />
            </button>

            <motion.div
              key={filteredImages[selectedImage].src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredImages[selectedImage].src}
                alt={filteredImages[selectedImage].title}
                decoding="async"
                className="max-h-[76vh] w-full rounded-xl object-contain"
              />

              <div className="mt-5 flex items-center justify-between px-1 text-white">
                <div>
                  <p className="font-serif text-xl">
                    {filteredImages[selectedImage].title}
                  </p>

                  <p className="mt-1 text-xs text-white/50">
                    {filteredImages[selectedImage].category}
                  </p>
                </div>

                <span className="text-xs text-white/60">
                  {selectedImage + 1} / {filteredImages.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:right-8"
              aria-label="Next photo"
            >
              <ChevronRight size={25} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
