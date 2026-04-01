import express from "express";
import cors from "cors";
import helmet from "helmet";
// import rateLimit from "../config/rateLimit.js";
import passport from "passport";
import router from "./routes.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
// app.use(rateLimit);
app.use(passport.initialize());

app.use("/api/v1", router);

export default app;
