import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  MenuItem,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import axios from "axios";

export default function ManageSchedules() {
  const [schedules, setSchedules] = useState([]);
  const [teacher, setTeacher] = useState("");
  const [subject, setSubject] = useState("");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [errors, setErrors] = useState({});
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const BASE_URL = "http://localhost:5002/schedules";

  // normalize API response
  const normalizeSchedule = (s) => {
    const base = s?.schedule ?? s ?? {};
    const id = base?.id ?? base?._id ?? base?.schedule_id ?? null;
    return { ...base, id };
  };

  const resetForm = () => {
    setTeacher("");
    setSubject("");
    setDay("");
    setTime("");
    setErrors({});
    setEditingId(null);
  };

  const openAddDialog = () => {
    resetForm();
    setOpen(true);
  };

useEffect(() => {
  const fetchSchedules = async () => {
    try {
      const res = await axios.get(BASE_URL);
      const list = Array.isArray(res.data)
        ? res.data
        : res.data?.schedules || [];
      setSchedules(list.map(normalizeSchedule));
    } catch (err) {
      console.error("Failed to fetch schedules:", err);
    }
  };

  fetchSchedules();
}, [BASE_URL]);


  // Add or Update
  const handleSave = async () => {
    const newErrors = {};
    if (!teacher) newErrors.teacher = "Teacher name is required";
    if (!subject) newErrors.subject = "Subject is required";
    if (!day) newErrors.day = "Day is required";
    if (!time) newErrors.time = "Time is required";
    setErrors(newErrors);
    if (Object.keys(newErrors).length) return;

    try {
      if (editingId) {
        // UPDATE
        const payload = { teacher_name: teacher, subject, day, time };
        const res = await axios.put(`${BASE_URL}/${editingId}`, payload);
        const updated = normalizeSchedule(
          res.data?.schedule ?? res.data ?? payload
        );
        setSchedules((prev) =>
          prev.map((s) =>
            s.id === editingId ||
            s._id === editingId ||
            s.schedule_id === editingId
              ? { ...s, ...updated }
              : s
          )
        );
      } else {
       
        const res = await axios.post(BASE_URL, {
          teacher_name: teacher,
          subject,
          day,
          time,
        });
        const created = normalizeSchedule(res.data?.schedule ?? res.data);
        setSchedules((prev) => [...prev, created]);
      }

      resetForm();
      setOpen(false);
    } catch (err) {
      console.error("Failed to save schedule:", err);
    }
  };

  const handleEdit = (schedule) => {
    const s = schedule?.schedule ?? schedule ?? {};
    const id = s.id ?? s._id ?? s.schedule_id ?? null;

    setTeacher(s.teacher_name ?? "");
    setSubject(s.subject ?? "");
    setDay(s.day ?? "");
    setTime(s.time ?? "");
    setEditingId(id);
    setOpen(true);
  };

  const handleDelete = async (scheduleOrId) => {
    const id =
      typeof scheduleOrId === "object"
        ? scheduleOrId?.id ??
          scheduleOrId?._id ??
          scheduleOrId?.schedule_id ??
          null
        : scheduleOrId;
    if (!id) {
      console.error("No id found for deletion", scheduleOrId);
      return;
    }

    try {
      await axios.delete(`${BASE_URL}/${id}`);
      setSchedules((prev) =>
        prev.filter(
          (s) => !(s.id === id || s._id === id || s.schedule_id === id)
        )
      );
    } catch (err) {
      console.error("Failed to delete schedule:", err);
    }
  };

  return (
    <Box p={3}>
      <Typography
        variant="h4"
        gutterBottom
        sx={{ fontWeight: "bold", mb: 3, textAlign: "center" }}
      >
        Manage Teacher Schedules
      </Typography>

      <Box display="flex" justifyContent="flex-start" mb={2}>
        <Button
          variant="contained"
          color="primary"
          onClick={openAddDialog}
          sx={{ ml: 50 }}
        >
          Add Schedule
        </Button>
      </Box>

      {/* Schedules table*/}
      <Card sx={{ maxWidth: 800, mx: "auto", minHeight: 150 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Current Schedules
          </Typography>

          {schedules.length === 0 ? (
            <Typography color="text.secondary">
              No schedules added yet.
            </Typography>
          ) : (
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>

                    <TableCell>Teacher</TableCell>
                    <TableCell>Subject</TableCell>
                    <TableCell>Day</TableCell>
                    <TableCell>Time</TableCell>
                    <TableCell align="center" width={120}>
                      Actions
                    </TableCell>

                  </TableRow>

                </TableHead>
                <TableBody>
                  {schedules.map((s) => (
                    <TableRow key={s.id ?? s._id ?? s.schedule_id}>
                      <TableCell>{s.teacher_name}</TableCell>
                      <TableCell>{s.subject}</TableCell>
                      <TableCell>{s.day}</TableCell>
                      <TableCell>{s.time}</TableCell>
                      <TableCell align="center">
                        <IconButton
                          onClick={() => handleEdit(s)}
                          size="small"
                          color="primary"
                        >
                          <Edit />
                        </IconButton>
                        <IconButton
                          onClick={() => handleDelete(s)}
                          size="small"
                          color="error"
                        >
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      {/* Add&Edit Dialog */}
      <Dialog
        open={open}
        onClose={() => {
          setOpen(false);
          resetForm();
        }}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ textAlign: "center" }}>
          {editingId ? "Edit Schedule" : "Add New Schedule"}
        </DialogTitle>
        <DialogContent>
          <Grid
            container
            spacing={2}
            direction="column"
            alignItems="center"
            justifyContent="center"
          >
            <Grid item>
              <TextField
                size="small"
                label="Teacher Name"
                value={teacher}
                onChange={(e) => setTeacher(e.target.value)}
                error={!!errors.teacher}
                helperText={errors.teacher}
                sx={{ width: 250,
    "& .MuiInputLabel-root": { transform: "translate(14px, 12px) scale(0.99)" },
    "& .MuiInputLabel-shrink": { transform: "translate(16px, -4px) scale(0.75)" },  
    
    "& .MuiInputBase-root": { minHeight: 40 }
  }}
              />
            </Grid>
            <Grid item>
              <TextField
                size="small"
                label="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                error={!!errors.subject}
                helperText={errors.subject}
                sx={{ width: 250 }}
              />
            </Grid>
            <Grid item>
              <TextField
                select
                size="small"
                label="Day"
                value={day}
                onChange={(e) => setDay(e.target.value)}
                sx={{ width: 250 }}
              >
                {[
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                ].map((d) => (
                  <MenuItem key={d} value={d}>
                    {d}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item>
              <TextField
                type="time"
                size="small"
                label="Time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                InputLabelProps={{ shrink: true }}
                error={!!errors.time}
                helperText={errors.time}
                sx={{ width: 250 }}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center" }}>
          <Button
            onClick={() => {
              setOpen(false);
              resetForm();
            }}
          >
            Cancel
          </Button>
          <Button variant="contained" onClick={handleSave} size="small">
            {editingId ? "Update" : "Save"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
