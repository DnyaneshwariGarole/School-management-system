import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Paper,
  TextField,
} from "@mui/material";

export default function StudentResult() {
  const [search, setSearch] = useState("");

  const results = [
    { id: 1, name: "Mansi", subject: "Math", marks: 95 },
    { id: 2, name: "Raj", subject: "Science", marks: 88 },
    { id: 3, name: "Anita", subject: "English", marks: 92 },
  ];

  const filteredResults = results.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "90vh",
        bgcolor: "#f5f5f5", 
      }}
    >
      <Card sx={{ minWidth: 400, maxWidth: 500, p: 2 }}>
        <CardContent>
          {/* Heading centered */}
          <Typography
            variant="h5"
            sx={{ mb: 2, fontWeight: "bold", textAlign: "center" }}
          >
            Student Results
          </Typography>

          {/* Search Box centered */}
          <Box sx={{ mb: 2, maxWidth: 200, mx: "auto", "& .MuiInputBase-root": { height: 35 } }}>
            <TextField
  label="Search by Name"
  variant="outlined"
  fullWidth
  size="small"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  sx={{ mb: 1, maxWidth: 300, mx: "auto" }}
/>

          </Box>

          {/* Table */}
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "primary.light" }}>
                  <TableCell>ID</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Subject</TableCell>
                  <TableCell>Marks</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredResults.map((r, index) => (
                  <TableRow
                    key={r.id}
                    sx={{
                      "&:hover": { backgroundColor: "action.hover" },
                      backgroundColor: index % 2 === 0 ? "grey.100" : "white",
                    }}
                  >
                    <TableCell>{r.id}</TableCell>
                    <TableCell>{r.name}</TableCell>
                    <TableCell>{r.subject}</TableCell>
                    <TableCell>{r.marks}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
}
