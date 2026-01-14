import React from "react";
import { Typography, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";

const Driver = () => {
  const data = [
    { name: "Karan", contact: "9876543210", vehicle: "Bus MH28AB1234" },
    { name: "Arjun", contact: "9876576589", vehicle: "Van MH28EF4321" },
    { name: "Ram", contact: "9876509897", vehicle: "Bus MH28EF4321" },
    { name: "Shyam", contact: "9876509098", vehicle: "Van MH28EF4321" },
    { name: "Ajay", contact: "9876501234", vehicle: "Bus MH28EF4321" },
  ];

  return (
    <>
      <Typography variant="body1" sx={{ mb: 2 }}>
     
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Contact</TableCell>
            <TableCell>Vehicle</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((d, i) => (
            <TableRow key={i}>
              <TableCell>{d.name}</TableCell>
              <TableCell>{d.contact}</TableCell>
              <TableCell>{d.vehicle}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
};

export default Driver;
