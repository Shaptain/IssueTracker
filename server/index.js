const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/issues");

const Issue = mongoose.model("Issue", {
  title: String,
  owner: String,
  status: String,
  effort: Number,
  dueDate: String,
  createdAt: { type: Date, default: Date.now }
});

// CREATE
app.post("/issues", async (req, res) => {
  const issue = new Issue(req.body);
  await issue.save();
  res.send(issue);
});

// READ
app.get("/issues", async (req, res) => {
  const issues = await Issue.find();
  res.send(issues);
});

// DELETE
app.delete("/issues/:id", async (req, res) => {
  await Issue.findByIdAndDelete(req.params.id);
  res.send({ message: "Deleted" });
});

app.listen(5000, () => console.log("Server running on port 5000"));
