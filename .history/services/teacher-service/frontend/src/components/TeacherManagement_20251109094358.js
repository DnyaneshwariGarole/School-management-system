import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Stack,
  Box,
} from "@mui/material";
import axios from "axios";

export default function TeacherManagement() {
  const [teachers, setTeachers] = useState([]);
  const [open, setOpen] = useState(false);
  const [teacher, setTeacher] = useState({
    name: "",
    subject: "",
    qualification: "",
    contact: "",
  });
  const [errors, setErrors] = useState({});

  // Fetch teachers
  const fetchTeachers = async () => {
    try {
      const res = await axios.get("http://localhost:5002/api/teachers");
      setTeachers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  // Handle form change
  const handleChange = (e) => {
    setTeacher({ ...teacher, [e.target.name]: e.target.value });
  };

  // Validate form
  const validate = () => {
    let temp = {};
    temp.name = teacher.name ? "" : "Name is required.";
    temp.subject = teacher.subject ? "" : "Subject is required.";
    temp.qualification = teacher.qualification ? "" : "Qualification is required.";
    temp.contact = teacher.contact
      ? /^\d{10}$/.test(teacher.contact)
        ? ""
        : "Enter valid 10-digit contact number."
      : "Contact is required.";
    setErrors(temp);
    return Object.values(temp).every((x) => x === "");
  };

  
  const handleSubmit = async () => {
    if (!validate()) return;
    try {
      
      await axios.post("http://localhost:5002/api/teachers", teacher);
        fetchTeachers();
      

      setTeacher({ name: "", subject: "", qualification: "", contact: "" });
      setOpen(false);
    } catch (error) {
      console.error(error);
      alert("Failed to add teacher.");
    }
  };


  return (
    <Container sx={{ mt: 4 }}>
     
      <Typography variant="h4" sx={{ mb: 1, ml: 4, mt:1}}>
        Teacher List
      </Typography>

     
      <Box sx={{ mb: 2, ml:4 }}>
        <Button
          variant="contained"
          size="small"
          color="primary"
          onClick={() => setOpen(true)}
        >
          Add Teacher
        </Button>
      </Box>

      {/* Table */}
      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Subject</TableCell>
              <TableCell>Qualification</TableCell>
              <TableCell>Contact</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {teachers.map((t, index) => (
              <TableRow key={index}>
                <TableCell>{t.name}</TableCell>
                <TableCell>{t.subject}</TableCell>
                <TableCell>{t.qualification}</TableCell>
                <TableCell>{t.contact}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

     
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ textAlign: "center", fontWeight: "bold" }}>
          Add Teacher
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2} alignItems="center" sx={{ mt: 1 ,  }}>
            <TextField
              label="Name"
              name="name"
              value={teacher.name}
              onChange={handleChange}
              error={!!errors.name}
              helperText={errors.name}
              size="small"
              sx={{ width: "65%" }}
            />
            <TextField
              label="Subject"
              name="subject"
              value={teacher.subject}
              onChange={handleChange}
              error={!!errors.subject}
              helperText={errors.subject}
              size="small"
              sx={{ width: "65%" }}
            />
            <TextField
              label="Qualification"
              name="qualification"
              value={teacher.qualification}
              onChange={handleChange}
              error={!!errors.qualification}
              helperText={errors.qualification}
              size="small"
              sx={{ width: "65%" }}
            />
            <TextField
              label="Contact"
              name="contact"
              value={teacher.contact}
              onChange={handleChange}
              error={!!errors.contact}
              helperText={errors.contact}
              size="small"
              sx={{ width: "65%" }}
            />
            <Button
              variant="contained"
              color="primary"
              size="small"
              onClick={handleSubmit}
              sx={{ mt: 1 }}
            >
              Save Teacher
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>
    </Container>
  );
}
