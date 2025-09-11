import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from 'jsonwebtoken'
import { User } from "../models/user.model.js";
import { loginUser } from "../controllers/user.controller.js";

export const verifyJWT = asyncHandler(async (req, res, next)=>{

    try {
        const token = req.cookies?.accessToken || req.header("Authoriztion")?.replace("Bearer ", "")      //we have req.cookies because in app.js we use cookieParser() middleeware      
        // console.log(token);                              
        
    
        if(!token){
            throw new ApiError(401, "Unauthorized request")
        }
    
        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)                //for verify we pass token as well as secret key
        // console.log(decodedToken);                               //decodedToken: have delails which is provide in accessToken in userSchema
        
    
        const user = await User.findById(decodedToken?._id).select("-password -refreshToken")
    
        if(!user){
            throw new ApiError(401, "Invaliid Access Token")
        }
    
        req.user = user;                                      //add req.use in req object 
        next()  
    } catch (error) {
        throw new ApiError(401, "error?.message" || "Invalid Acceess Token")
    }

})





// <-------------notes---------------------->
// jwt.verify() is a function from the jsonwebtoken library in Node.js.
// It is used to check whether a JWT (JSON Web Token) is valid or not.

// 🔹 How it works:
// jwt.verify(token, secretKey, [options, callback])

// token → The JWT you want to check (usually sent by the client in headers or cookies).
// secretKey → The secret (or public key) that was used to sign the token when it was created.
// options → (Optional) You can pass extra rules like algorithms.
// callback → (Optional) If you don’t want to use try...catch, you can provide a callback for success/error.

// 🔹 What it returns:
// If the token is valid → It returns the decoded data (payload inside the token).
// If the token is invalid or expired → It throws an error.

// or 
// 🔹 jwt.verify() in simple words:
// A token is like an ID card given to a user after login.

// jwt.verify() is like a security guard who checks:
// Is this ID card (token) real or fake?
// Is it still valid (not expired)?

// 👉 If yes → It shows you the user’s details inside the token.
// 👉 If no → It throws an error (token expired or invalid).