import mongoose, {Schema} from "mongoose"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const userSchema = new Schema(
{
    username:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        index: true                      //makes searching much faster in MongoDB
    },
    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },  
    fullName:{
        type: String,
        required: true,
        trim: true,
        index: true
    },
    avatar:{
        type: String,             //cloudinary url
        required: true
    },
    coverImage:{
        type: String              //cloudinary url
    },
    watchHistory:[
        {
            type: Schema.Types.ObjectId,                                                 //store '_ids' of videos from the Video collection
            ref: "Video"
        }
    ],
    password:{
        type: String,
        required: [true, "Password is required"]
    },
    refreshToken: {
        type: String
    }                               
},
{timestamps: true})


userSchema.pre("save", async function(next){            //hash(encrypt) the password before save 'userSchema' into the database.
  if(!this.isModified("password")) return next();      //if password not modified then go to next middleware, 'isModified' is predefine method  

  this.password = await bcrypt.hash(this.password,10)               //encrypt the password in 10 rounds 
  next()                                                      //go to next middleware 
})

userSchema.methods.isPasswordCorrect = async function(password){       //add new method 'isPaasswordCorrect' in userSchema
    return await bcrypt.compare(password,this.password)                //compare user given password with encrypted password, return true/false
}


userSchema.methods.generateAccessToken = function(){           //add new method 'generateAccessToken' in userSchema
    return jwt.sign(                                           //jwt.sign(...) creating a token (JWT), Payload (the user info inside the token)
        {                                                              
            _id: this._id,
            email: this.email,
            username: this.username,
            fullName: this.fullName 
        },
        process.env.ACCESS_TOKEN_SECRET,                               //locked with a secret key.
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY                 //Expires after some time.
        }
    )                   
}

userSchema.methods.generateRefreshToken = function(){                   //add new method 'generateRefreshToken' in userSchema
    return jwt.sign(                                                    
        {
            _id: this._id                                               
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    )                   
}

export const User = mongoose.model("User",userSchema)





// <------------------notes------------------->
// index: true, makes searching much faster in MongoDB, just like the index in a book helps you find words quickly.
// Without index → MongoDB checks every document one by one (slow if millions of users).
// With index → MongoDB jumps directly to the matching documents (fast).

// 🔹 Why not index everything?
// Because indexes take extra memory & storage.
// So we usually index only the fields that are searched often (like username, email, etc.).

// <--------------------------------------->
// bcrypt = a tool to hash and protect passwords so nobody (not even you) can see the real password in the database.

// 🔹 Why do we need bcrypt?
// If you save passwords directly (plain text) → ❌ very dangerous.
// Example: password = "12345" → hacker can see it if DB is leaked.
// With bcrypt, the password is turned into a random-looking string that is very hard to reverse.
// Example: "12345" → $2a$10$7FZpKf....
// So even if someone hacks your DB, they can’t read the real password.

// 🔹 How bcrypt works (in simple steps)
// User enters a password ("12345").
// bcrypt adds some salt (extra random characters).
// bcrypt mixes the password + salt → creates a hash.
// That hash is saved in the DB, not the real password.
// Later, when user logs in, bcrypt checks:
// Hash the entered password again → compare with stored hash.
// If they match → ✅ login success.

// <--------------------------------------------->
// 🔹 What is jsonwebtoken (JWT)?
// A JWT (JSON Web Token) is like a digital ID card.
// It’s a small piece of text that proves who you are when you log in.
// Once created, it is given to the user, and the user sends it back to the server whenever they make requests.
// Example:
// 👉 When you log into a website, the server gives you a JWT token.
// 👉 Next time you click something, instead of asking for your password again, you just show the token.

// 🔹 Why do we use it?
// Authentication – To check if a user is logged in or not.
// (E.g., only logged-in users can access their profile.)
// No need to log in again – You don’t have to enter your password every time.
// Secure – The token is signed, so it can’t be easily faked.
// Stateless – The server doesn’t need to remember who you are; the token itself has the info.

// <-------------------------------------------->
// 🔹 What is pre in Mongoose?
// pre is a middleware (a hook) in Mongoose.
// It means “do something before” a certain action happens in MongoDB.

// <------------------------------------------------->
// 🔹 userSchema.methods in simple words
// Yes, userSchema.methods is used to add (inject) custom functions (methods) into a Mongoose schema.
// These methods will then be available on all documents created from that schema.

// <---------------------------------------------------->
// line 65-76
// This code creates a login token (JWT) that:
// Contains the user’s info.
// Is locked with a secret key.
// Expires after some time.
// The token is then given to the user so they can prove “I am logged in” when using your API.

// 🔎 What does it return?
// The function returns a JWT token (string).
// Example of what comes back: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.

