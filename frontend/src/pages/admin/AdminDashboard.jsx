import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  CalendarDays,
  Clock3,
  CheckCircle2,
  XCircle,
  IndianRupee,
  LogOut,
  RefreshCw,
  Menu,
  X,
  BedDouble,
  ArrowUpRight,
  ArrowRight,
  Search,
  House,
  ChevronRight,
  CalendarCheck,
  TrendingUp,
  MessageSquare,
  Users,
  Sparkles,
  Bell,
  Mail,
  Phone,
  Wallet,
  Activity,
  MapPin,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const initialStats = {
  totalBookings: 0,
  pendingBookings: 0,
  confirmedBookings: 0,
  cancelledBookings: 0,
  confirmedBookingValue: 0,
};

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
  { label: "All Bookings", icon: CalendarDays, path: "/admin/bookings" },
  { label: "Room Management", icon: BedDouble, path: "/admin/rooms" },
  { label: "Guest Reviews", icon: MessageSquare, path: "/admin/reviews" },
//   { label: "Guest Records", icon: Users, path: "/admin/guest-records" },
];

const statusConfig = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Confirmed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Cancelled: "bg-red-50 text-red-700 border-red-200",
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const [admin, setAdmin] = useState(null);
  const [stats, setStats] = useState(initialStats);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState("");

  const fetchDashboard = useCallback(async () => {
    const token = sessionStorage.getItem("adminToken");

    if (!token) {
      navigate("/admin/login", { replace: true });
      return;
    }

    try {
      setError("");

      const response = await fetch(`${API_URL}/api/admin/dashboard`, {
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
        throw new Error(data.message || "Unable to load dashboard.");
      }

      setStats({
        ...initialStats,
        ...(data.stats || {}),
      });

      setBookings(
        Array.isArray(data.recentBookings) ? data.recentBookings : [],
      );
    } catch (err) {
      setError(err.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [navigate]);

  useEffect(() => {
    const savedAdmin = sessionStorage.getItem("adminInfo");

    if (savedAdmin) {
      try {
        setAdmin(JSON.parse(savedAdmin));
      } catch {
        sessionStorage.removeItem("adminInfo");
      }
    }

    fetchDashboard();
  }, [fetchDashboard]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchDashboard();
  };

  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("adminInfo");
    navigate("/admin/login", { replace: true });
  };

  const handleNavigation = (path) => {
    navigate(path);
    setMobileMenu(false);
  };

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const filteredBookings = useMemo(() => {
    const query = search.trim().toLowerCase();

    return bookings.filter(
      (booking) =>
        (booking.name || "").toLowerCase().includes(query) ||
        (booking.phone || "").toLowerCase().includes(query) ||
        (booking.email || "").toLowerCase().includes(query) ||
        (booking.roomName || "").toLowerCase().includes(query),
    );
  }, [bookings, search]);

  const total = Number(stats.totalBookings || 0);

  const statCards = [
    {
      title: "Total Bookings",
      value: stats.totalBookings,
      icon: CalendarDays,
      description: "All reservation requests",
      iconBg: "bg-[#EAF0E9] text-[#294735]",
      accent: "from-[#294735] to-[#6D8B70]",
    },
    {
      title: "Pending Bookings",
      value: stats.pendingBookings,
      icon: Clock3,
      description: "Awaiting confirmation",
      iconBg: "bg-amber-50 text-amber-700",
      accent: "from-amber-400 to-orange-400",
    },
    {
      title: "Confirmed Bookings",
      value: stats.confirmedBookings,
      icon: CheckCircle2,
      description: "Successfully confirmed",
      iconBg: "bg-emerald-50 text-emerald-700",
      accent: "from-emerald-500 to-teal-500",
    },
    {
      title: "Cancelled Bookings",
      value: stats.cancelledBookings,
      icon: XCircle,
      description: "Cancelled reservations",
      iconBg: "bg-red-50 text-red-700",
      accent: "from-red-400 to-rose-500",
    },
  ];

  const progress = [
    {
      label: "Confirmed",
      value: Number(stats.confirmedBookings || 0),
      color: "bg-emerald-600",
      track: "bg-emerald-100",
    },
    {
      label: "Pending",
      value: Number(stats.pendingBookings || 0),
      color: "bg-amber-500",
      track: "bg-amber-100",
    },
    {
      label: "Cancelled",
      value: Number(stats.cancelledBookings || 0),
      color: "bg-red-500",
      track: "bg-red-100",
    },
  ];

  const SidebarContent = () => (
    <>
      {/* Brand */}
      <div className="border-b border-white/10 px-6 py-7">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D7B77C] text-[#294735] shadow-lg shadow-black/10">
            <House size={25} />
          </div>

          <div>
            <h2 className="font-bold leading-tight text-white">
              Shree Hari Har
            </h2>
            <p className="mt-1 text-xs text-[#D7B77C]">Kripa Home Stay</p>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="text-[10px] font-semibold uppercase tracking-wider text-white/60">
            Management Portal
          </span>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-4 py-7">
        <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-white/35">
          Main Menu
        </p>

        <div className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`group flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition duration-200 ${
                  active
                    ? "bg-[#D7B77C] text-[#294735] shadow-lg shadow-black/10"
                    : "text-white/65 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon
                  size={19}
                  className={
                    active
                      ? "text-[#294735]"
                      : "text-white/50 group-hover:text-[#D7B77C]"
                  }
                />
                {item.label}

                {active && <ChevronRight size={17} className="ml-auto" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Admin Account */}
      <div className="mt-auto p-4">
        <div className="mb-4 rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D7B77C] font-bold text-[#294735]">
              {(admin?.name || "A").charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white">Admin Account</p>
              <p className="text-[10px] text-white/40">Property Manager</p>
            </div>
          </div>

          <p className="truncate text-sm font-semibold text-white">
            {admin?.name || "Administrator"}
          </p>
          <p className="mt-1 truncate text-xs text-white/40">
            {admin?.email || "Admin Account"}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-200 transition hover:bg-red-500/10 hover:text-red-100"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#F5F6F1]">
      {/* Mobile Sidebar */}
      {mobileMenu && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Close sidebar"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileMenu(false)}
          />

          <aside className="relative flex h-full w-[285px] max-w-[85vw] flex-col bg-[#20392B] shadow-2xl">
            <button
              onClick={() => setMobileMenu(false)}
              className="absolute right-4 top-5 z-10 rounded-lg p-2 text-white/70 hover:bg-white/10"
              aria-label="Close menu"
            >
              <X size={21} />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[265px] flex-col bg-[#20392B] shadow-xl lg:flex">
        <SidebarContent />
      </aside>

      {/* Main Area */}
      <div className="min-h-screen lg:ml-[265px]">
        {/* Topbar */}
        <header className="sticky top-0 z-30 border-b border-[#E8E7DE] bg-white/90 px-4 py-4 backdrop-blur-xl sm:px-7 lg:px-9">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenu(true)}
                className="rounded-xl bg-[#F3F5EF] p-2.5 text-[#294735] transition hover:bg-[#E8EEE5] lg:hidden"
                aria-label="Open menu"
              >
                <Menu size={21} />
              </button>

              <div>
                <div className="flex items-center gap-2 text-[11px] text-gray-400">
                  <span>Home</span>
                  <ChevronRight size={12} />
                  <span className="font-semibold text-[#A27B42]">
                    Admin Panel
                  </span>
                </div>

                <h1 className="mt-1 text-lg font-bold text-[#294735] sm:text-xl">
                  Dashboard Overview
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className="flex items-center gap-2 rounded-xl bg-[#294735] px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#20392B] disabled:opacity-60 sm:px-4"
              >
                <RefreshCw
                  size={16}
                  className={refreshing ? "animate-spin" : ""}
                />
                <span className="hidden sm:inline">
                  {refreshing ? "Refreshing..." : "Refresh"}
                </span>
              </button>

              <div className="hidden items-center gap-3 border-l border-gray-200 pl-4 sm:flex">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#294735] font-bold text-[#D7B77C]">
                  {(admin?.name || "A").charAt(0).toUpperCase()}
                </div>

                <div>
                  <p className="text-sm font-bold text-gray-800">
                    {admin?.name || "Admin"}
                  </p>
                  <p className="text-[10px] text-gray-400">Administrator</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1600px] px-4 py-6 sm:px-7 sm:py-8 lg:px-9">
          {/* Welcome Banner */}
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mb-8 overflow-hidden rounded-[28px] bg-[#20392B] p-6 shadow-xl shadow-[#20392B]/10 sm:p-9"
          >
            <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border-[35px] border-white/5" />
            <div className="pointer-events-none absolute -right-5 -top-20 h-64 w-64 rounded-full border border-[#D7B77C]/20" />
            <div className="pointer-events-none absolute bottom-0 right-1/3 h-40 w-40 rounded-full bg-[#D7B77C]/10 blur-3xl" />

            <div className="relative z-10 flex flex-col justify-between gap-7 md:flex-row md:items-center">
              <div>
                <div className="mb-4 flex items-center gap-2">
                  <Sparkles size={16} className="text-[#D7B77C]" />
                  <p className="text-xs font-bold uppercase tracking-[2px] text-[#D7B77C]">
                    Welcome Back
                  </p>
                </div>

                <h2 className="text-2xl font-bold leading-tight text-white sm:text-4xl">
                  Hello, {admin?.name?.split(" ")[0] || "Admin"}!
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-7 text-white/60">
                  Manage your home stay reservations, monitor guest activity and
                  keep your property operations organized from one place.
                </p>

                <div className="mt-5 flex items-center gap-2 text-xs text-white/50">
                  <MapPin size={14} className="text-[#D7B77C]" />
                  Bamitha, Madhya Pradesh
                </div>
              </div>

              <button
                onClick={() => navigate("/admin/bookings")}
                className="flex shrink-0 items-center justify-center gap-3 rounded-xl bg-[#D7B77C] px-5 py-3.5 text-sm font-bold text-[#20392B] shadow-lg transition hover:-translate-y-1 hover:bg-[#E5C994]"
              >
                Manage Bookings
                <ArrowUpRight size={19} />
              </button>
            </div>
          </motion.section>

          {/* Error */}
          {error && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <div className="flex items-center gap-2">
                <XCircle size={18} />
                {error}
              </div>

              <button onClick={handleRefresh} className="font-bold underline">
                Try Again
              </button>
            </div>
          )}

          {/* Section Heading */}
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#A27B42]">
                Performance Overview
              </p>
              <h2 className="mt-1 text-xl font-bold text-[#294735] sm:text-2xl">
                Booking Statistics
              </h2>
              <p className="mt-1 text-xs text-gray-400">
                Live information from your database
              </p>
            </div>

            <span className="flex items-center gap-2 rounded-full border border-[#DFE8DC] bg-white px-3 py-2 text-[10px] font-bold text-[#294735]">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Live Dashboard
            </span>
          </div>

          {/* Statistics */}
          <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.07 }}
                  className="group relative overflow-hidden rounded-2xl border border-[#E7E8DE] bg-white p-5 shadow-[0_5px_25px_rgba(32,57,43,0.035)] transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div
                    className={`absolute left-0 top-0 h-1 w-full bg-gradient-to-r ${card.accent}`}
                  />

                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${card.iconBg}`}
                    >
                      <Icon size={22} />
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-gray-300 transition group-hover:text-[#B58A45]"
                    />
                  </div>

                  <h3 className="mt-5 text-3xl font-bold tracking-tight text-[#294735]">
                    {loading
                      ? "..."
                      : Number(card.value || 0).toLocaleString("en-IN")}
                  </h3>

                  <p className="mt-1 text-sm font-bold text-gray-700">
                    {card.title}
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    {card.description}
                  </p>
                </motion.div>
              );
            })}
          </section>

          {/* Revenue and Booking Status */}
          <section className="mb-8 grid grid-cols-1 gap-5 xl:grid-cols-3">
            {/* Confirmed Booking Value */}
            <div className="relative overflow-hidden rounded-2xl border border-[#E7E8DE] bg-white p-6 shadow-sm xl:col-span-2 sm:p-7">
              <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-[#EAF0E9]/70 blur-2xl" />

              <div className="relative">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#A27B42]">
                      Financial Overview
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-[#294735]">
                      Confirmed Booking Value
                    </h3>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF0E9] text-[#294735]">
                    <Wallet size={24} />
                  </div>
                </div>

                <h2 className="mt-7 break-words text-3xl font-bold tracking-tight text-[#294735] sm:text-4xl">
                  {loading
                    ? "..."
                    : formatCurrency(stats.confirmedBookingValue)}
                </h2>

                <p className="mt-2 text-xs text-gray-400">
                  Estimated value of confirmed reservations
                </p>

                <div className="mt-7 grid grid-cols-2 gap-4 border-t border-gray-100 pt-6">
                  <div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <CalendarCheck size={15} />
                      <p className="text-xs">Confirmed Reservations</p>
                    </div>
                    <p className="mt-2 text-2xl font-bold text-[#294735]">
                      {loading ? "..." : stats.confirmedBookings}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <ClipboardListIcon />
                      <p className="text-xs">Total Reservations</p>
                    </div>
                    <p className="mt-2 text-2xl font-bold text-[#294735]">
                      {loading ? "..." : stats.totalBookings}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Status */}
            <div className="rounded-2xl border border-[#E7E8DE] bg-white p-6 shadow-sm sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#A27B42]">
                    Overview
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-[#294735]">
                    Booking Status
                  </h3>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0F3EC] text-[#294735]">
                  <Activity size={21} />
                </div>
              </div>

              <div className="mt-8 space-y-6">
                {progress.map((item) => {
                  const percent = total
                    ? Math.min((item.value / total) * 100, 100)
                    : 0;

                  return (
                    <div key={item.label}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span className="font-medium text-gray-600">
                          {item.label}
                        </span>
                        <span className="font-bold text-[#294735]">
                          {loading ? "..." : item.value}
                        </span>
                      </div>

                      <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${item.color}`}
                          style={{
                            width: `${loading ? 0 : percent}%`,
                          }}
                        />
                      </div>

                      <p className="mt-1.5 text-right text-[10px] text-gray-400">
                        {loading ? "—" : `${percent.toFixed(1)}%`}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Quick Navigation */}
          <section className="mb-8">
            <div className="mb-5">
              <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#A27B42]">
                Quick Access
              </p>
              <h2 className="mt-1 text-xl font-bold text-[#294735]">
                Manage Your Property
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  title: "All Bookings",
                  description: "View guest reservations",
                  icon: CalendarDays,
                  path: "/admin/bookings",
                },
                {
                  title: "Room Management",
                  description: "Manage your rooms",
                  icon: BedDouble,
                  path: "/admin/rooms",
                },
                {
                  title: "Guest Reviews",
                  description: "Manage guest feedback",
                  icon: MessageSquare,
                  path: "/admin/reviews",
                },
                {
                  title: "Dashboard",
                  description: "View property overview",
                  icon: LayoutDashboard,
                  path: "/admin/dashboard",
                },
                // {
                //   title: "Guest Records",
                //   description: "Manage guest details and ID documents",
                //   icon: Users,
                //   path: "/admin/guest-records",
                // },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.path + item.title}
                    onClick={() => navigate(item.path)}
                    className="group flex items-center gap-4 rounded-2xl border border-[#E7E8DE] bg-white p-4 text-left transition hover:-translate-y-1 hover:border-[#C9D5C6] hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF0E9] text-[#294735] transition group-hover:bg-[#294735] group-hover:text-white">
                      <Icon size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#294735]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[11px] text-gray-400">
                        {item.description}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-gray-300 transition group-hover:text-[#B58A45]"
                    />
                  </button>
                );
              })}
            </div>
          </section>

          {/* Recent Bookings */}
          <section className="overflow-hidden rounded-2xl border border-[#E7E8DE] bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[1.7px] text-[#A27B42]">
                  Latest Activity
                </p>
                <h2 className="mt-1 text-xl font-bold text-[#294735]">
                  Recent Bookings
                </h2>
                <p className="mt-1 text-xs text-gray-400">
                  Latest reservation requests from your guests
                </p>
              </div>

              <button
                onClick={() => navigate("/admin/bookings")}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#294735] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#20392B]"
              >
                View All Bookings
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Search */}
            <div className="border-b border-gray-100 p-4 sm:px-6">
              <div className="relative max-w-md">
                <Search
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="search"
                  placeholder="Search guest, phone or room..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-[#FAFBF8] py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#294735] focus:ring-4 focus:ring-[#294735]/5"
                />
              </div>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center p-14 text-gray-400">
                <RefreshCw size={25} className="animate-spin text-[#294735]" />
                <p className="mt-3 text-sm">Loading booking information...</p>
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="p-14 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F0F3EC] text-[#294735]">
                  <CalendarCheck size={28} />
                </div>

                <h3 className="mt-4 font-bold text-[#294735]">
                  No Bookings Found
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                  {search
                    ? "Try searching with a different keyword."
                    : "New reservation requests will appear here."}
                </p>
              </div>
            ) : (
              <>
                {/* Desktop Table */}
                <div className="hidden overflow-x-auto md:block">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#F8F9F5] text-[11px] font-bold uppercase tracking-wider text-gray-400">
                      <tr>
                        <th className="px-5 py-4">Guest Details</th>
                        <th className="px-5 py-4">Room</th>
                        <th className="px-5 py-4">Check-in</th>
                        <th className="px-5 py-4">Check-out</th>
                        <th className="px-5 py-4">Amount</th>
                        <th className="px-5 py-4">Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredBookings.map((booking) => (
                        <tr
                          key={booking._id}
                          className="border-t border-gray-100 transition hover:bg-[#FAFBF8]"
                        >
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF0E9] font-bold uppercase text-[#294735]">
                                {(booking.name || "G").charAt(0)}
                              </div>

                              <div className="min-w-0">
                                <p className="max-w-[160px] truncate font-bold text-[#294735]">
                                  {booking.name || "Guest"}
                                </p>
                                <p className="mt-1 text-xs text-gray-400">
                                  {booking.phone || "—"}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2 text-gray-600">
                              <BedDouble size={16} className="text-[#B58A45]" />
                              {booking.roomName || "—"}
                            </div>
                          </td>

                          <td className="px-5 py-4 text-gray-600">
                            {formatDate(booking.checkIn)}
                          </td>

                          <td className="px-5 py-4 text-gray-600">
                            {formatDate(booking.checkOut)}
                          </td>

                          <td className="px-5 py-4 font-bold text-[#294735]">
                            {formatCurrency(booking.estimatedTotal)}
                          </td>

                          <td className="px-5 py-4">
                            <span
                              className={`inline-flex rounded-full border px-3 py-1.5 text-[10px] font-bold ${
                                statusConfig[booking.status] ||
                                "border-gray-200 bg-gray-100 text-gray-600"
                              }`}
                            >
                              {booking.status || "Unknown"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Booking Cards */}
                <div className="space-y-3 p-4 md:hidden">
                  {filteredBookings.map((booking) => (
                    <div
                      key={booking._id}
                      className="rounded-2xl border border-[#E8EAE3] bg-[#FCFDFB] p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF0E9] font-bold uppercase text-[#294735]">
                            {(booking.name || "G").charAt(0)}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-[#294735]">
                              {booking.name || "Guest"}
                            </p>
                            <p className="mt-1 text-xs text-gray-400">
                              {booking.phone || "—"}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-bold ${
                            statusConfig[booking.status] ||
                            "border-gray-200 bg-gray-100 text-gray-600"
                          }`}
                        >
                          {booking.status || "Unknown"}
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4 text-xs">
                        <div>
                          <p className="text-gray-400">Room</p>
                          <p className="mt-1 font-semibold text-[#294735]">
                            {booking.roomName || "—"}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-400">Booking Amount</p>
                          <p className="mt-1 font-bold text-[#294735]">
                            {formatCurrency(booking.estimatedTotal)}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-400">Check-in</p>
                          <p className="mt-1 font-semibold text-[#294735]">
                            {formatDate(booking.checkIn)}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-400">Check-out</p>
                          <p className="mt-1 font-semibold text-[#294735]">
                            {formatDate(booking.checkOut)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            <div className="flex flex-col justify-between gap-2 border-t border-gray-100 px-5 py-4 text-xs text-gray-400 sm:flex-row sm:items-center">
              <span>
                Showing {filteredBookings.length} recent booking records.
              </span>

              <button
                onClick={() => navigate("/admin/bookings")}
                className="font-bold text-[#294735] transition hover:text-[#B58A45]"
              >
                Manage all reservations →
              </button>
            </div>
          </section>

          {/* Footer */}
          <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7DE] pt-5 text-xs text-gray-400">
            <p>© {new Date().getFullYear()} Shree Hari Har Kripa Home Stay</p>
            <p className="flex items-center gap-2 font-medium text-[#294735]">
              <Sparkles size={14} className="text-[#B58A45]" />
              Admin Management Portal
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}

function ClipboardListIcon() {
  return <CalendarDays size={15} />;
}
