import multer from "multer";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: function (req, file, callback) {
    if (
      file.mimetype == "image/png" ||
      file.mimetype == "image/jpg" ||
      file.mimetype == "image/jpeg" ||
      file.mimetype == "application/pdf" ||
      file.mimetype == "image/webp" ||
      file.mimetype == "image/svg+xml"
    ) {
      callback(null, true);
    } else {
      callback(new Error("File type not supported"), false);
    }
  },
});

export default upload;
