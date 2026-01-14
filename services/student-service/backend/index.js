
import cors from "cors";
import bodyParser from "body-parser";
import pkg from "pg";
import multer from "multer";
import xlsx from "xlsx";
import path from "path";
import fs from "fs";
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();


import express from "express";
const router = express.Router();



import { createProxyMiddleware } from "http-proxy-middleware";
const { Pool } = pkg;
const PORT = process.env.PORT || 5001;


const app = express();
app.use(cors());
app.use(bodyParser.json());

const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "schooldb",
  password: "123456",
  port: 5432,
});


app.get("/", (req, res) => res.send("Server running"));

router.get('/students', (req, res) => {
  res.send('Students route working');
});
//Student Results
app.get("/student-results", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT sr.id, s.name as student_name, sr.subject, sr.marks
       FROM student_results sr
       JOIN students s ON sr.student_id = s.id`
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.post("/student-results", async (req, res) => {
  try {
    const { student_id, subject, marks } = req.body;
    const result = await pool.query(
      `INSERT INTO student_results (student_id, subject, marks)
       VALUES ($1,$2,$3) RETURNING *`,
      [student_id, subject, marks]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

//Users
app.get("/users", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users ORDER BY id");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

//new admin
app.post("/users", async (req, res) => {
  try {
    const { name, role } = req.body; 
    const result = await pool.query(
      "INSERT INTO users (name, role) VALUES ($1, $2) RETURNING *",
      [name, role]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Update  admin id
app.put("/users/:id", async (req, res) => {
  try {
    const oldId = req.params.id;      
    const { id: newId, name, role } = req.body;
    const result = await pool.query(
      "UPDATE users SET id=$1, name=$2, role=$3 WHERE id=$4 RETURNING *",
      [newId, name, role, oldId]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});


app.delete("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM users WHERE id=$1", [id]);
    res.json({ message: "User deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});



// Save attendance
app.post("/api/attendance", async (req, res) => {
  try {
    console.log("Incoming Attendance Data:", req.body); 
    const { studentId, date, hours } = req.body;

    
    if (!studentId || !date || typeof hours !== "number") {
      return res.status(400).json({ error: "Invalid attendance data" });
    }

    // Calculate presence
    let is_present = 0;
    if (hours >= 8) is_present = 1;
    else if (hours >= 4) is_present = 0.5;

    // Insert or update
    await pool.query(
      `INSERT INTO student_attendance (student_id, attendance_date, hours, is_present)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (student_id, attendance_date)
       DO UPDATE SET hours = EXCLUDED.hours, is_present = EXCLUDED.is_present`,
      [studentId, date, hours, is_present]
    );

    res.json({ message: "Attendance saved successfully" });
  } catch (err) {
    console.error("Error saving attendance:", err);
    res.status(500).json({ error: "Failed to save attendance" });
  }
});


// Upload attendance
app.post("/api/upload-attendance", upload.single("file"), async (req, res) => {
  try {
    const workbook = xlsx.readFile(req.file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = xlsx.utils.sheet_to_json(sheet);

    for (const row of data) {
      const { student_id, hours, date } = row;

      
      const hoursVal = typeof hours === "number" ? hours : 0;
      const dateVal = date || new Date().toISOString().split("T")[0];

      // Calculate presence
      let is_present = hoursVal === 0 ? 0 : hoursVal === 4 ? 0.5 : hoursVal >= 8 ? 1 : 0.5;

      if (student_id) {
        await pool.query(
          `INSERT INTO student_attendance (student_id, attendance_date, hours, is_present)
           VALUES ($1, $2, $3, $4)
           ON CONFLICT (student_id, attendance_date)
           DO UPDATE SET hours = EXCLUDED.hours, is_present = EXCLUDED.is_present`,
          [student_id, dateVal, hoursVal, is_present]
        );
      }
    }

    res.json({ message: "File uploaded and attendance saved." });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ error: "Upload failed" });
  }
});

// Get all students
app.get("/api/students", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT id, name, roll, class_name, dob, contact, gender
      FROM students
      ORDER BY id ASC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching students:", err);
    res.status(500).json({ error: "Failed to fetch students" });
  }
});

// Add a new student
app.post("/api/students", async (req, res) => {
  const { name, roll, class_name, dob, contact, gender } = req.body;

  if (!name || !roll || !class_name) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const result = await pool.query(
      `INSERT INTO students (name, roll, class_name, dob, contact, gender)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [name, roll, class_name, dob, contact, gender]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error adding student:", err);
    res.status(500).json({ error: "Failed to add student" });
  }
});

// Update student
app.put("/api/students/:id", async (req, res) => {
  const { id } = req.params;
  const { name, roll, class_name, dob, contact, gender } = req.body;

  if (!id) {
    return res.status(400).json({ error: "Missing student ID" });
  }

  try {
    const result = await pool.query(
      `UPDATE students
       SET name = $1, roll = $2, class_name = $3, dob = $4, contact = $5, gender = $6
       WHERE id = $7
       RETURNING *`,
      [name, roll, class_name, dob, contact, gender, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Student not found" });
    }

    res.json({ message: "Student updated successfully", student: result.rows[0] });
  } catch (err) {
    console.error("Error updating student:", err);
    res.status(500).json({ error: "Failed to update student" });
  }
});

// Delete student
app.delete("/api/students/:id", async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ error: "Missing student ID" });
  }

  try {
    const result = await pool.query("DELETE FROM students WHERE id = $1", [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Student not found" });
    }

    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    console.error("Error deleting student:", err);
    res.status(500).json({ error: "Failed to delete student" });
  }
});
   


app.post("/api/admissions", async (req, res) => {
  try {
    const {
      studentName,
      fatherName,
      motherName,
      permanentAddress,
      presentAddress,
      gender,
      religion,
      lastYearPercentage,
      mobileNo
    } = req.body;

    
    if (!studentName || !fatherName) {
      return res.status(400).json({ error: "studentName and fatherName are required" });
    }

    const result = await pool.query(
      `INSERT INTO admissions 
      (student_name, father_name, mother_name, permanent_address, present_address, gender, religion, last_year_percentage, mobile_no) 
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [
        studentName,
        fatherName,
        motherName || null,
        permanentAddress || null,
        presentAddress || null,
        gender || null,
        religion || null,
        lastYearPercentage || null,
        mobileNo || null
      ]
    );

    const savedStudent = result.rows[0];

    //class service
await axios.post("http://127.0.0.1:5001/api/classes/add-student", {
  
  studentId: savedStudent.id,
  studentName: savedStudent.student_name,
}).catch(err => {
  console.error("Class service error:", err?.message || err);
});

//teacher service
await axios.post("http://127.0.0.1:5002/api/teachers/assign-student", {
  studentId: savedStudent.id,
  studentName: savedStudent.student_name,
}).catch(err => {
  console.error("Teacher service error:", err?.message || err);
});

//exam-service
await axios.post("http://127.0.0.1:5003/api/exams/assign-exam", {
  studentId: savedStudent.id,
  studentName: savedStudent.student_name,
}).catch(err => {
  console.error("Exam service error:", err?.message || err);
});

    res.json({ message: "Admission saved successfully", admission: savedStudent });

  } catch (err) {
    console.error("Error inserting admission:", err); 
    res.status(500).json({ error: err.message });
  }
});

// Get Admissions API
app.get("/api/admissions", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM admissions ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching admissions:", err.message);
    res.status(500).json({ error: "Database error" });
  }
});

app.post("/api/students", async (req, res) => {
  const { name, rollNo, className } = req.body;

  try {
    // Save student in DB
    const result = await pool.query(
      "INSERT INTO students (name, rollNo, className) VALUES ($1, $2, $3) RETURNING *",
      [name, rollNo, className]
    );
    const newStudent = result.rows[0];

    const axios = require("axios");
    const EXAM_SERVICE = process.env.EXAM_SERVICE_URL || "http://localhost:5003";

    try {
      // Get all exams for this class
      const examsResponse = await axios.get(`${EXAM_SERVICE}/api/exams/class/${className}`);
      const examIds = examsResponse.data.map((e) => e.id);

      // Register student in exam service
      await axios.post(`${EXAM_SERVICE}/api/exams/register-student`, {
        studentId: newStudent.id,
        studentName: newStudent.name,
        examIds,
      });

      console.log("Student registered in exam service successfully");
    } catch (err) {
      console.error("Failed to register student in exam service", err.message);
    }

    res.status(201).json({ message: "New student added to class", student: newStudent });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add student" });
  }
});

app.get("/students", (req, res) => {
  res.json({ message: "Student service is working!" });
});

// routes
app.use("/classes", createProxyMiddleware({
  target: "http://localhost:5001",
  changeOrigin: true
}));

app.use("/teachers", createProxyMiddleware({
  target: "http://localhost:5002",
  changeOrigin: true
}));

app.use("/exams", createProxyMiddleware({
  target: "http://localhost:5003",
  changeOrigin: true
}));
  


app.get("/api/notices", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM notices ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/notices/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM notices WHERE id=$1", [id]);
    res.json({ message: "Notice deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all schools
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM schools ORDER BY id");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

app.use("/api/schools", router);

router.get('/students', (req, res) => {
  res.send('Students route working');
});



// Edit school
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, type, gmail, address } = req.body;
  try {
    const result = await pool.query(
      "UPDATE schools SET name=$1, type=$2, gmail=$3, address=$4 WHERE id=$5 RETURNING *",
      [name, type, gmail, address, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// Delete school
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM schools WHERE id=$1", [id]);
    res.json({ msg: "Deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

router.post("/", async (req, res) => {
  const { name, type, gmail, address } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO schools (name, type, gmail, address) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, type, gmail, address]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add school", error: err.message });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`student-service running on port ${PORT}`);
});

