import React from "react";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { Box, Typography, Grid, Paper } from "@mui/material";

const LibraryCharts = () => {
  // Sample Data
  const borrowingData = [
    { month: "Jan", books: 120 },
    { month: "Feb", books: 150 },
    { month: "Mar", books: 180 },
    { month: "Apr", books: 160 },
    { month: "May", books: 200 },
    { month: "Jun", books: 190 },
  ];

  const fineData = [
    { category: "Returned Late", value: 35 },
    { category: "Lost Books", value: 15 },
    { category: "Damaged Books", value: 10 },
  ];

  const departmentData = [
    { dept: "Mechanical", issued: 120 },
    { dept: "Computer", issued: 180 },
    { dept: "Electrical", issued: 90 },
    { dept: "Civil", issued: 60 },
  ];

  const COLORS = ["#1976d2", "#f57c00", "#9c27b0"];

  return (
    <Box sx={{ mt: 5, p: 3 }}>
      <Typography variant="h5" gutterBottom>
        📊 Library Statistics
      </Typography>

      <Grid container spacing={15}> {/* Increased spacing between charts */}
        {/* Line Chart - Monthly Borrowing */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3, borderRadius: 3, width: "95%", mx: "auto" }}>
            <Typography variant="subtitle1" sx={{ mb: 2 }}>
              Monthly Books Borrowed
            </Typography>
            <ResponsiveContainer width="98%" height={300}>
              <LineChart data={borrowingData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="books"
                  stroke="#1976d2"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Pie Chart - Fine Distribution */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3, borderRadius: 3, width: "95%", mx: "auto" }}>
            <Typography variant="subtitle1" sx={{ mb: 2 }}>
              Fine Distribution
            </Typography>
            <ResponsiveContainer width="98%" height={300}>
              <PieChart>
                <Pie
                  data={fineData}
                  dataKey="value"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={110}
                  label
                >
                  {fineData.map((entry, index) => (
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

        {/* Bar Chart - Department-wise Issued Books */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3, borderRadius: 3, width: "95%", mx: "auto" }}>
            <Typography variant="subtitle1" sx={{ mb: 2 }}>
              Books Issued by Department
            </Typography>
            <ResponsiveContainer width="98%" height={300}>
              <BarChart data={departmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="dept" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="issued" fill="#388e3c" barSize={45} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default LibraryCharts;
