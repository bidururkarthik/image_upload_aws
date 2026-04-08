const express = require("express");
const cors = require("cors");
require("dotenv").config();

const uploadRoute = require("./router/upload");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/upload", uploadRoute);

app.listen(5000, () => console.log("Server running on port 5000"));



