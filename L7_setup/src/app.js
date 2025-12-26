import express from 'express'
import cookieParser from 'cookie-parser'
import cors from 'cors' 

const app = express()

app.use(cors({                                                //app.use() is used to apply middleware and configure settings
    origin: process.env.CORS_ORIGIN,                          //allow to access the data from request from CORS_ORIGIN
    credentials:true
}))

app.use(express.json({limit:"16kb"}))                         //accept the json data upto 16kb
app.use(express.urlencoded({limit:"16kb", extended:true}))    //accept the data from url, then automatically encoded, extended: accept nested objects
app.use(express.static("public"))                    //Express automatically serve any file in the public folder as if it were a real website. 
app.use(cookieParser())          


//routes import
import userRouter from './routes/user.routes.js' 

// routes Declaration
app.use("/api/v1/users", userRouter)                //http://localhost:800/api/v1/users controll pass to userRouter

export {app}     





             

// 🔹 What does middleware mean?
// Middleware in Express is just a function that runs between the request coming in and the response going out.
// 🔹 cors middleware:
// It adds special headers (like Access-Control-Allow-Origin) to the response.
// These headers tell the browser whether a cross-origin request is allowed or not.

// <------------------------------------------>

// 🔹 What is cookie-parser()?(server User ke browser ke ander ki cookie ko read and set kr paye)
// cookie-parser is a middleware in Express that helps your server read cookies from the browser.

// 🔹 Cookie in simple words:
// A cookie is a small piece of data that a website saves in your browser.
// It helps the website remember you when you come back.

// 🔹 Example:
// You log in to a website.
// The website saves a cookie in your browser like:

// user=aman; loggedIn=true
     
// Next time you visit, the browser automatically sends that cookie back to the website.
// The website sees the cookie and says:
// 👉 “Oh, that’s Aman, he is already logged in.”

// 🔹 What is app.use() in Express?
// In Express.js, app.use() is used to apply middleware.
// app.use mostlyt use to setting the middlewares

// <-------------------------------------------------->
// 🔹 What it means
// express.json()

// This middleware tells Express:
// 👉 “If the request body is in JSON format, read it and put it inside req.body.”

// Example request (client sends JSON):
// {
//   "username": "Aman",
//   "password": "1234"
// }

// Express will parse it and you can access:
// req.body = { username: "Aman", password: "1234" }

// <-------------------------------------------->
// express.urlencoded() → Parse incoming form data (the type you get when someone submits an HTML form).

// Example form:
// <form method="POST">
//   <input name="username" value="Aman">
//   <input name="password" value="1234">
// </form>

// 👉 Browser sends it like this:
// username=Aman&password=1234

// After parsing →
// req.body = { username: "Aman", password: "1234" }             
