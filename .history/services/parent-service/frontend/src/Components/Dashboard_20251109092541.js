import React from "react";
import { Grid, Card, Typography, Box } from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


const childrenData = [
  { name: "Mansi", pendingAssignments: 2 },
  { name: "Achal", pendingAssignments: 1 },
  { name: "Nikita", pendingAssignments: 3 },
];

const meetingsData = [
  { date: "2025-10-10", meeting: "Parent Meeting with Maths Teacher" },
  { date: "2025-10-12", meeting: "Parent Meeting with Science Teacher" },
  { date: "2025-10-18", meeting: "Parent Meeting about Diwali Homework" },
];

const transportData = [
  { child: "Mansi", status: "Bus arrived at 7:45 AM" },
  { child: "Achal", status: "Bus delayed, expected by 8:10 AM" },
  { child: "Nikita", status: "Bus arrived at 7:50 AM" },
];

const eventsData = [
  { date: "2025-10-15", event: "Diwali Celebration at School" },
  { date: "2025-11-02", event: "Science Exhibition" },
  { date: "2025-11-20", event: "Annual Sports Day" },
];

export default function Dashboard() {
  return (
    <Grid container spacing={8} sx={{ padding: 5 }}>
     
      

      {/* Upcoming Meetings */}
      <Grid item xs={12} md={6}>
        <Card sx={{ p: 2, minHeight: 200 }}>
          <Typography variant="h6" gutterBottom>
            Upcoming Parent-Teacher Meetings
          </Typography>
          {meetingsData.map((m, i) => (
            <Box
              key={i}
              sx={{ mb: 1, p: 1, bgcolor: "#f5f5f5", borderRadius: 1 }}
            >
              <Typography>{m.date}</Typography>
              <Typography fontWeight="bold">{m.meeting}</Typography>
            </Box>
          ))}
        </Card>
      </Grid>

      {/* Transport Tracking*/}
      <Grid item xs={12} md={6}>
        <Card sx={{ p: 2, minHeight: 200 }}>
          <Typography variant="h6" gutterBottom>
            Transport Tracking
          </Typography>
          {transportData.map((t, i) => (
            <Box
              key={i}
              sx={{ mb: 1, p: 1, bgcolor: "#e3f2fd", borderRadius: 1 }}
            >
              <Typography>{t.child}</Typography>
              <Typography fontWeight="bold">{t.status}</Typography>
            </Box>
          ))}
        </Card>
      </Grid>

      {/* Upcoming Events*/}
      <Grid item xs={12} md={6}>
        <Card sx={{ p: 2, minHeight: 200 }}>
          <Typography variant="h6" gutterBottom>
            Upcoming School Events
          </Typography>
          {eventsData.map((e, i) => (
            <Box
              key={i}
              sx={{ mb: 1, p: 1, bgcolor: "#fff3e0", borderRadius: 1 }}
            >
              <Typography>{e.date}</Typography>
              <Typography fontWeight="bold">{e.event}</Typography>
            </Box>
          ))}
        </Card>
      </Grid>


 {/* Assignments*/}
      <Grid item xs={12} md={6}>
        <Card sx={{ p: 2, minHeight: 380, minWidth: 450 }}>
          <Typography variant="h6" gutterBottom>
            Pending Assignments
          </Typography>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={childrenData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="pendingAssignments"
                stroke="#f44336"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </Grid>
    </Grid>
  );
}