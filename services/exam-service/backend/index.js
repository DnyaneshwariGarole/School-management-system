import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pkg from "pg";
const { Pool } = pkg;

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5003;

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

app.use(cors());
app.use(express.json());

//Report Card
app.post("/api/reportcard/save", async (req, res) => {
  const { rollNo, name, subjects } = req.body;
  try {
    //student exists
    const studentRes = await pool.query(
      "INSERT INTO students (roll_no, name, class, status) VALUES ($1, $2, $3, $4) ON CONFLICT (roll_no) DO NOTHING RETURNING id",
      [rollNo, name, "10th", "Pass"]
    );

    const studentId =
      studentRes.rows.length > 0
        ? studentRes.rows[0].id
        : (await pool.query("SELECT id FROM students WHERE roll_no=$1", [rollNo]))
            .rows[0].id;

    // Save results
    for (const subj of subjects) {
      const examRes = await pool.query(
        "INSERT INTO exams (subject, total_marks, class) VALUES ($1,$2,$3) RETURNING id",
        [subj.subject, subj.total, "10th"]
      );
      const examId = examRes.rows[0].id;

      await pool.query(
        `INSERT INTO results (student_id, exam_id, marks_obtained, grade) 
         VALUES ($1,$2,$3,$4)`,
        [studentId, examId, subj.marks, subj.grade]
      );
    }

    res.json({message: "Report card saved"});
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save report card" });
  }
});

app.get("/api/reportcard/:rollNo", async (req, res) => {
  const { rollNo } = req.params;
  try {
    const exams = [
      { code: "MAT101", subject: "Math", total: 100, marks: Math.floor(Math.random() * 100), grade: "A" },
      { code: "SCI101", subject: "Science", total: 100, marks: Math.floor(Math.random() * 100), grade: "B" },
      { code: "ENG101", subject: "English", total: 100, marks: Math.floor(Math.random() * 100), grade: "A" },
      { code: "HIS101", subject: "History", total: 100, marks: Math.floor(Math.random() * 100), grade: "C" },
    ];
    res.json({ subjects: exams });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB Error" });
  }
});

// Save directly into report_cards
app.post("/api/reportcard", async (req, res) => {
  try {
    const { studentName, rollNo, className, marks, totalObtained, totalMarks } = req.body;

    const result = await pool.query(
      `INSERT INTO report_cards (student_name, roll_no, class, marks) 
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [studentName, rollNo, className, JSON.stringify(marks)]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error saving report card:", err);
    res.status(500).json({ error: "Failed to save report card" });
  }
});

// Fetch report card
app.get("/api/reportcard", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM report_cards");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching report cards:", err);
    res.status(500).json({ error: "Failed to fetch report cards" });
  }
});

//Schedule Exam
app.post("/api/exams", async (req, res) => {
  try {
    const { subject, marks, date, className } = req.body;
    const result = await pool.query(
      `INSERT INTO exams (subject, marks, date, classname) VALUES ($1, $2, $3, $4) RETURNING *`,
      [subject, marks, date, className]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error scheduling exam:", err);
    res.status(500).json({ error: "Failed to schedule exam" });
  }
});
app.listen(PORT, "0.0.0.0", () => {
  console.log(`exam-service running on port ${PORT}`);
});
