import React from 'react';

export const BonafideCertificate = ({
  certificate = {
    serialNo: '601',
    academicYear: '2025-26',
    issueDate: '24/09/2026',
    candidateName: 'KASHID ADITYA PANDURANG',
    rollNo: '285',
    term: 'Even',
    courseAdmitted: 'M.E. [ Second year ]',
    courseDurationYears: '3',
    dateOfBirth: '14/05/2006',
    registrationNo: 'ME/SY-ME/2025-26/02-14/2025-26',
  },
  handwrittenStyle = true,
}) => {
  // Blue ink style matching the official reference photo
  const inkClass = handwrittenStyle
    ? 'font-serif font-bold text-[#1442a6] text-[18px] tracking-normal inline-block'
    : 'font-normal text-[#1442a6] text-[16px] inline-block';

  return (
    <div
      id="bonafide-certificate-print"
      className="w-full max-w-[820px] mx-auto bg-white text-black border-2 border-black p-5 shadow-2xl select-text relative print:m-0 print:p-5 print:w-full print:max-w-none print:shadow-none print:border-2"
      style={{
        minHeight: '620px',
        backgroundColor: '#ffffff',
        fontFamily: "'Tinos', 'Times New Roman', Times, serif",
      }}
    >
      {/* Subtle Perforated Left Margin */}
      <div className="absolute left-2.5 top-0 bottom-0 w-3 border-r border-dashed border-slate-300 pointer-events-none print:hidden" />

      {/* Outer Border Box */}
      <div
        className="border border-black p-6 sm:p-7 bg-white relative z-10"
        style={{ backgroundColor: '#ffffff' }}
      >
        {/* ========================================================
            HEADER SECTION (Single B&W Logo on Left & Centered Text)
            ======================================================== */}
        <div className="flex items-center justify-between pb-3 border-b border-black">
          {/* Left: Single DTE Maharashtra B&W Emblem */}
          <div className="flex-shrink-0 flex items-center justify-center pl-1">
            <img
              src="/dte_emblem.png"
              alt="DTE Maharashtra"
              className="w-18 h-18 sm:w-20 sm:h-20 object-contain flex-shrink-0 grayscale contrast-125"
              onError={(e) => {
                // Fallback text if image not found
                e.target.style.display = 'none';
              }}
            />
          </div>

          {/* Center Institution Info */}
          <div className="flex-1 text-center px-3">
            <h1 className="text-[22px] sm:text-[23.5px] font-bold uppercase tracking-tight text-black">
              GOVERNMENT POLYTECHNIC, AMBAD
            </h1>
            <div className="text-[12px] text-black mt-0.5 leading-snug">
              Mhada Colony, Pachod Road, Ambad, Dist. Jalna
            </div>
            <div className="text-[12px] text-black leading-snug">
              E-mail: gpambad.dte@gmail.com
            </div>
          </div>

          {/* Right Spacer for balanced symmetric centering */}
          <div
            className="w-18 sm:w-20 h-18 sm:h-20 hidden sm:block opacity-0 select-none pointer-events-none"
            aria-hidden="true"
          >
            Spacer
          </div>
        </div>

        {/* ========================================================
            REFERENCE NUMBER & DATE
            ======================================================== */}
        <div className="flex justify-between items-baseline mt-4 mb-2 text-[14px]">
          {/* Reference No & Red Stamped Serial */}
          <div className="flex items-baseline gap-4">
            <span className="text-black font-normal">
              No.GPA/SS/Bon/Cert/{certificate.academicYear || '2025-26'}
            </span>
            <span className="font-mono font-bold text-[22px] text-[#C81E1E] tracking-wider leading-none">
              {certificate.serialNo || '601'}
            </span>
          </div>

          {/* Issue Date */}
          <div className="flex items-baseline">
            <span className="text-black font-normal">Date - </span>
            <span className={`ml-1.5 px-1 ${inkClass} leading-none`}>
              {certificate.issueDate || '24/09/2026'}
            </span>
          </div>
        </div>

        {/* Certificate Title */}
        <div className="text-center my-3.5">
          <h2 className="text-[18px] sm:text-[19px] font-bold uppercase tracking-wider text-black inline-block border-b-2 border-black pb-0.5">
            BONAFIDE CERTIFICATE
          </h2>
        </div>

        {/* ========================================================
            BODY TEXT WITH DOTTED FILL-IN LINES
            ======================================================== */}
        <div className="mt-4 text-[15px] sm:text-[15.5px] leading-[2.6] text-black font-normal">
          {/* Line 1: Candidate Name */}
          <div className="flex items-baseline flex-wrap">
            <span className="whitespace-nowrap">This is certify that Shri/Kum.</span>
            <div className="flex-1 min-w-[280px] relative mx-1 border-b border-dotted border-black text-center">
              <span className={`absolute -top-3.5 left-0 right-0 ${inkClass}`}>
                {certificate.candidateName}
              </span>
              &nbsp;
            </div>
          </div>

          {/* Line 2: Roll No */}
          <div className="flex items-baseline justify-between flex-wrap">
            <div className="w-1/3 border-b border-dotted border-black hidden sm:block">
              &nbsp;
            </div>
            <div className="flex items-baseline flex-1 justify-end">
              <span className="whitespace-nowrap font-normal">Roll No.</span>
              <div className="w-28 relative mx-2 border-b border-dotted border-black text-center">
                <span className={`absolute -top-3.5 left-0 right-0 ${inkClass}`}>
                  {certificate.rollNo || '285'}
                </span>
                &nbsp;
              </div>
              <span className="whitespace-nowrap">is/was a bonafide</span>
            </div>
          </div>

          {/* Line 3: Term & Year */}
          <div className="flex items-baseline flex-wrap">
            <span className="whitespace-nowrap">
              student of this institute in Even/old term of year
            </span>
            <div className="w-32 relative mx-2 border-b border-dotted border-black text-center">
              <span className={`absolute -top-3.5 left-0 right-0 ${inkClass}`}>
                {certificate.academicYear || '2025-26'}
              </span>
              &nbsp;
            </div>
          </div>

          {/* Line 4: Diploma Course */}
          <div className="flex items-baseline flex-wrap">
            <span className="whitespace-nowrap">
              He/She is/was studying in Course Diploma in
            </span>
            <div className="flex-1 min-w-[260px] relative mx-2 border-b border-dotted border-black text-center">
              <span className={`absolute -top-3.5 left-0 right-0 ${inkClass}`}>
                {certificate.courseAdmitted || 'M.E. [ Second year ]'}
              </span>
              &nbsp;
            </div>
            <span className="whitespace-nowrap">Which is</span>
          </div>

          {/* Line 5: Duration */}
          <div className="flex items-baseline">
            <span>a regular course of year&apos;s Duration.</span>
          </div>

          {/* Line 6: Character */}
          <div className="flex items-baseline">
            <span>He/She bears a good moral Character</span>
          </div>
        </div>

        {/* ========================================================
            BOTTOM SECTION (DOB on Left, Principal on Right)
            ======================================================== */}
        <div className="mt-8 pt-4 flex justify-between items-end text-[13.5px]">
          {/* Left: Date of Birth & Registration No */}
          <div className="space-y-1">
            <div className="flex items-baseline">
              <span className="font-normal text-black">Date of Birth :- </span>
              {certificate.dateOfBirth ? (
                <span className={`ml-2 px-1 ${inkClass} leading-none`}>
                  {certificate.dateOfBirth}
                </span>
              ) : (
                <span className="font-normal ml-2 tracking-widest text-black">
                  / &nbsp;&nbsp;&nbsp;&nbsp; / &nbsp;&nbsp;&nbsp;&nbsp;
                </span>
              )}
            </div>
            <div className="text-[10.5px] text-slate-500 font-mono pt-2">
              Registration No: {certificate.registrationNo || '—'}
            </div>
          </div>

          {/* Right: Principal (Stamp & Signature removed as requested) */}
          <div className="text-center relative flex flex-col items-center min-w-[190px]">
            {/* Space for manual physical sign */}
            <div className="h-16 w-32" />

            <div className="font-bold text-black text-[14.5px] mt-2">
              Principal,
            </div>
            <div className="font-bold text-black text-[13px] leading-tight">
              Government Polytechnic, Ambad
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BonafideCertificate;