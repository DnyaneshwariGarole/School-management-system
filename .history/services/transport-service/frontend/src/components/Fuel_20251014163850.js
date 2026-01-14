import React from "react";
import { Typography, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";

const Fuel = () => {
  const data = [
    { date: "2025-10-01", vehicle: "Bus MH12AB1234", liters: 30, cost: "₹2700" },
    { date: "2025-10-03", vehicle: "Van MH14EF4321", liters: 20, cost: "₹1800" },
  ];

  return (
    <>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Fuel and maintenance log records:
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Date</TableCell>
            <TableCell>Vehicle</TableCell>
            <TableCell>Liters</TableCell>
            <TableCell>Cost</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((f, i) => (
            <TableRow key={i}>
              <TableCell>{f.date}</TableCell>
              <TableCell>{f.vehicle}</TableCell>
              <TableCell>{f.liters}</TableCell>
              <TableCell>{f.cost}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
};

export default Fuel;
