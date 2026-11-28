
import React, { useState } from "react";
import {
  Printer,
  Download,
  BookOpen,
  Filter,
  RefreshCw,
  ArrowLeft,
} from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

// Backend URL
// Agar backend localhost:5000 par hai, to .env mein:
// VITE_API_URL=http://localhost:5000
const API_BASE_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

const formatDashDate = (dateStr) => {
  if (!dateStr) return "";

  const value = String(dateStr).split("T")[0];

  if (/^\d{2}-\d{2}-\d{4}$/.test(value)) {
    return value;
  }

  const parts = value.includes("/") ? value.split("/") : value.split("-");

  if (parts.length !== 3) return value;

  if (parts[0].length === 4) {
    return `${parts[2].padStart(2, "0")}-${parts[1].padStart(2, "0")}-${parts[0]}`;
  }

  return `${parts[0].padStart(2, "0")}-${parts[1].padStart(2, "0")}-${parts[2]}`;
};

// Sample Student Data
const PHOTO_SAMPLE_STUDENTS = [
  {
    id: "dsd_1",
    enrollmentNo: "23510280035",
    candidateName: "CHATSE KARAN VINOD",
    motherName: "ANITA",
    raceAndCaste: "BOUDHA",
    religion: "BOUDHA",
    placeOfBirth: "AJEGAON",
    nationality: "Indian",
    dateOfBirth: "2005-11-30",
    dobInWords: "THIRTY NOVEMBER TWO THOUSAND FIVE",
    lastInstituteAttended:
      "Rajiv Gandhi Militari School & Ucch Madhayamik Vidyalay Sci. 12th Kolwad Tq. & Dist. Buldhana",
    dateOfAdmission: "2023-08-07",
    dateOfLeaving: "",
    courseAdmitted: "Artificial Intelligence (AI) and Machine Learning",
  },
  {
    id: "dsd_2",
    enrollmentNo: "23510280037",
    candidateName: "GAIKWAD GOPAL SANTOSH",
    motherName: "SITABAI",
    raceAndCaste: "MARATHA",
    religion: "HINDU",
    placeOfBirth: "VIRAMGAON",
    nationality: "Indian",
    dateOfBirth: "2004-06-24",
    dobInWords: "TWENTY FOUR JUNE TWO THOUSAND FOUR",
    lastInstituteAttended:
      "Shri Goraksha Madhyamik & Ucch Madhyamik Vidyalay Khamgaon 12th",
    dateOfAdmission: "2023-08-04",
    dateOfLeaving: "",
    courseAdmitted: "Artificial Intelligence (AI) and Machine Learning",
  },
  {
    id: "dsd_3",
    enrollmentNo: "23510280036",
    candidateName: "JADHAV SONALI DEELIP",
    motherName: "ARCHANA",
    raceAndCaste: "MARATHA",
    religion: "HINDU",
    placeOfBirth: "BHOGALGAON",
    nationality: "Indian",
    dateOfBirth: "2004-12-13",
    dobInWords: "THIRTEEN DECEMBER TWO THOUSAND FOUR",
    lastInstituteAttended:
      "R.B. Attal Arts, Science & Commerce College Georai 12th",
    dateOfAdmission: "2023-08-07",
    dateOfLeaving: "",
    courseAdmitted: "Artificial Intelligence (AI) and Machine Learning",
  },
  {
    id: "dsd_4",
    enrollmentNo: "23510280039",
    candidateName: "KASHID SANGRAM SURESH",
    motherName: "SHOBHA",
    raceAndCaste: "MARATHA",
    religion: "HINDU",
    placeOfBirth: "SAKSHAL PIMPRI",
    nationality: "Indian",
    dateOfBirth: "2005-10-16",
    dobInWords: "SIXTEEN OCTOBER TWO THOUSAND FIVE",
    lastInstituteAttended:
      "Sakshal Pimpri Ucch Madhyamik Vidyalay 12th",
    dateOfAdmission: "2023-08-19",
    dateOfLeaving: "",
    courseAdmitted: "Artificial Intelligence (AI) and Machine Learning",
  },
];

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
  const [dataSource, setDataSource] = useState("sample");
  const [courseFilter, setCourseFilter] = useState("All");
  const [academicYear, setAcademicYear] = useState("2023-24");
  const [registerType, setRegisterType] = useState("DSD");
  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [error, setError] = useState("");

  // Fetch students from backend
  const fetchStudents = async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/api/students`);

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();

      const students = Array.isArray(data)
        ? data
        : Array.isArray(data.students)
          ? data.students
          : Array.isArray(data.data)
            ? data.data
            : null;

      if (!students) {
        throw new Error("API response is not an array of students");
      }

      setLiveStudents(students);
      setDataSource("live");
      setCourseFilter("All");
      setError("");
    } catch (err) {
      console.error("Student fetch error:", err);

      setError(
        "Live student records load nahi hue. Backend/API URL aur server status check karein. Sample Data abhi bhi use kar sakte hain."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Display students
  const displayedStudents =
    dataSource === "sample"
      ? PHOTO_SAMPLE_STUDENTS
      : liveStudents.filter((student) => {
          if (courseFilter === "All") return true;

          const course = String(
            student.courseAdmitted ||
              student.course ||
              student.branch ||
              ""
          ).toLowerCase();

          return course.includes(courseFilter.toLowerCase());
        });

  // Sample data button
  const handleSampleData = () => {
    setDataSource("sample");
    setCourseFilter("All");
    setAcademicYear("2023-24");
    setError("");
  };

  // Print register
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

      pdf.save(`Nirgam_Register_${academicYear}_${registerType}.pdf`);
    } catch (err) {
      console.error("PDF export error:", err);

      window.alert("PDF generate nahi hua. Please try again.");
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <div className="min-h-screen space-y-5 bg-slate-50 p-3 sm:p-5">

      {/* Header */}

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
              onClick={handleSampleData}
              className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                dataSource === "sample"
                  ? "bg-blue-700 text-white"
                  : "border border-slate-300 text-slate-700 hover:bg-slate-100"
              }`}
            >
              Sample Data
            </button>

            <button
              type="button"
              onClick={fetchStudents}
              disabled={isLoading}
              className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                dataSource === "live"
                  ? "bg-blue-700 text-white"
                  : "border border-slate-300 text-slate-700 hover:bg-slate-100"
              } disabled:opacity-50`}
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
              disabled={
                isGeneratingPdf || displayedStudents.length === 0
              }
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
              onChange={(event) => setCourseFilter(event.target.value)}
              disabled={dataSource === "sample"}
              className="max-w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:bg-slate-100"
            >
              {COURSES.map((course) => (
                <option key={course.value} value={course.value}>
                  {course.label}
                </option>
              ))}
            </select>
          </div>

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
              onChange={(event) => setAcademicYear(event.target.value)}
              placeholder="2026-27"
              className="w-28 rounded-lg border border-slate-300 px-3 py-2 text-center text-sm"
            />
          </div>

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
              onChange={(event) => setRegisterType(event.target.value)}
              placeholder="DSD"
              className="w-20 rounded-lg border border-slate-300 px-3 py-2 text-center text-sm"
            />
          </div>

        </div>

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
            Loading student records...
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
            {dataSource === "sample" ? "Sample Data" : "Live Database"}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-sm text-slate-500">Academic Year</p>

          <h2 className="mt-1 text-lg font-bold text-slate-900">
            {academicYear}
          </h2>
        </div>

      </div>

      {/* Nirgam Register Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-3 shadow-sm">

        <div
          id="nirgam-register-print"
          className="mx-auto bg-white p-4 text-black sm:p-6"
          style={{
            minWidth: "1050px",
            fontFamily: "'Times New Roman', serif",
          }}
        >

          <table className="w-full border-collapse border border-black text-center text-[11px] leading-snug">

            <thead>

              <tr className="bg-[#DFDFDF]">
                <th
                  colSpan={9}
                  className="border border-black px-2 py-2 text-[13px] font-bold"
                >
                  GOVERNMENT POLYTECHNIC, AMBAD, DIST. JALNA
                  <br />
                  STUDENT ADMISSION - {academicYear} NIRGAM REGISTER ({registerType})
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
                <th className="w-10 border border-black p-2">
                  Sr No.
                </th>

                <th className="w-28 border border-black p-2">
                  Enrollment No.
                </th>

                <th className="w-40 border border-black p-2">
                  Candidate Name
                </th>

                <th className="w-24 border border-black p-2">
                  Mother's Name
                </th>

                <th className="w-24 border border-black p-2">
                  Religion &amp; Caste
                </th>

                <th className="w-28 border border-black p-2">
                  Place of Birth
                </th>

                <th className="w-20 border border-black p-2">
                  Nationality
                </th>

                <th className="w-28 border border-black p-2">
                  Date Of Birth
                </th>

                <th className="w-24 border border-black p-2">
                  Date of Leaving
                </th>
              </tr>

            </thead>

            <tbody>

              {displayedStudents.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="border border-black py-10 text-center"
                  >
                    No student records available.
                  </td>
                </tr>
              ) : (
                displayedStudents.map((student, index) => (

                  <React.Fragment
                    key={
                      student._id ||
                      student.id ||
                      student.enrollmentNo ||
                      index
                    }
                  >

                    <tr>
                      <td
                        rowSpan={3}
                        className="border border-black p-2 align-middle"
                      >
                        {index + 1}
                      </td>

                      <td className="border border-black p-2">
                        {student.enrollmentNo ||
                          student.enrollmentNumber ||
                          ""}
                      </td>

                      <td className="border border-black p-2 font-semibold uppercase">
                        {student.candidateName ||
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
                        {formatDashDate(
                          student.dateOfBirth || student.dob
                        )}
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

                      <td
                        colSpan={2}
                        className="border border-black p-2"
                      >
                        {formatDashDate(student.dateOfAdmission)}
                      </td>
                    </tr>

                  </React.Fragment>
                ))
              )}

            </tbody>

          </table>

          {/* Signatures */}
          <div className="mt-8 flex justify-between px-5 text-[12px] font-bold">
            <span>Prepared By</span>
            <span>Clerk</span>
            <span>Principal</span>
          </div>

        </div>
      </div>

      {/* Print CSS */}
      <style>{`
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
            box-shadow: none !important;
          }

          #nirgam-register-print table {
            width: 100%;
            font-size: 9px !important;
          }

          #nirgam-register-print tr {
            break-inside: avoid;
          }
        }
      `}</style>

    </div>
  );
};

export default NirgamRegisterTemplate;
