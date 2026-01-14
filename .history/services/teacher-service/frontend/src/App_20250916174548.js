import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import TeacherManagement from "./components/TeacherManagement";
import AssignSubject from "./components/AssignSubject";
import TeacherProfile from "./components/TeacherProfile";
import ManageSchedules from "./components/ManageSchedules";

import { Box, IconButton, Menu, Typography } from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useLocation, Link as RouterLink } from "react-router-dom";
import { Breadcrumbs, Typography } from "@mui/material";



function App() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  
  const teachers = [
    {
      name: "Mr. Ingle",
      subject: "Math",
      email: "ingle@example.com",
      phone: "+91 9876543210",
    },
    {
      name: "Ms. Patil",
      subject: "Science",
      email: "patil@gmail.com",
      phone: "+91 9988776655",
    },
    {
      name: "Mr. Pawar",
      subject: "English",
      email: "pawar@gmail.com",
      phone: "+91 9123456780",
    },
  ];

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);

    // Randomly select a teacher
    const randomTeacher = teachers[Math.floor(Math.random() * teachers.length)];
    setSelectedTeacher(randomTeacher);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Router>
      {/* Top Bar */}
      <Box  
        sx={{
          padding: "12px 20px",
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
          ml : "4",
        }}
      >  
        <IconButton
                      edge="start"
                      color="inherit"
                      onClick={() => (window.location.href = "http://localhost:3004/")}>
                    <ArrowBackIcon />
                    Teacher Dashboards
                  </IconButton>
                  
       return (
    <Breadcrumbs separator=">" aria-label="breadcrumb" sx={{ color: "#fff", fontSize: 14 }}>
      <RouterLink to="/" style={{ color: "#fff", textDecoration: "none" }}>
        Dashboard
      </RouterLink>
      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join("/")}`;
        const isLast = index === pathnames.length - 1;
        return isLast ? (
          <Typography key={name} color="inherit">
            {name.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
          </Typography>
        ) : (
          <RouterLink key={name} to={routeTo} style={{ color: "#fff", textDecoration: "none" }}>
            {name.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
          </RouterLink>
        );
      })}
    </Breadcrumbs>
  );


        {/* Profile Icon */}
        <IconButton onClick={handleClick} sx={{ color: "#fff", mr: 4 }}>
          <AccountCircleIcon fontSize="large" />
        </IconButton>

        {/* Profile Popup */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleClose}
          PaperProps={{
            sx: { p: 2, minWidth: 200 },
          }}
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
              <Typography variant="body2">
                Phone: {selectedTeacher.phone}
              </Typography>
            </>
          ) : (
            <Typography variant="body2">No teacher selected</Typography>
          )}
        </Menu>
      </Box>

      {/* Layout */}
      <Box sx={{ display: "flex", mt: "60px" }}>
        <Sidebar />
        <Box sx={{ flex: 1, ml: "240px", p: 3 }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/teachers" element={<TeacherManagement />} />
            <Route path="/assign-subject" element={<AssignSubject />} />
            <Route path="/teacher-profile" element={<TeacherProfile />} />
            <Route path="/manage-schedules" element={<ManageSchedules />} />
          </Routes>
        </Box>
      </Box>
    </Router>
  );
}

export default App;
