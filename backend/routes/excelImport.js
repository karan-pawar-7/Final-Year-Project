
const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

function sanitizeDoc(row) {
  const clean = {};

  for (const [key, val] of Object.entries(row)) {
    if (
      key === "__proto__" ||
      key === "constructor" ||
      key === "prototype"
    ) {
      continue;
    }

    const safeKey = key
      .replace(/^\$+/g, "")
      .replace(/\./g, "_")
      .trim();

    if (safeKey && safeKey !== "_id") {
      clean[safeKey] = val;
    }
  }

  return clean;
}

router.post("/import", async (req, res) => {
  try {
    const { collectionName, rows } = req.body;

    // Allow only student collection
    if (collectionName !== "students") {
      return res.status(400).json({
        success: false,
        message: "Invalid collection name",
      });
    }

    if (
      !Array.isArray(rows) ||
      rows.length === 0 ||
      rows.length > 2000
    ) {
      return res.status(400).json({
        success: false,
        message: "Send 1 to 2000 rows per batch",
      });
    }

    if (!mongoose.connection.db) {
      return res.status(503).json({
        success: false,
        message: "Database not connected",
      });
    }

    const docs = rows.map(sanitizeDoc);

    const result = await mongoose.connection.db
      .collection(collectionName)
      .insertMany(docs, { ordered: false });

    return res.status(200).json({
      success: true,
      insertedCount: result.insertedCount,
      message: "Excel data imported successfully",
    });

  } catch (error) {
    console.error("Excel Import Error:", error);

    return res.status(500).json({
      success: false,
      message: "Database insert failed",
    });
  }
});

module.exports = router;
