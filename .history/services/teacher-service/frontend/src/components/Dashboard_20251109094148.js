import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  Button,
  Dialog,
  DialogContent,
} from "@mui/material";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import AssignSubject from "./AssignSubject";

export default function Dashboard() {
  const [open, setOpen] = useState(false);

 
  const performanceData = [
    { name: "Excellent", value: 12 },
    { name: "Good", value: 8 },
    { name: "Average", value: 5 },
  ];

  const subjectData = [
    { name: "Math", teacher: 5 },
    { name: "Science", teacher: 4 },
    { name: "English", teacher: 6 },
    { name: "History", teacher: 3 },
    { name: "Geography", teacher: 7 },
  ];

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <Box sx={{ display: "flex", flex: 1, p: 2, ml: 6 }}>
      <Box sx={{ width: "100%" }}>
       
        <Typography
          variant="h3"
          gutterBottom
          sx={{
            fontWeight: "bold",
            mb: 2,
            mt: -2,
            background: "linear-gradient(to right, #ff6f61, #42a5f5, #66bb6a)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Welcome to the Teacher Dashboard!
        </Typography>

       
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Button
            variant="contained"
            color="secondary"
            onClick={() => setOpen(true)}
          >
            Assign New Subject
          </Button>
        </Box>

        
        <Dialog
          open={open}
          onClose={() => setOpen(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: { borderRadius: 3, p: 2, maxWidth: 450 },
          }}
        >
          <DialogContent>
            <AssignSubject onClose={() => setOpen(false)} />
          </DialogContent>
        </Dialog>
{/*cards*/}
        <Grid container spacing={3} sx={{ mb: 2 }}>
          <Grid item xs={12} sm={6} md={4}>
            <Paper
              sx={{
                p: 4,
                textAlign: "center",
                borderRadius: 3,
                boxShadow: 4,
                bgcolor: "#ffe082",
              }}
            >
              <Typography variant="h6">Today's Attendance</Typography>
              <Typography variant="h4">92%</Typography>
              <Typography variant="body2">Great Participation!</Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Paper
              sx={{
                p: 4,
                textAlign: "center",
                borderRadius: 3,
                boxShadow: 4,
                bgcolor: "#80cbc4",
                
              }}
            >
              <Typography variant="h6">Upcoming Events</Typography>
              <Typography variant="h4">3</Typography>
              <Typography variant="body2">Workshops & Seminars</Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Paper
              sx={{
                p: 4,
                textAlign: "center",
                borderRadius: 3,
                boxShadow: 4,
                bgcolor: "#f48fb1",
                width: "200px"
              }}
            >
              <Typography variant="h6">Top Performer</Typography>
              <Typography variant="h4">Mr. Ingle</Typography>
              <Typography variant="body2">Math Teacher</Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* Charts*/}
        <Grid container spacing={3}>
        
          <Grid item xs={12} md={5}>
            <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
              <Typography variant="h6" gutterBottom>
                Teacher Performance Ratings
              </Typography>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={performanceData}
                    dataKey="value"
                    label
                    outerRadius={80}
                  >
                    {performanceData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>

          {/* Subjects Distribution Chart*/}
          <Grid item xs={12} md={12}>
  <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3, width: "200%" }}>
    <Typography variant="h6" gutterBottom>
      Subjects Distribution
    </Typography>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={subjectData} barSize={40}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="teacher" fill="#42a5f5" />
      </BarChart>
    </ResponsiveContainer>
  </Paper>
</Grid>
 </Grid>
      </Box>
    </Box>
  );
}
