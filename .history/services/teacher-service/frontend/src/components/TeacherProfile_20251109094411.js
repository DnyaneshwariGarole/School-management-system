import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
} from "@mui/material";

export default function TeacherProfile() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    qualification: "",
    experience: "",
    salary: "",
    joiningDate: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let temp = {};
    temp.name = form.name ? "" : "Name is required";
    temp.contact =
      /^[0-9]{10}$/.test(form.contact) ? "" : "Valid 10-digit contact required";
    temp.qualification = form.qualification ? "" : "Qualification is required";
    temp.experience = form.experience ? "" : "Experience is required";
    temp.salary = /^[0-9]+$/.test(form.salary) ? "" : "Enter valid salary";
    temp.joiningDate = form.joiningDate ? "" : "Joining date is required";

    setErrors(temp);
    return Object.values(temp).every((x) => x === "");
  };

  const handleSubmit = async () => {
    if (validate()) {
      try {
        const response = await fetch("http://localhost:5002/teacher-profile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name,
            contact: form.contact,
            qualification: form.qualification,
            experience: form.experience,
            salary: form.salary,
            joiningDate: form.joiningDate,
          }),
        });

        const data = await response.json();

        if (response.ok) {
          alert("Profile Saved Successfully!");
          setForm({
            name: "",
            contact: "",
            qualification: "",
            experience: "",
            salary: "",
            joiningDate: "",
          });
        } else {
          alert("Error: " + data.error);
        }
      } catch (err) {
        console.error(err);
        alert("Failed to save profile.");
      }
    }
  };

  return (
    <Box p={4}>
      <Card sx={{ maxWidth: 600, mx: "auto", boxShadow: 4 }}>
        <CardContent>
         
          <Typography
            variant="h5"
            gutterBottom
            sx={{ fontWeight: "bold", textAlign: "center" }}
          >
            Teacher Profile
          </Typography>
          
          <Box
            display="flex"
            flexDirection="column"
            gap={2}
            mt={2}
            alignItems="center"
          >
            <TextField
              sx={{ width: "60%" }}
              size="small"
              label="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              error={!!errors.name}
              helperText={errors.name}
            />
            <TextField
              sx={{ width: "60%" }}
              size="small"
              label="Contact"
              value={form.contact}
              onChange={(e) => setForm({ ...form, contact: e.target.value })}
              error={!!errors.contact}
              helperText={errors.contact}
            />
            <TextField
              sx={{ width: "60%" }}
              size="small"
              label="Qualification"
              value={form.qualification}
              onChange={(e) =>
                setForm({ ...form, qualification: e.target.value })
              }
              error={!!errors.qualification}
              helperText={errors.qualification}
            />
            <TextField
              sx={{ width: "60%" }}
              size="small"
              label="Experience (Years)"
              value={form.experience}
              onChange={(e) =>
                setForm({ ...form, experience: e.target.value })
              }
              error={!!errors.experience}
              helperText={errors.experience}
            />
            <TextField
              sx={{ width: "60%" }}
              size="small"
              label="Salary"
              value={form.salary}
              onChange={(e) => setForm({ ...form, salary: e.target.value })}
              error={!!errors.salary}
              helperText={errors.salary}
            />
            <TextField
              sx={{ width: "60%" }}
              size="small"
              type="date"
              label="Joining Date"
              InputLabelProps={{ shrink: true }}
              value={form.joiningDate}
              onChange={(e) =>
                setForm({ ...form, joiningDate: e.target.value })
              }
              error={!!errors.joiningDate}
              helperText={errors.joiningDate}
            />
          </Box>

          
          <Box display="flex" justifyContent="center">
            <Button variant="contained" sx={{ mt: 3 }} onClick={handleSubmit}>
              Save Profile
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
