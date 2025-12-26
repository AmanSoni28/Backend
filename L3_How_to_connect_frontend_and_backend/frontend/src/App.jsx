import { useState } from 'react'
import './App.css'
import axios from 'axios'
import { useEffect } from 'react';

// function App() {
//   const [jokes, setJokes] = useState([]);

// useEffect(()=>{
//      axios
//        .get("http://localhost:3000/api/jokes")
//        .then((response)=>{
//         console.log(response);       //see response in inspect
//         setJokes(response.data)      //no need to convert in json, automatically converts response to JSON.
//       })
//       .catch((error)=>console.log(error));
// })
 

//   return (
//     <>
//      <h1> Chai aur Full Stack</h1>
//      <div>JOKES:{jokes.length}</div>

//      {
//       jokes.map((joke)=>(
//         <div key={joke.id}>
//           <h2>{joke.title}</h2>
//           <div>{joke.content}</div>
//         </div>
//       ))
//      }
//     </>
//   )
// }

// export default App

//Gives CORS error : frontend run on 'http://localhost:5173/' and backend run on 'http:localhost:3000', backeng does not allow to get data from another 'url'. there are three way to handle this (below the page), now i use method 3, 
// using proxy we resolve the problem
// add -
// server: {
//     proxy: {
//       "/api": "http://localhost:3000",
//     },
//   },
//in 'vite.config.js' file


function App() {
  const [jokes, setJokes] = useState([]);    

useEffect(()=>{
     axios.get("/api/jokes")       //now backend understand request comes from same origin ("http://localhost:3000") 
       .then((response)=>{
        console.log(response);     //see response in inspect
        setJokes(response.data)    
      })
      .catch((error)=>console.log(error));
},[])
 

  return (
    <>
     <h1> Chai aur Full Stack</h1>
     <div>JOKES:{jokes.length}</div>

     {
      jokes.map((joke)=>(
        <div key={joke.id}>
          <h2>{joke.title}</h2>
          <div>{joke.content}</div>
        </div>
      ))
     }
    </>
  )
}

export default App







// <-----------------Notes------------------->
// 🔹 What is Axios?
// Axios is a JavaScript library used to make HTTP requests (like GET, POST, PUT, DELETE) from your React app to a backend API (server).
// It helps you fetch data from APIs (for example, weather API, movie API, your own backend, etc.).
// It works in both browser and Node.js.

// 🔹 Why use Axios in React?
// Easier syntax than fetch().
// Automatically converts JSON response into JavaScript objects.
// Lets you set headers (like authentication tokens) easily.
// Handles errors better.
// Supports request cancellation and interceptors.

// 🔹 Installing Axios
// Open terminal inside your React project:
// npm install axios

// ✅ Here:
// axios.get() → fetches data.
// .then() → handles success.
// .catch() → handles error.

// ✅ So in short:
// Axios = tool to talk to backend APIs from React.
// You use it to fetch, send, update, or delete data.
 
// <-------------------------------------------------------------------------->

// axios and fetch both are same?

// They both do the same job → making HTTP requests from your React (or JS) app to an API.
// But there are important differences between Axios and Fetch.

// 🔹 Similarities
// Both can send requests (GET, POST, PUT, DELETE, etc.).
// Both return Promises.
// Both can be used in React, Node.js, or plain JS.

// 🔹 Differences
// Feature	              Fetch (built-in)                                                          	Axios (library)
// Availability           Built into modern browsers (no install needed).	                         External library (npm install axios).
// Syntax	                A bit longer, need to manually convert response with .json().	      Shorter, automatically converts response to JSON.
// Error Handling         Only rejects on network errors. 404/500 do not throw error automatically.	    Rejects on any error, including 404/500.
// Timeouts               No built-in timeout support.	                                                   Supports timeouts easily.
// Request Cancel	        Need to use AbortController (extra steps).	                                Built-in support for canceling requests.
// Interceptors          	Not available.	                                                    Available (run logic before request or response).
// Browser Support	      Not supported in older browsers (like IE).                               	Works everywhere (uses XHR under the hood).

// ✅ In short:
// Use Fetch → if you want lightweight, no extra package.
// Use Axios → if you want easier syntax, better error handling, and advanced features.

// <------------------------------------------------------------------------->
// 🔹 Why CORS error happens?
// CORS (Cross-Origin Resource Sharing) is a security feature of browsers.
// It blocks requests if your frontend (React) and backend (API) are running on different ports or domains.

// Example:
// React frontend → http://localhost:5173 (Vite) OR http://localhost:3000 (CRA).
// Backend → http://localhost:3000 (Express/Node).
// Since ports are different, the browser says: ❌ "Blocked by CORS policy."

// 🔹 How to Fix
// ✅ 1. Fix in Backend (Recommended)
// If you are running a Node/Express server for /api/jokes, install and use the cors package:
// npm install cors

// In your backend code (server.js or index.js):

// const express = require("express");
// const cors = require("cors");

// const app = express();

// // Allow all origins (for dev only)
// app.use(cors());

// // OR allow specific frontend
// // app.use(cors({ origin: "http://localhost:5173" }));

// OR
// app.use(cors({
//   origin: ["http://localhost:5173", "https://myfrontend.com"], // allowed domains
//   methods: ["GET", "POST", "PUT", "DELETE"],
//   credentials: true // if you want to send cookies or auth headers
// }));

// app.get("/api/jokes", (req, res) => {
//   res.json([
//     { id: 1, title: "Joke 1", content: "This is joke one." },
//     { id: 2, title: "Joke 2", content: "This is joke two." }
//   ]);
// });

// app.listen(3000, () => console.log("Server running on port 3000"));

// ✅ 2. Proxy in React (if using CRA)

// If you created your React app with Create React App, you can add a proxy in package.json:
// "proxy": "http://localhost:3000"


// Then change request in React:
// axios.get("/api/jokes")


// This tells React dev server to forward API calls to the backend.

// ✅ 3. If using Vite

// In vite.config.js:

// export default {
//   server: {
//     proxy: {
//       "/api": "http://localhost:3000",
//     },
//   },
// };


// Then in React:

// axios.get("/api/jokes")

// 🔹 Extra Fix in Your Code
// Also, in your map, you forgot to return the JSX. Fix:

// {
//   jokes.map((joke) => {
//     return (
//       <div key={joke.id}>
//         <h2>{joke.title}</h2>
//         <div>{joke.content}</div>
//       </div>
//     );
//   })
// }

// ⚡ So the main issue:
// Your browser blocks cross-origin requests → you must enable CORS in backend OR set up proxy in frontend.