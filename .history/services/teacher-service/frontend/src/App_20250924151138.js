import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Link as RouterLink } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import AddTeacher from "./components/AddTeacher";
import TeacherList from "./components/TeacherList";

import TeacherManagement from "./components/TeacherManagement";
import AssignSubject from "./components/AssignSubject";
import TeacherProfile from "./components/TeacherProfile";
import ManageSchedules from "./components/ManageSchedules";


import { Box, IconButton, Menu, Typography, Breadcrumbs } from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

function TopBar({ teachers, selectedTeacher, handleClick, handleClose }) {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  return (
    <Box
      sx={{
        padding: "12px 16px",
        backgroundColor: "#1976d2",
        color: "#fff",
        fontSize: "22px",
        fontWeight: "bold",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 1201,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <IconButton
          edge="start"
          color="inherit"
          onClick={() => (window.location.href = "http://localhost:3004/")}
        >
          <ArrowBackIcon />
        </IconButton>
        <Breadcrumbs separator="/" aria-label="breadcrumb" sx={{ color: "#fff", fontSize: 28 }}>
          <RouterLink to="/" style={{ color: "#fff", textDecoration: "none" }}>
            Teacher Dashboard
          </RouterLink>
          {pathnames.map((name, index) => {
            const routeTo = `/${pathnames.slice(0, index + 1).join("/")}`;
            const isLast = index === pathnames.length - 1;
            const displayName = name.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase());
            return isLast ? (
              <Typography key={name} color="inherit">
                {displayName}
              </Typography>
            ) : (
              <RouterLink key={name} to={routeTo} style={{ color: "#fff", textDecoration: "none" }}>
                {displayName}
              </RouterLink>
            );
          })}
        </Breadcrumbs>
      </Box>

      <IconButton onClick={handleClick} sx={{ color: "#fff", mr: 4 }}>
        <AccountCircleIcon fontSize="large" />
      </IconButton>

      <Menu
        anchorEl={selectedTeacher?.anchorEl}
        open={Boolean(selectedTeacher)}
        onClose={handleClose}
        PaperProps={{ sx: { p: 2, minWidth: 200 } }}
      >
        {selectedTeacher ? (
          <>
            <Typography variant="h6">{selectedTeacher.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              {selectedTeacher.subject} Teacher
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              Email: {selectedTeacher.email}
            </Typography>
            <Typography variant="body2">Phone: {selectedTeacher.phone}</Typography>
          </>
        ) : (
          <Typography variant="body2">No teacher selected</Typography>
        )}
      </Menu>
    </Box>
  );
}

function AppWrapper() {
  const [, setAnchorEl] = useState(null);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  const teachers = [
    { name: "Mr. Ingle", subject: "Math", email: "ingle@example.com", phone: "+91 9876543210" },
    { name: "Ms. Patil", subject: "Science", email: "patil@gmail.com", phone: "+91 9988776655" },
    { name: "Mr. Pawar", subject: "English", email: "pawar@gmail.com", phone: "+91 9123456780" },
  ];

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
    const randomTeacher = teachers[Math.floor(Math.random() * teachers.length)];
    setSelectedTeacher(randomTeacher);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setSelectedTeacher(null);
  };

  return (
    <Router>
      <TopBar
        teachers={teachers}
        selectedTeacher={selectedTeacher}
        handleClick={handleClick}
        handleClose={handleClose}
      />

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
