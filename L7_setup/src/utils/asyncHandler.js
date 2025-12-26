
const asyncHandler = (requestHandler) => {
   return (req,res,next)=>{
        Promise.resolve(requestHandler(req,res,next))
        .catch((err)=>next(err))
    }
}

// or

// const asyncHandler = (fn) => async (req,res,next) => {
//    try {
//         await fn(req,res,next)
//    } 
//    catch (error) {
//     res.status(error.code || 500).json({           
//         success : false,
//         message : error.message
//     })
//    }
// }

export {asyncHandler}








// <------------------notes-------------->
// here we create a wrapper code, in which we wrap the function in Promises (resolve/catch)

// 🔹 What it’s trying to do
// asyncHandler is a Higher Order Function → it takes another function (requestHandler) and returns a new function.
// That new function runs your route handler inside a Promise.resolve().
// If the handler throws an error (or rejects), it’s caught by .catch() and sent to Express’s error handler via next(err).
// 🔹 Normal case
// If you call next() → Express moves to the next normal middleware or route.

// 🔹 Error case
// If you call next(err) → Express skips all normal middlewares and goes directly to the error-handling middleware (the one with err, req, res, next).


//here we create a wrapper code for a function, which is wrap in async/await and try/catch
// 🔹 What it does
// asyncHandler is a Higher Order Function (it takes a function fn as input and returns a new function).
// It is used to wrap your async route handlers in Express so that errors don’t crash the app.
// If the route succeeds → it runs normally.
// If an error happens → it catches it and sends a proper JSON error response instead of breaking.

// 🔹 Step-by-step explanation
// asyncHandler(fn) → takes your async route function (fn) as input.
// Returns a new function (req, res, next) => { ... } that Express can use.
// Inside:
// await fn(req, res, next) → runs your route handler safely.
// If it fails (throws an error), catch block runs.

// In the catch:
// Sends back a JSON error response:

// {
//   "success": false,
//   "message": "Error message here"
// }

// Status code is taken from error.code, or defaults to 500 (server error).

// <----------------------------->
// 🔹 Common Status Codes
// 200 → OK (everything worked fine ✅)
// 201 → Created (something new was created)
// 400 → Bad Request (client error, wrong input ❌)
// 401 → Unauthorized (not logged in)
// 404 → Not Found
// 500 → Internal Server Error (something broke on server)
