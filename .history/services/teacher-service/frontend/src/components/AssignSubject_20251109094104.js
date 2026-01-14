import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Autocomplete,
} from "@mui/material";
import axios from "axios";

export default function AssignSubject({ onClose }) {
  const [teachers, setTeachers] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setSubjects(["Math", "Science", "English", "History", "Computer"]);
  }, []);

  useEffect(() => {
    axios
      .get("http://localhost:5002/api/teachers")
      .then((res) => setTeachers(res.data))
      .catch((err) => console.error("Error fetching teachers:", err));
  }, []);

  const handleSubmit = async () => {
    let validationErrors = {};
    if (!selectedTeacher) validationErrors.teacher = "Please select a teacher";
    if (!selectedSubject) validationErrors.subject = "Please select a subject";

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      try {
        await axios.post("http://localhost:5002/assign-subject", {
          teacher: selectedTeacher.name,
          subject: selectedSubject,
        });
        alert("Subject assigned successfully!");
        setSelectedTeacher(null);
        setSelectedSubject(null);
        onClose(); 
      } catch (err) {
        console.error("Error assigning subject:", err);
        alert("Failed to assign subject");
      }
    }
  };

  return (
    <Box
      width="330px"
      p={3}
      boxShadow={3}
      borderRadius={2}
      bgcolor="#fff"
      textAlign="center"
    >
      <Typography variant="h5" mb={2}>
        Assign Subject
      </Typography>

  
      <Autocomplete
        options={teachers}
        getOptionLabel={(option) => option.name || ""}
        value={selectedTeacher}
        onChange={(e, newValue) => setSelectedTeacher(newValue)}
        isOptionEqualToValue={(option, value) => option.id === value.id}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Select Teacher"
            variant="outlined"
            margin="normal"
            size="small"
            sx={{ width: 180 }}
            error={!!errors.teacher}
            helperText={errors.teacher}
          />
        )}
      />

     
      <Autocomplete
        options={subjects}
        getOptionLabel={(option) => option}
        value={selectedSubject}
        onChange={(e, newValue) => setSelectedSubject(newValue)}
        isOptionEqualToValue={(option, value) => option === value}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Select Subject"
            variant="outlined"
            margin="normal"
            size="small"
            sx={{ width: 180 }}
            error={!!errors.subject}
            helperText={errors.subject}
          />
        )}
      />

      <Button
        variant="contained"
        color="primary"
        sx={{ mt: 2, borderRadius: "8px", width: 160 }}
        onClick={handleSubmit}
      >
        Assign Subject
      </Button>
    </Box>
  );
}
