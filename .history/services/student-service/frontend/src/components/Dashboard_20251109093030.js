import React from "react";
import {
  Box,
  Typography,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemText,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Grid,
  ListItemIcon,
} from "@mui/material";


import PeopleIcon from "@mui/icons-material/People";
import SchoolIcon from "@mui/icons-material/School";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import AnnouncementIcon from "@mui/icons-material/Announcement";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";


import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";


import { motion } from "framer-motion";


const stats = [
  { label: "Total Students", value: 500, icon: <SchoolIcon color="primary" /> },
  { label: "Appearing for Exams", value: 450, icon: <TrendingUpIcon color="primary" /> },
  { label: "Appearing for Scholarships", value: 480, icon: <EmojiEventsIcon color="primary" /> },
  { label: "Graduated Students", value: 300, icon: <PeopleIcon color="primary" /> },
];

const announcements = [
  "15th August Independence Day celebrations with flag hoisting and cultural programs.",
  "Mid-term exams start from 15th September. Prepare well!",
  "School will be closed on 25th August for Ganesh Chaturthi.",
  "Scholarship applications close by 31st August. Don't miss out!",
];

const topStudents = [
  { rank: 1, score: 99 },
  { rank: 2, score: 97 },
  { rank: 3, score: 95 },
];

const attendanceTrendData = [
  { month: "Jan", attendance: 98 },
  { month: "Feb", attendance: 94 },
  { month: "Mar", attendance: 88 },
  { month: "Apr", attendance: 60 },
];

const eventsActivities = [
  "* Basketball Tournament winners announced",
  "* Annual Cultural Fest successfully held",
  "* Science Exhibition concluded with great success",
  "* Book fair was successfully organized",
];

export default function Dashboard() {
  return (
    <Box p={3}>
  
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Typography variant="h3" gutterBottom fontWeight="bold" color="primary" align="center">
          Welcome to the Student Dashboard!
        </Typography>
        <Typography variant="subtitle1" gutterBottom align="center">
          Manage students, announcements, attendance, and more info.
        </Typography>
      </motion.div>

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat) => (
          <Grid item xs={12} sm={4} md={3} key={stat.label}>
            <Paper
              sx={{
                p: 3,
                textAlign: "center",
                borderRadius: 3,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 1,
                boxShadow: "0 3px 10px rgb(0 0 0 / 0.15)",
              }}
              elevation={6}
            >
              <ListItemIcon sx={{ minWidth: "auto", mb: 1 }}>{stat.icon}</ListItemIcon>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                {stat.label}
              </Typography>
              <Typography variant="h3" color="primary" fontWeight="bold">
                {stat.value}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Chart */}
      <Grid container spacing={6} sx={{ mt: 3 }}>
       
        <Grid item xs={12} md={4} container direction="column" spacing={3}>
          {/* Announcements */}
          <Grid item>
            <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 4, minHeight: 250 }} elevation={6}>
              <Typography
                variant="h6"
                gutterBottom
                fontWeight="bold"
                display="flex"
                alignItems="center"
                gap={1}
              >
                <AnnouncementIcon color="primary" /> Announcements
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <List dense>
                {announcements.map((note, i) => (
                  <ListItem key={i}>
                    <ListItemText primary={note} />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>

          {/* Top Students + Events */}
          <Grid item container spacing={4}>
            
            <Grid item xs={6}>
              <Paper sx={{ p: 1, borderRadius: 3, boxShadow: 4, height: "100%" }} elevation={6}>
                <Typography
                  variant="h6"
                  gutterBottom
                  fontWeight="bold"
                  display="flex"
                  alignItems="center"
                  gap={1}
                >
                  <EmojiEventsIcon color="primary" /> Top Students
                </Typography>
                <Divider sx={{ mb: 1 }} />
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Rank</TableCell>
                      <TableCell align="right">Score</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {topStudents.map((student) => (
                      <TableRow key={student.rank} hover>
                        <TableCell>{student.rank}</TableCell>
                        <TableCell align="right">{student.score}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Paper>
            </Grid>

            {/* Events & Activities*/}
            <Grid item xs={6}>
              <Paper sx={{ p: 1, borderRadius: 3, boxShadow: 4, height: "100%" }} elevation={6}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  Events & Activities
                </Typography>
                <Divider sx={{ mb: 1 }} />
                <List dense>
                  {eventsActivities.map((event, i) => (
                    <ListItem key={i}>
                      <ListItemText primary={event} />
                    </ListItem>
                  ))}
                </List>
              </Paper>
            </Grid>
          </Grid>
        </Grid>

        {/*Attendance Trend */}
        <Grid item xs={12} md={8}>
          <Paper
            sx={{ p: 3, borderRadius: 3, boxShadow: 4, height: "100%", width: "100%" }}
            elevation={6}
          >
            <Typography
              variant="h6"
              gutterBottom
              fontWeight="bold"
              display="flex"
              alignItems="center"
              gap={1}
              sx={{ color: "#1976d2" }}
            >
              <SchoolIcon color="primary" /> Monthly Attendance Trend
            </Typography>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={attendanceTrendData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="attendance" radius={[5, 5, 0, 0]} fill="#1976d2" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
