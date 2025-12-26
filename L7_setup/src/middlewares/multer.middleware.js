import multer from "multer"

// storage setup (where to save & how to name files)
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/temp")                        //folder where files will be saved, all commings files save in './public/temp' folder
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname)                      //Keep the same name as the user uploaded
  }
})

export const upload = multer({ storage: storage })









// <-----------------------notes--------------------->
// This code sets up file storage configuration using the multer package in Node.js — which is commonly used to handle file uploads (like images, PDFs, etc.) in Express apps.

// Let’s break it down step by step 👇

// 1. Importing and configuring multer storage

// const storage = multer.diskStorage({

// multer.diskStorage() tells multer to store uploaded files on the disk (your local filesystem), rather than in memory or on cloud storage.

// 2. destination function

// destination: function(req, file, cb) {
//   cb(null, "./public/temp")
// },

// This function decides where to store the uploaded files.

// It takes three parameters:
// req → the HTTP request
// file → the uploaded file object (contains details like filename, MIME type, etc.)
// cb → a callback function to signal multer what to do next.

// cb(null, "./public/temp") means:
// null → no error
// "./public/temp" → save the uploaded file inside the public/temp folder (relative to your project root).

// 3. filename function

// filename: function(req, file, cb) {
//   cb(null, file.originalname)
// }

// This decides what the uploaded file’s name will be once saved.
// file.originalname → keeps the file’s original name from the user’s computer.
// Example:
// If a user uploads photo.png, it will be saved as ./public/temp/photo.png.

// 4. Putting it together
// This storage object is later passed to multer like this:
// const upload = multer({ storage: storage });

// <------------------------------------->
// 🔹 What is Multer?   (link : https://www.npmjs.com/package/multer)
// Multer is a Node.js middleware (helper) used with Express.
// Its main job: handle file uploads (like images, PDFs, videos) from forms.

// 🔹 Why we need it?
// Normally, Express can only read text (like JSON or strings).
// But if a user uploads a file, Express can’t handle it directly.
// 👉 That’s where Multer comes in — it helps Express read and save uploaded files.

// ✅ In simple words:
// Multer is like a postman for files 🚚.
// When a user sends an image/video/file to your server, Multer picks it up, unpacks it, and gives it to your Express app so you can store or use it.


