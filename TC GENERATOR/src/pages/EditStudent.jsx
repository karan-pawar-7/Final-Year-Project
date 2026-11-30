
import { useState } from "react";
import Navbar from "../components/Navbar";
import {
  Search,
  Save,
  UserRound,
  GraduationCap,
  FileText,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const API_URL = `${API_BASE_URL}/api/students`;

// Student.js मधील सर्व editable fields
const studentFields = [
  // Record Information
  { label: "TC Number", name: "tcNo" },
  { label: "Record Number", name: "recordNo", required: true },
  { label: "Page Number", name: "pageNo", required: true },
  { label: "Institute Name", name: "instituteName" },
  { label: "Registration Number", name: "registrationNumber" },
  { label: "Roll Number", name: "rollNumber" },

  // Personal Information
  { label: "Student Name", name: "fullName", required: true },
  { label: "Mother's Name", name: "motherName", required: true },
  { label: "Mother Tongue", name: "motherTongue" },
  { label: "Caste", name: "raceAndCaste" },
  { label: "Sub Caste", name: "subCaste" },
  { label: "Category", name: "category" },
  { label: "Religion", name: "religion" },
  { label: "Nationality", name: "nationality" },
  { label: "Other Nationality", name: "otherNationality" },
  { label: "Place of Birth", name: "placeOfBirth" },
  {
    label: "Date of Birth",
    name: "dateOfBirth",
    type: "date",
    required: true,
  },
  { label: "DOB in Words", name: "dobInWords" },

  // Academic Information
  { label: "Last Institute Attended", name: "lastInstituteAttended" },
  { label: "Date of Admission", name: "dateOfAdmission", type: "date" },
  { label: "Progress", name: "progress" },
  { label: "Other Progress Details", name: "progressOther" },
  { label: "Conduct", name: "conduct" },
  { label: "Other Conduct Details", name: "conductOther" },
  { label: "Course", name: "course" },
  { label: "Branch", name: "branch" },
  { label: "Year", name: "year" },
  { label: "Academic Year", name: "academicYear" },
  { label: "Admission From", name: "admissionFrom", type: "date" },
  { label: "Date of Leaving", name: "dateOfLeaving", type: "date" },
  { label: "Status", name: "status" },

  // Contact Information
  { label: "Address", name: "address" },
  { label: "Mobile Number", name: "mobileNo" },
  { label: "Email", name: "email", type: "email" },
];

const emptyStudent = {
  tcNo: "",
  recordNo: "",
  pageNo: "",
  instituteName: "",
  registrationNumber: "",
  rollNumber: "",

  fullName: "",
  motherName: "",
  motherTongue: "",
  raceAndCaste: "",
  subCaste: "",
  category: "",
  religion: "",
  nationality: "",
  otherNationality: "",
  placeOfBirth: "",
  dateOfBirth: "",
  dobInWords: "",

  lastInstituteAttended: "",
  dateOfAdmission: "",
  progress: "",
  progressOther: "",
  conduct: "",
  conductOther: "",
  course: "",
  branch: "",
  year: "",
  academicYear: "",
  admissionFrom: "",
  dateOfLeaving: "",
  status: "",

  address: "",
  mobileNo: "",
  email: "",
};

const personalFields = [
  "tcNo",
  "recordNo",
  "pageNo",
  "instituteName",
  "registrationNumber",
  "rollNumber",
  "fullName",
  "motherName",
  "motherTongue",
  "raceAndCaste",
  "subCaste",
  "category",
  "religion",
  "nationality",
  "otherNationality",
  "placeOfBirth",
  "dateOfBirth",
  "dobInWords",
];

const academicFields = [
  "lastInstituteAttended",
  "dateOfAdmission",
  "progress",
  "progressOther",
  "conduct",
  "conductOther",
  "course",
  "branch",
  "year",
  "academicYear",
  "admissionFrom",
  "dateOfLeaving",
  "status",
];

const contactFields = [
  "address",
  "mobileNo",
  "email",
];

const dateFields = [
  "dateOfBirth",
  "dateOfAdmission",
  "admissionFrom",
  "dateOfLeaving",
];

function getDateValue(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value).slice(0, 10);
  }

  return date.toISOString().slice(0, 10);
}

function normalizeStudent(student) {
  const result = { ...emptyStudent };

  Object.keys(emptyStudent).forEach((key) => {
    const value = student?.[key];

    if (value === undefined || value === null) {
      result[key] = "";
    } else if (dateFields.includes(key)) {
      result[key] = getDateValue(value);
    } else {
      result[key] = String(value);
    }
  });

  return result;
}

export default function EditStudent() {
  const [enrollmentNo, setEnrollmentNo] = useState("");
  const [student, setStudent] = useState({ ...emptyStudent });

  const [studentFound, setStudentFound] = useState(false);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [loadingUpdate, setLoadingUpdate] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const showMessage = (text, type = "error") => {
    setMessage(text);
    setMessageType(type);
  };

  // Search Student
  const handleSearch = async (e) => {
    e.preventDefault();

    const enrollment = enrollmentNo.trim();

    if (!enrollment) {
      showMessage("Please enter an Enrollment Number.");
      return;
    }

    setLoadingSearch(true);
    setStudentFound(false);
    setMessage("");
    setStudent({ ...emptyStudent });

    try {
      const response = await fetch(
        `${API_URL}/${encodeURIComponent(enrollment)}`
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message ||
            result.error ||
            "Student not found."
        );
      }

      const studentData =
        result.student || result.data || result;

      if (
        !studentData ||
        typeof studentData !== "object" ||
        Array.isArray(studentData) ||
        !studentData.enrollmentNo
      ) {
        throw new Error(
          "Student data was not returned correctly."
        );
      }

      setStudent(normalizeStudent(studentData));
      setEnrollmentNo(String(studentData.enrollmentNo));
      setStudentFound(true);

      showMessage(
        "Student information loaded successfully.",
        "success"
      );
    } catch (error) {
      showMessage(
        error.message ||
          "Unable to fetch student. Check backend connection."
      );
    } finally {
      setLoadingSearch(false);
    }
  };

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setStudent((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
    setMessageType("");
  };

  // Update Student in MongoDB
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!studentFound || !enrollmentNo.trim()) {
      showMessage("Please search for a student first.");
      return;
    }

    if (
      !student.fullName.trim() ||
      !student.motherName.trim() ||
      !student.recordNo.trim() ||
      !student.pageNo.trim() ||
      !student.dateOfBirth
    ) {
      showMessage(
        "Please fill all required fields: Record Number, Page Number, Student Name, Mother's Name and Date of Birth."
      );
      return;
    }

    setLoadingUpdate(true);
    setMessage("");

    try {
      const response = await fetch(
        `${API_URL}/${encodeURIComponent(enrollmentNo.trim())}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(student),
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message ||
            result.error ||
            `Update failed. Server returned ${response.status}.`
        );
      }

      const updatedStudent =
        result.student || result.data || result;

      if (
        updatedStudent &&
        typeof updatedStudent === "object" &&
        updatedStudent.enrollmentNo
      ) {
        setStudent(normalizeStudent(updatedStudent));
      }

      showMessage(
        result.message ||
          "Student information updated successfully!",
        "success"
      );
    } catch (error) {
      showMessage(
        error.message ||
          "Update failed. Please check your backend."
      );
    } finally {
      setLoadingUpdate(false);
    }
  };

  // Clear Form
  const handleReset = () => {
    setEnrollmentNo("");
    setStudent({ ...emptyStudent });
    setStudentFound(false);
    setMessage("");
    setMessageType("");
  };

  // Reusable Fields
  const renderFields = (fieldNames) =>
    studentFields
      .filter((field) => fieldNames.includes(field.name))
      .map((field) => (
        <div key={field.name}>
          <label
            htmlFor={field.name}
            className="mb-2 block text-sm font-medium text-slate-300"
          >
            {field.label}
            {field.required && (
              <span className="ml-1 text-red-400">*</span>
            )}
          </label>

          <input
            id={field.name}
            name={field.name}
            type={field.type || "text"}
            value={student[field.name] ?? ""}
            onChange={handleChange}
            required={field.required}
            placeholder={`Enter ${field.label}`}
            className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
          />
        </div>
      ));

  return (
    <div
      className="min-h-screen bg-slate-950 text-white"
      style={{
        backgroundImage: `linear-gradient(rgba(2, 6, 23, 0.92), rgba(2, 6, 23, 0.97)), url("${import.meta.env.BASE_URL}college-building.avif")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-cyan-400">
              <GraduationCap size={22} />
              <span className="text-sm font-semibold uppercase tracking-[0.2em]">
                Student Management
              </span>
            </div>

            <h1 className="text-3xl font-bold sm:text-4xl">
              Edit Student{" "}
              <span className="text-cyan-400">
                Information
              </span>
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Search by enrollment number, edit details, and save changes.
            </p>
          </div>

          <Link
            to="/"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-500 hover:text-cyan-400"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>
        </div>

        {/* Search Section */}
        <section className="mb-7 rounded-2xl border border-slate-700/80 bg-slate-900/85 p-5 shadow-2xl backdrop-blur-xl sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-cyan-500/10 p-3 text-cyan-400">
              <Search size={22} />
            </div>

            <div>
              <h2 className="text-lg font-semibold">
                Find Student Record
              </h2>
              <p className="text-sm text-slate-400">
                Enter the existing enrollment number.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSearch}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="text"
              value={enrollmentNo}
              onChange={(e) => setEnrollmentNo(e.target.value)}
              placeholder="Enter Enrollment Number"
              autoComplete="off"
              className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-3.5 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
            />

            <button
              type="submit"
              disabled={loadingSearch}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-6 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-60"
            >
              {loadingSearch ? (
                <RefreshCw className="animate-spin" size={19} />
              ) : (
                <Search size={19} />
              )}

              {loadingSearch ? "Searching..." : "Search Student"}
            </button>
          </form>
        </section>

        {/* Message */}
        {message && (
          <div
            role="status"
            className={`mb-6 flex items-start gap-3 rounded-xl border p-4 ${
              messageType === "success"
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                : "border-red-500/30 bg-red-500/10 text-red-300"
            }`}
          >
            {messageType === "success" ? (
              <CheckCircle
                className="mt-0.5 shrink-0"
                size={20}
              />
            ) : (
              <AlertCircle
                className="mt-0.5 shrink-0"
                size={20}
              />
            )}

            <p className="break-words text-sm">
              {message}
            </p>
          </div>
        )}

        {/* Student Form */}
        {studentFound && (
          <form
            onSubmit={handleUpdate}
            className="overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900/90 shadow-2xl backdrop-blur-xl"
          >
            {/* Student Header */}
            <div className="border-b border-slate-700/80 bg-slate-800/60 p-5 sm:p-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-cyan-500/10 p-3 text-cyan-400">
                    <UserRound size={23} />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold">
                      Student Details
                    </h2>
                    <p className="mt-1 text-sm text-slate-400">
                      Edit the information below.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2">
                  <p className="text-xs text-slate-400">
                    Enrollment Number
                  </p>
                  <p className="font-semibold text-cyan-300">
                    {enrollmentNo}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8 p-5 sm:p-7">
              {/* Personal Information */}
              <section>
                <div className="mb-5 flex items-center gap-2 border-b border-slate-700 pb-3">
                  <UserRound
                    className="text-cyan-400"
                    size={19}
                  />
                  <h3 className="font-semibold">
                    Personal Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {renderFields(personalFields)}
                </div>
              </section>

              {/* Academic Information */}
              <section>
                <div className="mb-5 flex items-center gap-2 border-b border-slate-700 pb-3">
                  <GraduationCap
                    className="text-cyan-400"
                    size={20}
                  />
                  <h3 className="font-semibold">
                    Academic Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {renderFields(academicFields)}
                </div>
              </section>

              {/* Contact Information */}
              <section>
                <div className="mb-5 flex items-center gap-2 border-b border-slate-700 pb-3">
                  <FileText
                    className="text-cyan-400"
                    size={20}
                  />
                  <h3 className="font-semibold">
                    Contact Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {renderFields(contactFields)}
                </div>
              </section>

              {/* Buttons */}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-700 pt-6 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={loadingUpdate}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600 px-6 py-3 font-medium text-slate-200 transition hover:bg-slate-800 disabled:opacity-50"
                >
                  <RefreshCw size={18} />
                  Clear / Search Another
                </button>

                <button
                  type="submit"
                  disabled={loadingUpdate}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-7 py-3 font-semibold text-slate-950 shadow-lg transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loadingUpdate ? (
                    <RefreshCw
                      className="animate-spin"
                      size={19}
                    />
                  ) : (
                    <Save size={19} />
                  )}

                  {loadingUpdate
                    ? "Updating..."
                    : "Update Student"}
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Empty State */}
        {!studentFound && !loadingSearch && (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/50 px-5 py-12 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-700 bg-slate-800 text-cyan-400">
              <FileText size={30} />
            </div>

            <h2 className="text-lg font-semibold">
              Search for a Student
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
              Enter the student's enrollment number above.
              Once the record is found, the saved New Admission
              information will appear here for editing.
            </p>
          </div>
        )}

        <p className="mt-6 text-center text-xs text-slate-500">
          Student Record Management System
        </p>
      </main>
    </div>
  );
}
