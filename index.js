import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { ConnectMongoDb } from "./utilities/mongodb.js";
import URLRoute from "./routers/urls.js";

import dns from "node:dns/promises";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

ConnectMongoDb();

app.use("/", URLRoute);

app.listen(5050, () => {
  console.log("Working on port 5050");
});
