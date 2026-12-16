
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Quote,
  ArrowUpRight,
  MapPin,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  Heart,
  BedDouble,
  MessageSquare,
  Send,
  UserRound,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  Search,
  RefreshCw,

  ArrowRight,
} from "lucide-react";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const GOOGLE_URL =
  "https://www.google.com/maps/search/?api=1&query=Shree+Hari+Har+Kripa+Home+Stay+Bamitha";

const heroImage =
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=90&w=2200";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function Stars({ rating = 0, size = 17 }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={
            star <= Number(rating)
              ? "fill-[#B58A45] text-[#B58A45]"
              : "text-[#DED9CE]"
          }
        />
      ))}
    </div>
  );
}

function formatDate(date) {
  if (!date) return "";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "";

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function SectionLabel({ children }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="h-px w-8 bg-[#B58A45]" />
      <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#A27B40]">
        {children}
      </span>
    </div>
  );
}

function ReviewCard({ review, index }) {
  const initials = (review.guestName || "Guest")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.08, 0.24),
      }}
      className="group flex h-full flex-col border border-[#EAE6DC] bg-white p-7 transition duration-500 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(40,55,40,0.08)] sm:p-8"
    >
      <div className="mb-7 flex items-start justify-between">
        <Quote
          size={34}
          strokeWidth={1}
          className="text-[#C7A66E]/60"
        />

        {review.isVerified && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF2EA] px-3 py-1.5 text-[10px] font-semibold tracking-wide text-[#36543B]">
            <ShieldCheck size={13} />
            Verified Guest
          </span>
        )}
      </div>

      <Stars rating={review.rating} size={15} />

      {review.title && (
        <h3 className="mt-5 font-serif text-xl text-[#263D2D]">
          {review.title}
        </h3>
      )}

      <p className="mt-4 flex-1 whitespace-pre-wrap text-[13px] leading-8 text-[#77796F]">
        “{review.comment}”
      </p>

      <div className="mt-8 flex items-center justify-between gap-3 border-t border-[#EEECE5] pt-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAEFE7] font-serif text-sm text-[#294735]">
            {initials || "G"}
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[#294735]">
              {review.guestName || "Guest"}
            </p>
            <p className="mt-1 text-[10px] text-[#A4A397]">
              {formatDate(review.createdAt)}
            </p>
          </div>
        </div>

        {review.roomName && (
          <span className="flex shrink-0 items-center gap-1 text-[10px] text-[#9A8B70]">
            <BedDouble size={13} />
            {review.roomName}
          </span>
        )}
      </div>
    </motion.article>
  );
}

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");

  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    guestName: "",
    email: "",
    rating: 5,
    title: "",
    comment: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState("");

  const fetchReviews = useCallback(async () => {
    try {
      setLoading(true);
      setFetchError("");

      const response = await fetch(`${API_BASE_URL}/api/reviews`);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load reviews.");
      }

      setReviews(Array.isArray(result.reviews) ? result.reviews : []);
    } catch (error) {
      setFetchError(error.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const totalReviews = reviews.length;

  const averageRating = totalReviews
    ? (
        reviews.reduce(
          (sum, review) => sum + Number(review.rating || 0),
          0
        ) / totalReviews
      ).toFixed(1)
    : "0.0";

  const ratingDistribution = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter(
      (review) => Number(review.rating) === stars
    ).length;

    return {
      stars,
      count,
      percentage: totalReviews
        ? Math.round((count / totalReviews) * 100)
        : 0,
    };
  });

  const filteredReviews = useMemo(() => {
    const query = search.trim().toLowerCase();

    return reviews.filter((review) => {
      const matchesRating =
        activeFilter === "All" ||
        Number(review.rating) === Number(activeFilter);

      const matchesSearch =
        !query ||
        [
          review.guestName,
          review.title,
          review.comment,
          review.roomName,
        ]
          .filter(Boolean)
          .some((value) =>
            String(value).toLowerCase().includes(query)
          );

      return matchesRating && matchesSearch;
    });
  }, [reviews, activeFilter, search]);

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSubmitError("");
    setSubmitMessage("");

    if (!form.guestName.trim()) {
      setSubmitError("Please enter your name.");
      return;
    }

    if (
      !form.comment.trim() ||
      form.comment.trim().length < 10
    ) {
      setSubmitError("Please write at least 10 characters.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch(`${API_BASE_URL}/api/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          guestName: form.guestName.trim(),
          email: form.email.trim(),
          rating: Number(form.rating),
          title: form.title.trim(),
          comment: form.comment.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to submit your review."
        );
      }

      setSubmitMessage(
        "Thank you! Your review has been submitted and is waiting for admin approval."
      );

      setForm({
        guestName: "",
        email: "",
        rating: 5,
        title: "",
        comment: "",
      });
    } catch (error) {
      setSubmitError(error.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full border-b border-[#DDD9CE] bg-transparent px-0 py-3.5 text-sm text-[#294735] outline-none transition placeholder:text-[#AAA99F] focus:border-[#A9854D]";

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#FAF9F5] text-[#294735]">

        {/* PREMIUM HERO */}
        <section className="relative flex min-h-[570px] items-center overflow-hidden sm:min-h-[650px] lg:min-h-[720px]">
          <img
            src={heroImage}
            alt="Elegant and peaceful hospitality interior"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#15291D]/90 via-[#15291D]/65 to-[#15291D]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#15291D]/45 via-transparent to-[#15291D]/10" />

          <div className="absolute right-8 top-20 hidden h-72 w-72 rounded-full border border-white/15 lg:block" />
          <div className="absolute right-20 top-32 hidden h-48 w-48 rounded-full border border-white/10 lg:block" />

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            className="relative z-10 mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:px-12"
          >
            <div className="max-w-3xl">
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-12 bg-[#D7B77C]" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#E3C895]">
                  SHREE HARI HAR KRIPA HOME STAY
                </p>
              </div>

              <h1 className="font-serif text-5xl leading-[1.12] text-white sm:text-6xl md:text-7xl lg:text-[82px]">
                Moments that
                <span className="block italic text-[#D9BD8A]">
                  stay with you.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-sm leading-8 text-white/75 sm:text-base">
                Every stay has a story. Explore guest experiences
                and discover the warmth of hospitality at our home
                stay in Bamitha, near Khajuraho.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#guest-reviews"
                  className="inline-flex items-center justify-center gap-3 bg-[#D7B77C] px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#20392B] transition hover:bg-white"
                >
                  Explore Guest Stories
                  <ArrowRight size={16} />
                </a>

                <Link
                  to="/rooms"
                  className="inline-flex items-center justify-center gap-3 border border-white/40 px-8 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#294735]"
                >
                  Explore Rooms
                  <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="mt-14 flex flex-wrap items-center gap-6 border-t border-white/20 pt-7 text-xs text-white/70">
                <span className="flex items-center gap-2">
                  <MapPin size={15} className="text-[#D7B77C]" />
                  Bamitha, Madhya Pradesh
                </span>
                <span className="hidden h-4 w-px bg-white/30 sm:block" />
                <span className="flex items-center gap-2">
                  <Heart size={15} className="text-[#D7B77C]" />
                  Guest Experiences
                </span>
              </div>
            </div>
          </motion.div>

          <div className="absolute bottom-8 right-8 hidden text-[9px] uppercase tracking-[0.3em] text-white/50 [writing-mode:vertical-rl] lg:block">
            HOSPITALITY • COMFORT • MEMORIES
          </div>
        </section>

        {/* RATING OVERVIEW */}
        <section className="relative px-5 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

              <div>
                <SectionLabel>THE GUEST VERDICT</SectionLabel>

                <h2 className="font-serif text-4xl leading-tight text-[#294735] sm:text-5xl">
                  Hospitality is
                  <span className="block italic text-[#A9854D]">
                    remembered.
                  </span>
                </h2>

                <p className="mt-6 max-w-md text-sm leading-8 text-[#85867B]">
                  Guest feedback helps us understand what matters
                  most. Explore the experiences shared by visitors
                  who have stayed with us.
                </p>

                <div className="mt-9 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E9EEE5] text-[#294735]">
                    <ShieldCheck size={22} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#294735]">
                      Reviewed with care
                    </p>
                    <p className="mt-1 text-xs text-[#929286]">
                      Guest submissions are checked before publishing.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-8 border border-[#E9E5DA] bg-white p-7 shadow-[0_18px_55px_rgba(35,55,38,0.04)] sm:p-10 md:grid-cols-[0.75fr_1.25fr]">

                <div className="flex flex-col justify-center border-b border-[#EEEAE1] pb-7 text-center md:border-b-0 md:border-r md:pb-0 md:pr-8">
                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A9854D]">
                    Average Rating
                  </p>

                  <div className="mt-5 font-serif text-7xl text-[#294735]">
                    {loading ? "—" : averageRating}
                  </div>

                  <div className="mt-4 flex justify-center">
                    <Stars
                      rating={Math.round(Number(averageRating))}
                      size={17}
                    />
                  </div>

                  <p className="mt-4 text-xs text-[#929286]">
                    {totalReviews} approved{" "}
                    {totalReviews === 1 ? "review" : "reviews"}
                  </p>
                </div>

                <div className="flex flex-col justify-center gap-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-2xl text-[#294735]">
                      Rating breakdown
                    </h3>

                    <button
                      onClick={fetchReviews}
                      disabled={loading}
                      aria-label="Refresh reviews"
                      className="p-2 text-[#8C8D80] transition hover:text-[#294735]"
                    >
                      <RefreshCw
                        size={16}
                        className={loading ? "animate-spin" : ""}
                      />
                    </button>
                  </div>

                  {ratingDistribution.map((item) => (
                    <div
                      key={item.stars}
                      className="flex items-center gap-3"
                    >
                      <span className="w-9 text-xs font-medium text-[#686D60]">
                        {item.stars} <span className="text-[#B58A45]">★</span>
                      </span>

                      <div className="h-1.5 flex-1 overflow-hidden bg-[#EEECE5]">
                        <div
                          className="h-full bg-[#B58A45] transition-all duration-700"
                          style={{
                            width: `${loading ? 0 : item.percentage}%`,
                          }}
                        />
                      </div>

                      <span className="w-12 text-right text-[10px] text-[#929286]">
                        {loading ? "—" : `${item.percentage}%`}
                      </span>
                    </div>
                  ))}

                  <p className="border-t border-[#EEEAE1] pt-4 text-[10px] leading-5 text-[#A09F94]">
                    Rating distribution is based on approved guest
                    submissions displayed on this website.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GUEST REVIEWS */}
        <section
          id="guest-reviews"
          className="scroll-mt-24 bg-[#F1F0E9] px-5 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl">

            <div className="mb-12 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
              <div>
                <SectionLabel>WORDS FROM OUR GUESTS</SectionLabel>

                <h2 className="font-serif text-4xl text-[#294735] sm:text-5xl">
                  Stories worth
                  <span className="italic text-[#A9854D]"> sharing.</span>
                </h2>

                <p className="mt-5 max-w-lg text-sm leading-7 text-[#85867B]">
                  Real experiences submitted by guests and
                  published after admin approval.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {["All", "5", "4", "3", "2", "1"].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`min-w-12 px-4 py-3 text-xs font-semibold transition ${
                      activeFilter === filter
                        ? "bg-[#294735] text-white"
                        : "border border-[#DCD9CF] bg-transparent text-[#707568] hover:border-[#294735]"
                    }`}
                  >
                    {filter === "All" ? "All" : `${filter} ★`}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#88897E]">
                Showing {filteredReviews.length} of {totalReviews} reviews
              </p>

              <div className="relative w-full sm:max-w-xs">
                <Search
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#96968A]"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search guest experiences..."
                  className="w-full border border-[#E0DDD3] bg-white py-3 pl-11 pr-4 text-xs outline-none transition focus:border-[#A9854D]"
                />
              </div>
            </div>

            {fetchError && (
              <div className="mb-8 flex items-center gap-3 border border-red-200 bg-red-50 p-5 text-sm text-red-700">
                <AlertCircle size={18} />
                <span className="flex-1">{fetchError}</span>
                <button
                  onClick={fetchReviews}
                  className="font-bold underline"
                >
                  Retry
                </button>
              </div>
            )}

            {loading ? (
              <div className="flex min-h-64 flex-col items-center justify-center">
                <LoaderCircle
                  size={34}
                  className="animate-spin text-[#A9854D]"
                />
                <p className="mt-5 text-xs text-[#85867B]">
                  Loading guest experiences...
                </p>
              </div>
            ) : filteredReviews.length === 0 ? (
              <div className="border border-[#E1DED4] bg-white px-6 py-20 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF1E9] text-[#294735]">
                  <MessageSquare size={26} />
                </div>

                <h3 className="mt-6 font-serif text-3xl text-[#294735]">
                  {reviews.length === 0
                    ? "Your story could be the first."
                    : "No matching experiences found."}
                </h3>

                <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#8B8D81]">
                  {reviews.length === 0
                    ? "If you have stayed with us, we would love to hear about your experience."
                    : "Try another rating or search term."}
                </p>

                {reviews.length === 0 && (
                  <a
                    href="#write-review"
                    className="mt-7 inline-flex items-center gap-2 bg-[#294735] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#20392B]"
                  >
                    Share Your Experience
                    <ArrowRight size={15} />
                  </a>
                )}
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {filteredReviews.map((review, index) => (
                  <ReviewCard
                    key={review._id}
                    review={review}
                    index={index}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* WRITE REVIEW */}
        <section
          id="write-review"
          className="scroll-mt-24 px-5 py-20 sm:py-28"
        >
          <div className="mx-auto grid max-w-7xl overflow-hidden bg-white shadow-[0_20px_65px_rgba(35,55,38,0.06)] lg:grid-cols-[0.85fr_1.15fr]">

            <div className="relative flex min-h-[430px] flex-col justify-between overflow-hidden bg-[#243D2D] p-8 text-white sm:p-12">
              <div className="absolute -right-24 -top-20 h-80 w-80 rounded-full border border-white/10" />
              <div className="absolute -right-10 -top-6 h-52 w-52 rounded-full border border-white/10" />

              <div className="relative z-10">
                <SectionLabel>SHARE YOUR STORY</SectionLabel>

                <h2 className="mt-7 font-serif text-4xl leading-tight sm:text-5xl">
                  Your words
                  <span className="block italic text-[#D7B77C]">
                    make a difference.
                  </span>
                </h2>

                <p className="mt-7 max-w-sm text-sm leading-8 text-white/65">
                  Have you stayed with us? Tell us what made
                  your visit special and what we can do better.
                  We appreciate your honest feedback.
                </p>
              </div>

              <div className="relative z-10 mt-12 space-y-5 border-t border-white/15 pt-7">
                <div className="flex items-center gap-3 text-xs text-white/75">
                  <ShieldCheck size={18} className="text-[#D7B77C]" />
                  Reviews are checked before publication.
                </div>

                <div className="flex items-center gap-3 text-xs text-white/75">
                  <Heart size={18} className="text-[#D7B77C]" />
                  Every genuine experience matters.
                </div>
              </div>
            </div>

            <div className="p-7 sm:p-12 lg:p-14">
              <SectionLabel>GUEST FEEDBACK</SectionLabel>

              <h3 className="font-serif text-3xl text-[#294735] sm:text-4xl">
                Write your review
              </h3>

              <p className="mt-3 text-xs leading-6 text-[#929286]">
                Share your experience with us. Required fields are marked *.
              </p>

              <AnimatePresence>
                {submitError && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 flex gap-3 border border-red-200 bg-red-50 p-4 text-xs text-red-700"
                  >
                    <AlertCircle size={17} className="shrink-0" />
                    {submitError}
                  </motion.div>
                )}

                {submitMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 flex gap-3 border border-green-200 bg-green-50 p-4 text-xs leading-6 text-green-800"
                  >
                    <CheckCircle2 size={18} className="shrink-0" />
                    {submitMessage}
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="mt-9 space-y-7">

                <div>
                  <label className="mb-4 block text-xs font-semibold text-[#52604F]">
                    How was your experience? *
                  </label>

                  <div className="flex items-center gap-3">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        key={rating}
                        type="button"
                        onClick={() =>
                          setForm((previous) => ({
                            ...previous,
                            rating,
                          }))
                        }
                        aria-label={`Rate ${rating} stars`}
                        className="transition hover:scale-110"
                      >
                        <Star
                          size={29}
                          className={
                            rating <= Number(form.rating)
                              ? "fill-[#B58A45] text-[#B58A45]"
                              : "text-[#DAD7CD]"
                          }
                        />
                      </button>
                    ))}

                    <span className="ml-2 text-xs font-semibold text-[#A9854D]">
                      {form.rating} / 5
                    </span>
                  </div>
                </div>

                <div className="grid gap-7 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#52604F]">
                      Your Name *
                    </label>
                    <div className="relative">
                      <UserRound
                        size={15}
                        className="absolute right-0 top-4 text-[#A3A397]"
                      />
                      <input
                        name="guestName"
                        value={form.guestName}
                        onChange={handleFormChange}
                        required
                        maxLength={80}
                        placeholder="Enter your name"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#52604F]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleFormChange}
                      maxLength={120}
                      placeholder="Your email (optional)"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#52604F]">
                    Review Title
                  </label>
                  <input
                    name="title"
                    value={form.title}
                    onChange={handleFormChange}
                    maxLength={100}
                    placeholder="Give your experience a title"
                    className={inputClass}
                  />
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between">
                    <label className="block text-xs font-semibold text-[#52604F]">
                      Tell us about your stay *
                    </label>
                    <span className="text-[10px] text-[#A3A397]">
                      {form.comment.length}/1000
                    </span>
                  </div>

                  <textarea
                    name="comment"
                    value={form.comment}
                    onChange={handleFormChange}
                    required
                    minLength={10}
                    maxLength={1000}
                    rows={5}
                    placeholder="Write your experience here..."
                    className="w-full resize-y border-b border-[#DDD9CE] bg-transparent px-0 py-3.5 text-sm leading-7 text-[#294735] outline-none transition placeholder:text-[#AAA99F] focus:border-[#A9854D]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="group flex w-full items-center justify-between bg-[#294735] px-7 py-5 text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:bg-[#1E3225] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span className="flex items-center gap-3">
                    {submitting ? (
                      <>
                        <LoaderCircle
                          size={17}
                          className="animate-spin"
                        />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit Your Review
                        <Send size={16} />
                      </>
                    )}
                  </span>

                  <ArrowUpRight
                    size={19}
                    className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </button>

                <p className="text-center text-[10px] leading-5 text-[#A3A397]">
                  Your review will appear after admin approval.
                  Submission does not automatically verify a booking.
                </p>
              </form>
            </div>
          </div>
        </section>

        {/* GOOGLE CTA */}
        <section className="px-5 pb-20 sm:pb-28">
          <div className="relative mx-auto max-w-7xl overflow-hidden bg-[#E9EDE5] px-7 py-16 text-center sm:px-12 sm:py-20">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-[#294735]/10" />
            <div className="absolute -bottom-32 -right-16 h-80 w-80 rounded-full border border-[#294735]/10" />

            <div className="relative mx-auto max-w-2xl">
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#A9854D]">
                <Star size={24} className="fill-[#D7B77C]" />
              </div>

              <SectionLabel>FIND US ONLINE</SectionLabel>

              <h2 className="font-serif text-4xl leading-tight text-[#294735] sm:text-5xl">
                Discover us on
                <span className="italic text-[#A9854D]"> Google.</span>
              </h2>

              <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#777D70]">
                Visit our Google listing to explore the location
                and find available guest feedback.
              </p>

              <a
                href={GOOGLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 bg-[#294735] px-8 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#1E3225]"
              >
                Visit Google Listing
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
