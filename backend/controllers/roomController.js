
import Room from "../models/Room.js";

// Add New Room
export const createRoom = async (req, res) => {
  try {
    const {
      roomId,
      name,
      subtitle,
      description,
      longDescription,
      price,
      guests,
      maxGuests,
      beds,
      badge,
      size,
      images,
      facilities,
      isAvailable,
    } = req.body;

    if (!roomId || !name || !description || price === undefined) {
      return res.status(400).json({
        success: false,
        message: "Room ID, name, description and price are required.",
      });
    }

    const existingRoom = await Room.findOne({
      roomId: roomId.trim().toLowerCase(),
    });

    if (existingRoom) {
      return res.status(409).json({
        success: false,
        message: "A room with this Room ID already exists.",
      });
    }

    const room = await Room.create({
      roomId,
      name,
      subtitle,
      description,
      longDescription,
      price,
      guests,
      maxGuests,
      beds,
      badge,
      size,
      images: Array.isArray(images) ? images : [],
      facilities: Array.isArray(facilities)
        ? facilities.map((item) => ({
            name: typeof item === "string" ? item : item.name,
          }))
        : [],
      isAvailable: isAvailable ?? true,
    });

    return res.status(201).json({
      success: true,
      message: "Room created successfully.",
      room,
    });
  } catch (error) {
    console.error("Create Room Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create room.",
    });
  }
};

// Get Available Rooms (Public Website)
export const getAvailableRooms = async (req, res) => {
  try {
    const rooms = await Room.find({ isAvailable: true }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: rooms.length,
      rooms,
    });
  } catch (error) {
    console.error("Get Available Rooms Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch rooms.",
    });
  }
};

// Get Single Room
export const getSingleRoom = async (req, res) => {
  try {
    const room = await Room.findOne({
      $or: [
        { roomId: req.params.id },
        ...(req.params.id.match(/^[0-9a-fA-F]{24}$/)
          ? [{ _id: req.params.id }]
          : []),
      ],
      isAvailable: true,
    });

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found.",
      });
    }

    return res.status(200).json({
      success: true,
      room,
    });
  } catch (error) {
    console.error("Get Single Room Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch room.",
    });
  }
};

// Get All Rooms (Admin)
export const getAllRoomsAdmin = async (req, res) => {
  try {
    const rooms = await Room.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: rooms.length,
      rooms,
    });
  } catch (error) {
    console.error("Admin Get Rooms Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch admin rooms.",
    });
  }
};

// Update Room (Admin)
export const updateRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found.",
      });
    }

    const allowedFields = [
      "roomId",
      "name",
      "subtitle",
      "description",
      "longDescription",
      "price",
      "guests",
      "maxGuests",
      "beds",
      "badge",
      "size",
      "images",
      "facilities",
      "isAvailable",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        room[field] =
          field === "facilities" && Array.isArray(req.body[field])
            ? req.body[field].map((item) => ({
                name: typeof item === "string" ? item : item.name,
              }))
            : req.body[field];
      }
    });

    await room.save();

    return res.status(200).json({
      success: true,
      message: "Room updated successfully.",
      room,
    });
  } catch (error) {
    console.error("Update Room Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update room.",
    });
  }
};

// Delete Room (Admin)
export const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findByIdAndDelete(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Room deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Room Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete room.",
    });
  }
};
