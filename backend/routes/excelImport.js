
const express = require("express");
const mongoose = require("mongoose");
const TCCounter = require("../models/TCCounter");

const router = express.Router();

// Sanitize Excel row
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

    if (safeKey && safeKey !== "_id" && safeKey !== "tcNo") {
      clean[safeKey] = val;
    }
  }

  // Excel मधील TC Number कधीही स्वीकारायचा नाही
  delete clean.tcNo;

  return clean;
}

// Excel Import Route
router.post("/import", async (req, res) => {
  try {
    const { collectionName, rows } = req.body;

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

    const collection =
      mongoose.connection.db.collection("students");

    const errors = [];
    const seenEnrollmentNumbers = new Set();
    const candidates = [];

    // STEP 1: Validate Excel rows
    rows.forEach((row, index) => {
      const rowNumber = index + 2;
      const student = sanitizeDoc(row);

      const enrollmentNo = String(
        student.enrollmentNo ?? ""
      ).trim();

      if (!enrollmentNo) {
        errors.push({
          rowNumber,
          enrollmentNo: "",
          message: "Enrollment Number is missing",
        });
        return;
      }

      student.enrollmentNo = enrollmentNo;

      if (seenEnrollmentNumbers.has(enrollmentNo)) {
        errors.push({
          rowNumber,
          enrollmentNo,
          message: "Duplicate Enrollment Number in Excel file",
        });
        return;
      }

      seenEnrollmentNumbers.add(enrollmentNo);

      candidates.push({
        student,
        rowNumber,
        enrollmentNo,
      });
    });

    if (errors.length > 0) {
      return res.status(409).json({
        success: false,
        totalRows: rows.length,
        insertedCount: 0,
        skippedCount: errors.length,
        failedCount: errors.length,
        errors,
        message:
          "Import cancelled! Duplicate or missing Enrollment Number found in Excel. No students were imported.",
      });
    }

    // STEP 2: Check existing Enrollment Numbers
    const enrollmentNumbers = candidates.map(
      (item) => item.enrollmentNo
    );

    const existingStudents = await collection
      .find({
        enrollmentNo: {
          $in: enrollmentNumbers,
        },
      })
      .project({
        enrollmentNo: 1,
      })
      .toArray();

    if (existingStudents.length > 0) {
      const existingSet = new Set(
        existingStudents.map((student) =>
          String(student.enrollmentNo).trim()
        )
      );

      const existingErrors = candidates
        .filter((item) =>
          existingSet.has(item.enrollmentNo)
        )
        .map((item) => ({
          rowNumber: item.rowNumber,
          enrollmentNo: item.enrollmentNo,
          message:
            "Enrollment Number already exists in database",
        }));

      return res.status(409).json({
        success: false,
        totalRows: rows.length,
        insertedCount: 0,
        skippedCount: existingErrors.length,
        failedCount: existingErrors.length,
        errors: existingErrors,
        message:
          "Import cancelled! Existing Enrollment Number found. No students were imported.",
      });
    }

    // STEP 3: Prepare documents
    const docs = candidates.map((item) => item.student);

    if (docs.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid student records found",
      });
    }

    // STEP 4: Find highest existing numeric TC Number
    const highestTC = await collection
      .aggregate([
        {
          $match: {
            tcNo: { $regex: "^[0-9]+$" },
          },
        },
        {
          $project: {
            tcNumber: { $toLong: "$tcNo" },
          },
        },
        {
          $sort: {
            tcNumber: -1,
          },
        },
        {
          $limit: 1,
        },
      ])
      .toArray();

    const highestExistingNumber =
      highestTC.length > 0
        ? highestTC[0].tcNumber
        : 0;

    // STEP 5: Sync counter with existing students
    await TCCounter.findOneAndUpdate(
      { _id: "tc" },
      {
        $max: {
          seq: highestExistingNumber,
        },
      },
      {
        upsert: true,
        new: true,
      }
    );

    // STEP 6: Reserve unique TC Numbers for this batch
    const counter = await TCCounter.findOneAndUpdate(
      { _id: "tc" },
      {
        $inc: {
          seq: docs.length,
        },
      },
      {
        upsert: true,
        new: true,
      }
    );

    const lastTCNumber = counter.seq;
    const firstTCNumber =
      lastTCNumber - docs.length + 1;

    // STEP 7: Assign TC Numbers
    docs.forEach((student, index) => {
      student.tcNo = String(firstTCNumber + index);
    });

    // STEP 8: Insert students
    const result = await collection.insertMany(docs, {
      ordered: true,
    });

    return res.status(200).json({
      success: true,
      totalRows: rows.length,
      insertedCount: result.insertedCount,
      skippedCount: 0,
      failedCount: 0,
      errors: [],
      firstTCNo: String(firstTCNumber),
      lastTCNo: String(lastTCNumber),
      message:
        `${result.insertedCount} students imported successfully. TC Numbers ${firstTCNumber} to ${lastTCNumber} assigned successfully.`,
    });

  } catch (error) {
    console.error("Excel Import Error:", error);

    return res.status(500).json({
      success: false,
      insertedCount: 0,
      message: "Database import failed",
      error:
        process.env.NODE_ENV === "development"
          ? error.message
          : undefined,
    });
  }
});

module.exports = router;
