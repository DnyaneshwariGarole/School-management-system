import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import pkg from "pg";
const { Pool } = pkg;

const app = express();
app.use(cors());
app.use(bodyParser.json());

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "school_db",
  password: "123456",
  port: 5432,
});

app.listen(5000, () => console.log("Server running on port 5000"));
