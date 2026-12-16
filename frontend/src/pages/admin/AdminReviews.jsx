
import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Star,
  MessageSquare,
  CheckCircle2,
  Clock3,
  XCircle,
  Trash2,
  RefreshCw,
  LoaderCircle,
  AlertCircle,
  UserRound,
  CalendarDays,
  BedDouble,
  ShieldCheck,
  Search,
  ArrowLeft,
  LayoutDashboard,
  Filter,
  Sparkles,
  ThumbsUp,
  ChevronDown,
  X,
} from "lucide-react";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Rejected: "bg-red-50 text-red-700 border-red-200",
};

const filters = ["All", "Pending", "Approved", "Rejected"];

function Stars({ rating = 0, size = 17 }) {
  const value = Math.min(5, Math.max(0, Number(rating) || 0));

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={
            star <= value
              ? "fill-[#C49A55] text-[#C49A55]"
              : "text-gray-200"
          }
        />
      ))}
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="group rounded-2xl border border-[#EAE9E1] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>

          <h3 className="mt-3 text-3xl font-bold tracking-tight text-[#294735]">
            {value}
          </h3>

          <p className="mt-2 text-xs text-gray-400">{description}</p>
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${color} transition group-hover:scale-110`}
        >
          <Icon size={22} />
        </div>
      </div>
    </motion.div>
  );
}

function formatDate(date) {
  if (!date) return "Date unavailable";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Date unavailable";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function AdminReviews() {
  const navigate = useNavigate();

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");

  const getToken = () => sessionStorage.getItem("adminToken");

  const fetchReviews = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const token = getToken();

      if (!token) {
        navigate("/admin/login", { replace: true });
        return;
      }

      const response = await fetch(
        `${API_BASE_URL}/api/reviews/admin/all`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (response.status === 401 || response.status === 403) {
        sessionStorage.removeItem("adminToken");
        sessionStorage.removeItem("adminInfo");
        navigate("/admin/login", { replace: true });
        return;
      }

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load reviews.");
      }

      setReviews(Array.isArray(result.reviews) ? result.reviews : []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const updateStatus = async (reviewId, status) => {
    try {
      setActionId(reviewId);
      setError("");
      setSuccess("");

      const token = getToken();

      if (!token) {
        navigate("/admin/login", { replace: true });
        return;
      }

      const response = await fetch(
        `${API_BASE_URL}/api/reviews/${reviewId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const result = await response.json();

      if (response.status === 401 || response.status === 403) {
        sessionStorage.removeItem("adminToken");
        sessionStorage.removeItem("adminInfo");
        navigate("/admin/login", { replace: true });
        return;
      }

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to update review.");
      }

      setReviews((prev) =>
        prev.map((review) =>
          review._id === reviewId
            ? { ...review, status: result.review.status }
            : review
        )
      );

      setSuccess(`Review moved to ${status.toLowerCase()} successfully.`);
    } catch (err) {
      setError(err.message || "Unable to update review.");
    } finally {
      setActionId("");
    }
  };

  const deleteReview = async (reviewId) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this review?"
    );

    if (!confirmed) return;

    try {
      setActionId(reviewId);
      setError("");
      setSuccess("");

      const token = getToken();

      if (!token) {
        navigate("/admin/login", { replace: true });
        return;
      }

      const response = await fetch(
        `${API_BASE_URL}/api/reviews/${reviewId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (response.status === 401 || response.status === 403) {
        sessionStorage.removeItem("adminToken");
        sessionStorage.removeItem("adminInfo");
        navigate("/admin/login", { replace: true });
        return;
      }

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to delete review.");
      }

      setReviews((prev) =>
        prev.filter((review) => review._id !== reviewId)
      );

      setSuccess("Review deleted successfully.");
    } catch (err) {
      setError(err.message || "Unable to delete review.");
    } finally {
      setActionId("");
    }
  };

  const pendingCount = reviews.filter(
    (review) => review.status === "Pending"
  ).length;

  const approvedCount = reviews.filter(
    (review) => review.status === "Approved"
  ).length;

  const rejectedCount = reviews.filter(
    (review) => review.status === "Rejected"
  ).length;

  const averageRating = reviews.length
    ? (
        reviews.reduce(
          (sum, review) => sum + Number(review.rating || 0),
          0
        ) / reviews.length
      ).toFixed(1)
    : "0.0";

  const filteredReviews = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = reviews.filter((review) => {
      const matchesFilter =
        filter === "All" || review.status === filter;

      const matchesSearch =
        !query ||
        [
          review.guestName,
          review.email,
          review.roomName,
          review.title,
          review.comment,
        ]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(query));

      return matchesFilter && matchesSearch;
    });

    return [...result].sort((a, b) => {
      const first = new Date(a.createdAt || 0).getTime();
      const second = new Date(b.createdAt || 0).getTime();

      return sortOrder === "newest" ? second - first : first - second;
    });
  }, [reviews, filter, search, sortOrder]);

  const clearMessages = () => {
    setError("");
    setSuccess("");
  };

  return (
    <div className="min-h-screen bg-[#F7F8F4]">

      {/* TOP HEADER */}
      <header className="sticky top-0 z-30 border-b border-[#E9E7DF] bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-9">

          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#294735] text-[#D7B77C] shadow-md">
              <MessageSquare size={21} />
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#B58A45]">
                SHREE HARI HAR KRIPA
              </p>
              <h1 className="truncate text-base font-bold text-[#294735] sm:text-lg">
                Reviews Management
              </h1>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              onClick={() => navigate("/admin/dashboard")}
              className="inline-flex items-center gap-2 rounded-xl border border-[#E6E8DF] bg-white px-3 py-2.5 text-sm font-semibold text-[#294735] transition hover:bg-[#F7F8F4]"
            >
              <LayoutDashboard size={17} />
              <span className="hidden sm:inline">Dashboard</span>
            </button>

            <button
              onClick={fetchReviews}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-[#294735] px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#20392B] disabled:opacity-60 sm:px-4"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1500px] px-4 py-7 sm:px-6 sm:py-9 lg:px-9">

        {/* PAGE INTRO */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-8 overflow-hidden rounded-[28px] bg-[#294735] p-6 shadow-lg sm:p-9"
        >
          <div className="pointer-events-none absolute -right-16 -top-28 h-80 w-80 rounded-full border-[45px] border-white/[0.04]" />
          <div className="pointer-events-none absolute -bottom-28 right-1/4 h-64 w-64 rounded-full bg-[#D7B77C]/10 blur-2xl" />

          <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D7B77C]/30 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#E8CEA0]">
                <Sparkles size={14} />
                Guest Experience Center
              </div>

              <h2 className="text-2xl font-bold leading-tight text-white sm:text-4xl">
                Guest Reviews
                <span className="block text-[#D7B77C]">
                  Management Panel
                </span>
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                View guest feedback, manage review approvals and maintain
                the quality of your property's online reputation.
              </p>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.08] p-5 backdrop-blur-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D7B77C] text-[#294735]">
                <Star size={27} className="fill-current" />
              </div>

              <div>
                <p className="text-xs text-white/60">Average Rating</p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-3xl font-bold text-white">
                    {averageRating}
                  </span>
                  <span className="text-xs text-[#D7B77C]">/ 5.0</span>
                </div>
                <Stars rating={Math.round(Number(averageRating))} size={13} />
              </div>
            </div>
          </div>
        </motion.section>

        {/* ALERTS */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-5 flex items-start justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <div className="flex items-start gap-3">
                <AlertCircle size={19} className="mt-0.5 shrink-0" />
                <p>{error}</p>
              </div>
              <button onClick={clearMessages} aria-label="Close error">
                <X size={17} />
              </button>
            </motion.div>
          )}

          {success && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-5 flex items-start justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 size={19} className="shrink-0" />
                <p>{success}</p>
              </div>
              <button onClick={clearMessages} aria-label="Close success">
                <X size={17} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* STATS */}
        <section className="mb-9">
          <div className="mb-5">
            <h3 className="text-lg font-bold text-[#294735]">
              Review Overview
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              Summary of all guest feedback received.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total Reviews"
              value={loading ? "..." : reviews.length}
              description="All submitted reviews"
              icon={MessageSquare}
              color="bg-blue-50 text-blue-700"
            />

            <StatCard
              title="Pending Reviews"
              value={loading ? "..." : pendingCount}
              description="Waiting for approval"
              icon={Clock3}
              color="bg-amber-50 text-amber-700"
            />

            <StatCard
              title="Approved Reviews"
              value={loading ? "..." : approvedCount}
              description="Visible on public website"
              icon={CheckCircle2}
              color="bg-emerald-50 text-emerald-700"
            />

            <StatCard
              title="Rejected Reviews"
              value={loading ? "..." : rejectedCount}
              description="Not published"
              icon={XCircle}
              color="bg-red-50 text-red-700"
            />
          </div>
        </section>

        {/* REVIEW TOOLBAR */}
        <section className="mb-6 rounded-2xl border border-[#E9E7DF] bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">

            <div>
              <h3 className="font-bold text-[#294735]">
                Manage Guest Feedback
              </h3>
              <p className="mt-1 text-xs text-gray-400">
                Search, filter and manage submitted reviews.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative min-w-0 sm:w-72">
                <Search
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search guest, room or review..."
                  className="w-full rounded-xl border border-gray-200 bg-[#FAFAF8] py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#294735] focus:ring-2 focus:ring-[#294735]/10"
                />
              </div>

              <div className="relative">
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-gray-200 bg-[#FAFAF8] px-4 py-3 pr-10 text-sm font-medium text-gray-600 outline-none focus:border-[#294735] sm:w-44"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                </select>
                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
              </div>
            </div>
          </div>

          {/* FILTER TABS */}
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-4">
            <span className="mr-1 inline-flex items-center gap-2 text-xs font-bold text-gray-400">
              <Filter size={15} />
              FILTER:
            </span>

            {filters.map((item) => {
              const count =
                item === "All"
                  ? reviews.length
                  : reviews.filter((review) => review.status === item).length;

              return (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold transition ${
                    filter === item
                      ? "bg-[#294735] text-white shadow-md"
                      : "border border-gray-200 bg-white text-gray-500 hover:border-[#294735]/40 hover:text-[#294735]"
                  }`}
                >
                  {item}
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                      filter === item
                        ? "bg-white/15 text-white"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* RESULTS HEADER */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-[#294735]">
              {filter === "All" ? "All Reviews" : `${filter} Reviews`}
            </h3>
            <p className="mt-1 text-xs text-gray-400">
              {filteredReviews.length} review(s) found
            </p>
          </div>

          {(search || filter !== "All") && (
            <button
              onClick={() => {
                setSearch("");
                setFilter("All");
              }}
              className="text-xs font-bold text-[#B58A45] hover:text-[#294735]"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* REVIEWS LIST */}
        {loading ? (
          <div className="flex min-h-72 items-center justify-center rounded-2xl border border-[#E9E7DF] bg-white">
            <div className="text-center">
              <LoaderCircle
                size={38}
                className="mx-auto animate-spin text-[#B58A45]"
              />
              <p className="mt-4 text-sm font-medium text-gray-500">
                Loading guest reviews...
              </p>
            </div>
          </div>
        ) : filteredReviews.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-gray-300 bg-white px-5 py-20 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#F4F5EF] text-[#294735]">
              <MessageSquare size={35} />
            </div>

            <h3 className="mt-5 text-xl font-bold text-[#294735]">
              No Reviews Found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-400">
              {search
                ? "No reviews match your search. Try another guest name, room or keyword."
                : filter === "All"
                ? "Guest reviews will appear here when visitors submit their feedback."
                : `There are currently no ${filter.toLowerCase()} reviews.`}
            </p>

            {(search || filter !== "All") && (
              <button
                onClick={() => {
                  setSearch("");
                  setFilter("All");
                }}
                className="mt-6 rounded-xl bg-[#294735] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#20392B]"
              >
                Show All Reviews
              </button>
            )}
          </div>
        ) : (
          <div className="grid gap-5">
            {filteredReviews.map((review, index) => (
              <motion.article
                key={review._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(index * 0.04, 0.2) }}
                className="overflow-hidden rounded-2xl border border-[#E9E7DF] bg-white shadow-sm transition hover:shadow-md"
              >
                {/* CARD TOP */}
                <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-start sm:p-6">
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#294735]/10 text-[#294735]">
                      <UserRound size={23} />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-[#294735]">
                          {review.guestName || "Guest"}
                        </h3>

                        {review.isVerified && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-blue-700">
                            <ShieldCheck size={12} />
                            Verified Guest
                          </span>
                        )}
                      </div>

                      <p className="mt-1 break-all text-xs text-gray-400">
                        {review.email || "Email not provided"}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <Stars rating={review.rating} size={15} />
                        <span className="text-xs font-bold text-gray-600">
                          {Number(review.rating || 0)}/5
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold ${
                        statusStyles[review.status] ||
                        "border-gray-200 bg-gray-50 text-gray-600"
                      }`}
                    >
                      {review.status === "Approved" ? (
                        <CheckCircle2 size={13} />
                      ) : review.status === "Rejected" ? (
                        <XCircle size={13} />
                      ) : (
                        <Clock3 size={13} />
                      )}
                      {review.status || "Unknown"}
                    </span>
                  </div>
                </div>

                {/* CARD BODY */}
                <div className="p-5 sm:p-6">
                  {review.title && (
                    <h4 className="text-base font-bold text-[#294735]">
                      {review.title}
                    </h4>
                  )}

                  <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-gray-600">
                    {review.comment}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 border-t border-gray-100 pt-4 text-xs text-gray-400">
                    {review.roomName && (
                      <span className="inline-flex items-center gap-2">
                        <BedDouble size={15} className="text-[#B58A45]" />
                        {review.roomName}
                      </span>
                    )}

                    <span className="inline-flex items-center gap-2">
                      <CalendarDays size={15} className="text-[#B58A45]" />
                      {formatDate(review.createdAt)}
                    </span>
                  </div>

                  {/* ACTIONS */}
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-gray-100 pt-5">
                    {review.status !== "Approved" && (
                      <button
                        onClick={() => updateStatus(review._id, "Approved")}
                        disabled={Boolean(actionId)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {actionId === review._id ? (
                          <LoaderCircle size={15} className="animate-spin" />
                        ) : (
                          <CheckCircle2 size={15} />
                        )}
                        Approve Review
                      </button>
                    )}

                    {review.status !== "Rejected" && (
                      <button
                        onClick={() => updateStatus(review._id, "Rejected")}
                        disabled={Boolean(actionId)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <XCircle size={15} />
                        Reject
                      </button>
                    )}

                    {review.status !== "Pending" && (
                      <button
                        onClick={() => updateStatus(review._id, "Pending")}
                        disabled={Boolean(actionId)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-bold text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <Clock3 size={15} />
                        Move to Pending
                      </button>
                    )}

                    <button
                      onClick={() => deleteReview(review._id)}
                      disabled={Boolean(actionId)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 sm:ml-auto"
                    >
                      {actionId === review._id ? (
                        <LoaderCircle size={15} className="animate-spin" />
                      ) : (
                        <Trash2 size={15} />
                      )}
                      Delete Review
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* FOOTER */}
        <footer className="mt-10 border-t border-[#E9E7DF] py-6 text-center">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Shree Hari Har Kripa Home Stay
          </p>
          <p className="mt-1 text-[11px] text-gray-400">
            Guest Reviews Management • Admin Panel
          </p>
        </footer>
      </main>
    </div>
  );
}
