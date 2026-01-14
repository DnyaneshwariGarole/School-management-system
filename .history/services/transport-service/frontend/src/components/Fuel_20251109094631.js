import React from "react";
import { Typography, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";

const Fuel = () => {
  const data = [
    { date: "2025-10-01", vehicle: "Bus MH28AB1234", liters: 30, cost: "₹2700" },
    { date: "2025-10-03", vehicle: "Van MH28EF4321", liters: 50, cost: "₹4700" },
    { date: "2025-10-05", vehicle: "Bus MH28EF4321", liters: 70, cost: "₹7000" },
    { date: "2025-10-07", vehicle: "Van MH28EF4321", liters: 40, cost: "₹3700" },
    { date: "2025-10-09", vehicle: "Bus MH28EF4321", liters: 65, cost: "₹6200" },
    
  ];

  return (
    <>
      <Typography variant="body1" sx={{ mb: 2 }}>
        <h3>Fuel and maintenance log records</h3>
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
