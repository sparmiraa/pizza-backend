import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import mongoose from "mongoose";
import router from "./router/index.js";
import errorMiddleware from "./middleware/error-middleware.js";

dotenv.config();

const PORT = process.env.PORT || 5000;
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    credentials: true,
    origin: process.env.CLIENT_URL,
  })
);
app.use("/api", router);
app.use(errorMiddleware);

const start = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://root:1234@cluster0.op6fqv5.mongodb.net/?appName=Cluster0"
    );
    app.listen(PORT, () => console.log(`server started on PORT = ${PORT}`));
  } catch (e) {
    console.log(e);
  }
};

start();
