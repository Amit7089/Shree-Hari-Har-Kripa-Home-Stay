
import Room from "../models/Room.js";
import cloudinary from "../config/cloudinary.js";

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
      imagePublicIds,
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

    const parsedImages =
      typeof images === "string" ? JSON.parse(images) : images;

    const parsedImagePublicIds =
      typeof imagePublicIds === "string"
        ? JSON.parse(imagePublicIds)
        : imagePublicIds;

    const parsedFacilities =
      typeof facilities === "string"
        ? JSON.parse(facilities)
        : facilities;

    const room = await Room.create({
      roomId: roomId.trim().toLowerCase(),
      name,
      subtitle,
      description,
      longDescription,
      price: Number(price),
      guests,
      maxGuests: Number(maxGuests || 2),
      beds,
      badge,
      size,

      images: Array.isArray(parsedImages) ? parsedImages : [],

      imagePublicIds: Array.isArray(parsedImagePublicIds)
        ? parsedImagePublicIds
        : [],

      facilities: Array.isArray(parsedFacilities)
        ? parsedFacilities.map((item) => ({
            name: typeof item === "string" ? item : item.name,
          }))
        : [],

      isAvailable:
        isAvailable === undefined
          ? true
          : isAvailable === true || isAvailable === "true",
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
      "imagePublicIds",
      "facilities",
      "isAvailable",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        let value = req.body[field];

        // Parse JSON strings if sent through FormData
        if (
          ["images", "imagePublicIds", "facilities"].includes(field) &&
          typeof value === "string"
        ) {
          try {
            value = JSON.parse(value);
          } catch {
            return;
          }
        }

        if (field === "facilities" && Array.isArray(value)) {
          room[field] = value.map((item) => ({
            name: typeof item === "string" ? item : item.name,
          }));
        } else if (field === "isAvailable") {
          room[field] = value === true || value === "true";
        } else if (["price", "maxGuests"].includes(field)) {
          room[field] = Number(value);
        } else {
          room[field] = value;
        }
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

// Delete Room (Admin + Cloudinary Images)
export const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found.",
      });
    }

    // Delete Cloudinary images if public IDs exist
    if (Array.isArray(room.imagePublicIds) && room.imagePublicIds.length) {
      const results = await Promise.allSettled(
        room.imagePublicIds.map((publicId) =>
          cloudinary.uploader.destroy(publicId, {
            resource_type: "image",
          })
        )
      );

      results.forEach((result) => {
        if (result.status === "rejected") {
          console.error("Cloudinary Delete Error:", result.reason);
        }
      });
    }

    await room.deleteOne();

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
