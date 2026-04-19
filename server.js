import { setDefaultResultOrder } from "dns";
setDefaultResultOrder("ipv4first");

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Vulnouter from "./routes/route.js";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use('/api', Vulnouter); 

app.get("/", (req, res) => {
  res.send("ES6 Backend Running ");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});