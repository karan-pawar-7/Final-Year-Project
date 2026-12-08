
// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import BonafideCertificate from "../components/BonafideCertificate";

// const API_BASE_URL = (
//   import.meta.env.VITE_API_URL || "http://localhost:5000"
// ).replace(/\/$/, "");

// const API_URL = `${API_BASE_URL}/api/students`;

// function formatDate(value) {
//   if (!value) return "";

//   // Handle dates stored as YYYY-MM-DD without timezone shifts.
//   const text = String(value);

//   if (/^\d{4}-\d{2}-\d{2}$/.test(text)) {
//     const [year, month, day] = text.split("-");
//     return `${day}/${month}/${year}`;
//   }

//   const date = new Date(value);

//   if (Number.isNaN(date.getTime())) {
//     return text;
//   }

//   return [
//     String(date.getDate()).padStart(2, "0"),
//     String(date.getMonth() + 1).padStart(2, "0"),
//     date.getFullYear(),
//   ].join("/");
// }

// export default function GenerateBonafide() {
//   const [enrollmentNo, setEnrollmentNo] = useState("");
//   const [student, setStudent] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [message, setMessage] = useState("");
//   const [generated, setGenerated] = useState(false);

//   async function searchStudent(event) {
//     event.preventDefault();

//     const number = enrollmentNo.trim();

//     if (!number) {
//       setError("Please enter an enrollment number.");
//       setMessage("");
//       return;
//     }

//     setLoading(true);
//     setStudent(null);
//     setGenerated(false);
//     setError("");
//     setMessage("");

//     try {
//       const response = await fetch(
//         `${API_URL}/${encodeURIComponent(number)}`
//       );

//       const result = await response.json().catch(() => ({}));

//       if (!response.ok) {
//         throw new Error(
//           result.message || `Request failed (${response.status}).`
//         );
//       }

//       const data = result.data || result.student || result;

//       if (!data || !data.enrollmentNo) {
//         throw new Error("Student information was not returned by the server.");
//       }

//       setStudent(data);
//       setMessage("Student information fetched successfully.");
//     } catch (err) {
//       setError(
//         err.message === "Failed to fetch"
//           ? "Backend connection failed. Check the backend server and API URL."
//           : err.message || "Unable to fetch student information."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }

//   const certificate = student
//     ? {
//         serialNo: "",
//         academicYear: student.academicYear || "",
//         issueDate: formatDate(new Date()),
//         candidateName: student.fullName || "",
//         rollNo: student.rollNumber || "",
//         term: "",
//         courseAdmitted: [
//           student.course,
//           student.branch,
//           student.academicYear,
//         ]
//           .filter(Boolean)
//           .join(" - "),
//         courseDurationYears: "",
//         dateOfBirth: formatDate(student.dateOfBirth),
//         registrationNo: student.registrationNumber || "",
//       }
//     : null;

//   function generateCertificate() {
//     if (!student) return;

//     setGenerated(true);
//     setMessage("Certificate is ready.");
//     setError("");

//     window.setTimeout(() => {
//       document
//         .getElementById("bonafide-certificate-print")
//         ?.scrollIntoView({
//           behavior: "smooth",
//           block: "start",
//         });
//     }, 100);
//   }

//   function printCertificate() {
//     window.print();
//   }

//   return (
//     <>
//       <div className="bonafide-page">
//         <div className="print:hidden">
//           <Navbar />
//         </div>

//         <main className="min-h-screen bg-slate-100 px-4 py-8 print:bg-white print:p-0">
//           <div className="mx-auto max-w-5xl print:hidden">
//             <Link
//               to="/"
//               className="mb-5 inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
//             >
//               ← Back to Home
//             </Link>

//             <section className="mb-6 rounded-2xl bg-slate-900 p-6 text-white shadow-lg">
//               <h1 className="text-2xl font-bold sm:text-3xl">
//                 Bonafide Certificate Generator
//               </h1>
//               <p className="mt-2 text-sm text-slate-300">
//                 Search student details and generate a certificate.
//               </p>
//             </section>

//             <form
//               onSubmit={searchStudent}
//               className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
//             >
//               <label
//                 htmlFor="bonafideEnrollmentNo"
//                 className="mb-2 block text-sm font-semibold text-slate-700"
//               >
//                 Enrollment Number
//               </label>

//               <div className="flex flex-col gap-3 sm:flex-row">
//                 <input
//                   id="bonafideEnrollmentNo"
//                   type="text"
//                   value={enrollmentNo}
//                   onChange={(event) =>
//                     setEnrollmentNo(event.target.value)
//                   }
//                   placeholder="Enter enrollment number"
//                   className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
//                   required
//                 />

//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
//                 >
//                   {loading ? "Searching..." : "Search Student"}
//                 </button>
//               </div>

//               {error && (
//                 <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
//                   {error}
//                 </p>
//               )}

//               {message && !error && (
//                 <p role="status" className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
//                   {message}
//                 </p>
//               )}

//               {student && (
//                 <section className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
//                   <h2 className="font-bold text-slate-900">
//                     Student Information
//                   </h2>

//                   <div className="mt-3 grid gap-3 sm:grid-cols-2">
//                     {[
//                       ["Name", student.fullName],
//                       ["Enrollment Number", student.enrollmentNo],
//                       ["Roll Number", student.rollNumber],
//                       ["Course", student.course],
//                       ["Branch", student.branch],
//                       ["Academic Year", student.academicYear],
//                       ["Registration Number", student.registrationNumber],
//                       ["Date of Birth", formatDate(student.dateOfBirth)],
//                     ].map(([label, value]) => (
//                       <p key={label} className="break-words text-sm text-slate-600">
//                         <span className="font-semibold text-slate-800">
//                           {label}:{" "}
//                         </span>
//                         {value || "—"}
//                       </p>
//                     ))}
//                   </div>

//                   <button
//                     type="button"
//                     onClick={generateCertificate}
//                     className="mt-5 rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white hover:bg-emerald-800"
//                   >
//                     Generate Bonafide Certificate
//                   </button>
//                 </section>
//               )}
//             </form>
//           </div>

//           {generated && certificate && (
//             <section className="mx-auto mt-8 max-w-5xl print:m-0 print:mt-0 print:max-w-none">
//               <div className="mb-4 flex flex-wrap justify-end gap-3 print:hidden">
//                 <button
//                   type="button"
//                   onClick={printCertificate}
//                   className="rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-800"
//                 >
//                   Print / Save as PDF
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => setGenerated(false)}
//                   className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
//                 >
//                   Back
//                 </button>
//               </div>

//               <BonafideCertificate certificate={certificate} />
//             </section>
//           )}
//         </main>
//       </div>

//       <style>{`
//         @media print {
//           @page {
//             size: A4 portrait;
//             margin: 8mm;
//           }

//           body {
//             background: #fff !important;
//             -webkit-print-color-adjust: exact;
//             print-color-adjust: exact;
//           }

//           body * {
//             visibility: hidden !important;
//           }

//           #bonafide-certificate-print,
//           #bonafide-certificate-print * {
//             visibility: visible !important;
//           }

//           #bonafide-certificate-print {
//             position: absolute !important;
//             left: 0 !important;
//             top: 0 !important;
//             width: 100% !important;
//             max-width: none !important;
//             min-height: 0 !important;
//             margin: 0 !important;
//             box-shadow: none !important;
//             break-inside: avoid;
//           }
//         }
//       `}</style>
//     </>
//   );
// }


/*
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import BonafideCertificate from "../components/BonafideCertificate";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const API_URL = `${API_BASE_URL}/api/students`;

function formatDate(value) {
  if (!value) return "";

  // Handle dates stored as YYYY-MM-DD without timezone shifts.
  const text = String(value);

  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) {
    const [year, month, day] = text.split("-");
    return `${day}/${month}/${year}`;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return text;
  }

  return [
    String(date.getDate()).padStart(2, "0"),
    String(date.getMonth() + 1).padStart(2, "0"),
    date.getFullYear(),
  ].join("/");
}

export default function GenerateBonafide() {
  const [enrollmentNo, setEnrollmentNo] = useState("");
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [generated, setGenerated] = useState(false);
  const [serialNo, setSerialNo] = useState(null);

  async function searchStudent(event) {
    event.preventDefault();

    const number = enrollmentNo.trim();

    if (!number) {
      setError("Please enter an enrollment number.");
      setMessage("");
      return;
    }

    setLoading(true);
    setStudent(null);
    setGenerated(false);
    setError("");
    setMessage("");

    try {
      const response = await fetch(
        `${API_URL}/${encodeURIComponent(number)}`
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || `Request failed (${response.status}).`
        );
      }

      const data = result.data || result.student || result;

      if (!data || !data.enrollmentNo) {
        throw new Error("Student information was not returned by the server.");
      }

      setStudent(data);
      setMessage("Student information fetched successfully.");
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Backend connection failed. Check the backend server and API URL."
          : err.message || "Unable to fetch student information."
      );
    } finally {
      setLoading(false);
    }
  }

  function generateCertificate() {
    if (!student) return;

    setGenerated(true);
    setMessage("Certificate is ready.");
    setError("");

    window.setTimeout(() => {
      document
        .getElementById("bonafide-certificate-section")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 100);
  }

  function printCertificate() {
    window.print();
  }

  return (
    <div className="bonafide-page">
      <Navbar />

      <main className="min-h-screen bg-slate-100 px-4 py-8">
        <div className="mx-auto max-w-5xl">
          <Link
            to="/"
            className="mb-5 inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            ← Back to Home
          </Link>

          <section className="mb-6 rounded-2xl bg-slate-900 p-6 text-white shadow-lg">
            <h1 className="text-2xl font-bold sm:text-3xl">
              Bonafide Certificate Generator
            </h1>
            <p className="mt-2 text-sm text-slate-300">
              Search student details and generate a certificate.
            </p>
          </section>

          <form
            onSubmit={searchStudent}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <label
              htmlFor="bonafideEnrollmentNo"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Enrollment Number
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="bonafideEnrollmentNo"
                type="text"
                value={enrollmentNo}
                onChange={(event) => setEnrollmentNo(event.target.value)}
                placeholder="Enter enrollment number"
                className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                required
              />

              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
              >
                {loading ? "Searching..." : "Search Student"}
              </button>
            </div>

            {error && (
              <p
                role="alert"
                className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            {message && !error && (
              <p
                role="status"
                className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700"
              >
                {message}
              </p>
            )}

            {student && (
              <section className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h2 className="font-bold text-slate-900">
                  Student Information
                </h2>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {[
                    ["Name", student.fullName],
                    ["Enrollment Number", student.enrollmentNo],
                    ["Roll Number", student.rollNumber],
                    ["Course", student.course],
                    ["Branch", student.branch],
                    ["Academic Year", student.academicYear],
                    ["Registration Number", student.registrationNumber],
                    ["Date of Birth", formatDate(student.dateOfBirth)],
                  ].map(([label, value]) => (
                    <p
                      key={label}
                      className="break-words text-sm text-slate-600"
                    >
                      <span className="font-semibold text-slate-800">
                        {label}:{" "}
                      </span>
                      {value || "—"}
                    </p>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={generateCertificate}
                  className="mt-5 rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white hover:bg-emerald-800"
                >
                  Generate Bonafide Certificate
                </button>
              </section>
            )}
          </form>
        </div>

        {generated && student && (
          <section
            id="bonafide-certificate-section"
            className="mx-auto mt-8 max-w-5xl"
          >
            <div className="mb-4 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={printCertificate}
                className="rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-800"
              >
                Print / Save as PDF
              </button>

              <button
                type="button"
                onClick={() => setGenerated(false)}
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                Back
              </button>
            </div>

            <BonafideCertificate
              data={student}
              certificate={{
                serialNo: student.bonafideNo || "",
                issueDate: new Date(),
              }}
              showPrintButton={false}
            />
          </section>
        )}
      </main>
    </div>
  );
}
*/




// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import BonafideCertificate from "../components/BonafideCertificate";

// const API_BASE_URL = (
//   import.meta.env.VITE_API_URL || "http://localhost:5000"
// ).replace(/\/$/, "");

// const API_URL = `${API_BASE_URL}/api/students`;

// function formatDate(value) {
//   if (!value) return "";

//   // Handle dates stored as YYYY-MM-DD without timezone shifts.
//   const text = String(value);

//   if (/^\d{4}-\d{2}-\d{2}$/.test(text)) {
//     const [year, month, day] = text.split("-");
//     return `${day}/${month}/${year}`;
//   }

//   const date = new Date(value);

//   if (Number.isNaN(date.getTime())) {
//     return text;
//   }

//   return [
//     String(date.getDate()).padStart(2, "0"),
//     String(date.getMonth() + 1).padStart(2, "0"),
//     date.getFullYear(),
//   ].join("/");
// }

// export default function GenerateBonafide() {
//   const [enrollmentNo, setEnrollmentNo] = useState("");
//   const [student, setStudent] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [message, setMessage] = useState("");
//   const [generated, setGenerated] = useState(false);
//   const [serialNo, setSerialNo] = useState(null);

//   async function searchStudent(event) {
//     event.preventDefault();

//     const number = enrollmentNo.trim();

//     if (!number) {
//       setError("Please enter an enrollment number.");
//       setMessage("");
//       return;
//     }

//     setLoading(true);
//     setStudent(null);
//     setGenerated(false);
//     setError("");
//     setMessage("");
//     setSerialNo(null);

//     try {
//       const response = await fetch(
//         `${API_URL}/${encodeURIComponent(number)}`
//       );

//       const result = await response.json().catch(() => ({}));

//       if (!response.ok) {
//         throw new Error(
//           result.message || `Request failed (${response.status}).`
//         );
//       }

//       const data = result.data || result.student || result;

//       if (!data || !data.enrollmentNo) {
//         throw new Error("Student information was not returned by the server.");
//       }

//       setStudent(data);
//       setMessage("Student information fetched successfully.");
//     } catch (err) {
//       setError(
//         err.message === "Failed to fetch"
//           ? "Backend connection failed. Check the backend server and API URL."
//           : err.message || "Unable to fetch student information."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }

//   // Generate Bonafide Certificate with automatic serial number
//   async function generateCertificate() {
//     if (!student) return;

//     try {
//       setError("");
//       setMessage("Generating Bonafide Certificate...");

//       const response = await fetch(
//         `${API_URL}/bonafide/serial-number`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             enrollmentNo: student.enrollmentNo,
//           }),
//         }
//       );

//       const result = await response.json().catch(() => ({}));

//       if (!response.ok || !result.success) {
//         throw new Error(
//           result.message || "Unable to generate Bonafide serial number."
//         );
//       }

//       setSerialNo(result.serialNo);
//       setGenerated(true);
//       setMessage("Certificate is ready.");

//       window.setTimeout(() => {
//         document
//           .getElementById("bonafide-certificate-section")
//           ?.scrollIntoView({
//             behavior: "smooth",
//             block: "start",
//           });
//       }, 100);
//     } catch (err) {
//       setError(
//         err.message === "Failed to fetch"
//           ? "Backend connection failed. Check the backend server and API URL."
//           : err.message || "Unable to generate certificate."
//       );
//       setMessage("");
//     }
//   }

//   function printCertificate() {
//     window.print();
//   }

//   return (
//     <div className="bonafide-page">
//       <Navbar />

//       <main className="min-h-screen bg-slate-100 px-4 py-8">
//         <div className="mx-auto max-w-5xl">
//           <Link
//             to="/"
//             className="mb-5 inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
//           >
//             ← Back to Home
//           </Link>

//           <section className="mb-6 rounded-2xl bg-slate-900 p-6 text-white shadow-lg">
//             <h1 className="text-2xl font-bold sm:text-3xl">
//               Bonafide Certificate Generator
//             </h1>
//             <p className="mt-2 text-sm text-slate-300">
//               Search student details and generate a certificate.
//             </p>
//           </section>

//           <form
//             onSubmit={searchStudent}
//             className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
//           >
//             <label
//               htmlFor="bonafideEnrollmentNo"
//               className="mb-2 block text-sm font-semibold text-slate-700"
//             >
//               Enrollment Number
//             </label>

//             <div className="flex flex-col gap-3 sm:flex-row">
//               <input
//                 id="bonafideEnrollmentNo"
//                 type="text"
//                 value={enrollmentNo}
//                 onChange={(event) => setEnrollmentNo(event.target.value)}
//                 placeholder="Enter enrollment number"
//                 className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
//                 required
//               />

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
//               >
//                 {loading ? "Searching..." : "Search Student"}
//               </button>
//             </div>

//             {error && (
//               <p
//                 role="alert"
//                 className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
//               >
//                 {error}
//               </p>
//             )}

//             {message && !error && (
//               <p
//                 role="status"
//                 className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700"
//               >
//                 {message}
//               </p>
//             )}

//             {student && (
//               <section className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
//                 <h2 className="font-bold text-slate-900">
//                   Student Information
//                 </h2>

//                 <div className="mt-3 grid gap-3 sm:grid-cols-2">
//                   {[
//                     ["Name", student.fullName],
//                     ["Enrollment Number", student.enrollmentNo],
//                     ["Roll Number", student.rollNumber],
//                     ["Course", student.course],
//                     ["Branch", student.branch],
//                     ["Academic Year", student.academicYear],
//                     ["Registration Number", student.registrationNumber],
//                     ["Date of Birth", formatDate(student.dateOfBirth)],
//                   ].map(([label, value]) => (
//                     <p
//                       key={label}
//                       className="break-words text-sm text-slate-600"
//                     >
//                       <span className="font-semibold text-slate-800">
//                         {label}:{" "}
//                       </span>
//                       {value || "—"}
//                     </p>
//                   ))}
//                 </div>

//                 <button
//                   type="button"
//                   onClick={generateCertificate}
//                   disabled={generated}
//                   className="mt-5 rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"
//                 >
//                   Generate Bonafide Certificate
//                 </button>
//               </section>
//             )}
//           </form>
//         </div>

//         {generated && student && (
//           <section
//             id="bonafide-certificate-section"
//             className="mx-auto mt-8 max-w-5xl"
//           >
//             <div className="mb-4 flex flex-wrap justify-end gap-3">
//               <button
//                 type="button"
//                 onClick={printCertificate}
//                 className="rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-800"
//               >
//                 Print / Save as PDF
//               </button>

//               <button
//                 type="button"
//                 onClick={() => setGenerated(false)}
//                 className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
//               >
//                 Back
//               </button>
//             </div>

//             <BonafideCertificate
//               data={student}
//               certificate={{
//                 serialNo: serialNo !== null ? String(serialNo) : "",
//                 issueDate: new Date(),
//               }}
//               showPrintButton={false}
//             />
//           </section>
//         )}
//       </main>
//     </div>
//   );
// }





import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import BonafideCertificate from "../components/BonafideCertificate";
import {
  X,
  CheckCircle,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const API_URL = `${API_BASE_URL}/api/students`;

function formatDate(value) {
  if (!value) return "";

  const text = String(value);

  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) {
    const [year, month, day] = text.split("-");
    return `${day}/${month}/${year}`;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return text;
  }

  return [
    String(date.getDate()).padStart(2, "0"),
    String(date.getMonth() + 1).padStart(2, "0"),
    date.getFullYear(),
  ].join("/");
}

// Aadhaar aliases support
function getAadhaarNumber(student) {
  return (
    student?.aadhaarNumber ||
    student?.aadharNumber ||
    student?.aadhaarNo ||
    student?.aadharNo ||
    ""
  );
}

// Bonafide required fields
const bonafideFields = [
  { label: "Student Name", key: "fullName", type: "text" },
  { label: "Mother Name", key: "motherName", type: "text" },
  { label: "Roll Number", key: "rollNumber", type: "text" },
  { label: "Aadhaar Number", key: "aadhaarNo", type: "aadhaar" },
  { label: "Course", key: "course", type: "text" },
  { label: "Branch", key: "branch", type: "text" },
  { label: "Academic Year", key: "academicYear", type: "text" },
  {
    label: "Registration Number",
    key: "registrationNumber",
    type: "text",
  },
  { label: "Date of Birth", key: "dateOfBirth", type: "date" },
  { label: "Place of Birth", key: "placeOfBirth", type: "text" },
  { label: "Nationality", key: "nationality", type: "text" },
  { label: "Category", key: "category", type: "text" },
  { label: "Caste", key: "raceAndCaste", type: "text" },
  { label: "Sub Caste", key: "subCaste", type: "text" },
  { label: "Religion", key: "religion", type: "text" },
  { label: "Address", key: "address", type: "text" },
  { label: "Mobile Number", key: "mobileNo", type: "text" },
];

const inputClass =
  "w-full rounded-xl border border-white/15 bg-[#142b49] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20";

function getMissingFields(student) {
  return bonafideFields.filter((field) => {
    let value = student?.[field.key];

    if (field.key === "aadhaarNo") {
      value = getAadhaarNumber(student);
    }

    return (
      value === undefined ||
      value === null ||
      String(value).trim() === ""
    );
  });
}

export default function GenerateBonafide() {
  const [enrollmentNo, setEnrollmentNo] = useState("");
  const [student, setStudent] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [generated, setGenerated] = useState(false);
  const [serialNo, setSerialNo] = useState(null);

  // Missing details popup states
  const [showMissingBonafideForm, setShowMissingBonafideForm] =
    useState(false);

  const [missingBonafideFields, setMissingBonafideFields] =
    useState([]);

  const [bonafideFormData, setBonafideFormData] = useState({});

  const [isSavingBonafideDetails, setIsSavingBonafideDetails] =
    useState(false);

  const [inputError, setInputError] = useState("");

  const display = (value) => {
    return value && String(value).trim() ? value : "-";
  };

  // Prepare missing field form
  function prepareMissingDetails(studentData) {
    const missing = getMissingFields(studentData);

    setMissingBonafideFields(missing);

    const initialData = {};

    missing.forEach((field) => {
      initialData[field.key] =
        field.key === "aadhaarNo"
          ? getAadhaarNumber(studentData)
          : studentData[field.key] || "";
    });

    setBonafideFormData(initialData);

    return missing;
  }

  // Search Student
  async function searchStudent(event) {
    event.preventDefault();

    const number = enrollmentNo.trim();

    if (!number) {
      setError("Please enter an enrollment number.");
      setMessage("");
      return;
    }

    setLoading(true);
    setStudent(null);
    setGenerated(false);
    setError("");
    setMessage("");
    setSerialNo(null);

    setShowMissingBonafideForm(false);
    setInputError("");

    try {
      const response = await fetch(
        `${API_URL}/${encodeURIComponent(number)}`
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || `Request failed (${response.status}).`
        );
      }

      const data = result.data || result.student || result;

      if (!data || !data.enrollmentNo) {
        throw new Error(
          "Student information was not returned by the server."
        );
      }

      const studentData = {
        ...data,
        aadhaarNo: getAadhaarNumber(data),
        aadhaarNumber: getAadhaarNumber(data),
      };

      setStudent(studentData);

      const missing = prepareMissingDetails(studentData);

      if (missing.length > 0) {
        setShowMissingBonafideForm(true);
        setMessage(
          `${missing.length} required field(s) are missing. Please complete the student details.`
        );
      } else {
        setMessage("Student information fetched successfully.");
      }
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Backend connection failed. Check the backend server and API URL."
          : err.message || "Unable to fetch student information."
      );
    } finally {
      setLoading(false);
    }
  }

  // Generate Bonafide Certificate
  async function generateCertificate(studentData = student) {
    if (!studentData) return;

    const missing = getMissingFields(studentData);

    // Do not generate if required fields are missing
    if (missing.length > 0) {
      prepareMissingDetails(studentData);
      setShowMissingBonafideForm(true);
      setGenerated(false);
      setError("");
      setMessage("Please complete all required student details first.");
      return;
    }

    try {
      setError("");
      setMessage("Generating Bonafide Certificate...");

      const response = await fetch(
        `${API_URL}/bonafide/serial-number`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            enrollmentNo: studentData.enrollmentNo,
          }),
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to generate Bonafide serial number."
        );
      }

      setSerialNo(result.serialNo);
      setGenerated(true);
      setMessage("Certificate is ready.");

      window.setTimeout(() => {
        document
          .getElementById("bonafide-certificate-section")
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
      }, 100);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Backend connection failed. Check the backend server and API URL."
          : err.message || "Unable to generate certificate."
      );

      setMessage("");
    }
  }

  // Save Missing Student Details
  async function handleSaveMissingBonafideDetails() {
    if (!student) return;

    setInputError("");

    // Validate all missing fields
    for (const field of missingBonafideFields) {
      const value = bonafideFormData[field.key];

      if (!value || !String(value).trim()) {
        setInputError(`Please enter ${field.label}.`);
        return;
      }

      if (
        field.key === "aadhaarNo" &&
        !/^[0-9]{12}$/.test(String(value).trim())
      ) {
        setInputError("Aadhaar Number must contain exactly 12 digits.");
        return;
      }
    }

    try {
      setIsSavingBonafideDetails(true);
      setError("");
      setMessage("Saving student details...");

      const updateData = {};

      missingBonafideFields.forEach((field) => {
        updateData[field.key] =
          String(bonafideFormData[field.key]).trim();
      });

      const response = await fetch(
        `${API_URL}/${encodeURIComponent(student.enrollmentNo)}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updateData),
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.success === false) {
        throw new Error(
          result.message || "Unable to save student details."
        );
      }

      const savedData =
        result.data || result.student || result.updatedStudent || {};

      const updatedStudent = {
        ...student,
        ...savedData,
        ...updateData,
        aadhaarNo:
          updateData.aadhaarNo ||
          getAadhaarNumber(savedData) ||
          getAadhaarNumber(student),
        aadhaarNumber:
          updateData.aadhaarNo ||
          getAadhaarNumber(savedData) ||
          getAadhaarNumber(student),
      };

      setStudent(updatedStudent);

      // Verify again after saving
      const remainingFields = getMissingFields(updatedStudent);

      if (remainingFields.length > 0) {
        prepareMissingDetails(updatedStudent);
        setMissingBonafideFields(remainingFields);
        setShowMissingBonafideForm(true);

        setMessage("");
        setError(
          "Some required details are still missing. Please complete them."
        );

        return;
      }

      setShowMissingBonafideForm(false);
      setMessage("Student details saved successfully.");

      // Generate certificate only after successful save
      await generateCertificate(updatedStudent);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Backend connection failed. Check the backend server and API URL."
          : err.message || "Unable to save student details."
      );

      setMessage("");
    } finally {
      setIsSavingBonafideDetails(false);
    }
  }

  function printCertificate() {
    window.print();
  }

  return (
    <div className="bonafide-page">
      <Navbar />

      <main className="min-h-screen bg-slate-100 px-4 py-8">
        <div className="mx-auto max-w-5xl">

          <Link
            to="/"
            className="mb-5 inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            ← Back to Home
          </Link>

          <section className="mb-6 rounded-2xl bg-slate-900 p-6 text-white shadow-lg">
            <h1 className="text-2xl font-bold sm:text-3xl">
              Bonafide Certificate Generator
            </h1>

            <p className="mt-2 text-sm text-slate-300">
              Search student details and generate a certificate.
            </p>
          </section>

          <form
            onSubmit={searchStudent}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <label
              htmlFor="bonafideEnrollmentNo"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Enrollment Number
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="bonafideEnrollmentNo"
                type="text"
                value={enrollmentNo}
                onChange={(event) =>
                  setEnrollmentNo(event.target.value)
                }
                placeholder="Enter enrollment number"
                className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                required
              />

              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
              >
                {loading ? "Searching..." : "Search Student"}
              </button>
            </div>

            {error && (
              <p
                role="alert"
                className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            {message && !error && (
              <p
                role="status"
                className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700"
              >
                {message}
              </p>
            )}

            {student && (
              <section className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h2 className="font-bold text-slate-900">
                  Student Information
                </h2>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {[
                    ["Name", student.fullName],
                    ["Mother Name", student.motherName],
                    ["Enrollment Number", student.enrollmentNo],
                    ["Roll Number", student.rollNumber],
                    ["Aadhaar Number", getAadhaarNumber(student)],
                    ["Course", student.course],
                    ["Branch", student.branch],
                    ["Academic Year", student.academicYear],
                    ["Registration Number", student.registrationNumber],
                    ["Date of Birth", formatDate(student.dateOfBirth)],
                    ["Place of Birth", student.placeOfBirth],
                    ["Nationality", student.nationality],
                    ["Category", student.category],
                    ["Caste", student.raceAndCaste],
                    ["Sub Caste", student.subCaste],
                    ["Religion", student.religion],
                    ["Address", student.address],
                    ["Mobile Number", student.mobileNo],
                  ].map(([label, value]) => (
                    <p
                      key={label}
                      className="break-words text-sm text-slate-600"
                    >
                      <span className="font-semibold text-slate-800">
                        {label}:{" "}
                      </span>
                      {value || "—"}
                    </p>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => generateCertificate(student)}
                  disabled={generated || showMissingBonafideForm}
                  className="mt-5 rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"
                >
                  Generate Bonafide Certificate
                </button>
              </section>
            )}
          </form>
        </div>

        {generated && student && (
          <section
            id="bonafide-certificate-section"
            className="mx-auto mt-8 max-w-5xl"
          >
            <div className="mb-4 flex flex-wrap justify-end gap-3">

              <button
                type="button"
                onClick={printCertificate}
                className="rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-800"
              >
                Print / Save as PDF
              </button>

              <button
                type="button"
                onClick={() => setGenerated(false)}
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                Back
              </button>

            </div>

            <BonafideCertificate
              data={student}
              certificate={{
                serialNo: serialNo !== null ? String(serialNo) : "",
                issueDate: new Date(),
              }}
              showPrintButton={false}
            />
          </section>
        )}
      </main>

      {/* MISSING BONAFIDE DETAILS POPUP */}
      {showMissingBonafideForm && student && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="missing-bonafide-title"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-cyan-400/30 bg-[#0c1b32] shadow-2xl">

            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#102744] p-5">
              <div>
                <h2
                  id="missing-bonafide-title"
                  className="text-xl font-extrabold text-white"
                >
                  Complete Missing Bonafide Details
                </h2>

                <p className="mt-1 text-sm text-slate-300">
                  Please fill in the missing student information before generating the certificate.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowMissingBonafideForm(false)}
                disabled={isSavingBonafideDetails}
                className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
                aria-label="Close missing details popup"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                handleSaveMissingBonafideDetails();
              }}
              className="space-y-5 p-5"
            >
              <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-3">
                <p className="text-sm text-cyan-100">
                  Enrollment Number: {student.enrollmentNo}
                </p>

                <p className="mt-1 text-sm text-cyan-100">
                  Student Name: {display(student.fullName)}
                </p>
              </div>

              <div className="flex items-start gap-2 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3">
                <AlertCircle
                  size={18}
                  className="mt-0.5 shrink-0 text-amber-300"
                />

                <p className="text-sm text-amber-100">
                  {missingBonafideFields.length} field(s) are missing. Complete these details to continue.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {missingBonafideFields.map((field) => (
                  <div key={field.key}>
                    <label
                      htmlFor={`bonafide-missing-${field.key}`}
                      className="mb-2 block text-sm font-semibold text-slate-200"
                    >
                      {field.label}
                      <span className="ml-1 text-red-400">*</span>
                    </label>

                    <input
                      id={`bonafide-missing-${field.key}`}
                      type={
                        field.type === "date"
                          ? "date"
                          : "text"
                      }
                      value={bonafideFormData[field.key] ?? ""}
                      onChange={(event) =>
                        setBonafideFormData((previous) => ({
                          ...previous,
                          [field.key]: event.target.value,
                        }))
                      }
                      required
                      maxLength={
                        field.key === "aadhaarNo" ? 12 : undefined
                      }
                      inputMode={
                        field.key === "aadhaarNo" ? "numeric" : undefined
                      }
                      pattern={
                        field.key === "aadhaarNo"
                          ? "[0-9]{12}"
                          : undefined
                      }
                      className={inputClass}
                      placeholder={
                        field.key === "aadhaarNo"
                          ? "Enter 12-digit Aadhaar Number"
                          : `Enter ${field.label}`
                      }
                    />
                  </div>
                ))}
              </div>

              {inputError && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-300"
                >
                  {inputError}
                </p>
              )}

              <div className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowMissingBonafideForm(false)}
                  disabled={isSavingBonafideDetails}
                  className="rounded-xl border border-white/20 px-5 py-3 text-sm font-bold text-slate-300 hover:bg-white/10 disabled:opacity-60"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSavingBonafideDetails}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white disabled:opacity-60"
                >
                  {isSavingBonafideDetails ? (
                    <LoaderCircle size={18} className="animate-spin" />
                  ) : (
                    <CheckCircle size={18} />
                  )}

                  {isSavingBonafideDetails
                    ? "Saving Details..."
                    : "Save & Continue"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
