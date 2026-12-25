
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Quote,
  ArrowUpRight,
  MapPin,
  ShieldCheck,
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
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

function Stars({ rating = 0, size = 16 }) {
  const value = Math.min(5, Math.max(0, Number(rating) || 0));

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={
            star <= value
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
    month: "short",
    year: "numeric",
  });
}

function SectionLabel({ children }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="h-px w-8 bg-[#B58A45]" />
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A27B40] sm:text-xs">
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
        duration: 0.45,
        delay: Math.min(index * 0.06, 0.2),
      }}
      className="group flex h-full flex-col rounded-2xl border border-[#EAE6DC] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#24382B]/5 sm:p-7"
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <Quote size={30} className="text-[#C7A66E]/60" />

        {review.isVerified && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#EDF2EA] px-3 py-1.5 text-[10px] font-semibold text-[#36543B]">
            <ShieldCheck size={13} />
            Verified Guest | सत्यापित अतिथि
          </span>
        )}
      </div>

      <Stars rating={review.rating} />

      {review.title && (
        <h3 className="mt-4 font-serif text-xl text-[#263D2D]">
          {review.title}
        </h3>
      )}

      <p className="mt-4 flex-1 whitespace-pre-wrap text-sm leading-7 text-[#77796F]">
        “{review.comment}”
      </p>

      <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#EEECE5] pt-5">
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
        throw new Error(
          result.message || "Reviews load नहीं हो पाए।"
        );
      }

      setReviews(
        Array.isArray(result.reviews) ? result.reviews : []
      );
    } catch (error) {
      setFetchError(
        error.message || "Server से connect नहीं हो पाया।"
      );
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
      setSubmitError("कृपया अपना नाम दर्ज करें | Please enter your name.");
      return;
    }

    if (
      !form.comment.trim() ||
      form.comment.trim().length < 10
    ) {
      setSubmitError(
        "कृपया कम से कम 10 अक्षरों का अनुभव लिखें | Please write at least 10 characters."
      );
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
          result.message || "Review submit नहीं हो पाया।"
        );
      }

      setSubmitMessage(
        "धन्यवाद! आपका अनुभव सफलतापूर्वक भेज दिया गया है। Admin approval के बाद आपका review वेबसाइट पर दिखाई देगा।"
      );

      setForm({
        guestName: "",
        email: "",
        rating: 5,
        title: "",
        comment: "",
      });
    } catch (error) {
      setSubmitError(
        error.message || "कुछ गलत हो गया। कृपया दोबारा प्रयास करें।"
      );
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

        {/* COMPACT HERO */}
        <section className="relative overflow-hidden bg-[#20392B] px-5 py-20 text-white sm:py-24 lg:py-28">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${heroImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#14291D]/95 via-[#20392B]/85 to-[#20392B]/65" />

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="relative mx-auto max-w-7xl"
          >
            <div className="max-w-3xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-[#D7B77C]" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E3C895] sm:text-xs">
                  अतिथि अनुभव | Guest Experiences
                </p>
              </div>

              <h1 className="font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
                आपकी यादें,
                <span className="block italic text-[#D9BD8A]">
                  Our Happy Stories.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-8 text-white/75 sm:text-base">
                हमारे यहाँ ठहरने वाले मेहमानों के अनुभव पढ़ें।
                Read the stories and experiences shared by our guests
                at Shree Hari Har Kripa Home Stay, Bamitha.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#guest-reviews"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D7B77C] px-6 py-3.5 text-xs font-bold text-[#20392B] transition hover:bg-white"
                >
                  Reviews देखें
                  <ArrowRight size={16} />
                </a>

                <Link
                  to="/rooms"
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3.5 text-xs font-semibold text-white transition hover:bg-white hover:text-[#20392B]"
                >
                  Rooms देखें
                  <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5 text-xs text-white/70">
                <span className="flex items-center gap-2">
                  <MapPin size={15} className="text-[#D7B77C]" />
                  Bamitha, Madhya Pradesh
                </span>

                <span className="flex items-center gap-2">
                  <Heart size={15} className="text-[#D7B77C]" />
                  Atithi Devo Bhava
                </span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* RATING OVERVIEW */}
        <section className="px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

              <div>
                <SectionLabel>
                  मेहमानों की राय | Guest Feedback
                </SectionLabel>

                <h2 className="font-serif text-3xl leading-tight text-[#294735] sm:text-5xl">
                  आपका विश्वास,
                  <span className="block italic text-[#A9854D]">
                    हमारी पहचान।
                  </span>
                </h2>

                <p className="mt-5 max-w-md text-sm leading-8 text-[#85867B]">
                  आपके सुझाव और अनुभव हमारे लिए बहुत महत्वपूर्ण हैं।
                  Your feedback helps us improve our hospitality
                  and guest experience.
                </p>

                <div className="mt-7 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E9EEE5] text-[#294735]">
                    <ShieldCheck size={22} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-[#294735]">
                      विश्वसनीय Reviews | Genuine Feedback
                    </p>
                    <p className="mt-1 text-xs text-[#929286]">
                      Reviews are checked before publishing.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-8 rounded-2xl border border-[#E9E5DA] bg-white p-6 shadow-sm sm:p-9 md:grid-cols-[0.75fr_1.25fr]">

                <div className="flex flex-col justify-center border-b border-[#EEEAE1] pb-7 text-center md:border-b-0 md:border-r md:pb-0 md:pr-8">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#A9854D]">
                    औसत रेटिंग | Average Rating
                  </p>

                  <div className="mt-4 font-serif text-6xl text-[#294735]">
                    {loading ? "—" : averageRating}
                  </div>

                  <div className="mt-3 flex justify-center">
                    <Stars
                      rating={Math.round(Number(averageRating))}
                      size={17}
                    />
                  </div>

                  <p className="mt-3 text-xs text-[#929286]">
                    {totalReviews} Approved Reviews
                    <br />
                    {totalReviews} स्वीकृत रिव्यू
                  </p>
                </div>

                <div className="flex flex-col justify-center gap-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-xl text-[#294735] sm:text-2xl">
                      रेटिंग का विवरण | Rating Breakdown
                    </h3>

                    <button
                      onClick={fetchReviews}
                      disabled={loading}
                      aria-label="Refresh reviews"
                      className="rounded-full p-2 text-[#8C8D80] transition hover:bg-[#F1F0E9] hover:text-[#294735]"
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
                        {item.stars} ★
                      </span>

                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#EEECE5]">
                        <div
                          className="h-full rounded-full bg-[#B58A45] transition-all duration-700"
                          style={{
                            width: `${loading ? 0 : item.percentage}%`,
                          }}
                        />
                      </div>

                      <span className="w-10 text-right text-[10px] text-[#929286]">
                        {loading ? "—" : `${item.percentage}%`}
                      </span>
                    </div>
                  ))}

                  <p className="border-t border-[#EEEAE1] pt-4 text-[10px] leading-5 text-[#A09F94]">
                    यह विवरण वेबसाइट पर प्रकाशित approved reviews पर आधारित है।
                    Based on approved guest reviews displayed here.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GUEST REVIEWS */}
        <section
          id="guest-reviews"
          className="scroll-mt-24 bg-[#F1F0E9] px-5 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl">

            <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <SectionLabel>
                  मेहमानों की बातें | Guest Stories
                </SectionLabel>

                <h2 className="font-serif text-3xl text-[#294735] sm:text-5xl">
                  यादगार अनुभव,
                  <span className="italic text-[#A9854D]">
                    {" "}Beautiful Memories.
                  </span>
                </h2>

                <p className="mt-4 max-w-lg text-sm leading-7 text-[#85867B]">
                  हमारे मेहमानों के असली अनुभव पढ़ें।
                  Read the experiences shared by our guests.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {["All", "5", "4", "3", "2", "1"].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-full px-4 py-2.5 text-xs font-semibold transition ${
                      activeFilter === filter
                        ? "bg-[#294735] text-white"
                        : "border border-[#DCD9CF] bg-white text-[#707568] hover:border-[#294735]"
                    }`}
                  >
                    {filter === "All" ? "सभी | All" : `${filter} ★`}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#88897E]">
                {filteredReviews.length} Reviews दिखाए जा रहे हैं |
                Showing {filteredReviews.length} of {totalReviews}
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
                  placeholder="Review खोजें | Search reviews..."
                  className="w-full rounded-full border border-[#E0DDD3] bg-white py-3 pl-11 pr-4 text-xs outline-none transition focus:border-[#A9854D]"
                />
              </div>
            </div>

            {fetchError && (
              <div className="mb-8 flex flex-wrap items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <AlertCircle size={18} />
                <span className="flex-1">{fetchError}</span>

                <button
                  onClick={fetchReviews}
                  className="font-bold underline"
                >
                  दोबारा कोशिश करें | Retry
                </button>
              </div>
            )}

            {loading ? (
              <div className="flex min-h-64 flex-col items-center justify-center">
                <LoaderCircle
                  size={34}
                  className="animate-spin text-[#A9854D]"
                />

                <p className="mt-5 text-sm text-[#85867B]">
                  Reviews लोड हो रहे हैं...
                  <br />
                  Loading guest experiences...
                </p>
              </div>
            ) : filteredReviews.length === 0 ? (
              <div className="rounded-2xl border border-[#E1DED4] bg-white px-6 py-16 text-center sm:py-20">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF1E9] text-[#294735]">
                  <MessageSquare size={26} />
                </div>

                <h3 className="mt-6 font-serif text-2xl text-[#294735] sm:text-3xl">
                  {reviews.length === 0
                    ? "आपका अनुभव पहला हो सकता है!"
                    : "कोई Review नहीं मिला।"}
                </h3>

                <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#8B8D81]">
                  {reviews.length === 0
                    ? "अगर आपने हमारे यहाँ stay किया है, तो अपना अनुभव जरूर साझा करें। We would love to hear your story."
                    : "दूसरी Rating या Search करके देखें। Try another rating or search term."}
                </p>

                {reviews.length === 0 && (
                  <a
                    href="#write-review"
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#294735] px-7 py-3.5 text-xs font-bold text-white transition hover:bg-[#20392B]"
                  >
                    Review लिखें | Write a Review
                    <ArrowRight size={15} />
                  </a>
                )}
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredReviews.map((review, index) => (
                  <ReviewCard
                    key={review._id || index}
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
          className="scroll-mt-24 px-5 py-16 sm:py-24"
        >
          <div className="mx-auto grid max-w-7xl overflow-hidden rounded-2xl bg-white shadow-[0_20px_65px_rgba(35,55,38,0.06)] lg:grid-cols-[0.85fr_1.15fr]">

            <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden bg-[#243D2D] p-7 text-white sm:p-12">
              <div className="absolute -right-24 -top-20 h-80 w-80 rounded-full border border-white/10" />
              <div className="absolute -right-10 -top-6 h-52 w-52 rounded-full border border-white/10" />

              <div className="relative z-10">
                <SectionLabel>
                  अपना अनुभव साझा करें | Share Your Story
                </SectionLabel>

                <h2 className="mt-7 font-serif text-3xl leading-tight sm:text-5xl">
                  आपकी राय,
                  <span className="block italic text-[#D7B77C]">
                    Matters to Us.
                  </span>
                </h2>

                <p className="mt-6 max-w-sm text-sm leading-8 text-white/65">
                  क्या आपने हमारे यहाँ समय बिताया है?
                  अपने अनुभव और सुझाव हमारे साथ साझा करें।
                  Tell us what made your stay special.
                </p>
              </div>

              <div className="relative z-10 mt-10 space-y-5 border-t border-white/15 pt-7">
                <div className="flex items-center gap-3 text-xs text-white/75">
                  <ShieldCheck size={18} className="text-[#D7B77C]" />
                  Reviews approval के बाद publish होंगे।
                </div>

                <div className="flex items-center gap-3 text-xs text-white/75">
                  <Heart size={18} className="text-[#D7B77C]" />
                  आपका हर अनुभव हमारे लिए खास है।
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-10 lg:p-12">
              <SectionLabel>
                Guest Feedback | अतिथि प्रतिक्रिया
              </SectionLabel>

              <h3 className="font-serif text-3xl text-[#294735] sm:text-4xl">
                अपना Review लिखें
              </h3>

              <p className="mt-3 text-xs leading-6 text-[#929286]">
                अपने अनुभव के बारे में बताएं | Share your stay experience.
                Required fields are marked *.
              </p>

              <AnimatePresence>
                {submitError && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-xs leading-6 text-red-700"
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
                    className="mt-6 flex gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-xs leading-6 text-green-800"
                  >
                    <CheckCircle2 size={18} className="shrink-0" />
                    {submitMessage}
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="mt-8 space-y-7">

                {/* RATING */}
                <div>
                  <label className="mb-4 block text-xs font-semibold text-[#52604F]">
                    आपका अनुभव कैसा रहा? | How was your experience? *
                  </label>

                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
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
                          size={28}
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

                {/* NAME AND EMAIL */}
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#52604F]">
                      आपका नाम | Your Name *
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
                        placeholder="अपना नाम लिखें | Enter your name"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#52604F]">
                      ईमेल | Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleFormChange}
                      maxLength={120}
                      placeholder="Email (Optional)"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* TITLE */}
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#52604F]">
                    Review का शीर्षक | Review Title
                  </label>

                  <input
                    name="title"
                    value={form.title}
                    onChange={handleFormChange}
                    maxLength={100}
                    placeholder="अपने अनुभव का शीर्षक लिखें"
                    className={inputClass}
                  />
                </div>

                {/* COMMENT */}
                <div>
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <label className="block text-xs font-semibold text-[#52604F]">
                      अपने अनुभव के बारे में बताएं | Your Review *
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
                    placeholder="यहाँ अपना अनुभव लिखें... Write your experience here..."
                    className="w-full resize-y border-b border-[#DDD9CE] bg-transparent px-0 py-3.5 text-sm leading-7 text-[#294735] outline-none transition placeholder:text-[#AAA99F] focus:border-[#A9854D]"
                  />
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="group flex w-full items-center justify-between rounded-xl bg-[#294735] px-6 py-5 text-xs font-bold tracking-wide text-white transition hover:bg-[#1E3225] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span className="flex items-center gap-3">
                    {submitting ? (
                      <>
                        <LoaderCircle
                          size={17}
                          className="animate-spin"
                        />
                        भेजा जा रहा है | Submitting...
                      </>
                    ) : (
                      <>
                        Review भेजें | Submit Your Review
                        <Send size={16} />
                      </>
                    )}
                  </span>

                  {!submitting && (
                    <ArrowUpRight
                      size={19}
                      className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  )}
                </button>

                <p className="text-center text-[10px] leading-6 text-[#A3A397]">
                  आपका Review Admin approval के बाद वेबसाइट पर दिखाई देगा।
                  <br />
                  Your review will appear after admin approval.
                </p>
              </form>
            </div>
          </div>
        </section>

        {/* GOOGLE CTA */}
        <section className="px-5 pb-16 sm:pb-24">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#E9EDE5] px-6 py-14 text-center sm:px-12 sm:py-20">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-[#294735]/10" />
            <div className="absolute -bottom-32 -right-16 h-80 w-80 rounded-full border border-[#294735]/10" />

            <div className="relative mx-auto max-w-2xl">
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#A9854D]">
                <Star size={24} className="fill-[#D7B77C]" />
              </div>

              <SectionLabel>
                Google पर हमें खोजें | Find Us Online
              </SectionLabel>

              <h2 className="font-serif text-3xl leading-tight text-[#294735] sm:text-5xl">
                Google पर मिलें,
                <span className="block italic text-[#A9854D]">
                  Stay Connected.
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#777D70]">
                हमारी Google location देखें और उपलब्ध guest feedback
                explore करें। Visit Google Maps to find our location
                and available guest reviews.
              </p>

              <a
                href={GOOGLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#294735] px-8 py-4 text-xs font-bold text-white transition hover:bg-[#1E3225]"
              >
                Google Maps खोलें | Open Google Maps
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
