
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

// Get Aadhaar Number from student database
function getAadhaarNumber(student) {
  return (
    student?.aadhaarNumber ||
    student?.aadharNumber ||
    student?.aadhaarNo ||
    student?.aadharNo ||
    ""
  );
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
    setSerialNo(null);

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

      setStudent({
        ...data,
        aadhaarNumber: getAadhaarNumber(data),
      });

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

  // Generate Bonafide Certificate
  async function generateCertificate() {
    if (!student) return;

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
            enrollmentNo: student.enrollmentNo,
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
                    ["Enrollment Number", student.enrollmentNo],
                    ["Roll Number", student.rollNumber],
                    ["Aadhaar Number", student.aadhaarNumber],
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
                  disabled={generated}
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
    </div>
  );
}
