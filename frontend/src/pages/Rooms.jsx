import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight, BedDouble, Users, Wifi, Tv, Wind, Bath, Coffee,
  ChevronLeft, ChevronRight, Sparkles, MapPin, LoaderCircle,
  AlertCircle, Image as ImageIcon, RefreshCw, CheckCircle2,
  CalendarDays, Leaf, ShieldCheck, Maximize2, Star, Eye, Phone,
} from "lucide-react";

import Navbar from "../components/common/Navbar";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const categories = [
  { id: "all", label: "All Rooms | सभी कमरे" },
  { id: "standard", label: "Standard Rooms | स्टैंडर्ड कमरे" },
  { id: "balcony", label: "Balcony Deluxe | बालकनी डीलक्स" },
  { id: "vaibhav", label: "Vaibhav AC Deluxe | वैभव एसी डीलक्स" },
];

const roomCategoryMap = {
  bataynamroom: "balcony",
  prakritiroom: "balcony",
  anandamroom: "vaibhav",
  saubhagyamroom: "vaibhav",
  aishwaryamroom: "vaibhav",
  shantiroom: "vaibhav",
  vishramamroom: "standard",
  atithyamroom: "standard",
};

const normalize = (value = "") =>
  String(value).toLowerCase().replace(/[^a-z0-9]/g, "");

const getCategory = (room) => {
  const id = normalize(room.roomId || "");
  if (roomCategoryMap[id]) return roomCategoryMap[id];

  const text = normalize(
    `${room.name || ""} ${room.category || ""} ${room.subtitle || ""}`
  );

  if (
    ["anandam", "saubhagyam", "aishwaryam", "shanti", "vaibhav"].some((x) =>
      text.includes(x)
    )
  ) return "vaibhav";

  if (["bataynam", "prakriti", "balcony"].some((x) => text.includes(x))) {
    return "balcony";
  }

  if (["vishramam", "atithyam", "standard"].some((x) => text.includes(x))) {
    return "standard";
  }

  const category = normalize(room.category || "");
  return ["standard", "balcony", "vaibhav"].includes(category)
    ? category
    : "other";
};

const getCategoryLabel = (room) => {
  const category = getCategory(room);
  if (category === "standard") return "Standard Room | स्टैंडर्ड कमरा";
  if (category === "balcony") return "Balcony Deluxe | बालकनी डीलक्स";
  if (category === "vaibhav") return "Vaibhav AC Deluxe | वैभव एसी डीलक्स";
  return "Comfortable Room | आरामदायक कमरा";
};

const getImages = (room) => {
  const source = Array.isArray(room.images)
    ? room.images
    : Array.isArray(room.photos)
      ? room.photos
      : [];

  const images = source
    .map((item) =>
      typeof item === "string" ? item : item?.url || item?.secure_url || ""
    )
    .filter(Boolean);

  if (images.length) return images;
  return room.image ? [room.image] : [];
};

const formatPrice = (price) => {
  if (price === undefined || price === null || price === "") {
    return "Check Price | कीमत जानें";
  }

  const amount = Number(price);
  if (!Number.isFinite(amount)) return "Check Price | कीमत जानें";

  return new Intl.NumberFormat("hi-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

const optimizeImage = (url, width = 900) => {
  if (!url || typeof url !== "string") return "";
  if (!url.includes("res.cloudinary.com") || url.includes("/f_auto,")) {
    return url;
  }

  return url.replace(
    "/upload/",
    `/upload/f_auto,q_auto,w_${width},c_limit/`
  );
};

const facilityTranslations = [
  [/wi.?fi|internet/i, "Wi-Fi | वाई-फाई"],
  [/\btv\b|television/i, "TV | टेलीविज़न"],
  [/\bac\b|air.?condition/i, "Air Conditioner | एसी"],
  [/bath|attached bathroom/i, "Attached Bathroom | अटैच बाथरूम"],
  [/hot water|geyser/i, "Hot Water | गर्म पानी"],
  [/coffee/i, "Coffee | कॉफी"],
  [/tea/i, "Tea | चाय"],
  [/bed/i, "Comfortable Bed | आरामदायक बेड"],
  [/parking/i, "Parking | पार्किंग"],
  [/room service/i, "Room Service | रूम सर्विस"],
  [/balcony/i, "Balcony | बालकनी"],
  [/fan/i, "Fan | पंखा"],
];

const translateFacility = (name = "") => {
  const match = facilityTranslations.find(([pattern]) =>
    pattern.test(String(name))
  );
  return match ? match[1] : name;
};

const getFacilityIcon = (name = "") => {
  const value = String(name).toLowerCase();
  if (value.includes("wifi") || value.includes("internet")) return Wifi;
  if (value.includes("tv")) return Tv;
  if (value.includes("ac") || value.includes("air")) return Wind;
  if (value.includes("bath") || value.includes("water")) return Bath;
  if (value.includes("coffee") || value.includes("tea")) return Coffee;
  if (value.includes("bed")) return BedDouble;
  return CheckCircle2;
};

const getFacilities = (room) => {
  if (!Array.isArray(room.facilities)) return [];
  return room.facilities
    .map((item) => typeof item === "string" ? item : item?.name)
    .filter(Boolean);
};

const getGuestText = (room) => {
  const value = room.guests || room.maxGuests || 2;
  return typeof value === "number"
    ? `${value} Guests | ${value} मेहमान`
    : value;
};

const getBedText = (room) => {
  const value = room.beds;
  if (!value) return "Comfortable Bed | आरामदायक बेड";

  const text = String(value);
  const lower = text.toLowerCase();

  if (lower.includes("double")) return "Double Bed | डबल बेड";
  if (lower.includes("single")) return "Single Bed | सिंगल बेड";
  if (lower.includes("king")) return "King Size Bed | किंग साइज़ बेड";
  if (lower.includes("queen")) return "Queen Size Bed | क्वीन साइज़ बेड";
  return text;
};

// ================= ROOM CARD =================

function RoomCard({ room, index }) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  const images = useMemo(() => getImages(room), [room]);
  const facilities = useMemo(() => getFacilities(room), [room]);

  const roomId = room.roomId || room._id;
  const image = images[photoIndex];

  useEffect(() => {
    setPhotoIndex(0);
    setImageError(false);
  }, [roomId]);

  const changePhoto = (direction) => {
    if (images.length < 2) return;
    setImageError(false);
    setPhotoIndex(
      (current) => (current + direction + images.length) % images.length
    );
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.2) }}
      className="group overflow-hidden rounded-[26px] border border-[#E8E4D9] bg-white shadow-[0_8px_30px_rgba(32,59,45,0.055)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_18px_45px_rgba(32,59,45,0.13)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE9E0]">
        {image && !imageError ? (
          <AnimatePresence mode="wait">
            <motion.img
              key={image}
              src={optimizeImage(image)}
              alt={room.name || "Homestay Room"}
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </AnimatePresence>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-[#92998D]">
            <ImageIcon size={38} strokeWidth={1.2} />
            <span className="text-xs">
              {images.length
                ? "Photo unavailable | फोटो उपलब्ध नहीं है"
                : "Photos coming soon | फोटो जल्द जोड़ी जाएगी"}
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#14251B]/75 via-transparent to-black/20" />

        <div className="absolute left-4 top-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#203B2D]/85 px-3 py-2 text-[10px] font-bold text-white backdrop-blur-md">
            <Sparkles size={12} className="text-[#E3C38A]" />
            {room.badge || getCategoryLabel(room)}
          </span>
        </div>

        {images.length > 1 && (
          <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-[10px] font-medium text-white backdrop-blur-md">
            <ImageIcon size={12} />
            {photoIndex + 1} / {images.length}
          </span>
        )}

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => changePhoto(-1)}
              aria-label="Previous photo | पिछली फोटो"
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/90 text-[#294735] shadow-lg transition hover:bg-white"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => changePhoto(1)}
              aria-label="Next photo | अगली फोटो"
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/90 text-[#294735] shadow-lg transition hover:bg-white"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}

        <div className="absolute bottom-4 left-4 right-16">
          <p className="text-[9px] font-semibold tracking-[0.18em] text-[#E8C98F]">
            SHREE HARI HAR KRIPA HOME STAY
          </p>
          <p className="mt-1 font-serif text-xl font-semibold text-white sm:text-2xl">
            {room.name || "आरामदायक कमरा"}
          </p>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <p className="min-h-[44px] text-xs leading-6 text-[#777F73]">
          {room.description ||
            "Enjoy a comfortable stay near Khajuraho. खजुराहो के पास शांत वातावरण में आरामदायक ठहराव का आनंद लें।"}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-[#F8F7F2] p-3">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#A78348]">
              <Users size={16} />
            </span>
            <div>
              <p className="text-[9px] text-[#9A9C92]">
                Guest Capacity | अधिकतम क्षमता
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#425847]">
                {getGuestText(room)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#A78348]">
              <BedDouble size={16} />
            </span>
            <div>
              <p className="text-[9px] text-[#9A9C92]">
                Bed Type | बिस्तर
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#425847]">
                {getBedText(room)}
              </p>
            </div>
          </div>

          {room.size && (
            <div className="col-span-2 flex items-center gap-2 border-t border-[#EAE7DD] pt-2">
              <Maximize2 size={14} className="text-[#A78348]" />
              <span className="text-[11px] text-[#657064]">
                Room Size | कमरे का आकार: {room.size}
              </span>
            </div>
          )}
        </div>

        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[10px] font-bold text-[#858B7F]">
              Room Amenities | कमरे की सुविधाएँ
            </p>
            <Leaf size={14} className="text-[#B18A4A]" />
          </div>

          <div className="flex min-h-[30px] flex-wrap gap-1.5">
            {facilities.length > 0 ? (
              facilities.slice(0, 4).map((facility, i) => {
                const Icon = getFacilityIcon(facility);
                return (
                  <span
                    key={`${facility}-${i}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#EDEAE1] bg-white px-2.5 py-2 text-[10px] text-[#687568]"
                  >
                    <Icon size={12} className="text-[#A78348]" />
                    {translateFacility(facility)}
                  </span>
                );
              })
            ) : (
              <span className="text-[10px] text-[#999B91]">
                Contact us for amenities | सुविधाओं की जानकारी के लिए संपर्क करें
              </span>
            )}
          </div>
        </div>

        <div className="mt-5 flex items-end justify-between gap-2 border-t border-[#EEECE5] pt-4">
          <div>
            <p className="text-[10px] font-semibold text-[#999B91]">
              Price per Night | प्रति रात किराया
            </p>
            <p className="mt-1 font-serif text-2xl font-bold leading-none text-[#294735]">
              {formatPrice(room.price)}
            </p>
          </div>

          <span
            className={`mb-0.5 inline-flex items-center gap-1 rounded-full px-3 py-2 text-[10px] font-semibold ${
              room.isAvailable === false
                ? "bg-red-50 text-red-600"
                : "bg-[#EFF5ED] text-[#5E805C]"
            }`}
          >
            <CheckCircle2 size={12} />
            {room.isAvailable === false
              ? "Not Available | उपलब्ध नहीं"
              : "Available | उपलब्ध"}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-[0.9fr_1.1fr] gap-2">
          <Link
            to={`/rooms/${roomId}`}
            className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[#294735]/25 px-2 text-[11px] font-bold text-[#294735] transition hover:border-[#294735] hover:bg-[#F5F3EC]"
          >
            <Eye size={14} />
            View Details | पूरी जानकारी
          </Link>

          <Link
            to={`/booking?room=${roomId}`}
            onClick={(event) => {
              if (room.isAvailable === false) event.preventDefault();
            }}
            aria-disabled={room.isAvailable === false}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-xl px-2 text-[11px] font-bold shadow-sm transition ${
              room.isAvailable === false
                ? "cursor-not-allowed bg-gray-300 text-gray-600"
                : "bg-[#294735] text-white hover:bg-[#A78348]"
            }`}
          >
            Book This Room | कमरा बुक करें
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

// ================= SECTION HEADING =================

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      <p className="text-[10px] font-bold tracking-[0.22em] text-[#A78348]">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#294735] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-xl text-sm leading-7 text-[#83897C]">
          {description}
        </p>
      )}
    </div>
  );
}

// ================= MAIN ROOMS PAGE =================

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  const fetchRooms = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/rooms`);

      if (!response.ok) {
        throw new Error("Unable to load rooms | कमरों की जानकारी नहीं मिल पाई।");
      }

      const result = await response.json();

      const data = Array.isArray(result)
        ? result
        : Array.isArray(result.rooms)
          ? result.rooms
          : Array.isArray(result.data)
            ? result.data
            : Array.isArray(result.data?.rooms)
              ? result.data.rooms
              : [];

      setRooms(data);
    } catch (err) {
      console.error("Rooms API Error:", err);
      setError(
        err.message || "Something went wrong | कृपया दोबारा प्रयास करें।"
      );
      setRooms([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms, retry]);

  const groupedRooms = useMemo(() => {
    const groups = {
      standard: [],
      balcony: [],
      vaibhav: [],
      other: [],
    };

    rooms.forEach((room) => {
      const category = getCategory(room);
      groups[groups[category] ? category : "other"].push(room);
    });

    return groups;
  }, [rooms]);

  const visibleRooms =
    selectedCategory === "all"
      ? [
          ...groupedRooms.standard,
          ...groupedRooms.balcony,
          ...groupedRooms.vaibhav,
          ...groupedRooms.other,
        ]
      : groupedRooms[selectedCategory] || [];

  const availableCount = rooms.filter(
    (room) => room.isAvailable !== false
  ).length;

  return (
    <>
      <Navbar />

      <main className="min-h-screen overflow-hidden bg-[#FAF9F5] text-[#294735]">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#203B2D]">
          <div className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full border border-[#D7B77C]/10" />
          <div className="pointer-events-none absolute -right-10 -top-20 h-[300px] w-[300px] rounded-full border border-[#D7B77C]/10" />
          <div className="pointer-events-none absolute bottom-[-160px] left-[35%] h-[330px] w-[330px] rounded-full bg-[#D7B77C]/[0.05] blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D7B77C]/25 bg-white/[0.06] px-4 py-2 text-[10px] font-bold tracking-[0.12em] text-[#E3C38A]">
                <Sparkles size={13} />
                SHREE HARI HAR KRIPA HOME STAY
              </div>

              <h1 className="mt-7 max-w-2xl font-serif text-[38px] font-semibold leading-[1.18] text-white sm:text-5xl lg:text-6xl">
                A Peaceful Stay,
                <br />
                <span className="text-[#D7B77C]">
                  सुकून और अपनापन भरा एहसास।
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
                Choose a comfortable room for your stay. अपने लिए चुनें एक
                आरामदायक कमरा। आत्मीय मेहमाननवाज़ी, शांत वातावरण और खजुराहो के
                पास यादगार ठहराव का आनंद लें।
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#room-list"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#D7B77C] px-6 text-xs font-bold text-[#203B2D] shadow-lg transition hover:-translate-y-0.5 hover:bg-white"
                >
                  Explore Rooms | कमरे देखें
                  <ArrowRight size={15} />
                </a>

                <Link
                  to="/contact"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/25 px-6 text-xs font-semibold text-white transition hover:bg-white/10"
                >
                  Contact Us | संपर्क करें
                  <Phone size={14} />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative hidden lg:block"
            >
              <div className="rounded-[30px] border border-white/15 bg-white/[0.06] p-8 backdrop-blur-sm">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D7B77C]/15 text-[#D7B77C]">
                  <Leaf size={28} />
                </div>

                <p className="mt-6 font-serif text-3xl font-semibold text-white">
                  Comfort Like Home | घर जैसा आराम
                </p>

                <p className="mt-3 text-sm leading-7 text-white/60">
                  आरामदायक कमरे, साफ-सुथरा वातावरण और आपकी सुविधा का पूरा ध्यान।
                  यहाँ हर मेहमान का स्वागत अपनेपन के साथ किया जाता है।
                </p>

                <div className="mt-7 border-t border-white/10 pt-6">
                  <div className="flex items-center gap-3">
                    <MapPin size={19} className="text-[#D7B77C]" />
                    <div>
                      <p className="text-[10px] tracking-[0.15em] text-white/45">
                        OUR LOCATION | हमारा पता
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        बमीठा, खजुराहो के पास
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-5 flex items-center gap-3 rounded-2xl bg-[#F8F5EC] px-5 py-4 shadow-xl">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAE5D7] text-[#A78348]">
                  <ShieldCheck size={21} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#294735]">
                    Warm Hospitality | आत्मीय मेहमाननवाज़ी
                  </p>
                  <p className="mt-1 text-[10px] text-[#85897D]">
                    A comfortable stay | आरामदायक ठहराव
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section className="relative z-10 mx-auto -mt-1 max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-3 divide-x divide-[#EAE6DC] rounded-2xl border border-[#EAE6DC] bg-white px-2 py-5 shadow-[0_8px_30px_rgba(32,59,45,0.05)] sm:px-8 sm:py-6">
            <div className="flex items-center justify-center gap-2 sm:gap-3">
              <BedDouble size={21} className="shrink-0 text-[#A78348]" />
              <div>
                <p className="text-base font-bold text-[#294735] sm:text-xl">
                  {loading ? "…" : availableCount}
                </p>
                <p className="text-[8px] text-[#8C9186] sm:text-[10px]">
                  Available Rooms | उपलब्ध कमरे
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 sm:gap-3">
              <ShieldCheck size={21} className="shrink-0 text-[#A78348]" />
              <div>
                <p className="text-xs font-bold text-[#294735] sm:text-sm">
                  Comfort | आराम
                </p>
                <p className="text-[8px] text-[#8C9186] sm:text-[10px]">
                  & Facilities | और सुविधाएँ
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 sm:gap-3">
              <MapPin size={21} className="shrink-0 text-[#A78348]" />
              <div>
                <p className="text-xs font-bold text-[#294735] sm:text-sm">
                  Khajuraho | खजुराहो
                </p>
                <p className="text-[8px] text-[#8C9186] sm:text-[10px]">
                  Nearby Location | नज़दीकी स्थान
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ROOMS SECTION */}
        <section
          id="room-list"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-20 pt-16 sm:px-8 sm:pt-24"
        >
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="OUR ROOMS | हमारे कमरे"
              title="Choose Your Perfect Stay | अपने ठहराव के लिए सही कमरा चुनें।"
              description="Explore room photos, amenities and pricing. कमरों की तस्वीरें, सुविधाएँ और किराया देखकर अपनी पसंद का कमरा चुनें।"
            />

            <div className="flex items-center gap-2 text-[11px] text-[#85897D]">
              <Star size={15} className="fill-[#C19A58] text-[#C19A58]" />
              <span>Comfortable Rooms | आरामदायक कमरे और आत्मीय सेवा</span>
            </div>
          </div>

          {/* CATEGORY FILTER */}
          <div className="mt-9 flex gap-2 overflow-x-auto border-b border-[#E9E5DA] pb-4">
            {categories.map((category) => {
              const active = selectedCategory === category.id;
              const count =
                category.id === "all"
                  ? rooms.length
                  : groupedRooms[category.id]?.length || 0;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  aria-pressed={active}
                  className={`flex shrink-0 items-center gap-2 rounded-xl border px-4 py-3 text-[11px] font-bold transition-all ${
                    active
                      ? "border-[#294735] bg-[#294735] text-white shadow-md"
                      : "border-[#EAE6DC] bg-white text-[#687568] hover:border-[#294735]/40 hover:bg-[#F5F3EC]"
                  }`}
                >
                  {category.label}
                  <span
                    className={`rounded-md px-1.5 py-1 text-[9px] ${
                      active
                        ? "bg-white/15 text-white"
                        : "bg-[#F1EFE8] text-[#7E8578]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mb-6 mt-6 flex items-center justify-between">
            <p className="text-[11px] text-[#85897D]">
              {loading
                ? "Loading rooms… | कमरों की जानकारी लोड हो रही है…"
                : `${visibleRooms.length} Rooms | कमरे दिखाए जा रहे हैं`}
            </p>
            <span className="rounded-full bg-[#F0EEE6] px-3 py-1.5 text-[10px] font-semibold text-[#687568]">
              {categories.find((item) => item.id === selectedCategory)?.label}
            </span>
          </div>

          {/* LOADING */}
          {loading && (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-[#EAE6DC] bg-white">
              <LoaderCircle
                size={36}
                className="animate-spin text-[#A78348]"
              />
              <p className="mt-4 text-sm font-semibold text-[#294735]">
                Preparing Rooms | आपके लिए कमरे तैयार किए जा रहे हैं
              </p>
              <p className="mt-2 text-xs text-[#92958B]">
                Please wait… | कृपया प्रतीक्षा करें…
              </p>
            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-red-100 bg-white px-5 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-400">
                <AlertCircle size={27} />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-[#294735]">
                Unable to Load Rooms | कमरे लोड नहीं हो पाए
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-[#85887D]">
                {error}
              </p>
              <button
                type="button"
                onClick={() => setRetry((value) => value + 1)}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#294735] px-6 py-3 text-xs font-bold text-white transition hover:bg-[#A78348]"
              >
                <RefreshCw size={14} />
                Try Again | दोबारा प्रयास करें
              </button>
            </div>
          )}

          {/* NO ROOMS */}
          {!loading && !error && rooms.length === 0 && (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-[#EAE6DC] bg-white px-5 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F2EFE6] text-[#A78348]">
                <BedDouble size={30} />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold">
                Room Details Coming Soon | कमरों की जानकारी जल्द उपलब्ध होगी
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-[#85887D]">
                For booking details, contact us. बुकिंग और कमरों की जानकारी के
                लिए हमसे संपर्क करें।
              </p>
              <Link
                to="/contact"
                className="mt-6 rounded-xl bg-[#294735] px-6 py-3 text-xs font-bold text-white transition hover:bg-[#A78348]"
              >
                Contact Us | संपर्क करें
              </Link>
            </div>
          )}

          {/* ROOM LIST */}
          {!loading && !error && rooms.length > 0 && (
            <>
              {visibleRooms.length > 0 ? (
                <motion.div
                  layout
                  className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3"
                >
                  <AnimatePresence mode="popLayout">
                    {visibleRooms.map((room, index) => (
                      <RoomCard
                        key={room._id || room.roomId}
                        room={room}
                        index={index}
                      />
                    ))}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <div className="rounded-3xl border border-[#EAE6DC] bg-white px-5 py-16 text-center">
                  <BedDouble
                    size={34}
                    className="mx-auto text-[#A78348]"
                  />
                  <h3 className="mt-4 font-serif text-2xl font-semibold">
                    No Room Found | इस श्रेणी में कमरा नहीं मिला
                  </h3>
                  <p className="mt-2 text-sm text-[#85887D]">
                    Please select another category | कृपया दूसरी श्रेणी चुनें।
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("all")}
                    className="mt-5 rounded-xl bg-[#294735] px-6 py-3 text-xs font-bold text-white"
                  >
                    View All Rooms | सभी कमरे देखें
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        {/* EXPERIENCE SECTION */}
        <section className="border-y border-[#EAE6DC] bg-[#F2F0E8]">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-20">
            <div>
              <SectionHeading
                eyebrow="MORE THAN A STAY | सिर्फ ठहराव से बढ़कर"
                title="Make Your Khajuraho Trip Memorable | खजुराहो की यात्रा को यादगार बनाएँ।"
                description="Explore the beauty and heritage of Khajuraho. खजुराहो की खूबसूरती और विरासत को करीब से जानें। आपकी यात्रा को आरामदायक बनाने के लिए हमारी सेवाएँ आपके साथ हैं।"
              />
              <Link
                to="/services"
                className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[#294735] transition hover:text-[#A78348]"
              >
                Explore Our Services | हमारी सेवाएँ देखें
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  icon: Leaf,
                  title: "Peaceful Environment | शांत वातावरण",
                  desc: "Relax in a peaceful atmosphere. सुकून भरे माहौल में आराम करें।",
                },
                {
                  icon: MapPin,
                  title: "Great Location | बेहतरीन स्थान",
                  desc: "Near Khajuraho attractions. खजुराहो के दर्शनीय स्थलों के पास।",
                },
                {
                  icon: ShieldCheck,
                  title: "Warm Welcome | आत्मीय स्वागत",
                  desc: "Special care for every guest. हर मेहमान के लिए खास देखभाल।",
                },
                {
                  icon: Coffee,
                  title: "Guest Comfort | मेहमानों की सुविधा",
                  desc: "A comfortable and memorable experience. आरामदायक अनुभव।",
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.07 }}
                    className="rounded-2xl border border-[#E6E2D7] bg-white p-4 sm:p-5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3F0E7] text-[#A78348]">
                      <Icon size={19} />
                    </div>
                    <h3 className="mt-4 text-sm font-bold text-[#294735]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-[#85897D]">
                      {item.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* BOTTOM BOOKING SECTION */}
        <section className="relative overflow-hidden bg-[#203B2D] px-5 py-16 text-center text-white sm:py-20">
          <div className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full border border-[#D7B77C]/10" />
          <div className="pointer-events-none absolute -right-24 -bottom-28 h-80 w-80 rounded-full border border-[#D7B77C]/10" />

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D7B77C]/15 text-[#D7B77C]">
              <CalendarDays size={22} />
            </div>

            <p className="mt-5 text-[10px] font-bold tracking-[0.2em] text-[#D7B77C]">
              PLAN YOUR VISIT | अपनी यात्रा की योजना बनाएँ
            </p>

            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
              Your Peaceful Stay Awaits | आपका सुकून भरा ठहराव आपका इंतज़ार कर रहा है।
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/65">
              Choose your favourite room and contact us for availability and
              booking. अपना पसंदीदा कमरा चुनें और उपलब्धता तथा बुकिंग की जानकारी
              के लिए हमसे संपर्क करें।
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/booking"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#D7B77C] px-7 text-xs font-bold text-[#203B2D] transition hover:-translate-y-0.5 hover:bg-white"
              >
                Book Your Stay | अभी बुकिंग करें
                <CalendarDays size={15} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 px-7 text-xs font-semibold text-white transition hover:bg-white/10"
              >
                Contact Us | हमसे संपर्क करें
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}