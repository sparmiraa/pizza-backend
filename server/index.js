import "./config/env.js";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import sequelize from "./config/sequelize.js";
import router from "./router/index.js";
import errorMiddleware from "./middleware/error-middleware.js";
import User from "./model/User.js";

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
    console.log(process.env.CLIENT_URL)
    await sequelize.authenticate();
    await User.sync({force: false});

    app.listen(PORT, () => console.log(`server started on PORT = ${PORT}`));
  } catch (e) {
    console.log(e);
  }
};

start();
