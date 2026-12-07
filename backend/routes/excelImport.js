
const express = require("express");
const mongoose = require("mongoose");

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

    if (safeKey && safeKey !== "_id") {
      clean[safeKey] = val;
    }
  }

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

    // STEP 1: Validate Excel rows and find duplicates inside Excel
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

    // If Excel contains invalid or duplicate enrollment numbers,
    // cancel the complete import.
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

    // STEP 2: Check all enrollment numbers in database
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

    // STEP 3: If even one enrollment exists, cancel entire import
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

    // STEP 4: Insert only when every enrollment number is new
    const docs = candidates.map(
      (item) => item.student
    );

    if (docs.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid student records found",
      });
    }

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
      message:
        `${result.insertedCount} students imported successfully.`,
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
