
import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  UserPlus,
  Search,
  RefreshCw,
  Eye,
  Pencil,
  Trash2,
  X,
  Upload,
  FileText,
  CalendarDays,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  ShieldCheck,
  Printer,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
  BedDouble,
  UserRound,
  Image as ImageIcon,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const initialForm = {
  bookingId: "",
  fullName: "",
  age: "",
  gender: "Male",
  nationality: "Indian",
  country: "India",
  phone: "",
  email: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  idProofType: "Aadhaar",
  idLastFour: "",
  ownerNotes: "",
};

const inputClass =
  "w-full rounded-xl border border-[#E5E7E0] bg-white px-4 py-3 text-sm text-[#294735] outline-none transition placeholder:text-gray-400 focus:border-[#B58A45] focus:ring-2 focus:ring-[#B58A45]/10";

const labelClass =
  "mb-2 block text-xs font-semibold uppercase tracking-wider text-[#64746A]";

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getToken = () => sessionStorage.getItem("adminToken");

const getErrorMessage = (data, fallback) =>
  data?.message || fallback;

function StatCard({ title, value, icon: Icon, subtitle }) {
  return (
    <div className="rounded-2xl border border-[#E9E9E1] bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-[#718075]">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-[#294735]">
            {value}
          </h3>
          <p className="mt-1 text-xs text-[#929B91]">{subtitle}</p>
        </div>

        <div className="rounded-xl bg-[#F1F4EE] p-3 text-[#294735]">
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function FormField({ label, children, required }) {
  return (
    <div>
      <label className={labelClass}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}


function Modal({ title, subtitle, onClose, children, wide = false }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto overscroll-contain bg-[#15251B]/70 p-3 backdrop-blur-sm sm:p-5">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.2 }}
        className={`my-auto flex max-h-[calc(100dvh-1.5rem)] w-full flex-col overflow-hidden rounded-2xl bg-[#FAFAF7] shadow-2xl sm:max-h-[calc(100dvh-2.5rem)] sm:rounded-3xl ${
          wide ? "max-w-4xl" : "max-w-2xl"
        }`}
      >
        {/* FIXED HEADER */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#E9E9E1] bg-white px-4 py-4 sm:px-7">
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-[#294735] sm:text-xl">
              {title}
            </h2>
            <p className="mt-1 text-xs text-[#829087]">
              {subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="ml-3 shrink-0 rounded-xl p-2 text-gray-500 transition hover:bg-gray-100 hover:text-red-500"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* SCROLLABLE FORM BODY */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-7">
          {children}
        </div>
      </motion.div>
    </div>
  );
}


function DocumentUpload({ label, file, onChange, existing }) {
  return (
    <div>
      <label className={labelClass}>{label}</label>

      <label className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D9DFD5] bg-white p-4 text-center transition hover:border-[#B58A45] hover:bg-[#FAF9F4]">
        {file ? (
          <>
            <CheckCircle2 className="mb-2 text-green-600" size={25} />
            <span className="max-w-full break-all text-sm font-semibold text-[#294735]">
              {file.name}
            </span>
            <span className="mt-1 text-xs text-gray-400">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </span>
          </>
        ) : (
          <>
            <Upload className="mb-2 text-[#B58A45]" size={25} />
            <span className="text-sm font-semibold text-[#294735]">
              Upload document
            </span>
            <span className="mt-1 text-xs text-gray-400">
              {existing ? "Existing document saved" : "JPG, PNG or PDF · Max 5 MB"}
            </span>
          </>
        )}

        <input
          type="file"
          accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
          className="hidden"
          onChange={(e) => onChange(e.target.files?.[0] || null)}
        />
      </label>
    </div>
  );
}

export default function AdminGuestRecords() {
  const [guests, setGuests] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  });

  const [modal, setModal] = useState("");
  const [selectedGuest, setSelectedGuest] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [frontFile, setFrontFile] = useState(null);
  const [backFile, setBackFile] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [notification, setNotification] = useState(null);
  const [documentLoading, setDocumentLoading] = useState("");

  const token = getToken();

  const authHeaders = useMemo(
    () => ({
      Authorization: `Bearer ${token}`,
    }),
    [token]
  );

  const showMessage = (message, type = "success") => {
    setNotification({ message, type });
    window.setTimeout(() => setNotification(null), 3500);
  };

  const handleAuthError = (status) => {
    if (status === 401 || status === 403) {
      sessionStorage.removeItem("adminToken");
      sessionStorage.removeItem("adminInfo");
      window.location.href = "/admin/login";
      return true;
    }

    return false;
  };

  const fetchGuests = useCallback(async () => {
    setLoading(true);

    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "20",
        search,
      });

      const response = await fetch(
        `${API_URL}/api/guest-records?${params}`,
        { headers: authHeaders }
      );

      if (handleAuthError(response.status)) return;

      const data = await response.json();

      if (!response.ok) {
        throw new Error(getErrorMessage(data, "Unable to load guest records."));
      }

      setGuests(data.guests || []);
      setPagination(
        data.pagination || {
          page: 1,
          limit: 20,
          total: 0,
          totalPages: 0,
        }
      );
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setLoading(false);
    }
  }, [page, search, authHeaders]);

  const fetchBookings = useCallback(async () => {
    setBookingLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/bookings`, {
        headers: authHeaders,
      });

      if (handleAuthError(response.status)) return;

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load bookings.");
      }

      setBookings(data.bookings || []);
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setBookingLoading(false);
    }
  }, [authHeaders]);

  useEffect(() => {
    fetchGuests();
  }, [fetchGuests]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const updateForm = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const openCreateModal = () => {
    setForm(initialForm);
    setSelectedBooking(null);
    setFrontFile(null);
    setBackFile(null);
    setSelectedGuest(null);
    setModal("create");
  };

  const openEditModal = (guest) => {
    setSelectedGuest(guest);

    setForm({
      ...initialForm,
      ...guest,
      bookingId: guest.bookingId || "",
      age: guest.age ?? "",
    });

    setFrontFile(null);
    setBackFile(null);
    setSelectedBooking(null);
    setModal("edit");
  };

  const handleBookingChange = (bookingId) => {
    updateForm("bookingId", bookingId);

    const booking = bookings.find(
      (item) => item.bookingId === bookingId
    );

    setSelectedBooking(booking || null);

    if (booking) {
      setForm((prev) => ({
        ...prev,
        bookingId,
        phone: prev.phone || booking.phone || "",
        email: prev.email || booking.email || "",
        address: prev.address || booking.address || "",
        city: prev.city || booking.city || "",
        state: prev.state || booking.state || "",
        pincode: prev.pincode || booking.pincode || "",
        nationality: prev.nationality || booking.nationality || "Indian",
        country: prev.country || booking.country || "India",
      }));
    }
  };

  const submitGuest = async (e) => {
    e.preventDefault();

    if (!form.bookingId.trim()) {
      showMessage("Please select a booking.", "error");
      return;
    }

    if (!frontFile && modal === "create") {
      showMessage("Please upload the front side of ID proof.", "error");
      return;
    }

    if (
      frontFile &&
      frontFile.size > 5 * 1024 * 1024 ||
      backFile &&
      backFile.size > 5 * 1024 * 1024
    ) {
      showMessage("Each document must be 5 MB or smaller.", "error");
      return;
    }

    const formData = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });

    if (frontFile) formData.append("front", frontFile);
    if (backFile) formData.append("back", backFile);

    setSaving(true);

    try {
      const isEdit = modal === "edit";

      const response = await fetch(
        isEdit
          ? `${API_URL}/api/guest-records/${selectedGuest._id}`
          : `${API_URL}/api/guest-records`,
        {
          method: isEdit ? "PATCH" : "POST",
          headers: authHeaders,
          body: formData,
        }
      );

      if (handleAuthError(response.status)) return;

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          getErrorMessage(data, "Unable to save guest record.")
        );
      }

      showMessage(data.message || "Guest record saved successfully.");
      setModal("");
      setSelectedGuest(null);
      setFrontFile(null);
      setBackFile(null);
      setForm(initialForm);
      fetchGuests();
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setSaving(false);
    }
  };

  const deleteGuest = async (guest) => {
    const confirmed = window.confirm(
      `Delete guest record for ${guest.fullName}?\n\nThis will also delete the stored ID documents.`
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `${API_URL}/api/guest-records/${guest._id}`,
        {
          method: "DELETE",
          headers: authHeaders,
        }
      );

      if (handleAuthError(response.status)) return;

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete guest.");
      }

      showMessage(data.message || "Guest record deleted.");
      fetchGuests();
    } catch (error) {
      showMessage(error.message, "error");
    }
  };

  const openDocument = async (guest, side) => {
    const key = `${guest._id}-${side}`;
    setDocumentLoading(key);

    try {
      const response = await fetch(
        `${API_URL}/api/guest-records/${guest._id}/document/${side}`,
        { headers: authHeaders }
      );

      if (handleAuthError(response.status)) return;

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.message || "Unable to open document.");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const opened = window.open(url, "_blank");

      if (!opened) {
        const link = document.createElement("a");
        link.href = url;
        link.download = `${guest.fullName}-${side}`;
        link.click();
      }

      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setDocumentLoading("");
    }
  };

  const printGuest = (guest) => {
    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      showMessage("Please allow pop-ups to print guest details.", "error");
      return;
    }

    const safe = (value) =>
      String(value ?? "—").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char]);

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Guest Registration - ${safe(guest.fullName)}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 35px; color: #294735; }
          h1 { margin-bottom: 4px; }
          .muted { color: #777; margin-bottom: 28px; }
          .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
          .item { padding: 12px; border: 1px solid #ddd; border-radius: 8px; }
          .label { font-size: 11px; color: #777; text-transform: uppercase; }
          .value { margin-top: 7px; font-weight: bold; }
          .notes { margin-top: 20px; padding: 15px; background: #f5f5f0; }
          @media print { button { display: none; } }
        </style>
      </head>
      <body>
        <h1>Shree Hari Har Kripa Home Stay</h1>
        <p class="muted">Guest Registration Record</p>
        <div class="grid">
          ${[
            ["Guest Name", guest.fullName],
            ["Booking ID", guest.bookingId],
            ["Age", guest.age],
            ["Gender", guest.gender],
            ["Nationality", guest.nationality],
            ["Phone", guest.phone],
            ["Email", guest.email],
            ["ID Proof Type", guest.idProofType],
            ["ID Last Four", guest.idLastFour],
            ["City", guest.city],
            ["State", guest.state],
            ["PIN Code", guest.pincode],
            ["Registration Date", formatDate(guest.createdAt)],
          ].map(([label, value]) => `
            <div class="item">
              <div class="label">${safe(label)}</div>
              <div class="value">${safe(value)}</div>
            </div>
          `).join("")}
        </div>
        <div class="notes">
          <strong>Address:</strong> ${safe(guest.address)}<br/><br/>
          <strong>Owner Notes:</strong> ${safe(guest.ownerNotes)}
        </div>
        <p style="margin-top:45px">Authorized Signature: ____________________</p>
        <script>window.onload = () => window.print();</script>
      </body>
      </html>
    `);

    printWindow.document.close();
  };

  const today = new Date().toDateString();

  const todayGuests = guests.filter(
    (guest) => new Date(guest.createdAt).toDateString() === today
  ).length;

  const indianGuests = guests.filter(
    (guest) => guest.nationality === "Indian"
  ).length;

  const currentBooking = bookings.find(
    (booking) => booking.bookingId === form.bookingId
  );

  return (
    <div className="min-h-screen bg-[#F5F6F1] px-3 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B58A45]">
              <ShieldCheck size={15} />
              Admin Management
            </div>

            <h1 className="text-2xl font-bold text-[#294735] sm:text-3xl">
              Guest Records
            </h1>

            <p className="mt-2 text-sm text-[#829087]">
              Secure guest registration and identity document management.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={fetchGuests}
              className="flex items-center gap-2 rounded-xl border border-[#DDE3D9] bg-white px-4 py-3 text-sm font-semibold text-[#294735] transition hover:bg-[#F1F4EE]"
            >
              <RefreshCw size={16} />
              Refresh
            </button>

            <button
              onClick={openCreateModal}
              className="flex items-center gap-2 rounded-xl bg-[#294735] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#20392B]"
            >
              <UserPlus size={17} />
              Register Guest
            </button>
          </div>
        </div>

        {/* STATS */}
        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard
            title="Total Guest Records"
            value={pagination.total}
            subtitle="All registered guest records"
            icon={Users}
          />

          <StatCard
            title="Registered Today"
            value={todayGuests}
            subtitle="Today's records on this page"
            icon={CalendarDays}
          />

          <StatCard
            title="Indian Guests"
            value={indianGuests}
            subtitle="Indian guests on this page"
            icon={ShieldCheck}
          />
        </div>

        {/* SEARCH */}
        <div className="mb-5 rounded-2xl border border-[#E8EAE3] bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-md">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search guest name, booking ID or phone..."
                className={`${inputClass} pl-11`}
              />
            </div>

            <p className="text-sm text-[#829087]">
              {pagination.total} records found
            </p>
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-hidden rounded-2xl border border-[#E8EAE3] bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-[#E9E9E1] px-5 py-4">
            <div>
              <h2 className="font-bold text-[#294735]">Registered Guests</h2>
              <p className="mt-1 text-xs text-[#929B91]">
                Guest information and registration history
              </p>
            </div>

            <span className="rounded-full bg-[#F1F4EE] px-3 py-1.5 text-xs font-bold text-[#294735]">
              {pagination.total} Total
            </span>
          </div>

          {loading ? (
            <div className="flex min-h-64 items-center justify-center gap-3 text-sm text-[#829087]">
              <LoaderCircle className="animate-spin" size={22} />
              Loading guest records...
            </div>
          ) : guests.length === 0 ? (
            <div className="flex min-h-72 flex-col items-center justify-center px-5 text-center">
              <div className="mb-4 rounded-2xl bg-[#F1F4EE] p-5 text-[#294735]">
                <Users size={32} />
              </div>

              <h3 className="text-lg font-bold text-[#294735]">
                No guest records found
              </h3>

              <p className="mt-2 max-w-sm text-sm text-[#829087]">
                Register your first guest or change your search keyword.
              </p>

              <button
                onClick={openCreateModal}
                className="mt-5 rounded-xl bg-[#294735] px-5 py-3 text-sm font-semibold text-white"
              >
                Register First Guest
              </button>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-left">
                  <thead className="bg-[#F8F9F5] text-xs uppercase tracking-wider text-[#829087]">
                    <tr>
                      <th className="px-5 py-4">Guest</th>
                      <th className="px-5 py-4">Booking ID</th>
                      <th className="px-5 py-4">Contact</th>
                      <th className="px-5 py-4">ID Proof</th>
                      <th className="px-5 py-4">Registered</th>
                      <th className="px-5 py-4 text-right">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#F0F1EC]">
                    {guests.map((guest) => (
                      <tr
                        key={guest._id}
                        className="transition hover:bg-[#FAFBF8]"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF2EA] font-bold text-[#294735]">
                              {guest.fullName?.charAt(0)?.toUpperCase() || "G"}
                            </div>

                            <div>
                              <p className="font-semibold text-[#294735]">
                                {guest.fullName}
                              </p>
                              <p className="mt-1 text-xs text-[#929B91]">
                                {guest.age} years · {guest.gender}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <span className="rounded-lg bg-[#F5F6F1] px-3 py-2 text-xs font-bold text-[#294735]">
                            {guest.bookingId}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <p className="text-sm font-medium text-[#294735]">
                            {guest.phone || "—"}
                          </p>
                          <p className="mt-1 text-xs text-[#929B91]">
                            {guest.email || "No email"}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <p className="text-sm font-medium text-[#294735]">
                            {guest.idProofType}
                          </p>
                          <p className="mt-1 text-xs text-[#929B91]">
                            {guest.idLastFour
                              ? `Ending ${guest.idLastFour}`
                              : "Number not recorded"}
                          </p>
                        </td>

                        <td className="px-5 py-4 text-sm text-[#64746A]">
                          {formatDate(guest.createdAt)}
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex justify-end gap-1">
                            <button
                              title="View details"
                              onClick={() => {
                                setSelectedGuest(guest);
                                setModal("view");
                              }}
                              className="rounded-lg p-2 text-[#294735] transition hover:bg-[#EDF2EA]"
                            >
                              <Eye size={17} />
                            </button>

                            <button
                              title="Edit guest"
                              onClick={() => openEditModal(guest)}
                              className="rounded-lg p-2 text-[#B58A45] transition hover:bg-[#FBF5E9]"
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              title="Print guest"
                              onClick={() => printGuest(guest)}
                              className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                            >
                              <Printer size={17} />
                            </button>

                            <button
                              title="Delete guest"
                              onClick={() => deleteGuest(guest)}
                              className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* PAGINATION */}
              <div className="flex flex-col items-center justify-between gap-3 border-t border-[#E9E9E1] px-5 py-4 sm:flex-row">
                <p className="text-xs text-[#829087]">
                  Page {pagination.page || 1} of {pagination.totalPages || 1}
                </p>

                <div className="flex gap-2">
                  <button
                    disabled={page <= 1}
                    onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                    className="rounded-xl border border-[#E5E7E0] p-2 text-[#294735] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <button
                    disabled={
                      page >= (pagination.totalPages || 1)
                    }
                    onClick={() =>
                      setPage((prev) =>
                        Math.min(pagination.totalPages, prev + 1)
                      )
                    }
                    className="rounded-xl border border-[#E5E7E0] p-2 text-[#294735] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* CREATE / EDIT MODAL */}
        <AnimatePresence>
          {(modal === "create" || modal === "edit") && (
            <Modal
              title={
                modal === "edit" ? "Edit Guest Record" : "Register New Guest"
              }
              subtitle="Enter guest information and identity document details."
              onClose={() => setModal("")}
              wide
            >
              <form onSubmit={submitGuest} className="space-y-7">

                {/* BOOKING */}
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <CalendarDays className="text-[#B58A45]" size={19} />
                    <h3 className="font-bold text-[#294735]">
                      Booking Information
                    </h3>
                  </div>

                  <FormField label="Select Booking" required>
                    {modal === "edit" ? (
                      <input
                        value={form.bookingId}
                        readOnly
                        className={`${inputClass} bg-gray-50`}
                      />
                    ) : (
                      <select
                        required
                        value={form.bookingId}
                        onChange={(e) => handleBookingChange(e.target.value)}
                        className={inputClass}
                      >
                        <option value="">
                          {bookingLoading
                            ? "Loading bookings..."
                            : "Select booking ID"}
                        </option>

                        {bookings.map((booking) => (
                          <option
                            key={booking._id}
                            value={booking.bookingId}
                          >
                            {booking.bookingId} — {booking.name} (
                            {booking.roomName})
                          </option>
                        ))}
                      </select>
                    )}
                  </FormField>

                  {currentBooking && (
                    <div className="mt-4 grid gap-3 rounded-2xl border border-[#E8EAE3] bg-[#F7F8F4] p-4 sm:grid-cols-3">
                      <div>
                        <p className="text-[10px] font-bold uppercase text-[#929B91]">
                          Primary Guest
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#294735]">
                          {currentBooking.name}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] font-bold uppercase text-[#929B91]">
                          Room
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-[#294735]">
                          <BedDouble size={14} />
                          {currentBooking.roomName}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] font-bold uppercase text-[#929B91]">
                          Stay
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#294735]">
                          {formatDate(currentBooking.checkIn)} –{" "}
                          {formatDate(currentBooking.checkOut)}
                        </p>
                      </div>
                    </div>
                  )}
                </section>

                {/* PERSONAL DETAILS */}
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <UserRound className="text-[#B58A45]" size={19} />
                    <h3 className="font-bold text-[#294735]">
                      Personal Information
                    </h3>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <FormField label="Full Name" required>
                      <input
                        required
                        maxLength={120}
                        value={form.fullName}
                        onChange={(e) => updateForm("fullName", e.target.value)}
                        placeholder="Enter full name"
                        className={inputClass}
                      />
                    </FormField>

                    <FormField label="Age" required>
                      <input
                        required
                        type="number"
                        min="0"
                        max="120"
                        value={form.age}
                        onChange={(e) => updateForm("age", e.target.value)}
                        placeholder="Enter age"
                        className={inputClass}
                      />
                    </FormField>

                    <FormField label="Gender" required>
                      <select
                        required
                        value={form.gender}
                        onChange={(e) => updateForm("gender", e.target.value)}
                        className={inputClass}
                      >
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </FormField>

                    <FormField label="Nationality">
                      <select
                        value={form.nationality}
                        onChange={(e) => {
                          updateForm("nationality", e.target.value);
                          updateForm(
                            "country",
                            e.target.value === "Indian" ? "India" : ""
                          );
                        }}
                        className={inputClass}
                      >
                        <option value="Indian">Indian</option>
                        <option value="Foreign National">
                          Foreign National
                        </option>
                      </select>
                    </FormField>

                    <FormField label="Country">
                      <input
                        value={form.country}
                        onChange={(e) => updateForm("country", e.target.value)}
                        placeholder="Country"
                        className={inputClass}
                      />
                    </FormField>

                    <FormField label="Phone Number">
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => updateForm("phone", e.target.value)}
                        placeholder="Phone number"
                        className={inputClass}
                      />
                    </FormField>

                    <FormField label="Email Address">
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => updateForm("email", e.target.value)}
                        placeholder="Email address"
                        className={inputClass}
                      />
                    </FormField>
                  </div>
                </section>

                {/* ADDRESS */}
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <MapPin className="text-[#B58A45]" size={19} />
                    <h3 className="font-bold text-[#294735]">
                      Address Information
                    </h3>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="sm:col-span-2 lg:col-span-3">
                      <FormField label="Full Address">
                        <textarea
                          rows={2}
                          value={form.address}
                          onChange={(e) => updateForm("address", e.target.value)}
                          placeholder="Enter full address"
                          className={inputClass}
                        />
                      </FormField>
                    </div>

                    <FormField label="City">
                      <input
                        value={form.city}
                        onChange={(e) => updateForm("city", e.target.value)}
                        placeholder="City"
                        className={inputClass}
                      />
                    </FormField>

                    <FormField label="State">
                      <input
                        value={form.state}
                        onChange={(e) => updateForm("state", e.target.value)}
                        placeholder="State"
                        className={inputClass}
                      />
                    </FormField>

                    <FormField label="PIN Code">
                      <input
                        value={form.pincode}
                        onChange={(e) => updateForm("pincode", e.target.value)}
                        placeholder="PIN code"
                        maxLength={10}
                        className={inputClass}
                      />
                    </FormField>
                  </div>
                </section>

                {/* ID PROOF */}
                <section>
                  <div className="mb-4 flex items-center gap-2">
                    <CreditCard className="text-[#B58A45]" size={19} />
                    <h3 className="font-bold text-[#294735]">
                      Identity Verification
                    </h3>
                  </div>

                  <div className="mb-4 grid gap-4 sm:grid-cols-2">
                    <FormField label="ID Proof Type" required>
                      <select
                        required
                        value={form.idProofType}
                        onChange={(e) =>
                          updateForm("idProofType", e.target.value)
                        }
                        className={inputClass}
                      >
                        <option value="Aadhaar">Aadhaar</option>
                        <option value="Passport">Passport</option>
                        <option value="Voter ID">Voter ID</option>
                        <option value="Driving Licence">Driving Licence</option>
                        <option value="Other">Other</option>
                      </select>
                    </FormField>

                    <FormField label="Last 4 Digits (Optional)">
                      <input
                        maxLength={4}
                        value={form.idLastFour}
                        onChange={(e) =>
                          updateForm(
                            "idLastFour",
                            e.target.value.replace(/\D/g, "").slice(0, 4)
                          )
                        }
                        placeholder="Only last four digits"
                        className={inputClass}
                      />
                    </FormField>
                  </div>

                  <div className="mb-4 rounded-xl border border-[#E8EAE3] bg-[#F7F8F4] p-3 text-xs leading-5 text-[#64746A]">
                    Upload only the identity document necessary for the
                    applicable guest-registration requirements. Avoid
                    collecting unnecessary sensitive information.
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <DocumentUpload
                      label="ID Proof Front *"
                      file={frontFile}
                      onChange={setFrontFile}
                      existing={modal === "edit"}
                    />

                    <DocumentUpload
                      label="ID Proof Back (Optional)"
                      file={backFile}
                      onChange={setBackFile}
                      existing={modal === "edit"}
                    />
                  </div>
                </section>

                {/* NOTES */}
                <section>
                  <FormField label="Owner Notes">
                    <textarea
                      rows={3}
                      maxLength={1000}
                      value={form.ownerNotes}
                      onChange={(e) =>
                        updateForm("ownerNotes", e.target.value)
                      }
                      placeholder="Add internal notes..."
                      className={inputClass}
                    />
                  </FormField>
                </section>

                {/* ACTIONS */}
                <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#E8EAE3] pt-5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setModal("")}
                    className="rounded-xl border border-[#DDE3D9] px-6 py-3 text-sm font-semibold text-[#64746A] hover:bg-white"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#294735] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#20392B] disabled:opacity-60"
                  >
                    {saving ? (
                      <>
                        <LoaderCircle className="animate-spin" size={17} />
                        Saving...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={17} />
                        {modal === "edit" ? "Update Guest" : "Register Guest"}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </Modal>
          )}
        </AnimatePresence>

        {/* VIEW GUEST MODAL */}
        <AnimatePresence>
          {modal === "view" && selectedGuest && (
            <Modal
              title="Guest Details"
              subtitle={`Registration record · ${selectedGuest.bookingId}`}
              onClose={() => setModal("")}
              wide
            >
              <div className="space-y-6">
                <div className="flex flex-col gap-4 rounded-2xl bg-[#294735] p-5 text-white sm:flex-row sm:items-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-xl font-bold">
                    {selectedGuest.fullName?.charAt(0)?.toUpperCase()}
                  </div>

                  <div>
                    <h3 className="text-xl font-bold">
                      {selectedGuest.fullName}
                    </h3>
                    <p className="mt-1 text-sm text-white/70">
                      {selectedGuest.age} years · {selectedGuest.gender} ·{" "}
                      {selectedGuest.nationality}
                    </p>
                    <p className="mt-2 text-xs text-[#E5D2A9]">
                      Booking ID: {selectedGuest.bookingId}
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    ["Phone", selectedGuest.phone],
                    ["Email", selectedGuest.email],
                    ["Nationality", selectedGuest.nationality],
                    ["Country", selectedGuest.country],
                    ["City", selectedGuest.city],
                    ["State", selectedGuest.state],
                    ["PIN Code", selectedGuest.pincode],
                    ["ID Proof Type", selectedGuest.idProofType],
                    ["ID Last Four", selectedGuest.idLastFour],
                    ["Registration Date", formatDate(selectedGuest.createdAt)],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-xl border border-[#E8EAE3] bg-white p-4"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#929B91]">
                        {label}
                      </p>
                      <p className="mt-2 break-words text-sm font-semibold text-[#294735]">
                        {value || "—"}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-[#E8EAE3] bg-white p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#929B91]">
                    Address
                  </p>
                  <p className="mt-2 text-sm text-[#294735]">
                    {selectedGuest.address || "—"}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E8EAE3] bg-white p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#929B91]">
                    Owner Notes
                  </p>
                  <p className="mt-2 whitespace-pre-wrap text-sm text-[#294735]">
                    {selectedGuest.ownerNotes || "No notes"}
                  </p>
                </div>

                <div>
                  <h3 className="mb-3 flex items-center gap-2 font-bold text-[#294735]">
                    <FileText className="text-[#B58A45]" size={18} />
                    Secure ID Documents
                  </h3>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {["front", "back"].map((side) => {
                      const key = `${selectedGuest._id}-${side}`;

                      return (
                        <button
                          key={side}
                          onClick={() => openDocument(selectedGuest, side)}
                          disabled={documentLoading === key}
                          className="flex items-center justify-between rounded-xl border border-[#E8EAE3] bg-white p-4 text-left transition hover:border-[#B58A45] hover:bg-[#FAF9F4] disabled:opacity-50"
                        >
                          <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-[#F1F4EE] p-3 text-[#294735]">
                              <FileText size={19} />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-[#294735]">
                                ID Proof {side}
                              </p>
                              <p className="mt-1 text-xs text-[#929B91]">
                                Open securely
                              </p>
                            </div>
                          </div>

                          {documentLoading === key ? (
                            <LoaderCircle
                              className="animate-spin text-[#B58A45]"
                              size={18}
                            />
                          ) : (
                            <Eye size={18} className="text-[#B58A45]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap justify-end gap-2 border-t border-[#E8EAE3] pt-5">
                  <button
                    onClick={() => printGuest(selectedGuest)}
                    className="flex items-center gap-2 rounded-xl border border-[#DDE3D9] px-4 py-3 text-sm font-semibold text-[#294735]"
                  >
                    <Printer size={16} />
                    Print
                  </button>

                  <button
                    onClick={() => openEditModal(selectedGuest)}
                    className="flex items-center gap-2 rounded-xl bg-[#294735] px-5 py-3 text-sm font-semibold text-white"
                  >
                    <Pencil size={16} />
                    Edit Guest
                  </button>
                </div>
              </div>
            </Modal>
          )}
        </AnimatePresence>

        {/* NOTIFICATION */}
        <AnimatePresence>
          {notification && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className={`fixed bottom-5 right-5 z-[100] flex max-w-sm items-center gap-3 rounded-2xl px-5 py-4 text-sm font-semibold text-white shadow-xl ${
                notification.type === "error"
                  ? "bg-red-600"
                  : "bg-[#294735]"
              }`}
            >
              {notification.type === "error" ? (
                <AlertCircle size={19} />
              ) : (
                <CheckCircle2 size={19} />
              )}
              {notification.message}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
