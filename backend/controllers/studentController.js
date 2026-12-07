
const Student = require("../models/Student");
const TCRequest = require("../models/TCRequest");
const TCHistory = require("../models/TCHistory");
const BonafideCounter = require("../models/BonafideCounter");
const BonafideHistory = require("../models/BonafideHistory");

// Save Bonafide Certificate History

// Get Bonafide Certificate History
const getBonafideHistory = async (req, res) => {
  try {
    const { enrollmentNo } = req.query;

    const filter = enrollmentNo
      ? { enrollmentNo: enrollmentNo.trim() }
      : {};

    const history = await BonafideHistory.find(filter)
      .sort({ generatedAt: -1 });

    return res.status(200).json({
      success: true,
      count: history.length,
      data: history,
    });
  } catch (error) {
    console.error("Bonafide history error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch Bonafide history.",
    });
  }
};

// Save Bonafide Certificate History
const saveBonafideHistory = async (student, serialNo) => {
  await BonafideHistory.create({
    enrollmentNo: student.enrollmentNo,
    fullName: student.fullName,
    serialNo: String(serialNo),
    generatedAt: new Date(),
    studentSnapshot: student.toObject
      ? student.toObject()
      : student,
  });
};

// Generate next Bonafide Serial Number

const generateBonafideSerial = async (req, res) => {
  try {
    const { enrollmentNo } = req.body;

    if (!enrollmentNo) {
      return res.status(400).json({
        success: false,
        message: "Enrollment number is required.",
      });
    }

    const student = await Student.findOne({
      enrollmentNo: enrollmentNo.trim(),
    });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found.",
      });
    }

    await BonafideCounter.findOneAndUpdate(
      { _id: "bonafide" },
      { $setOnInsert: { seq: -1 } },
      { upsert: true, new: true }
    );

    const counter = await BonafideCounter.findOneAndUpdate(
      { _id: "bonafide" },
      { $inc: { seq: 1 } },
      { new: true }
    );

    await saveBonafideHistory(student, counter.seq);

    return res.status(200).json({
      success: true,
      serialNo: counter.seq,
      message: "Bonafide certificate generated and history saved successfully.",
    });
  } catch (error) {
    console.error("Bonafide generation error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate Bonafide certificate.",
    });
  }
};

// Save every successful TC generation in history
const saveTCHistory = async (student) => {
  await TCHistory.create({
    enrollmentNo: student.enrollmentNo,
    fullName: student.fullName,
    tcNo: student.tcNo,
    generatedAt: student.tcGeneratedAt || new Date(),
    studentSnapshot: student.toObject(),
  });
};

// All editable Student fields from Student.js
const editableFields = [
  "tcNo",
  "recordNo",
  "pageNo",
  "enrollmentNo",
  "registrationNumber",
  "aadhaarNo",
  "rollNumber",
  "instituteName",
  "fullName",
  "motherName",
  "raceAndCaste",
  "subCaste",
  "category",
  "motherTongue",
  "religion",
  "nationality",
  "otherNationality",
  "placeOfBirth",
  "dateOfBirth",
  "dobInWords",
  "lastInstituteAttended",
  "dateOfAdmission",
  "progress",
  "progressOther",
  "conduct",
  "conductOther",
  "course",
  "branch",
  "academicYear",
  "admissionFrom",
  "dateOfLeaving",
  "reasonOfLeaving",
  "address",
  "mobileNo",
  "email",
  "status",
  "year",
];

// Prepare only fields defined above
const getStudentData = (body) => {
  const data = {};

  editableFields.forEach((field) => {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      data[field] = body[field];
    }
  });

  return data;
};

// Add a new student
const addStudent = async (req, res) => {
  try {
    const studentData = getStudentData(req.body);

    if (!studentData.enrollmentNo?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Enrollment number is required.",
      });
    }

    studentData.enrollmentNo = studentData.enrollmentNo.trim();

    const existingStudent = await Student.findOne({
      enrollmentNo: studentData.enrollmentNo,
    });

    if (existingStudent) {
      return res.status(409).json({
        success: false,
        message: "This enrollment number already exists.",
      });
    }

    const student = await Student.create({
      ...studentData,
      tcGenerated: false,
      tcGeneratedAt: null,
      tcGenerationCount: 0,
    });

    return res.status(201).json({
      success: true,
      message: "Student information saved successfully.",
      data: student,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Duplicate enrollment number.",
      });
    }

    if (
      error.name === "ValidationError" ||
      error.name === "CastError"
    ) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    console.error("Add student error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to save student information.",
    });
  }
};

// Find student by enrollment number
const getStudentByEnrollment = async (req, res) => {
  try {
    const enrollmentNo = req.params.enrollmentNo.trim();

    const student = await Student.findOne({ enrollmentNo });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    console.error("Fetch student error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch student information.",
    });
  }
};

// Get all students
const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({
      enrollmentNo: 1,
    });

    return res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    console.error("Fetch all students error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch students.",
    });
  }
};

// Update student information
const updateStudent = async (req, res) => {
  try {
    const enrollmentNo = req.params.enrollmentNo.trim();
    const updateData = getStudentData(req.body);

    // Enrollment number cannot be changed to another student's number
    if (
      updateData.enrollmentNo &&
      updateData.enrollmentNo.trim() !== enrollmentNo
    ) {
      const duplicate = await Student.findOne({
        enrollmentNo: updateData.enrollmentNo.trim(),
      });

      if (duplicate) {
        return res.status(409).json({
          success: false,
          message: "This enrollment number already exists.",
        });
      }
    }

    if (updateData.enrollmentNo) {
      updateData.enrollmentNo = updateData.enrollmentNo.trim();
    }

    const student = await Student.findOneAndUpdate(
      { enrollmentNo },
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Student information updated successfully.",
      data: student,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Duplicate enrollment number.",
      });
    }

    if (
      error.name === "ValidationError" ||
      error.name === "CastError"
    ) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    console.error("Update student error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update student information.",
    });
  }
};

// Generate first TC or use approved duplicate request
const generateTC = async (req, res) => {
  try {
    const enrollmentNo = req.params.enrollmentNo.trim();

    const firstTC = await Student.findOneAndUpdate(
      {
        enrollmentNo,
        tcGenerated: { $ne: true },
      },
      {
        $set: {
          tcGenerated: true,
          tcGeneratedAt: new Date(),
        },
        $inc: {
          tcGenerationCount: 1,
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    // First TC generation
    if (firstTC) {
      await saveTCHistory(firstTC);

      return res.status(200).json({
        success: true,
        message: "TC generated successfully.",
        data: firstTC,
      });
    }

    const student = await Student.findOne({ enrollmentNo });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found.",
      });
    }

    // Check approved duplicate TC request
    const approvedRequest = await TCRequest.findOneAndUpdate(
      {
        enrollmentNo,
        status: "Approved",
      },
      {
        $set: {
          status: "Used",
        },
      },
      {
        new: true,
        sort: { reviewedAt: 1 },
      }
    );

    if (!approvedRequest) {
      return res.status(409).json({
        success: false,
        code: "TC_ALREADY_GENERATED",
        message:
          "TC has already been generated. Admin approval is required for another TC.",
      });
    }

    // Generate approved additional TC
    const updatedStudent = await Student.findOneAndUpdate(
      { enrollmentNo, tcGenerated: true },
      {
        $set: { tcGeneratedAt: new Date() },
        $inc: { tcGenerationCount: 1 },
      },
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      await TCRequest.findByIdAndUpdate(approvedRequest._id, {
        $set: { status: "Approved" },
      });

      return res.status(500).json({
        success: false,
        message: "Could not update the TC record.",
      });
    }

    // Save separate history entry for every approved duplicate TC
    await saveTCHistory(updatedStudent);

    return res.status(200).json({
      success: true,
      message: "Approved additional TC generated successfully.",
      data: updatedStudent,
    });
  } catch (error) {
    console.error("Generate TC error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate TC.",
    });
  }
};

// Get TC History
const getTCHistory = async (req, res) => {
  try {
    const enrollmentNo = req.query.enrollmentNo?.trim();

    const filter = enrollmentNo
      ? { enrollmentNo }
      : {};

    const history = await TCHistory.find(filter)
      .sort({ generatedAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: history.length,
      data: history,
    });
  } catch (error) {
    console.error("Fetch TC history error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch TC history.",
    });
  }
};

// Request approval for another TC
const requestDuplicateTC = async (req, res) => {
  try {
    const enrollmentNo = req.params.enrollmentNo.trim();

    const student = await Student.findOne({ enrollmentNo });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found.",
      });
    }

    if (student.tcGenerated !== true) {
      return res.status(400).json({
        success: false,
        message: "Generate the first TC before requesting another.",
      });
    }

    const existingRequest = await TCRequest.findOne({
      enrollmentNo,
      status: { $in: ["Pending", "Approved"] },
    });

    if (existingRequest) {
      return res.status(409).json({
        success: false,
        message:
          existingRequest.status === "Pending"
            ? "An approval request is already pending."
            : "An approved request is already available to use.",
        data: existingRequest,
      });
    }

    const request = await TCRequest.create({
      enrollmentNo,
      reason:
        typeof req.body.reason === "string" &&
        req.body.reason.trim()
          ? req.body.reason.trim()
          : "Request for a duplicate Transfer Certificate",
    });

    return res.status(201).json({
      success: true,
      message: "Approval request submitted successfully.",
      data: request,
    });
  } catch (error) {
    console.error("Duplicate TC request error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit approval request.",
    });
  }
};

module.exports = {
  addStudent,
  getStudentByEnrollment,
  getAllStudents,
  updateStudent,
  generateTC,
  requestDuplicateTC,
  getTCHistory,
  generateBonafideSerial,
  getBonafideHistory,
};
