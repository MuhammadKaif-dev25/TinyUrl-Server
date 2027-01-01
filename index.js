import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { ConnectMongoDb } from "./utilities/mongodb.js";
import URLRoute from "./routers/urls.js";
import UserRoute from "./routers/user.js"

import dns from "node:dns/promises";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/user", UserRoute)

ConnectMongoDb();

app.use("/", URLRoute);

app.listen(5050, () => {
  console.log("Working on port 5050");
});

// const token = signJWT({
//   name:"ali",
//   id:"1234556"
// })

// console.log(token)

// console.log(verifyJWt("yJuYW1lIjoiYWxpIiwiaWQiOiIxMjM0NTU2IiwiaWF0IjoxNzk4NzQ0NzE3LCJleHAiOjE3OTg3NDQ3Nzd9.0zee3NIa-QsaaIK8oP76mVTDZwFSnrGV5TAohBm3dzE"))