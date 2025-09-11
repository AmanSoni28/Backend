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
// 🔹 What is happening?
// We are telling Multer (a file upload library for Node.js) where and how to save uploaded files on our server.

// 🔹 Step-by-step explanation

// multer.diskStorage()

// Creates a storage engine that decides:
// Where to save the file.
// What name to give the file.

// destination function

// destination: function (req, file, cb) {
//   cb(null, "./public/temp")
// }

// req → request object (info about request).
// file → info about the uploaded file (like name, type, size).
// cb → callback function used by multer.
// 👉 This says: "Save the uploaded file inside the folder ./public/temp".

// filename function
// filename: function (req, file, cb) {
//   cb(null, file.originalname)
// }

// file.originalname = the original name of the file (e.g., photo.png).
// 👉 This says: "Save the file with its original name".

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