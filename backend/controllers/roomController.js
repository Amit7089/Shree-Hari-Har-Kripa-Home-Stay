
import Room from "../models/Room.js";
import cloudinary from "../config/cloudinary.js";

const VALID_CATEGORIES = ["balcony", "vaibhav", "standard"];

// पुराने Rooms की category उनके roomId से पहचानें
const LEGACY_ROOM_CATEGORIES = {
  "bataynam-room": "balcony",
  "prakriti-room": "balcony",

  "anandam-room": "vaibhav",
  "saubhagyam-room": "vaibhav",
  "aishwaryam-room": "vaibhav",
  "shanti-room": "vaibhav",

  "vishramam-room": "standard",
  "atithyam-room": "standard",
};

const normalizeCategory = (category) => {
  if (typeof category !== "string") return "";

  return category.trim().toLowerCase();
};

const inferCategory = (roomId) => {
  if (!roomId) return "";

  return LEGACY_ROOM_CATEGORIES[
    String(roomId).trim().toLowerCase()
  ] || "";
};

const parseArray = (value, fieldName) => {
  if (value === undefined || value === null || value === "") {
    return [];
  }

  let parsed = value;

  if (typeof value === "string") {
    try {
      parsed = JSON.parse(value);
    } catch {
      throw new Error(`Invalid ${fieldName} format.`);
    }
  }

  if (!Array.isArray(parsed)) {
    throw new Error(`${fieldName} must be an array.`);
  }

  return parsed;
};

const normalizeFacilities = (facilities) => {
  return facilities.map((item) => ({
    name: String(
      typeof item === "string" ? item : item?.name || ""
    ).trim(),
  })).filter((item) => item.name);
};

const sendError = (res, error, defaultMessage) => {
  console.error(defaultMessage, error);

  if (
    error.name === "ValidationError" ||
    error.name === "CastError"
  ) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "This Room ID already exists.",
    });
  }

  if (error.message?.startsWith("Invalid ") ||
      error.message?.includes("must be an array")) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: defaultMessage,
  });
};

// =====================================
// CREATE ROOM
// =====================================
export const createRoom = async (req, res) => {
  try {
    const {
      roomId,
      name,
      category,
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

    if (
      !roomId?.trim() ||
      !name?.trim() ||
      !description?.trim() ||
      price === undefined ||
      price === "" ||
      !category
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Room ID, name, category, description and price are required.",
      });
    }

    const normalizedRoomId = roomId.trim().toLowerCase();
    const normalizedCategory = normalizeCategory(category);

    if (!VALID_CATEGORIES.includes(normalizedCategory)) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid room category.",
      });
    }

    const numericPrice = Number(price);

    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid room price.",
      });
    }

    const existingRoom = await Room.findOne({
      roomId: normalizedRoomId,
    });

    if (existingRoom) {
      return res.status(409).json({
        success: false,
        message: "A room with this Room ID already exists.",
      });
    }

    const parsedImages = parseArray(images, "images");
    const parsedImagePublicIds = parseArray(
      imagePublicIds,
      "imagePublicIds"
    );
    const parsedFacilities = parseArray(
      facilities,
      "facilities"
    );

    const room = await Room.create({
      roomId: normalizedRoomId,
      name: name.trim(),
      category: normalizedCategory,
      subtitle: subtitle || "",
      description: description.trim(),
      longDescription: longDescription || "",
      price: numericPrice,
      guests: guests || "2 Guests",
      maxGuests: Number(maxGuests || 2),
      beds: beds || "1 Double Bed",
      badge: badge || "",
      size: size || "",
      images: parsedImages,
      imagePublicIds: parsedImagePublicIds,
      facilities: normalizeFacilities(parsedFacilities),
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
    return sendError(res, error, "Failed to create room.");
  }
};

// =====================================
// GET AVAILABLE ROOMS - PUBLIC
// =====================================
export const getAvailableRooms = async (req, res) => {
  try {
    const rooms = await Room.find({
      isAvailable: true,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: rooms.length,
      rooms,
    });
  } catch (error) {
    return sendError(res, error, "Failed to fetch rooms.");
  }
};

// =====================================
// GET SINGLE ROOM - PUBLIC
// =====================================
export const getSingleRoom = async (req, res) => {
  try {
    const roomId = String(req.params.id).trim().toLowerCase();

    const conditions = [{ roomId }];

    if (/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
      conditions.push({ _id: req.params.id });
    }

    const room = await Room.findOne({
      $or: conditions,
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
    return sendError(res, error, "Failed to fetch room.");
  }
};

// =====================================
// GET ALL ROOMS - ADMIN
// =====================================
export const getAllRoomsAdmin = async (req, res) => {
  try {
    const rooms = await Room.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: rooms.length,
      rooms,
    });
  } catch (error) {
    return sendError(res, error, "Failed to fetch admin rooms.");
  }
};

// =====================================
// UPDATE ROOM - ADMIN
// =====================================
export const updateRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found.",
      });
    }

    // पुराने database records में category नहीं है,
    // इसलिए roomId से category recover करें।
    if (!room.category) {
      room.category = inferCategory(room.roomId);
    }

    const allowedFields = [
      "roomId",
      "name",
      "category",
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

    for (const field of allowedFields) {
      if (req.body[field] === undefined) continue;

      let value = req.body[field];

      // Arrays को safely parse करें
      if (
        ["images", "imagePublicIds", "facilities"].includes(field)
      ) {
        value = parseArray(value, field);
      }

      // Category validation
      if (field === "category") {
        value = normalizeCategory(value);

        if (!VALID_CATEGORIES.includes(value)) {
          return res.status(400).json({
            success: false,
            message: "Please select a valid room category.",
          });
        }
      }

      // Room ID validation
      if (field === "roomId") {
        if (typeof value !== "string" || !value.trim()) {
          return res.status(400).json({
            success: false,
            message: "Room ID cannot be empty.",
          });
        }

        value = value.trim().toLowerCase();

        const duplicate = await Room.findOne({
          roomId: value,
          _id: { $ne: room._id },
        });

        if (duplicate) {
          return res.status(409).json({
            success: false,
            message: "This Room ID is already in use.",
          });
        }
      }

      // Name validation
      if (field === "name" || field === "description") {
        if (typeof value !== "string" || !value.trim()) {
          return res.status(400).json({
            success: false,
            message: `${field} cannot be empty.`,
          });
        }

        value = value.trim();
      }

      // Facilities
      if (field === "facilities") {
        value = normalizeFacilities(value);
      }

      // Numeric fields
      if (field === "price" || field === "maxGuests") {
        value = Number(value);

        if (
          !Number.isFinite(value) ||
          (field === "price" && value < 0) ||
          (field === "maxGuests" && value < 1)
        ) {
          return res.status(400).json({
            success: false,
            message: `Please enter a valid ${field}.`,
          });
        }
      }

      // Availability
      if (field === "isAvailable") {
        if (value !== true && value !== false &&
            value !== "true" && value !== "false") {
          return res.status(400).json({
            success: false,
            message: "Invalid availability value.",
          });
        }

        value = value === true || value === "true";
      }

      room[field] = value;
    }

    // अगर पुराना roomId बदला गया और category अभी भी नहीं मिली
    if (!room.category) {
      room.category = inferCategory(room.roomId);
    }

    // Category अभी भी नहीं है तो अनुमान लगाकर गलत data save न करें
    if (!VALID_CATEGORIES.includes(room.category)) {
      return res.status(400).json({
        success: false,
        message:
          "This room has no valid category. Please select a category and save again.",
      });
    }

    await room.save();

    return res.status(200).json({
      success: true,
      message: "Room updated successfully.",
      room,
    });
  } catch (error) {
    return sendError(res, error, "Failed to update room.");
  }
};

// =====================================
// DELETE ROOM - ADMIN + CLOUDINARY
// =====================================
export const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found.",
      });
    }

    if (
      Array.isArray(room.imagePublicIds) &&
      room.imagePublicIds.length
    ) {
      const results = await Promise.allSettled(
        room.imagePublicIds.map((publicId) =>
          cloudinary.uploader.destroy(publicId, {
            resource_type: "image",
          })
        )
      );

      results.forEach((result) => {
        if (result.status === "rejected") {
          console.error(
            "Cloudinary Delete Error:",
            result.reason
          );
        }
      });
    }

    await room.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Room deleted successfully.",
    });
  } catch (error) {
    return sendError(res, error, "Failed to delete room.");
  }
};
