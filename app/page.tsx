
"use client";

import { useEffect, useState } from "react";

type Student = { id: number; name: string; email: string; department: string; year: string };
type Teacher = { id: number; name: string; email: string; subject: string };
type Exam = { id: number; name: string; subject: string; date: string };
type Attendance = { id: number; studentId: number; date: string; status: string; student?: Student };
type Fee = { id: number; studentId: number; amount: number | string; status: string; student?: Student };
type AcademicRecord = { id: number; studentId: number; subject: string; grade: string; semester: number; student?: Student };
type User = { id: number; name: string; email: string; role: string };

export default function Home() {
  const [active, setActive] = useState("Dashboard");
  const [user, setUser] = useState<User | null>(null);

  const [students, setStudents] = useState<Student[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);
  const [fees, setFees] = useState<Fee[]>([]);
  const [records, setRecords] = useState<AcademicRecord[]>([]);

  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [editingStudent, setEditingStudent] = useState<number | null>(null);

  const [studentForm, setStudentForm] = useState({
    name: "", email: "", department: "CSE", year: "1st Year"
  });

  const [teacherForm, setTeacherForm] = useState({
    name: "", email: "", subject: ""
  });

  const [examForm, setExamForm] = useState({
    name: "", subject: "", date: ""
  });

  const [feeForm, setFeeForm] = useState({
    studentId: "", amount: ""
  });

  const [recordForm, setRecordForm] = useState({
    studentId: "", subject: "", grade: "", semester: "1"
  });

  const [attendanceDate, setAttendanceDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  async function loadData() {
    try {
      const paths = [
        "students", "teachers", "attendance",
        "exams", "fees", "records"
      ];

      const responses = await Promise.all(
        paths.map((path) =>
          fetch(`/api/${path}`, { cache: "no-store" })
        )
      );

      const results = await Promise.all(
        responses.map(async (response) => {
          if (!response.ok) {
            throw new Error("Could not load project data. Check the API routes.");
          }
          return response.json();
        })
      );

      setStudents(results[0]);
      setTeachers(results[1]);
      setAttendance(results[2]);
      setExams(results[3]);
      setFees(results[4]);
      setRecords(results[5]);
      setMessage("");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to load data."
      );
    }
  }

  useEffect(() => {
    const savedUser = localStorage.getItem("edumanageUser");

    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem("edumanageUser");
      }
    }

    loadData();
  }, []);

  async function send(path: string, method: string, body?: unknown) {
    const response = await fetch(`/api/${path}`, {
      method,
      headers: { "Content-Type": "application/json" },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        data.error || "Request failed. Please check the entered details."
      );
    }

    await loadData();
    setMessage("Saved successfully.");
    return data;
  }

  async function run(action: () => Promise<unknown>) {
    try {
      await action();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    }
  }

  const input: React.CSSProperties = {
    width: "100%", padding: 11, border: "1px solid #dce2ec",
    borderRadius: 8, fontSize: 14, marginTop: 6,
    boxSizing: "border-box", background: "white", color: "#172033"
  };

  const label: React.CSSProperties = {
    display: "block", fontSize: 13, fontWeight: 600,
    color: "#475569", marginTop: 12
  };

  const button: React.CSSProperties = {
    padding: "10px 15px", border: 0, borderRadius: 8,
    background: "#315efb", color: "white",
    cursor: "pointer", fontWeight: 600, margin: "12px 6px 0 0"
  };

  const card: React.CSSProperties = {
    background: "white", padding: 22, borderRadius: 14,
    border: "1px solid #e8edf5",
    boxShadow: "0 3px 12px rgba(20,40,80,0.04)"
  };

  function field(
    title: string,
    value: string,
    change: (value: string) => void,
    placeholder: string,
    type = "text"
  ) {
    return (
      <label style={label}>
        {title}
        <input
          style={input}
          type={type}
          value={value}
          onChange={(e) => change(e.target.value)}
          placeholder={placeholder}
          required
        />
      </label>
    );
  }

  function selectField(
    title: string,
    value: string,
    change: (value: string) => void,
    options: string[]
  ) {
    return (
      <label style={label}>
        {title}
        <select
          style={input}
          value={value}
          onChange={(e) => change(e.target.value)}
        >
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
    );
  }

  function table(headers: string[], rows: React.ReactNode[][]) {
    return (
      <div style={{ overflowX: "auto", marginTop: 20 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr>
              {headers.map((h) => (
                <th key={h} style={{
                  padding: 14, background: "#f4f6fb",
                  color: "#475569", fontSize: 13
                }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length ? (
              rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} style={{
                      padding: 14, fontSize: 14,
                      borderBottom: "1px solid #edf0f5",
                      color: "#334155"
                    }}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={headers.length} style={{
                  padding: 22, textAlign: "center", color: "#64748b"
                }}>
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    );
  }

  const filteredStudents = students.filter((s) =>
    `${s.name} ${s.email} ${s.department}`
      .toLowerCase().includes(search.toLowerCase())
  );

  const filteredTeachers = teachers.filter((t) =>
    `${t.name} ${t.email} ${t.subject}`
      .toLowerCase().includes(search.toLowerCase())
  );

  const presentCount = attendance.filter(
    (a) => a.date.slice(0, 10) === attendanceDate && a.status === "Present"
  ).length;

  const absentCount = attendance.filter(
    (a) => a.date.slice(0, 10) === attendanceDate && a.status === "Absent"
  ).length;

  const menu = [
    "Dashboard", "Students", "Teachers", "Attendance",
    "Examinations", "Fees", "Academic Records"
  ];

  return (
    <div style={{
      minHeight: "100vh", display: "flex",
      background: "#f4f6fb", color: "#172033",
      fontFamily: "Arial, sans-serif"
    }}>
      <aside style={{
        width: 245, flexShrink: 0, background: "#111c35",
        color: "white", padding: "25px 15px", boxSizing: "border-box"
      }}>
        <h2 style={{ fontSize: 23, margin: "5px 10px" }}>
          Edu<span style={{ color: "#6d91ff" }}>Manage</span>
        </h2>

        <p style={{
          color: "#9ba9c5", fontSize: 12,
          margin: "8px 10px 35px"
        }}>
          STUDENT MANAGEMENT SYSTEM
        </p>

        <p style={{
          color: "#8795b1", fontSize: 11, margin: "0 10px 12px"
        }}>
          MAIN MENU
        </p>

        {menu.map((item, index) => (
          <button
            key={item}
            onClick={() => {
              setActive(item);
              setSearch("");
              setMessage("");
            }}
            style={{
              display: "flex", alignItems: "center", gap: 13,
              width: "100%", padding: 13, marginBottom: 7,
              border: 0, borderRadius: 8, cursor: "pointer",
              textAlign: "left",
              color: active === item ? "white" : "#bdc8dc",
              background: active === item ? "#315efb" : "transparent",
              fontSize: 14, fontWeight: active === item ? 700 : 500
            }}
          >
            <span style={{ fontSize: 19, width: 22 }}>
              {["⌂", "♙", "♧", "✓", "▤", "₹", "▣"][index]}
            </span>
            {item}
          </button>
        ))}

        <div style={{
          marginTop: 45, padding: 15,
          background: "#1c2a49", borderRadius: 10
        }}>
          <p style={{ fontSize: 13, margin: "0 0 5px" }}>
            {user?.name || "EduManage Admin"}
          </p>
          <p style={{ fontSize: 11, color: "#9ba9c5", margin: 0 }}>
            {user?.role || "Administrator"}
          </p>
        </div>
      </aside>

      <main style={{ flex: 1, minWidth: 0, padding: 30 }}>
        <header style={{
          display: "flex", justifyContent: "space-between",
          alignItems: "center", flexWrap: "wrap",
          gap: 12, marginBottom: 30
        }}>
          <div>
            <h1 style={{ fontSize: 26, margin: 0 }}>{active}</h1>
            <p style={{
              color: "#64748b", fontSize: 13, marginBottom: 0
            }}>
              Welcome to EduManage administration
            </p>
          </div>

          <div style={{
            background: "white", borderRadius: 9,
            padding: "11px 16px", fontSize: 13
          }}>
            {user ? `${user.name} | ${user.role}` : "Admin Dashboard"}
          </div>
        </header>

        {message && (
          <p role="status" style={{
            padding: 12, background: "#fff7ed",
            color: "#9a3412", borderRadius: 8
          }}>
            {message}
          </p>
        )}

        {active === "Dashboard" && (
          <>
            <h2 style={{ fontSize: 19 }}>Overview</h2>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))",
              gap: 18, marginTop: 18
            }}>
              {[
                { title: "Total Students", value: students.length, icon: "♙" },
                { title: "Total Teachers", value: teachers.length, icon: "♧" },
                { title: "Present Today", value: presentCount, icon: "✓" },
                {
                  title: "Pending Fees",
                  value: fees.filter((f) => f.status === "Pending").length,
                  icon: "₹"
                }
              ].map((item) => (
                <div key={item.title} style={card}>
                  <div style={{ color: "#315efb", fontSize: 25 }}>
                    {item.icon}
                  </div>
                  <p style={{ color: "#64748b", fontSize: 13 }}>
                    {item.title}
                  </p>
                  <h2 style={{ fontSize: 29, margin: 0 }}>
                    {item.value}
                  </h2>
                </div>
              ))}
            </div>

            <div style={{ ...card, marginTop: 25 }}>
              <h3>System Overview</h3>
              <p style={{
                color: "#64748b", lineHeight: 1.8, fontSize: 14
              }}>
                EduManage is a centralized student management platform
                for managing student information, teacher details,
                attendance, examinations, fee payments and academic records.
              </p>
              <button style={button} onClick={loadData}>
                Refresh Data
              </button>
            </div>
          </>
        )}

        {active === "Students" && (
          <>
            <div style={card}>
              <h3>{editingStudent ? "Edit Student" : "Add New Student"}</h3>
              <form onSubmit={(e) => {
                e.preventDefault();
                run(async () => {
                  await send(
                    editingStudent ? `students/${editingStudent}` : "students",
                    editingStudent ? "PUT" : "POST",
                    studentForm
                  );
                  setStudentForm({
                    name: "", email: "", department: "CSE", year: "1st Year"
                  });
                  setEditingStudent(null);
                });
              }}>
                {field("Student Name", studentForm.name,
                  (v) => setStudentForm({ ...studentForm, name: v }),
                  "Enter student name")}
                {field("Email Address", studentForm.email,
                  (v) => setStudentForm({ ...studentForm, email: v }),
                  "Enter email", "email")}
                {selectField("Department", studentForm.department,
                  (v) => setStudentForm({ ...studentForm, department: v }),
                  ["CSE", "IT", "ECE", "EEE", "MECH", "CIVIL"])}
                {selectField("Year", studentForm.year,
                  (v) => setStudentForm({ ...studentForm, year: v }),
                  ["1st Year", "2nd Year", "3rd Year", "4th Year"])}
                <button style={button}>
                  {editingStudent ? "Update Student" : "Add Student"}
                </button>
                {editingStudent && (
                  <button
                    type="button"
                    style={{ ...button, background: "#64748b" }}
                    onClick={() => {
                      setEditingStudent(null);
                      setStudentForm({
                        name: "", email: "", department: "CSE", year: "1st Year"
                      });
                    }}
                  >
                    Cancel
                  </button>
                )}
              </form>
            </div>

            <div style={{ ...card, marginTop: 22 }}>
              <h3>Student List ({students.length})</h3>
              <input
                style={input}
                placeholder="Search students..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {table(
                ["ID", "Name", "Email", "Department", "Year", "Actions"],
                filteredStudents.map((s) => [
                  s.id, s.name, s.email, s.department, s.year,
                  <>
                    <button style={{ ...button, marginTop: 0 }}
                      onClick={() => {
                        setStudentForm({
                          name: s.name, email: s.email,
                          department: s.department, year: s.year
                        });
                        setEditingStudent(s.id);
                      }}>
                      Edit
                    </button>
                    <button
                      style={{ ...button, marginTop: 0, background: "#dc3545" }}
                      onClick={() => run(() => send(`students/${s.id}`, "DELETE"))}>
                      Delete
                    </button>
                  </>
                ])
              )}
            </div>
          </>
        )}

        {active === "Teachers" && (
          <>
            <div style={card}>
              <h3>Add Teacher</h3>
              <form onSubmit={(e) => {
                e.preventDefault();
                run(async () => {
                  await send("teachers", "POST", teacherForm);
                  setTeacherForm({ name: "", email: "", subject: "" });
                });
              }}>
                {field("Teacher Name", teacherForm.name,
                  (v) => setTeacherForm({ ...teacherForm, name: v }),
                  "Enter teacher name")}
                {field("Email Address", teacherForm.email,
                  (v) => setTeacherForm({ ...teacherForm, email: v }),
                  "Enter email", "email")}
                {field("Subject", teacherForm.subject,
                  (v) => setTeacherForm({ ...teacherForm, subject: v }),
                  "Enter subject")}
                <button style={button}>Add Teacher</button>
              </form>
            </div>

            <div style={{ ...card, marginTop: 22 }}>
              <h3>Teacher List ({teachers.length})</h3>
              <input
                style={input}
                placeholder="Search teachers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {table(
                ["ID", "Name", "Email", "Subject"],
                filteredTeachers.map((t) => [
                  t.id, t.name, t.email, t.subject
                ])
              )}
            </div>
          </>
        )}

        {active === "Attendance" && (
          <div style={card}>
            <h3>Student Attendance</h3>
            <label style={label}>
              Select Date
              <input
                type="date"
                style={input}
                value={attendanceDate}
                onChange={(e) => setAttendanceDate(e.target.value)}
              />
            </label>
            <p>
              Present: <b style={{ color: "#16a34a" }}>{presentCount}</b>
              &nbsp; Absent: <b style={{ color: "#dc3545" }}>{absentCount}</b>
            </p>
            {table(
              ["Student", "Department", "Status", "Action"],
              students.map((s) => {
                const current = attendance.find(
                  (a) => a.studentId === s.id &&
                    a.date.slice(0, 10) === attendanceDate
                );
                return [
                  s.name,
                  s.department,
                  current?.status || "Not Marked",
                  <>
                    <button
                      style={{ ...button, marginTop: 0, background: "#16a34a" }}
                      onClick={() => run(() => send("attendance", "POST", {
                        studentId: s.id, date: attendanceDate, status: "Present"
                      }))}>
                      Present
                    </button>
                    <button
                      style={{ ...button, marginTop: 0, background: "#dc3545" }}
                      onClick={() => run(() => send("attendance", "POST", {
                        studentId: s.id, date: attendanceDate, status: "Absent"
                      }))}>
                      Absent
                    </button>
                  </>
                ];
              })
            )}
          </div>
        )}

        {active === "Examinations" && (
          <>
            <div style={card}>
              <h3>Schedule Examination</h3>
              <form onSubmit={(e) => {
                e.preventDefault();
                run(async () => {
                  await send("exams", "POST", examForm);
                  setExamForm({ name: "", subject: "", date: "" });
                });
              }}>
                {field("Examination Name", examForm.name,
                  (v) => setExamForm({ ...examForm, name: v }),
                  "Enter exam name")}
                {field("Subject", examForm.subject,
                  (v) => setExamForm({ ...examForm, subject: v }),
                  "Enter subject")}
                {field("Examination Date", examForm.date,
                  (v) => setExamForm({ ...examForm, date: v }),
                  "", "date")}
                <button style={button}>Add Examination</button>
              </form>
            </div>

            <div style={{ ...card, marginTop: 22 }}>
              <h3>Examination Schedule ({exams.length})</h3>
              {table(
                ["ID", "Examination", "Subject", "Date"],
                exams.map((exam) => [
                  exam.id, exam.name, exam.subject,
                  new Date(exam.date).toLocaleDateString()
                ])
              )}
            </div>
          </>
        )}

        {active === "Fees" && (
          <>
            <div style={card}>
              <h3>Add Fee Record</h3>
              <form onSubmit={(e) => {
                e.preventDefault();
                run(async () => {
                  await send("fees", "POST", {
                    studentId: Number(feeForm.studentId),
                    amount: Number(feeForm.amount),
                    status: "Pending"
                  });
                  setFeeForm({ studentId: "", amount: "" });
                });
              }}>
                <label style={label}>
                  Student
                  <select
                    style={input}
                    value={feeForm.studentId}
                    onChange={(e) => setFeeForm({
                      ...feeForm, studentId: e.target.value
                    })}
                    required
                  >
                    <option value="">Select student</option>
                    {students.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </label>
                {field("Fee Amount (₹)", feeForm.amount,
                  (v) => setFeeForm({ ...feeForm, amount: v }),
                  "Enter amount", "number")}
                <button style={button}>Add Fee Record</button>
              </form>
            </div>

            <div style={{ ...card, marginTop: 22 }}>
              <h3>Fee Management ({fees.length})</h3>
              {table(
                ["ID", "Student", "Amount", "Status"],
                fees.map((f) => [
                  f.id,
                  f.student?.name || `Student #${f.studentId}`,
                  `₹${Number(f.amount).toLocaleString("en-IN")}`,
                  f.status
                ])
              )}
            </div>
          </>
        )}

        {active === "Academic Records" && (
          <>
            <div style={card}>
              <h3>Add Academic Record</h3>
              <form onSubmit={(e) => {
                e.preventDefault();
                run(async () => {
                  await send("records", "POST", {
                    ...recordForm,
                    studentId: Number(recordForm.studentId),
                    semester: Number(recordForm.semester)
                  });
                  setRecordForm({
                    studentId: "", subject: "", grade: "", semester: "1"
                  });
                });
              }}>
                <label style={label}>
                  Student
                  <select
                    style={input}
                    value={recordForm.studentId}
                    onChange={(e) => setRecordForm({
                      ...recordForm, studentId: e.target.value
                    })}
                    required
                  >
                    <option value="">Select student</option>
                    {students.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </label>
                {field("Subject", recordForm.subject,
                  (v) => setRecordForm({ ...recordForm, subject: v }),
                  "Enter subject")}
                {field("Grade", recordForm.grade,
                  (v) => setRecordForm({ ...recordForm, grade: v }),
                  "Example: A, B+, O")}
                {selectField("Semester", recordForm.semester,
                  (v) => setRecordForm({ ...recordForm, semester: v }),
                  ["1", "2", "3", "4", "5", "6", "7", "8"])}
                <button style={button}>Add Academic Record</button>
              </form>
            </div>

            <div style={{ ...card, marginTop: 22 }}>
              <h3>Academic Records ({records.length})</h3>
              {table(
                ["ID", "Student", "Subject", "Grade", "Semester"],
                records.map((r) => [
                  r.id,
                  r.student?.name || `Student #${r.studentId}`,
                  r.subject, r.grade, r.semester
                ])
              )}
            </div>
          </>
        )}

        <footer style={{
          textAlign: "center", color: "#94a3b8",
          fontSize: 12, marginTop: 35
        }}>
          © 2026 EduManage | Student Management System
        </footer>
      </main>
    </div>
  );
}
