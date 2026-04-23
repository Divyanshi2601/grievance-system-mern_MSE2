const express = require("express");
const Grievance = require("../models/Grievance");
const auth = require("../middleware/auth");

const router = express.Router();

// CREATE
router.post("/", auth, async (req,res)=>{
  const g = new Grievance(req.body);
  await g.save();
  res.json(g);
});

// GET ALL
router.get("/", auth, async (req,res)=>{
  const data = await Grievance.find();
  res.json(data);
});

// GET BY ID
router.get("/:id", auth, async (req,res)=>{
  const data = await Grievance.findById(req.params.id);
  res.json(data);
});

// UPDATE
router.put("/:id", auth, async (req,res)=>{
  const data = await Grievance.findByIdAndUpdate(req.params.id, req.body, {new:true});
  res.json(data);
});

// DELETE
router.delete("/:id", auth, async (req,res)=>{
  await Grievance.findByIdAndDelete(req.params.id);
  res.json({msg:"Deleted"});
});

// SEARCH
router.get("/search", auth, async (req,res)=>{
  const q = req.query.title;
  const data = await Grievance.find({ title: { $regex:q, $options:"i" }});
  res.json(data);
});

module.exports = router;