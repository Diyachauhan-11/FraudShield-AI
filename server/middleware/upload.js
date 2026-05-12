const multer = require("multer");
const cloudinary = require("../config/cloudinary");
const { CloudinaryStorage } = require("multer-storage-cloudinary");

const storage = new CloudinaryStorage({
  cloudinary,
  params: async () => ({
    folder: "fraudshield_claims",
    resource_type: "auto",
    allowed_formats: ["jpg", "png", "jpeg", "pdf"],
  }),
});

const upload = multer({ storage });

module.exports = upload;