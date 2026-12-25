
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

const uploadToCloudinary = (file) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "shree-hari-har-kripa/rooms",
        resource_type: "image",
        transformation: [
          { quality: "auto", fetch_format: "auto" },
        ],
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve(result);
      }
    );

    streamifier
      .createReadStream(file.buffer)
      .pipe(stream);
  });
};

export const uploadRoomImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one image.",
      });
    }

    const results = await Promise.all(
      req.files.map((file) => uploadToCloudinary(file))
    );

    return res.status(200).json({
      success: true,
      message: "Images uploaded successfully.",
      images: results.map((result) => ({
        url: result.secure_url,
        publicId: result.public_id,
      })),
    });

  } catch (error) {
    console.error("Cloudinary Upload Error:", {
      message: error.message,
      http_code: error.http_code,
      name: error.name,
    });

    return res.status(500).json({
      success: false,
      message: error.message || "Image upload failed.",
    });
  }
};
