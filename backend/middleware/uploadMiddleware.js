import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: (_request, _file, callback) => callback(null, "uploads/"),
  filename: (_request, file, callback) => {
    callback(null, `${Date.now()}-${file.originalname.replaceAll(" ", "-")}`);
  }
});

const fileFilter = (_request, file, callback) => {
  const allowedTypes = /jpeg|jpg|png|webp/;
  const isValid = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  callback(isValid ? null : new Error("Only image files are allowed"), isValid);
};

export default multer({ storage, fileFilter, limits: { fileSize: 3 * 1024 * 1024 } });

