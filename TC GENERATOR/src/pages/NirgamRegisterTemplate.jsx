import React, { useState, useEffect } from "react";
import {
  Printer,
  Download,
  BookOpen,
  Filter,
  RefreshCw,
  ArrowLeft,
  Search,
} from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import Navbar from "../components/Navbar";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

// Format Date
const formatDashDate = (dateStr) => {
  if (!dateStr) return "";

  const value = String(dateStr).split("T")[0];

  if (/^\d{2}-\d{2}-\d{4}$/.test(value)) return value;

  const parts = value.includes("/") ? value.split("/") : value.split("-");

  if (parts.length !== 3) return value;

  if (parts[0].length === 4) {
    return `${parts[2].padStart(2, "0")}-${parts[1].padStart(2, "0")}-${parts[0]}`;
  }

  return `${parts[0].padStart(2, "0")}-${parts[1].padStart(2, "0")}-${parts[2]}`;
};

// Normalize Academic Year
const normalizeAcademicYear = (value) => {
  const text = String(value || "")
    .trim()
    .replace(/[–—]/g, "-")
    .replace(/\s+/g, "");

  const match = text.match(/^(\d{4})-(\d{2}|\d{4})$/);

  if (!match) return "";

  const startYear = match[1];

  const endYear =
    match[2].length === 2
      ? `${startYear.slice(0, 2)}${match[2]}`
      : match[2];

  if (Number(endYear) !== Number(startYear) + 1) {
    return "";
  }

  return `${startYear}-${endYear}`;
};

// Get Student Academic Year
const getStudentAcademicYear = (student) => {
  const savedYear =
    student.academicYear ||
    student.academic_year ||
    student.admissionYear;

  const normalizedYear = normalizeAcademicYear(savedYear);

  if (normalizedYear) {
    return normalizedYear;
  }

  // Fallback: Admission Date
  const admissionDate =
    student.dateOfAdmission ||
    student.admissionFrom ||
    student.admissionDate;

  if (!admissionDate) return "";

  const dateText = String(admissionDate).split("T")[0];

  let year;
  let month;

  const isoMatch = dateText.match(/^(\d{4})-(\d{1,2})-\d{1,2}$/);

  if (isoMatch) {
    year = Number(isoMatch[1]);
    month = Number(isoMatch[2]);
  } else {
    const date = new Date(admissionDate);

    if (Number.isNaN(date.getTime())) return "";

    year = date.getFullYear();
    month = date.getMonth() + 1;
  }

  // Academic year starts in June
  const startYear = month >= 6 ? year : year - 1;

  return `${startYear}-${startYear + 1}`;
};

const COURSES = [
  { label: "All Diploma Courses", value: "All" },
  {
    label: "Artificial Intelligence and Machine Learning",
    value: "Artificial Intelligence",
  },
  { label: "Civil Engineering", value: "Civil" },
  { label: "Mechanical Engineering", value: "Mechanical" },
  { label: "Computer Engineering", value: "Computer" },
  { label: "Information Technology", value: "Information" },
];

const NirgamRegisterTemplate = () => {
  const [liveStudents, setLiveStudents] = useState([]);
  const [courseFilter, setCourseFilter] = useState("All");

  // Default Academic Year
  const [academicYear, setAcademicYear] = useState("2026-27");

  const [enrollmentSearch, setEnrollmentSearch] = useState("");
  const [searchMessage, setSearchMessage] = useState("");
  const [registerType, setRegisterType] = useState("DSD");
  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [error, setError] = useState("");

  // Fetch Students
  const fetchStudents = async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/api/students`);

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const result = await response.json();

      const students = Array.isArray(result)
        ? result
        : Array.isArray(result.students)
          ? result.students
          : Array.isArray(result.data)
            ? result.data
            : null;

      if (!students) {
        throw new Error("API response is not an array of students");
      }

      setLiveStudents(students);

      // Refresh / Page Load defaults
      setCourseFilter("All");
      setAcademicYear("2026-27");
      setEnrollmentSearch("");
      setSearchMessage("");

      setError("");
    } catch (err) {
      console.error("Student fetch error:", err);

      setError(
        "Database records load nahi hue. Backend/API URL aur server status check karein."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Course Filter
  const courseFilteredStudents = liveStudents.filter((student) => {
    if (courseFilter === "All") return true;

    const course = [
      student.courseAdmitted,
      student.course,
      student.branch,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return course.includes(courseFilter.toLowerCase());
  });

  // Strict Academic Year Filter
  const selectedYear = normalizeAcademicYear(academicYear);

  const displayedStudents = courseFilteredStudents.filter((student) => {
    const studentYear = getStudentAcademicYear(student);

    return studentYear === selectedYear && selectedYear !== "";
  });

  // Four Students Per Page
  const studentPages = [];

  for (let i = 0; i < displayedStudents.length; i += 4) {
    studentPages.push(displayedStudents.slice(i, i + 4));
  }

  // Enrollment Search
  const handleEnrollmentSearch = () => {
    const searchValue = enrollmentSearch.trim().toLowerCase();

    setSearchMessage("");

    if (!searchValue) {
      setSearchMessage("Please enter an Enrollment Number.");
      return;
    }

    const foundIndex = displayedStudents.findIndex((student) => {
      const enrollmentNo = String(
        student.enrollmentNo || student.enrollmentNumber || ""
      )
        .trim()
        .toLowerCase();

      return enrollmentNo === searchValue;
    });

    if (foundIndex === -1) {
      setSearchMessage(
        "Enrollment Number not found in selected Academic Year / Course."
      );
      return;
    }

    const target = document.getElementById(
      `nirgam-student-${foundIndex}`
    );

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      target.classList.add("nirgam-search-highlight");

      window.setTimeout(() => {
        target.classList.remove("nirgam-search-highlight");
      }, 2500);
    }

    const pageNumber = Math.floor(foundIndex / 4) + 1;

    setSearchMessage(
      `Student found. Register Page: ${pageNumber} (Serial No. ${foundIndex + 1}).`
    );
  };

  // Handle Academic Year Change
  const handleAcademicYearChange = (value) => {
    setAcademicYear(value);
    setSearchMessage("");
  };

  // Print
  const handlePrint = () => {
    window.print();
  };

  // Download PDF
  const handleDownloadPdf = async () => {
    const element = document.getElementById("nirgam-register-print");

    if (!element || displayedStudents.length === 0) {
      window.alert("No student records available for PDF.");
      return;
    }

    setIsGeneratingPdf(true);

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,
      });

      const imageData = canvas.toDataURL("image/jpeg", 0.95);

      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 5;

      const usableWidth = pageWidth - margin * 2;
      const usableHeight = pageHeight - margin * 2;

      const imageHeight = (canvas.height * usableWidth) / canvas.width;

      let heightLeft = imageHeight;
      let position = margin;

      pdf.addImage(
        imageData,
        "JPEG",
        margin,
        position,
        usableWidth,
        imageHeight
      );

      heightLeft -= usableHeight;

      while (heightLeft > 0) {
        position = margin - (imageHeight - heightLeft);

        pdf.addPage();

        pdf.addImage(
          imageData,
          "JPEG",
          margin,
          position,
          usableWidth,
          imageHeight
        );

        heightLeft -= usableHeight;
      }

      pdf.save(
        `Nirgam_Register_${selectedYear || "All_Years"}_${registerType}.pdf`
      );
    } catch (err) {
      console.error("PDF export error:", err);
      window.alert("PDF generate nahi hua. Please try again.");
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  // Register Header
  const renderRegisterHeader = () => (
    <thead>
      <tr className="bg-[#DFDFDF]">
        <th
          colSpan={9}
          className="border border-black px-2 py-2 text-[13px] font-bold"
        >
          GOVERNMENT POLYTECHNIC, AMBAD, DIST. JALNA
          <br />
          STUDENT ADMISSION - {academicYear || "ALL YEARS"} NIRGAM REGISTER (
          {registerType})
        </th>
      </tr>

      <tr className="bg-[#DFDFDF]">
        <th
          colSpan={9}
          className="border border-black px-2 py-2 text-[12px] font-bold"
        >
          Course Name:{" "}
          {courseFilter === "All"
            ? "All Engineering Diploma Programmes"
            : courseFilter}
        </th>
      </tr>

      <tr className="bg-[#E5E5E5] font-bold">
        <th className="w-10 border border-black p-2">Sr No.</th>
        <th className="w-28 border border-black p-2">Enrollment No.</th>
        <th className="w-40 border border-black p-2">Candidate Name</th>
        <th className="w-24 border border-black p-2">Mother's Name</th>
        <th className="w-24 border border-black p-2">Religion &amp; Caste</th>
        <th className="w-28 border border-black p-2">Place of Birth</th>
        <th className="w-20 border border-black p-2">Nationality</th>
        <th className="w-28 border border-black p-2">Date Of Birth</th>
        <th className="w-24 border border-black p-2">Date of Leaving</th>
      </tr>
    </thead>
  );

  // Student Three-Row Format
  const renderStudent = (student, index) => (
    <React.Fragment
      key={
        student._id ||
        student.id ||
        student.enrollmentNo ||
        index
      }
    >
      <tr
        id={`nirgam-student-${index}`}
        className="nirgam-student-row"
      >
        <td
          rowSpan={3}
          className="border border-black p-2 align-middle"
        >
          {index + 1}
        </td>

        <td className="border border-black p-2">
          {student.enrollmentNo || student.enrollmentNumber || ""}
        </td>

        <td className="border border-black p-2 font-semibold uppercase">
          {student.fullName ||
            student.candidateName ||
            student.studentName ||
            student.name ||
            ""}
        </td>

        <td className="border border-black p-2 uppercase">
          {student.motherName || ""}
        </td>

        <td className="border border-black p-2 uppercase">
          {student.raceAndCaste || student.caste || "—"}
        </td>

        <td
          rowSpan={3}
          className="border border-black p-2 align-middle"
        >
          {student.placeOfBirth || "—"}
        </td>

        <td className="border border-black p-2">
          {student.nationality || "Indian"}
        </td>

        <td className="border border-black p-2">
          {formatDashDate(student.dateOfBirth || student.dob)}
        </td>

        <td
          rowSpan={3}
          className="border border-black p-2 align-middle"
        >
          {formatDashDate(student.dateOfLeaving)}
        </td>
      </tr>

      <tr>
        <td
          colSpan={3}
          className="border border-black p-2 text-left"
        >
          <strong>Last School Attended :- </strong>
          {student.lastInstituteAttended ||
            student.previousInstitute ||
            "—"}
        </td>

        <td className="border border-black p-2 uppercase">
          {student.religion || "—"}
        </td>

        <td
          rowSpan={2}
          className="border border-black p-2 font-bold"
        >
          Date of Birth in words
        </td>

        <td
          rowSpan={2}
          className="border border-black p-2 uppercase"
        >
          {student.dobInWords || "—"}
        </td>
      </tr>

      <tr>
        <td
          colSpan={2}
          className="border border-black p-2 font-bold"
        >
          Date of Admission
        </td>

        <td colSpan={2} className="border border-black p-2">
          {formatDashDate(student.dateOfAdmission)}
        </td>
      </tr>
    </React.Fragment>
  );

  return (
    <>
      <Navbar />

      <div className="min-h-screen space-y-5 bg-slate-50 p-3 sm:p-5">
        {/* Back Button */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100"
          >
            <ArrowLeft size={18} />
            Back
          </button>
        </div>

        {/* Page Heading */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white">
              <BookOpen size={25} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Nirgam Register
              </h1>
              <p className="text-sm text-slate-500">
                Student Admission Register
              </p>
            </div>
          </div>

          <span className="rounded-lg bg-blue-100 px-3 py-2 text-xs font-bold text-blue-800">
            GOVERNMENT POLYTECHNIC, AMBAD
          </span>
        </div>

        {/* Controls */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={fetchStudents}
                disabled={isLoading}
                className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
              >
                {isLoading
                  ? "Loading..."
                  : `Load Live Students (${liveStudents.length})`}
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={fetchStudents}
                disabled={isLoading}
                className="flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
              >
                <RefreshCw size={16} />
                Refresh
              </button>

              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={isGeneratingPdf || displayedStudents.length === 0}
                className="flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-900 disabled:opacity-50"
              >
                <Download size={17} />
                {isGeneratingPdf ? "Generating..." : "Download PDF"}
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                <Printer size={17} />
                Print
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
            <div className="flex items-center gap-2">
              <Filter size={17} className="text-slate-500" />

              <label
                htmlFor="nirgam-course"
                className="text-sm font-semibold text-slate-700"
              >
                Course:
              </label>

              <select
                id="nirgam-course"
                value={courseFilter}
                onChange={(event) => {
                  setCourseFilter(event.target.value);
                  setSearchMessage("");
                }}
                className="max-w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {COURSES.map((course) => (
                  <option key={course.value} value={course.value}>
                    {course.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Academic Year */}
            <div className="flex items-center gap-2">
              <label
                htmlFor="nirgam-year"
                className="text-sm font-semibold text-slate-700"
              >
                Academic Year:
              </label>

              <input
                id="nirgam-year"
                type="text"
                value={academicYear}
                onChange={(event) =>
                  handleAcademicYearChange(event.target.value)
                }
                placeholder="2026-27"
                className="w-28 rounded-lg border border-slate-300 px-3 py-2 text-center text-sm"
              />
            </div>

            {/* Enrollment Search */}
            <div className="flex flex-wrap items-center gap-2">
              <label
                htmlFor="nirgam-enrollment-search"
                className="text-sm font-semibold text-slate-700"
              >
                Enrollment No:
              </label>

              <input
                id="nirgam-enrollment-search"
                type="text"
                value={enrollmentSearch}
                onChange={(event) =>
                  setEnrollmentSearch(event.target.value)
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter") handleEnrollmentSearch();
                }}
                placeholder="Enter Enrollment No."
                className="w-48 rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />

              <button
                type="button"
                onClick={handleEnrollmentSearch}
                className="flex items-center gap-2 rounded-lg bg-blue-700 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-800"
              >
                <Search size={16} />
                Search
              </button>
            </div>

            {/* Register Type */}
            <div className="flex items-center gap-2">
              <label
                htmlFor="nirgam-register-type"
                className="text-sm font-semibold text-slate-700"
              >
                Register:
              </label>

              <input
                id="nirgam-register-type"
                type="text"
                value={registerType}
                onChange={(event) =>
                  setRegisterType(event.target.value)
                }
                placeholder="DSD"
                className="w-20 rounded-lg border border-slate-300 px-3 py-2 text-center text-sm"
              />
            </div>
          </div>

          {searchMessage && (
            <p className="mt-3 rounded-lg bg-blue-50 p-2 text-sm font-medium text-blue-800">
              {searchMessage}
            </p>
          )}

          {error && (
            <div
              className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700"
              role="alert"
            >
              {error}
            </div>
          )}

          {isLoading && (
            <p className="mt-3 text-sm text-blue-700">
              Loading student records from database...
            </p>
          )}

          {academicYear.trim() && !selectedYear && (
            <p className="mt-3 rounded-lg bg-amber-50 p-2 text-sm text-amber-800">
              Please enter a valid Academic Year, for example 2026-27.
            </p>
          )}
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm text-slate-500">Total Students</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              {displayedStudents.length}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm text-slate-500">Data Source</p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">
              Live Database
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm text-slate-500">Academic Year</p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">
              {academicYear || "All Years"}
            </h2>
          </div>
        </div>

        {/* Register */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
          <div
            id="nirgam-register-print"
            className="mx-auto bg-white p-4 text-black sm:p-6"
            style={{
              minWidth: "1050px",
              fontFamily: "'Times New Roman', serif",
            }}
          >
            {displayedStudents.length === 0 ? (
              <table className="w-full border-collapse border border-black text-center text-[11px]">
                {renderRegisterHeader()}

                <tbody>
                  <tr>
                    <td colSpan={9} className="border border-black py-10">
                      {isLoading
                        ? "Loading student records..."
                        : "No student records available for this Academic Year."}
                    </td>
                  </tr>
                </tbody>
              </table>
            ) : (
              studentPages.map((pageStudents, pageIndex) => (
                <div
                  key={`nirgam-page-${pageIndex}`}
                  className={`nirgam-print-page ${
                    pageIndex > 0 ? "nirgam-new-page" : ""
                  }`}
                >
                  <table className="w-full border-collapse border border-black text-center text-[11px] leading-snug">
                    {renderRegisterHeader()}

                    <tbody>
                      {pageStudents.map((student, localIndex) => {
                        const globalIndex = pageIndex * 4 + localIndex;

                        return renderStudent(student, globalIndex);
                      })}
                    </tbody>
                  </table>

                  {pageIndex === studentPages.length - 1 && (
                    <div className="mt-8 flex justify-between px-5 text-[12px] font-bold">
                      <span>Prepared By</span>
                      <span>Clerk</span>
                      <span>Principal</span>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Print CSS */}
        <style>{`
          .nirgam-search-highlight {
            outline: 3px solid #2563eb !important;
            outline-offset: -3px;
            background: #eff6ff !important;
          }

          @media print {
            @page {
              size: A4 landscape;
              margin: 8mm;
            }

            body {
              background: white !important;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }

            body * {
              visibility: hidden;
            }

            #nirgam-register-print,
            #nirgam-register-print * {
              visibility: visible;
            }

            #nirgam-register-print {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
              min-width: 0 !important;
              padding: 0 !important;
              margin: 0 !important;
            }

            .nirgam-print-page {
              width: 100%;
              break-inside: avoid !important;
              page-break-inside: avoid !important;
            }

            .nirgam-print-page.nirgam-new-page {
              break-before: page !important;
              page-break-before: always !important;
            }

            #nirgam-register-print table {
              width: 100%;
              font-size: 9px !important;
              border-collapse: collapse !important;
            }

            #nirgam-register-print thead {
              display: table-header-group;
            }

            #nirgam-register-print tr {
              break-inside: avoid !important;
              page-break-inside: avoid !important;
            }

            .nirgam-search-highlight {
              outline: none !important;
              background: transparent !important;
            }
          }
        `}</style>
      </div>
    </>
  );
};

export default NirgamRegisterTemplate;