import multer from "multer";
import path from 'path'
const folder = '../pics';
const storage = multer.diskStorage({

    destination: function (req, file, cb) {
        cb(null,("src/pics"));
        console.log('file destination', file)
    },
    filename: function (req, file, cb) {
        cb(null, new Date().toISOString().replace(/:/g, "-") + file.originalname);
        console.log('file name', file);
    },
});

export const upload = multer({ storage: storage })