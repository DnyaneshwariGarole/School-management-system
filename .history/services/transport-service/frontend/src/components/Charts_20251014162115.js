// src/components/ChartsSection.js
import React from "react";
import { Grid, Typography } from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
  ResponsiveContainer,
} from "recharts";

const dataLine = [
  { month: "Jan", Vehicles: 5, Trips: 20 },
  { month: "Feb", Vehicles: 7, Trips: 25 },
  { month: "Mar", Vehicles: 9, Trips: 30 },
  { month: "Apr", Vehicles: 10, Trips: 28 },
];

const dataBar = [
  { name: "Diesel", value: 400 },
  { name: "Maintenance", value: 300 },
  { name: "Insurance", value: 200 },
  { name: "Other", value: 100 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const ChartsSection = () => {
  return (
    <>
      <Typography variant="h5" mb={3}>
        Transport Statistics Overview
      </Typography>
      <Grid container spacing={3}>
        {/* Line Chart */}
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle1" mb={1}>
            Trips and Vehicles (Monthly)
          </Typography>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={dataLine}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="Trips" stroke="#82ca9d" />
              <Line type="monotone" dataKey="Vehicles" stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>
        </Grid>

        {/* Pie Chart */}
        <Grid item xs={12} md={3}>
          <Typography variant="subtitle1" mb={1}>
            Expense Distribution
          </Typography>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={dataBar}
                dataKey="value"
                nameKey="name"
                outerRadius={90}
                label
              >
                {dataBar.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Grid>

        {/* Bar Chart */}
        <Grid item xs={12} md={3}>
          <Typography variant="subtitle1" mb={1}>
            Fuel Usage (Liters)
          </Typography>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={dataLine}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="Trips" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </Grid>
      </Grid>
    </>
  );
};

export default ChartsSection;
