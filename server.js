import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import foodRoute from "./routes/foodRoute.js";
import authRoute from "./routes/authRoute.js";
import orderRoute from "./routes/orderRoute.js";
import cartRoute from "./routes/cartRoute.js";
import paymentRoute from "./routes/paymentRoute.js";

dotenv.config();
console.log("RAZORPAY KEY:", process.env.RAZORPAY_KEY_ID);

const app= express();

app.use(express.json());

app.use(
  cors({
    origin: ["http://localhost:5173",
      "https://foodiebites.vercel.app"
    ],
    credentials: true,
  })
);

app.use("/api/foods",foodRoute);

app.use("/api/auth",authRoute);

app.use("/api/orders", orderRoute);

app.use("/api/cart", cartRoute);

app.use("/api/payment",paymentRoute);

app.get("/", (req,res)=>{
    res.send("Backend is running");
});

connectDB();


const PORT= process.env.PORT || 5000;

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});