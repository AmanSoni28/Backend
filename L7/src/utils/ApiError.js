
class ApiError extends Error {
    constructor(
        statusCode,
        message= "Somthing we t wrong",
        errors = [],
        stack= ""
    ){
        super(message)                                                         // call parent Error class with the message
 
        this.statusCode = statusCode                                           // HTTP status code (404, 500, etc.)
        this.data = null                                                       // you can attach extra data if needed
        this.message = message                                                 // error message
        this.success = false                                                   // since it’s an error, success is false
        this.errors = errors                                                   // extra details (array of errors)
        
        if(stack){
           this.stack = stack                                                  // custom stack trace if given
        } else{
            Error.captureStackTrace(this,this.constructor)                     // automatically generate stack trace
        }
    }
}

export {ApiError}





// <-------------------------notes--------------------------------->
// define structure of Apierror

// Node.js has a built-in Error class.                 documentation : (https://nodejs.org/api/errors.html)
// We extend it (like in ApiError class) to add extra properties needed for APIs.

// 🔹 What this class does
// Extends the built-in Error class → so it behaves like a normal error, but with extra info.
// Lets you throw errors in your API with structured data.

// 🔹 Why is this useful?
//1. Normal JavaScript errors only give you a message and stack.
//2.With ApiError, you also get:
  //HTTP status code
  //success flag
  //optional detailed errors
//3.Makes it easy to send consistent error responses from your API.

// ✅ In short:
// ApiError is a custom error class that helps you throw well-structured errors in your API, with extra details like status code, message, success flag, and error list.

// <-------------------------------------->
// 🔹 Step by step in simple words explanation of line (17-21)

// Check if a stack trace was given manually
// If someone passed a stack trace into the error (like new ApiError(400, "Bad request", [], "custom stack trace")),
// then we just use that given stack trace → this.stack = stack.

// If not given (normal case)
// Then Error.captureStackTrace(this, this.constructor) is called.
// This makes Node.js automatically generate a stack trace (showing where the error happened in your code).