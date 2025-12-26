1.npm init
2.npm i mongoose : Link : https://mongoosejs.com/
3.create models folder and todos folder 
4.create 'user.models.js' for making the model(Schema) of user(register) 
5.create todo.models.js for making the model(Schema) of todo
6.create subTodo.models.js for making the model(Schema) of subTodo
<-----------------L6-------------------->
7.create model of Ecommerce: create models/Ecommerce folder ->user->category->product->order
8.create model of hospital-management : create models/hospital-managemeng ->patient->doctor->hospital

<------------------------------------------------------------------------------>

🔹 What is Mongoose?
 Mongoose is an Object Data Modeling (ODM) library of javaScript for MongoDB and Node.js.
 It acts like a bridge between your Node.js code and the MongoDB database.
 It lets you write JavaScript objects and automatically store them as documents in MongoDB.

🔹 Why do we need it?
 MongoDB is schema-less → it allows storing anything in documents.
 But in real-world apps, we usually want rules (e.g., "a User must have name, email, password").

 👉 Mongoose helps by giving:
 Schemas → structure/blueprint for data.
 Models → to create/read/update/delete documents.
 Validation → ensures data is correct before saving.

 Link: https://mongoosejs.com/