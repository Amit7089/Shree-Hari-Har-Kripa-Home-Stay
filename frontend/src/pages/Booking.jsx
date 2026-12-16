
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  UserRound,
  Phone,
  Mail,
  MapPin,
  CalendarDays,
  Users,
  BedDouble,
  Clock,
  MessageSquare,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Globe,
  CheckCircle2,
  Hotel,
  Heart,
  Sparkles,
  LoaderCircle,
  AlertCircle,
  ChevronDown,
  CalendarCheck,
  CreditCard,
} from "lucide-react";

import Navbar from "../components/common/Navbar";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const OWNER_WHATSAPP_NUMBER = "919893520532";

const today = new Date().toISOString().split("T")[0];
const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

const inputClass =
  "w-full rounded-xl border border-[#E7E8DF] bg-[#FCFCFA] px-4 py-3.5 text-sm text-[#294735] outline-none transition duration-200 placeholder:text-gray-400 focus:border-[#B58A45] focus:bg-white focus:ring-4 focus:ring-[#B58A45]/10 disabled:cursor-not-allowed disabled:opacity-60";

const labelClass = "mb-2 block text-sm font-semibold text-[#294735]";

function Field({ label, icon: Icon, children }) {
  return (
    <div className="min-w-0">
      <label className={labelClass}>
        {label} <span className="text-red-500">*</span>
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            size={17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#B58A45]"
          />
        )}
        {children}
      </div>
    </div>
  );
}

function SectionTitle({ number, title, subtitle, icon: Icon }) {
  return (
    <div className="mb-7 flex items-start gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#294735] text-white shadow-lg shadow-[#294735]/10">
        <Icon size={21} />
      </div>

      <div className="pt-0.5">
        <div className="mb-1 flex items-center gap-2">
          <span className="text-xs font-bold tracking-widest text-[#B58A45]">
            {number}
          </span>

          <h2 className="text-lg font-bold text-[#294735] md:text-xl">
            {title}
          </h2>
        </div>

        <p className="text-xs leading-5 text-gray-500 md:text-sm">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

function formatDate(date) {
  if (!date) return "Not selected";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function Booking() {
  const [searchParams] = useSearchParams();
  const initialRoom = searchParams.get("room") || "";

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    gender: "",
    nationality: "Indian",
    country: "India",
    address: "",
    room: initialRoom,
    adults: "2",
    children: "0",
    checkIn: "",
    checkOut: "",
    arrivalTime: "",
    purpose: "Leisure / Tourism",
    specialRequest: "",
    agree: false,
  });

  const [rooms, setRooms] = useState([]);
  const [roomsLoading, setRoomsLoading] = useState(true);
  const [roomsError, setRoomsError] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [bookingReference, setBookingReference] = useState("");

  // FETCH ROOMS
  useEffect(() => {
    let isMounted = true;

    const fetchRooms = async () => {
      try {
        setRoomsLoading(true);
        setRoomsError("");

        const response = await fetch(`${API_BASE_URL}/api/rooms`);
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load rooms.");
        }

        const availableRooms = Array.isArray(result.rooms)
          ? result.rooms
          : [];

        if (isMounted) {
          setRooms(availableRooms);

          setForm((prev) => {
            if (!prev.room) return prev;

            const matchingRoom = availableRooms.find(
              (room) =>
                String(room.roomId || room._id) === String(prev.room) ||
                String(room._id) === String(prev.room)
            );

            return matchingRoom
              ? {
                  ...prev,
                  room: String(
                    matchingRoom.roomId || matchingRoom._id
                  ),
                }
              : {
                  ...prev,
                  room: "",
                };
          });
        }
      } catch (error) {
        if (isMounted) {
          setRoomsError(error.message || "Unable to load rooms.");
        }
      } finally {
        if (isMounted) {
          setRoomsLoading(false);
        }
      }
    };

    fetchRooms();

    return () => {
      isMounted = false;
    };
  }, []);

  const selectedRoom = rooms.find(
    (room) =>
      String(room.roomId || room._id) === String(form.room) ||
      String(room._id) === String(form.room)
  );

  const nights =
    form.checkIn && form.checkOut
      ? Math.ceil(
          (new Date(`${form.checkOut}T00:00:00`) -
            new Date(`${form.checkIn}T00:00:00`)) /
            (1000 * 60 * 60 * 24)
        )
      : 0;

  const total =
    selectedRoom && nights > 0
      ? Number(selectedRoom.price || 0) * nights
      : 0;

  const update = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // SUBMIT BOOKING
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return;

    setErrorMessage("");

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setErrorMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (
      !form.checkIn ||
      !form.checkOut ||
      form.checkOut <= form.checkIn
    ) {
      setErrorMessage("Check-out date must be after check-in date.");
      return;
    }

    if (form.checkIn < today) {
      setErrorMessage("Please select a valid future check-in date.");
      return;
    }

    if (roomsLoading) {
      setErrorMessage("Please wait while room details are loading.");
      return;
    }

    if (!selectedRoom) {
      setErrorMessage("Please select a valid room.");
      return;
    }

    if (
      Number(form.adults) + Number(form.children) >
      Number(selectedRoom.maxGuests || 100)
    ) {
      setErrorMessage(
        `This room allows a maximum of ${selectedRoom.maxGuests} guests.`
      );
      return;
    }

    if (!form.agree) {
      setErrorMessage("Please accept the booking enquiry terms.");
      return;
    }

    const bookingData = {
      name: form.name.trim(),
      phone: form.phone,
      email: form.email.trim(),
      gender:
        form.gender === "Prefer not to say" ? "" : form.gender,
      nationality: form.nationality,
      country: form.country.trim(),
      address: form.address.trim(),

      room: selectedRoom.roomId || selectedRoom._id,
      roomName: selectedRoom.name,
      pricePerNight: Number(selectedRoom.price || 0),

      adults: Number(form.adults),
      children: Number(form.children),

      checkIn: form.checkIn,
      checkOut: form.checkOut,
      arrivalTime: form.arrivalTime,
      purpose: form.purpose,
      specialRequest: form.specialRequest.trim(),
    };

    try {
      setSubmitting(true);

      const response = await fetch(`${API_BASE_URL}/api/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to submit booking enquiry."
        );
      }

      setBookingReference(result.booking?._id || "");
      setSubmitted(true);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (error) {
      console.error("Booking API Error:", error);

      setErrorMessage(
        error.message ||
          "Unable to connect to the server. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // WHATSAPP MESSAGE
  const whatsappMessage = `
🔔 NEW BOOKING REQUEST

🏨 SHREE HARI HAR KRIPA HOME STAY

Booking ID: ${bookingReference || "N/A"}

👤 GUEST DETAILS
Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}

🛏️ ROOM DETAILS
Room: ${selectedRoom?.name || "N/A"}
Price Per Night: ₹${Number(
    selectedRoom?.price || 0
  ).toLocaleString("en-IN")}

📅 STAY DETAILS
Check-in: ${form.checkIn}
Check-out: ${form.checkOut}
Total Nights: ${nights}

👥 GUESTS
Adults: ${form.adults}
Children: ${form.children}
Total Guests: ${Number(form.adults) + Number(form.children)}

💰 ESTIMATED TOTAL
₹${total.toLocaleString("en-IN")}

🕒 Arrival Time: ${form.arrivalTime || "Not specified"}
Purpose: ${form.purpose}

📝 Special Request:
${form.specialRequest || "None"}

Please contact the guest and confirm room availability.

Thank you.
`;

  const whatsappLink = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  // SUCCESS SCREEN
  if (submitted) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-[85vh] items-center justify-center bg-[#FAF9F5] px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-[#EEEAE0] bg-white p-7 text-center shadow-[0_20px_60px_rgba(36,60,43,0.10)] sm:p-10"
          >
            <div className="absolute left-0 top-0 h-2 w-full bg-gradient-to-r from-[#294735] via-[#D7B77C] to-[#294735]" />

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-700">
              <CheckCircle2 size={43} />
            </div>

            <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.25em] text-[#B58A45]">
              SHREE HARI HAR KRIPA HOME STAY
            </p>

            <h1 className="mt-3 font-serif text-3xl text-[#294735] sm:text-4xl">
              Enquiry Submitted!
            </h1>

            <p className="mt-4 text-sm leading-7 text-gray-500">
              Thank you for choosing our home stay. Your booking enquiry
              has been successfully received. Our property team will
              verify availability and contact you.
            </p>

            {bookingReference && (
              <div className="mt-6 rounded-2xl border border-[#EEEAE0] bg-[#F8F8F3] p-5">
                <p className="text-xs text-gray-500">
                  Your Booking Reference
                </p>

                <p className="mt-2 break-all text-sm font-bold text-[#294735]">
                  {bookingReference}
                </p>
              </div>
            )}

            <div className="mt-7 rounded-2xl bg-[#F7F6F0] p-4 text-left">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#B58A45]">
                  <Hotel size={22} />
                </div>

                <div>
                  <p className="text-sm font-bold text-[#294735]">
                    {selectedRoom?.name || "Your Selected Room"}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    {formatDate(form.checkIn)} – {formatDate(form.checkOut)}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-[#25D366] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-green-600/20 transition hover:-translate-y-0.5 hover:bg-[#1FBD5A]"
            >
              <MessageCircle size={22} />
              Notify Owner on WhatsApp
            </a>

            <p className="mt-3 text-xs leading-5 text-gray-400">
              Click the button to share your booking request with the
              property owner.
            </p>

            <Link
              to="/"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#294735] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#20392B]"
            >
              Back to Home
              <ArrowRight size={17} />
            </Link>

            <p className="mt-6 text-xs text-gray-400">
              Your reservation is not confirmed until the property
              verifies availability.
            </p>
          </motion.div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#FAF9F5] pb-16">

        {/* HERO */}
        <section className="relative overflow-hidden bg-[#20392B] px-4 py-12 text-white md:py-16">
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-8 -top-20 h-60 w-60 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[#B58A45]/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <Link
              to="/rooms"
              className="mb-8 inline-flex items-center gap-2 text-xs font-medium text-white/70 transition hover:text-[#D7B77C]"
            >
              <ArrowLeft size={16} />
              Back to Rooms
            </Link>

            <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
              <div>
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#D7B77C]">
                  <Sparkles size={15} />
                  YOUR STAY STARTS HERE
                </p>

                <h1 className="font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
                  Complete Your
                  <span className="block italic text-[#D7B77C]">
                    Booking
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-sm leading-7 text-white/65">
                  Share a few details with us and take the first step
                  towards a comfortable and peaceful stay.
                </p>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#B58A45] text-white">
                  <Hotel size={23} />
                </div>

                <div>
                  <p className="text-sm font-bold">
                    Premium Hospitality
                  </p>

                  <p className="mt-1 text-xs text-white/60">
                    Bamitha, Madhya Pradesh
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BOOKING CONTENT */}
        <div className="mx-auto grid max-w-7xl items-start gap-7 px-4 py-8 sm:px-6 md:py-12 lg:grid-cols-[1fr_360px] lg:gap-8">

          {/* LEFT FORM */}
          <form onSubmit={handleSubmit} className="min-w-0 space-y-6">

            {/* GUEST INFORMATION */}
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl border border-[#EEEAE0] bg-white p-5 shadow-[0_5px_25px_rgba(36,60,43,0.04)] sm:p-8"
            >
              <SectionTitle
                number="01"
                title="Guest Information"
                subtitle="Tell us a little about yourself"
                icon={UserRound}
              />

              <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
                <Field label="Full Name" icon={UserRound}>
                  <input
                    className={`${inputClass} pl-11`}
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    autoComplete="name"
                    required
                  />
                </Field>

                <Field label="Mobile Number" icon={Phone}>
                  <input
                    className={`${inputClass} pl-11`}
                    type="tel"
                    maxLength={10}
                    inputMode="numeric"
                    placeholder="Enter 10-digit mobile number"
                    value={form.phone}
                    onChange={(e) =>
                      update(
                        "phone",
                        e.target.value.replace(/\D/g, "").slice(0, 10)
                      )
                    }
                    autoComplete="tel"
                    required
                  />
                </Field>

                <Field label="Email Address" icon={Mail}>
                  <input
                    className={`${inputClass} pl-11`}
                    type="email"
                    placeholder="example@email.com"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    autoComplete="email"
                    required
                  />
                </Field>

                <Field label="Gender" icon={UserRound}>
                  <select
                    className={`${inputClass} pl-11`}
                    value={form.gender}
                    onChange={(e) => update("gender", e.target.value)}
                    required
                  >
                    <option value="">Select gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                    <option>Prefer not to say</option>
                  </select>
                </Field>

                <Field label="Nationality" icon={Globe}>
                  <select
                    className={`${inputClass} pl-11`}
                    value={form.nationality}
                    onChange={(e) => {
                      update("nationality", e.target.value);

                      update(
                        "country",
                        e.target.value === "Indian" ? "India" : ""
                      );
                    }}
                    required
                  >
                    <option value="Indian">Indian</option>
                    <option value="Foreign National">
                      Foreign National
                    </option>
                  </select>
                </Field>

                <Field label="Country of Residence" icon={MapPin}>
                  <input
                    className={`${inputClass} pl-11`}
                    placeholder="Enter country"
                    value={form.country}
                    onChange={(e) => update("country", e.target.value)}
                    required
                  />
                </Field>

                <div className="sm:col-span-2">
                  <Field label="Full Residential Address" icon={MapPin}>
                    <textarea
                      rows={3}
                      className={inputClass}
                      placeholder="House number, street, city, state and PIN code"
                      value={form.address}
                      onChange={(e) => update("address", e.target.value)}
                      autoComplete="street-address"
                      required
                    />
                  </Field>
                </div>
              </div>
            </motion.section>

            {/* STAY DETAILS */}
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="rounded-3xl border border-[#EEEAE0] bg-white p-5 shadow-[0_5px_25px_rgba(36,60,43,0.04)] sm:p-8"
            >
              <SectionTitle
                number="02"
                title="Stay Details"
                subtitle="Choose your room, dates and number of guests"
                icon={Hotel}
              />

              <div className="grid gap-5 sm:grid-cols-2">

                <div className="sm:col-span-2">
                  <Field label="Select Room Type" icon={BedDouble}>
                    <select
                      className={`${inputClass} appearance-none pl-11 pr-10`}
                      value={form.room}
                      onChange={(e) => update("room", e.target.value)}
                      disabled={roomsLoading || rooms.length === 0}
                      required
                    >
                      <option value="">
                        {roomsLoading
                          ? "Loading rooms..."
                          : "Choose your room"}
                      </option>

                      {rooms.map((room) => (
                        <option
                          key={room._id || room.roomId}
                          value={room.roomId || room._id}
                        >
                          {room.name} — ₹
                          {Number(room.price || 0).toLocaleString("en-IN")} / night
                        </option>
                      ))}
                    </select>

                    <ChevronDown
                      size={16}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                  </Field>

                  {roomsError && (
                    <p className="mt-2 text-xs text-red-600">
                      {roomsError}
                    </p>
                  )}

                  {!roomsLoading && !roomsError && rooms.length === 0 && (
                    <p className="mt-2 text-xs text-amber-700">
                      No rooms are currently available. Please contact
                      the property team.
                    </p>
                  )}

                  {selectedRoom && (
                    <div className="mt-4 flex items-center gap-4 rounded-2xl border border-[#EAE5DA] bg-[#F8F8F3] p-3">
                      {selectedRoom.images?.[0] ? (
                        <img
                          src={selectedRoom.images[0]}
                          alt={selectedRoom.name}
                          className="h-16 w-20 shrink-0 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex h-16 w-20 shrink-0 items-center justify-center rounded-xl bg-white text-[#B58A45]">
                          <BedDouble size={25} />
                        </div>
                      )}

                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#294735]">
                          {selectedRoom.name}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {selectedRoom.guests ||
                            `${selectedRoom.maxGuests || 2} Guests`}
                        </p>

                        <p className="mt-1 text-xs font-bold text-[#B58A45]">
                          {`₹${Number(
                            selectedRoom.price || 0
                          ).toLocaleString("en-IN")} / night`}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <Field label="Check-in Date" icon={CalendarDays}>
                  <input
                    className={`${inputClass} pl-11`}
                    type="date"
                    min={today}
                    value={form.checkIn}
                    onChange={(e) => {
                      update("checkIn", e.target.value);

                      if (
                        form.checkOut &&
                        e.target.value >= form.checkOut
                      ) {
                        update("checkOut", "");
                      }
                    }}
                    required
                  />
                </Field>

                <Field label="Check-out Date" icon={CalendarCheck}>
                  <input
                    className={`${inputClass} pl-11`}
                    type="date"
                    min={form.checkIn || today}
                    value={form.checkOut}
                    onChange={(e) => update("checkOut", e.target.value)}
                    required
                  />
                </Field>

                <Field label="Number of Adults" icon={Users}>
                  <select
                    className={`${inputClass} pl-11`}
                    value={form.adults}
                    onChange={(e) => update("adults", e.target.value)}
                    required
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} Adult{n > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Number of Children" icon={Users}>
                  <select
                    className={`${inputClass} pl-11`}
                    value={form.children}
                    onChange={(e) => update("children", e.target.value)}
                    required
                  >
                    {[0, 1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Child" : "Children"}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Expected Arrival Time" icon={Clock}>
                  <input
                    className={`${inputClass} pl-11`}
                    type="time"
                    value={form.arrivalTime}
                    onChange={(e) => update("arrivalTime", e.target.value)}
                    required
                  />
                </Field>

                <Field label="Purpose of Visit" icon={Heart}>
                  <select
                    className={`${inputClass} pl-11`}
                    value={form.purpose}
                    onChange={(e) => update("purpose", e.target.value)}
                    required
                  >
                    <option>Leisure / Tourism</option>
                    <option>Family Visit</option>
                    <option>Business</option>
                    <option>Temple Visit</option>
                    <option>Other</option>
                  </select>
                </Field>
              </div>
            </motion.section>

            {/* ADDITIONAL INFORMATION */}
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="rounded-3xl border border-[#EEEAE0] bg-white p-5 shadow-[0_5px_25px_rgba(36,60,43,0.04)] sm:p-8"
            >
              <SectionTitle
                number="03"
                title="Additional Information"
                subtitle="Share your preferences for a better stay"
                icon={MessageSquare}
              />

              <Field label="Special Requests" icon={MessageSquare}>
                <textarea
                  rows={4}
                  className={inputClass}
                  placeholder="Tell us about any special requirements..."
                  value={form.specialRequest}
                  onChange={(e) =>
                    update("specialRequest", e.target.value)
                  }
                />
              </Field>
            </motion.section>

            {/* TERMS AND SUBMIT */}
            <section className="rounded-3xl border border-[#EEEAE0] bg-white p-5 shadow-sm sm:p-7">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4 accent-[#294735]"
                  checked={form.agree}
                  onChange={(e) => update("agree", e.target.checked)}
                  required
                />

                <span className="text-xs leading-6 text-gray-600">
                  I confirm that all the information provided is correct
                  and understand that my reservation will be confirmed
                  only after the property verifies availability and
                  booking details.{" "}
                  <span className="text-red-500">*</span>
                </span>
              </label>

              {errorMessage && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  <AlertCircle size={18} className="mt-0.5 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting || roomsLoading || rooms.length === 0}
                className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-[#294735] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#294735]/15 transition hover:-translate-y-0.5 hover:bg-[#20392B] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <LoaderCircle size={19} className="animate-spin" />
                    Submitting Enquiry...
                  </>
                ) : (
                  <>
                    Submit Booking Enquiry
                    <ArrowRight size={18} />
                  </>
                )}
              </button>

              <p className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
                <ShieldCheck size={14} />
                No payment is collected at this stage.
              </p>
            </section>
          </form>

          {/* RIGHT BOOKING SUMMARY */}
          <aside className="h-fit lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-3xl border border-[#EEEAE0] bg-white shadow-[0_10px_35px_rgba(36,60,43,0.07)]">

              <div className="relative overflow-hidden bg-[#294735] p-6 text-white">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full border border-white/10" />

                <p className="relative text-[10px] font-bold uppercase tracking-[0.2em] text-[#D7B77C]">
                  YOUR RESERVATION
                </p>

                <h2 className="relative mt-2 font-serif text-3xl">
                  Booking Summary
                </h2>

                <p className="relative mt-2 text-xs text-white/60">
                  Your selected stay details
                </p>
              </div>

              <div className="space-y-5 p-5 sm:p-6">

                {/* SELECTED ROOM */}
                <div className="flex items-center gap-3">
                  {selectedRoom?.images?.[0] ? (
                    <img
                      src={selectedRoom.images[0]}
                      alt={selectedRoom.name}
                      className="h-16 w-16 shrink-0 rounded-xl object-cover"
                    />
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#F5F2E9] text-[#294735]">
                      <BedDouble size={27} />
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                      SELECTED ROOM
                    </p>

                    <h3 className="mt-1 truncate font-bold text-[#294735]">
                      {selectedRoom?.name || "No room selected"}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      {selectedRoom
                        ? `₹${Number(
                            selectedRoom.price || 0
                          ).toLocaleString("en-IN")} / night`
                        : roomsLoading
                          ? "Loading room details..."
                          : "Choose a room to continue"}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 border-y border-dashed border-gray-200 py-5 text-xs">

                  <div className="flex justify-between gap-3">
                    <span className="text-gray-500">Check-in</span>
                    <span className="font-semibold text-[#294735]">
                      {formatDate(form.checkIn)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-gray-500">Check-out</span>
                    <span className="font-semibold text-[#294735]">
                      {formatDate(form.checkOut)}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Duration</span>
                    <span className="font-semibold text-[#294735]">
                      {nights > 0 ? `${nights} Night(s)` : "—"}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Adults</span>
                    <span className="font-semibold text-[#294735]">
                      {form.adults}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Children</span>
                    <span className="font-semibold text-[#294735]">
                      {form.children}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Total Guests</span>
                    <span className="font-semibold text-[#294735]">
                      {Number(form.adults) + Number(form.children)} Guest(s)
                    </span>
                  </div>
                </div>

                {/* PRICE */}
                <div className="rounded-2xl bg-[#F7F6F0] p-4">
                  <p className="text-xs font-medium text-gray-500">
                    Estimated Total
                  </p>

                  <p className="mt-1 text-3xl font-bold text-[#294735]">
                    ₹{total.toLocaleString("en-IN")}
                  </p>

                  <p className="mt-1 text-[10px] text-gray-400">
                    {selectedRoom && nights > 0
                      ? `${nights} night(s) × ${money(selectedRoom.price)}`
                      : "Select room and dates to calculate"}
                  </p>
                </div>

                <p className="text-xs leading-5 text-gray-400">
                  Final room rate and availability will be confirmed
                  by the property.
                </p>

                <div className="rounded-xl border border-[#EEEAE0] bg-white p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#294735]">
                    <ShieldCheck size={18} className="text-[#B58A45]" />
                    Booking Enquiry
                  </div>

                  <p className="mt-2 text-xs leading-5 text-gray-500">
                    Your booking details will be shared with the
                    property team for reservation processing.
                  </p>
                </div>

                <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                  <MapPin size={14} />
                  Bamitha, Madhya Pradesh
                </div>
              </div>
            </div>

            {/* SUPPORT */}
            <div className="mt-4 rounded-2xl border border-[#E9E5D8] bg-[#F0EEE5] p-5">
              <h3 className="font-bold text-[#294735]">
                Need Booking Assistance?
              </h3>

              <p className="mt-2 text-xs leading-5 text-gray-600">
                Contact our property team for booking-related queries.
              </p>

              <a
                href="tel:9893520532"
                className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#294735]"
              >
                <Phone size={16} />
                9893520532
              </a>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
