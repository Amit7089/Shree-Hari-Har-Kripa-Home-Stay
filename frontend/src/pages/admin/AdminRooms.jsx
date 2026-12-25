import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus, Search, BedDouble, Users, IndianRupee, Pencil, Trash2,
  X, ImagePlus, Wifi, Wind, Tv, Bath, Coffee, CheckCircle2,
  Eye, EyeOff, RefreshCw, LogOut, Save, Camera, UploadCloud,
  LayoutDashboard, CalendarDays, ChevronRight, House, Menu,
  Image, Sparkles, Check, AlertCircle, ChevronDown,
  MessageSquare, Maximize2, Armchair,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const MAX_IMAGES = 10;
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const ROOM_CATEGORIES = [
  { value: "balcony", label: "Balcony / Deluxe" },
  { value: "vaibhav", label: "Vaibhav / AC Deluxe" },
  { value: "standard", label: "Standard" },
];

const getCategoryLabel = (category) => {
  return (
    ROOM_CATEGORIES.find((item) => item.value === category)?.label ||
    "Category not selected"
  );
};

const emptyForm = {
  roomId: "",
  name: "",
  category: "",
  subtitle: "",
  description: "",
  longDescription: "",
  price: "",
  guests: "2 Guests",
  maxGuests: 2,
  beds: "1 Double Bed",
  badge: "",
  size: "",
  images: [],
  imagePublicIds: [],
  facilities: [],
  isAvailable: true,
};

const facilityOptions = [
  "Wi-Fi",
  "Air Conditioning",
  "Television",
  "Attached Bathroom",
  "Room Service",
  "Comfortable Bed",
  "Extra Space",
  "Coffee Maker",
  "Hot Water",
  "Wardrobe",
  "Balcony",
  "Mini Fridge",
];

const facilityIcons = {
  "Wi-Fi": Wifi,
  "Air Conditioning": Wind,
  Television: Tv,
  "Attached Bathroom": Bath,
  "Room Service": Coffee,
};

const inputClass =
  "w-full rounded-xl border border-[#E8E7DF] bg-[#FAFAF7] px-4 py-3 text-sm text-[#263D30] outline-none transition placeholder:text-gray-400 focus:border-[#294735] focus:bg-white focus:ring-4 focus:ring-[#294735]/5 disabled:cursor-not-allowed disabled:bg-gray-100";

const labelClass =
  "mb-2 block text-[13px] font-semibold text-[#34483A]";

const sectionTitleClass =
  "text-base font-bold text-[#294735]";

export default function AdminRooms() {
  const navigate = useNavigate();

  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(emptyForm);
  const [imageInput, setImageInput] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);

  const [mobileMenu, setMobileMenu] = useState(false);

  // Store preview URLs to avoid revoking them on every state update.
  const previewUrlsRef = useRef(new Set());

  const getToken = () => sessionStorage.getItem("adminToken");

  const handleUnauthorized = () => {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("adminInfo");
    navigate("/admin/login", { replace: true });
  };

  const fetchRooms = useCallback(async () => {
    const token = getToken();

    if (!token) {
      navigate("/admin/login", { replace: true });
      return;
    }

    try {
      setError("");

      const response = await fetch(
        `${API_URL}/api/rooms/admin/all`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        handleUnauthorized();
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load rooms.");
      }

      setRooms(Array.isArray(data.rooms) ? data.rooms : []);
    } catch (err) {
      setError(err.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  // Revoke all remaining previews only when this page unmounts.
  useEffect(() => {
    return () => {
      previewUrlsRef.current.forEach((url) => {
        URL.revokeObjectURL(url);
      });

      previewUrlsRef.current.clear();
    };
  }, []);

  const stats = useMemo(() => ({
    total: rooms.length,
    available: rooms.filter((room) => room.isAvailable).length,
    hidden: rooms.filter((room) => !room.isAvailable).length,
  }), [rooms]);

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        (room.name || "").toLowerCase().includes(query) ||
        (room.roomId || "").toLowerCase().includes(query);

      const matchesFilter =
        filter === "All" ||
        (filter === "Available" && room.isAvailable) ||
        (filter === "Hidden" && !room.isAvailable);

      return matchesSearch && matchesFilter;
    });
  }, [rooms, search, filter]);

  const notifySuccess = (message) => {
    setSuccess(message);
    setError("");

    window.setTimeout(() => {
      setSuccess((current) =>
        current === message ? "" : current
      );
    }, 4500);
  };

  const clearSelectedFiles = () => {
    selectedFiles.forEach((item) => {
      URL.revokeObjectURL(item.preview);
      previewUrlsRef.current.delete(item.preview);
    });

    setSelectedFiles([]);
  };

  const openAddModal = () => {
    clearSelectedFiles();
    setEditingId(null);
    setForm({ ...emptyForm });
    setImageInput("");
    setError("");
    setModalOpen(true);
  };

  const openEditModal = (room) => {
    clearSelectedFiles();

    const images = Array.isArray(room.images)
      ? room.images
      : [];

    const publicIds = Array.isArray(room.imagePublicIds)
      ? room.imagePublicIds
      : [];

    setEditingId(room._id);

    setForm({
      roomId: room.roomId || "",
      name: room.name || "",
      category: room.category || "",
      subtitle: room.subtitle || "",
      description: room.description || "",
      longDescription: room.longDescription || "",
      price: room.price ?? "",
      guests: room.guests || "2 Guests",
      maxGuests: room.maxGuests || 2,
      beds: room.beds || "1 Double Bed",
      badge: room.badge || "",
      size: room.size || "",
      images,
      imagePublicIds: images.map(
        (_, index) => publicIds[index] || ""
      ),
      facilities: Array.isArray(room.facilities)
        ? room.facilities.map((item) =>
            typeof item === "string" ? item : item.name
          )
        : [],
      isAvailable: room.isAvailable !== false,
    });

    setImageInput("");
    setError("");
    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving || uploading) return;

    clearSelectedFiles();
    setModalOpen(false);
    setError("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addImage = () => {
    const url = imageInput.trim();

    if (!url) return;

    try {
      const parsed = new URL(url);

      if (!["http:", "https:"].includes(parsed.protocol)) {
        throw new Error("Invalid URL");
      }

      if (form.images.includes(url)) {
        setError("This image has already been added.");
        return;
      }

      if (form.images.length + selectedFiles.length >= MAX_IMAGES) {
        setError(`Maximum ${MAX_IMAGES} photos are allowed.`);
        return;
      }

      setForm((prev) => ({
        ...prev,
        images: [...prev.images, url],
        imagePublicIds: [...prev.imagePublicIds, ""],
      }));

      setImageInput("");
      setError("");
    } catch {
      setError("Enter a valid public image URL starting with https://");
    }
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files || []);

    if (!files.length) return;

    const remaining =
      MAX_IMAGES - form.images.length - selectedFiles.length;

    if (files.length > remaining) {
      setError(`You can select only ${remaining} more photo(s).`);
      e.target.value = "";
      return;
    }

    const validFiles = [];

    for (const file of files) {
      if (!file.type.startsWith("image/")) {
        setError(`${file.name} is not a valid image.`);
        continue;
      }

      if (file.size > MAX_IMAGE_SIZE) {
        setError(`${file.name} is larger than 5 MB.`);
        continue;
      }

      const preview = URL.createObjectURL(file);

      previewUrlsRef.current.add(preview);

      validFiles.push({
        file,
        preview,
      });
    }

    setSelectedFiles((prev) => [...prev, ...validFiles]);
    setError("");
    e.target.value = "";
  };

  const removeImage = (index) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
      imagePublicIds: prev.imagePublicIds.filter(
        (_, i) => i !== index
      ),
    }));
  };

  const removeSelectedFile = (index) => {
    setSelectedFiles((prev) => {
      const item = prev[index];

      if (item) {
        URL.revokeObjectURL(item.preview);
        previewUrlsRef.current.delete(item.preview);
      }

      return prev.filter((_, i) => i !== index);
    });
  };

  const toggleFacility = (facility) => {
    setForm((prev) => ({
      ...prev,
      facilities: prev.facilities.includes(facility)
        ? prev.facilities.filter((item) => item !== facility)
        : [...prev.facilities, facility],
    }));
  };

  // Cloudinary image upload with readable server error handling.
  const uploadImages = async (token) => {
    if (!selectedFiles.length) {
      return {
        images: [],
        imagePublicIds: [],
      };
    }

    const formData = new FormData();

    selectedFiles.forEach((item) => {
      formData.append("images", item.file);
    });

    const response = await fetch(
      `${API_URL}/api/rooms/upload`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      }
    );

    const responseText = await response.text();

    let data = {};

    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch {
      data = {
        message: responseText.slice(0, 300),
      };
    }

    if (response.status === 401 || response.status === 403) {
      handleUnauthorized();
      throw new Error("Admin session expired. Please login again.");
    }

    if (!response.ok || !data.success) {
      const detail =
        data.message || `Server returned HTTP ${response.status}.`;

      throw new Error(`Image upload failed: ${detail}`);
    }

    if (
      !Array.isArray(data.images) ||
      data.images.length !== selectedFiles.length
    ) {
      throw new Error("Invalid image upload response from server.");
    }

    return {
      images: data.images.map((item) => item.url).filter(Boolean),
      imagePublicIds: data.images.map(
        (item) => item.publicId || ""
      ),
    };
  };
    const handleSubmit = async (e) => {
    e.preventDefault();

    const token = getToken();

    if (!token) {
      navigate("/admin/login", { replace: true });
      return;
    }

    if (!editingId && !form.roomId.trim()) {
      setError("Please enter a unique Room ID.");
      return;
    }

    if (
      !editingId &&
      !/^[a-zA-Z0-9]+(-[a-zA-Z0-9]+)*$/.test(form.roomId.trim())
    ) {
      setError("Room ID can contain letters, numbers and single hyphens.");
      return;
    }

    if (!form.name.trim()) {
      setError("Please enter a room name.");
      return;
    }

    if (!form.category) {
      setError("Please select a room category.");
      return;
    }

    if (!form.description.trim()) {
      setError("Please enter a short room description.");
      return;
    }

    if (!form.images.length && !selectedFiles.length) {
      setError("Please add at least one room photo.");
      return;
    }

    if (form.images.length + selectedFiles.length > MAX_IMAGES) {
      setError(`Maximum ${MAX_IMAGES} photos are allowed.`);
      return;
    }

    if (!form.facilities.length) {
      setError("Please select at least one facility.");
      return;
    }

    if (
      !Number.isFinite(Number(form.price)) ||
      Number(form.price) < 0 ||
      !Number.isInteger(Number(form.maxGuests)) ||
      Number(form.maxGuests) < 1
    ) {
      setError("Enter a valid price and guest capacity.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      let uploaded = {
        images: [],
        imagePublicIds: [],
      };

      if (selectedFiles.length) {
        setUploading(true);
        uploaded = await uploadImages(token);
        setUploading(false);
      }

      const finalImages = [
        ...form.images,
        ...uploaded.images,
      ];

      const finalPublicIds = [
        ...form.imagePublicIds,
        ...uploaded.imagePublicIds,
      ];

      const payload = {
        ...form,
        roomId: form.roomId.trim().toLowerCase(),
        name: form.name.trim(),
        category: form.category,
        subtitle: form.subtitle.trim(),
        description: form.description.trim(),
        longDescription: form.longDescription.trim(),
        price: Number(form.price),
        maxGuests: Number(form.maxGuests),
        images: finalImages,
        imagePublicIds: finalPublicIds,
        facilities: form.facilities.map((name) => ({ name })),
      };

      const response = await fetch(
        editingId
          ? `${API_URL}/api/rooms/${editingId}`
          : `${API_URL}/api/rooms`,
        {
          method: editingId ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        handleUnauthorized();
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to save room.");
      }

      clearSelectedFiles();
      setModalOpen(false);
      setForm({ ...emptyForm });
      setEditingId(null);

      notifySuccess(
        editingId
          ? "Room details updated successfully."
          : "New room added successfully."
      );

      await fetchRooms();
    } catch (err) {
      setError(err.message || "Unable to save room.");
    } finally {
      setSaving(false);
      setUploading(false);
    }
  };

  const toggleAvailability = async (room) => {
    const token = getToken();

    if (!token) {
      navigate("/admin/login", { replace: true });
      return;
    }

    try {
      setError("");

      const response = await fetch(
        `${API_URL}/api/rooms/${room._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            isAvailable: !room.isAvailable,
          }),
        }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        handleUnauthorized();
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Availability update failed.");
      }

      notifySuccess(
        room.isAvailable
          ? `${room.name} is now hidden from the website.`
          : `${room.name} is now available.`
      );

      await fetchRooms();
    } catch (err) {
      setError(err.message || "Unable to update availability.");
    }
  };

  const deleteRoom = async (room) => {
    const token = getToken();

    if (!token) {
      navigate("/admin/login", { replace: true });
      return;
    }

    if (
      !window.confirm(
        `Remove ${room.name} from the public website?`
      )
    ) {
      return;
    }

    try {
      setError("");

      const response = await fetch(
        `${API_URL}/api/rooms/${room._id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.status === 401 || response.status === 403) {
        handleUnauthorized();
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to remove room.");
      }

      notifySuccess(`${room.name} was removed from the public listing.`);

      await fetchRooms();
    } catch (err) {
      setError(err.message || "Unable to remove room.");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("adminInfo");
    navigate("/admin/login", { replace: true });
  };

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN");

  const Sidebar = () => (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-white/10 px-6 py-7">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D7B77C] text-[#20392B] shadow-lg">
          <House size={25} />
        </div>

        <div>
          <h2 className="font-bold text-white">Shree Hari Har</h2>
          <p className="mt-1 text-xs text-[#D7B77C]">Kripa Home Stay</p>
        </div>
      </div>

      <div className="px-4 py-7">
        <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-white/40">
          Main Menu
        </p>

        <button
          onClick={() => navigate("/admin/dashboard")}
          className="mb-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/65 transition hover:bg-white/10 hover:text-white"
        >
          <LayoutDashboard size={19} />
          Dashboard
          <ChevronRight size={16} className="ml-auto" />
        </button>

        <button
          onClick={() => navigate("/admin/bookings")}
          className="mb-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/65 transition hover:bg-white/10 hover:text-white"
        >
          <CalendarDays size={19} />
          All Bookings
          <ChevronRight size={16} className="ml-auto" />
        </button>

        <button className="mb-2 flex w-full items-center gap-3 rounded-xl bg-[#D7B77C] px-4 py-3 text-sm font-bold text-[#20392B] shadow-lg">
          <BedDouble size={19} />
          Room Management
          <ChevronRight size={16} className="ml-auto" />
        </button>

        <button
          onClick={() => navigate("/admin/reviews")}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/65 transition hover:bg-white/10 hover:text-white"
        >
          <MessageSquare size={19} />
          Guest Reviews
          <ChevronRight size={16} className="ml-auto" />
        </button>
      </div>

      <div className="mt-auto p-4">
        <div className="mb-4 rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs text-white/45">Management Panel</p>
          <p className="mt-1 text-sm font-semibold text-white">
            Property Administrator
          </p>
          <p className="mt-1 text-xs text-white/40">
            Room & Pricing Control
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-200 transition hover:bg-red-500/10"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );

  const statCards = [
    {
      label: "Total Rooms",
      value: stats.total,
      icon: BedDouble,
      description: "Rooms in your property",
      tone: "bg-[#294735]/10 text-[#294735]",
    },
    {
      label: "Available Rooms",
      value: stats.available,
      icon: CheckCircle2,
      description: "Visible on your website",
      tone: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Hidden Rooms",
      value: stats.hidden,
      icon: EyeOff,
      description: "Not visible to guests",
      tone: "bg-amber-50 text-amber-700",
    },
  ];
    return (
    <div className="min-h-screen bg-[#F6F6F1] text-[#263D30]">

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <button
              aria-label="Close navigation"
              onClick={() => setMobileMenu(false)}
              className="absolute inset-0 bg-black/55"
            />

            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ duration: 0.25 }}
              className="relative flex h-full w-[280px] max-w-[85vw] flex-col bg-[#20392B]"
            >
              <button
                onClick={() => setMobileMenu(false)}
                className="absolute right-4 top-5 z-10 rounded-lg bg-white/10 p-2 text-white"
                aria-label="Close menu"
              >
                <X size={21} />
              </button>

              <Sidebar />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] flex-col bg-[#20392B] shadow-xl lg:flex">
        <Sidebar />
      </aside>

      {/* Main Content */}
      <div className="min-h-screen lg:ml-[260px]">

        {/* Topbar */}
        <header className="sticky top-0 z-30 border-b border-[#E9E7DF] bg-white/95 px-4 py-4 backdrop-blur-xl sm:px-7 lg:px-9">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenu(true)}
                className="rounded-xl bg-[#F5F4EE] p-2.5 text-[#294735] lg:hidden"
                aria-label="Open navigation"
              >
                <Menu size={21} />
              </button>

              <div>
                <p className="text-[11px] text-gray-400">
                  Home / Admin / Rooms
                </p>
                <h1 className="text-lg font-bold text-[#294735] sm:text-xl">
                  Room Management
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setLoading(true);
                  fetchRooms();
                }}
                disabled={loading}
                className="flex items-center gap-2 rounded-xl border border-[#E8E7DF] px-3 py-2.5 text-sm font-medium text-[#294735] transition hover:bg-[#F7F7F2] disabled:opacity-50"
              >
                <RefreshCw
                  size={16}
                  className={loading ? "animate-spin" : ""}
                />
                <span className="hidden sm:inline">Refresh</span>
              </button>

              <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-[#294735] font-bold text-[#D7B77C] shadow-sm sm:flex">
                A
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-9">

          {/* Hero */}
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mb-7 overflow-hidden rounded-3xl bg-gradient-to-br from-[#294735] to-[#172E21] p-6 shadow-lg sm:p-8"
          >
            <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/5" />
            <div className="absolute -bottom-20 right-36 h-52 w-52 rounded-full bg-[#D7B77C]/10" />

            <div className="absolute right-10 top-10 hidden text-[#D7B77C]/10 sm:block">
              <House size={150} strokeWidth={0.7} />
            </div>

            <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <div className="mb-3 flex items-center gap-2 text-[#D7B77C]">
                  <Sparkles size={16} />
                  <span className="text-[11px] font-bold uppercase tracking-[2px]">
                    Property Control Center
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Manage Your Rooms
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-6 text-white/65">
                  Manage room information, categories, photos, facilities,
                  pricing and availability from one convenient dashboard.
                </p>
              </div>

              <button
                onClick={openAddModal}
                className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#D7B77C] px-5 py-3.5 text-sm font-bold text-[#20392B] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#E8CC9B]"
              >
                <Plus size={19} />
                Add New Room
              </button>
            </div>
          </motion.section>

          {/* Error Notification */}
          {error && !modalOpen && (
            <div className="mb-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={19} className="mt-0.5 shrink-0" />
              <span>{error}</span>
              <button
                onClick={() => setError("")}
                className="ml-auto"
                aria-label="Dismiss error"
              >
                <X size={17} />
              </button>
            </div>
          )}

          {/* Success Notification */}
          <AnimatePresence>
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-5 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 shadow-sm"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <CheckCircle2 size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-emerald-800">
                    Successfully Updated
                  </p>
                  <p className="mt-1 text-xs text-emerald-700">
                    {success}
                  </p>
                </div>

                <button
                  onClick={() => setSuccess("")}
                  className="rounded-lg p-2 text-emerald-700 hover:bg-emerald-100"
                  aria-label="Dismiss notification"
                >
                  <X size={17} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Statistics */}
          <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {statCards.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-2xl border border-[#E9E7DF] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        {item.label}
                      </p>

                      <h3 className="mt-2 text-3xl font-bold text-[#294735]">
                        {loading ? "..." : item.value}
                      </h3>

                      <p className="mt-1 text-[11px] text-gray-400">
                        {item.description}
                      </p>
                    </div>

                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.tone}`}>
                      <Icon size={23} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </section>

          {/* Room List Toolbar */}
          <section className="mb-6 rounded-2xl border border-[#E9E7DF] bg-white p-4 shadow-sm sm:p-5">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                <h3 className="font-bold text-[#294735]">
                  Your Property Rooms
                </h3>
                <p className="mt-1 text-xs text-gray-400">
                  {rooms.length} rooms registered in your database
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative min-w-0 sm:min-w-[260px]">
                  <Search
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by room name or ID..."
                    className="w-full rounded-xl border border-[#E8E7DF] bg-[#FAFAF7] py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#294735] focus:bg-white"
                  />
                </div>

                <div className="relative">
                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-[#E8E7DF] bg-[#FAFAF7] py-3 pl-4 pr-10 text-sm text-[#294735] outline-none focus:border-[#294735]"
                  >
                    <option value="All">All Rooms</option>
                    <option value="Available">Available</option>
                    <option value="Hidden">Hidden</option>
                  </select>

                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Room Cards */}
          {loading ? (
            <div className="rounded-2xl border border-[#E9E7DF] bg-white p-16 text-center text-gray-500">
              <RefreshCw size={28} className="mx-auto mb-3 animate-spin text-[#294735]" />
              <p className="font-medium">Loading your rooms...</p>
              <p className="mt-1 text-xs text-gray-400">
                Please wait while we fetch your room details.
              </p>
            </div>
          ) : filteredRooms.length === 0 ? (
            <div className="rounded-2xl border border-[#E9E7DF] bg-white p-14 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#294735]/5 text-[#294735]">
                <BedDouble size={34} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#294735]">
                {rooms.length === 0 ? "No Rooms Added Yet" : "No Rooms Found"}
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm text-gray-400">
                {rooms.length === 0
                  ? "Start by adding your first room to your property."
                  : "Try another search or change the availability filter."}
              </p>

              {rooms.length === 0 && (
                <button
                  onClick={openAddModal}
                  className="mt-5 rounded-xl bg-[#294735] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#20392B]"
                >
                  <Plus size={16} className="mr-2 inline" />
                  Add Your First Room
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
              {filteredRooms.map((room, index) => (
                <motion.article
                  key={room._id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(index * 0.05, 0.3) }}
                  className="group overflow-hidden rounded-2xl border border-[#E9E7DF] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-60 overflow-hidden bg-[#E9EDE5]">
                    {room.images?.[0] ? (
                      <img
                        src={room.images[0]}
                        alt={room.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center text-[#829381]">
                        <ImagePlus size={42} />
                        <span className="mt-2 text-xs">
                          Room image unavailable
                        </span>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-[#17251C]/80 via-transparent to-black/10" />

                    <span className={`absolute left-4 top-4 flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-bold shadow-sm ${
                      room.isAvailable
                        ? "bg-white text-emerald-700"
                        : "bg-white text-gray-600"
                    }`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${
                        room.isAvailable ? "bg-emerald-500" : "bg-gray-400"
                      }`} />
                      {room.isAvailable ? "Available" : "Hidden"}
                    </span>

                    {room.badge && (
                      <span className="absolute right-4 top-4 rounded-full bg-[#D7B77C] px-3 py-1.5 text-[11px] font-bold text-[#294735] shadow-sm">
                        {room.badge}
                      </span>
                    )}

                    <div className="absolute bottom-4 left-5 text-white">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-white/70">
                        {room.roomId}
                      </p>
                      <h3 className="mt-1 text-2xl font-bold">
                        {room.name}
                      </h3>
                      {room.subtitle && (
                        <p className="mt-1 text-xs text-white/75">
                          {room.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-lg bg-black/40 px-3 py-2 text-xs text-white backdrop-blur-md">
                      <Image size={14} />
                      {room.images?.length || 0} Photos
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="rounded-lg bg-[#294735]/10 px-3 py-2 text-xs font-bold text-[#294735]">
                        {getCategoryLabel(room.category)}
                      </span>
                      <span className="text-[11px] text-gray-400">
                        {room.size || "Size not specified"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium text-gray-400">
                          Price per night
                        </p>
                        <div className="mt-1 flex items-center gap-1 text-2xl font-bold text-[#294735]">
                          <IndianRupee size={20} />
                          {formatPrice(room.price)}
                        </div>
                      </div>

                      <div className="rounded-xl bg-[#F7F7F2] px-3 py-2 text-right">
                        <p className="text-[10px] font-bold uppercase tracking-wide text-gray-400">
                          Capacity
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-sm font-bold text-[#294735]">
                          <Users size={15} />
                          {room.maxGuests || 2} Guests
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
                      {room.description || "No room description added."}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {(room.facilities || []).slice(0, 3).map((facility, i) => {
                        const name = typeof facility === "string"
                          ? facility
                          : facility.name;

                        return (
                          <span
                            key={`${name}-${i}`}
                            className="rounded-lg border border-[#EAE9E1] bg-[#FAFAF7] px-2.5 py-1.5 text-[11px] text-gray-600"
                          >
                            {name}
                          </span>
                        );
                      })}

                      {(room.facilities || []).length > 3 && (
                        <span className="px-1 py-1.5 text-[11px] font-medium text-[#9A7136]">
                          +{room.facilities.length - 3} more
                        </span>
                      )}
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <div className="flex items-center gap-2 rounded-xl bg-[#F7F7F2] p-3">
                        <Armchair size={16} className="shrink-0 text-[#9A7136]" />
                        <span className="truncate text-xs text-gray-600">
                          {room.beds || "Bed details not set"}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 rounded-xl bg-[#F7F7F2] p-3">
                        <Maximize2 size={16} className="shrink-0 text-[#9A7136]" />
                        <span className="truncate text-xs text-gray-600">
                          {room.size || "Size not specified"}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-2 border-t border-gray-100 pt-4">
                      <button
                        onClick={() => openEditModal(room)}
                        className="flex items-center justify-center gap-2 rounded-xl bg-[#294735] py-3 text-sm font-semibold text-white transition hover:bg-[#20392B]"
                      >
                        <Pencil size={15} />
                        Edit Details
                      </button>

                      <button
                        onClick={() => toggleAvailability(room)}
                        className="flex items-center justify-center gap-2 rounded-xl border border-[#E8E7DF] py-3 text-sm font-semibold text-[#294735] transition hover:bg-[#F7F7F2]"
                      >
                        {room.isAvailable ? (
                          <>
                            <EyeOff size={15} />
                            Hide Room
                          </>
                        ) : (
                          <>
                            <Eye size={15} />
                            Show Room
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => deleteRoom(room)}
                        className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-red-50 py-2.5 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                      >
                        <Trash2 size={15} />
                        Remove from Website
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}

          <footer className="mt-9 border-t border-[#E9E7DF] py-5 text-center text-xs text-gray-400">
            © {new Date().getFullYear()} Shree Hari Har Kripa Home Stay · Admin Panel
          </footer>
        </main>
      </div>

      {/* Add / Edit Room Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-[#17251C]/70 p-3 backdrop-blur-sm sm:p-6"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 25, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="my-auto w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl sm:rounded-3xl"
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-20 flex items-center justify-between bg-gradient-to-r from-[#20392B] to-[#294735] px-5 py-5 text-white sm:px-8">
                <div>
                  <div className="mb-1 flex items-center gap-2 text-[#D7B77C]">
                    <Sparkles size={15} />
                    <span className="text-[10px] font-bold uppercase tracking-[2px]">
                      Property Details
                    </span>
                  </div>

                  <h2 className="text-xl font-bold sm:text-2xl">
                    {editingId ? "Edit Room" : "Create New Room"}
                  </h2>

                  <p className="mt-1 text-xs text-white/55">
                    Add accurate room information for your guests.
                  </p>
                </div>

                <button
                  onClick={closeModal}
                  disabled={saving || uploading}
                  className="rounded-xl bg-white/10 p-2.5 transition hover:bg-white/20 disabled:opacity-50"
                  aria-label="Close form"
                >
                  <X size={21} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-7 p-5 sm:p-8">

                {/* Form Error */}
                {error && (
                  <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    <AlertCircle size={17} className="mt-0.5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Basic Information */}
                <section>
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#294735]/10 text-[#294735]">
                      <BedDouble size={20} />
                    </div>

                    <div>
                      <h3 className={sectionTitleClass}>
                        Basic Information
                      </h3>
                      <p className="text-xs text-gray-400">
                        Room name, category and description
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                    <div>
                      <label className={labelClass}>Room ID *</label>
                      <input
                        name="roomId"
                        value={form.roomId}
                        onChange={handleChange}
                        required
                        disabled={!!editingId}
                        pattern="^[a-zA-Z0-9]+(-[a-zA-Z0-9]+)*$"
                        title="Use letters, numbers and hyphens only."
                        placeholder="e.g. bataynam-room"
                        className={inputClass}
                      />
                      <p className="mt-1 text-[10px] text-gray-400">
                        Use letters, numbers and hyphens only.
                      </p>
                    </div>

                    <div>
                      <label className={labelClass}>Room Name *</label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="बटायनम कक्ष"
                        className={inputClass}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className={labelClass}>
                        Room Category *
                      </label>

                      <select
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                        required
                        className={inputClass}
                      >
                        <option value="">Select Room Category</option>

                        {ROOM_CATEGORIES.map((category) => (
                          <option
                            key={category.value}
                            value={category.value}
                          >
                            {category.label}
                          </option>
                        ))}
                      </select>

                      <p className="mt-1 text-[10px] text-gray-400">
                        Select the category in which this room should appear on the website.
                      </p>
                    </div>

                    <div className="sm:col-span-2">
                      <label className={labelClass}>Subtitle</label>
                      <input
                        name="subtitle"
                        value={form.subtitle}
                        onChange={handleChange}
                        placeholder="Comfort and peaceful stay"
                        className={inputClass}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className={labelClass}>Short Description *</label>
                      <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        required
                        rows={3}
                        placeholder="Describe this room..."
                        className={`${inputClass} resize-y`}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className={labelClass}>
                        Detailed Description
                      </label>
                      <textarea
                        name="longDescription"
                        value={form.longDescription}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Write full room details..."
                        className={`${inputClass} resize-y`}
                      />
                    </div>
                  </div>
                </section>

                <div className="border-t border-[#EEEDE6]" />

                {/* Pricing and Accommodation */}
                <section>
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D7B77C]/20 text-[#9A7136]">
                      <IndianRupee size={20} />
                    </div>

                    <div>
                      <h3 className={sectionTitleClass}>
                        Pricing & Accommodation
                      </h3>
                      <p className="text-xs text-gray-400">
                        Room rate and guest capacity
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>
                        Price Per Night (₹) *
                      </label>
                      <input
                        name="price"
                        type="number"
                        min="0"
                        step="1"
                        value={form.price}
                        onChange={handleChange}
                        required
                        placeholder="Enter room price"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Maximum Guests *
                      </label>
                      <input
                        name="maxGuests"
                        type="number"
                        min="1"
                        step="1"
                        value={form.maxGuests}
                        onChange={handleChange}
                        required
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Guest Display</label>
                      <input
                        name="guests"
                        value={form.guests}
                        onChange={handleChange}
                        placeholder="2 Guests"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Bed Type</label>
                      <input
                        name="beds"
                        value={form.beds}
                        onChange={handleChange}
                        placeholder="1 Double Bed"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Room Size</label>
                      <input
                        name="size"
                        value={form.size}
                        onChange={handleChange}
                        placeholder="e.g. 10 × 12"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Room Badge</label>
                      <input
                        name="badge"
                        value={form.badge}
                        onChange={handleChange}
                        placeholder="e.g. Popular Choice"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </section>

                <div className="border-t border-[#EEEDE6]" />

                {/* Room Gallery */}
                <section>
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#294735]/10 text-[#294735]">
                      <Camera size={20} />
                    </div>

                    <div>
                      <h3 className={sectionTitleClass}>
                        Room Gallery
                      </h3>
                      <p className="text-xs text-gray-400">
                        Upload multiple photos directly to Cloudinary
                      </p>
                    </div>
                  </div>

                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#C9D4C9] bg-[#F7F9F5] px-5 py-8 text-center transition hover:border-[#294735] hover:bg-[#F0F4ED]">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#294735]/10 text-[#294735]">
                      <UploadCloud size={28} />
                    </div>

                    <span className="mt-3 text-sm font-bold text-[#294735]">
                      Click to select room photos
                    </span>

                    <span className="mt-1 text-xs text-gray-500">
                      JPG, PNG, WEBP · Maximum 5 MB per photo
                    </span>

                    <span className="mt-1 text-xs text-gray-400">
                      Maximum {MAX_IMAGES} photos per room
                    </span>

                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={handleFileSelect}
                      disabled={saving || uploading}
                      className="hidden"
                    />
                  </label>

                  {/* Existing URL option */}
                  <div className="mt-4">
                    <p className="mb-2 text-xs font-semibold text-gray-500">
                      Or add an existing public image URL
                    </p>

                    <div className="flex flex-col gap-2 sm:flex-row">
                      <input
                        value={imageInput}
                        onChange={(e) => setImageInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            addImage();
                          }
                        }}
                        placeholder="Paste image URL (https://...)"
                        className={inputClass}
                      />

                      <button
                        type="button"
                        onClick={addImage}
                        disabled={saving || uploading}
                        className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#294735] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#20392B] disabled:opacity-50"
                      >
                        <Plus size={17} />
                        Add URL
                      </button>
                    </div>
                  </div>

                  {/* Image Previews */}
                  {(form.images.length > 0 || selectedFiles.length > 0) ? (
                    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">

                      {form.images.map((image, index) => (
                        <div
                          key={`${image}-${index}`}
                          className="group relative overflow-hidden rounded-xl border border-[#E9E7DF] bg-[#F7F7F2]"
                        >
                          <img
                            src={image}
                            alt={`Room photo ${index + 1}`}
                            loading="lazy"
                            className="h-32 w-full object-cover transition duration-500 group-hover:scale-105"
                            onError={(e) => {
                              e.currentTarget.style.opacity = "0.25";
                            }}
                          />

                          <span className="absolute bottom-2 left-2 rounded-md bg-black/60 px-2 py-1 text-[10px] text-white">
                            Photo {index + 1}
                          </span>

                          {index === 0 && (
                            <span className="absolute left-2 top-2 rounded-md bg-[#D7B77C] px-2 py-1 text-[10px] font-bold text-[#294735]">
                              Cover
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            disabled={saving || uploading}
                            className="absolute right-2 top-2 rounded-lg bg-red-600 p-2 text-white shadow-md transition hover:bg-red-700 disabled:opacity-50"
                            aria-label="Remove photo"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}

                      {selectedFiles.map((item, index) => {
                        const photoNumber = form.images.length + index + 1;

                        return (
                          <div
                            key={`${item.file.name}-${item.preview}`}
                            className="group relative overflow-hidden rounded-xl border border-[#D7B77C] bg-[#F7F7F2]"
                          >
                            <img
                              src={item.preview}
                              alt={`New room photo ${photoNumber}`}
                              className="h-32 w-full object-cover"
                            />

                            <span className="absolute bottom-2 left-2 rounded-md bg-black/60 px-2 py-1 text-[10px] text-white">
                              New Photo {photoNumber}
                            </span>

                            {photoNumber === 1 && (
                              <span className="absolute left-2 top-2 rounded-md bg-[#D7B77C] px-2 py-1 text-[10px] font-bold text-[#294735]">
                                Cover
                              </span>
                            )}

                            <button
                              type="button"
                              onClick={() => removeSelectedFile(index)}
                              disabled={saving || uploading}
                              className="absolute right-2 top-2 rounded-lg bg-red-600 p-2 text-white shadow-md transition hover:bg-red-700 disabled:opacity-50"
                              aria-label="Remove selected photo"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="mt-4 rounded-xl border-2 border-dashed border-[#E3E2DA] bg-[#FAFAF7] p-8 text-center">
                      <ImagePlus size={30} className="mx-auto text-gray-300" />
                      <p className="mt-2 text-sm font-medium text-gray-500">
                        No photos added yet
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        Select photos from your computer.
                      </p>
                    </div>
                  )}

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[11px] text-gray-400">
                      First image will be used as the room cover photo.
                    </p>

                    <span className="rounded-lg bg-[#294735]/5 px-3 py-1.5 text-xs font-semibold text-[#294735]">
                      {form.images.length + selectedFiles.length}/{MAX_IMAGES} Photos
                    </span>
                  </div>
                </section>

                <div className="border-t border-[#EEEDE6]" />

                {/* Facilities */}
                <section>
                  <div className="mb-5">
                    <h3 className={sectionTitleClass}>
                      Room Facilities
                    </h3>
                    <p className="mt-1 text-xs text-gray-400">
                      Select the facilities actually available in this room.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {facilityOptions.map((facility) => {
                      const Icon = facilityIcons[facility] || CheckCircle2;
                      const selected = form.facilities.includes(facility);

                      return (
                        <button
                          key={facility}
                          type="button"
                          onClick={() => toggleFacility(facility)}
                          className={`flex min-h-12 items-center gap-2 rounded-xl border p-3 text-left text-xs transition ${
                            selected
                              ? "border-[#294735] bg-[#294735]/5 font-semibold text-[#294735]"
                              : "border-[#E8E7DF] bg-[#FAFAF7] text-gray-500 hover:border-[#294735]/40"
                          }`}
                        >
                          <Icon size={16} className="shrink-0" />
                          <span>{facility}</span>
                          {selected && (
                            <Check size={14} className="ml-auto shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-3 text-[11px] text-gray-400">
                    {form.facilities.length} facilities selected
                  </p>
                </section>

                {/* Availability */}
                <section className="flex items-center justify-between gap-4 rounded-2xl border border-[#E9E7DF] bg-[#F7F7F2] p-4 sm:p-5">
                  <div>
                    <h3 className={sectionTitleClass}>
                      Room Availability
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Show or hide this room on the public website.
                    </p>
                    <p className={`mt-2 text-xs font-semibold ${
                      form.isAvailable ? "text-emerald-700" : "text-gray-500"
                    }`}>
                      {form.isAvailable
                        ? "This room will be visible on the website."
                        : "This room will be hidden from the website."}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={form.isAvailable}
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        isAvailable: !prev.isAvailable,
                      }))
                    }
                    className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition ${
                      form.isAvailable ? "bg-[#294735]" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`h-5 w-5 rounded-full bg-white shadow-sm transition ${
                        form.isAvailable ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </section>

                {/* Form Actions */}
                <div className="flex flex-col-reverse gap-3 border-t border-[#EEEDE6] pt-5 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={closeModal}
                    disabled={saving || uploading}
                    className="rounded-xl border border-[#E8E7DF] px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving || uploading}
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#294735] px-7 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#20392B] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving || uploading ? (
                      <RefreshCw size={17} className="animate-spin" />
                    ) : (
                      <Save size={17} />
                    )}

                    {uploading
                      ? "Uploading Photos..."
                      : saving
                        ? "Saving Room..."
                        : editingId
                          ? "Save Changes"
                          : "Create Room"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}