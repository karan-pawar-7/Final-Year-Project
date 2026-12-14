
import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  ArrowLeft,
  GraduationCap,
  ClipboardList,
  CalendarDays,
  FileText,
  UserRound,
  Building2,
  Languages,
  Users,
  Globe2,
  BookOpen,
  RotateCcw,
  Send,
  Hash,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

const initialForm = {
  tcNumber: "",
  recordNumber: "",
  pageNumber: "",
  enrollmentNumber: "",
  aadhaarNumber: "",
  instituteName: "Government Polytechnic, Ambad",

  registrationNumber: "",
  candidateName: "",
  rollNumber: "",
  motherName: "",

  motherTongue: "Marathi",
  caste: "",
  subCaste: "",
  category: "Open",
  religion: "Hindu",

  nationality: "Indian",
  otherNationality: "",
  placeOfBirth: "",
  dob: "",
  dobWords: "",

  lastInstitute: "",
  admissionDate: "",
  progress: "",
  progressOther: "",
  conduct: "",
  conductOther: "",

  course: "Diploma in Information Technology",
  branch: "Information Technology",
  year: "First Year",
  academicYear: "2026-27",

  fromDate: "",
  leavingDate: "",

  address: "",
  mobileNo: "",
  email: "",
};

function convertDateToWords(dateString) {
  if (!dateString) return "";

  const [year, month, day] = dateString.split("-").map(Number);

  if (!year || !month || !day) return "";

  const cardinal = [
    "Zero", "One", "Two", "Three", "Four", "Five",
    "Six", "Seven", "Eight", "Nine", "Ten",
    "Eleven", "Twelve", "Thirteen", "Fourteen",
    "Fifteen", "Sixteen", "Seventeen", "Eighteen",
    "Nineteen",
  ];

  const tens = [
    "", "", "Twenty", "Thirty", "Forty",
    "Fifty", "Sixty", "Seventy", "Eighty", "Ninety",
  ];

  const ordinalSmall = [
    "Zeroth", "First", "Second", "Third", "Fourth",
    "Fifth", "Sixth", "Seventh", "Eighth", "Ninth",
    "Tenth", "Eleventh", "Twelfth", "Thirteenth",
    "Fourteenth", "Fifteenth", "Sixteenth",
    "Seventeenth", "Eighteenth", "Nineteenth",
  ];

  const ordinalTens = {
    2: "Twentieth",
    3: "Thirtieth",
  };

  const numberToWords = (num) => {
    if (num < 20) return cardinal[num];

    if (num < 100) {
      return (
        tens[Math.floor(num / 10)] +
        (num % 10 ? " " + cardinal[num % 10] : "")
      );
    }

    if (num < 1000) {
      return (
        cardinal[Math.floor(num / 100)] +
        " Hundred" +
        (num % 100 ? " " + numberToWords(num % 100) : "")
      );
    }

    if (num < 1000000) {
      return (
        numberToWords(Math.floor(num / 1000)) +
        " Thousand" +
        (num % 1000 ? " " + numberToWords(num % 1000) : "")
      );
    }

    return String(num);
  };

  const dayToWords = (num) => {
    if (num < 20) return ordinalSmall[num];

    if (num % 10 === 0 && ordinalTens[num / 10]) {
      return ordinalTens[num / 10];
    }

    return (
      tens[Math.floor(num / 10)] +
      (num % 10 ? " " + ordinalSmall[num % 10] : "")
    );
  };

  const months = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December",
  ];

  const monthName = months[month - 1];

  if (!monthName || day < 1 || day > 31) return "";

  return `${dayToWords(day)} ${monthName} ${numberToWords(year)}`;
}

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const inputClass =
  "w-full rounded-xl border border-blue-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100";

function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder = "",
  required = false,
  icon: Icon,
  readOnly = false,
}) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={name}
        className="mb-1.5 block text-lg font-semibold text-slate-200"
      >
        {label}
        {required && <span className="ml-1 text-red-400">*</span>}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-500"
          />
        )}

        <input
          id={name}
          name={name}
          type={type}
          value={value ?? ""}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          readOnly={readOnly}
          className={`${inputClass} ${
            Icon ? "pl-9" : ""
          } ${readOnly ? "cursor-not-allowed bg-slate-100 font-bold" : ""}`}
        />
      </div>
    </div>
  );
}

function SelectField({
  label,
  name,
  value,
  onChange,
  options,
}) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={name}
        className="mb-1.5 block text-lg font-semibold text-slate-200"
      >
        {label}
      </label>

      <select
        id={name}
        name={name}
        value={value ?? ""}
        onChange={onChange}
        className={inputClass}
      >
        <option value="">Select {label}</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function SectionHeading({ children, icon: Icon }) {
  return (
    <div className="mb-4 flex items-center gap-3 rounded-xl border border-cyan-400/20 bg-white/5 px-4 py-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10">
        <Icon size={19} className="text-cyan-400" />
      </div>

      <h3 className="font-bold text-white">{children}</h3>
    </div>
  );
}

export default function NewAdmission() {
  const [form, setForm] = useState({ ...initialForm });
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,

      ...(name === "dob"
        ? { dobWords: convertDateToWords(value) }
        : {}),
    }));

    setMessage("");
  };

  const handleReset = () => {
    setForm({ ...initialForm });
    setMessage("");
    setMessageType("success");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSaving) return;

    const requiredFields = [
      {
        value: form.recordNumber,
        message: "Please enter Record Number.",
      },
      {
        value: form.pageNumber,
        message: "Please enter Page Number.",
      },
      {
        value: form.enrollmentNumber,
        message: "Please enter Enrollment Number.",
      },
      {
        value: form.candidateName,
        message: "Please enter Student Name.",
      },
      {
        value: form.motherName,
        message: "Please enter Mother's Name.",
      },
      {
        value: form.placeOfBirth,
        message: "Please enter Place of Birth.",
      },
    ];

    for (const field of requiredFields) {
      if (!field.value?.trim()) {
        setMessageType("error");
        setMessage(field.message);
        return;
      }
    }

    if (!form.dob) {
      setMessageType("error");
      setMessage("Please select Date of Birth.");
      return;
    }

    const dobDate = new Date(`${form.dob}T00:00:00`);

    if (Number.isNaN(dobDate.getTime())) {
      setMessageType("error");
      setMessage("Please enter a valid Date of Birth.");
      return;
    }

    // TC Number is generated by MongoDB backend.
    // Do not send tcNo from frontend.

    const payload = {
      recordNo: form.recordNumber.trim(),
      pageNo: form.pageNumber.trim(),
      enrollmentNo: form.enrollmentNumber.trim(),

      aadhaarNo: form.aadhaarNumber.trim(),

      instituteName: form.instituteName.trim(),
      registrationNumber: form.registrationNumber.trim(),

      fullName: form.candidateName.trim(),
      rollNumber: form.rollNumber.trim(),
      motherName: form.motherName.trim(),

      motherTongue: form.motherTongue.trim(),
      raceAndCaste: form.caste.trim(),
      subCaste: form.subCaste.trim(),
      category: form.category,
      religion: form.religion,

      nationality: form.nationality.trim(),
      otherNationality: form.otherNationality.trim(),
      placeOfBirth: form.placeOfBirth.trim(),

      dateOfBirth: form.dob,
      dobInWords: form.dobWords.trim(),

      lastInstituteAttended: form.lastInstitute.trim(),
      dateOfAdmission: form.admissionDate || null,

      progress: form.progress,
      progressOther: form.progressOther.trim(),

      conduct: form.conduct,
      conductOther: form.conductOther.trim(),

      course: form.course.trim(),
      branch: form.branch.trim(),
      year: form.year,
      academicYear: form.academicYear.trim(),

      admissionFrom: form.fromDate || null,
      dateOfLeaving: form.leavingDate || null,

      address: form.address.trim(),
      mobileNo: form.mobileNo.trim(),
      email: form.email.trim(),

      status: form.leavingDate ? "Left" : "Studying",
    };

    try {
      setIsSaving(true);
      setMessage("");

      const response = await fetch(`${API_BASE_URL}/api/students`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message ||
            `Could not save student information. Status: ${response.status}`
        );
      }

      // Display the TC number returned by MongoDB.
      const generatedTCNumber = result.data?.tcNo;

      if (!generatedTCNumber) {
        throw new Error(
          "Student saved, but TC number was not returned by backend."
        );
      }

      setForm((current) => ({
        ...current,
        tcNumber: String(generatedTCNumber),
      }));

      setMessageType("success");
      setMessage(
        `${result.message || "Student admission saved successfully."} TC Number: ${generatedTCNumber}`
      );

    } catch (error) {
      console.error("New Admission Error:", error);

      setMessageType("error");
      setMessage(
        error.message ||
          "Could not connect to backend. Check your server."
      );

    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen text-white">
      {/* College Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/college-building.avif')",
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

          {/* Page Heading */}
          <section className="mb-6 flex w-full max-w-[500px] flex-col gap-4 rounded-2xl border border-cyan-400/30 bg-[#0c1b32]/95 p-5 shadow-2xl backdrop-blur-xl sm:flex-row sm:items-center sm:p-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 text-white shadow-lg shadow-blue-900/40">
              <GraduationCap size={34} />
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-cyan-400">
                Student Management Portal
              </p>

              <h2 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
                New <span className="text-cyan-400">Admission</span>
              </h2>
            </div>
          </section>

          {/* Admission Form */}
          <form
            onSubmit={handleSubmit}
            className="overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#0c1b32]/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 bg-white/5 px-5 py-4 sm:px-7">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg">
                <ClipboardList size={22} />
              </div>

              <div>
                <h3 className="font-extrabold text-white">
                  Student & Record Details
                </h3>

                <p className="text-xs text-slate-400">
                  Official register and institute information
                </p>
              </div>
            </div>

            <div className="space-y-7 p-4 sm:p-6 lg:p-7">

              {/* Record Information */}
              <div>
                <SectionHeading icon={FileText}>
                  Record & Register Information
                </SectionHeading>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                  <Field
                    label="TC Number (Automatic)"
                    name="tcNumber"
                    value={form.tcNumber}
                    readOnly
                    placeholder="Generated after saving"
                    icon={FileText}
                  />

                  <Field
                    label="Record Number"
                    name="recordNumber"
                    value={form.recordNumber}
                    onChange={handleChange}
                    placeholder="Enter record number"
                    icon={Hash}
                    required
                  />

                  <Field
                    label="(1) Aadhaar Number"
                    name="aadhaarNumber"
                    value={form.aadhaarNumber}
                    onChange={handleChange}
                    placeholder="Enter 12-digit Aadhaar number"
                  />

                  <Field
                    label="Page Number"
                    name="pageNumber"
                    value={form.pageNumber}
                    onChange={handleChange}
                    placeholder="Enter page number"
                    required
                  />

                  <Field
                    label="Enrollment Number"
                    name="enrollmentNumber"
                    value={form.enrollmentNumber}
                    onChange={handleChange}
                    placeholder="Enter enrollment number"
                    required
                  />
                </div>
              </div>

              {/* Student Information */}
              <div>
                <SectionHeading icon={UserRound}>
                  Institute & Student Information
                </SectionHeading>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

                  <Field
                    label="(2) Name of the Institute"
                    name="instituteName"
                    value={form.instituteName}
                    onChange={handleChange}
                    icon={Building2}
                    required
                  />

                  <Field
                    label="Registration Number"
                    name="registrationNumber"
                    value={form.registrationNumber}
                    onChange={handleChange}
                    placeholder="Enter registration number"
                  />

                  <Field
                    label="(3) Name of the Candidate"
                    name="candidateName"
                    value={form.candidateName}
                    onChange={handleChange}
                    placeholder="Full name as per marksheet"
                    icon={UserRound}
                    required
                  />

                  <Field
                    label="Roll Number"
                    name="rollNumber"
                    value={form.rollNumber}
                    onChange={handleChange}
                    placeholder="Enter roll number"
                    icon={Hash}
                  />

                  <Field
                    label="(4) Mother's Name"
                    name="motherName"
                    value={form.motherName}
                    onChange={handleChange}
                    placeholder="Enter mother's name"
                    icon={UserRound}
                    required
                  />

                  <Field
                    label="Mother Tongue"
                    name="motherTongue"
                    value={form.motherTongue}
                    onChange={handleChange}
                    placeholder="Enter mother tongue"
                    icon={Languages}
                  />
                </div>
              </div>

              {/* Social Category */}
              <div>
                <SectionHeading icon={Users}>
                  (5) Social Category & Religion Details
                </SectionHeading>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                  <Field
                    label="Race and Caste"
                    name="caste"
                    value={form.caste}
                    onChange={handleChange}
                    placeholder="Enter caste"
                    icon={Users}
                  />

                  <Field
                    label="Sub-Caste"
                    name="subCaste"
                    value={form.subCaste}
                    onChange={handleChange}
                    placeholder="Enter sub-caste"
                  />

                  <SelectField
                    label="Religion"
                    name="religion"
                    value={form.religion}
                    onChange={handleChange}
                    options={[
                      "Hindu",
                      "Muslim",
                      "Christian",
                      "Buddhist",
                      "Jain",
                      "Sikh",
                      "Other",
                    ]}
                  />

                  <SelectField
                    label="Category"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    options={[
                      "Open",
                      "SC",
                      "ST",
                      "VJ-A",
                      "NT-B",
                      "NT-C",
                      "NT-D",
                      "OBC",
                      "SBC",
                      "EWS",
                      "Other",
                    ]}
                  />
                </div>
              </div>

              {/* Birth Details */}
              <div>
                <SectionHeading icon={Globe2}>
                  (6–8) Birth Details
                </SectionHeading>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

                  <Field
                    label="(6) Place of Birth"
                    name="placeOfBirth"
                    value={form.placeOfBirth}
                    onChange={handleChange}
                    placeholder="Enter place of birth"
                    required
                  />

                  <Field
                    label="Nationality"
                    name="nationality"
                    value={form.nationality}
                    onChange={handleChange}
                    placeholder="Enter nationality"
                  />

                  <Field
                    label="(7) Date of Birth"
                    name="dob"
                    type="date"
                    value={form.dob}
                    onChange={handleChange}
                    icon={CalendarDays}
                    required
                  />

                  <div className="sm:col-span-2">
                    <Field
                      label="(8) DOB in Words"
                      name="dobWords"
                      value={form.dobWords}
                      onChange={handleChange}
                      placeholder="Enter date of birth in words"
                    />
                  </div>
                </div>
              </div>

              {/* Academic Details */}
              <div>
                <SectionHeading icon={BookOpen}>
                  (9–14) Academic & Leaving Details
                </SectionHeading>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

                  <Field
                    label="(9) Last Institute Attended"
                    name="lastInstitute"
                    value={form.lastInstitute}
                    onChange={handleChange}
                    placeholder="Enter last institute attended"
                  />

                  <Field
                    label="(10) Date of Admission"
                    name="admissionDate"
                    type="date"
                    value={form.admissionDate}
                    onChange={handleChange}
                    icon={CalendarDays}
                  />

                  <SelectField
                    label="(11) Progress"
                    name="progress"
                    value={form.progress}
                    onChange={handleChange}
                    options={[
                      "Excellent",
                      "Very Good",
                      "Good",
                      "Satisfactory",
                      "Other",
                    ]}
                  />

                  {form.progress === "Other" && (
                    <Field
                      label="Specify Progress"
                      name="progressOther"
                      value={form.progressOther}
                      onChange={handleChange}
                      placeholder="Enter progress"
                    />
                  )}

                  <SelectField
                    label="(12) Conduct"
                    name="conduct"
                    value={form.conduct}
                    onChange={handleChange}
                    options={[
                      "Excellent",
                      "Very Good",
                      "Good",
                      "Satisfactory",
                      "Other",
                    ]}
                  />

                  {form.conduct === "Other" && (
                    <Field
                      label="Specify Conduct"
                      name="conductOther"
                      value={form.conductOther}
                      onChange={handleChange}
                      placeholder="Enter conduct"
                    />
                  )}

                  <SelectField
                    label="(14) Course in Which Admitted"
                    name="course"
                    value={form.course}
                    onChange={handleChange}
                    options={[
                      "Information Technology",
                      "Computer Engineering",
                      "Electronics and Telecommunication",
                      "Electrical Engineering",
                      "Mechanical Engineering",
                      "Civil Engineering",
                      "Artificial Intelligence and Machine Learning",
                    ]}
                  />

                  <SelectField
                    label="Year"
                    name="year"
                    value={form.year}
                    onChange={handleChange}
                    options={[
                      "First Year",
                      "Second Year",
                      "Third Year",
                    ]}
                  />

                  <Field
                    label="Academic Year"
                    name="academicYear"
                    value={form.academicYear}
                    onChange={handleChange}
                    placeholder="Example: 2026-27"
                    required
                  />

                  <Field
                    label="Admission From Date"
                    name="fromDate"
                    type="date"
                    value={form.fromDate}
                    onChange={handleChange}
                    icon={CalendarDays}
                  />

                  <Field
                    label="Date of Leaving"
                    name="leavingDate"
                    type="date"
                    value={form.leavingDate}
                    onChange={handleChange}
                    icon={CalendarDays}
                  />
                </div>
              </div>

              {/* Contact Details */}
              <div>
                <SectionHeading icon={Phone}>
                  Address & Contact Details
                </SectionHeading>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

                  <div className="sm:col-span-2 xl:col-span-3">
                    <Field
                      label="Address"
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                      placeholder="Enter complete student address"
                      icon={MapPin}
                    />
                  </div>

                  <Field
                    label="Mobile Number"
                    name="mobileNo"
                    value={form.mobileNo}
                    onChange={handleChange}
                    placeholder="Enter mobile number"
                    type="tel"
                    icon={Phone}
                  />

                  <Field
                    label="Email Address"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter email address (optional)"
                    type="text"
                    icon={Mail}
                  />
                </div>
              </div>

              {/* Status Message */}
              {message && (
                <p
                  role="status"
                  className={`rounded-xl border p-4 text-sm leading-6 ${
                    messageType === "success"
                      ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-100"
                      : "border-red-400/30 bg-red-400/10 text-red-100"
                  }`}
                >
                  {message}
                </p>
              )}

              {/* Actions */}
              <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">

                <p className="text-xs text-slate-400">
                  <span className="text-red-400">*</span> Required fields
                </p>

                <div className="flex flex-col-reverse gap-3 sm:flex-row">

                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={isSaving}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/10 disabled:opacity-50"
                  >
                    <RotateCcw size={17} />
                    Reset Form
                  </button>

                  <button
                    type="submit"
                    disabled={isSaving}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/40 transition hover:-translate-y-0.5 hover:from-blue-700 hover:to-cyan-600 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send size={17} />
                    {isSaving ? "Saving..." : "Submit Admission"}
                  </button>
                </div>
              </div>

              <p className="text-xs leading-5 text-slate-400">
                Note: Student information will be saved through the college
                backend API.
              </p>
            </div>
          </form>

          {/* Footer */}
          <footer className="py-7 text-center text-xs text-slate-300">
            Government Polytechnic, Ambad · Admission Portal 2026–2027
          </footer>
        </main>
      </div>
    </div>
  );
}
