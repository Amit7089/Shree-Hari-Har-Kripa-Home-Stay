
import Booking from "../models/Booking.js";

export const getDashboardStats = async (req, res) => {
  try {
    const [
      totalBookings,
      pendingBookings,
      confirmedBookings,
      cancelledBookings,
      confirmedValue,
      recentBookings,
    ] = await Promise.all([
      Booking.countDocuments(),

      Booking.countDocuments({ status: "Pending" }),

      Booking.countDocuments({ status: "Confirmed" }),

      Booking.countDocuments({ status: "Cancelled" }),

      Booking.aggregate([
        { $match: { status: "Confirmed" } },
        {
          $group: {
            _id: null,
            total: { $sum: "$estimatedTotal" },
          },
        },
      ]),

      Booking.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select(
          "name phone roomName checkIn checkOut adults children estimatedTotal status createdAt"
        )
        .lean(),
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalBookings,
        pendingBookings,
        confirmedBookings,
        cancelledBookings,
        confirmedBookingValue: confirmedValue[0]?.total || 0,
      },
      recentBookings,
    });
  } catch (error) {
    console.error("Dashboard Stats Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard statistics.",
    });
  }
};
