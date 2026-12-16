
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BedDouble,
  Users,
  Wifi,
  Tv,
  Wind,
  Bath,
  Coffee,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
  CalendarDays,
  MapPin,
  LoaderCircle,
  AlertCircle,
  Image as ImageIcon,
  RefreshCw,
  Ruler,
} from "lucide-react";

import Navbar from "../components/common/Navbar";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

// Format price in Indian currency
const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);

// Optimize Cloudinary images automatically
const getOptimizedImageUrl = (url, width = 1000) => {
  if (!url || typeof url !== "string") return "";

  if (!url.includes("res.cloudinary.com")) {
    return url;
  }

  // Avoid applying transformations twice
  if (url.includes("/f_auto,")) {
    return url;
  }

  return url.replace(
    "/upload/",
    `/upload/f_auto,q_auto,w_${width},c_limit/`
  );
};

// Facility icon mapping
const getFacilityIcon = (name = "") => {
  const value = name.toLowerCase();

  if (value.includes("wifi") || value.includes("internet")) return Wifi;
  if (value.includes("tv") || value.includes("television")) return Tv;
  if (value.includes("air") || value.includes("ac")) return Wind;
  if (value.includes("bath") || value.includes("water")) return Bath;
  if (value.includes("coffee") || value.includes("tea")) return Coffee;
  if (value.includes("bed")) return BedDouble;

  return Sparkles;
};

// Room Card
function RoomCard({ room, index }) {
  const [activePhoto, setActivePhoto] = useState(0);
  const [showAllFacilities, setShowAllFacilities] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const images = Array.isArray(room.images)
    ? room.images.filter(
        (image) => typeof image === "string" && image.trim()
      )
    : [];

  const facilities = Array.isArray(room.facilities)
    ? room.facilities.filter((item) =>
        typeof item === "string" ? item.trim() : item?.name?.trim()
      )
    : [];

  const roomIdentifier = room.roomId || room._id;

  const activeImage = images[activePhoto];

  const optimizedActiveImage = getOptimizedImageUrl(
    activeImage,
    1000
  );

  // Reset image error when photo changes
  useEffect(() => {
    setImageFailed(false);
  }, [activePhoto, activeImage]);

  const nextPhoto = () => {
    if (!images.length) return;

    setActivePhoto((current) => (current + 1) % images.length);
  };

  const previousPhoto = () => {
    if (!images.length) return;

    setActivePhoto(
      (current) => (current - 1 + images.length) % images.length
    );
  };

  const visibleFacilities = showAllFacilities
    ? facilities
    : facilities.slice(0, 4);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="group overflow-hidden rounded-2xl border border-[#E9E4D9] bg-white shadow-[0_5px_22px_rgba(36,60,43,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(36,60,43,0.10)]"
    >
      <div className="grid min-w-0 md:grid-cols-[0.92fr_1.08fr]">

        {/* Room Gallery */}
        <div className="min-w-0 p-3 sm:p-4">
          <div className="relative h-[215px] overflow-hidden rounded-xl bg-[#F1EEE7] sm:h-[250px]">

            {images.length > 0 && !imageFailed ? (
              <>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={optimizedActiveImage}
                    src={optimizedActiveImage}
                    alt={`${room.name} - photo ${activePhoto + 1}`}
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                    initial={{ opacity: 0.5, scale: 1.025 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="h-full w-full object-cover"
                    onError={() => setImageFailed(true)}
                  />
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 pointer-events-none" />

                {/* Previous / Next Buttons */}
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={previousPhoto}
                      aria-label="Previous photo"
                      className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#294735] shadow-md transition hover:bg-[#D7B77C]"
                    >
                      <ChevronLeft size={19} />
                    </button>

                    <button
                      type="button"
                      onClick={nextPhoto}
                      aria-label="Next photo"
                      className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#294735] shadow-md transition hover:bg-[#D7B77C]"
                    >
                      <ChevronRight size={19} />
                    </button>
                  </>
                )}

                {/* Photo Counter */}
                <span className="absolute bottom-3 right-3 rounded-full bg-black/55 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur">
                  {activePhoto + 1} / {images.length}
                </span>
              </>
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 text-[#8A927F]">
                <ImageIcon size={42} strokeWidth={1.3} />
                <span className="text-xs">
                  {images.length > 0
                    ? "Unable to load photo"
                    : "Room photos coming soon"}
                </span>
              </div>
            )}

            {/* Room Badge */}
            {room.badge && (
              <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-[#294735]/90 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-white backdrop-blur">
                {room.badge}
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1">
              {images.map((image, photoIndex) => (
                <button
                  type="button"
                  key={`${image}-${photoIndex}`}
                  onClick={() => setActivePhoto(photoIndex)}
                  aria-label={`Show photo ${photoIndex + 1}`}
                  aria-pressed={activePhoto === photoIndex}
                  className={`h-12 w-[68px] shrink-0 overflow-hidden rounded-lg border-2 transition ${
                    activePhoto === photoIndex
                      ? "border-[#B58A45]"
                      : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  <img
                    src={getOptimizedImageUrl(image, 180)}
                    alt={`${room.name} thumbnail ${photoIndex + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Room Details */}
        <div className="flex min-w-0 flex-col p-4 pt-1 sm:p-5 md:pl-2 md:pt-5">

          {/* Title */}
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              {room.subtitle && (
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B58A45]">
                  {room.subtitle}
                </span>
              )}

              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#294735]">
                {room.name}
              </h3>
            </div>

            <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F1E8] text-[#B58A45]">
              <Sparkles size={17} />
            </span>
          </div>

          {/* Description */}
          <p className="mt-3 text-xs leading-6 text-gray-500 sm:text-sm">
            {room.description}
          </p>

          {/* Room Info */}
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 border-y border-[#EEEAE2] py-3 text-xs text-gray-600">
            <span className="flex items-center gap-1.5">
              <Users size={15} className="text-[#B58A45]" />
              {room.guests || `${room.maxGuests || 2} Guests`}
            </span>

            <span className="flex items-center gap-1.5">
              <BedDouble size={15} className="text-[#B58A45]" />
              {room.beds || "Bed details not specified"}
            </span>

            {room.size && (
              <span className="flex items-center gap-1.5">
                <Ruler size={15} className="text-[#B58A45]" />
                {room.size}
                {!String(room.size).toLowerCase().includes("sq") &&
                  " sq.ft."}
              </span>
            )}
          </div>

          {/* Facilities */}
          <div className="mt-4">
            <div className="flex items-center justify-between gap-3">
              <h4 className="text-xs font-bold text-[#294735]">
                Room Facilities
              </h4>

              {facilities.length > 4 && (
                <button
                  type="button"
                  onClick={() =>
                    setShowAllFacilities(!showAllFacilities)
                  }
                  className="flex shrink-0 items-center gap-1 text-[10px] font-semibold text-[#A47B38]"
                >
                  {showAllFacilities ? "Show Less" : "View All"}

                  {showAllFacilities ? (
                    <ChevronUp size={13} />
                  ) : (
                    <ChevronDown size={13} />
                  )}
                </button>
              )}
            </div>

            {facilities.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                <AnimatePresence initial={false}>
                  {visibleFacilities.map((facility, facilityIndex) => {
                    const facilityName =
                      typeof facility === "string"
                        ? facility
                        : facility.name;

                    const Icon = getFacilityIcon(facilityName);

                    return (
                      <motion.span
                        layout
                        key={`${facilityName}-${facilityIndex}`}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#F3F5EE] px-2.5 py-2 text-[10px] font-medium text-[#405B43]"
                      >
                        <Icon size={14} className="shrink-0" />
                        {facilityName}
                      </motion.span>
                    );
                  })}
                </AnimatePresence>
              </div>
            ) : (
              <p className="mt-3 text-xs text-gray-400">
                Facilities will be updated soon.
              </p>
            )}
          </div>

          {/* Price and Buttons */}
          <div className="mt-auto flex flex-col gap-4 border-t border-[#EEEAE2] pt-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
                Starting Price / Night
              </p>

              <p className="mt-1 text-2xl font-bold tracking-tight text-[#294735]">
                {formatPrice(room.price)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:flex">
              <Link
                to={`/rooms/${roomIdentifier}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#294735] px-4 py-2.5 text-xs font-semibold text-[#294735] transition hover:bg-[#F1F4EF]"
              >
                Details
                <ArrowRight size={14} />
              </Link>

              <Link
                to={`/booking?room=${roomIdentifier}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#294735] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#B58A45]"
              >
                Book Now
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

// Rooms Page
export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch rooms from backend
  const fetchRooms = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/rooms`);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load rooms.");
      }

      setRooms(Array.isArray(data.rooms) ? data.rooms : []);
    } catch (err) {
      console.error("Rooms API Error:", err);

      setError(
        err.message || "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#FAF9F6]">

        {/* Hero */}
        <section className="relative overflow-hidden bg-[#20392B] px-5 py-14 text-center sm:py-16">
          <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-[#B58A45]/10 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-white/5 blur-3xl" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto max-w-2xl"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#D7B77C]">
              Our Accommodation
            </span>

            <h1 className="mt-3 font-serif text-4xl text-white sm:text-5xl">
              Rooms &{" "}
              <span className="italic text-[#D7B77C]">Stays</span>
            </h1>

            <p className="mx-auto mt-4 max-w-lg text-xs leading-6 text-white/70 sm:text-sm">
              Discover comfortable spaces designed to make your visit to
              Khajuraho memorable.
            </p>

            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-white/60">
              <Link to="/" className="hover:text-white">
                Home
              </Link>

              <ArrowRight size={13} />

              <span className="text-[#D7B77C]">Rooms</span>
            </div>
          </motion.div>
        </section>

        {/* Highlights */}
        <section className="relative z-10 mx-4 -mt-5 rounded-2xl border border-[#EEE8DC] bg-white p-4 shadow-md sm:mx-auto sm:max-w-5xl">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { icon: BedDouble, title: "Comfortable Rooms" },
              { icon: Users, title: "Family Friendly" },
              { icon: Wifi, title: "Wi-Fi" },
              { icon: MapPin, title: "Khajuraho Location" },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex items-center gap-2 text-xs font-medium text-[#294735]"
                >
                  <Icon
                    size={19}
                    className="shrink-0 text-[#B58A45]"
                  />
                  {item.title}
                </div>
              );
            })}
          </div>
        </section>

        {/* Room Listing */}
        <section className="px-4 py-12 sm:px-6 md:px-10">
          <div className="mx-auto max-w-6xl">

            <div className="mb-8 text-center">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#B58A45]">
                Find Your Stay
              </span>

              <h2 className="mt-2 font-serif text-3xl text-[#294735] sm:text-4xl">
                Explore Our Room Types
              </h2>

              <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-gray-500 sm:text-sm">
                Explore room photos, available facilities and pricing to find
                your perfect stay.
              </p>
            </div>

            {/* Loading */}
            {loading && (
              <div className="flex min-h-[260px] flex-col items-center justify-center gap-4">
                <LoaderCircle
                  size={38}
                  className="animate-spin text-[#B58A45]"
                />

                <p className="text-sm text-gray-500">
                  Loading available rooms...
                </p>
              </div>
            )}

            {/* Error */}
            {!loading && error && (
              <div className="mx-auto max-w-xl rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
                <AlertCircle
                  size={38}
                  className="mx-auto text-red-500"
                />

                <h3 className="mt-4 font-semibold text-[#294735]">
                  Unable to Load Rooms
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={fetchRooms}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#294735] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#B58A45]"
                >
                  <RefreshCw size={15} />
                  Try Again
                </button>
              </div>
            )}

            {/* Empty */}
            {!loading && !error && rooms.length === 0 && (
              <div className="rounded-2xl border border-[#E9E4D9] bg-white px-5 py-14 text-center">
                <BedDouble
                  size={42}
                  className="mx-auto text-[#B58A45]"
                />

                <h3 className="mt-4 font-serif text-2xl text-[#294735]">
                  No Rooms Available
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Please check back soon for available accommodation.
                </p>
              </div>
            )}

            {/* Dynamic Room Cards */}
            {!loading && !error && rooms.length > 0 && (
              <div className="space-y-5">
                {rooms.map((room, index) => (
                  <RoomCard
                    key={room._id || room.roomId}
                    room={room}
                    index={index}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Booking CTA */}
        <section className="px-4 pb-14 sm:px-6 md:px-10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 rounded-2xl bg-[#294735] px-6 py-8 text-center sm:flex-row sm:px-10 sm:text-left">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D7B77C]">
                Plan Your Visit
              </span>

              <h2 className="mt-2 font-serif text-2xl text-white sm:text-3xl">
                Ready for Your Stay?
              </h2>

              <p className="mt-2 text-xs text-white/65">
                Connect with us for room availability and booking.
              </p>
            </div>

            <Link
              to="/booking"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D7B77C] px-6 py-3 text-sm font-semibold text-[#20392B] transition hover:bg-white sm:w-auto"
            >
              <CalendarDays size={17} />
              Book Your Room
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
