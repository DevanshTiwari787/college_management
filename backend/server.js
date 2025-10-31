
const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const fs = require('fs');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection

mongoose.connect("mongodb+srv://devanshtiwari:Monty%402610@cluster0.pc207.mongodb.net/college_management", { useNewUrlParser: true, useUnifiedTopology: true });

// Schemas
const collegeSchema = new mongoose.Schema({
  name: String,
  location: String,
  establishedYear: Number,
  branches: [String]
});
const College = mongoose.model('College', collegeSchema);

const statsSchema = new mongoose.Schema({
  collegeId: mongoose.Schema.Types.ObjectId,
  totalStudents: Number,
  totalFaculty: Number,
  accreditation: String
});
const CollegeStats = mongoose.model('CollegeStats', statsSchema);

// Routes
app.post('/colleges', async (req, res) => {
  const college = new College(req.body);
  await college.save();
  res.json(college);
});

app.get('/colleges', async (req, res) => {
  const filter = req.query.location ? { location: req.query.location } : {};
  const colleges = await College.find(filter);
  res.json(colleges);
});

app.put('/colleges/:id/branches', async (req, res) => {
  const { branches } = req.body;
  const college = await College.findByIdAndUpdate(req.params.id, { branches }, { new: true });
  res.json(college);
});

app.get('/colleges/:id/stats', async (req, res) => {
  const stats = await CollegeStats.findOne({ collegeId: req.params.id });
  res.json(stats);
});

app.patch('/colleges/:id/stats', async (req, res) => {
  const { accreditation } = req.body;
  const stats = await CollegeStats.findOneAndUpdate(
    { collegeId: req.params.id },
    { accreditation },
    { new: true }
  );
  res.json(stats);
});

app.listen(3001, () => {
  console.log('Server running on port 3001');
});