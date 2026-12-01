
const express = require("express");
const router = express.Router();

const {
  addStudent,
  getAllStudents,
  getStudentByEnrollment,
  updateStudent,
  generateTC,
  requestDuplicateTC,
  getTCHistory,
} = require("../controllers/studentController");

router.post("/", addStudent);

router.get("/", getAllStudents);

router.get("/tc-history", getTCHistory);

router.get("/:enrollmentNo", getStudentByEnrollment);

router.put("/:enrollmentNo", updateStudent);

router.post("/:enrollmentNo/generate-tc", generateTC);

router.post("/:enrollmentNo/tc-requests", requestDuplicateTC);

module.exports = router;
