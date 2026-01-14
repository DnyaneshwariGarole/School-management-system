import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  Button,
  Snackbar,
  Alert,
} from "@mui/material";

const ScheduleExam = ({ open, onClose }) => {
  const [formData, setFormData] = useState({
    subject: "",
    marks: "",
    date: "",
    className: "",
  });
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      //Call backend API
      console.log(`${process.env.REACT_APP_EXAM_SERVICE}/api/exams`);
     const res = await fetch(`http://localhost:5003/api/exams`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(formData),
});


      if (res.ok) {
        setSuccess(true);
        onClose(); 
      } else {
        alert("Failed to Schedule exam!");
      }
    } catch (err) {
      console.error("Error:", err);
    }
  };

  return (
    <>
      <Dialog open={open} onClose={onClose}>
        <DialogTitle>Schedule Exam</DialogTitle>
        <DialogContent
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            minWidth: 300,
          }}
        >
          <TextField
            margin="dense"
            label="Subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            size="small"
            sx={{ width: 250 }}
          />

          <TextField
            margin="dense"
            label="Marks"
            type="number"
            name="marks"
            value={formData.marks}
            onChange={handleChange}
            size="small"
            sx={{ width: 250 }}
          />

          <TextField
            margin="dense"
            label="Date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            size="small"
            InputLabelProps={{ shrink: true }}
            sx={{ width: 250 }}
          />

          <TextField
            margin="dense"
            label="Class"
            name="className"
            value={formData.className}
            onChange={handleChange}
            size="small"
            sx={{ width: 250 }}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={success}
        autoHideDuration={3000}
        onClose={() => setSuccess(false)}
      >
        <Alert severity="success">Exam saved successfully!</Alert>
      </Snackbar>
    </>
  );
};

export default ScheduleExam;
