
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  RefreshCw,
  CalendarDays,
  CalendarCheck,
  CheckCircle2,
  XCircle,
  Clock3,
  Search,
  LogOut,
  Users,
  BedDouble,
  Phone,
  Mail,
  IndianRupee,
  SlidersHorizontal,
  ChevronRight,
  MapPin,
  Sparkles,
  ClipboardList,
  TrendingUp,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const filters = ["All", "Pending", "Confirmed", "Cancelled"];

const statusConfig = {
  Pending: {
    label: "Pending",
    style: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-500",
    icon: Clock3,
  },
  Confirmed: {
    label: "Confirmed",
    style: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-500",
    icon: CheckCircle2,
  },
  Cancelled: {
    label: "Cancelled",
    style: "bg-red-50 text-red-700 border-red-200",
    dot: "bg-red-500",
    icon: XCircle,
  },
};

export default function AdminBookings() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [updatingId, setUpdatingId] = useState("");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const getToken = () => sessionStorage.getItem("adminToken");

  const fetchBookings = useCallback(async () => {
    const token = getToken();

    if (!token) {
      navigate("/admin/login", { replace: true });
      return;
    }

    try {
      setError("");

      const response = await fetch(`${API_URL}/api/bookings`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        sessionStorage.removeItem("adminToken");
        sessionStorage.removeItem("adminInfo");
        navigate("/admin/login", { replace: true });
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load bookings.");
      }

      const list = Array.isArray(data)
        ? data
        : data.bookings || data.data || [];

      setBookings(list);
    } catch (err) {
      setError(err.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchBookings();
  };

  const updateStatus = async (bookingId, status) => {
    const token = getToken();

    if (!token) {
      navigate("/admin/login", { replace: true });
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to mark this booking as ${status}?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(bookingId);
      setError("");

      const response = await fetch(
        `${API_URL}/api/bookings/${bookingId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        sessionStorage.removeItem("adminToken");
        sessionStorage.removeItem("adminInfo");
        navigate("/admin/login", { replace: true });
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Status update failed.");
      }

      await fetchBookings();
    } catch (err) {
      setError(err.message || "Unable to update booking.");
    } finally {
      setUpdatingId("");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("adminInfo");
    navigate("/admin/login", { replace: true });
  };

  const formatDate = (date) => {
    if (!date) return "—";

    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) return "—";

    return parsed.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatAmount = (amount) =>
    Number(amount || 0).toLocaleString("en-IN");

  const stats = useMemo(
    () => [
      {
        label: "Total Bookings",
        value: bookings.length,
        icon: ClipboardList,
        color: "bg-[#EAF0E9] text-[#294735]",
        accent: "from-[#294735] to-[#57765E]",
      },
      {
        label: "Pending Requests",
        value: bookings.filter((b) => b.status === "Pending").length,
        icon: Clock3,
        color: "bg-amber-50 text-amber-700",
        accent: "from-amber-400 to-orange-400",
      },
      {
        label: "Confirmed Stays",
        value: bookings.filter((b) => b.status === "Confirmed").length,
        icon: CheckCircle2,
        color: "bg-emerald-50 text-emerald-700",
        accent: "from-emerald-500 to-teal-500",
      },
      {
        label: "Cancelled",
        value: bookings.filter((b) => b.status === "Cancelled").length,
        icon: XCircle,
        color: "bg-red-50 text-red-700",
        accent: "from-red-400 to-rose-500",
      },
    ],
    [bookings]
  );

  const filteredBookings = useMemo(() => {
    const term = search.trim().toLowerCase();

    return bookings.filter((booking) => {
      const matchesSearch =
        (booking.name || "").toLowerCase().includes(term) ||
        (booking.phone || "").toLowerCase().includes(term) ||
        (booking.email || "").toLowerCase().includes(term) ||
        (booking.roomName || "").toLowerCase().includes(term);

      return (
        matchesSearch &&
        (filter === "All" || booking.status === filter)
      );
    });
  }, [bookings, search, filter]);

  return (
    <div className="min-h-screen bg-[#F5F6F1] text-[#26382D]">

      {/* Premium Header */}
      <header className="relative isolate overflow-hidden bg-[#20392B] text-white">
        <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-5 -top-28 h-72 w-72 rounded-full border border-[#D7B77C]/20" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-32 w-32 rounded-full bg-[#D7B77C]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 pb-6 pt-7 sm:px-7 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D7B77C]/30 bg-white/10 text-[#D7B77C] shadow-lg">
                <CalendarCheck size={27} />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#D7B77C] sm:text-xs">
                  Shree Hari Har Kripa
                </p>
                <h1 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
                  Booking Management
                </h1>
                <p className="mt-1 text-xs text-white/55">
                  Your property reservation control center
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm font-semibold transition hover:border-red-300/40 hover:bg-red-500/15"
            >
              <LogOut size={17} />
              Logout
            </button>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <button
              onClick={() => navigate("/admin/dashboard")}
              className="flex items-center gap-2 text-sm font-medium text-white/70 transition hover:text-[#D7B77C]"
            >
              <ArrowLeft size={17} />
              Back to Dashboard
            </button>

            <div className="flex items-center gap-2 text-xs text-white/50">
              <span>Admin</span>
              <ChevronRight size={14} />
              <span className="text-[#D7B77C]">Bookings</span>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-7 sm:py-9 lg:px-10">

        {/* Welcome Section */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col justify-between gap-5 rounded-3xl border border-[#E7E5D9] bg-white p-5 shadow-[0_8px_30px_rgba(32,57,43,0.04)] sm:p-7 lg:flex-row lg:items-center"
        >
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Sparkles size={16} className="text-[#B58A45]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.23em] text-[#A27B42]">
                Reservation Overview
              </span>
            </div>

            <h2 className="text-2xl font-semibold tracking-tight text-[#294735] sm:text-3xl">
              Manage Your Bookings
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
              Keep track of guest reservations, stay details and booking
              requests from one place.
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs text-gray-400">
              <MapPin size={14} className="text-[#B58A45]" />
              Bamitha, Madhya Pradesh
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl bg-[#F4F6F0] px-4 py-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Total Reservations
              </p>
              <p className="mt-1 text-2xl font-bold text-[#294735]">
                {bookings.length}
              </p>
            </div>

            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#294735] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#294735]/15 transition hover:-translate-y-0.5 hover:bg-[#20392B] disabled:opacity-60"
            >
              <RefreshCw
                size={17}
                className={refreshing ? "animate-spin" : ""}
              />
              {refreshing ? "Refreshing..." : "Refresh Data"}
            </button>
          </div>
        </motion.section>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07 }}
                className="group relative overflow-hidden rounded-2xl border border-[#E8E8DE] bg-white p-4 shadow-[0_4px_20px_rgba(35,55,40,0.03)] transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-5"
              >
                <div className={`absolute left-0 top-0 h-1 w-full bg-gradient-to-r ${item.accent}`} />

                <div className="flex items-start justify-between gap-2">
                  <p className="max-w-[110px] text-xs font-semibold leading-5 text-gray-500 sm:max-w-none sm:text-sm">
                    {item.label}
                  </p>
                  <div className={`rounded-xl p-2.5 ${item.color}`}>
                    <Icon size={20} />
                  </div>
                </div>

                <h3 className="mt-5 text-3xl font-bold tracking-tight text-[#294735]">
                  {item.value}
                </h3>

                <p className="mt-1 text-[10px] font-medium text-gray-400">
                  Booking records
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Booking Section */}
        <section className="overflow-hidden rounded-3xl border border-[#E6E7DE] bg-white shadow-[0_8px_35px_rgba(32,57,43,0.04)]">

          {/* Section Header */}
          <div className="border-b border-gray-100 px-4 py-5 sm:px-6 sm:py-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold text-[#294735]">
                  Guest Reservations
                </h3>
                <p className="mt-1 text-xs text-gray-400">
                  Review and manage all incoming bookings
                </p>
              </div>

              <span className="rounded-full border border-[#DDE6DA] bg-[#F1F5EF] px-3 py-1.5 text-xs font-bold text-[#294735]">
                {filteredBookings.length} Results
              </span>
            </div>

            {/* Search */}
            <div className="mt-6 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="relative w-full xl:max-w-md">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search guest, phone, email or room..."
                  className="w-full rounded-xl border border-gray-200 bg-[#FAFBF8] py-3.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#294735] focus:ring-4 focus:ring-[#294735]/5"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 flex items-center gap-1.5 text-xs font-semibold text-gray-400">
                  <SlidersHorizontal size={15} />
                  Status
                </span>

                {filters.map((item) => (
                  <button
                    key={item}
                    onClick={() => setFilter(item)}
                    className={`rounded-xl px-3.5 py-2.5 text-xs font-bold transition sm:text-sm ${
                      filter === item
                        ? "bg-[#294735] text-white shadow-md shadow-[#294735]/15"
                        : "border border-gray-200 bg-white text-gray-500 hover:border-[#294735]/30 hover:bg-[#F4F6F1] hover:text-[#294735]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mx-4 mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:mx-6">
              <XCircle size={19} className="mt-0.5 shrink-0" />
              <div>
                <p className="font-bold">Something went wrong</p>
                <p className="mt-1">{error}</p>
                <button
                  onClick={handleRefresh}
                  className="mt-2 font-semibold underline"
                >
                  Try again
                </button>
              </div>
            </div>
          )}

          {/* Loading */}
          {loading ? (
            <div className="flex flex-col items-center justify-center px-5 py-24">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#294735]/15 border-t-[#294735]" />
              <p className="mt-5 text-sm font-semibold text-[#294735]">
                Loading reservations...
              </p>
              <p className="mt-1 text-xs text-gray-400">
                Please wait while we fetch your bookings
              </p>
            </div>
          ) : filteredBookings.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-5 py-24 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#EEF2EC] text-[#294735]">
                <CalendarDays size={35} />
              </div>
              <h3 className="mt-6 text-xl font-bold text-[#294735]">
                No bookings found
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-gray-400">
                {search
                  ? "We couldn't find any bookings matching your search. Try another keyword."
                  : "New guest reservations will appear here when someone books a stay."}
              </p>

              {(search || filter !== "All") && (
                <button
                  onClick={() => {
                    setSearch("");
                    setFilter("All");
                  }}
                  className="mt-6 rounded-xl bg-[#294735] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#20392B]"
                >
                  Clear Filters
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-[#EEEEEA]">
              {filteredBookings.map((booking, index) => {
                const currentStatus =
                  statusConfig[booking.status] || statusConfig.Pending;

                const StatusIcon = currentStatus.icon;

                return (
                  <motion.article
                    key={booking._id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(index * 0.04, 0.25) }}
                    className="p-4 transition-colors hover:bg-[#FCFDFB] sm:p-6 lg:p-7"
                  >
                    {/* Guest Header */}
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#294735] to-[#52745A] text-lg font-bold uppercase text-white shadow-md shadow-[#294735]/15">
                          {(booking.name || "G").charAt(0)}
                        </div>

                        <div className="min-w-0">
                          <h4 className="truncate text-base font-bold text-[#294735] sm:text-lg">
                            {booking.name || "Guest"}
                          </h4>
                          <p className="mt-1 text-[11px] text-gray-400">
                            Guest Reservation ·{" "}
                            {formatDate(booking.createdAt)}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold ${currentStatus.style}`}
                      >
                        <span className={`h-2 w-2 rounded-full ${currentStatus.dot}`} />
                        {currentStatus.label}
                      </span>
                    </div>

                    {/* Main Information */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      <div className="flex items-start gap-3 rounded-2xl border border-[#EBEDE7] bg-[#F8F9F6] p-4">
                        <div className="rounded-xl bg-white p-2.5 text-[#A27B42] shadow-sm">
                          <Phone size={17} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                            Phone Number
                          </p>
                          {booking.phone ? (
                            <a
                              href={`tel:${booking.phone}`}
                              className="mt-1.5 block break-all text-sm font-bold text-[#294735] hover:underline"
                            >
                              {booking.phone}
                            </a>
                          ) : (
                            <p className="mt-1.5 text-sm text-gray-500">—</p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-start gap-3 rounded-2xl border border-[#EBEDE7] bg-[#F8F9F6] p-4">
                        <div className="rounded-xl bg-white p-2.5 text-[#A27B42] shadow-sm">
                          <Mail size={17} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                            Email Address
                          </p>
                          <p className="mt-1.5 break-all text-sm font-bold text-[#294735]">
                            {booking.email || "—"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 rounded-2xl border border-[#EBEDE7] bg-[#F8F9F6] p-4">
                        <div className="rounded-xl bg-white p-2.5 text-[#A27B42] shadow-sm">
                          <BedDouble size={17} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                            Selected Room
                          </p>
                          <p className="mt-1.5 text-sm font-bold text-[#294735]">
                            {booking.roomName || "—"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 rounded-2xl border border-[#EBEDE7] bg-[#F8F9F6] p-4">
                        <div className="rounded-xl bg-white p-2.5 text-[#A27B42] shadow-sm">
                          <Users size={17} />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                            Total Guests
                          </p>
                          <p className="mt-1.5 text-sm font-bold text-[#294735]">
                            {booking.adults || 0} Adults,{" "}
                            {booking.children || 0} Children
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 rounded-2xl border border-[#EBEDE7] bg-[#F8F9F6] p-4 sm:col-span-2">
                        <div className="rounded-xl bg-white p-2.5 text-[#A27B42] shadow-sm">
                          <CalendarDays size={17} />
                        </div>
                        <div className="grid flex-1 grid-cols-2 gap-4">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                              Check-in
                            </p>
                            <p className="mt-1.5 text-sm font-bold text-[#294735]">
                              {formatDate(booking.checkIn)}
                            </p>
                          </div>
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                              Check-out
                            </p>
                            <p className="mt-1.5 text-sm font-bold text-[#294735]">
                              {formatDate(booking.checkOut)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Booking Footer */}
                    <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-[#E8E5D9] bg-[#FBFAF6] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-gray-400">
                          Estimated Booking Amount
                        </p>
                        <p className="mt-1.5 flex items-center gap-1 text-2xl font-bold tracking-tight text-[#294735]">
                          <IndianRupee size={21} />
                          {formatAmount(booking.estimatedTotal)}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {booking.status !== "Confirmed" && (
                          <button
                            disabled={updatingId === booking._id}
                            onClick={() =>
                              updateStatus(booking._id, "Confirmed")
                            }
                            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-800 disabled:opacity-50 sm:flex-none"
                          >
                            <CheckCircle2 size={16} />
                            Confirm
                          </button>
                        )}

                        {booking.status !== "Cancelled" && (
                          <button
                            disabled={updatingId === booking._id}
                            onClick={() =>
                              updateStatus(booking._id, "Cancelled")
                            }
                            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-3 text-xs font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-50 sm:flex-none"
                          >
                            <XCircle size={16} />
                            Cancel
                          </button>
                        )}

                        {booking.status !== "Pending" && (
                          <button
                            disabled={updatingId === booking._id}
                            onClick={() =>
                              updateStatus(booking._id, "Pending")
                            }
                            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-xs font-bold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50 sm:flex-none"
                          >
                            <Clock3 size={16} />
                            Mark Pending
                          </button>
                        )}
                      </div>
                    </div>

                    {updatingId === booking._id && (
                      <p className="mt-3 flex items-center justify-end gap-2 text-xs font-medium text-[#A27B42]">
                        <RefreshCw size={13} className="animate-spin" />
                        Updating reservation...
                      </p>
                    )}
                  </motion.article>
                );
              })}
            </div>
          )}
        </section>

        {/* Bottom Footer */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E6DC] pt-5">
          <p className="text-xs text-gray-400">
            © Shree Hari Har Kripa Home Stay
          </p>
          <p className="flex items-center gap-2 text-xs font-medium text-[#294735]">
            <TrendingUp size={14} className="text-[#A27B42]" />
            Booking Administration
          </p>
        </div>
      </main>
    </div>
  );
}
