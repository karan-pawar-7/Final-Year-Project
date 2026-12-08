// import React from 'react';

// export const BonafideCertificate = ({
//   certificate = {
//     serialNo: '601',
//     academicYear: '2025-26',
//     issueDate: '24/09/2026',
//     candidateName: 'KASHID ADITYA PANDURANG',
//     rollNo: '285',
//     term: 'Even',
//     courseAdmitted: 'M.E. [ Second year ]',
//     courseDurationYears: '3',
//     dateOfBirth: '14/05/2006',
//     registrationNo: 'ME/SY-ME/2025-26/02-14/2025-26',
//   },
//   handwrittenStyle = true,
// }) => {
//   // Blue ink style matching the official reference photo
//   const inkClass = handwrittenStyle
//     ? 'font-serif font-bold text-[#1442a6] text-[18px] tracking-normal inline-block'
//     : 'font-normal text-[#1442a6] text-[16px] inline-block';

//   return (
//     <div
//       id="bonafide-certificate-print"
//       className="w-full max-w-[820px] mx-auto bg-white text-black border-2 border-black p-5 shadow-2xl select-text relative print:m-0 print:p-5 print:w-full print:max-w-none print:shadow-none print:border-2"
//       style={{
//         minHeight: '620px',
//         backgroundColor: '#ffffff',
//         fontFamily: "'Tinos', 'Times New Roman', Times, serif",
//       }}
//     >
//       {/* Subtle Perforated Left Margin */}
//       <div className="absolute left-2.5 top-0 bottom-0 w-3 border-r border-dashed border-slate-300 pointer-events-none print:hidden" />

//       {/* Outer Border Box */}
//       <div
//         className="border border-black p-6 sm:p-7 bg-white relative z-10"
//         style={{ backgroundColor: '#ffffff' }}
//       >
//         {/* ========================================================
//             HEADER SECTION (Single B&W Logo on Left & Centered Text)
//             ======================================================== */}
//         <div className="flex items-center justify-between pb-3 border-b border-black">
//           {/* Left: Single DTE Maharashtra B&W Emblem */}
//           <div className="flex-shrink-0 flex items-center justify-center pl-1">
//             <img
//               src="/dte_emblem.png"
//               alt="DTE Maharashtra"
//               className="w-18 h-18 sm:w-20 sm:h-20 object-contain flex-shrink-0 grayscale contrast-125"
//               onError={(e) => {
//                 // Fallback text if image not found
//                 e.target.style.display = 'none';
//               }}
//             />
//           </div>

//           {/* Center Institution Info */}
//           <div className="flex-1 text-center px-3">
//             <h1 className="text-[22px] sm:text-[23.5px] font-bold uppercase tracking-tight text-black">
//               GOVERNMENT POLYTECHNIC, AMBAD
//             </h1>
//             <div className="text-[12px] text-black mt-0.5 leading-snug">
//               Mhada Colony, Pachod Road, Ambad, Dist. Jalna
//             </div>
//             <div className="text-[12px] text-black leading-snug">
//               E-mail: gpambad.dte@gmail.com
//             </div>
//           </div>

//           {/* Right Spacer for balanced symmetric centering */}
//           <div
//             className="w-18 sm:w-20 h-18 sm:h-20 hidden sm:block opacity-0 select-none pointer-events-none"
//             aria-hidden="true"
//           >
//             Spacer
//           </div>
//         </div>

//         {/* ========================================================
//             REFERENCE NUMBER & DATE
//             ======================================================== */}
//         <div className="flex justify-between items-baseline mt-4 mb-2 text-[14px]">
//           {/* Reference No & Red Stamped Serial */}
//           <div className="flex items-baseline gap-4">
//             <span className="text-black font-normal">
//               No.GPA/SS/Bon/Cert/{certificate.academicYear || '2025-26'}
//             </span>
//             <span className="font-mono font-bold text-[22px] text-[#C81E1E] tracking-wider leading-none">
//               {certificate.serialNo || '601'}
//             </span>
//           </div>

//           {/* Issue Date */}
//           <div className="flex items-baseline">
//             <span className="text-black font-normal">Date - </span>
//             <span className={`ml-1.5 px-1 ${inkClass} leading-none`}>
//               {certificate.issueDate || '24/09/2026'}
//             </span>
//           </div>
//         </div>

//         {/* Certificate Title */}
//         <div className="text-center my-3.5">
//           <h2 className="text-[18px] sm:text-[19px] font-bold uppercase tracking-wider text-black inline-block border-b-2 border-black pb-0.5">
//             BONAFIDE CERTIFICATE
//           </h2>
//         </div>

//         {/* ========================================================
//             BODY TEXT WITH DOTTED FILL-IN LINES
//             ======================================================== */}
//         <div className="mt-4 text-[15px] sm:text-[15.5px] leading-[2.6] text-black font-normal">
//           {/* Line 1: Candidate Name */}
//           <div className="flex items-baseline flex-wrap">
//             <span className="whitespace-nowrap">This is certify that Shri/Kum.</span>
//             <div className="flex-1 min-w-[280px] relative mx-1 border-b border-dotted border-black text-center">
//               <span className={`absolute -top-3.5 left-0 right-0 ${inkClass}`}>
//                 {certificate.candidateName}
//               </span>
//               &nbsp;
//             </div>
//           </div>

//           {/* Line 2: Roll No */}
//           <div className="flex items-baseline justify-between flex-wrap">
//             <div className="w-1/3 border-b border-dotted border-black hidden sm:block">
//               &nbsp;
//             </div>
//             <div className="flex items-baseline flex-1 justify-end">
//               <span className="whitespace-nowrap font-normal">Roll No.</span>
//               <div className="w-28 relative mx-2 border-b border-dotted border-black text-center">
//                 <span className={`absolute -top-3.5 left-0 right-0 ${inkClass}`}>
//                   {certificate.rollNo || '285'}
//                 </span>
//                 &nbsp;
//               </div>
//               <span className="whitespace-nowrap">is/was a bonafide</span>
//             </div>
//           </div>

//           {/* Line 3: Term & Year */}
//           <div className="flex items-baseline flex-wrap">
//             <span className="whitespace-nowrap">
//               student of this institute in Even/old term of year
//             </span>
//             <div className="w-32 relative mx-2 border-b border-dotted border-black text-center">
//               <span className={`absolute -top-3.5 left-0 right-0 ${inkClass}`}>
//                 {certificate.academicYear || '2025-26'}
//               </span>
//               &nbsp;
//             </div>
//           </div>

//           {/* Line 4: Diploma Course */}
//           <div className="flex items-baseline flex-wrap">
//             <span className="whitespace-nowrap">
//               He/She is/was studying in Course Diploma in
//             </span>
//             <div className="flex-1 min-w-[260px] relative mx-2 border-b border-dotted border-black text-center">
//               <span className={`absolute -top-3.5 left-0 right-0 ${inkClass}`}>
//                 {certificate.courseAdmitted || 'M.E. [ Second year ]'}
//               </span>
//               &nbsp;
//             </div>
//             <span className="whitespace-nowrap">Which is</span>
//           </div>

//           {/* Line 5: Duration */}
//           <div className="flex items-baseline">
//             <span>a regular course of year&apos;s Duration.</span>
//           </div>

//           {/* Line 6: Character */}
//           <div className="flex items-baseline">
//             <span>He/She bears a good moral Character</span>
//           </div>
//         </div>

//         {/* ========================================================
//             BOTTOM SECTION (DOB on Left, Principal on Right)
//             ======================================================== */}
//         <div className="mt-8 pt-4 flex justify-between items-end text-[13.5px]">
//           {/* Left: Date of Birth & Registration No */}
//           <div className="space-y-1">
//             <div className="flex items-baseline">
//               <span className="font-normal text-black">Date of Birth :- </span>
//               {certificate.dateOfBirth ? (
//                 <span className={`ml-2 px-1 ${inkClass} leading-none`}>
//                   {certificate.dateOfBirth}
//                 </span>
//               ) : (
//                 <span className="font-normal ml-2 tracking-widest text-black">
//                   / &nbsp;&nbsp;&nbsp;&nbsp; / &nbsp;&nbsp;&nbsp;&nbsp;
//                 </span>
//               )}
//             </div>
//             <div className="text-[10.5px] text-slate-500 font-mono pt-2">
//               Registration No: {certificate.registrationNo || '—'}
//             </div>
//           </div>

//           {/* Right: Principal (Stamp & Signature removed as requested) */}
//           <div className="text-center relative flex flex-col items-center min-w-[190px]">
//             {/* Space for manual physical sign */}
//             <div className="h-16 w-32" />

//             <div className="font-bold text-black text-[14.5px] mt-2">
//               Principal,
//             </div>
//             <div className="font-bold text-black text-[13px] leading-tight">
//               Government Polytechnic, Ambad
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BonafideCertificate;


// import { useState } from "react";
// import { createPortal } from "react-dom";
// import dteLogoPng from "../assets/Collage-logo.png";

// const formatDate = (value) => {
//   if (!value) return "";
//   const d = new Date(value);
//   if (Number.isNaN(d.getTime())) return String(value);
//   return `${String(d.getDate()).padStart(2, "0")}/${String(
//     d.getMonth() + 1
//   ).padStart(2, "0")}/${d.getFullYear()}`;
// };

// // Academic session like "2026-27" from a date (June onwards = new session)
// const sessionFromDate = (value) => {
//   const d = value ? new Date(value) : new Date();
//   const base = Number.isNaN(d.getTime()) ? new Date() : d;
//   const start = base.getMonth() >= 5 ? base.getFullYear() : base.getFullYear() - 1;
//   return `${start}-${String(start + 1).slice(2)}`;
// };

// /* Handwritten-looking filled value that sits on a dotted line */
// function Fill({ children, className = "" }) {
//   return (
//     <span
//       className={`bf-fill inline-block border-b border-dotted border-black px-2 text-center ${className}`}
//     >
//       {children || "\u00A0"}
//     </span>
//   );
// }

// /**
//  * Props
//  *  data        – student object (fullName, rollNumber, academicYear, branch/course,
//  *                yearOfStudy, dateOfBirth ...)
//  *  certificate – { serialNo, issueDate }
//  */
// export default function BonafideCertificate({
//   data = {},
//   certificate = {},
//   showPrintButton = true,
// }) {
//   const [imgError, setImgError] = useState(false);

//   const student = certificate.snapshot || data || {};
//   const issueDate = certificate.issueDate || new Date();

//   const serialNo = certificate.serialNo || student.bonafideNo || "";
//   const session = certificate.session || sessionFromDate(issueDate);
//   const name = student.fullName || student.studentName || student.name || "";
//   const roll = student.rollNumber || student.rollNo || "";
//   const termYear = student.academicYear || student.termYear || "";

//   // Paper already prints "Diploma in", so only the branch is filled in.
//   const branchName =
//     student.branch ||
//     String(student.course || "").replace(/^diploma in\s*/i, "");
//   const yearOfStudy = student.yearOfStudy || student.year || "";
//   const courseText = [branchName, yearOfStudy ? `[${yearOfStudy}]` : ""]
//     .filter(Boolean)
//     .join(" ");

//   const dob = formatDate(student.dateOfBirth || student.dob);

//   const renderPaper = (id) => (
//     <div
//       id={id}
//       className="bf-paper relative mx-auto w-full max-w-[840px] border-2 border-black bg-white text-black shadow-2xl"
//       style={{
//         fontFamily: "'Tinos', 'Times New Roman', Times, serif",
//         aspectRatio: "1.42 / 1",
//       }}
//     >
//       <div className="bf-inner flex h-full flex-col justify-between p-6 sm:p-8">
//         {/* ---------- Header ---------- */}
//         <div>
//           <div className="flex items-center border-b-2 border-black pb-2">
//             <div className="w-16 shrink-0 sm:w-20">
//               {!imgError ? (
//                 <img
//                   src={dteLogoPng}
//                   alt="Emblem"
//                   className="h-14 w-14 object-contain grayscale sm:h-[72px] sm:w-[72px]"
//                   onError={() => setImgError(true)}
//                 />
//               ) : (
//                 <div className="h-14 w-14 rounded-full border-2 border-black sm:h-[72px] sm:w-[72px]" />
//               )}
//             </div>

//             <div className="flex-1 pr-16 text-center sm:pr-20">
//               <h1 className="bf-title text-[17px] font-bold uppercase tracking-[0.06em] sm:text-[26px]">
//                 GOVERNMENT POLYTECHNIC, AMBAD
//               </h1>
//               <div className="text-[10px] sm:text-[13px]">
//                 Mhada Colony, Pachod Road, Ambad, Dist. Jalna
//               </div>
//               <div className="text-[10px] sm:text-[13px]">
//                 E-mail: gpambad.dte@gmail.com
//               </div>
//             </div>
//           </div>

//           {/* No. + Date */}
//           <div className="bf-text mt-3 flex items-end justify-between text-[11px] sm:text-[15px]">
//             <div className="flex items-end gap-4">
//               <span>No.GPA/SS/Bon/Cert/{session}</span>
//               <span className="text-[15px] font-semibold text-red-600 sm:text-[22px]">
//                 {serialNo}
//               </span>
//             </div>
//             <div className="flex items-end gap-2">
//               <span>Date -</span>
//               <span className="bf-ink text-[13px] sm:text-[19px]">
//                 {formatDate(issueDate)}
//               </span>
//             </div>
//           </div>

//           {/* Title */}
//           <div className="mt-2 text-center">
//             <h2 className="inline-block border-b-2 border-black text-[15px] font-bold uppercase tracking-[0.08em] sm:text-[22px]">
//               BONAFIDE CERTIFICATE
//             </h2>
//           </div>
//         </div>

//         {/* ---------- Body ---------- */}
//         <div className="bf-text flex-1 space-y-[2.4%] pt-4 text-[12px] leading-none sm:text-[16.5px]">
//           <div className="flex items-end gap-2">
//             <span className="shrink-0">This is certify that Shri/Kum.</span>
//             <Fill className="bf-ink flex-1 uppercase">{name}</Fill>
//           </div>

//           <div className="flex items-end gap-2">
//             <Fill className="flex-1">&nbsp;</Fill>
//             <span className="shrink-0">Roll No.</span>
//             <Fill className="bf-ink w-20 sm:w-32">{roll}</Fill>
//             <span className="shrink-0">is/was a bonafide</span>
//           </div>

//           <div className="flex items-end gap-2">
//             <span className="shrink-0">
//               student of this institute in Even/old term of year
//             </span>
//             <span className="bf-ink">{termYear}</span>
//           </div>

//           <div className="flex items-end gap-2 pl-6 sm:pl-10">
//             <span className="shrink-0">He/She is/was studying in Course Diploma in</span>
//             <Fill className="bf-ink flex-1">{courseText}</Fill>
//             <span className="shrink-0">Which is</span>
//           </div>

//           <div>a regular course of year&apos;s Duration.</div>

//           <div className="pl-6 sm:pl-10">He/She bears a good moral Character</div>
//         </div>

//         {/* ---------- Footer ---------- */}
//         <div className="bf-text flex items-end justify-between text-[12px] sm:text-[16.5px]">
//           <div className="flex items-end gap-2">
//             <span>Date of Birth :-</span>
//             <span className="bf-ink text-[14px] sm:text-[19px]">
//               {dob || "   /   /"}
//             </span>
//           </div>

//           <div className="text-right font-bold leading-snug">
//             <div>Principal,</div>
//             <div>Government Polytechnic, Ambad</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   return (
//     <div className="bg-slate-100 p-3 text-black sm:p-6">
//       {showPrintButton && (
//         <div className="mx-auto mb-4 flex max-w-[840px] justify-end print:hidden">
//           <button
//             type="button"
//             onClick={() => window.print()}
//             className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
//           >
//             Print / Save as PDF
//           </button>
//         </div>
//       )}

//       {renderPaper("bf-certificate-screen")}

//       <style>{`
//         .bf-ink {
//           color: #1d3fa8;
//           font-weight: 700;
//           letter-spacing: 0.02em;
//         }
//         .bf-fill { min-height: 1.2em; }
//         #bf-print-root { display: none; }

//         @page { size: A4 portrait; margin: 8mm; }

//         @media print {
//           html, body {
//             margin: 0 !important;
//             padding: 0 !important;
//             height: auto !important;
//             overflow: visible !important;
//             background: #fff !important;
//             -webkit-print-color-adjust: exact !important;
//             print-color-adjust: exact !important;
//           }

//           body > *:not(#bf-print-root) { display: none !important; }
//           #bf-print-root { display: block !important; }

//           #bf-print-copy {
//             width: 194mm !important;
//             max-width: none !important;
//             margin: 0 !important;
//             box-shadow: none !important;
//             break-inside: avoid !important;
//             page-break-after: avoid !important;
//           }
//         }
//       `}</style>

//       {createPortal(
//         <div id="bf-print-root">{renderPaper("bf-print-copy")}</div>,
//         document.body
//       )}
//     </div>
//   );
// }





// import { useState } from "react";
// import { createPortal } from "react-dom";
// import dteLogoPng from "../assets/Collage-logo.png";

// const formatDate = (value) => {
//   if (!value) return "";

//   const d = new Date(value);

//   if (Number.isNaN(d.getTime())) return String(value);

//   return `${String(d.getDate()).padStart(2, "0")}/${String(
//     d.getMonth() + 1
//   ).padStart(2, "0")}/${d.getFullYear()}`;
// };

// // Academic session
// const sessionFromDate = (value) => {
//   const d = value ? new Date(value) : new Date();

//   const base = Number.isNaN(d.getTime()) ? new Date() : d;

//   const start =
//     base.getMonth() >= 5
//       ? base.getFullYear()
//       : base.getFullYear() - 1;

//   return `${start}-${String(start + 1).slice(2)}`;
// };

// /* Handwritten-looking filled value */
// function Fill({ children, className = "" }) {
//   return (
//     <span
//       className={`bf-fill inline-block border-b border-dotted border-black px-2 text-center ${className}`}
//     >
//       {children || "\u00A0"}
//     </span>
//   );
// }

// export default function BonafideCertificate({
//   data = {},
//   certificate = {},
//   showPrintButton = true,
// }) {
//   const [imgError, setImgError] = useState(false);

//   const student = certificate.snapshot || data || {};

//   const issueDate = certificate.issueDate || new Date();

//   const serialNo =
//     certificate.serialNo || student.bonafideNo || "";

//   const session =
//     certificate.session || sessionFromDate(issueDate);

//   const name =
//     student.fullName ||
//     student.studentName ||
//     student.name ||
//     "";

//   const roll =
//     student.rollNumber ||
//     student.rollNo ||
//     "";

//   const termYear =
//     student.academicYear ||
//     student.termYear ||
//     "";

//   // Branch
//   const branchName =
//     student.branch ||
//     String(student.course || "").replace(
//       /^diploma in\s*/i,
//       ""
//     );

//   const yearOfStudy =
//     student.yearOfStudy || student.year || "";

//   const courseText = [
//     branchName,
//     yearOfStudy ? `[${yearOfStudy}]` : "",
//   ]
//     .filter(Boolean)
//     .join(" ");

//   // Date of Birth
//   const dob = formatDate(
//     student.dateOfBirth || student.dob
//   );

//   // Aadhaar Number
//   const aadhaarNumber =
//     student.aadhaarNumber ||
//     student.aadharNumber ||
//     student.aadhaarNo ||
//     student.aadharNo ||
//     "";

//   const renderPaper = (id) => (
//     <div
//       id={id}
//       className="bf-paper relative mx-auto w-full max-w-[840px] border-2 border-black bg-white text-black shadow-2xl"
//       style={{
//         fontFamily: "'Tinos', 'Times New Roman', Times, serif",
//         aspectRatio: "1.42 / 1",
//       }}
//     >
//       <div className="bf-inner flex h-full flex-col justify-between p-6 sm:p-8">

//         {/* ---------- Header ---------- */}

//         <div>
//           <div className="flex items-center border-b-2 border-black pb-2">

//             <div className="w-16 shrink-0 sm:w-20">
//               {!imgError ? (
//                 <img
//                   src={dteLogoPng}
//                   alt="Emblem"
//                   className="h-14 w-14 object-contain grayscale sm:h-[72px] sm:w-[72px]"
//                   onError={() => setImgError(true)}
//                 />
//               ) : (
//                 <div className="h-14 w-14 rounded-full border-2 border-black sm:h-[72px] sm:w-[72px]" />
//               )}
//             </div>

//             <div className="flex-1 pr-16 text-center sm:pr-20">

//               <h1 className="bf-title text-[17px] font-bold uppercase tracking-[0.06em] sm:text-[26px]">
//                 GOVERNMENT POLYTECHNIC, AMBAD
//               </h1>

//               <div className="text-[10px] sm:text-[13px]">
//                 Mhada Colony, Pachod Road, Ambad, Dist. Jalna
//               </div>

//               <div className="text-[10px] sm:text-[13px]">
//                 E-mail: gpambad.dte@gmail.com
//               </div>

//             </div>
//           </div>

//           {/* No. + Date */}

//           <div className="bf-text mt-3 flex items-end justify-between text-[11px] sm:text-[15px]">

//             <div className="flex items-end gap-4">
//               <span>No.GPA/SS/Bon/Cert/{session}</span>

//               <span className="text-[15px] font-semibold text-red-600 sm:text-[22px]">
//                 {serialNo}
//               </span>
//             </div>

//             <div className="flex items-end gap-2">
//               <span>Date -</span>

//               <span className="bf-ink text-[13px] sm:text-[19px]">
//                 {formatDate(issueDate)}
//               </span>
//             </div>

//           </div>

//           {/* Title */}

//           <div className="mt-2 text-center">
//             <h2 className="inline-block border-b-2 border-black text-[15px] font-bold uppercase tracking-[0.08em] sm:text-[22px]">
//               BONAFIDE CERTIFICATE
//             </h2>
//           </div>

//         </div>

//         {/* ---------- Body ---------- */}

//         <div className="bf-text flex-1 space-y-[2.4%] pt-4 text-[12px] leading-none sm:text-[16.5px]">

//           <div className="flex items-end gap-2">
//             <span className="shrink-0">
//               This is certify that Shri/Kum.
//             </span>

//             <Fill className="bf-ink flex-1 uppercase">
//               {name}
//             </Fill>
//           </div>

//           <div className="flex items-end gap-2">
//             <Fill className="flex-1">&nbsp;</Fill>

//             <span className="shrink-0">
//               Roll No.
//             </span>

//             <Fill className="bf-ink w-20 sm:w-32">
//               {roll}
//             </Fill>

//             <span className="shrink-0">
//               is/was a bonafide
//             </span>
//           </div>

//           <div className="flex items-end gap-2">
//             <span className="shrink-0">
//               student of this institute in Even/old term of year
//             </span>

//             <span className="bf-ink">
//               {termYear}
//             </span>
//           </div>

//           <div className="flex items-end gap-2 pl-6 sm:pl-10">
//             <span className="shrink-0">
//               He/She is/was studying in Course Diploma in
//             </span>

//             <Fill className="bf-ink flex-1">
//               {courseText}
//             </Fill>

//             <span className="shrink-0">
//               Which is
//             </span>
//           </div>

//           <div>
//             a regular course of year&apos;s Duration.
//           </div>

//           <div className="pl-6 sm:pl-10">
//             He/She bears a good moral Character
//           </div>

//         </div>

//         {/* ---------- Footer ---------- */}

//         <div className="bf-text flex items-end justify-between text-[12px] sm:text-[16.5px]">

//           {/* Aadhaar Number + DOB */}

//           <div className="flex flex-col items-start gap-2">

//             {/* Aadhaar Number */}

//             <div className="flex items-end gap-2">
//               <span className="shrink-0">
//                 Aadhaar No. :-
//               </span>

//               <span className="bf-ink text-[13px] sm:text-[18px]">
//                 {aadhaarNumber || ""}
//               </span>
//             </div>

//             {/* Date of Birth */}

//             <div className="flex items-end gap-2">
//               <span className="shrink-0">
//                 Date of Birth :-
//               </span>

//               <span className="bf-ink text-[14px] sm:text-[19px]">
//                 {dob || "   /   /"}
//               </span>
//             </div>

//           </div>

//           {/* Principal */}

//           <div className="text-right font-bold leading-snug">
//             <div>Principal,</div>
//             <div>Government Polytechnic, Ambad</div>
//           </div>

//         </div>

//       </div>
//     </div>
//   );

//   return (
//     <div className="bg-slate-100 p-3 text-black sm:p-6">

//       {showPrintButton && (
//         <div className="mx-auto mb-4 flex max-w-[840px] justify-end print:hidden">
//           <button
//             type="button"
//             onClick={() => window.print()}
//             className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
//           >
//             Print / Save as PDF
//           </button>
//         </div>
//       )}

//       {renderPaper("bf-certificate-screen")}

//       <style>{`
//         .bf-ink {
//           color: #1d3fa8;
//           font-weight: 700;
//           letter-spacing: 0.02em;
//         }

//         .bf-fill {
//           min-height: 1.2em;
//         }

//         #bf-print-root {
//           display: none;
//         }

//         @page {
//           size: A4 portrait;
//           margin: 8mm;
//         }

//         @media print {

//           html, body {
//             margin: 0 !important;
//             padding: 0 !important;
//             height: auto !important;
//             overflow: visible !important;
//             background: #fff !important;
//             -webkit-print-color-adjust: exact !important;
//             print-color-adjust: exact !important;
//           }

//           body > *:not(#bf-print-root) {
//             display: none !important;
//           }

//           #bf-print-root {
//             display: block !important;
//           }

//           #bf-print-copy {
//             width: 194mm !important;
//             max-width: none !important;
//             margin: 0 !important;
//             box-shadow: none !important;
//             break-inside: avoid !important;
//             page-break-after: avoid !important;
//           }

//         }
//       `}</style>

//       {createPortal(
//         <div id="bf-print-root">
//           {renderPaper("bf-print-copy")}
//         </div>,
//         document.body
//       )}

//     </div>
//   );
// }







import { useState } from "react";
import { createPortal } from "react-dom";
import dteLogoPng from "../assets/Collage-logo.png";

const formatDate = (value) => {
  if (!value) return "";

  const d = new Date(value);

  if (Number.isNaN(d.getTime())) return String(value);

  return `${String(d.getDate()).padStart(2, "0")}/${String(
    d.getMonth() + 1
  ).padStart(2, "0")}/${d.getFullYear()}`;
};

// Academic session
const sessionFromDate = (value) => {
  const d = value ? new Date(value) : new Date();

  const base = Number.isNaN(d.getTime()) ? new Date() : d;

  const start =
    base.getMonth() >= 5
      ? base.getFullYear()
      : base.getFullYear() - 1;

  return `${start}-${String(start + 1).slice(2)}`;
};

/* Filled value */
function Fill({ children, className = "" }) {
  return (
    <span
      className={`bf-fill inline-block border-b border-dotted border-black px-2 text-center ${className}`}
    >
      {children || "\u00A0"}
    </span>
  );
}

export default function BonafideCertificate({
  data = {},
  certificate = {},
  showPrintButton = true,
}) {
  const [imgError, setImgError] = useState(false);

  const student = certificate.snapshot || data || {};

  const issueDate = certificate.issueDate || new Date();

  const serialNo =
    certificate.serialNo || student.bonafideNo || "";

  const session =
    certificate.session || sessionFromDate(issueDate);

  const name =
    student.fullName ||
    student.studentName ||
    student.name ||
    "";

  const roll =
    student.rollNumber ||
    student.rollNo ||
    "";

  const termYear =
    student.academicYear ||
    student.termYear ||
    "";

  // Branch
  const branchName =
    student.branch ||
    String(student.course || "").replace(
      /^diploma in\s*/i,
      ""
    );

  const yearOfStudy =
    student.yearOfStudy || student.year || "";

  const courseText = [
    branchName,
    yearOfStudy ? `[${yearOfStudy}]` : "",
  ]
    .filter(Boolean)
    .join(" ");

  // Date of Birth
  const dob = formatDate(
    student.dateOfBirth || student.dob
  );

  // Aadhaar Number
  const aadhaarNumber =
    student.aadhaarNumber ||
    student.aadharNumber ||
    student.aadhaarNo ||
    student.aadharNo ||
    "";

  const renderPaper = (id) => (
    <div
      id={id}
      className="bf-paper relative mx-auto w-full max-w-[840px] border-2 border-black bg-white text-black shadow-2xl"
      style={{
        fontFamily: "'Tinos', 'Times New Roman', Times, serif",
        aspectRatio: "1.42 / 1",
      }}
    >
      <div className="bf-inner flex h-full flex-col justify-between p-6 sm:p-8">

        {/* HEADER */}

        <div>
          <div className="flex items-center border-b-2 border-black pb-2">

            <div className="w-16 shrink-0 sm:w-20">
              {!imgError ? (
                <img
                  src={dteLogoPng}
                  alt="Emblem"
                  className="h-14 w-14 object-contain grayscale sm:h-[72px] sm:w-[72px]"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="h-14 w-14 rounded-full border-2 border-black sm:h-[72px] sm:w-[72px]" />
              )}
            </div>

            <div className="flex-1 pr-16 text-center sm:pr-20">

              <h1 className="bf-title text-[17px] font-bold uppercase tracking-[0.06em] sm:text-[26px]">
                GOVERNMENT POLYTECHNIC, AMBAD
              </h1>

              <div className="text-[10px] sm:text-[13px]">
                Mhada Colony, Pachod Road, Ambad, Dist. Jalna
              </div>

              <div className="text-[10px] sm:text-[13px]">
                E-mail: gpambad.dte@gmail.com
              </div>

            </div>
          </div>

          {/* CERTIFICATE NUMBER + DATE */}

          <div className="bf-text mt-3 flex items-end justify-between text-[11px] sm:text-[15px]">

            <div className="flex items-end gap-4">
              <span>No.GPA/SS/Bon/Cert/{session}</span>

              <span className="text-[15px] font-semibold text-red-600 sm:text-[22px]">
                {serialNo}
              </span>
            </div>

            <div className="flex items-end gap-2">
              <span>Date -</span>

              <span className="bf-ink text-[13px] sm:text-[19px]">
                {formatDate(issueDate)}
              </span>
            </div>

          </div>

          {/* TITLE */}

          <div className="mt-2 text-center">
            <h2 className="inline-block border-b-2 border-black text-[15px] font-bold uppercase tracking-[0.08em] sm:text-[22px]">
              BONAFIDE CERTIFICATE
            </h2>
          </div>

        </div>

        {/* BODY */}

        <div className="bf-text flex-1 space-y-[2.4%] pt-6 text-[12px] leading-none sm:text-[16.5px]">
          <div className="flex items-end gap-2">
            <span className="shrink-0">
              This is certify that Shri/Kum.
            </span>
            <Fill className="bf-ink flex-1 mr-8 uppercase">
              {name}
            </Fill>
          </div>

          <div className="flex items-end gap-2">
            <Fill className="flex-1">&nbsp;</Fill>

            <span className="shrink-0">
              Roll No.
            </span>

            <Fill className="bf-ink w-20 sm:w-32">
              {roll}
            </Fill>

            <span className="shrink-0">
              is/was a bonafide
            </span>
          </div>

          <div className="flex items-end gap-2">
            <span className="shrink-0">
              student of this institute in Even/old term of year
            </span>

            <span className="bf-ink">
              {termYear}
            </span>
          </div>

          {/* COURSE - SAME STARTING POSITION */}

          <div className="flex items-end gap-2">
            <span className="shrink-0">
              He/She is/was studying in Course Diploma in
            </span>

            <Fill className="bf-ink flex-1">
              {courseText}
            </Fill>

            <span className="shrink-0">
              Which is
            </span>
          </div>

          <div>
            a regular course of year&apos;s Duration.
          </div>

          {/* MORAL CHARACTER - SAME STARTING POSITION */}

          <div>
            He/She bears a good moral Character
          </div>

        </div>

        {/* FOOTER */}

        <div className="bf-text flex items-end justify-between text-[12px] sm:text-[16.5px]">

          {/* AADHAAR + DOB */}

          <div className="flex flex-col items-start gap-2">

            <div className="flex items-end gap-2">
              <span className="shrink-0">
                Aadhaar No. :-
              </span>

              <span className="bf-ink text-[13px] sm:text-[18px]">
                {aadhaarNumber || ""}
              </span>
            </div>

            <div className="flex items-end gap-2">
              <span className="shrink-0">
                Date of Birth :-
              </span>

              <span className="bf-ink text-[14px] sm:text-[19px]">
                {dob || "   /   /"}
              </span>
            </div>

          </div>

          {/* PRINCIPAL - CENTER POSITION */}

          <div className="w-[45%] text-center font-bold leading-snug">

            {/* SIGNATURE LINE */}


            <div>Principal,</div>

            <div>Government Polytechnic, Ambad</div>

          </div>

        </div>

      </div>
    </div>
  );

  return (
    <div className="bg-slate-100 p-3 text-black sm:p-6">

      {showPrintButton && (
        <div className="mx-auto mb-4 flex max-w-[840px] justify-end print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Print / Save as PDF
          </button>
        </div>
      )}

      {renderPaper("bf-certificate-screen")}

      <style>{`

        .bf-ink {
          color: #1d3fa8;
          font-weight: 700;
          letter-spacing: 0.02em;
        }

        .bf-fill {
          min-height: 1.2em;
        }

        #bf-print-root {
          display: none;
        }

        @page {
  size: A4 landscape;
  margin: 8mm;
}

@media print {

  html,
  body {
    margin: 0 !important;
    padding: 0 !important;
    width: 100% !important;
    height: 100% !important;
    overflow: visible !important;
    background: white !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  body > *:not(#bf-print-root) {
    display: none !important;
  }

  #bf-print-root {
    display: block !important;
    width: 100% !important;
  }

  #bf-print-copy {
    width: 275mm !important;
    max-width: none !important;
    aspect-ratio: 1.42 / 1 !important;
    height: auto !important;
    margin: 0 auto !important;
    padding: 0 !important;
    box-shadow: none !important;
    break-inside: avoid !important;
    page-break-after: avoid !important;
  }

  #bf-print-copy .bf-inner {
    padding: 8mm !important;
  }

}

      `}</style>

      {createPortal(
        <div id="bf-print-root">
          {renderPaper("bf-print-copy")}
        </div>,
        document.body
      )}

    </div>
  );
}
