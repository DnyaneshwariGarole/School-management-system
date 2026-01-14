import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import pkg from "pg";

dotenv.config();
const { Pool } = pkg;

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// PostgreSQL Pool
const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "schooldb",
  password: process.env.DB_PASSWORD || "123456",
  port: process.env.DB_PORT || 5432,
});

//DB connection
app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({ time: result.rows[0].now });
  } catch (error) {
    console.error("DB connection error:", error.message);
    res.status(500).json({ error: "Database connection failed" });
  }
});
 

// Get all labs
app.get("/api/labs", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM labs ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a lab
app.post("/api/labs", async (req, res) => {
  const { name, description, capacity } = req.body;
  if (!name || !description || !capacity) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const result = await pool.query(
      "INSERT INTO labs (name, description, capacity, is_busy) VALUES ($1,$2,$3,false) RETURNING *",
      [name, description, capacity]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update lab
app.put("/api/labs/:id", async (req, res) => {
  const { id } = req.params;
  const { name, description, capacity } = req.body;
  try {
    const result = await pool.query(
      "UPDATE labs SET name=$1, description=$2, capacity=$3 WHERE id=$4 RETURNING *",
      [name, description, capacity, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete lab
app.delete("/api/labs/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM labs WHERE id=$1", [id]);
    res.json({ message: "Lab deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//For Booking
function parseDateTime(date, time) {
  if (!time || typeof time !== "string") {
    throw new Error("Invalid time value: " + time);
  }

  let [hours, minutesPart] = time.split(":");
  if (!minutesPart) {
    throw new Error("Time format invalid: " + time);
  }

  let ampm = minutesPart.slice(-2).toUpperCase();
  minutesPart = minutesPart.slice(0, -2);

  let hoursInt = parseInt(hours);
  if (ampm === "PM" && hoursInt < 12) hoursInt += 12;
  if (ampm === "AM" && hoursInt === 12) hoursInt = 0;

  return `${date} ${hoursInt.toString().padStart(2, "0")}:${minutesPart.padStart(2, "0")}:00`;
}

// Book a lab
app.post("/api/labs/:id/book", async (req, res) => {
  const { id } = req.params;
  const { bookedBy, from, to } = req.body;

  if (!bookedBy || !from || !to) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const fromTs = parseDateTime(from.split(" ")[0], from.split(" ").slice(1).join(" "));
    const toTs = parseDateTime(to.split(" ")[0], to.split(" ").slice(1).join(" "));

    await pool.query("BEGIN");

    const existing = await pool.query(
      "SELECT * FROM bookings WHERE lab_id=$1 AND ((booked_from, booked_to) OVERLAPS ($2::timestamp, $3::timestamp))",
      [id, fromTs, toTs]
    );

    if (existing.rows.length > 0) {
      await pool.query("ROLLBACK");
      return res.status(400).json({ error: "Lab already booked in this timeslot" });
    }

    const booking = await pool.query(
      "INSERT INTO bookings (lab_id, booked_by, booked_from, booked_to) VALUES ($1,$2,$3,$4) RETURNING *",
      [id, bookedBy, fromTs, toTs]
    );

    await pool.query(
      "UPDATE labs SET is_busy=true, busy_from=$1, busy_to=$2 WHERE id=$3",
      [fromTs, toTs, id]
    );

    await pool.query("COMMIT");
    res.status(201).json({ message: "Lab booked successfully", booking: booking.rows[0] });
  } catch (err) {
    await pool.query("ROLLBACK");
    console.error(err);
    res.status(500).json({ error: "Booking failed: " + err.message });
  }
});

// Get all bookings
app.get("/api/bookings", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT b.id, b.lab_id, l.name as lab_name, b.booked_by, b.booked_from, b.booked_to
       FROM bookings b
       JOIN labs l ON b.lab_id = l.id
       ORDER BY b.booked_from ASC`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Release lab booking
app.post("/api/labs/:id/release", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query(
      "UPDATE labs SET is_busy=false, busy_from=NULL, busy_to=NULL WHERE id=$1",
      [id]
    );
    res.json({ message: "Lab released" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Cancel booking
app.delete("/api/bookings/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const bookingRes = await pool.query("SELECT lab_id FROM bookings WHERE id=$1", [id]);
    if (bookingRes.rows.length > 0) {
      const labId = bookingRes.rows[0].lab_id;
      await pool.query("DELETE FROM bookings WHERE id=$1", [id]);
      await pool.query("UPDATE labs SET is_busy=false, busy_from=NULL, busy_to=NULL WHERE id=$1", [labId]);
    }
    res.json({ message: "Booking cancelled successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
 

// Save timetable for a class
app.post("/api/timetable/save/:classId", async (req, res) => {
  const { classId } = req.params;
  const timetable = req.body.timetable; 

  try {
    // Delete existing timetable
    await pool.query("DELETE FROM class_timetable WHERE class_id=$1", [classId]);

    // Insert new timetable entries
    for (let entry of timetable) {
      const { day, date, subject, time, teacher, note } = entry;
      await pool.query(
        `INSERT INTO class_timetable 
        (class_id, day, date, subject, time, teacher, note) 
        VALUES ($1,$2,$3,$4,$5,$6,$7)`,
        [classId, day, date, subject, time, teacher, note]
      );
    }

    res.json({ success: true, message: "Timetable saved!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to save timetable" });
  }
});

// Get timetable for a class
app.get("/api/timetable/:classId", async (req, res) => {
  const { classId } = req.params;
  try {
    const result = await pool.query(
      "SELECT * FROM class_timetable WHERE class_id=$1 ORDER BY id ASC",
      [classId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});


// ROOT
app.get("/", (req, res) => {
  res.send("Lab management API is running");
});

// Update a single timetable row
app.put("/api/timetable/:id", async (req, res) => {
  const { id } = req.params;
  const { day, date, subject, time, teacher, classroom } = req.body;
  try {
    const result = await pool.query(
      `UPDATE class_timetable 
       SET day=$1, date=$2, subject=$3, time=$4, teacher=$5, classroom=$6 
       WHERE id=$7 RETURNING *`,
      [day, date, subject, time, teacher, classroom, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Delete a timetable row
app.delete("/api/timetable/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM class_timetable WHERE id=$1", [id]);
    res.json({ message: "Timetable entry deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Add single timetable entry
app.post("/api/timetable", async (req, res) => {
  const { classId, day, date, subject, time, teacher, classroom } = req.body;
  if (!classId || !day || !date || !subject || !time || !teacher) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const result = await pool.query(
      `INSERT INTO class_timetable (class_id, day, date, subject, time, teacher, classroom)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [classId, day, date, subject, time, teacher, classroom]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save timetable entry" });
  }
});


// Get all classes
app.get("/api/classes", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM classes ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new class
app.post("/api/classes", async (req, res) => {
  console.log("Request body:", req.body); // debug
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "Class name is required" });

  try {
    const result = await pool.query(
      "INSERT INTO classes (name) VALUES ($1) RETURNING *",
      [name]
    );
    console.log("Inserted class:", result.rows[0]); // debug
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("DB error:", err.message);
    res.status(500).json({ error: err.message });
  }
});


// Delete a class
app.delete("/api/classes/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM classes WHERE id=$1", [id]);
    res.json({ message: "Class deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Server 
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
