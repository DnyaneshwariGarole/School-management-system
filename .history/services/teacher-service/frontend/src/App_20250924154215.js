import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";

import Dashboard from "./components/Dashboard";
import AddTeacher from "./components/AddTeacher";
import TeacherList from "./components/TeacherList";
import TeacherManagement from "./components/TeacherManagement";
import AssignSubject from "./components/AssignSubject";
import TeacherProfile from "./components/TeacherProfile";
import ManageSchedules from "./components/ManageSchedules";

import { Box } from "@mui/material";

function AppWrapper() {
  return (
    <Router>
      <TopBar />

      <Box sx={{ display: "flex", mt: "80px" }}>
        <Sidebar />
        <Box sx={{ flex: 1, ml: "240px", p: 3 }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/teachers" element={<TeacherManagement />} />
            <Route path="/add-teacher" element={<AddTeacher />} />
            <Route path="/teacher-list" element={<TeacherList />} />
            <Route path="/assign-subject" element={<AssignSubject />} />
            <Route path="/teacher-profile" element={<TeacherProfile />} />
            <Route path="/manage-schedules" element={<ManageSchedules />} />
          </Routes>
        </Box>
      </Box>
    </Router>
  );
}

export default AppWrapper;
