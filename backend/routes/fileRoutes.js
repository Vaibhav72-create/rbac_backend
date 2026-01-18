const express = require("express");
const File = require("../models/File");
const { verifyToken, checkRole } = require("../middleware/authMiddleware");

const router = express.Router();

// Sender: create a new file record
router.post(
  "/",
  verifyToken,
  checkRole(["sender"]),
  async (req, res) => {
    try {
      const { fileName, description, category } = req.body;

      const file = await File.create({
        fileName,
        description,
        category,
        uploadedBy: req.user.id,
      });

      res.status(201).json(file);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// Receiver: view all files
router.get(
  "/",
  verifyToken,
  checkRole(["receiver"]),
  async (req, res) => {
    try {
      const files = await File.find().populate("uploadedBy", "name email");
      res.json(files);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// Receiver: view single file
router.get(
  "/:id",
  verifyToken,
  checkRole(["receiver"]),
  async (req, res) => {
    try {
      const file = await File.findById(req.params.id).populate(
        "uploadedBy",
        "name email"
      );
      res.json(file);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

module.exports = router;
