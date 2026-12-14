
const Student = require("../models/Student");
const TCCounter = require("../models/TCCounter");
const TCRequest = require("../models/TCRequest");
const TCHistory = require("../models/TCHistory");
const BonafideCounter = require("../models/BonafideCounter");
const BonafideHistory = require("../models/BonafideHistory");

// ==========================================
// BONAFIDE HISTORY
// ==========================================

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

// ==========================================
// SAVE BONAFIDE HISTORY
// ==========================================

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

// ==========================================
// GENERATE BONAFIDE SERIAL
// ==========================================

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
      message:
        "Bonafide certificate generated and history saved successfully.",
    });
  } catch (error) {
    console.error("Bonafide generation error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate Bonafide certificate.",
    });
  }
};

// ==========================================
// SAVE TC HISTORY
// ==========================================

const saveTCHistory = async (student) => {
  await TCHistory.create({
    enrollmentNo: student.enrollmentNo,
    fullName: student.fullName,
    tcNo: student.tcNo,
    generatedAt: student.tcGeneratedAt || new Date(),
    studentSnapshot: student.toObject(),
  });
};

// ==========================================
// EDITABLE STUDENT FIELDS
// TC NUMBER IS NOT EDITABLE
// ==========================================

const editableFields = [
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

// ==========================================
// GET STUDENT DATA
// ==========================================

const getStudentData = (body) => {
  const data = {};

  editableFields.forEach((field) => {
    if (
      Object.prototype.hasOwnProperty.call(body, field)
    ) {
      data[field] = body[field];
    }
  });

  return data;
};

// ==========================================
// GENERATE AUTOMATIC TC NUMBER
// ==========================================

const generateNextTCNumber = async () => {
  const highestTC = await Student.aggregate([
    {
      $match: {
        tcNo: {
          $regex: "^[0-9]+$",
        },
      },
    },
    {
      $project: {
        tcNumber: {
          $toLong: "$tcNo",
        },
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
  ]);

  const highestExistingNumber = highestTC.length
    ? highestTC[0].tcNumber
    : 0;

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

  const counter = await TCCounter.findOneAndUpdate(
    { _id: "tc" },
    {
      $inc: {
        seq: 1,
      },
    },
    {
      new: true,
    }
  );

  return String(counter.seq);
};

// ==========================================
// ADD NEW STUDENT
// ==========================================

const addStudent = async (req, res) => {
  try {
    const studentData = getStudentData(req.body);

    if (!studentData.enrollmentNo?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Enrollment number is required.",
      });
    }

    studentData.enrollmentNo =
      studentData.enrollmentNo.trim();

    const existingStudent = await Student.findOne({
      enrollmentNo: studentData.enrollmentNo,
    });

    if (existingStudent) {
      return res.status(409).json({
        success: false,
        message: "This enrollment number already exists.",
      });
    }

    // Generate unique automatic TC number.
    studentData.tcNo = await generateNextTCNumber();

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

// ==========================================
// FIND STUDENT BY ENROLLMENT
// ==========================================

const getStudentByEnrollment = async (req, res) => {
  try {
    const enrollmentNo =
      req.params.enrollmentNo.trim();

    const student = await Student.findOne({
      enrollmentNo,
    });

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

// ==========================================
// GET ALL STUDENTS
// ==========================================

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

// ==========================================
// UPDATE STUDENT
// TC NUMBER CANNOT BE CHANGED
// ==========================================

const updateStudent = async (req, res) => {
  try {
    const enrollmentNo =
      req.params.enrollmentNo.trim();

    const updateData = getStudentData(req.body);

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
      updateData.enrollmentNo =
        updateData.enrollmentNo.trim();
    }

    const student = await Student.findOneAndUpdate(
      { enrollmentNo },
      { $set: updateData },
      {
        returnDocument: "after",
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

// ==========================================
// GENERATE FIRST TC OR APPROVED DUPLICATE TC
// ==========================================

const generateTC = async (req, res) => {
  try {
    const enrollmentNo =
      req.params.enrollmentNo.trim();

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
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (firstTC) {
      await saveTCHistory(firstTC);

      return res.status(200).json({
        success: true,
        message: "TC generated successfully.",
        data: firstTC,
      });
    }

    const student = await Student.findOne({
      enrollmentNo,
    });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found.",
      });
    }

    const approvedRequest =
      await TCRequest.findOneAndUpdate(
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

    const updatedStudent =
      await Student.findOneAndUpdate(
        {
          enrollmentNo,
          tcGenerated: true,
        },
        {
          $set: {
            tcGeneratedAt: new Date(),
          },
          $inc: {
            tcGenerationCount: 1,
          },
        },
        {
          returnDocument: "after",
          runValidators: true,
        }
      );

    if (!updatedStudent) {
      await TCRequest.findByIdAndUpdate(
        approvedRequest._id,
        {
          $set: {
            status: "Approved",
          },
        }
      );

      return res.status(500).json({
        success: false,
        message: "Could not update the TC record.",
      });
    }

    await saveTCHistory(updatedStudent);

    return res.status(200).json({
      success: true,
      message:
        "Approved additional TC generated successfully.",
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

// ==========================================
// GET TC HISTORY
// ==========================================

const getTCHistory = async (req, res) => {
  try {
    const enrollmentNo =
      req.query.enrollmentNo?.trim();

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

// ==========================================
// REQUEST DUPLICATE TC APPROVAL
// ==========================================

const requestDuplicateTC = async (req, res) => {
  try {
    const enrollmentNo =
      req.params.enrollmentNo.trim();

    const student = await Student.findOne({
      enrollmentNo,
    });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found.",
      });
    }

    if (student.tcGenerated !== true) {
      return res.status(400).json({
        success: false,
        message:
          "Generate the first TC before requesting another.",
      });
    }

    const existingRequest = await TCRequest.findOne({
      enrollmentNo,
      status: {
        $in: ["Pending", "Approved"],
      },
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
      message:
        "Approval request submitted successfully.",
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

// ==========================================
// EXPORT CONTROLLER FUNCTIONS
// ==========================================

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
