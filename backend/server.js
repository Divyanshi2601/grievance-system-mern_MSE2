const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const grievanceRoutes = require("./routes/grievance");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.use("/api", authRoutes);
app.use("/api/grievances", grievanceRoutes);

app.listen(process.env.PORT || 5000, ()=>{
  console.log("Server running");
});