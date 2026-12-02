
import { useState } from "react";
import * as XLSX from "xlsx";
import { useNavigate } from "react-router-dom";
import {
    Upload,
    FileSpreadsheet,
    Download,
    Database,
    CheckCircle,
    AlertCircle,
    RefreshCw,
    X,
} from "lucide-react";

const API_BASE_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const fields = [
    "recordNo",
    "pageNo",
    "enrollmentNo",
    "registrationNumber",
    "rollNumber",
    "instituteName",
    "fullName",
    "motherName",
    "raceAndCaste",
    "subCaste",
    "category",
    "motherTongue",
    "religion",
    "nationality",
    "otherNationality",
    "placeOfBirth",
    "dateOfBirth",
    "dobInWords",
    "lastInstituteAttended",
    "dateOfAdmission",
    "progress",
    "progressOther",
    "conduct",
    "conductOther",
    "course",
    "branch",
    "academicYear",
    "admissionFrom",
    "dateOfLeaving",
    "address",
    "mobileNo",
    "email",
    "status",
    "year",
];

const requiredFields = [
    "recordNo",
    "pageNo",
    "enrollmentNo",
    "fullName",
    "motherName",
    "dateOfBirth",
];

const dateFields = [
    "dateOfBirth",
    "dateOfAdmission",
    "admissionFrom",
    "dateOfLeaving",
];

const aliases = {
    recordno: "recordNo",
    "record no": "recordNo",
    pageno: "pageNo",
    "page no": "pageNo",
    enrollmentno: "enrollmentNo",
    "enrollment no": "enrollmentNo",
    "enrollment number": "enrollmentNo",
    enrollmentnumber: "enrollmentNo",
    registrationnumber: "registrationNumber",
    "registration number": "registrationNumber",
    rollnumber: "rollNumber",
    "roll number": "rollNumber",
    fullname: "fullName",
    "full name": "fullName",
    "student name": "fullName",
    mothername: "motherName",
    "mother name": "motherName",
    "date of birth": "dateOfBirth",
    dob: "dateOfBirth",
    dateofbirth: "dateOfBirth",
    "date of admission": "dateOfAdmission",
    "date of leaving": "dateOfLeaving",
    "last institute attended": "lastInstituteAttended",
    "institute name": "instituteName",
    "mobile number": "mobileNo",
    "mobile no": "mobileNo",
    email: "email",
    category: "category",
    caste: "raceAndCaste",
};

function normalizeHeader(header) {
    return String(header || "")
        .trim()
        .toLowerCase()
        .replace(/[_-]/g, " ")
        .replace(/\s+/g, " ");
}

function excelDateToISO(value) {
    if (value instanceof Date && !isNaN(value.getTime())) {
        return value.toISOString().slice(0, 10);
    }

    if (typeof value === "number") {
        const parsed = XLSX.SSF.parse_date_code(value);

        if (parsed) {
            return [
                parsed.y,
                String(parsed.m).padStart(2, "0"),
                String(parsed.d).padStart(2, "0"),
            ].join("-");
        }
    }

    if (typeof value === "string") {
        const text = value.trim();

        if (!text) return "";

        // Support DD/MM/YYYY and DD-MM-YYYY
        const match = text.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);

        if (match) {
            return [
                match[3],
                match[2].padStart(2, "0"),
                match[1].padStart(2, "0"),
            ].join("-");
        }

        const parsed = new Date(text);

        if (!isNaN(parsed.getTime())) {
            return parsed.toISOString().slice(0, 10);
        }
    }

    return value;
}

function ExcelImport({ token }) {
    const navigate = useNavigate();
    const [fileName, setFileName] = useState("");
    const [headers, setHeaders] = useState([]);
    const [excelRows, setExcelRows] = useState([]);
    const [mapping, setMapping] = useState({});
    const [loading, setLoading] = useState(false);
    const [importing, setImporting] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState("");

    const clearData = () => {
        setFileName("");
        setHeaders([]);
        setExcelRows([]);
        setMapping({});
        setResult(null);
        setError("");
    };

    const handleFile = async (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        clearData();
        setLoading(true);

        try {
            const extension = file.name.split(".").pop().toLowerCase();

            if (!["xlsx", "xls", "csv"].includes(extension)) {
                throw new Error("Please select an Excel or CSV file.");
            }

            const buffer = await file.arrayBuffer();

            const workbook = XLSX.read(buffer, {
                type: "array",
                cellDates: true,
            });

            const firstSheet = workbook.SheetNames[0];

            if (!firstSheet) {
                throw new Error("No worksheet found in this file.");
            }

            const worksheet = workbook.Sheets[firstSheet];

            const sheetData = XLSX.utils.sheet_to_json(worksheet, {
                header: 1,
                defval: "",
                raw: true,
            });

            if (sheetData.length < 2) {
                throw new Error("Excel file must contain headers and student data.");
            }

            const excelHeaders = sheetData[0].map((h, index) =>
                String(h || `Column ${index + 1}`).trim()
            );

            const dataRows = sheetData
                .slice(1)
                .filter((row) => row.some((cell) => cell !== ""));

            if (dataRows.length > 2000) {
                throw new Error("Maximum 2000 rows allowed per import.");
            }

            const initialMapping = {};

            excelHeaders.forEach((header, index) => {
                const normalized = normalizeHeader(header);

                const matchedField =
                    aliases[normalized] ||
                    fields.find(
                        (field) => field.toLowerCase() === normalized.replace(/\s/g, "")
                    );

                if (matchedField && !Object.values(initialMapping).includes(matchedField)) {
                    initialMapping[index] = matchedField;
                }
            });

            setFileName(file.name);
            setHeaders(excelHeaders);
            setExcelRows(dataRows);
            setMapping(initialMapping);
        } catch (err) {
            setError(err.message || "Unable to read Excel file.");
        } finally {
            setLoading(false);
            event.target.value = "";
        }
    };

    const updateMapping = (columnIndex, targetField) => {
        setMapping((previous) => {
            const updated = { ...previous };

            if (!targetField) {
                delete updated[columnIndex];
            } else {
                Object.keys(updated).forEach((key) => {
                    if (
                        updated[key] === targetField &&
                        key !== String(columnIndex)
                    ) {
                        delete updated[key];
                    }
                });

                updated[columnIndex] = targetField;
            }

            return updated;
        });

        setResult(null);
    };

    const mappedFields = Object.values(mapping);

    const missingFields = requiredFields.filter(
        (field) => !mappedFields.includes(field)
    );

    const buildStudentRows = () => {
        return excelRows.map((row) => {
            const student = {};

            Object.entries(mapping).forEach(([columnIndex, targetField]) => {
                const value = row[Number(columnIndex)];

                if (value === undefined || value === null || value === "") {
                    return;
                }

                if (dateFields.includes(targetField)) {
                    student[targetField] = excelDateToISO(value);
                } else if (
                    typeof value === "string"
                ) {
                    student[targetField] = value.trim();
                } else if (targetField === "enrollmentNo" || targetField === "mobileNo") {
                    student[targetField] = String(value);
                } else {
                    student[targetField] = value;
                }
            });

            return student;
        });
    };

    const handleImport = async () => {
        setError("");
        setResult(null);

        if (!token) {
            setError("Admin login required. Please login again.");
            return;
        }

        if (missingFields.length > 0) {
            setError(
                "Please map all required fields: " + missingFields.join(", ")
            );
            return;
        }

        const rows = buildStudentRows();

        if (!rows.length) {
            setError("No student records found.");
            return;
        }

        setImporting(true);

        try {
            const response = await fetch(`${API_BASE_URL}/api/excel/import`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    collectionName: "students",
                    rows,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Student import failed.");
            }

            setResult(data);
        } catch (err) {
            setError(err.message || "Unable to connect to backend.");
        } finally {
            setImporting(false);
        }
    };

    const downloadErrorReport = () => {
        if (!result?.errors?.length) return;

        const worksheet = XLSX.utils.json_to_sheet(result.errors);

        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(workbook, worksheet, "Import Errors");

        XLSX.writeFile(workbook, "Student_Import_Errors.xlsx");
    };

    const previewRows = buildStudentRows().slice(0, 8);

    return (
        <div className="min-h-screen bg-slate-100 px-4 py-8 md:px-8">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <button
                    type="button"
                    onClick={() => navigate("/")}
                    className="mb-5 flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-slate-700 transition"
                >
                    ← Back to Home
                </button>
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-700">
                            <Database size={17} />
                            ADMINISTRATION / STUDENT DATABASE
                        </div>

                        <h1 className="text-2xl font-extrabold text-slate-900 md:text-3xl">
                            Excel Student Import
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            Upload, preview and import student records into MongoDB.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
                        <CheckCircle size={18} />
                        Admin Access
                    </div>
                </div>

                {/* Upload section */}
                <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="rounded-xl bg-green-100 p-3 text-green-700">
                            <FileSpreadsheet size={24} />
                        </div>

                        <div>
                            <h2 className="font-bold text-slate-900">
                                Upload Student Excel File
                            </h2>
                            <p className="text-sm text-slate-500">
                                Supported formats: XLSX, XLS and CSV
                            </p>
                        </div>
                    </div>

                    <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center transition hover:border-blue-500 hover:bg-blue-50">
                        <Upload size={35} className="mb-3 text-blue-600" />

                        <span className="font-bold text-slate-800">
                            Click to select Excel file
                        </span>

                        <span className="mt-2 text-xs text-slate-500">
                            Maximum 2000 student rows per file
                        </span>

                        <input
                            type="file"
                            accept=".xlsx,.xls,.csv"
                            onChange={handleFile}
                            className="hidden"
                        />
                    </label>

                    {loading && (
                        <p className="mt-4 text-sm text-blue-600">
                            Reading Excel file...
                        </p>
                    )}

                    {fileName && (
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
                            <div className="flex items-center gap-3">
                                <FileSpreadsheet className="text-green-700" />

                                <div>
                                    <p className="font-semibold text-slate-800">
                                        {fileName}
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        {excelRows.length} student rows found
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={clearData}
                                className="rounded-lg p-2 text-red-600 hover:bg-red-100"
                                title="Remove file"
                            >
                                <X size={19} />
                            </button>
                        </div>
                    )}
                </div>

                {/* Error message */}
                {error && (
                    <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                        <AlertCircle size={20} className="shrink-0" />
                        {error}
                    </div>
                )}

                {/* Column Mapping */}
                {headers.length > 0 && (
                    <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="mb-5">
                            <h2 className="text-lg font-bold text-slate-900">
                                Column Mapping
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Match your Excel columns with Student Database fields.
                            </p>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {headers.map((header, index) => {
                                const selected = mapping[index] || "";

                                return (
                                    <div
                                        key={index}
                                        className="rounded-xl border border-slate-200 p-4"
                                    >
                                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                                            Excel: {header}
                                        </label>

                                        <select
                                            value={selected}
                                            onChange={(e) =>
                                                updateMapping(index, e.target.value)
                                            }
                                            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                        >
                                            <option value="">-- Skip this column --</option>

                                            {fields.map((field) => (
                                                <option
                                                    key={field}
                                                    value={field}
                                                    disabled={
                                                        mappedFields.includes(field) &&
                                                        selected !== field
                                                    }
                                                >
                                                    {field}
                                                    {requiredFields.includes(field) ? " *" : ""}
                                                </option>
                                            ))}
                                        </select>

                                        {selected && (
                                            <p className="mt-2 text-xs text-green-700">
                                                <CheckCircle
                                                    size={13}
                                                    className="mr-1 inline"
                                                />
                                                Mapped to {selected}
                                            </p>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        <div className="mt-5 rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
                            <strong>* Required fields:</strong>{" "}
                            {requiredFields.join(", ")}
                        </div>

                        {missingFields.length > 0 && (
                            <div className="mt-3 text-sm font-medium text-red-600">
                                Missing mapping: {missingFields.join(", ")}
                            </div>
                        )}
                    </div>
                )}

                {/* Preview */}
                {headers.length > 0 && (
                    <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-5">
                            <div>
                                <h2 className="font-bold text-slate-900">
                                    Student Data Preview
                                </h2>
                                <p className="mt-1 text-xs text-slate-500">
                                    Showing first {Math.min(8, excelRows.length)} rows
                                </p>
                            </div>

                            <span className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700">
                                {excelRows.length} Total Rows
                            </span>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[800px] text-left text-sm">
                                <thead className="bg-slate-50 text-xs uppercase text-slate-600">
                                    <tr>
                                        {mappedFields.map((field) => (
                                            <th key={field} className="px-4 py-3">
                                                {field}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody>
                                    {previewRows.map((student, index) => (
                                        <tr
                                            key={index}
                                            className="border-t border-slate-100"
                                        >
                                            {mappedFields.map((field) => (
                                                <td
                                                    key={field}
                                                    className="px-4 py-3 text-slate-700"
                                                >
                                                    {student[field] instanceof Date
                                                        ? student[field].toLocaleDateString()
                                                        : String(student[field] ?? "-")}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Import result */}
                {result && (
                    <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="mb-4 text-lg font-bold text-slate-900">
                            Import Report
                        </h2>

                        <div className="grid gap-4 sm:grid-cols-3">
                            <div className="rounded-xl bg-blue-50 p-4">
                                <p className="text-sm text-blue-700">Total Rows</p>
                                <p className="mt-1 text-2xl font-extrabold text-blue-900">
                                    {result.totalRows}
                                </p>
                            </div>

                            <div className="rounded-xl bg-green-50 p-4">
                                <p className="text-sm text-green-700">Imported</p>
                                <p className="mt-1 text-2xl font-extrabold text-green-900">
                                    {result.insertedCount}
                                </p>
                            </div>

                            <div className="rounded-xl bg-red-50 p-4">
                                <p className="text-sm text-red-700">Failed</p>
                                <p className="mt-1 text-2xl font-extrabold text-red-900">
                                    {result.failedCount}
                                </p>
                            </div>
                        </div>

                        <p className="mt-4 text-sm text-slate-600">
                            {result.message}
                        </p>

                        {result.errors?.length > 0 && (
                            <div className="mt-5">
                                <h3 className="mb-3 font-bold text-red-700">
                                    Failed Rows
                                </h3>

                                <div className="max-h-64 overflow-auto rounded-lg border border-red-100">
                                    {result.errors.map((item, index) => (
                                        <div
                                            key={index}
                                            className="border-b border-red-100 p-3 text-sm"
                                        >
                                            <strong>Excel Row {item.rowNumber}:</strong>{" "}
                                            {item.message}
                                            {item.enrollmentNo && (
                                                <span className="ml-2 text-slate-500">
                                                    ({item.enrollmentNo})
                                                </span>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                <button
                                    onClick={downloadErrorReport}
                                    className="mt-4 flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
                                >
                                    <Download size={17} />
                                    Download Error Report
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {/* Import button */}
                {headers.length > 0 && (
                    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div>
                            <p className="font-bold text-slate-900">
                                Ready to Import?
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                                Existing Enrollment Numbers will not be overwritten.
                            </p>
                        </div>

                        <button
                            onClick={handleImport}
                            disabled={
                                importing ||
                                loading ||
                                missingFields.length > 0
                            }
                            className="flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 font-bold text-white shadow-md transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-400"
                        >
                            {importing ? (
                                <>
                                    <RefreshCw size={18} className="animate-spin" />
                                    Importing...
                                </>
                            ) : (
                                <>
                                    <Database size={18} />
                                    Import Students
                                </>
                            )}
                        </button>
                    </div>
                )}

                <p className="mt-6 text-center text-xs text-slate-400">
                    Government Polytechnic, Ambad | Student Database Management
                </p>
            </div>
        </div>
    );
}

export default ExcelImport;
