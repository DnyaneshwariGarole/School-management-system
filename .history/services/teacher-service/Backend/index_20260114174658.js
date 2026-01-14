
import express from "express";
import cors from "cors";
import pkg from "pg";
import pool from "./db.js";


import "./chatServer.js";


const app = express();
const PORT = process.env.PORT || 5002;

app.use(cors());
app.use(express.json());


// Add Teacher
app.post("/api/teachers", async (req, res) => {
  const { name, subject, qualification, contact } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO teachers (name, subject, qualification, contact) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, subject, qualification, contact]
    );
    res.status(201).json({ message: "Teacher added successfully", teacher: result.rows[0] });
  } catch (err) {
    console.error("Error adding teacher:", err.message);
    res.status(500).json({ error: "Failed to add teacher" });
  }
});

// Get Teacher List
app.get("/api/teachers", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM teachers ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching teachers:", err.message);
    res.status(500).json({ error: "Failed to fetch teachers" });
  }
});

app.post("/assign-subject", async (req, res) => {
  const { teacher, subject } = req.body;

  if (!teacher || !subject) {
    return res.status(400).json({ error: "teacher and subject are required" });
  }

  try {
    const teacherResult = await pool.query("SELECT * FROM teachers WHERE name = $1", [teacher]);
    if (teacherResult.rowCount === 0) {
      return res.status(404).json({ error: "Teacher not found" });
    }

    const result = await pool.query(
      "INSERT INTO assign_subject (teacher, subject) VALUES ($1, $2) RETURNING *",
      [teacher, subject]
    );

    res.status(201).json({ message: "Subject assigned successfully", assignment: result.rows[0] });
  } catch (err) {
    console.error("Error assigning subject:", err.message);
    res.status(500).json({ error: "Failed to assign subject" });
  }
});

// Get all subjects 
app.get("/subjects", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM subjects ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching subjects:", err.message);
    res.status(500).json({ error: "Failed to fetch subjects" });
  }
});


// Add Schedule
app.post("/schedules", async (req, res) => {
  const { teacher_name, subject, day, time } = req.body;

  if (!teacher_name || !subject || !day || !time) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const result = await pool.query(
      "INSERT INTO schedules (teacher_name, subject, day, time) VALUES ($1, $2, $3, $4) RETURNING *",
      [teacher_name, subject, day, time]
    );
    res.status(201).json({ message: "Schedule added successfully", schedule: result.rows[0] });
  } catch (err) {
    console.error("Error adding schedule:", err.message);
    res.status(500).json({ error: "Failed to add schedule" });
  }
});

// Get all schedules
app.get("/schedules", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM schedules ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching schedules:", err.message);
    res.status(500).json({ error: "Failed to fetch schedules" });
  }
});

// Add Teacher Profile
app.post("/teacher-profile", async (req, res) => {
  const { name, contact, qualification, experience, salary, joiningDate } = req.body;

  if (!name || !contact || !qualification || !experience || !salary || !joiningDate) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const result = await pool.query(
      `INSERT INTO teacher_profile 
      (name, contact, qualification, experience, salary, joining_date) 
      VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [name, contact, qualification, experience, salary, joiningDate]
    );

    res.status(201).json({ message: "Profile saved successfully", profile: result.rows[0] });
  } catch (err) {
    console.error("Error saving profile:", err.message);
    res.status(500).json({ error: "Failed to save profile" });
  }
});

//teacher by ID
app.get("/api/teachers/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query("SELECT * FROM teachers WHERE id = $1", [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Teacher not found" });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update a teacher by ID
app.put("/api/teachers/:id", async (req, res) => {
  const { id } = req.params;
  const { name, subject, qualification, contact } = req.body;
  try {
    const result = await pool.query(
      "UPDATE teachers SET name = $1, subject = $2, qualification = $3, contact = $4 WHERE id = $5 RETURNING *",
      [name, subject, qualification, contact, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Teacher not found" });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete a teacher by ID
app.delete("/api/teachers/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query("DELETE FROM teachers WHERE id = $1 RETURNING *", [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Teacher not found" });
    }
    res.json({ message: "Teacher deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update Schedule by ID
app.put("/schedules/:id", async (req, res) => {
  const { id } = req.params;
  const { teacher_name, subject, day, time } = req.body;

  try {
    const result = await pool.query(
      "UPDATE schedules SET teacher_name = $1, subject = $2, day = $3, time = $4 WHERE id = $5 RETURNING *",
      [teacher_name, subject, day, time, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    res.json({ message: "Schedule updated successfully", schedule: result.rows[0] });
  } catch (err) {
    console.error("Error updating schedule:", err.message);
    res.status(500).json({ error: "Failed to update schedule" });
  }
});

// Delete Schedule by ID
app.delete("/schedules/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query("DELETE FROM schedules WHERE id = $1 RETURNING *", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    res.json({ message: "Schedule deleted successfully" });
  } catch (err) {
    console.error("Error deleting schedule:", err.message);
    res.status(500).json({ error: "Failed to delete schedule" });
  }
});

 app.post("/api/teachers/assign-student", (req, res) => {
  const { studentId, studentName } = req.body;
  console.log("Student assigned to teacher:", studentId, studentName);

  res.json({ message: "Student assigned to teacher successfully" });
});


// Fetch all notices
app.get("/api/notices", async (req, res) => {
  try {
    
    const result = await pool.query("SELECT id, notice_text FROM notices ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching notices:", err.message);
    res.status(500).json({ error: "Failed to fetch notices" });
  }
});

// Insert new notice
app.post("/api/notices", async (req, res) => {
  const { noticeText } = req.body;
  if (!noticeText) return res.status(400).json({ error: "Notice text is required" });

  try {
    const result = await pool.query(
      "INSERT INTO notices (notice_text) VALUES ($1) RETURNING id, notice_text",
      [noticeText]
    );
    res.status(201).json(result.rows[0]); // return inserted id + text
  } catch (err) {
    console.error("Error inserting notice:", err.message);
    res.status(500).json({ error: "Failed to insert notice" });
  }
});




app.listen(PORT, "0.0.0.0", () => {
  console.log(`teacher-service running on port ${PORT}`);
});
