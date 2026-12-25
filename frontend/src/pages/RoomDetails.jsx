
import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Users,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  MapPin,
  Sparkles,
  LoaderCircle,
  AlertCircle,
  Image as ImageIcon,
  RefreshCw,
  Ruler,
  Wifi,
  Tv,
  Wind,
  Bath,
  Coffee,
  ShieldCheck,
  Clock,
  Phone,
  X,
} from "lucide-react";

import Navbar from "../components/common/Navbar";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const money = (value) => {
  const amount = Number(value);

  if (!Number.isFinite(amount) || amount <= 0) {
    return "Price on Request";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

const getOptimizedImageUrl = (url, width = 1200) => {
  if (!url || typeof url !== "string") return "";

  if (!url.includes("res.cloudinary.com")) return url;

  if (url.includes("/f_auto,") || url.includes("/q_auto,")) {
    return url;
  }

  return url.replace(
    "/upload/",
    `/upload/f_auto,q_auto,w_${width},c_limit/`
  );
};

const getFacilityIcon = (name = "") => {
  const value = String(name).toLowerCase();

  if (value.includes("wifi") || value.includes("internet")) return Wifi;
  if (value.includes("tv") || value.includes("television")) return Tv;
  if (value.includes("air") || value.includes("ac")) return Wind;
  if (value.includes("bath") || value.includes("water")) return Bath;
  if (value.includes("coffee") || value.includes("tea")) return Coffee;
  if (value.includes("bed")) return BedDouble;

  return CheckCircle2;
};

const getRoomSize = (size) => {
  if (size === undefined || size === null || size === "") {
    return "Not specified";
  }

  const value = String(size).trim();

  if (/sq\.?\s*ft|square feet/i.test(value)) return value;

  if (/\d+\s*[x×]\s*\d+/i.test(value)) {
    return `${value} ft.`;
  }

  if (/^\d+(\.\d+)?$/.test(value)) {
    return `${value} sq.ft.`;
  }

  return value;
};

const extractRoom = (data) => {
  if (!data) return null;

  if (data.room) return data.room;
  if (data.data?.room) return data.data.room;
  if (data.data && !Array.isArray(data.data)) return data.data;

  if (data._id || data.roomId || data.name) return data;

  return null;
};

export default function RoomDetails() {
  const { id } = useParams();

  const [room, setRoom] = useState(null);
  const [activePhoto, setActivePhoto] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imageFailed, setImageFailed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Fetch room details
  const fetchRoom = useCallback(async () => {
    if (!id) {
      setError("Room ID is missing.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");
      setRoom(null);
      setActivePhoto(0);
      setImageFailed(false);

      const response = await fetch(
        `${API_URL}/api/rooms/${encodeURIComponent(id)}`
      );

      const contentType = response.headers.get("content-type") || "";

      if (!contentType.includes("application/json")) {
        throw new Error(
          "Server returned an invalid response. Please check the backend API."
        );
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || `Unable to load room. Error ${response.status}`
        );
      }

      if (data.success === false) {
        throw new Error(data.message || "Room not found.");
      }

      const roomData = extractRoom(data);

      if (!roomData) {
        throw new Error("Room details were not found in the server response.");
      }

      setRoom(roomData);
    } catch (err) {
      console.error("Room Details API Error:", err);
      setError(err.message || "Unable to load room details.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchRoom();
  }, [fetchRoom]);

  // Room images
  const images = useMemo(() => {
    if (!Array.isArray(room?.images)) return [];

    return room.images
      .map((image) => {
        if (typeof image === "string") return image.trim();

        return image?.url || image?.secure_url || "";
      })
      .filter(Boolean);
  }, [room]);

  const activeImage = images[activePhoto] || "";

  const optimizedActiveImage = getOptimizedImageUrl(
    activeImage,
    1400
  );

  useEffect(() => {
    setImageFailed(false);
  }, [activePhoto, activeImage]);

  // Facilities
  const facilities = useMemo(() => {
    if (!Array.isArray(room?.facilities)) return [];

    return room.facilities
      .map((item) => {
        if (typeof item === "string") return item.trim();

        return item?.name?.trim() || "";
      })
      .filter(Boolean);
  }, [room]);

  const roomIdentifier = room?.roomId || room?._id || id;

  const isAvailable = room?.isAvailable !== false;

  const guestCapacity =
    room?.guests || `${room?.maxGuests || 2} Guests`;

  // Gallery navigation
  const nextPhoto = useCallback(() => {
    if (!images.length) return;

    setActivePhoto((current) => (current + 1) % images.length);
  }, [images.length]);

  const previousPhoto = useCallback(() => {
    if (!images.length) return;

    setActivePhoto(
      (current) => (current - 1 + images.length) % images.length
    );
  }, [images.length]);

  // Room information
  const roomInfo = [
    {
      icon: Users,
      label: "Guest Capacity",
      value: guestCapacity,
    },
    {
      icon: BedDouble,
      label: "Bedding",
      value: room?.beds || "Not specified",
    },
    {
      icon: Ruler,
      label: "Room Size",
      value: getRoomSize(room?.size),
    },
  ];

  // Loading screen
  if (loading) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-[75vh] flex-col items-center justify-center gap-5 bg-[#FAF9F5]">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#294735]/5">
            <LoaderCircle
              size={35}
              className="animate-spin text-[#B58A45]"
            />
          </div>

          <p className="text-sm font-medium text-[#294735]">
            Preparing your room details...
          </p>
        </main>
      </>
    );
  }

  // Error screen
  if (error || !room) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-[75vh] items-center justify-center bg-[#FAF9F5] px-4 py-12">
          <div className="w-full max-w-md rounded-3xl border border-[#EAE5DA] bg-white p-8 text-center shadow-lg">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F7F2E9]">
              <AlertCircle size={34} className="text-[#B58A45]" />
            </div>

            <h2 className="mt-5 font-serif text-3xl text-[#294735]">
              Room Not Available
            </h2>

            <p className="mt-3 break-words text-sm leading-7 text-gray-500">
              {error || "Room details could not be found."}
            </p>

            <button
              type="button"
              onClick={fetchRoom}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#294735] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#B58A45]"
            >
              <RefreshCw size={16} />
              Try Again
            </button>

            <Link
              to="/rooms"
              className="mt-5 flex items-center justify-center gap-2 text-xs font-semibold text-[#987239] hover:text-[#294735]"
            >
              <ArrowLeft size={15} />
              Back to All Rooms
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen overflow-hidden bg-[#FAF9F5]">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#20392B] px-4 py-12 sm:px-6 sm:py-16 md:px-10">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#B58A45]/10 blur-3xl" />

          <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-white/5 blur-3xl" />

          <div className="relative mx-auto max-w-6xl">
            <Link
              to="/rooms"
              className="inline-flex items-center gap-2 text-xs font-medium text-white/65 transition hover:text-[#D7B77C]"
            >
              <ArrowLeft size={16} />
              Back to Rooms
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-9"
            >
              {room.subtitle && (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D7B77C]/30 bg-white/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#D7B77C]">
                  <Sparkles size={13} />
                  {room.subtitle}
                </span>
              )}

              <h1 className="mt-5 max-w-3xl font-serif text-4xl font-medium leading-tight text-white sm:text-5xl md:text-6xl">
                {room.name || "Room Details"}
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/60">
                {room.description ||
                  "Discover comfort and a relaxing stay at our homestay."}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-white/80">
                  <Users size={16} className="text-[#D7B77C]" />
                  {guestCapacity}
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-white/80">
                  <BedDouble size={16} className="text-[#D7B77C]" />
                  {room.beds || "Bed details not specified"}
                </div>

                {room.size && (
                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-white/80">
                    <Ruler size={16} className="text-[#D7B77C]" />
                    {getRoomSize(room.size)}
                  </div>
                )}

                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-white/80">
                  <MapPin size={16} className="text-[#D7B77C]" />
                  Bamitha, Madhya Pradesh
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* MAIN CONTENT */}
        <section className="px-4 py-8 sm:px-6 sm:py-12 md:px-10">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.55fr_0.75fr]">

            {/* LEFT CONTENT */}
            <div className="min-w-0">

              {/* PHOTO GALLERY */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="group relative h-[270px] overflow-hidden rounded-3xl bg-[#EAE6DD] shadow-lg sm:h-[430px] md:h-[490px]">
                  {images.length > 0 && !imageFailed ? (
                    <>
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={optimizedActiveImage}
                          src={optimizedActiveImage}
                          alt={`${room.name} photo ${activePhoto + 1}`}
                          loading="lazy"
                          decoding="async"
                          initial={{ opacity: 0, scale: 1.04 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.35 }}
                          onClick={() => setLightboxOpen(true)}
                          className="h-full w-full cursor-zoom-in object-cover"
                          onError={() => setImageFailed(true)}
                        />
                      </AnimatePresence>

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />

                      {images.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={previousPhoto}
                            aria-label="Previous photo"
                            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#294735] shadow-lg transition hover:scale-105 hover:bg-[#D7B77C] sm:h-11 sm:w-11"
                          >
                            <ChevronLeft size={22} />
                          </button>

                          <button
                            type="button"
                            onClick={nextPhoto}
                            aria-label="Next photo"
                            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#294735] shadow-lg transition hover:scale-105 hover:bg-[#D7B77C] sm:h-11 sm:w-11"
                          >
                            <ChevronRight size={22} />
                          </button>
                        </>
                      )}

                      <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-black/50 px-4 py-2 text-xs text-white backdrop-blur-md">
                        <ImageIcon size={14} />
                        Photo {activePhoto + 1} of {images.length}
                      </div>

                      {room.badge && (
                        <span className="absolute right-4 top-4 rounded-full bg-[#294735]/90 px-4 py-2 text-[10px] font-bold text-white shadow-lg">
                          {room.badge}
                        </span>
                      )}
                    </>
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-3 text-[#8A927F]">
                      <ImageIcon size={55} strokeWidth={1.2} />

                      <span className="text-sm">
                        {images.length > 0
                          ? "Unable to load photo"
                          : "Room photos coming soon"}
                      </span>
                    </div>
                  )}
                </div>

                {/* THUMBNAILS */}
                {images.length > 1 && (
                  <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
                    {images.map((image, index) => (
                      <button
                        type="button"
                        key={`${image}-${index}`}
                        onClick={() => setActivePhoto(index)}
                        aria-label={`Show photo ${index + 1}`}
                        aria-pressed={activePhoto === index}
                        className={`h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-20 sm:w-28 ${
                          activePhoto === index
                            ? "border-[#B58A45] opacity-100 shadow-md"
                            : "border-transparent opacity-60 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={getOptimizedImageUrl(image, 240)}
                          alt={`${room.name} thumbnail ${index + 1}`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>

              {/* ROOM OVERVIEW */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-8 rounded-3xl border border-[#EAE5DA] bg-white p-5 shadow-sm sm:p-8"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#B58A45]">
                  Room Overview
                </span>

                <h2 className="mt-3 font-serif text-3xl text-[#294735]">
                  Experience a Comfortable Stay
                </h2>

                <p className="mt-4 whitespace-pre-line text-sm leading-8 text-gray-500">
                  {room.longDescription ||
                    room.description ||
                    "Room details will be updated soon."}
                </p>

                {/* ROOM SPECIFICATIONS */}
                <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {roomInfo.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="rounded-2xl border border-[#EEEAE2] bg-[#F8F8F3] p-4 transition hover:border-[#D7B77C] hover:bg-[#F5F3EA]"
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#B58A45] shadow-sm">
                          <Icon size={21} />
                        </div>

                        <p className="mt-4 text-[10px] font-medium uppercase tracking-wider text-gray-400">
                          {item.label}
                        </p>

                        <p className="mt-1 break-words text-sm font-bold text-[#294735]">
                          {item.value}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              {/* FACILITIES */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-6 rounded-3xl border border-[#EAE5DA] bg-white p-5 shadow-sm sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F1E8] text-[#B58A45]">
                    <Sparkles size={21} />
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B58A45]">
                      Comfort & Convenience
                    </span>

                    <h2 className="mt-1 font-serif text-2xl text-[#294735]">
                      Room Facilities
                    </h2>
                  </div>
                </div>

                {facilities.length > 0 ? (
                  <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {facilities.map((facility, index) => {
                      const Icon = getFacilityIcon(facility);

                      return (
                        <div
                          key={`${facility}-${index}`}
                          className="group flex items-center gap-3 rounded-xl border border-[#EEEAE2] bg-[#FAFAF7] p-4 transition hover:border-[#D7B77C] hover:bg-[#F7F5ED]"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#B58A45] shadow-sm transition group-hover:bg-[#294735] group-hover:text-white">
                            <Icon size={19} />
                          </div>

                          <span className="text-sm font-medium text-[#405B43]">
                            {facility}
                          </span>

                          <CheckCircle2
                            size={16}
                            className="ml-auto shrink-0 text-[#B58A45]"
                          />
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="mt-6 text-sm text-gray-400">
                    Facilities will be updated soon.
                  </p>
                )}
              </motion.div>

              {/* LOCATION */}
              <div className="mt-6 rounded-3xl border border-[#EAE5DA] bg-white p-5 sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F1E8] text-[#B58A45]">
                    <MapPin size={21} />
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B58A45]">
                      Find Us
                    </span>

                    <h2 className="mt-1 font-serif text-2xl text-[#294735]">
                      Our Location
                    </h2>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-7 text-gray-500">
                  Bamitha, Madhya Pradesh, India. Enjoy a convenient stay
                  while exploring the Khajuraho area.
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Bamitha%2C+Madhya+Pradesh"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#987239] transition hover:text-[#294735]"
                >
                  View Location <ArrowRight size={15} />
                </a>
              </div>
            </div>

            {/* BOOKING PANEL */}
            <aside className="min-w-0">
              <div className="lg:sticky lg:top-6">
                <div className="overflow-hidden rounded-3xl border border-[#EAE5DA] bg-white shadow-[0_12px_40px_rgba(36,60,43,0.08)]">

                  <div className="bg-[#294735] p-6 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D7B77C]">
                      Your Stay
                    </span>

                    <h2 className="mt-2 font-serif text-2xl">
                      Book This Room
                    </h2>

                    <p className="mt-2 text-xs leading-6 text-white/60">
                      Make your stay at our homestay memorable.
                    </p>
                  </div>

                  <div className="p-5 sm:p-6">
                    {room.badge && (
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#F5F1E8] px-3 py-2 text-[10px] font-bold text-[#987239]">
                        <Sparkles size={13} />
                        {room.badge}
                      </span>
                    )}

                    <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                      Starting Price / Night
                    </p>

                    <div className="mt-1 flex flex-wrap items-end gap-2">
                      <h3 className="font-serif text-3xl font-bold text-[#294735] sm:text-4xl">
                        {money(room.price)}
                      </h3>

                      <span className="pb-1 text-xs text-gray-400">
                        / night
                      </span>
                    </div>

                    <div className="mt-4">
                      {isAvailable ? (
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-[10px] font-bold text-green-700">
                          <span className="h-2 w-2 rounded-full bg-green-500" />
                          Currently Available
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-2 text-[10px] font-bold text-red-600">
                          <span className="h-2 w-2 rounded-full bg-red-500" />
                          Currently Unavailable
                        </span>
                      )}
                    </div>

                    <div className="my-6 border-t border-dashed border-[#E5DFD2]" />

                    <h3 className="text-sm font-bold text-[#294735]">
                      Room Summary
                    </h3>

                    <div className="mt-5 space-y-4">
                      <div className="flex items-center justify-between gap-3 text-xs">
                        <span className="text-gray-500">Room Type</span>
                        <span className="text-right font-semibold text-[#294735]">
                          {room.name}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3 text-xs">
                        <span className="text-gray-500">Guest Capacity</span>
                        <span className="text-right font-semibold text-[#294735]">
                          {guestCapacity}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3 text-xs">
                        <span className="text-gray-500">Bed Type</span>
                        <span className="text-right font-semibold text-[#294735]">
                          {room.beds || "Not specified"}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3 text-xs">
                        <span className="text-gray-500">Room Size</span>
                        <span className="text-right font-semibold text-[#294735]">
                          {getRoomSize(room.size)}
                        </span>
                      </div>
                    </div>

                    {isAvailable ? (
                      <Link
                        to={`/booking?room=${encodeURIComponent(
                          roomIdentifier || ""
                        )}`}
                        className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-[#294735] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-[#294735]/15 transition duration-300 hover:-translate-y-0.5 hover:bg-[#B58A45]"
                      >
                        <CalendarDays size={18} />
                        Book This Room
                        <ArrowRight size={17} />
                      </Link>
                    ) : (
                      <div className="mt-8 rounded-2xl bg-red-50 p-4 text-center">
                        <p className="text-sm font-bold text-red-700">
                          This room is currently unavailable.
                        </p>
                        <p className="mt-1 text-xs text-red-500">
                          Please contact us for more information.
                        </p>
                      </div>
                    )}

                    <div className="mt-5 flex items-start gap-2 rounded-xl bg-[#F7F6F0] p-3">
                      <ShieldCheck
                        size={17}
                        className="mt-0.5 shrink-0 text-[#B58A45]"
                      />

                      <p className="text-[10px] leading-5 text-gray-500">
                        Booking enquiry is subject to room availability
                        and confirmation by the property.
                      </p>
                    </div>

                    <Link
                      to="/rooms"
                      className="mt-5 flex items-center justify-center gap-2 text-xs font-bold text-[#987239] transition hover:text-[#294735]"
                    >
                      <ArrowLeft size={14} />
                      Explore Other Rooms
                    </Link>
                  </div>
                </div>

                {/* SUPPORT CARD */}
                <div className="mt-5 rounded-2xl border border-[#EAE5DA] bg-white p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F1E8] text-[#B58A45]">
                      <Clock size={19} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-[#294735]">
                        Need Assistance?
                      </h3>

                      <p className="mt-1 text-[10px] text-gray-400">
                        Contact us for booking enquiries.
                      </p>
                    </div>
                  </div>

                  <a
                    href="tel:9893520532"
                    className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#F7F6F0] px-4 py-3 text-sm font-bold text-[#294735] transition hover:bg-[#294735] hover:text-white"
                  >
                    <Phone size={16} />
                    Call: 9893520532
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="px-4 pb-14 sm:px-6 md:px-10">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#20392B] px-6 py-10 text-center sm:px-10 sm:py-12">
            <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-[#B58A45]/10 blur-3xl" />

            <div className="relative">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D7B77C]">
                Discover Your Stay
              </span>

              <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">
                Make Your Visit Memorable
              </h2>

              <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-white/60 sm:text-sm">
                Explore our rooms and plan your comfortable stay near
                the beautiful destination of Khajuraho.
              </p>

              <Link
                to="/rooms"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#D7B77C] px-7 py-3.5 text-sm font-bold text-[#20392B] transition hover:bg-white"
              >
                Explore All Rooms
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* IMAGE LIGHTBOX */}
      <AnimatePresence>
        {lightboxOpen && images.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              aria-label="Close image"
              onClick={() => setLightboxOpen(false)}
              className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <X size={23} />
            </button>

            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                previousPhoto();
              }}
              className="absolute left-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-8 sm:h-12 sm:w-12"
            >
              <ChevronLeft size={25} />
            </button>

            <motion.img
              key={optimizedActiveImage}
              src={optimizedActiveImage}
              alt={`${room.name} enlarged photo`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-full rounded-xl object-contain"
            />

            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              className="absolute right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-8 sm:h-12 sm:w-12"
            >
              <ChevronRight size={25} />
            </button>

            <div className="absolute bottom-5 rounded-full bg-white/10 px-4 py-2 text-xs text-white backdrop-blur">
              {activePhoto + 1} / {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
