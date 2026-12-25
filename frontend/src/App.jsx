
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Public Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Rooms from "./pages/Rooms";
import RoomDetails from "./pages/RoomDetails";
import Booking from "./pages/Booking";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import Reviews from "./pages/Reviews";
import NearbyPlaces from "./pages/NearbyPlaces";
import NotFound from "./pages/NotFound";

// Admin Pages
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminBookings from "./pages/admin/AdminBookings";
import AdminRooms from "./pages/admin/AdminRooms";
import AdminReviews from "./pages/admin/AdminReviews";
// import AdminGuestRecords from "./pages/admin/AdminGuestRecords";

// Admin Protected Route
function ProtectedAdminRoute({ children }) {
  const token = sessionStorage.getItem("adminToken");

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC WEBSITE ROUTES */}
        <Route path="/" element={<Home />} />

        {/* ABOUT PAGE */}
        <Route path="/about" element={<About />} />

        {/* ROOMS */}
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/rooms/:id" element={<RoomDetails />} />

        {/* BOOKING */}
        <Route path="/booking" element={<Booking />} />

        {/* SERVICES */}
        <Route path="/services" element={<Services />} />

        {/* GALLERY */}
        <Route path="/gallery" element={<Gallery />} />

        {/* CONTACT */}
        <Route path="/contact" element={<Contact />} />

        {/* FAQ */}
        <Route path="/faq" element={<FAQ />} />

        {/* REVIEWS */}
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/nearby-places" element={<NearbyPlaces />} />

        {/* LEGAL PAGES */}
        <Route
          path="/privacy-policy"
          element={<PrivacyPolicy />}
        />

        <Route
          path="/terms-conditions"
          element={<TermsConditions />}
        />

        {/* ADMIN LOGIN */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* PROTECTED ADMIN ROUTES */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedAdminRoute>
              <AdminDashboard />
            </ProtectedAdminRoute>
          }
        />

        <Route
          path="/admin/bookings"
          element={
            <ProtectedAdminRoute>
              <AdminBookings />
            </ProtectedAdminRoute>
          }
        />

        <Route
          path="/admin/rooms"
          element={
            <ProtectedAdminRoute>
              <AdminRooms />
            </ProtectedAdminRoute>
          }
        />

        <Route
          path="/admin/reviews"
          element={
            <ProtectedAdminRoute>
              <AdminReviews />
            </ProtectedAdminRoute>
          }
        />

        {/* GUEST RECORDS */}
        <Route
          path="/admin/guest-records"
          element={
            <ProtectedAdminRoute>
              {/* <AdminGuestRecords /> */}
              <div className="p-10 text-center">
                Guest Records module is currently unavailable.
              </div>
            </ProtectedAdminRoute>
          }
        />

        {/* 404 PAGE */}
        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
