
import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import {
  Search,
  RefreshCw,
  FileText,
  UserRound,
  Hash,
  CalendarDays,
  Clock,
  ArrowLeft,
  History,
  X,
} from "lucide-react";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

function formatDate(date) {
  if (!date) return "-";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatTime(date) {
  if (!date) return "-";

  return new Date(date).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
}

export default function BonafideHistory() {
  const [history, setHistory] = useState([]);
  const [searchEnrollment, setSearchEnrollment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const fetchHistory = useCallback(async (enrollmentNo = "") => {
    try {
      setLoading(true);
      setError("");

      const query = enrollmentNo.trim()
        ? `?enrollmentNo=${encodeURIComponent(enrollmentNo.trim())}`
        : "";

      const response = await fetch(
        `${API_BASE_URL}/api/students/bonafide-history${query}`
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to fetch Bonafide history."
        );
      }

      setHistory(result.data || []);
    } catch (err) {
      setError(err.message || "Unable to connect to server.");
      setHistory([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearched(true);
    fetchHistory(searchEnrollment);
  };

  const handleReset = () => {
    setSearchEnrollment("");
    setSearched(false);
    fetchHistory();
  };

  const getGenerationCount = (enrollmentNo) => {
    return history.filter(
      (item) => item.enrollmentNo === enrollmentNo
    ).length;
  };

  const uniqueStudents = new Set(
    history.map((item) => item.enrollmentNo)
  ).size;

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <main className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-blue-700">
              <History size={18} />
              <span className="font-semibold">
                Certificate Management / Bonafide History
              </span>
            </div>

            <h1 className="text-2xl font-extrabold text-slate-800 sm:text-3xl">
              Bonafide Certificate History
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              View and manage all generated Bonafide Certificate records.
            </p>
          </div>

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>
        </div>

        {/* Statistics */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Bonafide Generated
                </p>
                <h2 className="mt-2 text-3xl font-extrabold text-slate-800">
                  {history.length}
                </h2>
              </div>
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <FileText size={25} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Students
                </p>
                <h2 className="mt-2 text-3xl font-extrabold text-slate-800">
                  {uniqueStudents}
                </h2>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                <UserRound size={25} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Search Results
                </p>
                <h2 className="mt-2 text-3xl font-extrabold text-slate-800">
                  {history.length}
                </h2>
              </div>
              <div className="rounded-xl bg-purple-50 p-3 text-purple-700">
                <History size={25} />
              </div>
            </div>
          </div>

        </div>

        {/* Search */}
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <form
            onSubmit={handleSearch}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={searchEnrollment}
                onChange={(e) => setSearchEnrollment(e.target.value)}
                placeholder="Search by Enrollment Number..."
                className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:opacity-60"
            >
              <Search size={17} />
              Search
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <X size={17} />
              Clear
            </button>

            <button
              type="button"
              onClick={() => fetchHistory(searched ? searchEnrollment : "")}
              disabled={loading}
              title="Refresh history"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-700 transition hover:bg-slate-50"
            >
              <RefreshCw
                size={18}
                className={loading ? "animate-spin" : ""}
              />
            </button>
          </form>

          {searched && (
            <p className="mt-3 text-sm text-slate-500">
              Showing history for enrollment number:{" "}
              <strong className="text-slate-800">
                {searchEnrollment || "All"}
              </strong>
            </p>
          )}
        </div>

        {/* History Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Generated Bonafide Records
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Latest generated certificates appear first.
              </p>
            </div>

            <span className="w-fit rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
              {history.length} Records
            </span>
          </div>

          {error && (
            <div className="m-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {loading ? (
            <div className="flex flex-col items-center justify-center py-16">
              <RefreshCw size={30} className="animate-spin text-blue-700" />
              <p className="mt-3 text-sm font-medium text-slate-500">
                Loading Bonafide history...
              </p>
            </div>
          ) : history.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
              <div className="rounded-full bg-slate-100 p-5 text-slate-400">
                <FileText size={35} />
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-700">
                No Bonafide History Found
              </h3>

              <p className="mt-1 max-w-md text-sm text-slate-500">
                {searched
                  ? "No Bonafide history found for this enrollment number."
                  : "Generated Bonafide Certificate records will appear here."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Sr. No.</th>
                    <th className="px-5 py-4">Student Details</th>
                    <th className="px-5 py-4">Bonafide Serial Number</th>
                    <th className="px-5 py-4">Generated Date</th>
                    <th className="px-5 py-4">Generated Time</th>
                    <th className="px-5 py-4">Total Generated</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {history.map((item, index) => (
                    <tr
                      key={item._id || `${item.enrollmentNo}-${index}`}
                      className="transition hover:bg-blue-50/40"
                    >
                      <td className="px-5 py-4 text-sm font-semibold text-slate-500">
                        {index + 1}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                            <UserRound size={19} />
                          </div>

                          <div>
                            <p className="font-bold text-slate-800">
                              {item.fullName || "-"}
                            </p>
                            <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                              <Hash size={12} />
                              {item.enrollmentNo}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-md bg-blue-50 px-3 py-1.5 text-sm font-bold text-blue-700">
                          {item.serialNo || "-"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-sm text-slate-700">
                          <CalendarDays size={16} className="text-slate-400" />
                          {formatDate(item.generatedAt)}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-sm text-slate-700">
                          <Clock size={16} className="text-slate-400" />
                          {formatTime(item.generatedAt)}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-bold text-emerald-700">
                          {getGenerationCount(item.enrollmentNo)} Times
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <p className="mt-4 text-center text-xs text-slate-400">
          Government Polytechnic, Ambad | Bonafide Certificate Management
        </p>

      </main>
    </div>
  );
}
