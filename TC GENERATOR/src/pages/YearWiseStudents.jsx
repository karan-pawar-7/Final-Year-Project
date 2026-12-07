
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  Users,
  GraduationCap,
  CalendarDays,
  AlertCircle,
  X,
  CheckCircle,
} from "lucide-react";
import Navbar from "../components/Navbar";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const YEAR_OPTIONS = [
  { name: "First Year", number: "01" },
  { name: "Second Year", number: "02" },
  { name: "Third Year", number: "03" },
];

const getAcademicYearStart = (value) => {
  if (!value) return null;

  const match = String(value).match(/(19|20)\d{2}/);
  return match ? Number(match[0]) : null;
};

// Admission Academic Year
const getAdmissionAcademicYear = (student) => {
  if (student.academicYear?.trim()) {
    return student.academicYear.trim();
  }

  const dateValue = student.dateOfAdmission || student.admissionFrom;

  if (!dateValue) return "";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "";

  const startYear =
    date.getMonth() >= 5
      ? date.getFullYear()
      : date.getFullYear() - 1;

  return `${startYear}-${String(startYear + 1).slice(-2)}`;
};

// Calculate student year according to selected academic session
const getStudentCurrentYear = (student, session) => {
  const admissionYear = getAdmissionAcademicYear(student);

  const admissionStart = getAcademicYearStart(admissionYear);
  const currentStart = getAcademicYearStart(session);

  if (!admissionStart || !currentStart) {
    return "Not Available";
  }

  const difference = currentStart - admissionStart;

  if (difference === 0) return "First Year";
  if (difference === 1) return "Second Year";
  if (difference === 2) return "Third Year";

  if (difference < 0) return "Not Started";

  return "Beyond Third Year";
};

const formatDate = (value) => {
  if (!value) return "-";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "-";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const display = (value) => {
  if (value === null || value === undefined || value === "") {
    return "-";
  }

  return String(value);
};

export default function YearWiseStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Default Academic Session
  const [selectedAdmissionYear, setSelectedAdmissionYear] =
    useState("2026-27");

  const [selectedBranch, setSelectedBranch] = useState("");
  const [selectedCurrentYear, setSelectedCurrentYear] = useState("");

  const [search, setSearch] = useState("");

  // Fetch Students
  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_BASE_URL}/api/students`);

      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error(
          result.message || "Unable to fetch student records."
        );
      }

      const studentList = Array.isArray(result)
        ? result
        : Array.isArray(result.data)
        ? result.data
        : Array.isArray(result.students)
        ? result.students
        : [];

      setStudents(studentList);
    } catch (err) {
      setError(err.message || "Something went wrong.");
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Get All Branches
  /*
  const branches = useMemo(() => {
    const values = students
      .map((student) => student.branch?.trim())
      .filter(Boolean);

    return [...new Set(values)].sort();
  }, [students]);
*/
// All Available Branches
const branches = [
  "Information Technology",
  "Computer Engineering",
  "Electronics and Telecommunication",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
];

  // Filter Students
  const filteredStudents = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return students.filter((student) => {
      const currentYear = getStudentCurrentYear(
        student,
        selectedAdmissionYear
      );

      const matchesBranch =
        selectedBranch && student.branch === selectedBranch;

      const matchesCurrentYear =
        selectedCurrentYear &&
        currentYear === selectedCurrentYear;

      const matchesSearch =
        !searchValue ||
        [
          student.fullName,
          student.enrollmentNo,
          student.recordNo,
          student.aadhaarNo,
        ].some((value) =>
          String(value || "").toLowerCase().includes(searchValue)
        );

      return (
        matchesBranch &&
        matchesCurrentYear &&
        matchesSearch
      );
    });
  }, [
    students,
    search,
    selectedAdmissionYear,
    selectedBranch,
    selectedCurrentYear,
  ]);

  // Count Students
  const selectedBranchStudents = useMemo(() => {
    if (!selectedBranch) return [];

    return students.filter(
      (student) => student.branch === selectedBranch
    );
  }, [students, selectedBranch]);

  const getYearCount = (year) => {
    return selectedBranchStudents.filter(
      (student) =>
        getStudentCurrentYear(student, selectedAdmissionYear) === year
    ).length;
  };

  const firstYearCount = getYearCount("First Year");
  const secondYearCount = getYearCount("Second Year");
  const thirdYearCount = getYearCount("Third Year");

  // Clear Selection
  const clearFilters = () => {
    setSearch("");
    setSelectedAdmissionYear("2026-27");
    setSelectedBranch("");
    setSelectedCurrentYear("");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">

        {/* PAGE HEADER */}
        <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-cyan-400">
              <GraduationCap size={23} />

              <span className="text-sm font-bold uppercase tracking-wider">
                Student Management
              </span>
            </div>

            <h1 className="text-2xl font-extrabold sm:text-3xl">
              Year Wise Students Register
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Branch and academic year wise student records.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchStudents}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-bold text-cyan-300 transition hover:bg-cyan-400/20 disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />

            Refresh Records
          </button>
        </div>

        {/* ACADEMIC SESSION */}
        <section className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-cyan-400/20 bg-slate-900 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-300">
              <CalendarDays size={24} />
            </div>

            <div>
              <p className="text-sm text-slate-400">
                Academic Session
              </p>

              <h2 className="text-xl font-extrabold text-white">
                {selectedAdmissionYear}
              </h2>
            </div>
          </div>

          <select
            value={selectedAdmissionYear}
            onChange={(e) => {
              setSelectedAdmissionYear(e.target.value);
              setSelectedBranch("");
              setSelectedCurrentYear("");
              setSearch("");
            }}
            className="rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm font-semibold text-white outline-none focus:border-cyan-400"
          >
            <option value="2024-25">2024-25</option>
            <option value="2025-26">2025-26</option>
            <option value="2026-27">2026-27</option>
          </select>
        </section>

        {/* SUMMARY CARDS */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            title="Total Students"
            count={selectedBranch ? selectedBranchStudents.length : students.length}
            icon={<Users size={22} />}
          />

          <SummaryCard
            title="First Year"
            count={firstYearCount}
            icon={<GraduationCap size={22} />}
          />

          <SummaryCard
            title="Second Year"
            count={secondYearCount}
            icon={<GraduationCap size={22} />}
          />

          <SummaryCard
            title="Third Year"
            count={thirdYearCount}
            icon={<GraduationCap size={22} />}
          />
        </div>

        {/* ERROR */}
        {error && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-300">
            <AlertCircle size={19} className="mt-0.5 shrink-0" />

            <div>
              <p className="font-bold">
                Unable to load student records
              </p>

              <p className="mt-1">{error}</p>
            </div>
          </div>
        )}

        {/* BRANCH SELECTION */}
        <section className="mb-6 rounded-2xl border border-white/10 bg-slate-900 p-5 sm:p-6">

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-white">
                Select Branch
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                Choose a branch to view student academic years
              </p>
            </div>

            <span className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 font-bold text-cyan-300">
              {selectedAdmissionYear}
            </span>
          </div>

          {loading ? (
            <div className="flex min-h-32 items-center justify-center gap-3 text-slate-400">
              <RefreshCw size={22} className="animate-spin text-cyan-400" />
              Loading branches...
            </div>
          ) : branches.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-400">
              No branches found.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {branches.map((branch) => {
                const isSelected = selectedBranch === branch;

                return (
                  <button
                    key={branch}
                    type="button"
                    onClick={() => {
                      setSelectedBranch(branch);
                      setSelectedCurrentYear("");
                      setSearch("");
                    }}
                    className={`group rounded-2xl border p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${
                      isSelected
                        ? "border-cyan-400 bg-cyan-400/10 shadow-lg shadow-cyan-950/30"
                        : "border-white/10 bg-slate-950 hover:border-cyan-400/50"
                    }`}
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div
                        className={`rounded-xl p-3 ${
                          isSelected
                            ? "bg-cyan-400 text-slate-950"
                            : "bg-white/10 text-cyan-300"
                        }`}
                      >
                        <GraduationCap size={25} />
                      </div>

                      {isSelected && (
                        <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-xs font-bold text-cyan-300">
                          <CheckCircle size={13} className="mr-1 inline" />
                          Selected
                        </span>
                      )}
                    </div>

                    <h3
                      className={`text-base font-extrabold ${
                        isSelected ? "text-cyan-300" : "text-white"
                      }`}
                    >
                      {branch}
                    </h3>

                    <p className="mt-2 text-xs text-slate-400">
                      Click to view academic years
                    </p>
                  </button>
                );
              })}
            </div>
          )}

          {/* YEAR SELECTION */}
          {selectedBranch && (
            <div className="mt-7 border-t border-white/10 pt-6">

              <div className="mb-5">
                <h3 className="text-lg font-extrabold text-white">
                  {selectedBranch}
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  Select academic year to view students
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {YEAR_OPTIONS.map((year) => {
                  const isSelected =
                    selectedCurrentYear === year.name;

                  const count = getYearCount(year.name);

                  return (
                    <button
                      key={year.name}
                      type="button"
                      onClick={() => {
                        setSelectedCurrentYear(year.name);
                        setSearch("");
                      }}
                      className={`flex items-center gap-4 rounded-2xl border p-5 text-left transition-all hover:-translate-y-1 ${
                        isSelected
                          ? "border-cyan-400 bg-cyan-400/10 shadow-lg shadow-cyan-950/30"
                          : "border-white/10 bg-slate-950 hover:border-cyan-400/50"
                      }`}
                    >
                      <div
                        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-xl font-extrabold ${
                          isSelected
                            ? "bg-cyan-400 text-slate-950"
                            : "bg-white/10 text-cyan-300"
                        }`}
                      >
                        {year.number}
                      </div>

                      <div className="flex-1">
                        <h4
                          className={`font-extrabold ${
                            isSelected ? "text-cyan-300" : "text-white"
                          }`}
                        >
                          {year.name}
                        </h4>

                        <p className="mt-1 text-xs text-slate-400">
                          {count} Students
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* STUDENT TABLE - SHOW ONLY AFTER BRANCH AND YEAR SELECTION */}
        {selectedBranch && selectedCurrentYear && (
          <section className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900">

            {/* TABLE HEADER */}
            <div className="flex flex-col gap-3 border-b border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-bold text-white">
                  Student Details Register
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  {selectedBranch} | {selectedCurrentYear} | {selectedAdmissionYear}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <div className="relative">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search student..."
                    className="w-full rounded-xl border border-white/10 bg-slate-950 py-2.5 pl-9 pr-3 text-sm text-white outline-none focus:border-cyan-400 sm:w-64"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="rounded-xl border border-white/10 px-3 py-2 text-sm text-slate-300 hover:bg-white/10"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            <div className="border-b border-white/10 px-4 py-3 text-sm text-slate-400">
              Showing{" "}
              <span className="font-bold text-cyan-300">
                {filteredStudents.length}
              </span>{" "}
              students
            </div>

            {loading ? (
              <div className="flex min-h-52 flex-col items-center justify-center gap-3 text-slate-400">
                <RefreshCw
                  size={28}
                  className="animate-spin text-cyan-400"
                />
                Loading student records...
              </div>
            ) : filteredStudents.length === 0 ? (
              <div className="flex min-h-52 flex-col items-center justify-center gap-3 px-4 text-center">
                <Users size={35} className="text-slate-600" />

                <p className="font-semibold text-slate-300">
                  No student records found
                </p>

                <p className="text-sm text-slate-500">
                  No students available for this branch and year.
                </p>
              </div>
            ) : (
              <div className="max-h-[650px] overflow-auto">
                <table className="w-full min-w-[1250px] border-collapse text-left text-sm">

                  <thead className="sticky top-0 z-10 bg-slate-800 text-xs uppercase tracking-wide text-cyan-300">
                    <tr>
                      <th className="px-4 py-4">Sr. No.</th>
                      <th className="px-4 py-4">Record No.</th>
                      <th className="px-4 py-4">Enrollment No.</th>
                      <th className="px-4 py-4">Name</th>
                      <th className="px-4 py-4">DOB</th>
                      <th className="px-4 py-4">Aadhaar No.</th>
                      <th className="px-4 py-4">Caste</th>
                      <th className="px-4 py-4">Subcaste</th>
                      <th className="px-4 py-4">Religion</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-white/5">
                    {filteredStudents.map((student, index) => (
                      <tr
                        key={student._id || student.enrollmentNo || index}
                        className="transition hover:bg-white/[0.04]"
                      >
                        <td className="px-4 py-4 font-semibold text-slate-400">
                          {index + 1}
                        </td>

                        <td className="px-4 py-4 text-slate-300">
                          {display(student.recordNo)}
                        </td>

                        <td className="px-4 py-4 font-semibold text-cyan-300">
                          {display(student.enrollmentNo)}
                        </td>

                        <td className="px-4 py-4 font-semibold text-white">
                          {display(student.fullName)}
                        </td>

                        <td className="px-4 py-4 text-slate-300">
                          {formatDate(student.dateOfBirth)}
                        </td>

                        <td className="px-4 py-4 text-slate-300">
                          {display(student.aadhaarNo)}
                        </td>

                        <td className="px-4 py-4 text-slate-300">
                          {display(student.raceAndCaste)}
                        </td>

                        <td className="px-4 py-4 text-slate-300">
                          {display(student.subCaste)}
                        </td>

                        <td className="px-4 py-4 text-slate-300">
                          {display(student.religion)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* CLEAR FILTERS */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            Student year is calculated from admission academic year.
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <X size={16} />
            Reset Selection
          </button>
        </div>

      </main>
    </div>
  );
}

// SUMMARY CARD
function SummaryCard({ title, count, icon }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-400">
          {title}
        </p>

        <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-300">
          {icon}
        </div>
      </div>

      <p className="mt-3 text-3xl font-extrabold tabular-nums">
        {count}
      </p>
    </div>
  );
}
