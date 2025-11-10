## ShoppyGlobe E-commerce API

A RESTful backend API built using Node.js, Express.js, and MongoDB for the ShoppyGlobe e-commerce application.  
It handles user authentication (JWT), product management, and cart operations.

---

## Features
- User Registration and Login with JWT Authentication  
- Product listing and single product details  
- Add / Update / Remove products from cart (for logged-in users only)  
- MongoDB integration with Mongoose  
- Proper error handling and validation 

---

## Tech Stack
-Backend Node.js, Express.js  
-Database MongoDB + Mongoose  
-Authentication JWT (JSON Web Token)  
-Testing Tool ThunderClient

##Installation & Setup Instructions

### Clone the repository

  git clone https://github.com/Yuvraj-Jangir/ShoppyGlobeAPI.git
  cd ShoppyGlobeAPI
  npm install

  ## Create a .env file in the project root
  PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/shoppyglobe
JWT_SECRET=mySuperSecretKey
JWT_EXPIRES_IN=1d

npm run dev


