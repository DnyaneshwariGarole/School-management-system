import React from "react";
import { Typography, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";

const Driver = () => {
  const data = [
    { name: "Karan", contact: "9876543210", vehicle: "Bus MH28AB1234" , role: "Driver"},
    { name: "Arjun", contact: "9876576589", vehicle: "Van MH28EF4321" , role: "Attendant"},
    { name: "Ram", contact: "9876509897", vehicle: "Bus MH28EF4921", role: "Driver" },
    { name: "Shyam", contact: "9876509098", vehicle: "Van MH28EF4821" , role: "Attendant"},
    { name: "Ajay", contact: "9876501234", vehicle: "Bus MH28EF6791",role: "Driver" },
    { name: "Ganesh", contact: "7865509098", vehicle: "Van MH28EF5431" , role: "Attendant"},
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
            <TableCell>Role</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((d, i) => (
            <TableRow key={i}>
              <TableCell>{d.name}</TableCell>
              <TableCell>{d.contact}</TableCell>
              <TableCell>{d.vehicle}</TableCell>
              <TableCell>{d.role}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
};

export default Driver;
