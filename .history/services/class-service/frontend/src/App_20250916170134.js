import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";
import Sidebar from "./components/Sidebar";
import StudentService from "./components/StudentService";
import Dashboard from "./components/Dashboard";
import ClassTimetable from "./components/ClassTimetable";
import Labs from "./components/Labs";
import ClassEntry from "./components/ClassEntry";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

export default function App() {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Router>
        <Box sx={{ display: "flex" }}>
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content */}
          <Box sx={{ flexGrow: 1, ml: "220px", p: 3, width: "100%" }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/student-service" element={<StudentService />} />
              <Route path="/timetable" element={<ClassTimetable />} />
              <Route path="/labs" element={<Labs />} />
              <Route path="/class-entry" element={<ClassEntry />} />
            </Routes>
          </Box>
        </Box>
      </Router>
    </LocalizationProvider>
  );
}
