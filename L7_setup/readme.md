model Link: https://app.eraser.io/workspace/YtPqZ1VogxGy1jzIDkzj
Hitesh Sir Github link : https://github.com/hiteshchoudhary/chai-backend

<------------------------- L7 : How to setup a professional backend project --------------------------------------------->
1.npm init (create pakage.json)
2.create public/temp/.gitkeep
3.create .gitignore
4.cretae .env
5.create 'src' folder and app.js, constants, index.js files
6.install Nodemon (npm i -D nodemon) (https://www.npmjs.com/package/nodemon) : Nodemon automatically restarts your Node.js server whenever you make changes to your code. (create node_modules and package-lock.json)
then go to the package.json file and inside of script write ("dev": "nodemon src/index.js") means nodemon restart src/index file
7.create folders inside of src : create controllers, db, middlewares, models, routes, utils        
8.install prettier (npm i -D prettier) (https://prettier.io/) 
9.create .prettierrc file : here we define the rule for aur project
10.create .prettierignore : here we give the file name where we are not want to apply prettier 


<-------------------------------------L8 : How to connect database------------------------------->
1.create an account on mongodb atlas (https://www.mongodb.com/), and create a project(cluster0) on mongodb with "username:amansoni0228" and "password:Aman@1234"
2.write in '.env' file            
3.install : npm i dotenv mongoose express
4.in db file: write Database connection code and import in index.js file

<---------------------------L9 : Custom api response and error handling------------------>
1.install : npm i cookie-parser and npm i cors and import in app.js and write the code in app.js file
2.create utils/asyncHandler.js : To make a wrapper for another function, wrap the function in async(Promise) and resolve/catch
3.create utils/ApiError.js : To define the structure of Error 
4.create utils/ApiResponse.js : To define the structure of response send

<----------------------------L10 : User and video model with hooks and JWT------------------------>
1.create models/user.model.js and models/video.model.js and write code
2.install : npm i mongoose-aggregate-paginate-v2 and import in video.model.js
3.install : npm i bcrypt jsonwebtoken and impot in user.model.js and write code

<-----------------------------L11 : How to upload file in backend | Multer------------------------>      
1.install : npm i multer,  note: using multer save the files on local server 
2.install : npm i cloudinary,   note: using cloudinary apload  the files on cloudinary
3.create utils/cloudinary.js    
4.create middlewares/multer.middleware.js            

<-----------------L12 : HTTP crash course | http Methods | http headers------------------->
only theory part, do not write code 

🌐 What is HTTP?
HTTP = HyperText Transfer Protocol
👉 It’s just a set of rules that tells computers how to talk to each other over the internet.

📌 In simple words:
When you open a website (like Google, YouTube, Facebook),
Your browser (Chrome, Edge, etc.) sends a request using HTTP.
The website’s server replies back with a response (like text, images, videos).

✅ Example:
You type www.google.com → Browser sends an HTTP request → Google’s server replies with the webpage.

<---------------------------------------->
🌐 HTTP vs HTTPS
🔹 HTTP (HyperText Transfer Protocol)
Normal way for browser ↔ server communication.
Data is not secure → anyone in between can read it.
Example: Sending a password over HTTP = someone can steal it.

🔹 HTTPS (HyperText Transfer Protocol Secure)
Same as HTTP, but secure.
Uses encryption (SSL/TLS) → data is converted into secret code.
Even if someone tries to read the data, they’ll only see nonsense.
Example: Sending a password over HTTPS = it’s safe.

✅ Easy analogy
HTTP = Sending a postcard → anyone (postman, others) can read it.
HTTPS = Sending a sealed, locked envelope → only the receiver can open it.

📌 That’s why:
Banking sites, shopping sites, and login systems always use HTTPS.
You’ll see a 🔒 lock icon in your browser for HTTPS websites.

<------------------------------------------------->
📌 What are HTTP Headers(metadata)?
👉 HTTP headers are extra information sent along with a request or response between a browser and a server.
They help the browser and server understand how to handle the data.

🔑 Common HTTP Request Headers (from browser → server)

Content-Type
👉 Tells the server what type of data is being sent.
Example:
application/json → Sending JSON data.
multipart/form-data → Sending files (like images).

Authorization
👉 Used for login/authentication.
Example:
Authorization: Bearer abc123 → Sending a token to prove identity.

Accept
👉 Tells the server what type of response the client can understand.
Example:
Accept: application/json → "Send me JSON, not HTML."

User-Agent
👉 Identifies the browser or app making the request.
Example:
User-Agent: Chrome/117.0 → Means request is from Chrome browser.

Cookie
👉 Sends stored cookies (like session ID) back to the server.
Example:
Cookie: sessionId=12345

🔑 Common HTTP Response Headers (from server → browser)

Content-Type
👉 Tells the browser what kind of data is being sent.
Example:
Content-Type: text/html → Response is HTML webpage.
Content-Type: application/json → Response is JSON data.

Set-Cookie
👉 Server tells the browser to save a cookie.
Example:
Set-Cookie: sessionId=12345; HttpOnly

Cache-Control
👉 Tells the browser whether it should store (cache) the response or not.
Example:
Cache-Control: no-cache → Don’t store, always fetch fresh.

Access-Control-Allow-Origin (CORS header)
👉 Tells which domains are allowed to access the server.
Example:
Access-Control-Allow-Origin: * → Anyone can access.
Access-Control-Allow-Origin: https://myapp.com → Only my app can access.

Content-Length
👉 Tells how big the response body is (in bytes).
Example:
Content-Length: 1024 → The response size is 1024 bytes.

✅ Super simple analogy:
Think of headers as the labels and instructions attached to every request/response package 📦.
They don’t change the content, but they explain how to use it.

<---------------------------------------------------->
📌 What are HTTP Methods?
👉 HTTP methods are like actions you ask the server to do.
They define what kind of request you are making.

🔑 Common HTTP Methods (with simple examples)

GET → Fetch data
You ask the server for information.
Example:
GET /users → "Give me the list of users."
Like opening a webpage.

POST → Send new data
You send new data to the server.
Example:
POST /users with {name: "Aman"} → "Add this new user Aman."
Like filling and submitting a signup form.

PUT → Update/replace data
You send data to replace an existing record completely.
Example:
PUT /users/1 with {name: "Rahul"} → "Replace user 1’s data with Rahul."

PATCH → Update partially
You change only part of the data, not the whole record.
Example:
PATCH /users/1 with {name: "Soni"} → "Just update the name of user 1 to Soni."

DELETE → Remove data
You tell the server to delete something.
Example:
DELETE /users/1 → "Remove user with ID 1."

✅ Super simple analogy:
Imagine a library system 📚:
GET → "Show me all books."
POST → "Add a new book."
PUT → "Replace book #2 with a new one."
PATCH → "Update just the title of book #2."
DELETE → "Remove book #2 from the library."

<------------------------------------------------------>
http status code
Informational responses (100 – 199)
Successful responses (200 – 299)
Redirection messages (300 – 399)
Client error responses (400 – 499)
Server error responses (500 – 599)

100->Continue 
102->Processing
200->OK
201->Created 
202->Accepted
307->Temporary Redirect 
308->Permanet Redirect
400->Bad Request 
401->Unauthorized 
402->Payment Request 
404->Not Found
500->Internal Server Error 
504->Gateway Time 

<-------------------L13 : Complete guide for router and controller with debugging------------------>
1.create controllers/user.controller.js and write code
2.create rotes/user.routes.js and write code
3.write code in app.js 
4.downloawd and install postman and use

<------------------L14 : Logic building | Register controller-------------------------------->
1.write the logic code for 'registerUser' in  controllers/user.controller.js

<-------------------L15 : How to use postman for backend------------------------------------------>
1.data send using postmat for 'registerUser' in controllers/user.controller.js, and understand postman 

<-------------------L16 : Access Refresh Token, Middleware and cookies in Backend------------------------------- >
1.write the logic code for 'loginUser' in  controllers/user.controller.js
2.create middlewares/auth.middleware.js
3.write '/login' and '/logout' route in routes/user.routes.js 
4.write the logic code for 'logoutUser' in  controllers/user.controller.js 

<--------------------L17 : Access tokrn and refresh token in backend-------------------------------------->
1.using postman check 'loginUser' and 'logoutUser'
2.write the logic code for 'refreshAccessToken' in controllers/user.controller.js
3.write 'refresh-token' route in routes/user.routes.js

<---------------------L18 : Writing update controllers for user--------------------------------->
1.create models/subscription.model.js and write code
2.write the logic code for 'changeCurrentPassword', 'getCurrentUser', 'updateAccountDetails', 'updateUserAvatar' and 'updateUserCoverImage' in controllers/user.controller.js

<---------------------L19 : Understand the subscription Schema---------------------->
1.concept in copy

<---------------------L20 : Learn Mongodb aggregation pipelines--------------------->
1.learn aggregate pipeline (go in 'controllers/user.controller.js' notes)
2.write the logic code for 'getUserChannelProfile' in controllers/user.controller.js

<----------------------L21 : How to write sub pipelines and routes------------------->
1.2.write the logic code for 'getWatchHistory' in controllers/user.controller.js
2.write '/refresh-token', '/change-password', '/current-user', '/update-account', '/avatar', '/cover-image', '/channel/:username' and '/history' route in routes/user.routes.js

<---------------------L22 : Summary--------------------->

<-----------------------L23 : MongoDB models for like playlist and tweet--------------------->
1.using postman check 'refreshAccessToken', 'changeCurrentPassword', 'getCurrentUser', 'updateAccountDetails', 'updateUserAvatar', 'updateUserCoverImage', 'getUserChannelProfile' and 'getWatchHistory'
2.create 'models/comment.model.js', models/like.model.js, 'models/playlist.model.js', 'models/tweet.model.js' ans write code

<-----------------------L24 : Gives Assingnment-------------------------->
1.For help : https://github.com/Hruthik-28







<------------------------------------------------------------------------------------------------------->
console.log() → used to print normal messages (everything is fine).
console.error() → used to print error messages (something went wrong).
<------------------------------------------------------------------->
Prettier-
🔹 What it does
Prettier automatically formats your code (JavaScript, TypeScript, HTML, CSS, JSON, etc.) to follow consistent rules.
It doesn’t change what your code does, only how it looks.
🔹 Why we use it
Consistency → Everyone’s code looks the same (indentation, quotes, spacing).
Saves time → No need to manually fix spaces or indentation.
Avoids debates → No more “should we use single quotes or double quotes?” → Prettier decides for you.

<----------------------------------------------------->
📨 What is Postman?
Postman is a tool (software/app) that developers use to test APIs.

🔎 Why we use it?
When you build a backend (Node.js, Express, etc.), you create APIs (like /login, /users, /products).
Before connecting this API to a frontend (React, Angular, etc.), you need to check if it works correctly.
Postman lets you send requests (GET, POST, PUT, DELETE) and see the response from your API.

⚡ In super simple words:
👉 Postman is like a remote control to check if your backend APIs are working properly, without needing the frontend first.