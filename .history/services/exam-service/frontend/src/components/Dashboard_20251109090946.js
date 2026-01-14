import React, { useState } from "react";
import ScheduleExam from "./ScheduleExam";
import ReportCard from "./ReportCard";
import { IconButton, Tooltip } from "@mui/material";
import EventIcon from "@mui/icons-material/Event";
import DescriptionIcon from "@mui/icons-material/Description";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import {
  AppBar,
  Toolbar,
  Typography,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as ReTooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const [openSchedule, setOpenSchedule] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportType, setReportType] = useState("");

  const students = [
    { id: 1, name: "Mansi", className: "10th", rollNo: 101, status: "Pass" },
    { id: 2, name: "Achal", className: "10th", rollNo: 102, status: "Pass" },
    { id: 3, name: "Nikita", className: "10th", rollNo: 103, status: "Pass" },
    { id: 4, name: "Divyani", className: "10th", rollNo: 104, status: "Pass" },
    { id: 5, name: "Divya", className: "10th", rollNo: 105, status: "Pass" },
    { id: 6, name: "Nikita", className: "10th", rollNo: 106, status: "Pass" },
    { id: 7, name: "Shantanu", className: "10th", rollNo: 107, status: "Pass" },
    { id: 8, name: "Navnath", className: "10th", rollNo: 108, status: "Pass" },
    { id: 9, name: "Harsh", className: "10th", rollNo: 109, status: "Pass" },
    { id: 10, name: "Kiran", className: "10th", rollNo: 110, status: "Pass" },
    { id: 11, name: "Samyak", className: "10th", rollNo: 121, status: "Fail" },
    { id: 12, name: "Vaishnavi", className: "10th", rollNo: 122, status: "Fail" },
    { id: 13, name: "Sanika", className: "10th", rollNo: 123, status: "Fail" },
    { id: 14, name: "Shreyash", className: "10th", rollNo: 124, status: "Fail" },
    { id: 15, name: "Soham", className: "10th", rollNo: 125, status: "Fail" },
    
  ];

  //Chart
  const barData = [
    { name: "Math", marks: 85 },
    { name: "Science", marks: 75 },
    { name: "English", marks: 90 },
    { name: "History", marks: 70 },
  ];

  const pieData = [
    { name: "Pass", value: 15 },
    { name: "Fail", value: 5 },
  ];
  const COLORS = ["#4caf50", "#f44336"];

  const lineData = [
    { exam: "Unit Test 1", marks: 65 },
    { exam: "Unit Test 2", marks: 72 },
    { exam: "Midterm", marks: 78 },
    { exam: "Unit Test 3", marks: 85 },
    { exam: "Final", marks: 90 },
  ];

  const handlePieClick = (data) => {
  if (!data || !data.name) return;
  setReportType(data.name); 
  setReportOpen(true);
};


  return (
    <div
      style={{
        background: "linear-gradient(to right, #e3f2fd, #fce4ec)",
        minHeight: "100vh",
      }}
    >
      
      <AppBar position="static" color="primary">
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => (window.location.href = "http://localhost:3004/")}
          >
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h5" sx={{ flexGrow: 1 }}>
            Exam Service Dashboard
          </Typography>

          <Tooltip title="Schedule Exam">
            <IconButton color="inherit" onClick={() => setOpenSchedule(true)}>
              <EventIcon />
            </IconButton>
          </Tooltip>

         <Tooltip title="Generate Report Card">
  <IconButton color="inherit" onClick={() => { 
    setReportType("form"); 
    setReportOpen(true); 
  }}>
    <DescriptionIcon />
  </IconButton>
</Tooltip>


        </Toolbar>
      </AppBar>

      <Grid container spacing={3} style={{ padding: "20px" }}>
        {/* Card*/}
        <Grid item xs={12} md={3}>
          <Card style={{ background: "#bbdefb", borderRadius: "15px", width: "250px" }}>
            <CardContent>
              <Typography variant="h6">Upcoming Exam</Typography>
              <Typography>Subject: Mathematics</Typography>
              <Typography>Date: 10th Sept 2025</Typography>
              <Typography>Class: 10th A</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card style={{ background: "#ffe0b2", borderRadius: "15px", width: "230px" }}>
            <CardContent>
              <Typography variant="h6">Recent Result</Typography>
              <Typography>Math: 85%</Typography>
              <Typography>Science: 75%</Typography>
              <Typography>English: 90%</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card style={{ background: "#c8e6c9", borderRadius: "15px", width: "270px" }}>
            <CardContent>
              <Typography variant="h6">Study Tips</Typography>
              <Typography>Revise daily for 1 hour</Typography>
              <Typography>Practice previous papers</Typography>
              <Typography>More Practice for diagrams</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card style={{ background: "#f8bbd0", borderRadius: "15px", width: "350px" }}>
            <CardContent>
              <Typography variant="h6">Announcements</Typography>
              <Typography>Project submission due: 15th Sept</Typography>
              <Typography>After Exam Holidays for 15 days</Typography>
              <Typography>Practical Exam conduct after Theory Exam</Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Charts*/}
        <Grid item xs={12} md={6}>
          <Card style={{ borderRadius: "15px", height: "300px", width: "380px" }}>
            <CardContent>
              <Typography variant="h6">Exam Performance</Typography>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <ReTooltip />
                  <Bar dataKey="marks" fill="#42a5f5" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card style={{ borderRadius: "15px", height: "300px", width: "250px" }}>
            <CardContent>
              <Typography variant="h6">Pass vs Fail</Typography>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={80}
                    label
                    onClick={handlePieClick}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index]} cursor="pointer" />
                    ))}
                  </Pie>
                  <Legend />
                  <ReTooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card style={{ borderRadius: "15px", height: "300px", width: "520px" }}>
            <CardContent>
              <Typography variant="h6">Marks Progress</Typography>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="exam" />
                  <YAxis />
                  <ReTooltip />
                  <Line type="monotone" dataKey="marks" stroke="#673ab7" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

    
<ScheduleExam open={openSchedule} onClose={() => setOpenSchedule(false)} />

<ReportCard
  open={reportOpen}
  onClose={() => setReportOpen(false)}
  reportType={reportType}
  students={students}
/>


    </div>
  );
};

export default Dashboard;
