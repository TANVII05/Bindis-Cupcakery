import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import userRouter from "./routes/userRoute.js";
import 'dotenv/config'


//app config
const app=express();
const port= 4000;

//middleware
app.use(express.json());
app.use(cors());

//DB config
connectDB();

//API Endpoints
app.use("/api/food", foodRouter);
app.use("/images", express.static("uploads"));
app.use("/api/user", userRouter);

app.get("/" , (req,res) => {
    res.send("Hello World")
})

app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`)
})

// //mongodb+srv://bindiscupcakery:xL2KtWvExLDmAycp@cluster0.uzlgi.mongodb.net/?
// import express from "express";
// import cors from "cors";
// import mongoose from "mongoose";
// import { Client, Account } from "appwrite";
// import { connectDB } from "./config/db.js";
// import foodRouter from "./routes/foodRoute.js";
// import userRouter from "./routes/userRoute.js";
// import 'dotenv/config';

// // MongoDB connection
// mongoose.connect('mongodb://localhost:4000/phoneAuth', {
//   useNewUrlParser: true,
//   useUnifiedTopology: true
// });

// const userSchema = new mongoose.Schema({
//   phoneNumber: String,
//   name: String,
//   createdAt: { type: Date, default: Date.now }
// });

// const User = mongoose.model('User', userSchema);

// // Initialize Appwrite Client
// const client = new Client();
// client
//   .setEndpoint('https://cloud.appwrite.io/v1') // Replace with your Appwrite endpoint
//   .setProject('67b48fd7001e032aad8e'); // Replace with your Appwrite Project ID

// const account = new Account(client);

// // App config
// const app = express();
// const port = 4000;

// // Middleware setup
// app.use(express.json());
// app.use(cors());

// // DB config
// connectDB();

// // API Endpoints
// app.use("/api/food", foodRouter);
// app.use("/images", express.static("uploads"));
// app.use("/api/user", userRouter);

// app.get("/", (req, res) => {
//   res.send("Hello World");
// });

// // API to handle phone number signup (and store in MongoDB)
// app.post('/signup', async (req, res) => {
//   const { phoneNumber, name } = req.body;

//   try {
//     // Create phone session to send verification code
//     const result = await account.createPhoneSession(phoneNumber);

//     // Store user in MongoDB once verified
//     const user = new User({ phoneNumber, name });
//     await user.save();

//     res.status(200).json({
//       message: 'Verification code sent to your phone.',
//       data: result
//     });
//   } catch (error) {
//     console.error('Signup Error:', error);
//     res.status(500).json({ message: 'Error sending verification code.' });
//   }
// });

// // API to verify phone number during sign-in
// app.post('/signin', async (req, res) => {
//   const { phoneNumber, verificationCode } = req.body;

//   try {
//     // Verify phone session with the entered code
//     const result = await account.updatePhoneSession(phoneNumber, verificationCode);
    
//     // Check if user exists in MongoDB
//     const user = await User.findOne({ phoneNumber });
//     if (!user) {
//       return res.status(400).json({ message: 'User does not exist. Please signup first.' });
//     }

//     res.status(200).json({ message: 'Phone number verified and signed in successfully!', user });
//   } catch (error) {
//     console.error('Signin Error:', error);
//     res.status(500).json({ message: 'Error verifying phone number.' });
//   }
// });

// app.listen(port, () => {
//   console.log(`Server is running on port http://localhost:${port}`);
// });