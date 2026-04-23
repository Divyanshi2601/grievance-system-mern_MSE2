const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Student = require("../models/Student");

const router = express.Router();

// REGISTER
router.post("/register", async (req,res)=>{
  try{
    const { name, email, password } = req.body;

    const existing = await Student.findOne({ email });
    if(existing) return res.status(400).json({msg:"Email exists"});

    const hash = await bcrypt.hash(password,10);

    const user = new Student({ name, email, password: hash });
    await user.save();

    res.json({msg:"Registered"});
  }catch(err){
    res.status(500).json(err);
  }
});

// LOGIN
router.post("/login", async (req,res)=>{
  try{
    const { email, password } = req.body;

    const user = await Student.findOne({ email });
    if(!user) return res.status(400).json({msg:"Invalid login"});

    const match = await bcrypt.compare(password, user.password);
    if(!match) return res.status(400).json({msg:"Invalid login"});

    const token = jwt.sign({ id:user._id }, process.env.JWT_SECRET);

    res.json({ token, user });
  }catch(err){
    res.status(500).json(err);
  }
});

module.exports = router;