
import { useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import dteLogoPng from "../assets/Collage-logo.png";
import {
  ArrowLeft,
  FileText,
  Hash,
  UserRound,
  Search,
  RotateCcw,
  GitBranch,
  ShieldCheck,
  AlertTriangle,
  X,
  CheckCircle,
  LoaderCircle,
} from "lucide-react";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const REASON_OPTIONS = ["Passed", "Failed", "As per the request of candidate/parent"];

const formatDateDDMMYYYY = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
};

const display = (value, fallback = "—") =>
  value !== undefined &&
    value !== null &&
    String(value).trim() !== ""
    ? value
    : fallback;

/* =========================================================
   TRANSFER / LEAVING CERTIFICATE
========================================================= */

function TransferCertificate({ data = {}, certificate = {} }) {
  const [imgError, setImgError] = useState(false);

  const student = certificate.snapshot || data || {};
  const issueDate = certificate.issueDate || new Date();

  const tcNo =
    student.tcNo ||
    student.tcNumber ||
    certificate.serialNo ||
    certificate.tcNo;

  const registrationNo =
    student.registrationNumber ||
    student.registrationNo ||
    student.recordNo ||
    student.recordNumber;

  const enrollmentNo =
    student.enrollmentNo || student.enrollmentNumber;

  const candidateName =
    student.fullName || student.candidateName || student.name;

  const instituteName =
    student.instituteName || "Government Polytechnic, Ambad";

  const raceAndCaste = student.raceAndCaste || student.caste;
  const subCaste = student.subCaste;

  const course =
    student.courseAdmitted ||
    student.course ||
    "Diploma in Information Technology";

  const yearOfStudy = (() => {
    const value = String(
      student.yearOfStudy ||
      student.year ||
      student.academicYear ||
      ""
    ).trim().toLowerCase();

    if (
      value.includes("first") ||
      value === "1" ||
      value === "1st"
    ) return "First";

    if (
      value.includes("second") ||
      value === "2" ||
      value === "2nd"
    ) return "Second";

    if (
      value.includes("third") ||
      value === "3" ||
      value === "3rd"
    ) return "Third";

    return value || "First";
  })();

  const reasonOfLeaving =
    student.reasonOfLeaving || student.reasonForLeaving || "";

  const aadhaarNumber =
    student.aadhaarNo || student.adharNumber || "";

  const renderReasonOfLeaving = () => {
    if (reasonOfLeaving) {
      return (
        <div className="space-y-1 font-normal text-[13.5px] leading-relaxed">
          {String(reasonOfLeaving)
            .split("\n")
            .map((line, index) => (
              <div key={`${index}-${line}`}>{line}</div>
            ))}
        </div>
      );
    }

    return (
      <div className="space-y-1 font-normal text-[13.5px] leading-relaxed">
        —
      </div>
    );
  };


  const formatAdmittedYear = (value) => {
    if (!value) return "";

    const year = String(value).trim().toLowerCase();

    const yearMap = {
      "1": "First Year",
      "1st": "First Year",
      "first": "First Year",
      "first year": "First Year",
      "2": "Second Year",
      "2nd": "Second Year",
      "second": "Second Year",
      "second year": "Second Year",
      "3": "Third Year",
      "3rd": "Third Year",
      "third": "Third Year",
      "third year": "Third Year",
    };

    return yearMap[year] || value;
  };

  const renderPaper = (id) => (
    <div
      id={id}
      className="lc-paper relative mx-auto w-full max-w-[840px] border-2 border-black bg-white p-2 text-black shadow-2xl"
      style={{
        fontFamily: "'Tinos', 'Times New Roman', Times, serif",
      }}
    >
      <div className="relative isolate flex h-full flex-col justify-between border border-black bg-white p-5 sm:p-8">

        {/* CENTER WATERMARK */}
        <img
          src={dteLogoPng}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.08]"
        />

        {/* HEADER */}
        <div className="relative z-10">
          <div className="flex items-center justify-between border-b border-black pb-2.5">

            <div className="flex flex-shrink-0 items-center justify-center pl-1">
              {!imgError ? (
                <img
                  src={dteLogoPng}
                  alt="Maharashtra Government DTE emblem"
                  className="h-16 w-16 flex-shrink-0 object-contain grayscale contrast-125 sm:h-20 sm:w-20"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-black text-center text-[9px] font-bold sm:h-20 sm:w-20">
                  MAHARASHTRA
                  <br />
                  GOVERNMENT
                </div>
              )}
            </div>

            <div className="flex-1 px-2 text-center">
              <div className="text-[13.5px] font-normal leading-tight">
                Maharashtra Government
              </div>

              <div className="mt-0.5 text-[12px] italic font-normal leading-tight">
                (Under Directorate of Technical Education, Mumbai M.S.)
              </div>

              <h1 className="my-1 text-[20px] font-bold uppercase leading-snug tracking-tight sm:text-[26px]">
                GOVERNMENT POLYTECHNIC, AMBAD
              </h1>

              <div className="text-[10.5px] font-normal leading-tight sm:text-[11.5px]">
                Mhada Colony, Pachod Road, Ambad, Dist. Jalna - 431 204
              </div>

              <div className="mt-0.5 flex flex-wrap items-center justify-center gap-x-3 text-[9.5px] font-normal leading-tight sm:text-[11px]">
                <span>Email: principal.gpambad@dtemaharashtra.gov.in</span>
                <span>Website: www.gpambad.ac.in</span>
              </div>
            </div>

            <div
              className="h-16 w-16 flex-shrink-0 opacity-0 sm:h-20 sm:w-20"
              aria-hidden="true"
            />
          </div>

          {/* CERTIFICATE TITLE */}
          <div className="mb-2 mt-3 text-center">
            <h2 className="inline-block text-[19px] font-bold uppercase tracking-normal sm:text-[20px]">              ** LEAVING CERTIFICATE ** (Original Copy)
            </h2>

            <p className="mx-auto mt-1 max-w-2xl px-2 text-[9px] font-normal leading-normal sm:px-4 sm:text-[10px]">
              No change in any entry in the certificate shall be made
              except by the issuing authority and any infringements of
              this requirement are liable to involve the imposition of
              penalty even that of rustication.
            </p>
          </div>

          {/* TC NUMBER */}
          <div className="mb-3 mt-2 text-[16px] font-normal">            TC NO. : <span className="text-[14.5px]">{display(tcNo)}</span>
          </div>
        </div>

        {/* STUDENT DETAILS */}
        <div className="relative z-10 flex-1 space-y-3.5 py-1 text-[13.5px] font-normal leading-relaxed sm:space-y-4 sm:text-[14.5px]">

          <div className="grid grid-cols-[28px_112px_12px_minmax(0,1fr)_105px_12px_115px] items-baseline gap-x-1">
            <span>1.</span>
            <span className="whitespace-nowrap">Registration No.</span>
            <span>:</span>
            <span className="min-w-0 break-all uppercase">
              {display(registrationNo)}
            </span>
            <span className="whitespace-nowrap">Enrollment No.</span>
            <span>:</span>
            <span className="min-w-0 break-all">
              {display(enrollmentNo)}
            </span>
          </div>

          <div className="grid grid-cols-[28px_220px_12px_minmax(0,1fr)] items-baseline">
            <span>2.</span>
            <span>Aadhaar Number</span>
            <span>:</span>
            <span className="min-w-0 break-all">
              {display(aadhaarNumber)}
            </span>
          </div>

          <div className="grid grid-cols-[28px_220px_12px_minmax(0,1fr)] items-baseline">
            <span>3.</span>
            <span>Name of Institute</span>
            <span>:</span>
            <span className="min-w-0 break-words uppercase">
              {instituteName}
            </span>
          </div>

          <div className="grid grid-cols-[28px_220px_12px_minmax(0,1fr)] items-baseline">
            <span>4.</span>
            <span>Name of Candidate</span>
            <span>:</span>
            <span className="min-w-0 break-words uppercase tracking-wide">
              {display(candidateName)}
            </span>
          </div>

          <div className="grid grid-cols-[28px_220px_12px_minmax(0,1fr)_112px_12px_100px] items-baseline">
            <span>5.</span>
            <span>Mother&apos;s Name</span>
            <span>:</span>
            <span className="min-w-0 break-words uppercase">
              {display(student.motherName)}
            </span>
            <span className="whitespace-nowrap">Mother Tongue</span>
            <span>:</span>
            <span className="min-w-0 break-words uppercase">
              {display(student.motherTongue, "MARATHI")}
            </span>
          </div>

          <div className="grid grid-cols-[28px_220px_12px_minmax(0,1fr)_112px_12px_100px] items-baseline">
            <span>6.</span>
            <span>Caste and SubCaste</span>
            <span>:</span>
            <span className="min-w-0 break-words uppercase">
              {display(raceAndCaste, "")}
              {subCaste ? ` (${subCaste})` : ""}
              {!raceAndCaste && !subCaste ? "—" : ""}
            </span>
            <span>Religion</span>
            <span>:</span>
            <span className="min-w-0 break-words uppercase">
              {display(student.religion, "HINDU")}
            </span>
          </div>

          <div className="grid grid-cols-[28px_220px_12px_minmax(0,1fr)] items-baseline">
            <span>7.</span>
            <span>Place of Birth</span>
            <span>:</span>
            <span className="min-w-0 break-words uppercase">
              {display(student.placeOfBirth)}
            </span>
          </div>

          <div className="grid grid-cols-[28px_220px_12px_minmax(0,1fr)_112px_12px_100px] items-baseline">
            <span>8.</span>
            <span>Date of Birth</span>
            <span>:</span>
            <span className="min-w-0 break-words">
              {formatDateDDMMYYYY(student.dateOfBirth || student.dob)}
            </span>
            <span>Nationality</span>
            <span>:</span>
            <span className="min-w-0 break-words">
              {display(student.nationality, "Indian")}
            </span>
          </div>

          <div className="grid grid-cols-[28px_220px_12px_minmax(0,1fr)] items-baseline">
            <span>9.</span>
            <span>Date of Birth in words</span>
            <span>:</span>
            <span className="min-w-0 break-words">
              {display(student.dobInWords)}
            </span>
          </div>

          <div className="grid grid-cols-[28px_220px_12px_minmax(0,1fr)] items-baseline">
            <span>10.</span>
            <span>Last School Attended</span>
            <span>:</span>
            <span className="min-w-0 break-words">
              {display(
                student.lastInstituteAttended || student.lastInstitute
              )}
            </span>
          </div>

          <div className="grid grid-cols-[28px_220px_12px_minmax(0,1fr)] items-baseline">
            <span>11.</span>
            <span>Date of Admission</span>
            <span>:</span>
            <span className="min-w-0 break-words">
              {formatDateDDMMYYYY(
                student.dateOfAdmission || student.admissionDate
              )}
            </span>
          </div>

          <div className="grid grid-cols-[28px_220px_12px_minmax(0,1fr)] items-baseline">
            <span>12.</span>
            <span>Progress</span>
            <span>:</span>
            <span className="min-w-0 break-words">
              {display(student.progress, "Good")}
            </span>
          </div>

          <div className="grid grid-cols-[28px_220px_12px_minmax(0,1fr)] items-baseline">
            <span>13.</span>
            <span>Conduct</span>
            <span>:</span>
            <span className="min-w-0 break-words">
              {display(student.conduct, "Good")}
            </span>
          </div>

          <div className="grid grid-cols-[28px_220px_12px_minmax(0,1fr)] items-baseline">
            <span>14.</span>
            <span>Date of Leaving this Institute</span>
            <span>:</span>
            <span className="min-w-0 break-words">
              {formatDateDDMMYYYY(
                student.dateOfLeaving ||
                student.leavingDate ||
                issueDate
              )}
            </span>
          </div>

          <div className="space-y-1">
            <div className="grid grid-cols-[28px_220px_12px_minmax(0,1fr)] items-baseline">
              <span>15.</span>
              <span>Course in which he/she admitted</span>
              <span>:</span>
              <span className="min-w-0 break-words">
                {display(course)}
              </span>
            </div>

            <div className="grid grid-cols-[28px_220px_12px_minmax(0,1fr)] items-baseline">
              <span></span>
              <span>Year</span>
              <span>:</span>
              <span>
                {display(formatAdmittedYear(yearOfStudy))}
              </span>
            </div>
          </div>

          {/* 16. REASON OF LEAVING */}
          <div className="grid grid-cols-[28px_220px_12px_minmax(0,1fr)] items-start">
            <span className="pt-0.5">16.</span>
            <span className="pt-0.5">
              Reason of Leaving this Institute
            </span>
            <span className="pt-0.5">:</span>
            <div className="min-w-0 break-words">
              {renderReasonOfLeaving()}
            </div>
          </div>

          <div className="grid grid-cols-[28px_220px_12px_minmax(0,1fr)] items-baseline">
            <span>17.</span>
            <span>Remark</span>
            <span>:</span>
            <span className="min-w-0 break-words">
              {display(student.remarks)}
            </span>
          </div>
        </div>

        {/* FOOTER AND SIGNATURES */}
        <div className="relative z-10 mt-0 pt-0 pb-3">
          <div className="mb-3.5 border-t border-black" />

          <div className="mb-6 text-left text-[15px] font-normal sm:text-[16px]">            Certified that the above information is in accordance with
            the Polytechnic / Institute Register.
          </div>

          <div className="grid grid-cols-3 items-end pb-1 text-[15px] font-normal sm:text-[16px]">            <div className="space-y-1.5">
            <div>
              Date&nbsp;&nbsp;: {formatDateDDMMYYYY(issueDate)}
            </div>
            <div>Place&nbsp;: Ambad</div>
          </div>

            <div className="text-center">
              <div className="h-16" />
              <div>Clerk</div>
              <div className="text-[12px] sm:text-[13px]">
                (Student Section)
              </div>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="h-16" />
              <div className="text-[14px] font-bold uppercase sm:text-[15px]">
                PRINCIPAL
              </div>
              <div className="text-[11px] leading-tight sm:text-[13px]">
                Government Polytechnic Ambad
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );


  return (
    <div className="min-h-screen bg-slate-100 p-3 text-black sm:p-6">
      <div className="mx-auto mb-4 flex max-w-[840px] justify-end print:hidden">
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
        >
          Print / Save as PDF
        </button>
      </div>

      {renderPaper("lc-certificate-screen")}


      <style>{`
  #lc-print-root {
    display: none;
  }

  @page {
    size: A4 portrait;
    margin: 6mm;
  }

  /* =================================
     ALL CERTIFICATE FONT SIZES
  ================================= */

  .lc-paper,
  .lc-paper * {
    font-size: 15px !important;
  }

 /* GOVERNMENT POLYTECHNIC, AMBAD */
.lc-paper h1,
#lc-print-copy h1 {
  font-size: 20px !important;
  line-height: 1.2 !important;
  font-weight: bold !important;
  white-space: nowrap !important;

  }

  /* Certificate Heading */
  .lc-paper h2 {
    font-size: 20px !important;
    line-height: 1.2 !important;
  }

  /* Certificate Description */
  .lc-paper p {
    font-size: 12.5px !important;
    line-height: 1.4 !important;
  }

  /* Bold Text */
  .lc-paper .font-bold {
    font-size: 16px !important;
  }

  /* =================================
     PRINT SETTINGS
  ================================= */

  @media print {
    html,
    body {
      margin: 0 !important;
      padding: 0 !important;
      height: auto !important;
      overflow: visible !important;
      background: #fff !important;

      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    body > *:not(#lc-print-root) {
      display: none !important;
    }

    #lc-print-root {
      display: block !important;
    }

    #lc-print-copy {
      width: 198mm !important;
      max-width: none !important;
      height: 283mm !important;
      margin: 0 !important;
      padding: 2mm !important;
      box-sizing: border-box !important;
      box-shadow: none !important;
      overflow: hidden !important;
      break-inside: avoid !important;
      page-break-after: avoid !important;
    }

    #lc-print-copy > div {
      height: 100% !important;
      padding: 4mm !important;
      box-sizing: border-box !important;
    }

    /* Student Details Font Size */
    #lc-print-copy > div > div:nth-child(3),
    #lc-print-copy > div > div:nth-child(3) * {
      font-size: 15px !important;
      line-height: 1.3 !important;
    }

    #lc-print-copy > div > div:nth-child(3) > * + * {
      margin-top: 1.5mm !important;
    }

    /* Footer Position */
    #lc-print-copy > div > div:last-child {
      margin-top: 0 !important;
      padding-top: 0 !important;
      padding-bottom: 0 !important;
    }

    /* White Background */
    #lc-print-copy,
    #lc-print-copy > div {
      background: #fff !important;
    }
  }
`}</style>


      {createPortal(
        <div id="lc-print-root">{renderPaper("lc-print-copy")}</div>,
        document.body
      )}
    </div>
  );
}

/* =========================================================
   STUDENT FIELDS
========================================================= */

const inputClass =
  "w-full rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100";

const studentFields = [
  ["TC Number", "tcNo"],
  ["Record Number", "recordNo"],
  ["Page Number", "pageNo"],
  ["Enrollment Number", "enrollmentNo"],
  ["Institute Name", "instituteName"],
  ["Registration Number", "registrationNumber"],
  ["Aadhaar Number", "aadhaarNo"],
  ["Student Name", "fullName"],
  ["Roll Number", "rollNumber"],
  ["Mother Name", "motherName"],
  ["Mother Tongue", "motherTongue"],
  ["Caste", "raceAndCaste"],
  ["Sub Caste", "subCaste"],
  ["Category", "category"],
  ["Religion", "religion"],
  ["Nationality", "nationality"],
  ["Other Nationality", "otherNationality"],
  ["Place of Birth", "placeOfBirth"],
  ["Date of Birth", "dateOfBirth"],
  ["Date of Birth (in words)", "dobInWords"],
  ["Last Institute Attended", "lastInstituteAttended"],
  ["Date of Admission", "dateOfAdmission"],
  ["Progress", "progress"],
  ["Other Progress", "progressOther"],
  ["Conduct", "conduct"],
  ["Other Conduct", "conductOther"],
  ["Course", "course"],
  ["Branch", "branch"],
  ["Academic Year", "academicYear"],
  ["Admission From", "admissionFrom"],
  ["Date of Leaving", "dateOfLeaving"],
  ["Reason of Leaving", "reasonOfLeaving"],
  ["Address", "address"],
  ["Mobile Number", "mobileNo"],
  ["Email", "email"],
  ["Status", "status"],
];

const displayValue = (value) => {
  if (value === null || value === undefined || value === "") return "—";

  if (
    typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}T/.test(value)
  ) {
    return new Date(value).toLocaleDateString("en-IN");
  }

  return String(value);
};

/* =========================================================
   REQUIRED TC FIELDS
========================================================= */

const TC_REQUIRED_FIELDS = [
  ["Student Name", "fullName", "text"],
  ["Mother Name", "motherName", "text"],
  ["Registration Number", "registrationNumber", "text"],
  ["Aadhaar Number", "aadhaarNo", "text"],
  ["Caste", "raceAndCaste", "text"],
  ["Place of Birth", "placeOfBirth", "text"],
  ["Date of Birth", "dateOfBirth", "date"],
  ["Date of Birth in Words", "dobInWords", "text"],
  ["Last Institute Attended", "lastInstituteAttended", "text"],
  ["Date of Admission", "dateOfAdmission", "date"],
  ["Date of Leaving", "dateOfLeaving", "date"],
  ["Course", "course", "text"],
  ["Academic Year", "academicYear", "text"],
];

const getMissingTCFields = (student) =>
  TC_REQUIRED_FIELDS.filter(([, key]) => {
    const value =
      key === "aadhaarNo"
        ? student?.aadhaarNo || student?.adharNumber
        : student?.[key];

    return (
      value === undefined ||
      value === null ||
      String(value).trim() === ""
    );
  });

const getDateInputValue = (value) => {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

/* =========================================================
   GENERATE TC PAGE
========================================================= */

export default function GenerateTC() {
  const [searchType, setSearchType] = useState("enrollment");
  const [enrollmentNumber, setEnrollmentNumber] = useState("");
  const [studentName, setStudentName] = useState("");
  const [branch, setBranch] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");

  const [studentData, setStudentData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [showCertificate, setShowCertificate] = useState(false);
  const [showDuplicateModal, setShowDuplicateModal] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRequestingApproval, setIsRequestingApproval] = useState(false);
  const [approvalRequested, setApprovalRequested] = useState(false);

  const [certificateIssueDate, setCertificateIssueDate] = useState(null);

  // Missing TC details states
  const [showMissingTCForm, setShowMissingTCForm] = useState(false);
  const [missingTCFields, setMissingTCFields] = useState([]);
  const [tcFormData, setTcFormData] = useState({});
  const [isSavingTCDetails, setIsSavingTCDetails] = useState(false);

  // Reason of Leaving states
  const [showReasonModal, setShowReasonModal] = useState(false);
  const [selectedReason, setSelectedReason] = useState("");
  const [selectedRemark, setSelectedRemark] = useState("");
  const [isSavingReason, setIsSavingReason] = useState(false);

  const setFeedback = (text, type = "info") => {
    setMessage(text);
    setMessageType(type);
  };

  const clearResults = () => {
    setStudentData(null);
    setShowCertificate(false);
    setShowDuplicateModal(false);
    setApprovalRequested(false);
    setCertificateIssueDate(null);

    setShowMissingTCForm(false);
    setMissingTCFields([]);
    setTcFormData({});

    setShowReasonModal(false);
    setSelectedReason("");
    setSelectedRemark("");
  };

  /* ---------------------------------------------------------
     SEARCH STUDENT
  --------------------------------------------------------- */

  const handleSearch = async (event) => {
    event.preventDefault();

    setFeedback("");
    clearResults();

    if (searchType !== "enrollment") {
      if (!studentName.trim() || !branch) {
        setFeedback(
          "Please enter the student name and select a branch.",
          "error"
        );
        return;
      }

      setFeedback(
        "For now, please search using the enrollment number.",
        "info"
      );
      return;
    }

    const enrollment = enrollmentNumber.trim();

    if (!enrollment) {
      setFeedback("Please enter the enrollment number.", "error");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/students/${encodeURIComponent(enrollment)}`
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message ||
          (response.status === 404
            ? "Student not found for this enrollment number."
            : "Could not fetch student information.")
        );
      }

      const student = result.data || result.student;

      if (!student) {
        throw new Error("Student information was not returned by the server.");
      }

      setStudentData(student);

      if (student.tcGenerated === true) {
        setShowDuplicateModal(true);
        setFeedback(
          "This student already has a generated TC. Approval is required for another copy.",
          "warning"
        );
      } else {
        setFeedback(
          "Student information fetched successfully. Verify the record and generate the TC.",
          "success"
        );
      }
    } catch (error) {
      setFeedback(
        error.message ||
        "Could not connect to the backend. Make sure the backend server is running.",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  /* ---------------------------------------------------------
     ACTUAL TC GENERATION
  --------------------------------------------------------- */

  const generateTCNow = async (studentOverride = null) => {
    const currentStudent = studentOverride || studentData;

    if (!currentStudent?.enrollmentNo) {
      setFeedback("Search for a student first.", "error");
      return;
    }

    setIsGenerating(true);
    setFeedback("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/students/${encodeURIComponent(
          currentStudent.enrollmentNo
        )}/generate-tc`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const result = await response.json().catch(() => ({}));

      if (
        response.status === 409 ||
        result.code === "TC_ALREADY_GENERATED"
      ) {
        setShowCertificate(false);
        setShowDuplicateModal(true);
        setFeedback(
          "TC has already been generated. Request admin approval for another copy.",
          "warning"
        );
        return;
      }

      if (!response.ok || result.success === false) {
        throw new Error(result.message || "TC generation failed.");
      }

      setShowDuplicateModal(false);
      setShowReasonModal(false);
      setShowCertificate(true);
      setApprovalRequested(false);
      setCertificateIssueDate(new Date());

      setStudentData((previous) => ({
        ...previous,
        ...currentStudent,
        ...(result.data || {}),
        reasonOfLeaving:
          result.data?.reasonOfLeaving ||
          currentStudent.reasonOfLeaving ||
          selectedReason,
        remarks:
          result.data?.remarks ??
          currentStudent.remarks ??
          selectedRemark.trim(),
        tcGenerated: true,
        tcGeneratedAt:
          result.data?.tcGeneratedAt || new Date().toISOString(),
      }));

      setFeedback(
        "TC generated successfully. You can now print or save it as PDF.",
        "success"
      );
    } catch (error) {
      setFeedback(
        error.message ||
        "Could not generate TC. Please check the backend connection.",
        "error"
      );
    } finally {
      setIsGenerating(false);
    }
  };

  /* ---------------------------------------------------------
     CHECK MISSING DETAILS BEFORE GENERATING TC
  --------------------------------------------------------- */

  const handleGenerateTC = async () => {
    if (!studentData?.enrollmentNo) {
      setFeedback("Search for a student first.", "error");
      return;
    }

    const missing = getMissingTCFields(studentData);

    if (missing.length > 0) {
      setMissingTCFields(missing);

      const initialData = {};

      missing.forEach(([, key, type]) => {
        initialData[key] =
          type === "date"
            ? getDateInputValue(studentData[key])
            : key === "aadhaarNo"
              ? studentData.aadhaarNo || studentData.adharNumber || ""
              : studentData[key] || "";
      });

      setTcFormData(initialData);
      setShowMissingTCForm(true);

      setFeedback(
        "Some required TC details are missing. Please complete them.",
        "warning"
      );

      return;
    }

    // Ask for Reason of Leaving before generating TC
    setSelectedReason(
      REASON_OPTIONS.includes(studentData.reasonOfLeaving)
        ? studentData.reasonOfLeaving
        : ""
    );
    setSelectedRemark(studentData.remarks || "");
    setShowReasonModal(true);
  };

  /* ---------------------------------------------------------
     SAVE MISSING DETAILS
  --------------------------------------------------------- */

  const handleSaveMissingTCDetails = async () => {
    const emptyField = missingTCFields.find(
      ([, key]) => !String(tcFormData[key] ?? "").trim()
    );

    if (emptyField) {
      setFeedback(`Please enter ${emptyField[0]}.`, "error");
      return;
    }

    if (
      missingTCFields.some(([, key]) => key === "aadhaarNo") &&
      !/^\d{12}$/.test(String(tcFormData.aadhaarNo ?? "").trim())
    ) {
      setFeedback("Please enter a valid 12-digit Aadhaar Number.", "error");
      return;
    }

    setIsSavingTCDetails(true);
    setFeedback("");

    try {
      const updateData = {};

      missingTCFields.forEach(([, key, type]) => {
        updateData[key] =
          type === "date"
            ? tcFormData[key]
            : String(tcFormData[key] ?? "").trim();
      });

      const response = await fetch(
        `${API_BASE_URL}/api/students/${encodeURIComponent(
          studentData.enrollmentNo
        )}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updateData),
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.success === false) {
        throw new Error(
          result.message || "Could not update student details."
        );
      }

      const updatedStudent =
        result.data || result.student || {};

      const mergedStudent = {
        ...studentData,
        ...updatedStudent,
        ...updateData,
      };

      setStudentData(mergedStudent);

      setShowMissingTCForm(false);
      setMissingTCFields([]);
      setTcFormData({});

      setSelectedReason(
        REASON_OPTIONS.includes(mergedStudent.reasonOfLeaving)
          ? mergedStudent.reasonOfLeaving
          : ""
      );
      setSelectedRemark(mergedStudent.remarks || "");
      setShowReasonModal(true);

      setFeedback(
        "Student details saved successfully. Please select Reason of Leaving.",
        "success"
      );
    } catch (error) {
      setFeedback(
        error.message || "Could not save student details.",
        "error"
      );
    } finally {
      setIsSavingTCDetails(false);
    }
  };

  /* ---------------------------------------------------------
     SAVE REASON AND GENERATE TC
  --------------------------------------------------------- */

  const handleConfirmReason = async () => {
    if (!REASON_OPTIONS.includes(selectedReason)) {
      setFeedback("Please select a valid Reason of Leaving.", "error");
      return;
    }

    if (!studentData?.enrollmentNo) {
      setFeedback("Please search for a student first.", "error");
      return;
    }

    setIsSavingReason(true);
    setFeedback("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/students/${encodeURIComponent(
          studentData.enrollmentNo
        )}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            reasonOfLeaving: selectedReason,
            remarks: selectedRemark.trim(),
          }),
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.success === false) {
        throw new Error(
          result.message || "Could not save Reason of Leaving."
        );
      }

      const updatedStudent = {
        ...studentData,
        ...(result.data || result.student || {}),
        reasonOfLeaving: selectedReason,
        remarks: selectedRemark.trim(),
      };

      setStudentData(updatedStudent);
      setShowReasonModal(false);

      // Generate TC only after reason has been saved successfully
      await generateTCNow(updatedStudent);
    } catch (error) {
      setFeedback(
        error.message || "Could not save Reason of Leaving.",
        "error"
      );
    } finally {
      setIsSavingReason(false);
    }
  };

  /* ---------------------------------------------------------
     REQUEST ADMIN APPROVAL FOR DUPLICATE TC
  --------------------------------------------------------- */

  const handleRequestApproval = async () => {
    if (!studentData?.enrollmentNo) {
      setFeedback("Please search for the student again.", "error");
      return;
    }

    setIsRequestingApproval(true);
    setFeedback("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/students/${encodeURIComponent(
          studentData.enrollmentNo
        )}/tc-requests`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            reason: "Request for a duplicate Transfer Certificate",
          }),
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.success === false) {
        throw new Error(
          result.message || "Could not submit the approval request."
        );
      }

      setApprovalRequested(true);

      setFeedback(
        result.message ||
        "Approval request submitted. After the admin approves it, click Generate TC Again.",
        "success"
      );
    } catch (error) {
      setFeedback(
        error.message ||
        "Could not submit the request. Please try again.",
        "error"
      );
    } finally {
      setIsRequestingApproval(false);
    }
  };

  /* ---------------------------------------------------------
     RESET
  --------------------------------------------------------- */

  const handleReset = () => {
    setEnrollmentNumber("");
    setStudentName("");
    setBranch("");
    setFeedback("");
    clearResults();
  };

  const changeSearchType = (type) => {
    setSearchType(type);
    setFeedback("");
    clearResults();
  };

  return (
    <div className="min-h-screen text-white">
      {/* College Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${import.meta.env.BASE_URL}college-building.avif')`,
        }}
      />

      {/* Dark Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-slate-950/65"
      />

      <div className="relative z-10">
        <Navbar />

        <main className="mx-auto max-w-[1700px] px-4 py-8 sm:px-6 lg:px-10">
          <Link
            to="/"
            className="mb-6 inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-[#0c1b32]/90 px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:border-cyan-400 hover:bg-blue-900"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          {/* Heading */}
          <section className="relative mb-6 w-full max-w-[500px] overflow-hidden rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-[#0c1b32] via-[#102744] to-[#071426] p-5 shadow-2xl backdrop-blur-xl sm:p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 text-white shadow-lg shadow-blue-900/40">
                <FileText size={32} />
              </div>

              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-cyan-400">
                  Student Certificate Portal
                </p>

                <h2 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
                  Generate <span className="text-cyan-400">TC</span>
                </h2>
              </div>
            </div>
          </section>

          {/* Student Search Card */}
          <section className="w-full overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#0c1b32]/95 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center gap-3 border-b border-white/10 bg-white/5 px-5 py-4 sm:px-7">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
                <Search size={22} />
              </div>

              <div>
                <h3 className="font-extrabold text-white">Find Student</h3>
                <p className="text-xs text-slate-400">
                  Select a method to search for the student record
                </p>
              </div>
            </div>

            <div className="p-4 sm:p-7">
              {/* Search Options */}
              <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => changeSearchType("enrollment")}
                  aria-pressed={searchType === "enrollment"}
                  className={`flex max-w-[400px] items-center gap-3 rounded-2xl border p-3 text-left transition sm:p-4 ${searchType === "enrollment"
                    ? "border-cyan-400 bg-cyan-400/10 shadow-lg shadow-cyan-950/20"
                    : "border-white/10 bg-white/5 hover:border-cyan-400/40 hover:bg-white/10"
                    }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white ${searchType === "enrollment"
                      ? "bg-gradient-to-br from-blue-600 to-cyan-400 shadow-lg shadow-cyan-500/30"
                      : "bg-blue-600"
                      }`}
                  >
                    <Hash size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="w-fit text-sm font-bold text-white">
                      Using Enrollment Number
                    </p>
                    <p className="mt-1 w-fit text-xs leading-5 text-slate-400">
                      Search with a unique enrollment ID
                    </p>
                  </div>

                  {searchType === "enrollment" && (
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-400 text-xs font-bold text-slate-950">
                      ✓
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => changeSearchType("name")}
                  aria-pressed={searchType === "name"}
                  className={`flex max-w-[400px] items-center gap-3 rounded-2xl border p-3 text-left transition sm:p-4 ${searchType === "name"
                    ? "border-cyan-400 bg-cyan-400/10 shadow-lg shadow-cyan-950/20"
                    : "border-white/10 bg-white/5 hover:border-cyan-400/40 hover:bg-white/10"
                    }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white ${searchType === "name"
                      ? "bg-gradient-to-br from-blue-600 to-cyan-400 shadow-lg shadow-cyan-500/30"
                      : "bg-blue-600"
                      }`}
                  >
                    <UserRound size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="w-fit text-sm font-bold text-white">
                      Using Name &amp; Branch
                    </p>
                    <p className="mt-1 w-fit text-xs leading-5 text-slate-400">
                      Search with the student's name and branch
                    </p>
                  </div>

                  {searchType === "name" && (
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-400 text-xs font-bold text-slate-950">
                      ✓
                    </span>
                  )}
                </button>
              </div>

              {/* Search Form */}
              <form onSubmit={handleSearch}>
                <div className="rounded-2xl border border-cyan-400/25 bg-[#071a30]/70 p-4 sm:p-6">
                  {searchType === "enrollment" ? (
                    <div>
                      <label
                        htmlFor="enrollmentNumber"
                        className="mb-2 block w-fit text-sm font-semibold text-slate-200"
                      >
                        Enrollment Number
                        <span className="ml-1 text-red-400">*</span>
                      </label>

                      <div className="relative">
                        <Hash
                          size={18}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-500"
                        />

                        <input
                          id="enrollmentNumber"
                          name="enrollmentNumber"
                          type="text"
                          value={enrollmentNumber}
                          onChange={(event) => {
                            setEnrollmentNumber(event.target.value);
                            setFeedback("");
                          }}
                          placeholder="Enter student enrollment number"
                          required
                          className={`${inputClass} pl-10`}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="studentName"
                          className="mb-2 block w-fit text-sm font-semibold text-slate-200"
                        >
                          Student Name
                          <span className="ml-1 text-red-400">*</span>
                        </label>

                        <div className="relative">
                          <UserRound
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-500"
                          />

                          <input
                            id="studentName"
                            name="studentName"
                            type="text"
                            value={studentName}
                            onChange={(event) => {
                              setStudentName(event.target.value);
                              setFeedback("");
                            }}
                            placeholder="Enter full student name"
                            required
                            className={`${inputClass} pl-10`}
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="branch"
                          className="mb-2 block w-fit text-sm font-semibold text-slate-200"
                        >
                          Branch
                          <span className="ml-1 text-red-400">*</span>
                        </label>

                        <div className="relative">
                          <GitBranch
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-500"
                          />

                          <select
                            id="branch"
                            name="branch"
                            value={branch}
                            onChange={(event) => {
                              setBranch(event.target.value);
                              setFeedback("");
                            }}
                            required
                            className={`${inputClass} pl-10`}
                          >
                            <option value="">Select Branch</option>
                            <option value="Information Technology">
                              Information Technology
                            </option>
                            <option value="Computer Engineering">
                              Computer Engineering
                            </option>
                            <option value="Mechanical Engineering">
                              Mechanical Engineering
                            </option>
                            <option value="Civil Engineering">
                              Civil Engineering
                            </option>
                            <option value="Electrical Engineering">
                              Electrical Engineering
                            </option>
                            <option value="Electronics Engineering">
                              Electronics Engineering
                            </option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Feedback */}
                {message && (
                  <div
                    role="status"
                    className={`mt-4 rounded-xl border p-4 text-sm leading-6 ${messageType === "error"
                      ? "border-red-400/30 bg-red-400/10 text-red-100"
                      : messageType === "success"
                        ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-100"
                        : messageType === "warning"
                          ? "border-amber-400/30 bg-amber-400/10 text-amber-100"
                          : "border-cyan-400/30 bg-cyan-400/10 text-cyan-100"
                      }`}
                  >
                    {message}
                  </div>
                )}

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/10"
                  >
                    <RotateCcw size={17} />
                    Reset
                  </button>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/40 transition hover:-translate-y-0.5 hover:from-blue-700 hover:to-cyan-600 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isLoading ? (
                      <LoaderCircle size={18} className="animate-spin" />
                    ) : (
                      <Search size={18} />
                    )}
                    {isLoading ? "Fetching Student..." : "Search Student"}
                  </button>
                </div>
              </form>

              {/* Student Information */}
              {studentData && (
                <section className="mt-6 overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#071a30]/90 shadow-xl">
                  <div className="border-b border-white/10 bg-white/5 px-5 py-4 sm:px-7">
                    <h3 className="font-extrabold text-white">
                      Student Information
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Complete student record fetched from the college database
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3 sm:p-7">
                    {studentFields.map(([label, key]) => (
                      <div
                        key={key}
                        className="min-w-0 rounded-xl border border-white/10 bg-white/[0.04] p-3"
                      >
                        <p className="mb-1 text-xs font-semibold text-cyan-300">
                          {label}
                        </p>
                        <p className="break-words text-sm text-white">
                          {displayValue(
                            key === "aadhaarNo"
                              ? studentData.aadhaarNo || studentData.adharNumber
                              : studentData[key]
                          )}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Generate button */}
                  {!showCertificate && (
                    <div className="border-t border-white/10 p-5 sm:px-7">
                      <button
                        type="button"
                        onClick={handleGenerateTC}
                        disabled={
                          isGenerating ||
                          isSavingReason ||
                          studentData.tcGenerated === true
                        }
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:from-blue-700 hover:to-cyan-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                      >
                        {isGenerating ? (
                          <LoaderCircle size={18} className="animate-spin" />
                        ) : (
                          <FileText size={18} />
                        )}
                        {isGenerating ? "Generating TC..." : "Generate TC"}
                      </button>

                      {studentData.tcGenerated === true && (
                        <p className="mt-3 text-sm text-amber-200">
                          This TC has already been generated. Use the duplicate
                          request popup to seek admin approval.
                        </p>
                      )}
                    </div>
                  )}
                </section>
              )}

              {/* Certificate appears only after API success */}
              {studentData && showCertificate && (
                <div className="mt-8">
                  <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-100">
                    <CheckCircle size={20} />
                    TC generation confirmed by the server.
                  </div>

                  <TransferCertificate
                    data={studentData}
                    certificate={{
                      issueDate: certificateIssueDate || new Date(),
                      serialNo: studentData.tcNo,
                    }}
                  />
                </div>
              )}

              {/* Verification Note */}
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
                <ShieldCheck
                  size={20}
                  className="mt-0.5 shrink-0 text-cyan-400"
                />

                <p className="text-xs leading-6 text-slate-400">
                  Student details must match the official college records.
                  The Transfer Certificate can be generated after the student
                  record is found and verified. Duplicate certificates require
                  approval.
                </p>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="py-7 text-center text-xs text-slate-300">
            Government Polytechnic, Ambad · Certificate Portal 2026–2027
          </footer>
        </main>
      </div>

      {/* =====================================================
          REASON OF LEAVING MODAL
      ===================================================== */}

      {showReasonModal && studentData && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reason-modal-title"
        >
          <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-cyan-400/30 bg-[#0c1b32] shadow-2xl">
            <div className="border-b border-white/10 bg-[#102744] p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2
                    id="reason-modal-title"
                    className="text-xl font-extrabold text-white"
                  >
                    Reason of Leaving this Institute
                  </h2>

                  <p className="mt-2 text-sm text-slate-300">
                    Please select the reason before generating the Transfer
                    Certificate.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowReasonModal(false)}
                  disabled={isSavingReason || isGenerating}
                  aria-label="Close reason selection popup"
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white disabled:opacity-50"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="space-y-5 p-5">
              <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-3">
                <p className="text-sm text-cyan-100">
                  Student Name: {display(studentData.fullName)}
                </p>

                <p className="mt-1 text-sm text-cyan-100">
                  Enrollment Number: {display(studentData.enrollmentNo)}
                </p>
              </div>

              <div>
                <label
                  htmlFor="reasonOfLeaving"
                  className="mb-2 block text-sm font-semibold text-slate-200"
                >
                  Select Reason of Leaving
                  <span className="ml-1 text-red-400">*</span>
                </label>

                <select
                  id="reasonOfLeaving"
                  value={selectedReason}
                  onChange={(event) => setSelectedReason(event.target.value)}
                  className={inputClass}
                  required
                  disabled={isSavingReason || isGenerating}
                >
                  <option value="">Select Reason</option>
                  <option value="Passed">Passed</option>
                  <option value="Failed">Failed</option>
                  <option value="As per the request of candidate/parent">As per the request of candidate/parent</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="tcRemark"
                  className="mb-2 block text-sm font-semibold text-slate-200"
                >
                  Remark
                </label>

                <textarea
                  id="tcRemark"
                  name="remarks"
                  value={selectedRemark}
                  onChange={(event) => setSelectedRemark(event.target.value)}
                  placeholder="Enter additional remark (if any)"
                  rows={3}
                  maxLength={500}
                  disabled={isSavingReason || isGenerating}
                  className={`${inputClass} resize-none`}
                />

                <p className="mt-1 text-xs text-slate-400">
                  Maximum 500 characters.
                </p>
              </div>

              <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 text-xs leading-5 text-amber-100/90">
                The selected reason will be saved in the student record and
                displayed on the Transfer Certificate.
              </div>

              <div className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowReasonModal(false)}
                  disabled={isSavingReason || isGenerating}
                  className="rounded-xl border border-white/20 px-5 py-3 text-sm font-bold text-slate-300 hover:bg-white/10 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleConfirmReason}
                  disabled={
                    !REASON_OPTIONS.includes(selectedReason) ||
                    isSavingReason ||
                    isGenerating
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSavingReason || isGenerating ? (
                    <LoaderCircle size={18} className="animate-spin" />
                  ) : (
                    <CheckCircle size={18} />
                  )}

                  {isSavingReason
                    ? "Saving Reason..."
                    : isGenerating
                      ? "Generating TC..."
                      : "Confirm & Generate TC"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================
          MISSING TC DETAILS MODAL
      ===================================================== */}

      {showMissingTCForm && studentData && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="missing-tc-title"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-cyan-400/30 bg-[#0c1b32] shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#102744] p-5">
              <div>
                <h2
                  id="missing-tc-title"
                  className="text-xl font-extrabold text-white"
                >
                  Complete Missing TC Details
                </h2>

                <p className="mt-1 text-sm text-slate-300">
                  Please fill in the required student information.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowMissingTCForm(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
                aria-label="Close missing details popup"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                handleSaveMissingTCDetails();
              }}
              className="space-y-5 p-5"
            >
              <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-3">
                <p className="text-sm text-cyan-100">
                  Enrollment Number: {studentData.enrollmentNo}
                </p>

                <p className="mt-1 text-sm text-cyan-100">
                  Student Name: {display(studentData.fullName)}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {missingTCFields.map(([label, key, type]) => (
                  <div key={key}>
                    <label
                      htmlFor={`tc-missing-${key}`}
                      className="mb-2 block text-sm font-semibold text-slate-200"
                    >
                      {label}
                      <span className="ml-1 text-red-400">*</span>
                    </label>

                    <input
                      id={`tc-missing-${key}`}
                      type={type === "date" ? "date" : "text"}
                      value={tcFormData[key] ?? ""}
                      onChange={(event) =>
                        setTcFormData((previous) => ({
                          ...previous,
                          [key]: event.target.value,
                        }))
                      }
                      required
                      maxLength={key === "aadhaarNo" ? 12 : undefined}
                      inputMode={key === "aadhaarNo" ? "numeric" : undefined}
                      pattern={key === "aadhaarNo" ? "[0-9]{12}" : undefined}
                      className={inputClass}
                      placeholder={
                        key === "aadhaarNo"
                          ? "Enter 12-digit Aadhaar Number"
                          : `Enter ${label}`
                      }
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowMissingTCForm(false)}
                  disabled={isSavingTCDetails}
                  className="rounded-xl border border-white/20 px-5 py-3 text-sm font-bold text-slate-300 hover:bg-white/10"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSavingTCDetails}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white disabled:opacity-60"
                >
                  {isSavingTCDetails ? (
                    <LoaderCircle size={18} className="animate-spin" />
                  ) : (
                    <CheckCircle size={18} />
                  )}

                  {isSavingTCDetails
                    ? "Saving Details..."
                    : "Save & Continue"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================
          DUPLICATE TC APPROVAL MODAL
      ===================================================== */}

      {showDuplicateModal && studentData && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="duplicate-tc-title"
        >
          <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-amber-400/30 bg-[#0c1b32] shadow-2xl">
            <div className="flex items-start justify-between border-b border-white/10 bg-amber-400/10 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-300">
                  <AlertTriangle size={26} />
                </div>

                <div>
                  <h2
                    id="duplicate-tc-title"
                    className="text-xl font-extrabold text-white"
                  >
                    TC Already Generated
                  </h2>

                  <p className="mt-1 text-sm leading-6 text-slate-300">
                    A certificate has already been generated for this
                    enrollment number.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowDuplicateModal(false)}
                aria-label="Close duplicate TC popup"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 p-5 sm:p-6">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Student Details
                </p>

                <p className="mt-2 font-bold text-white">
                  {display(studentData.fullName)}
                </p>

                <p className="mt-1 break-all text-sm text-slate-300">
                  Enrollment No.: {display(studentData.enrollmentNo)}
                </p>

                <p className="mt-1 text-sm text-slate-300">
                  TC Number: {display(studentData.tcNo)}
                </p>
              </div>

              {approvalRequested ? (
                <div className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4">
                  <div className="flex items-start gap-2 text-emerald-200">
                    <CheckCircle size={20} className="mt-0.5 shrink-0" />
                    <div>
                      <p className="font-bold">Approval request submitted</p>
                      <p className="mt-1 text-sm leading-6 text-emerald-100/80">
                        After the admin approves your request, click
                        &quot;Generate TC Again&quot;. If it is still pending,
                        the server will not generate another certificate.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm leading-6 text-slate-300">
                  To generate another copy, first request admin approval.
                  The certificate will be generated only when the backend
                  confirms that an approved request is available.
                </p>
              )}

              <div className="flex flex-col gap-3 pt-1">
                {!approvalRequested && (
                  <button
                    type="button"
                    onClick={handleRequestApproval}
                    disabled={isRequestingApproval}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-3 font-bold text-slate-950 transition hover:from-amber-400 hover:to-orange-400 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isRequestingApproval ? (
                      <LoaderCircle size={18} className="animate-spin" />
                    ) : (
                      <ShieldCheck size={18} />
                    )}
                    {isRequestingApproval
                      ? "Submitting Request..."
                      : "Request Admin Approval"}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleGenerateTC}
                  disabled={isGenerating || isSavingReason}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-4 py-3 font-bold text-cyan-100 transition hover:bg-cyan-400/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isGenerating ? (
                    <LoaderCircle size={18} className="animate-spin" />
                  ) : (
                    <FileText size={18} />
                  )}
                  {isGenerating
                    ? "Checking Approval..."
                    : "Generate TC Again"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowDuplicateModal(false)}
                  className="w-full rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white"
                >
                  Close
                </button>
              </div>

              <p className="text-center text-xs leading-5 text-slate-500">
                The backend validates duplicate generation and approval.
                Closing this popup does not approve the request.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
